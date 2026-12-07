// Loci Lab platform server. Node 22+, no dependencies.
//
//   GET  /api/health                     controller + Ollama status
//   GET  /api/modules                    tower list
//   GET  /api/modules/:id                one tower (module)
//   POST /api/modules                    import a module (JSON body)
//   DELETE /api/modules/:id              remove a module
//   GET  /api/progress/:id               progress for a module
//   PUT  /api/progress/:id               save progress for a module
//   POST /api/sandbox                    start a fresh sandbox for a lesson or task
//   GET  /api/sandbox                    current sandbox
//   POST /api/check                      run a task's checks inside the sandbox
//   POST /api/feedback                   local LLM comments on the attempt (terminal history + checks)
//   POST /api/explain                    local LLM grades a Feynman-style explanation
//   POST /api/exec                       run a command in the sandbox
//   POST /api/reset                      remove the sandbox
//   GET  /api/reference/:id              searchable command reference for a tower
//   POST /api/type                       type a command into the terminal (not run)
//   GET  /api/custom/:id                 your own pictures/text on the binding places of a tower
//   PUT  /api/custom/:id/:spot           save your name/text (and image as data URL) for one place
//   DELETE /api/custom/:id/:spot         back to the original object
//   GET  /api/custom-img/:id/:file       your uploaded image
//   GET  /api/backup                     download progress + your images and texts as one JSON file
//   POST /api/backup                     restore such a file

import http from "node:http";
import fs from "node:fs/promises";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4321);
const HOST = process.env.HOST || "127.0.0.1";
const OLLAMA_URL = (process.env.OLLAMA_URL || "http://127.0.0.1:11434").replace(/\/$/, "");
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "qwen3:1.7b";
const OLLAMA_NUM_CTX = Number(process.env.OLLAMA_NUM_CTX || 4096);
const TOOLBOX_URL = (process.env.TOOLBOX_URL || "http://127.0.0.1:7700").replace(/\/$/, "");
const TERMINAL_URL = process.env.TERMINAL_URL || "http://localhost:7681";
const MODULES_DIR = process.env.MODULES_DIR || path.join(ROOT, "modules");
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, "data");
const PUBLIC_DIR = path.join(ROOT, "public");
const PROGRESS_FILE = path.join(DATA_DIR, "progress.json");

for (const d of [MODULES_DIR, DATA_DIR]) if (!existsSync(d)) mkdirSync(d, { recursive: true });

const LEVELS = ["basics", "under_the_hood", "exam"];
const ID_RE = /^[a-z0-9][a-z0-9-]{0,40}$/;

// ---------- helpers ----------
function send(res, code, body, headers = {}) {
  const data = typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(code, {
    "Content-Type": typeof body === "object" && !Buffer.isBuffer(body) ? "application/json" : "text/plain",
    "Cache-Control": "no-store",
    ...headers,
  });
  res.end(data);
}

async function readBody(req, limit = 2_000_000) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > limit) throw Object.assign(new Error("Body too large"), { status: 413 });
    chunks.push(c);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw Object.assign(new Error("Invalid JSON"), { status: 400 });
  }
}

async function postJSON(url, body, timeoutMs) {
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`${url} answered ${r.status}: ${text.slice(0, 300)}`);
  return JSON.parse(text);
}

const toolbox = {
  exec: (cmd, timeout = 60) => postJSON(`${TOOLBOX_URL}/exec`, { cmd, timeout, target: "sandbox" }, (timeout + 10) * 1000),
  sandbox: (kind, setup, banner, tag, fresh) => postJSON(`${TOOLBOX_URL}/sandbox`, { kind, setup, banner, tag, fresh }, 1_500_000),
  status: () => fetch(`${TOOLBOX_URL}/sandbox`, { signal: AbortSignal.timeout(10000) }).then((r) => r.json()),
  history: () => fetch(`${TOOLBOX_URL}/history`, { signal: AbortSignal.timeout(15000) }).then((r) => r.json()),
  type: (text) => postJSON(`${TOOLBOX_URL}/type`, { text }, 15000),
  reset: (full) => postJSON(`${TOOLBOX_URL}/reset`, { full: !!full }, 330_000),
};

async function runChecks(task) {
  const results = [];
  for (const c of task.checks || []) {
    const r = await toolbox.exec(c.cmd, c.timeout || 30);
    const got = `${r.stdout}`.trim();
    results.push({ desc: c.desc || c.cmd, pass: r.code !== 125 && new RegExp(c.expect || ".", "m").test(got), got: clip(got, 300) });
  }
  return results;
}

// ---------- modules ----------
const SENSES = ["sight", "sound", "touch", "smell", "taste", "weight", "motion", "scale", "temperature"];

// Walk every lesson (one object = one concept) with its place in the tower.
function* lessons(m) {
  for (const lv of m.levels || [])
    for (const ap of lv.apartments || [])
      for (const room of ap.rooms || []) for (const l of room.spots || []) yield { level: lv, apartment: ap, room, lesson: l };
}

function validateModule(m) {
  const errors = [];
  if (!m || typeof m !== "object") return ["Module must be a JSON object"];
  if (m.schema !== 2) errors.push("schema must be 2 (see modules/SCHEMA.md)");
  if (!ID_RE.test(m.id || "")) errors.push("id: lowercase letters, digits and dashes");
  if (!m.title) errors.push("title is required");
  if (!Array.isArray(m.levels) || !m.levels.length) errors.push("levels must be a non-empty array");
  const ids = new Set();
  const objects = new Set();
  const uniq = (id, at) => {
    if (!ID_RE.test(id || "")) errors.push(`${at}.id invalid`);
    else if (ids.has(id)) errors.push(`${at}.id '${id}' is used twice`);
    ids.add(id);
  };
  const checkTask = (t, at) => {
    if (!t.prompt) errors.push(`${at}.prompt is required`);
    (t.checks || []).forEach((c, k) => {
      if (!c.cmd) errors.push(`${at}.checks[${k}].cmd is required`);
      try {
        new RegExp(c.expect || ".");
      } catch {
        errors.push(`${at}.checks[${k}]: bad regex ${c.expect}`);
      }
    });
  };
  (m.levels || []).forEach((lv, i) => {
    uniq(lv.id, `levels[${i}]`);
    // Level N holds exactly N apartments; only the last level may hold fewer.
    const na = (lv.apartments || []).length,
      last = i === m.levels.length - 1;
    if (na < 1 || na > i + 1 || (!last && na !== i + 1)) errors.push(`levels[${i}]: level ${i + 1} must hold ${i + 1} apartment(s)${last ? " (or fewer, as the last level)" : ""}, has ${na}`);
    (lv.apartments || []).forEach((ap, j) => {
      const at = `levels[${i}].apartments[${j}]`;
      uniq(ap.id, at);
      if (!ap.name) errors.push(`${at}.name is required`);
      if (!Array.isArray(ap.rooms) || !ap.rooms.length) errors.push(`${at}.rooms must be a non-empty array`);
      if (ap.project) checkTask(ap.project, `${at}.project`);
      (ap.rooms || []).forEach((room, k) => {
        const rat = `${at}.rooms[${k}]`;
        uniq(room.id, rat);
        if (!room.name) errors.push(`${rat}.name is required`);
        (room.spots || []).forEach((l, n) => {
          const lat = `${rat}.spots[${n}]`;
          uniq(l.id, lat);
          // Loci binding rules (docs/LOCI-RULES.md), the mechanical part
          for (const f of ["object", "concept", "link", "body", "source"]) if (!l[f]) errors.push(`${lat}.${f} is required`);
          const objKey = String(l.object || "").toLowerCase();
          if (objects.has(objKey)) errors.push(`${lat}: object '${l.object}' already used in this tower`);
          objects.add(objKey);
          const senses = new Set();
          for (const s of l.senses || []) {
            if (!SENSES.includes(s.sense)) errors.push(`${lat}: unknown sense '${s.sense}'`);
            senses.add(s.sense);
            if (String(s.text || "").trim().split(/\s+/).length > 15) errors.push(`${lat}: ${s.sense} line longer than 15 words`);
          }
          if (senses.size < 6) errors.push(`${lat}: needs at least 6 different senses (has ${senses.size})`);
          if ((l.commands || []).length > 2) errors.push(`${lat}: at most 2 commands per object`);
          const nc = (l.cards || []).length;
          if (nc < 2 || nc > 4) errors.push(`${lat}: 2-4 cards per object (has ${nc})`);
          if (String(l.body || "").split(/\s+/).length > 120) errors.push(`${lat}: body longer than 120 words`);
          if (l.source && !/^https:\/\//.test(l.source)) errors.push(`${lat}.source must be an https URL`);
          if (l.task) checkTask(l.task, `${lat}.task`);
        });
      });
    });
  });
  return errors;
}

// Decks added through "Add a deck" (the others ship with Loci Lab and come back with git pull).
const IMPORTED = () => path.join(DATA_DIR, "imported.json");
async function importedIds() {
  try {
    return JSON.parse(await fs.readFile(IMPORTED(), "utf8"));
  } catch {
    return [];
  }
}
async function setImported(ids) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(IMPORTED(), JSON.stringify([...new Set(ids)], null, 1));
}

async function listModules() {
  const imported = await importedIds();
  const files = (await fs.readdir(MODULES_DIR)).filter((f) => f.endsWith(".json"));
  const out = [];
  for (const f of files) {
    try {
      const m = JSON.parse(await fs.readFile(path.join(MODULES_DIR, f), "utf8"));
      if (validateModule(m).length) continue;
      const all = [...lessons(m)];
      out.push({
        id: m.id,
        title: m.title,
        imported: imported.includes(m.id),
        tower: m.tower || "",
        summary: m.summary || "",
        order: m.order ?? 99,
        levels: m.levels.length,
        apartments: m.levels.reduce((n, l) => n + l.apartments.length, 0),
        lessons: all.length,
        tasks: all.filter((x) => x.lesson.task).length + m.levels.reduce((n, l) => n + l.apartments.filter((a) => a.project).length, 0),
      });
    } catch {
      /* skip unreadable files */
    }
  }
  return out.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

async function loadModule(id) {
  if (!ID_RE.test(id || "")) return null;
  try {
    const m = JSON.parse(await fs.readFile(path.join(MODULES_DIR, `${id}.json`), "utf8"));
    return validateModule(m).length ? null : m;
  } catch {
    return null;
  }
}

// Task ids: a lesson's task has the lesson id; an apartment project is "project-<apartment id>".
function findTask(m, taskId) {
  if (!m || !taskId) return null;
  for (const x of lessons(m)) if (x.lesson.id === taskId && x.lesson.task) return { task: x.lesson.task, title: x.lesson.concept, lesson: x.lesson, apartment: x.apartment };
  for (const lv of m.levels)
    for (const ap of lv.apartments)
      if (ap.project && `project-${ap.id}` === taskId) return { task: ap.project, title: ap.project.title || `${ap.name} project`, apartment: ap };
  return null;
}
function findLesson(m, lessonId) {
  for (const x of lessons(m || {})) if (x.lesson.id === lessonId) return x;
  return null;
}

// ---------- progress ----------
let progressCache = null;
let writing = Promise.resolve();
async function readProgress() {
  if (progressCache) return progressCache;
  try {
    progressCache = JSON.parse(await fs.readFile(PROGRESS_FILE, "utf8"));
  } catch {
    progressCache = { modules: {} };
  }
  return progressCache;
}
function saveProgress() {
  writing = writing.then(async () => {
    const tmp = PROGRESS_FILE + ".tmp";
    await fs.writeFile(tmp, JSON.stringify(progressCache, null, 1));
    await fs.rename(tmp, PROGRESS_FILE);
  });
  return writing;
}

// ---------- local LLM ----------
async function askLLM(system, user, schema) {
  const r = await postJSON(
    `${OLLAMA_URL}/api/chat`,
    {
      model: OLLAMA_MODEL,
      stream: false,
      think: false,
      format: schema,
      options: { temperature: 0.2, num_ctx: OLLAMA_NUM_CTX },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    },
    180_000
  );
  const text = r?.message?.content || "";
  try {
    return JSON.parse(text);
  } catch {
    const m = text.match(/\{[\s\S]*\}/);
    if (m) return JSON.parse(m[0]);
    throw new Error("The model did not return JSON");
  }
}

const FEEDBACK_SCHEMA = {
  type: "object",
  properties: {
    verdict: { type: "string", enum: ["correct", "partly", "wrong"] },
    feedback: { type: "string" },
    better: { type: "string" },
  },
  required: ["verdict", "feedback"],
};

const EXPLAIN_SCHEMA = {
  type: "object",
  properties: {
    score: { type: "integer", minimum: 0, maximum: 5 },
    good: { type: "array", items: { type: "string" } },
    missing: { type: "array", items: { type: "string" } },
    wrong: { type: "array", items: { type: "string" } },
    feedback: { type: "string" },
  },
  required: ["score", "missing", "wrong", "feedback"],
};

const TUTOR =
  "You are a strict but friendly DevOps tutor inside a memory-palace learning app. " +
  "Be precise about commands and flags; never invent flags. Keep answers short and concrete. Answer in English.";

const clip = (s, n = 4000) => (s && s.length > n ? s.slice(0, n) + "\n…[truncated]" : s || "");

// ---------- your own images and text on the binding places ----------
const CUSTOM_DIR = path.join(DATA_DIR, "custom");
const IMG_TYPES = { png: "image/png", jpg: "image/jpeg", webp: "image/webp", gif: "image/gif" };
function sniffImage(buf) {
  if (buf.length > 8 && buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") return "png";
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  if (buf.length > 12 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "webp";
  if (buf.length > 6 && buf.toString("ascii", 0, 3) === "GIF") return "gif";
  return null; // SVG and everything else refused: an image must not carry script
}
const customFile = (id) => path.join(CUSTOM_DIR, `${id}.json`);
async function loadCustom(id) {
  try {
    return JSON.parse(await fs.readFile(customFile(id), "utf8"));
  } catch {
    return { spots: {} };
  }
}
async function saveCustom(id, c) {
  await fs.mkdir(CUSTOM_DIR, { recursive: true });
  await fs.writeFile(customFile(id), JSON.stringify(c, null, 2));
}
async function removeImage(id, file) {
  if (file) await fs.rm(path.join(CUSTOM_DIR, id, path.basename(file)), { force: true });
}
const clean = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");

// ---------- routes ----------
async function api(req, res, url) {
  const parts = url.pathname.split("/").filter(Boolean).slice(1); // drop "api"
  const [head, id] = parts;

  if (head === "health" && req.method === "GET") {
    const [tb, ol] = await Promise.allSettled([
      fetch(`${TOOLBOX_URL}/health`, { signal: AbortSignal.timeout(10000) }).then((r) => r.json()),
      fetch(`${OLLAMA_URL}/api/tags`, { signal: AbortSignal.timeout(4000) }).then((r) => r.json()),
    ]);
    const models = ol.status === "fulfilled" ? (ol.value.models || []).map((m) => m.name) : [];
    return send(res, 200, {
      toolbox: tb.status === "fulfilled" ? tb.value : null,
      ollama: ol.status === "fulfilled",
      model: OLLAMA_MODEL,
      modelPresent: models.includes(OLLAMA_MODEL),
      terminalUrl: TERMINAL_URL,
    });
  }

  if (head === "modules") {
    if (req.method === "GET" && !id) return send(res, 200, await listModules());
    if (req.method === "GET" && id) {
      const m = await loadModule(id);
      return m ? send(res, 200, m) : send(res, 404, { error: "Module not found" });
    }
    if (req.method === "POST" && !id) {
      const m = await readBody(req, 5_000_000);
      const errors = validateModule(m);
      if (errors.length) return send(res, 400, { error: "Invalid module", details: errors.slice(0, 20) });
      const existed = await fs.stat(path.join(MODULES_DIR, `${m.id}.json`)).then(() => true, () => false);
      if (existed && !(await importedIds()).includes(m.id)) return send(res, 409, { error: `A built-in deck called "${m.id}" already exists; give yours another id` });
      await fs.writeFile(path.join(MODULES_DIR, `${m.id}.json`), JSON.stringify(m, null, 2));
      await setImported([...(await importedIds()), m.id]);
      return send(res, 201, { ok: true, id: m.id });
    }
    if (req.method === "DELETE" && id && ID_RE.test(id)) {
      const imported = await importedIds();
      if (!imported.includes(id)) return send(res, 403, { error: "Built-in decks can be hidden, not deleted" });
      await fs.rm(path.join(MODULES_DIR, `${id}.json`), { force: true });
      await setImported(imported.filter((x) => x !== id));
      return send(res, 200, { ok: true });
    }
  }

  if (head === "progress" && id && ID_RE.test(id)) {
    const p = await readProgress();
    if (req.method === "GET") return send(res, 200, p.modules[id] || {});
    if (req.method === "PUT") {
      p.modules[id] = await readBody(req);
      await saveProgress();
      return send(res, 200, { ok: true });
    }
  }

  if (head === "exec" && req.method === "POST") {
    const { cmd } = await readBody(req);
    if (!cmd || typeof cmd !== "string") return send(res, 400, { error: "cmd required" });
    return send(res, 200, await toolbox.exec(cmd, 90));
  }

  if (head === "reset" && req.method === "POST") {
    const { full } = await readBody(req);
    return send(res, 200, await toolbox.reset(full));
  }

  if (head === "backup" && req.method === "GET") {
    // Everything that is yours in one JSON file: progress, your own texts and images.
    const out = { kind: "loci-lab-backup", version: 1, at: new Date().toISOString(), progress: await readProgress(), custom: {} };
    try {
      for (const f of (await fs.readdir(CUSTOM_DIR)).filter((f) => f.endsWith(".json"))) {
        const tid = f.slice(0, -5);
        const c = JSON.parse(await fs.readFile(path.join(CUSTOM_DIR, f), "utf8"));
        const images = {};
        for (const sp of Object.values(c.spots || {}))
          if (sp.image) images[sp.image] = (await fs.readFile(path.join(CUSTOM_DIR, tid, sp.image)).catch(() => Buffer.alloc(0))).toString("base64");
        out.custom[tid] = { ...c, images };
      }
    } catch {}
    return send(res, 200, JSON.stringify(out), { "Content-Type": "application/json", "Content-Disposition": `attachment; filename="loci-lab-backup-${out.at.slice(0, 10)}.json"` });
  }

  if (head === "backup" && req.method === "POST") {
    const b = await readBody(req, 200_000_000);
    if (b.kind !== "loci-lab-backup" || !b.progress?.modules) return send(res, 400, { error: "This is not a Loci Lab backup file" });
    progressCache = b.progress;
    await saveProgress();
    for (const [tid, c] of Object.entries(b.custom || {})) {
      if (!ID_RE.test(tid)) continue;
      await fs.mkdir(path.join(CUSTOM_DIR, tid), { recursive: true });
      for (const [name, data] of Object.entries(c.images || {})) {
        const buf = Buffer.from(data, "base64");
        if (/^[a-z0-9-]+\.(png|jpg|webp|gif)$/.test(name) && sniffImage(buf)) await fs.writeFile(path.join(CUSTOM_DIR, tid, name), buf);
      }
      const { images, ...rest } = c;
      await saveCustom(tid, rest);
    }
    return send(res, 200, { ok: true, towers: Object.keys(b.progress.modules).length });
  }

  if (head === "custom-img" && req.method === "GET") {
    const file = parts[2];
    if (!ID_RE.test(id || "") || !/^[a-z0-9-]+\.(png|jpg|webp|gif)$/.test(file || "")) return send(res, 400, { error: "Bad path" });
    try {
      const buf = await fs.readFile(path.join(CUSTOM_DIR, id, file));
      return send(res, 200, buf, { "Content-Type": IMG_TYPES[file.split(".").pop()], "Cache-Control": "max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" });
    } catch {
      return send(res, 404, { error: "Image not found" });
    }
  }

  if (head === "custom") {
    if (!ID_RE.test(id || "")) return send(res, 400, { error: "Bad id" });
    const spot = parts[2];
    if (req.method === "GET" && !spot) return send(res, 200, await loadCustom(id));
    if (!spot || !/^[a-z0-9][a-z0-9-]{0,60}$/.test(spot)) return send(res, 400, { error: "Bad place id" });
    const c = await loadCustom(id);
    const cur = c.spots[spot] || {};
    if (req.method === "DELETE") {
      await removeImage(id, cur.image);
      delete c.spots[spot];
      await saveCustom(id, c);
      return send(res, 200, c);
    }
    if (req.method === "PUT") {
      const b = await readBody(req, 8_000_000);
      const next = { ...cur };
      for (const [k, n] of [["object", 60], ["text", 800]]) if (k in b) next[k] = clean(b[k], n);
      if ("only" in b) next.only = !!b.only;
      if (b.image === null) {
        await removeImage(id, cur.image);
        delete next.image;
      } else if (typeof b.image === "string") {
        const mt = /^data:image\/[a-z+]+;base64,([A-Za-z0-9+/=]+)$/.exec(b.image);
        const buf = mt ? Buffer.from(mt[1], "base64") : null;
        const ext = buf && sniffImage(buf);
        if (!ext) return send(res, 400, { error: "Use a PNG, JPEG, WebP or GIF image" });
        if (buf.length > 5_000_000) return send(res, 413, { error: "Image too large (max 5 MB)" });
        await fs.mkdir(path.join(CUSTOM_DIR, id), { recursive: true });
        const name = `${spot}-${Date.now().toString(36)}.${ext}`;
        await fs.writeFile(path.join(CUSTOM_DIR, id, name), buf);
        await removeImage(id, cur.image);
        next.image = name;
      }
      for (const k of ["object", "text"]) if (!next[k]) delete next[k];
      if (!next.only) delete next.only;
      if (Object.keys(next).length) c.spots[spot] = next;
      else delete c.spots[spot];
      await saveCustom(id, c);
      return send(res, 200, c);
    }
  }

  if (head === "reference" && req.method === "GET" && id) {
    if (!/^[a-z0-9-]+$/.test(id)) return send(res, 400, { error: "Bad id" });
    try {
      return send(res, 200, JSON.parse(await fs.readFile(path.join(MODULES_DIR, "reference", `${id}.json`), "utf8")));
    } catch {
      return send(res, 404, { error: "No reference for this tower yet" });
    }
  }

  if (head === "type" && req.method === "POST") {
    const { text } = await readBody(req);
    if (typeof text !== "string" || !text.trim() || text.length > 4000) return send(res, 400, { error: "Nothing to type" });
    return send(res, 200, await toolbox.type(text));
  }

  if (head === "sandbox" && req.method === "GET") return send(res, 200, await toolbox.status());

  if (head === "sandbox" && req.method === "POST") {
    // Fresh sandbox for a task (with its setup) or for free practice in a lesson.
    const { moduleId, taskId, lessonId, fresh } = await readBody(req);
    const m = await loadModule(moduleId);
    if (!m) return send(res, 404, { error: "Module not found" });
    const kind = m.sandbox?.kind || "docker";
    let setup = "",
      banner = "";
    if (taskId) {
      const found = findTask(m, taskId);
      if (!found) return send(res, 404, { error: "Task not found" });
      setup = found.task.setup || "";
      banner = `\n  \x1b[1;31mTask:\x1b[0m \x1b[1m${found.title}\x1b[0m\n  ${found.task.prompt.replace(/`/g, "")}\n  When done, press Check in Loci Lab.\n`;
    } else {
      const x = findLesson(m, lessonId);
      banner = `\n  \x1b[1;31mPractice:\x1b[0m ${x ? x.lesson.concept : m.title}\n  A fresh sandbox, just for you. Break anything.\n`;
    }
    const r = await toolbox.sandbox(kind, setup, banner, taskId || `lesson:${lessonId}`, !!fresh);
    return send(res, 200, r);
  }

  if (head === "check" && req.method === "POST") {
    const { moduleId, taskId } = await readBody(req);
    const found = findTask(await loadModule(moduleId), taskId);
    if (!found) return send(res, 404, { error: "Task not found" });
    const checks = await runChecks(found.task);
    const pass = checks.length ? checks.every((c) => c.pass) : null;
    return send(res, 200, { checks, pass });
  }

  if (head === "feedback" && req.method === "POST") {
    const { moduleId, taskId, checks, pass } = await readBody(req);
    const m = await loadModule(moduleId);
    const found = findTask(m, taskId);
    if (!found) return send(res, 404, { error: "Task not found" });
    const [hist, snap] = await Promise.allSettled([
      toolbox.history(),
      m.sandbox?.snapshot ? toolbox.exec(m.sandbox.snapshot, 30) : Promise.resolve({ stdout: "" }),
    ]);
    const commands = hist.status === "fulfilled" ? hist.value.commands || [] : [];
    const prompt = [
      `Topic: ${found.title}`,
      `Task: ${found.task.prompt}`,
      found.task.solution ? `Reference solution:\n${found.task.solution}` : "",
      `Commands the student typed in the sandbox terminal (oldest first):\n${clip(commands.slice(-40).join("\n"), 3000) || "(none)"}`,
      `Sandbox state now:\n${clip(snap.status === "fulfilled" ? snap.value.stdout : "", 2500)}`,
      `Automatic checks:\n${(checks || []).map((c) => `- ${c.pass ? "PASS" : "FAIL"}: ${c.desc}${c.pass ? "" : ` (got: ${c.got || "nothing"})`}`).join("\n")}`,
      pass ? "All checks passed." : "Not all checks passed.",
      "Judge the attempt. If all checks passed the verdict is 'correct' unless the commands show a clearly bad practice. " +
        "In 'feedback' say in at most 3 sentences what the student did and, if something failed, the most likely reason. " +
        "Also look at HOW they worked, and if one of these habits shows up, name it in one short sentence: " +
        "removing containers with rm -f but without -v (anonymous volumes left behind); relying on the implicit :latest tag; " +
        "running as root or --privileged without need; secrets passed with -e or --build-arg; publishing on 0.0.0.0 when 127.0.0.1 would do; " +
        "many trial-and-error commands where one inspect or logs would have shown the cause; never checking the result (no ps, inspect, logs or curl). " +
        "Praise one good habit you see (checking with inspect or logs, using names, cleaning up) when there is one. " +
        "In 'better' give one improved or more idiomatic command only if it adds something; otherwise leave it empty.",
    ]
      .filter(Boolean)
      .join("\n\n");
    return send(res, 200, await askLLM(TUTOR, prompt, FEEDBACK_SCHEMA));
  }

  if (head === "explain" && req.method === "POST") {
    const { moduleId, lessonId, text } = await readBody(req);
    const x = findLesson(await loadModule(moduleId), lessonId);
    if (!x) return send(res, 404, { error: "Lesson not found" });
    if (!text || text.trim().length < 20) return send(res, 400, { error: "Write at least a couple of sentences" });
    const l = x.lesson;
    const prompt = [
      `Concept: ${l.concept}`,
      `Reference explanation:\n${l.body}`,
      l.commands?.length ? `Related commands: ${l.commands.map((c) => c.cmd).join("; ")}` : "",
      `Student explanation:\n${clip(text, 4000)}`,
      "Grade it Feynman-style: could a beginner understand this one concept from it? " +
        "score 0-5. 'good': what is right (short items). 'missing': important points from the reference not covered. " +
        "'wrong': factual mistakes (empty if none). 'feedback': 2-3 sentences with the single most useful improvement.",
    ]
      .filter(Boolean)
      .join("\n\n");
    return send(res, 200, await askLLM(TUTOR, prompt, EXPLAIN_SCHEMA));
  }

  return send(res, 404, { error: "Not found" });
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
};

async function serveStatic(res, url) {
  let p = decodeURIComponent(url.pathname);
  if (p === "/") p = "/index.html";
  const file = path.normalize(path.join(PUBLIC_DIR, p));
  if (!file.startsWith(PUBLIC_DIR)) return send(res, 403, "Forbidden");
  try {
    const data = await fs.readFile(file);
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch {
    const html = await fs.readFile(path.join(PUBLIC_DIR, "index.html"));
    res.writeHead(200, { "Content-Type": MIME[".html"] });
    res.end(html);
  }
}

// `node server.js --validate` checks every tower in MODULES_DIR against the loci rules and exits.
if (process.argv.includes("--validate")) {
  let bad = 0;
  for (const f of (await fs.readdir(MODULES_DIR)).filter((f) => f.endsWith(".json"))) {
    const errors = validateModule(JSON.parse(await fs.readFile(path.join(MODULES_DIR, f), "utf8")));
    console.log(`${errors.length ? "FAIL" : "ok  "} ${f}${errors.length ? "\n  " + errors.join("\n  ") : ""}`);
    bad += errors.length > 0;
  }
  process.exit(bad ? 1 : 0);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (url.pathname.startsWith("/api/")) await api(req, res, url);
    else await serveStatic(res, url);
  } catch (e) {
    const status = e.status || (e.name === "TimeoutError" ? 504 : 502);
    const msg =
      e.cause?.code === "ECONNREFUSED"
        ? `Service not reachable (${e.cause.address}:${e.cause.port}). Is it running?`
        : e.message;
    if (!res.headersSent) send(res, status, { error: msg });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Loci Lab on http://${HOST}:${PORT}  model=${OLLAMA_MODEL}  toolbox=${TOOLBOX_URL}`);
});

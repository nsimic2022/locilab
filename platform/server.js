// Loci Lab platform server. Node 22+, no dependencies.
//
//   GET  /api/health                     toolbox + Ollama status
//   GET  /api/modules                    module list
//   GET  /api/modules/:id                one module
//   POST /api/modules                    import a module (JSON body)
//   DELETE /api/modules/:id              remove an imported module
//   GET  /api/progress/:id               progress for a module
//   PUT  /api/progress/:id               save progress for a module
//   POST /api/run                        run a task command in the toolbox and check it
//   POST /api/feedback                   ask the local LLM to comment on a task attempt
//   POST /api/explain                    ask the local LLM to grade a Feynman explanation
//   POST /api/exec                       run a free command in the toolbox
//   POST /api/reset                      reset the lab's Docker state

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
  exec: (cmd, timeout = 60) => postJSON(`${TOOLBOX_URL}/exec`, { cmd, timeout }, (timeout + 10) * 1000),
  reset: (full) => postJSON(`${TOOLBOX_URL}/reset`, { full: !!full }, 130_000),
};

// ---------- modules ----------
function validateModule(m) {
  const errors = [];
  if (!m || typeof m !== "object") return ["Module must be a JSON object"];
  if (!ID_RE.test(m.id || "")) errors.push("id: lowercase letters, digits and dashes");
  if (!m.title) errors.push("title is required");
  if (!Array.isArray(m.rooms) || m.rooms.length === 0) errors.push("rooms must be a non-empty array");
  const seen = new Set();
  (m.rooms || []).forEach((r, i) => {
    const at = `rooms[${i}]`;
    if (!ID_RE.test(r.id || "")) errors.push(`${at}.id invalid`);
    if (seen.has(r.id)) errors.push(`${at}.id duplicated`);
    seen.add(r.id);
    for (const k of ["place", "concept", "image"]) if (!r[k]) errors.push(`${at}.${k} is required`);
    if (!r.levels || typeof r.levels !== "object") errors.push(`${at}.levels is required`);
    else
      for (const lv of Object.keys(r.levels)) {
        if (!LEVELS.includes(lv)) errors.push(`${at}.levels.${lv}: unknown level (use ${LEVELS.join(", ")})`);
        const L = r.levels[lv];
        (L.tasks || []).forEach((t, j) => {
          if (!t.prompt) errors.push(`${at}.levels.${lv}.tasks[${j}].prompt is required`);
          for (const re of [t.check?.expect, t.check?.output].filter(Boolean)) {
            try {
              new RegExp(re);
            } catch {
              errors.push(`${at}.levels.${lv}.tasks[${j}]: bad regex ${re}`);
            }
          }
        });
      }
  });
  return errors;
}

async function listModules() {
  const files = (await fs.readdir(MODULES_DIR)).filter((f) => f.endsWith(".json"));
  const out = [];
  for (const f of files) {
    try {
      const m = JSON.parse(await fs.readFile(path.join(MODULES_DIR, f), "utf8"));
      if (validateModule(m).length) continue;
      out.push({
        id: m.id,
        title: m.title,
        palace: m.palace || "",
        summary: m.summary || "",
        order: m.order ?? 99,
        rooms: m.rooms.length,
      });
    } catch {
      /* skip unreadable files */
    }
  }
  return out.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

async function loadModule(id) {
  if (!ID_RE.test(id)) return null;
  try {
    const m = JSON.parse(await fs.readFile(path.join(MODULES_DIR, `${id}.json`), "utf8"));
    return validateModule(m).length ? null : m;
  } catch {
    return null;
  }
}

function findTask(m, roomId, level, index) {
  const room = m?.rooms.find((r) => r.id === roomId);
  const task = room?.levels?.[level]?.tasks?.[index];
  return task ? { room, task } : null;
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
      await fs.writeFile(path.join(MODULES_DIR, `${m.id}.json`), JSON.stringify(m, null, 2));
      return send(res, 201, { ok: true, id: m.id });
    }
    if (req.method === "DELETE" && id && ID_RE.test(id)) {
      await fs.rm(path.join(MODULES_DIR, `${id}.json`), { force: true });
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

  if (head === "run" && req.method === "POST") {
    const { moduleId, roomId, level, index, cmd } = await readBody(req);
    const found = findTask(await loadModule(moduleId), roomId, level, index);
    if (!found) return send(res, 404, { error: "Task not found" });
    if (!cmd || typeof cmd !== "string") return send(res, 400, { error: "Type a command first" });
    const { task } = found;
    const run = await toolbox.exec(cmd, task.timeout || 90);
    const combined = `${run.stdout}\n${run.stderr}`;
    const checks = [];
    if (task.check?.output) {
      checks.push({ kind: "output", pass: new RegExp(task.check.output, "m").test(combined) });
    }
    if (task.check?.cmd) {
      const c = await toolbox.exec(task.check.cmd, 30);
      const got = `${c.stdout}`.trim();
      checks.push({
        kind: "state",
        pass: new RegExp(task.check.expect || ".", "m").test(got),
        got: clip(got, 400),
      });
    }
    const pass = checks.length ? checks.every((c) => c.pass) : null;
    return send(res, 200, { ...run, checks, pass });
  }

  if (head === "feedback" && req.method === "POST") {
    const { moduleId, roomId, level, index, cmd, stdout, stderr, pass } = await readBody(req);
    const found = findTask(await loadModule(moduleId), roomId, level, index);
    if (!found) return send(res, 404, { error: "Task not found" });
    const { room, task } = found;
    const prompt = [
      `Topic: ${room.concept} (level: ${level})`,
      `Task: ${task.prompt}`,
      task.solution ? `Reference solution: ${task.solution}` : "",
      `Student command:\n${clip(cmd, 2000)}`,
      `Output (stdout):\n${clip(stdout)}`,
      `Output (stderr):\n${clip(stderr)}`,
      pass === true ? "The automatic check PASSED." : pass === false ? "The automatic check FAILED." : "There is no automatic check.",
      "Judge the attempt. If the check passed, verdict is 'correct' unless the command is clearly a bad practice. " +
        "In 'feedback' explain in at most 3 sentences what happened and why. " +
        "In 'better' give an improved or idiomatic command only if it adds something; otherwise leave it empty.",
    ]
      .filter(Boolean)
      .join("\n\n");
    return send(res, 200, await askLLM(TUTOR, prompt, FEEDBACK_SCHEMA));
  }

  if (head === "explain" && req.method === "POST") {
    const { moduleId, roomId, level, text } = await readBody(req);
    const m = await loadModule(moduleId);
    const room = m?.rooms.find((r) => r.id === roomId);
    if (!room) return send(res, 404, { error: "Room not found" });
    if (!text || text.trim().length < 20) return send(res, 400, { error: "Write at least a couple of sentences" });
    const L = room.levels?.[level] || {};
    const prompt = [
      `Concept: ${room.concept}. Level: ${level}.`,
      `What a good explanation should cover (reference points):\n- ${(L.points || []).join("\n- ")}`,
      `Explanation prompt given to the student: ${room.explain || "Explain this concept in your own words."}`,
      `Student explanation:\n${clip(text, 4000)}`,
      "Grade it Feynman-style: could a beginner understand the concept from this? " +
        "score 0-5. 'good': what is right (short items). 'missing': important reference points not covered. " +
        "'wrong': factual mistakes (empty if none). 'feedback': 2-3 sentences with the single most useful improvement.",
    ].join("\n\n");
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

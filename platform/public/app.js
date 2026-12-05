// Loci Lab front end. Vanilla JS, hash routing.
//   #/                      library
//   #/m/<id>                palace (floor plan)
//   #/m/<id>/r/<room>       room page
//   #/m/<id>/walk           walk the palace (recall test)
//   #/m/<id>/review         spaced-repetition review

const $ = (s, el = document) => el.querySelector(s);
const view = $("#view");
const LEVELS = [
  ["basics", "Basics"],
  ["under_the_hood", "Under the hood"],
  ["exam", "Exam"],
];
const STEPS = ["Image", "Key points", "Commands", "Cards", "Task", "Explain"];
const INTERVALS = [0, 0, 1, 3, 7, 16, 35]; // days per Leitner box (1..6)

// ---------- utils ----------
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// escaped text with `code` spans
const rich = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const addDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 2600);
}
async function api(path, opts = {}) {
  const r = await fetch(`/api/${path}`, {
    ...opts,
    headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
    body: opts.body && typeof opts.body !== "string" ? JSON.stringify(opts.body) : opts.body,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data.error || `HTTP ${r.status}`), { details: data.details });
  return data;
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast("Copied");
  } catch {
    toast("Copy failed: select the text instead");
  }
}

// ---------- state ----------
const cache = { modules: {}, progress: {} };
async function getModule(id) {
  if (!cache.modules[id]) cache.modules[id] = await api(`modules/${id}`);
  return cache.modules[id];
}
async function getProgress(id) {
  if (!cache.progress[id]) {
    const p = await api(`progress/${id}`);
    cache.progress[id] = { seen: {}, steps: {}, tasks: {}, explain: {}, cards: {}, walks: [], ...p };
  }
  return cache.progress[id];
}
const saveTimers = {};
function saveProgress(id) {
  clearTimeout(saveTimers[id]);
  saveTimers[id] = setTimeout(() => api(`progress/${id}`, { method: "PUT", body: cache.progress[id] }).catch((e) => toast(`Save failed: ${e.message}`)), 400);
}

function cardsOf(m, filterSeen, p) {
  const out = [];
  for (const r of m.rooms) {
    if (filterSeen && !p.seen[r.id]) continue;
    for (const [lv] of LEVELS)
      (r.levels?.[lv]?.cards || []).forEach((c, i) => out.push({ id: `${r.id}|${lv}|${i}`, room: r, level: lv, ...c }));
  }
  return out;
}
const isDue = (p, cid) => !p.cards[cid] || p.cards[cid].due <= today();

function roomScore(r, p) {
  // one segment per level: done when its task(s) pass and its cards reached box 3
  return LEVELS.map(([lv]) => {
    const L = r.levels?.[lv];
    if (!L) return null;
    const tasksOk = (L.tasks || []).every((_, i) => p.tasks[`${r.id}|${lv}|${i}`]);
    const cardsOk = (L.cards || []).every((_, i) => (p.cards[`${r.id}|${lv}|${i}`]?.box || 0) >= 3);
    return tasksOk && cardsOk;
  }).filter((x) => x !== null);
}

// ---------- status ----------
async function refreshStatus() {
  try {
    const h = await api("health");
    const tb = $("#st-toolbox");
    tb.className = "dot " + (h.toolbox?.docker ? "ok" : h.toolbox ? "warn" : "bad");
    $("#status").title =
      (h.toolbox ? (h.toolbox.docker ? `Lab: Docker ${h.toolbox.docker}` : "Lab: toolbox up, Docker daemon not running (./lab start docker)") : "Lab: toolbox not reachable") +
      "\n" +
      (h.ollama ? (h.modelPresent ? `LLM: ${h.model} ready` : `LLM: Ollama up, run: ollama pull ${h.model}`) : "LLM: Ollama not reachable");
    $("#st-llm").className = "dot " + (h.ollama && h.modelPresent ? "ok" : h.ollama ? "warn" : "bad");
    $("#st-llm-label").textContent = h.model.split(":")[0];
    if (!$("#term-frame").src) $("#term-frame").dataset.src = h.terminalUrl;
  } catch {
    $("#st-toolbox").className = "dot bad";
    $("#st-llm").className = "dot bad";
  }
}
function openTerminal(open = true) {
  const d = $("#drawer"),
    f = $("#term-frame");
  if (open && !f.src) f.src = f.dataset.src || "http://localhost:7681";
  d.classList.toggle("open", open);
  d.setAttribute("aria-hidden", String(!open));
}
$("#term-toggle").onclick = () => openTerminal(!$("#drawer").classList.contains("open"));
$("#term-close").onclick = () => openTerminal(false);

function crumbs(items) {
  $("#crumbs").innerHTML = items.map(([label, href]) => (href ? `<a href="${href}">${esc(label)}</a>` : `<span>${esc(label)}</span>`)).join("<span>/</span>");
}

// ---------- library ----------
async function renderLibrary() {
  crumbs([["Library"]]);
  const mods = await api("modules");
  const progs = await Promise.all(mods.map((m) => getProgress(m.id)));
  view.innerHTML = `
    <section class="lib-head">
      <div>
        <h1>Your memory palaces</h1>
        <p class="muted">Each tool is a building. Each room holds one concept, learned in six steps:
        a vivid image, the key points, the commands, flashcards, a real task in the lab, and explaining it back in your own words.</p>
      </div>
      <form class="import" id="import">
        <strong>Import a module</strong>
        <input type="file" id="imp-file" accept=".json,application/json">
        <details><summary class="small">…or paste JSON</summary><textarea id="imp-text" rows="5" placeholder='{"id": "git", "title": "Git", "rooms": [...]}'></textarea></details>
        <div class="row"><button class="btn" type="submit">Import</button><span class="muted small">Format: modules/SCHEMA.md</span></div>
        <ul class="errors" id="imp-errors"></ul>
      </form>
    </section>
    <section class="lib-grid">
      ${mods
        .map((m, i) => {
          const p = progs[i];
          const done = Object.keys(p.seen || {}).length;
          return `<a class="mod-card" href="#/m/${esc(m.id)}">
            <div class="face">
              <h2>${esc(m.title)}</h2>
              <span class="muted small">${esc(m.palace)} · ${m.rooms} rooms</span>
              <span class="small">${esc(m.summary)}</span>
              <div class="bar" title="${done} of ${m.rooms} rooms visited"><span style="width:${Math.round((done / m.rooms) * 100)}%"></span></div>
            </div>
          </a>`;
        })
        .join("") || `<p class="empty">No modules yet. Import one.</p>`}
    </section>`;

  $("#import").onsubmit = async (e) => {
    e.preventDefault();
    const errs = $("#imp-errors");
    errs.innerHTML = "";
    try {
      const f = $("#imp-file").files[0];
      const text = f ? await f.text() : $("#imp-text").value;
      if (!text.trim()) throw new Error("Choose a file or paste JSON");
      let json;
      try {
        json = JSON.parse(text);
      } catch {
        throw new Error("That is not valid JSON");
      }
      const r = await api("modules", { method: "POST", body: json });
      delete cache.modules[r.id];
      toast(`Imported ${json.title}`);
      renderLibrary();
    } catch (err) {
      errs.innerHTML = [err.message, ...(err.details || [])].map((x) => `<li>${esc(x)}</li>`).join("");
    }
  };
}

// ---------- palace ----------
function snakePos(i, cols) {
  const row = Math.floor(i / cols);
  const col = row % 2 === 0 ? i % cols : cols - 1 - (i % cols);
  return { row: row + 1, col: col + 1 };
}

async function renderPalace(id, highlight) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  crumbs([["Library", "#/"], [m.title]]);
  const cols = Math.min(m.layout?.cols || 3, m.rooms.length);
  const all = cardsOf(m, true, p);
  const due = all.filter((c) => isDue(p, c.id)).length;
  const levelsDone = m.rooms.reduce((n, r) => n + roomScore(r, p).filter(Boolean).length, 0);
  const levelsAll = m.rooms.reduce((n, r) => n + roomScore(r, p).length, 0);
  const lastWalk = p.walks?.at(-1);

  view.innerHTML = `
    <section class="palace-head">
      <div>
        <h1>${esc(m.title)}: ${esc(m.palace || "the palace")}</h1>
        <p class="muted">${esc(m.summary || "")}</p>
        <div class="row">
          <a class="btn red" href="#/m/${esc(id)}/walk">Walk the palace</a>
          <a class="btn" href="#/m/${esc(id)}/review">Review cards${due ? ` (${due} due)` : ""}</a>
        </div>
      </div>
      <div class="stats">
        <div class="stat"><b>${Object.keys(p.seen).length}/${m.rooms.length}</b><span>rooms visited</span></div>
        <div class="stat"><b>${levelsDone}/${levelsAll}</b><span>levels mastered</span></div>
        <div class="stat"><b>${lastWalk ? `${lastWalk.score}/${lastWalk.total}` : "–"}</b><span>last walk</span></div>
      </div>
    </section>
    <div class="plan-wrap">
      <svg class="plan-svg" id="plan-svg" aria-hidden="true"></svg>
      <div class="plan" id="plan" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr))">
        ${m.rooms
          .map((r, i) => {
            const pos = snakePos(i, cols);
            const segs = roomScore(r, p);
            return `<a class="room${highlight === r.id ? " current" : ""}" data-i="${i}" href="#/m/${esc(id)}/r/${esc(r.id)}"
                style="grid-row:${pos.row};grid-column:${pos.col}">
              <span class="num">${i + 1}</span>
              <div><div class="place">${esc(r.place)}</div>
              <div class="concept">${p.seen[r.id] ? esc(r.concept) : "· · ·"}</div></div>
              <div class="meter" title="Basics · Under the hood · Exam">${segs.map((d) => `<i class="${d ? "on" : ""}"></i>`).join("")}</div>
            </a>`;
          })
          .join("")}
      </div>
    </div>
    <p class="legend">Follow the red route from room 1. A concept stays hidden until you visit its room, so the plan doubles as a recall test.
    The three bars per room are Basics, Under the hood and Exam.</p>`;
  drawRoute();
}

function drawRoute() {
  const svg = $("#plan-svg"),
    plan = $("#plan");
  if (!svg || !plan) return;
  const box = svg.getBoundingClientRect();
  const rooms = [...plan.querySelectorAll(".room")].sort((a, b) => a.dataset.i - b.dataset.i);
  const pts = rooms.map((el) => {
    const b = el.getBoundingClientRect();
    return [b.left - box.left + b.width / 2, b.top - box.top + b.height / 2];
  });
  if (pts.length < 2 || window.innerWidth <= 640) {
    svg.innerHTML = "";
    return;
  }
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  svg.innerHTML = `<path d="${d}" fill="none" stroke="var(--path)" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity=".9"/>
    ${pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--path)"/>`).join("")}`;
}
const routeObserver = new ResizeObserver(() => drawRoute());
routeObserver.observe(document.body);

// ---------- room ----------
const roomState = { level: "basics", step: 0, cardIdx: 0, reveal: false };

async function renderRoom(id, roomId) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  const idx = m.rooms.findIndex((r) => r.id === roomId);
  const r = m.rooms[idx];
  if (!r) return renderNotFound();
  if (!p.seen[r.id]) {
    p.seen[r.id] = true;
    saveProgress(id);
  }
  if (roomState.roomKey !== `${id}/${roomId}`) Object.assign(roomState, { roomKey: `${id}/${roomId}`, level: "basics", step: 0, cardIdx: 0, reveal: false });
  crumbs([["Library", "#/"], [m.title, `#/m/${id}`], [`${idx + 1}. ${r.place}`]]);

  const levels = LEVELS.filter(([lv]) => r.levels?.[lv]);
  if (!levels.length) {
    view.innerHTML = `<div class="center"><h1>${esc(r.place)}</h1><p class="empty">This room has no levels yet.</p><a class="btn" href="#/m/${esc(id)}">Back to the plan</a></div>`;
    return;
  }
  if (!r.levels[roomState.level]) roomState.level = levels[0][0];
  const L = r.levels[roomState.level];
  const stepKey = (s) => `${r.id}|${roomState.level}|${s}`;
  const prev = m.rooms[idx - 1],
    next = m.rooms[idx + 1];

  view.innerHTML = `
    <section class="room-head">
      <span class="kicker">Room ${idx + 1} of ${m.rooms.length} · ${esc(m.palace || m.title)}</span>
      <h1>${esc(r.place)}</h1>
      <div class="concept mono" style="color:var(--line);font-size:18px">${esc(r.concept)}</div>
    </section>
    <div class="levels" role="tablist">
      ${levels.map(([lv, label]) => `<button role="tab" data-lv="${lv}" aria-selected="${lv === roomState.level}">${label}</button>`).join("")}
    </div>
    <div class="room-body">
      <ol class="rail">
        ${STEPS.map(
          (s, i) =>
            `<li><button data-step="${i}" class="${p.steps[stepKey(i)] ? "done" : ""}" ${i === roomState.step ? 'aria-current="step"' : ""}><span class="n">${i + 1}</span>${s}</button></li>`
        ).join("")}
      </ol>
      <section class="step" id="step"></section>
    </div>
    <div class="nav-steps" style="margin-top:34px">
      ${prev ? `<a class="btn ghost" href="#/m/${esc(id)}/r/${esc(prev.id)}">← ${esc(prev.place)}</a>` : "<span></span>"}
      ${next ? `<a class="btn ghost" href="#/m/${esc(id)}/r/${esc(next.id)}">${esc(next.place)} →</a>` : `<a class="btn ghost" href="#/m/${esc(id)}">Back to the plan</a>`}
    </div>`;

  view.querySelectorAll("[data-lv]").forEach((b) => (b.onclick = () => Object.assign(roomState, { level: b.dataset.lv, step: 0, cardIdx: 0, reveal: false }) && renderRoom(id, roomId)));
  view.querySelectorAll("[data-step]").forEach((b) => (b.onclick = () => ((roomState.step = +b.dataset.step), renderRoom(id, roomId))));

  const markDone = (s = roomState.step) => {
    if (!p.steps[stepKey(s)]) {
      p.steps[stepKey(s)] = true;
      saveProgress(id);
      view.querySelector(`[data-step="${s}"]`)?.classList.add("done");
    }
  };
  const goNext = () => {
    markDone();
    if (roomState.step < STEPS.length - 1) {
      roomState.step++;
      Object.assign(roomState, { cardIdx: 0, reveal: false });
      renderRoom(id, roomId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const nextBtn = (label = "Next step") => (roomState.step < STEPS.length - 1 ? `<div class="nav-steps"><span></span><button class="btn" id="next" type="button">${label} →</button></div>` : "");
  const host = $("#step");
  const ctx = { m, p, r, L, id, host, markDone, goNext, nextBtn, rerender: () => renderRoom(id, roomId) };
  [stepImage, stepPoints, stepCommands, stepCards, stepTask, stepExplain][roomState.step](ctx);
  $("#next")?.addEventListener("click", goNext);
}

function stepImage({ r, L, host, nextBtn }) {
  host.innerHTML = `
    <h2>Picture it</h2>
    <p class="muted small">Close your eyes and place this scene in the room. The stranger and more vivid, the better it sticks.</p>
    <div class="story">${rich(r.image)}</div>
    ${L.hook ? `<div class="llm"><strong>At this level</strong><span>${rich(L.hook)}</span></div>` : ""}
    ${nextBtn("I can see it")}`;
}

function stepPoints({ L, host, nextBtn }) {
  host.innerHTML = `
    <h2>Key points</h2>
    ${L.points?.length ? `<ul class="points">${L.points.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>` : `<p class="empty">No key points at this level.</p>`}
    ${nextBtn()}`;
}

function stepCommands({ L, host, nextBtn }) {
  const cmds = L.commands || [],
    mns = L.mnemonics || [];
  host.innerHTML = `
    <h2>Commands</h2>
    ${cmds.length ? `<div class="cmds">${cmds.map((c, i) => `<div class="cmd"><code>${esc(c.cmd)}</code><button class="btn ghost small" data-copy="${i}" type="button">Copy</button><span class="desc">${rich(c.desc)}</span></div>`).join("")}</div>` : `<p class="empty">No new commands at this level.</p>`}
    ${mns.length ? `<h3 style="margin-top:12px">Memory hooks</h3>${mns.map((x) => `<div class="mn"><b>${rich(x.cue)}</b><span>${rich(x.meaning)}</span></div>`).join("")}` : ""}
    ${nextBtn()}`;
  host.querySelectorAll("[data-copy]").forEach((b) => (b.onclick = () => copy(cmds[+b.dataset.copy].cmd)));
}

function rateCard(p, cid, grade) {
  const c = p.cards[cid] || { box: 0 };
  let box = grade === "again" ? 1 : grade === "hard" ? Math.max(1, c.box) : grade === "good" ? c.box + 1 : c.box + 2;
  box = Math.min(6, Math.max(1, box));
  p.cards[cid] = { box, due: addDays(grade === "again" ? 0 : INTERVALS[box]), last: today() };
}

function cardHTML(c, reveal) {
  return `<div class="card">
      <div class="q">${rich(c.q)}</div>
      ${reveal ? `<div class="a">${rich(c.a)}</div>` : `<p class="muted small">Answer out loud first, then reveal.</p>`}
      <div class="rate">${
        reveal
          ? `<button class="btn ghost" data-g="again" type="button">Again</button><button class="btn ghost" data-g="hard" type="button">Hard</button>
             <button class="btn" data-g="good" type="button">Good</button><button class="btn" data-g="easy" type="button">Easy</button>`
          : `<button class="btn" id="reveal" type="button">Reveal</button>`
      }</div></div>`;
}

function stepCards({ r, L, p, id, host, markDone, rerender, nextBtn }) {
  const cards = L.cards || [];
  if (!cards.length) {
    host.innerHTML = `<h2>Cards</h2><p class="empty">No cards at this level.</p>${nextBtn()}`;
    return;
  }
  const i = roomState.cardIdx;
  if (i >= cards.length) {
    markDone();
    host.innerHTML = `<h2>Cards</h2><p>All ${cards.length} cards rated. They will come back in <a href="#/m/${esc(id)}/review">Review</a> when they are due.</p>
      <div class="row"><button class="btn ghost" id="again" type="button">Go through again</button></div>${nextBtn()}`;
    $("#again").onclick = () => ((roomState.cardIdx = 0), (roomState.reveal = false), rerender());
    return;
  }
  host.innerHTML = `<h2>Cards <span class="muted small">${i + 1} / ${cards.length}</span></h2>${cardHTML(cards[i], roomState.reveal)}`;
  $("#reveal")?.addEventListener("click", () => ((roomState.reveal = true), rerender()));
  host.querySelectorAll("[data-g]").forEach(
    (b) =>
      (b.onclick = () => {
        rateCard(p, `${r.id}|${roomState.level}|${i}`, b.dataset.g);
        saveProgress(id);
        roomState.cardIdx++;
        roomState.reveal = false;
        rerender();
      })
  );
}

function stepTask(ctx) {
  const { r, L, p, id, host, markDone, nextBtn } = ctx;
  const tasks = L.tasks || [];
  if (!tasks.length) {
    host.innerHTML = `<h2>Task</h2><p class="empty">No lab task at this level.</p>${nextBtn()}`;
    return;
  }
  host.innerHTML = `<h2>Task</h2>
    <p class="muted small">Commands run in the toolbox against the lab's own Docker daemon. Multi-line input is fine. Interactive commands (<code>-it</code>) belong in the Terminal.</p>
    ${tasks
      .map((t, i) => {
        const key = `${r.id}|${roomState.level}|${i}`;
        return `<div class="task" data-t="${i}">
        <div class="row" style="justify-content:space-between"><span class="prompt">${rich(t.prompt)}</span>
          ${p.tasks[key] ? `<span class="badge ok">Passed</span>` : `<span class="badge idle">Not done</span>`}</div>
        ${t.setup ? `<div class="row"><span class="muted small">Needs earlier lab state.</span><button class="btn ghost small" data-act="setup" type="button">Prepare the lab</button></div>` : ""}
        <textarea rows="3" spellcheck="false" placeholder="$ your command" data-cmd></textarea>
        <div class="row">
          <button class="btn" data-act="run" type="button">Run and check</button>
          ${t.hint ? `<button class="btn ghost small" data-act="hint" type="button">Hint</button>` : ""}
          ${t.solution ? `<button class="btn ghost small" data-act="solution" type="button">Show solution</button>` : ""}
        </div>
        <div data-extra></div>
        <div data-result></div>
      </div>`;
      })
      .join("")}
    ${nextBtn()}`;

  host.querySelectorAll(".task").forEach((el) => {
    const i = +el.dataset.t,
      t = tasks[i],
      key = `${r.id}|${roomState.level}|${i}`;
    const out = $("[data-result]", el),
      extra = $("[data-extra]", el),
      ta = $("[data-cmd]", el);
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) $("[data-act=run]", el).click();
    });
    el.querySelectorAll("[data-act]").forEach(
      (b) =>
        (b.onclick = async () => {
          const act = b.dataset.act;
          if (act === "hint") extra.innerHTML = `<div class="llm"><strong>Hint</strong><span>${rich(t.hint)}</span></div>`;
          if (act === "solution")
            extra.innerHTML = `<div class="llm"><strong>Solution</strong><pre>${esc(t.solution)}</pre><div><button class="btn ghost small" type="button" data-use>Put it in the box</button></div></div>`,
              ($("[data-use]", extra).onclick = () => (ta.value = t.solution));
          if (act === "setup") {
            b.disabled = true;
            b.innerHTML = `<span class="spin"></span> Preparing`;
            try {
              const res = await api("exec", { method: "POST", body: { cmd: t.setup } });
              toast(res.code === 0 ? "Lab prepared" : "Setup finished with errors (see output)");
              if (res.code !== 0) out.innerHTML = `<pre class="out"><span class="err">${esc(res.stderr || res.stdout)}</span></pre>`;
            } catch (e) {
              toast(e.message);
            }
            b.disabled = false;
            b.textContent = "Prepare the lab";
          }
          if (act === "run") {
            const cmd = ta.value.trim().replace(/^\$\s*/gm, "");
            if (!cmd) return toast("Type a command first");
            b.disabled = true;
            b.innerHTML = `<span class="spin"></span> Running`;
            out.innerHTML = "";
            try {
              const res = await api("run", { method: "POST", body: { moduleId: id, roomId: r.id, level: roomState.level, index: i, cmd } });
              const badge =
                res.pass === true ? `<span class="badge ok">Check passed</span>` : res.pass === false ? `<span class="badge bad">Check failed</span>` : `<span class="badge warn">No automatic check</span>`;
              const states = (res.checks || []).filter((c) => c.kind === "state" && !c.pass).map((c) => `<span class="muted small">Lab state check got: <code>${esc(c.got || "(nothing)")}</code></span>`);
              out.innerHTML = `<div class="row">${badge}<span class="muted small">exit ${res.code}</span></div>
                <pre class="out">${esc(res.stdout)}${res.stderr ? `<span class="err">${esc(res.stderr)}</span>` : ""}${!res.stdout && !res.stderr ? '<span class="muted">(no output)</span>' : ""}</pre>
                ${states.join("")}
                <div class="llm" data-llm><span class="muted small"><span class="spin"></span> Asking the local model for feedback…</span></div>`;
              if (res.pass) {
                p.tasks[key] = true;
                markDone();
                saveProgress(id);
                el.querySelector(".badge.idle")?.replaceWith(Object.assign(document.createElement("span"), { className: "badge ok", textContent: "Passed" }));
              }
              const llmBox = $("[data-llm]", out);
              api("feedback", { method: "POST", body: { moduleId: id, roomId: r.id, level: roomState.level, index: i, cmd, stdout: res.stdout, stderr: res.stderr, pass: res.pass } })
                .then((f) => {
                  llmBox.innerHTML = `<strong>Tutor (${esc(f.verdict)})</strong><span>${rich(f.feedback)}</span>${f.better ? `<pre>${esc(f.better)}</pre>` : ""}`;
                  if (res.pass === null && f.verdict === "correct") {
                    p.tasks[key] = true;
                    markDone();
                    saveProgress(id);
                  }
                })
                .catch((e) => (llmBox.innerHTML = `<span class="muted small">Tutor unavailable: ${esc(e.message)}</span>`));
            } catch (e) {
              out.innerHTML = `<pre class="out"><span class="err">${esc(e.message)}</span></pre>`;
            }
            b.disabled = false;
            b.textContent = "Run and check";
          }
        })
    );
  });
}

function stepExplain({ r, p, id, host, markDone }) {
  const key = `${r.id}|${roomState.level}`;
  const prev = p.explain[key];
  host.innerHTML = `<h2>Explain it back</h2>
    <p>${rich(r.explain || `Explain ${r.concept} to a colleague who has never used it.`)}</p>
    <p class="muted small">Write it as if teaching a beginner. The local model grades it against this level's key points.</p>
    <textarea class="prose" rows="8" id="expl" placeholder="In my own words…">${esc(prev?.text || "")}</textarea>
    <div class="row"><button class="btn" id="grade" type="button">Grade my explanation</button>
      ${prev ? `<span class="muted small">Last score: ${prev.score}/5</span>` : ""}</div>
    <div id="grade-out"></div>`;
  $("#grade").onclick = async () => {
    const text = $("#expl").value;
    const b = $("#grade"),
      out = $("#grade-out");
    b.disabled = true;
    b.innerHTML = `<span class="spin"></span> Grading`;
    try {
      const g = await api("explain", { method: "POST", body: { moduleId: id, roomId: r.id, level: roomState.level, text } });
      p.explain[key] = { text, score: g.score, at: today() };
      if (g.score >= 4) markDone();
      saveProgress(id);
      const list = (title, xs) => (xs?.length ? `<strong>${title}</strong><ul>${xs.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>` : "");
      out.innerHTML = `<div class="llm"><div class="row"><span class="score">${g.score}/5</span><span>${rich(g.feedback)}</span></div>
        ${list("Got right", g.good)}${list("Missing", g.missing)}${list("Wrong", g.wrong)}</div>`;
    } catch (e) {
      out.innerHTML = `<p class="errors">${esc(e.message)}</p>`;
    }
    b.disabled = false;
    b.textContent = "Grade my explanation";
  };
}

// ---------- walk ----------
async function renderWalk(id) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  crumbs([["Library", "#/"], [m.title, `#/m/${id}`], ["Walk"]]);
  const st = { i: 0, revealed: false, results: [] };
  const draw = () => {
    if (st.i >= m.rooms.length) {
      const score = st.results.filter(Boolean).length;
      p.walks = [...(p.walks || []), { at: today(), score, total: m.rooms.length }].slice(-50);
      saveProgress(id);
      const missed = m.rooms.filter((_, k) => !st.results[k]);
      view.innerHTML = `<div class="center"><h1>Walk complete: ${score}/${m.rooms.length}</h1>
        ${missed.length ? `<p>Revisit these rooms:</p><ul class="points">${missed.map((r) => `<li><a href="#/m/${esc(id)}/r/${esc(r.id)}">${esc(r.place)}</a>: ${esc(r.concept)}</li>`).join("")}</ul>` : `<p>Every room recalled. Walk it again tomorrow, then in three days.</p>`}
        <div class="row"><a class="btn" href="#/m/${esc(id)}">Back to the plan</a><button class="btn ghost" id="again" type="button">Walk again</button></div></div>`;
      $("#again").onclick = () => renderWalk(id);
      return;
    }
    const r = m.rooms[st.i];
    view.innerHTML = `<div class="center">
      <div class="progress"><span style="width:${(st.i / m.rooms.length) * 100}%"></span></div>
      <span class="muted">Room ${st.i + 1} of ${m.rooms.length}</span>
      <div class="walk-plate">
        <div class="big">${esc(r.place)}</div>
        ${
          st.revealed
            ? `<div class="concept mono" style="font-size:20px;color:var(--line)">${esc(r.concept)}</div><div class="small">${rich(r.image)}</div>`
            : `<p class="muted">You step into the ${esc(r.place.toLowerCase())}. What is waiting here, and what does it mean?</p>
               <textarea class="prose" rows="3" placeholder="Optional: type what you remember"></textarea>`
        }
      </div>
      <div class="row">${
        st.revealed
          ? `<button class="btn ghost" data-r="0" type="button">I forgot</button><button class="btn" data-r="1" type="button">I remembered</button>`
          : `<button class="btn red" id="rev" type="button">Reveal</button>`
      }</div></div>`;
    $("#rev")?.addEventListener("click", () => ((st.revealed = true), draw()));
    view.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => (st.results.push(b.dataset.r === "1"), st.i++, (st.revealed = false), draw())));
  };
  draw();
}

// ---------- review ----------
async function renderReview(id) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  crumbs([["Library", "#/"], [m.title, `#/m/${id}`], ["Review"]]);
  const queue = cardsOf(m, true, p).filter((c) => isDue(p, c.id));
  let i = 0,
    reveal = false;
  const draw = () => {
    if (!queue.length) {
      view.innerHTML = `<div class="center"><h1>Nothing due</h1><p class="muted">Cards from rooms you have visited come back here on their schedule (1, 3, 7, 16, 35 days). Visit more rooms or come back later.</p><a class="btn" href="#/m/${esc(id)}">Back to the plan</a></div>`;
      return;
    }
    if (i >= queue.length) {
      view.innerHTML = `<div class="center"><h1>Review done</h1><p>${queue.length} cards reviewed.</p><a class="btn" href="#/m/${esc(id)}">Back to the plan</a></div>`;
      return;
    }
    const c = queue[i];
    const lvLabel = LEVELS.find(([lv]) => lv === c.level)[1];
    view.innerHTML = `<div class="center">
      <div class="progress"><span style="width:${(i / queue.length) * 100}%"></span></div>
      <span class="muted small">${i + 1} / ${queue.length} · ${esc(c.room.place)} · ${lvLabel}</span>
      ${cardHTML(c, reveal)}</div>`;
    $("#reveal")?.addEventListener("click", () => ((reveal = true), draw()));
    view.querySelectorAll("[data-g]").forEach(
      (b) =>
        (b.onclick = () => {
          rateCard(p, c.id, b.dataset.g);
          if (b.dataset.g === "again") queue.push(c);
          saveProgress(id);
          i++;
          reveal = false;
          draw();
        })
    );
  };
  draw();
}

function renderNotFound() {
  view.innerHTML = `<div class="center"><h1>Not found</h1><a class="btn" href="#/">Back to the library</a></div>`;
}

// ---------- router ----------
async function route() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  try {
    if (!parts.length) await renderLibrary();
    else if (parts[0] === "m" && parts.length === 2) await renderPalace(parts[1]);
    else if (parts[0] === "m" && parts[2] === "r") await renderRoom(parts[1], parts[3]);
    else if (parts[0] === "m" && parts[2] === "walk") await renderWalk(parts[1]);
    else if (parts[0] === "m" && parts[2] === "review") await renderReview(parts[1]);
    else renderNotFound();
  } catch (e) {
    view.innerHTML = `<div class="center"><h1>Something went wrong</h1><p class="errors">${esc(e.message)}</p><a class="btn" href="#/">Back to the library</a></div>`;
  }
}
window.addEventListener("hashchange", route);
route();
refreshStatus();
setInterval(refreshStatus, 15000);

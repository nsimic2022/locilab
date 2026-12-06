// Loci Lab front end. Vanilla JS modules, hash routing.
//   #/                          library of towers
//   #/t/<tower>                 3D tower            #/t/<tower>/list   classic list
//   #/t/<tower>/a/<apartment>   apartment floor plan with the objects
//   #/t/<tower>/l/<lesson>      one object = one concept, five steps
//   #/t/<tower>/p/<apartment>   apartment project (multi-step task)
//   #/t/<tower>/walk/<apt>      walk an apartment (recall test)
//   #/t/<tower>/review          spaced-repetition review

import { iconSVG } from "./icons.js";
import { apartmentSVG } from "./plan.js";

const $ = (s, el = document) => el.querySelector(s);
const view = $("#view");
const STEPS = ["Visualize", "Learn", "Cards", "Practice", "Explain"];
const INTERVALS = [0, 0, 1, 3, 7, 16, 35];
const SENSE_LABEL = { sight: "See", sound: "Hear", touch: "Touch", smell: "Smell", taste: "Taste", weight: "Weight", motion: "Motion", scale: "Size", temperature: "Temperature" };
const SENSE_COLOR = { sight: "#2350c8", sound: "#7b2cbf", touch: "#2a9d8f", smell: "#6a994e", taste: "#d4a017", weight: "#6d4c41", motion: "#e5482d", scale: "#3d5a80", temperature: "#00838f" };

// ---------- utils ----------
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const rich = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const today = () => ymd(new Date());
const addDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return ymd(d);
};
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 2800);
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
const store = {
  get: (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return d;
    }
  },
  set: (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  },
};

// ---------- data ----------
const cache = { modules: {}, progress: {} };
async function getModule(id) {
  if (!cache.modules[id]) cache.modules[id] = index(await api(`modules/${id}`));
  return cache.modules[id];
}
// Flatten the tower: every lesson knows its level, apartment and room, in walking order.
function index(m) {
  m._lessons = [];
  m._byId = {};
  m._apt = {};
  m.levels.forEach((lv, li) =>
    lv.apartments.forEach((ap) => {
      m._apt[ap.id] = { ap, lv, li };
      ap.rooms.forEach((room) =>
        (room.spots || []).forEach((l) => {
          const x = { lesson: l, room, ap, lv, li, n: m._lessons.length };
          m._lessons.push(x);
          m._byId[l.id] = x;
        })
      );
    })
  );
  return m;
}
async function getProgress(id) {
  if (!cache.progress[id]) {
    const p = await api(`progress/${id}`);
    cache.progress[id] = { seen: {}, steps: {}, tasks: {}, explain: {}, cards: {}, walks: {}, ...p };
  }
  return cache.progress[id];
}
const saveTimers = {};
function saveProgress(id) {
  clearTimeout(saveTimers[id]);
  saveTimers[id] = setTimeout(() => api(`progress/${id}`, { method: "PUT", body: cache.progress[id] }).catch((e) => toast(`Save failed: ${e.message}`)), 400);
}
const lessonDone = (p, l) => STEPS.every((_, i) => p.steps[`${l.id}|${i}`]) || (p.steps[`${l.id}|0`] && (l.task ? p.tasks[l.id] : true) && (l.cards || []).every((_, i) => (p.cards[`${l.id}|${i}`]?.box || 0) >= 3));
const lessonState = (p, l) => (lessonDone(p, l) ? "done" : p.seen[l.id] ? "seen" : "new");
function aptProgress(p, ap) {
  const ls = ap.rooms.flatMap((r) => r.spots || []);
  return { done: ls.filter((l) => lessonDone(p, l)).length, total: ls.length };
}
const num = (m, l) => m._byId[l.id].n + 1; // tower-wide running number
const starred = (p, l) => !!(l.task && p.tasks[l.id]);
const isDue = (p, cid) => !p.cards[cid] || p.cards[cid].due <= today();
function rateCard(p, cid, grade) {
  const c = p.cards[cid] || { box: 0 };
  let box = grade === "again" ? 1 : grade === "hard" ? Math.max(1, c.box) : grade === "good" ? c.box + 1 : c.box + 2;
  box = Math.min(6, Math.max(1, box));
  p.cards[cid] = { box, due: addDays(grade === "again" ? 0 : INTERVALS[box]), last: today() };
}

// ---------- chrome: breadcrumbs, back, status, terminal ----------
let backHref = null;
function crumbs(items) {
  $("#crumbs").innerHTML = items.map(([label, href]) => (href ? `<a href="${href}">${esc(label)}</a>` : `<span>${esc(label)}</span>`)).join(`<span class="sep">›</span>`);
  const up = [...items].reverse().find(([, href], i) => href && i > 0) || items.filter(([, h]) => h).at(-1);
  backHref = items.length > 1 ? up?.[1] || "#/" : null;
  $("#back").style.visibility = backHref ? "visible" : "hidden";
}
$("#back").onclick = () => backHref && (location.hash = backHref);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && backHref && !/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) location.hash = backHref;
});

let terminalUrl = "http://localhost:7681";
function reloadTerminal() {
  $("#term-frame").src = `${terminalUrl}/?t=${Date.now()}`;
}
$("#term-reload").onclick = reloadTerminal;
const split = $("#split");
if (store.get("termHidden", false)) split.classList.add("term-hidden");
document.documentElement.style.setProperty("--term-w", store.get("termW", "44%"));
$("#term-toggle").onclick = () => {
  split.classList.toggle("term-hidden");
  store.set("termHidden", split.classList.contains("term-hidden"));
};
(() => {
  const rz = $("#resizer");
  let drag = false;
  rz.addEventListener("pointerdown", (e) => {
    drag = true;
    rz.classList.add("drag");
    rz.setPointerCapture(e.pointerId);
    $("#term-frame").style.pointerEvents = "none";
  });
  rz.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const w = Math.min(75, Math.max(22, ((window.innerWidth - e.clientX) / window.innerWidth) * 100));
    document.documentElement.style.setProperty("--term-w", `${w.toFixed(1)}%`);
  });
  rz.addEventListener("pointerup", () => {
    drag = false;
    rz.classList.remove("drag");
    $("#term-frame").style.pointerEvents = "";
    store.set("termW", getComputedStyle(document.documentElement).getPropertyValue("--term-w").trim());
  });
})();

async function refreshStatus() {
  try {
    const h = await api("health");
    terminalUrl = h.terminalUrl || terminalUrl;
    if (!$("#term-frame").src) reloadTerminal();
    const tb = h.toolbox;
    $("#st-toolbox").className = "dot " + (tb?.engine ? "ok" : tb ? "warn" : "bad");
    const sb = tb?.sandbox;
    $("#st-sbx").className = "dot " + (sb?.preparing ? "busy" : sb?.running ? "ok" : "");
    $("#term-sub").textContent = sb?.preparing ? "preparing a fresh sandbox…" : sb?.running ? "fresh sandbox running" : "no sandbox yet: the terminal starts a practice sandbox";
    $("#status").title =
      (tb ? (tb.engine ? `Lab engine: Docker ${tb.engine}${tb.mirror ? ", image cache on" : ""}` : "Lab: controller up, engine starting") : "Lab: controller not reachable (./lab start)") +
      "\n" +
      (h.ollama ? (h.modelPresent ? `LLM: ${h.model} ready` : `LLM: Ollama up, model ${h.model} missing`) : "LLM: Ollama not reachable (./lab connect)");
    $("#st-llm").className = "dot " + (h.ollama && h.modelPresent ? "ok" : h.ollama ? "warn" : "bad");
    $("#st-llm-label").textContent = h.model.split(":")[0];
  } catch {
    $("#st-toolbox").className = "dot bad";
    $("#st-llm").className = "dot bad";
  }
}

// ---------- library ----------
async function renderLibrary() {
  crumbs([["Library"]]);
  const towers = await api("modules");
  const progs = await Promise.all(towers.map((t) => getProgress(t.id)));
  view.innerHTML = `
    <section class="lib-head">
      <div>
        <h1>Your memory towers</h1>
        <p class="muted">Each tool is a tower you walk down, level by level. Level 1 has one apartment, level 2 two, level 3 three…
        Every apartment has its own floor plan, and every object in it holds exactly one concept, felt with all your senses.</p>
      </div>
      <form class="import" id="import">
        <strong>Import a tower</strong>
        <input type="file" id="imp-file" accept=".json,application/json">
        <div class="row"><button class="btn" type="submit">Import</button><span class="muted small">Rules: docs/LOCI-RULES.md</span></div>
        <ul class="errors" id="imp-errors"></ul>
      </form>
    </section>
    <section class="lib-grid">
      ${
        towers
          .map((t, i) => {
            const seen = Object.keys(progs[i].seen || {}).length;
            return `<a class="tower-card" href="#/t/${esc(t.id)}">
              <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3 L22 9 H10Z M8 10 H24 V15 H8Z M5 16 H27 V22 H5Z M2 23 H30 V29 H2Z" fill="#e8d7b0" stroke="#5b4636" stroke-width="1.4" stroke-linejoin="round"/></svg>
              <h2>${esc(t.title)}</h2>
              <span class="muted small">${esc(t.tower)} · ${t.levels} levels · ${t.apartments} apartments · ${t.lessons} objects · ${t.tasks} tasks</span>
              <span class="small">${esc(t.summary)}</span>
              <div class="bar" title="${seen} of ${t.lessons} objects visited"><span style="width:${Math.round((seen / Math.max(1, t.lessons)) * 100)}%"></span></div>
            </a>`;
          })
          .join("") || `<p class="empty">No towers yet. Import one.</p>`
      }
    </section>`;
  $("#import").onsubmit = async (e) => {
    e.preventDefault();
    const errs = $("#imp-errors");
    errs.innerHTML = "";
    try {
      const f = $("#imp-file").files[0];
      if (!f) throw new Error("Choose a file");
      let json;
      try {
        json = JSON.parse(await f.text());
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

// ---------- tower ----------
let disposeTower = null;
async function renderTower(id, mode) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  crumbs([["Library", "#/"], [m.title]]);
  const all = m._lessons;
  const due = all.filter((x) => p.seen[x.lesson.id]).flatMap((x) => (x.lesson.cards || []).map((_, i) => `${x.lesson.id}|${i}`)).filter((cid) => isDue(p, cid)).length;
  const done = all.filter((x) => lessonDone(p, x.lesson)).length;
  const tasksDone = Object.keys(p.tasks).length;
  const nextUp = all.find((x) => !lessonDone(p, x.lesson));
  view.innerHTML = `
    <section class="page-head">
      <div>
        <h1>${esc(m.title)}: ${esc(m.tower || "the tower")}</h1>
        <p class="muted">${esc(m.summary || "")}</p>
        <div class="row">
          <span class="seg"><a href="#/t/${esc(id)}" ${mode !== "list" ? 'aria-current="page"' : ""}>Tower</a><a href="#/t/${esc(id)}/list" ${mode === "list" ? 'aria-current="page"' : ""}>List</a></span>
          ${nextUp ? `<a class="btn red" href="#/t/${esc(id)}/l/${esc(nextUp.lesson.id)}">Continue: ${esc(nextUp.lesson.object)}</a>` : ""}
          <a class="btn ghost" href="#/t/${esc(id)}/review">Review${due ? ` (${due} due)` : ""}</a>
        </div>
      </div>
      <div class="stats">
        <div class="stat"><b>${done}/${all.length}</b><span>objects mastered</span></div>
        <div class="stat"><b>${tasksDone}</b><span>tasks passed</span></div>
        <div class="stat"><b>${m.levels.length}</b><span>levels</span></div>
      </div>
    </section>
    <div id="tower-body"></div>`;
  const body = $("#tower-body");
  if (mode === "list") return renderList(m, p, body);
  body.innerHTML = `<div class="tower3d" id="tower3d"><span class="tower-hint">Drag to turn · scroll to zoom · click a house to enter</span></div>
    <div class="levels-list">${m.levels
      .map(
        (lv, i) => `<div class="lvl-row"><b>Level ${i + 1}</b><div class="lvl-apts">${lv.apartments
          .map((ap) => {
            const ap_ = aptProgress(p, ap);
            return `<a class="apt-chip" href="#/t/${esc(id)}/a/${esc(ap.id)}">${esc(ap.name)}<span>${esc(lv.name || "")} · ${ap_.done}/${ap_.total}</span></a>`;
          })
          .join("")}</div></div>`
      )
      .join("")}</div>`;
  try {
    const { mountTower } = await import("./tower3d.js");
    disposeTower = mountTower($("#tower3d"), m, (ap) => aptProgress(p, ap), (ap) => (location.hash = `#/t/${id}/a/${ap.id}`));
  } catch (e) {
    $("#tower3d").innerHTML = `<p class="empty" style="padding:20px">3D view unavailable (${esc(e.message)}). Use the levels below or the List view.</p>`;
  }
}

function renderList(m, p, host) {
  const id = m.id;
  host.innerHTML = `<div class="toc">${m.levels
    .map(
      (lv, i) => `<details open><summary>Level ${i + 1}${lv.name ? `: ${esc(lv.name)}` : ""}<span class="count">${lv.apartments.length} apartment${lv.apartments.length > 1 ? "s" : ""}</span></summary>
      ${lv.apartments
        .map((ap) => {
          const pr = aptProgress(p, ap);
          return `<details ${pr.done < pr.total && pr.done > 0 ? "open" : ""}><summary>${esc(ap.name)}<span class="count">${pr.done}/${pr.total}</span></summary>
          ${ap.rooms
            .map(
              (room) => `<details><summary>${esc(room.name)}<span class="count">${(room.spots || []).length}</span></summary><ul>${(room.spots || [])
                .map((l) => {
                  const st = lessonState(p, l);
                  return `<li><a href="#/t/${esc(id)}/l/${esc(l.id)}"><span class="num-badge">${num(m, l)}</span><span>${esc(l.concept)}<br><span class="obj">${esc(l.object)}${l.task ? " · task" : ""}</span></span><span class="mark ${st}">${starred(p, l) ? '<span class="star">★</span> ' : ""}${st === "done" ? "✓ done" : st === "seen" ? "visited" : ""}</span></a></li>`;
                })
                .join("")}</ul></details>`
            )
            .join("")}
          <ul><li><a href="#/t/${esc(id)}/a/${esc(ap.id)}"><span></span><span>Open floor plan</span><span></span></a></li>
          ${ap.project ? `<li><a href="#/t/${esc(id)}/p/${esc(ap.id)}"><span></span><span><b>Project:</b> ${esc(ap.project.title || "")}</span><span class="mark ${p.tasks[`project-${ap.id}`] ? "done" : ""}">${p.tasks[`project-${ap.id}`] ? "✓ done" : ""}</span></a></li>` : ""}</ul>
          </details>`;
        })
        .join("")}</details>`
    )
    .join("")}</div>`;
}

// ---------- apartment ----------
async function renderApartment(id, aptId) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  const A = m._apt[aptId];
  if (!A) return renderNotFound();
  const { ap, lv, li } = A;
  crumbs([["Library", "#/"], [m.title, `#/t/${id}`], [`Level ${li + 1}`, `#/t/${id}`], [ap.name]]);
  const pr = aptProgress(p, ap);
  const next = ap.rooms.flatMap((r) => r.spots || []).find((l) => !lessonDone(p, l));
  view.innerHTML = `
    <section class="page-head compact">
      <div>
        <span class="kicker">Level ${li + 1}${lv.name ? ` · ${esc(lv.name)}` : ""}</span>
        <h1>${esc(ap.name)}</h1>
        <p class="muted">${esc(ap.summary || "")} Enter through ${esc(ap.entrance || "the entrance")} and follow the red route from object 1.</p>
        <div class="row">
          ${next ? `<a class="btn red" href="#/t/${esc(id)}/l/${esc(next.id)}">${pr.done ? "Continue" : "Start"}: ${esc(next.object)}</a>` : ""}
          <a class="btn" href="#/t/${esc(id)}/walk/${esc(ap.id)}">Walk this apartment</a>
          ${ap.project ? `<a class="btn ghost" href="#/t/${esc(id)}/p/${esc(ap.id)}">Project${p.tasks[`project-${ap.id}`] ? " ✓" : ""}</a>` : ""}
        </div>
      </div>
      <div class="stats"><div class="stat"><b>${pr.done}/${pr.total}</b><span>objects mastered</span></div></div>
    </section>
    <div class="plan-wrap">
      <div class="plan-box">${apartmentSVG(ap, (lid) => lessonState(p, m._byId[lid].lesson), { href: (l) => `#/t/${id}/l/${l.id}`, number: (l) => num(m, l), starred: (l) => starred(p, l) })}</div>
      <nav class="side-list" aria-label="Objects in walking order">${ap.rooms
        .map(
          (room) => `<div class="room-col"><h3>${esc(room.name)}</h3>${(room.spots || [])
            .map((l) => `<a href="#/t/${esc(id)}/l/${esc(l.id)}"><span class="num-badge">${num(m, l)}</span>${iconSVG(l.icon, l.colors, 26)}<span>${esc(l.object)}</span><span class="mark ${lessonState(p, l)}" style="margin-left:auto">${starred(p, l) ? "★" : ""}${lessonDone(p, l) ? " ✓" : ""}</span></a>`)
            .join("")}</div>`
        )
        .join("")}</nav>
    </div>`;
}

// ---------- lesson ----------
const ls = { key: null, step: 0, sense: 0, cardIdx: 0, reveal: false, timer: null };
async function renderLesson(id, lessonId) {
  stopWatch();
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  const x = m._byId[lessonId];
  if (!x) return renderNotFound();
  const { lesson: l, room, ap, li } = x;
  if (!p.seen[l.id]) {
    p.seen[l.id] = true;
    saveProgress(id);
  }
  if (ls.key !== `${id}/${lessonId}`) {
    clearInterval(ls.timer);
    Object.assign(ls, { key: `${id}/${lessonId}`, step: 0, sense: 0, cardIdx: 0, reveal: false });
  }
  crumbs([["Library", "#/"], [m.title, `#/t/${id}`], [`Level ${li + 1}`, `#/t/${id}`], [ap.name, `#/t/${id}/a/${ap.id}`], [room.name]]);
  const prev = m._lessons[x.n - 1],
    next = m._lessons[x.n + 1];
  const sk = (s) => `${l.id}|${s}`;
  view.innerHTML = `
    <section class="lesson-head">
      <div class="pic">${iconSVG(l.icon, l.colors, 92)}<span class="num-badge big">${num(m, l)}</span>${starred(p, l) ? '<span class="pic-star">★</span>' : ""}</div>
      <div>
        <span class="kicker">${esc(ap.name)} · ${esc(room.name)} · object ${x.n + 1 - m._lessons.findIndex((y) => y.ap === ap)} of ${ap.rooms.reduce((n, r) => n + (r.spots || []).length, 0)}</span>
        <h1>${esc(l.object)}</h1>
        <div class="concept-line">${rich(l.concept)}</div>
      </div>
    </section>
    <div class="lesson-body">
      <ol class="rail">${STEPS.map((s, i) => `<li><button data-step="${i}" class="${p.steps[sk(i)] ? "done" : ""}" ${i === ls.step ? 'aria-current="step"' : ""}><span class="n">${i + 1}</span>${s}</button></li>`).join("")}</ol>
      <section class="step" id="step"></section>
    </div>
    <div class="nav-steps" style="margin-top:30px">
      ${prev ? `<a class="btn ghost" href="#/t/${esc(id)}/l/${esc(prev.lesson.id)}">← ${esc(prev.lesson.object)}</a>` : "<span></span>"}
      <a class="btn ghost" href="#/t/${esc(id)}/a/${esc(ap.id)}">Floor plan</a>
      ${next ? `<a class="btn ghost" href="#/t/${esc(id)}/l/${esc(next.lesson.id)}">${esc(next.lesson.object)} →</a>` : `<a class="btn ghost" href="#/t/${esc(id)}">Back to the tower</a>`}
    </div>`;
  view.querySelectorAll("[data-step]").forEach((b) => (b.onclick = () => (clearInterval(ls.timer), (ls.step = +b.dataset.step), renderLesson(id, lessonId))));
  const markDone = (s = ls.step) => {
    if (!p.steps[sk(s)]) {
      p.steps[sk(s)] = true;
      saveProgress(id);
      view.querySelector(`[data-step="${s}"]`)?.classList.add("done");
    }
  };
  const goNext = () => {
    markDone();
    clearInterval(ls.timer);
    if (ls.step < STEPS.length - 1) {
      ls.step++;
      Object.assign(ls, { cardIdx: 0, reveal: false });
      renderLesson(id, lessonId);
      view.scrollTo({ top: 0, behavior: "smooth" });
    } else if (next) location.hash = `#/t/${id}/l/${next.lesson.id}`;
  };
  const nextBtn = (label = "Next step") => `<div class="nav-steps"><span></span><button class="btn" id="next" type="button">${label} →</button></div>`;
  const ctx = { m, p, l, x, id, host: $("#step"), markDone, goNext, nextBtn, rerender: () => renderLesson(id, lessonId) };
  [stepVisualize, stepLearn, stepCards, stepPractice, stepExplain][ls.step](ctx);
  $("#next")?.addEventListener("click", goNext);
}

function stepVisualize({ l, host, nextBtn, rerender, markDone }) {
  const senses = l.senses || [];
  const shown = senses.slice(0, ls.sense);
  const all = ls.sense >= senses.length;
  host.innerHTML = `
    <h2>Visualize</h2>
    <p class="muted small">Close your eyes after each line and feel it before you go on. One object, one concept: every sense below points to the same thing.</p>
    <div class="senses">${shown.map((s) => `<div class="sense" style="--c:${SENSE_COLOR[s.sense] || "var(--line)"}"><b>${SENSE_LABEL[s.sense] || esc(s.sense)}</b><span>${rich(s.text)}</span></div>`).join("")}</div>
    ${all ? `<div class="link-line">${rich(l.link)}</div>` : ""}
    <div class="row">${
      all
        ? `<button class="btn ghost" id="again" type="button">Replay</button>`
        : `<button class="btn" id="sense-next" type="button">${ls.sense ? "Next sense" : "Begin"}</button><button class="btn ghost" id="sense-play" type="button">${ls.timer ? "Pause" : "Play all (4 s each)"}</button>`
    }</div>
    ${all ? nextBtn("I can feel it") : ""}`;
  $("#sense-next")?.addEventListener("click", () => {
    ls.sense++;
    rerender();
  });
  $("#sense-play")?.addEventListener("click", () => {
    if (ls.timer) {
      clearInterval(ls.timer);
      ls.timer = null;
      return rerender();
    }
    ls.sense++;
    ls.timer = setInterval(() => {
      ls.sense++;
      if (ls.sense >= senses.length) clearInterval(ls.timer), (ls.timer = null);
      rerender();
    }, 4000);
    rerender();
  });
  $("#again")?.addEventListener("click", () => ((ls.sense = 0), rerender()));
  if (all) markDone();
}

function stepLearn({ l, host, nextBtn }) {
  const cmds = l.commands || [];
  host.innerHTML = `
    <h2>Learn</h2>
    <div class="body-text">${rich(l.body)}</div>
    ${cmds.length ? `<div class="cmds">${cmds.map((c, i) => `<div class="cmd"><code>${esc(c.cmd)}</code><button class="btn ghost small" data-copy="${i}" type="button">Copy</button><span class="desc">${rich(c.desc)}</span></div>`).join("")}</div>` : ""}
    ${l.source ? `<p class="small">Official docs: <a href="${esc(l.source)}" target="_blank" rel="noopener">${esc(l.source.replace(/^https:\/\//, ""))}</a></p>` : ""}
    ${nextBtn()}`;
  host.querySelectorAll("[data-copy]").forEach((b) => (b.onclick = () => copy(cmds[+b.dataset.copy].cmd)));
}

function cardHTML(c, reveal) {
  return `<div class="card"><div class="q">${rich(c.q)}</div>
    ${reveal ? `<div class="a">${rich(c.a)}</div>` : `<p class="muted small">Answer out loud first, then reveal.</p>`}
    <div class="rate">${
      reveal
        ? `<button class="btn ghost" data-g="again" type="button">Again</button><button class="btn ghost" data-g="hard" type="button">Hard</button><button class="btn" data-g="good" type="button">Good</button><button class="btn" data-g="easy" type="button">Easy</button>`
        : `<button class="btn" id="reveal" type="button">Reveal</button>`
    }</div></div>`;
}

function stepCards({ l, p, id, host, markDone, rerender, nextBtn }) {
  const cards = l.cards || [];
  const i = ls.cardIdx;
  if (i >= cards.length) {
    markDone();
    host.innerHTML = `<h2>Cards</h2><p>All ${cards.length} cards rated. They come back in Review when due.</p><div class="row"><button class="btn ghost" id="again" type="button">Go through again</button></div>${nextBtn()}`;
    $("#again").onclick = () => ((ls.cardIdx = 0), (ls.reveal = false), rerender());
    return;
  }
  host.innerHTML = `<h2>Cards <span class="muted small">${i + 1} / ${cards.length}</span></h2>${cardHTML(cards[i], ls.reveal)}`;
  $("#reveal")?.addEventListener("click", () => ((ls.reveal = true), rerender()));
  host.querySelectorAll("[data-g]").forEach(
    (b) =>
      (b.onclick = () => {
        rateCard(p, `${l.id}|${i}`, b.dataset.g);
        saveProgress(id);
        ls.cardIdx++;
        ls.reveal = false;
        rerender();
      })
  );
}

// A task: start a fresh sandbox, work in the terminal. The lab watches the sandbox
// and confirms with a star as soon as the checks pass; Check runs them on demand.
let watcher = null;
function stopWatch() {
  if (watcher) clearInterval(watcher.timer);
  watcher = null;
}
function taskBlock(host, { m, p, id, taskId, task, title, onPass }) {
  host.insertAdjacentHTML(
    "beforeend",
    `<div class="task">
      <div class="row" style="justify-content:space-between"><span class="prompt">${rich(task.prompt)}</span>
        <span data-state>${p.tasks[taskId] ? `<span class="badge ok"><span class="star">★</span> Passed</span>` : `<span class="badge idle">Not done</span>`}</span></div>
      <ol class="small muted" style="margin:0;padding-left:18px"><li>Press <b>Start task</b>: the sandbox is wiped clean and prepared for this task in a second or two.</li>
        <li>Type in the terminal on the right. The lab watches the sandbox and gives you a <b>★</b> the moment it is right.</li></ol>
      <div class="row">
        <button class="btn red" data-act="start" type="button">Start task</button>
        <button class="btn" data-act="check" type="button">Check now</button>
        <button class="btn ghost small" data-act="fresh" type="button" title="Throw the sandbox away and start a brand-new container">Brand-new container</button>
        ${task.hint ? `<button class="btn ghost small" data-act="hint" type="button">Hint</button>` : ""}
        ${task.solution ? `<button class="btn ghost small" data-act="solution" type="button">Solution</button>` : ""}
        <span class="watching muted small" data-watch hidden><span class="dot busy"></span> watching your terminal…</span>
      </div>
      <div data-extra></div><div data-result></div>
    </div>`
  );
  const el = host.lastElementChild;
  const out = $("[data-result]", el),
    extra = $("[data-extra]", el),
    watchEl = $("[data-watch]", el);

  const showChecks = (r) =>
    `<ul class="checks">${r.checks.map((c) => `<li><span>${c.pass ? "✅" : "⬜"}</span><span>${rich(c.desc)}</span></li>`).join("")}</ul>`;

  function celebrate(r) {
    stopWatch();
    watchEl.hidden = true;
    const first = !p.tasks[taskId];
    p.tasks[taskId] = true;
    saveProgress(id);
    $("[data-state]", el).innerHTML = `<span class="badge ok"><span class="star">★</span> Passed</span>`;
    out.innerHTML = `<div class="star-burst" aria-live="polite"><span class="big-star">★</span><div><strong>Done!</strong> ${first ? "You earned a star for this task." : "Passed again."}</div></div>
      ${showChecks(r)}<div class="llm" data-llm><span class="muted small"><span class="spin"></span> Your tutor is reading what you typed…</span></div>`;
    onPass?.();
    const box = $("[data-llm]", out);
    api("feedback", { method: "POST", body: { moduleId: id, taskId, checks: r.checks, pass: true } })
      .then((f) => (box.innerHTML = `<strong>Tutor</strong><span>${rich(f.feedback)}</span>${f.better ? `<pre>${esc(f.better)}</pre>` : ""}`))
      .catch((e) => (box.innerHTML = `<span class="muted small">Tutor unavailable: ${esc(e.message)}</span>`));
  }

  async function check(manual) {
    if (watcher?.busy && !manual) return;
    if (watcher) watcher.busy = true;
    try {
      const r = await api("check", { method: "POST", body: { moduleId: id, taskId } });
      if (r.pass) return celebrate(r);
      if (manual) {
        out.innerHTML = `<div class="row"><span class="badge bad">Not yet</span></div>${showChecks(r)}
          <div class="llm" data-llm><span class="muted small"><span class="spin"></span> Your tutor is reading what you typed…</span></div>`;
        const box = $("[data-llm]", out);
        api("feedback", { method: "POST", body: { moduleId: id, taskId, checks: r.checks, pass: false } })
          .then((f) => (box.innerHTML = `<strong>Tutor</strong><span>${rich(f.feedback)}</span>${f.better ? `<pre>${esc(f.better)}</pre>` : ""}`))
          .catch((e) => (box.innerHTML = `<span class="muted small">Tutor unavailable: ${esc(e.message)}</span>`));
      } else out.innerHTML = `<p class="small muted">Progress</p>${showChecks(r)}`;
    } catch (e) {
      if (manual) out.innerHTML = `<p class="errors">${esc(e.message)}</p>`;
    } finally {
      if (watcher) watcher.busy = false;
    }
  }

  function watch() {
    stopWatch();
    if (p.tasks[taskId] && !watcher) {
      /* already passed: still watch, a re-run earns "passed again" */
    }
    watchEl.hidden = false;
    watcher = { timer: setInterval(() => check(false), 4000), busy: false };
  }

  // if the running sandbox already belongs to this task, resume watching
  api("sandbox")
    .then((sb) => sb.running && sb.tag === taskId && watch())
    .catch(() => {});

  el.querySelectorAll("[data-act]").forEach(
    (b) =>
      (b.onclick = async () => {
        const act = b.dataset.act;
        if (act === "hint") extra.innerHTML = `<div class="llm"><strong>Hint</strong><span>${rich(task.hint)}</span></div>`;
        if (act === "solution") extra.innerHTML = `<div class="llm"><strong>Solution</strong><pre>${esc(task.solution)}</pre><div><button class="btn ghost small" data-copy type="button">Copy</button></div></div>`;
        $("[data-copy]", extra)?.addEventListener("click", () => copy(task.solution));
        if (act === "start" || act === "fresh") {
          stopWatch();
          b.disabled = true;
          b.innerHTML = `<span class="spin"></span> Preparing sandbox`;
          $("#st-sbx").className = "dot busy";
          $("#term-sub").textContent = "preparing the sandbox… (the very first one builds its image, 1–3 min)";
          if (split.classList.contains("term-hidden")) $("#term-toggle").click();
          try {
            const r = await api("sandbox", { method: "POST", body: { moduleId: id, taskId, fresh: act === "fresh" } });
            reloadTerminal();
            toast(r.reused ? `Sandbox wiped and ready in ${r.seconds}s` : `New sandbox ready in ${r.seconds}s`);
            out.innerHTML = r.setup && r.setup.code !== 0 ? `<pre class="small"><span style="color:var(--bad)">Setup reported:\n${esc(r.setup.stderr || r.setup.stdout)}</span></pre>` : "";
            watch();
          } catch (e) {
            out.innerHTML = `<p class="errors">${esc(e.message)}</p>`;
          }
          b.disabled = false;
          b.textContent = act === "fresh" ? "Brand-new container" : "Restart task";
          refreshStatus();
        }
        if (act === "check") {
          b.disabled = true;
          b.innerHTML = `<span class="spin"></span> Checking`;
          await check(true);
          b.disabled = false;
          b.textContent = "Check now";
        }
      })
  );
}

function stepPractice({ m, p, l, id, host, markDone, nextBtn }) {
  host.innerHTML = `<h2>Practice</h2>`;
  if (l.task) {
    taskBlock(host, { m, p, id, taskId: l.id, task: l.task, title: l.concept, onPass: () => markDone() });
  } else {
    host.insertAdjacentHTML(
      "beforeend",
      `<div class="task"><span class="prompt">No checked task for this object. Try the commands in a fresh sandbox.</span>
      <div class="row"><button class="btn red" id="free" type="button">Start fresh sandbox</button></div></div>`
    );
    $("#free").onclick = async (e) => {
      const b = e.currentTarget;
      b.disabled = true;
      b.innerHTML = `<span class="spin"></span> Preparing`;
      try {
        await api("sandbox", { method: "POST", body: { moduleId: id, lessonId: l.id } });
        reloadTerminal();
        markDone();
      } catch (err) {
        toast(err.message);
      }
      b.disabled = false;
      b.textContent = "Restart fresh sandbox";
    };
  }
  host.insertAdjacentHTML("beforeend", nextBtn());
}

function stepExplain({ p, l, id, host, markDone, nextBtn }) {
  const prev = p.explain[l.id];
  host.innerHTML = `<h2>Explain it back</h2>
    <p>${rich(l.explain || `In two or three sentences, explain to a beginner: ${l.concept}.`)}</p>
    <textarea rows="6" id="expl" placeholder="In my own words…">${esc(prev?.text || "")}</textarea>
    <div class="row"><button class="btn" id="grade" type="button">Grade my explanation</button>${prev ? `<span class="muted small">Last score: ${prev.score}/5</span>` : ""}</div>
    <div id="grade-out"></div>${nextBtn("Next object")}`;
  $("#grade").onclick = async () => {
    const text = $("#expl").value,
      b = $("#grade"),
      out = $("#grade-out");
    b.disabled = true;
    b.innerHTML = `<span class="spin"></span> Grading`;
    try {
      const g = await api("explain", { method: "POST", body: { moduleId: id, lessonId: l.id, text } });
      p.explain[l.id] = { text, score: g.score, at: today() };
      if (g.score >= 4) markDone();
      saveProgress(id);
      const list = (t, xs) => (xs?.length ? `<strong>${t}</strong><ul>${xs.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>` : "");
      out.innerHTML = `<div class="llm"><div class="row"><span class="score">${g.score}/5</span><span>${rich(g.feedback)}</span></div>${list("Got right", g.good)}${list("Missing", g.missing)}${list("Wrong", g.wrong)}</div>`;
    } catch (e) {
      out.innerHTML = `<p class="errors">${esc(e.message)}</p>`;
    }
    b.disabled = false;
    b.textContent = "Grade my explanation";
  };
}

// ---------- project ----------
async function renderProject(id, aptId) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  const A = m._apt[aptId];
  if (!A?.ap.project) return renderNotFound();
  const { ap, li } = A;
  crumbs([["Library", "#/"], [m.title, `#/t/${id}`], [`Level ${li + 1}`, `#/t/${id}`], [ap.name, `#/t/${id}/a/${ap.id}`], ["Project"]]);
  view.innerHTML = `<div class="step" style="max-width:820px"><span class="kicker">${esc(ap.name)} · project</span><h1>${esc(ap.project.title || "Project")}</h1>
    ${ap.project.intro ? `<p class="body-text">${rich(ap.project.intro)}</p>` : ""}<div id="proj"></div></div>`;
  taskBlock($("#proj"), { m, p, id, taskId: `project-${ap.id}`, task: ap.project, title: ap.project.title });
}

// ---------- walk ----------
async function renderWalk(id, aptId) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  const A = m._apt[aptId];
  if (!A) return renderNotFound();
  const { ap, li } = A;
  crumbs([["Library", "#/"], [m.title, `#/t/${id}`], [ap.name, `#/t/${id}/a/${ap.id}`], ["Walk"]]);
  const items = ap.rooms.flatMap((room) => (room.spots || []).map((l) => ({ l, room })));
  const st = { i: 0, revealed: false, results: [], reverse: false };
  const draw = () => {
    if (st.i >= items.length) {
      const score = st.results.filter(Boolean).length;
      p.walks[ap.id] = [...(p.walks[ap.id] || []), { at: today(), score, total: items.length, reverse: st.reverse }].slice(-30);
      saveProgress(id);
      const missed = items.filter((_, k) => !st.results[k]);
      view.innerHTML = `<div class="center"><h1>Walk complete: ${score}/${items.length}</h1>
        ${missed.length ? `<p>Visit these again:</p><ul>${missed.map(({ l }) => `<li><a href="#/t/${esc(id)}/l/${esc(l.id)}">${esc(l.object)}</a>: ${rich(l.concept)}</li>`).join("")}</ul>` : `<p>Every object recalled. Walk it again tomorrow, then in three days.</p>`}
        <div class="row"><a class="btn" href="#/t/${esc(id)}/a/${esc(ap.id)}">Back to the floor plan</a><button class="btn ghost" id="again" type="button">Walk again</button></div></div>`;
      $("#again").onclick = () => renderWalk(id, aptId);
      return;
    }
    const { l, room } = items[st.i];
    const front = st.reverse
      ? `<div class="concept-line">${rich(l.concept)}</div><p class="muted">Which object in the ${esc(room.name.toLowerCase())} holds this? See it, hear it, feel it.</p>`
      : `<span class="num-badge big">${num(m, l)}</span>${iconSVG(l.icon, l.colors, 120)}<div class="big">${esc(l.object)}</div><p class="muted">You are in the ${esc(room.name.toLowerCase())}. What does this object hold?</p>`;
    const back = st.reverse
      ? `${iconSVG(l.icon, l.colors, 120)}<div class="big">${esc(l.object)}</div><div>${rich(l.link)}</div>`
      : `<div class="concept-line">${rich(l.concept)}</div><div>${rich(l.link)}</div>`;
    view.innerHTML = `<div class="center">
      <div class="row" style="justify-content:space-between"><span class="muted">${esc(ap.name)} · object ${st.i + 1} of ${items.length}</span>
        ${st.i === 0 && !st.revealed ? `<label class="small"><input type="checkbox" id="rev" ${st.reverse ? "checked" : ""}> Reverse (concept → object)</label>` : ""}</div>
      <div class="progress"><span style="width:${(st.i / items.length) * 100}%"></span></div>
      <div class="walk-plate">${front}${st.revealed ? back : ""}</div>
      <div class="row">${st.revealed ? `<button class="btn ghost" data-r="0" type="button">I forgot</button><button class="btn" data-r="1" type="button">I remembered</button>` : `<button class="btn red" id="show" type="button">Reveal</button>`}</div></div>`;
    $("#rev")?.addEventListener("change", (e) => ((st.reverse = e.target.checked), draw()));
    $("#show")?.addEventListener("click", () => ((st.revealed = true), draw()));
    view.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => (st.results.push(b.dataset.r === "1"), st.i++, (st.revealed = false), draw())));
  };
  draw();
}

// ---------- review ----------
async function renderReview(id) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  crumbs([["Library", "#/"], [m.title, `#/t/${id}`], ["Review"]]);
  const queue = m._lessons.filter((x) => p.seen[x.lesson.id]).flatMap((x) => (x.lesson.cards || []).map((c, i) => ({ ...c, cid: `${x.lesson.id}|${i}`, x })).filter((c) => isDue(p, c.cid)));
  let i = 0,
    reveal = false;
  const draw = () => {
    if (!queue.length || i >= queue.length) {
      view.innerHTML = `<div class="center"><h1>${queue.length ? "Review done" : "Nothing due"}</h1><p class="muted">${queue.length ? `${queue.length} cards reviewed.` : "Cards from objects you visited come back after 1, 3, 7, 16 and 35 days."}</p><a class="btn" href="#/t/${esc(id)}">Back to the tower</a></div>`;
      return;
    }
    const c = queue[i];
    view.innerHTML = `<div class="center"><div class="progress"><span style="width:${(i / queue.length) * 100}%"></span></div>
      <div class="row">${iconSVG(c.x.lesson.icon, c.x.lesson.colors, 48)}<span class="muted small">${i + 1} / ${queue.length} · ${esc(c.x.ap.name)} · ${esc(c.x.room.name)} · ${esc(c.x.lesson.object)}</span></div>
      ${cardHTML(c, reveal)}</div>`;
    $("#reveal")?.addEventListener("click", () => ((reveal = true), draw()));
    view.querySelectorAll("[data-g]").forEach(
      (b) =>
        (b.onclick = () => {
          rateCard(p, c.cid, b.dataset.g);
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
  crumbs([["Library", "#/"], ["Not found"]]);
  view.innerHTML = `<div class="center"><h1>Not found</h1><a class="btn" href="#/">Back to the library</a></div>`;
}

// ---------- router ----------
async function route() {
  if (disposeTower) disposeTower(), (disposeTower = null);
  stopWatch();
  clearInterval(ls.timer);
  ls.timer = null;
  const [a, id, kind, sub] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  try {
    if (!a) await renderLibrary();
    else if (a === "t" && !kind) await renderTower(id);
    else if (a === "t" && kind === "list") await renderTower(id, "list");
    else if (a === "t" && kind === "a") await renderApartment(id, sub);
    else if (a === "t" && kind === "l") await renderLesson(id, sub);
    else if (a === "t" && kind === "p") await renderProject(id, sub);
    else if (a === "t" && kind === "walk") await renderWalk(id, sub);
    else if (a === "t" && kind === "review") await renderReview(id);
    else renderNotFound();
  } catch (e) {
    view.innerHTML = `<div class="center"><h1>Something went wrong</h1><p class="errors">${esc(e.message)}</p><a class="btn" href="#/">Back to the library</a></div>`;
  }
  view.scrollTop = 0;
}
window.addEventListener("hashchange", route);
route();
refreshStatus();
setInterval(refreshStatus, 10000);

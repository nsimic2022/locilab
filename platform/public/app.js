// Loci Lab front end. Vanilla JS modules, hash routing.
//   #/                          library of towers
//   #/t/<tower>                 3D tower            #/t/<tower>/list   classic list
//   #/t/<tower>/a/<apartment>   apartment floor plan with the objects
//   #/t/<tower>/l/<lesson>      one object = one concept, five steps
//   #/t/<tower>/p/<apartment>   apartment project (multi-step task)
//   #/t/<tower>/walk/<apt>      walk an apartment (recall test)
//   #/t/<tower>/review          spaced-repetition review
//   #/t/<tower>/ref[/<query>]   searchable command reference, linked back to the tower
//   #/t/<tower>/exam            timed exam: random tasks, no hints, a score at the end
//   #/t/<tower>/tour            walk the whole tower in 3D, house by house, recalling every object
//   #/t/<tower>/stats           what you forget most, what you have never done, exam history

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
const rich = (s) =>
  esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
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
// Put a command at the terminal prompt (pasted, not run): the learner reads it and presses Enter.
async function typeInTerminal(text) {
  const split = $("#split");
  if (split.classList.contains("term-hidden")) $("#term-toggle").click();
  try {
    const r = await api("type", { method: "POST", body: { text } });
    if (!r.ok) throw new Error(r.error || "terminal not ready");
    toast("In the terminal: press Enter to run it");
    const f = $("#term-frame");
    f.focus();
    try {
      f.contentWindow.focus();
    } catch {}
  } catch (e) {
    await copy(text);
    toast(`${e.message}. Copied instead.`);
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
const cache = { modules: {}, progress: {}, custom: {} };
async function getModule(id) {
  if (!cache.modules[id]) {
    const [mod, custom] = await Promise.all([api(`modules/${id}`), api(`custom/${id}`).catch(() => ({ spots: {} }))]);
    cache.custom[id] = custom;
    cache.modules[id] = applyCustom(index(mod), custom);
  }
  return cache.modules[id];
}
// Your own image, name and text on a binding place replace the given ones everywhere.
function applyCustom(m, c) {
  for (const { lesson: l } of m._lessons) {
    l._orig ||= { object: l.object };
    const u = c.spots?.[l.id] || {};
    l.object = u.object || l._orig.object;
    l.image = u.image ? `/api/custom-img/${m.id}/${u.image}` : null;
    l.mine = u.text || "";
    l.only = !!(u.only && u.text);
    l.custom = !!(u.object || u.image || u.text);
  }
  return m;
}
// The picture of an object: yours if you added one, otherwise the drawn icon.
const pic = (l, size) => (l.image ? `<img class="own-pic" src="${esc(l.image)}" width="${size}" height="${size}" alt="${esc(l.object)}" loading="lazy">` : iconSVG(l.icon, l.colors, size));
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
  p.cards[cid] = { box, due: addDays(grade === "again" ? 0 : INTERVALS[box]), last: today(), lapses: (c.lapses || 0) + (grade === "again" ? 1 : 0) };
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
// ---------- decks: the header menu, the library and "Add a deck" ----------
// A deck is a tower. The header menu switches what you are learning; the library shows them all;
// "Add a deck" is only for importing new ones (and backups).
let decksCache = null;
async function getDecks(force) {
  if (!decksCache || force) decksCache = await api("modules");
  return decksCache;
}
const hiddenDecks = () => store.get("decks.hidden", []);
const deckPct = (t, p) => Math.round((Object.keys(p.seen || {}).length / Math.max(1, t.lessons)) * 100);
async function deckStats(t) {
  const p = await getProgress(t.id);
  const passed = Object.values(p.tasks || {}).filter(Boolean).length;
  return { pct: deckPct(t, p), passed };
}
async function updateDeckButton() {
  const id = store.get("deck", null);
  let decks = await getDecks().catch(() => []);
  if (id && !decks.some((d) => d.id === id)) decks = await getDecks(true).catch(() => []);
  const t = decks.find((d) => d.id === id);
  $("#deck-name").textContent = t ? t.title : "Choose a deck";
  $("#deck-pct").textContent = t ? `${(await deckStats(t)).pct}%` : "";
}
function setDeck(id) {
  if (id && store.get("deck", null) !== id) {
    store.set("deck", id);
    updateDeckButton();
  }
}
async function openDeckMenu() {
  const menu = $("#deck-menu");
  const decks = (await getDecks(true)).filter((d) => !hiddenDecks().includes(d.id));
  const cur = store.get("deck", null);
  const rows = await Promise.all(decks.map(async (t) => ({ t, ...(await deckStats(t)) })));
  menu.innerHTML = `${rows
    .map(
      ({ t, pct, passed }) => `<a role="menuitem" class="deck-item${t.id === cur ? " current" : ""}" href="#/t/${esc(t.id)}">
        <span class="deck-item-title">${t.id === cur ? "✓ " : ""}${esc(t.title)}</span>
        <span class="muted small">${t.levels} levels · ${t.lessons} objects · ${passed}/${t.tasks} tasks</span>
        <span class="bar"><span style="width:${pct}%"></span></span></a>`
    )
    .join("") || `<p class="muted small" style="padding:10px">No decks yet.</p>`}
    <div class="deck-foot"><a role="menuitem" href="#/">All decks</a><a role="menuitem" href="#/add">＋ Add a deck</a></div>`;
  menu.hidden = false;
  $("#deck-btn").setAttribute("aria-expanded", "true");
}
function closeDeckMenu() {
  $("#deck-menu").hidden = true;
  $("#deck-btn").setAttribute("aria-expanded", "false");
}
$("#deck-btn").onclick = (e) => {
  e.stopPropagation();
  $("#deck-menu").hidden ? openDeckMenu() : closeDeckMenu();
};
document.addEventListener("click", (e) => !e.target.closest("#deck") && closeDeckMenu());
document.addEventListener("keydown", (e) => e.key === "Escape" && closeDeckMenu());
$("#deck-menu").addEventListener("click", (e) => e.target.closest("a") && closeDeckMenu());

async function renderLibrary() {
  crumbs([["Decks"]]);
  const towers = (await getDecks(true)).filter((t) => !hiddenDecks().includes(t.id));
  const cur = store.get("deck", null);
  const stats = await Promise.all(towers.map(deckStats));
  view.innerHTML = `
    <section class="lib-head">
      <div>
        <h1>What do you want to learn?</h1>
        <p class="muted">Each deck is a tower you walk down, level by level. Level 1 has one apartment, level 2 two, level 3 three…
        Every apartment has its own floor plan, and every object in it holds exactly one concept, felt with all your senses.
        Switch decks any time from the <b>Deck</b> menu at the top.</p>
      </div>
    </section>
    <section class="lib-grid">
      ${towers
        .map((t, i) => {
          const s = stats[i];
          return `<a class="tower-card${t.id === cur ? " current" : ""}" href="#/t/${esc(t.id)}">
              <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3 L22 9 H10Z M8 10 H24 V15 H8Z M5 16 H27 V22 H5Z M2 23 H30 V29 H2Z" fill="#e8d7b0" stroke="#5b4636" stroke-width="1.4" stroke-linejoin="round"/></svg>
              <h2>${esc(t.title)}${t.id === cur ? ` <span class="badge">current</span>` : ""}</h2>
              <span class="muted small">${esc(t.tower)} · ${t.levels} levels · ${t.apartments} apartments · ${t.lessons} objects · ${t.tasks} tasks</span>
              <span class="small">${esc(t.summary)}</span>
              <div class="bar" title="${s.pct}% of objects visited"><span style="width:${s.pct}%"></span></div>
              <span class="muted small">${s.pct}% visited · ${s.passed} tasks passed</span>
            </a>`;
        })
        .join("")}
      <a class="tower-card add-card" href="#/add"><span class="add-plus">＋</span><h2>Add a deck</h2><span class="muted small">Import a new tower, show hidden ones, back up your progress.</span></a>
    </section>`;
}

async function renderAdd() {
  crumbs([["Decks", "#/"], ["Add a deck"]]);
  const all = await getDecks(true);
  const hidden = hiddenDecks();
  view.innerHTML = `
    <section class="page-head"><h1>Add a deck</h1><p class="lede">Import a tower someone wrote (or you wrote) as a JSON file. It's checked against the loci rules before it's added.</p></section>
    <div class="add-grid">
      <form class="import" id="import">
        <strong>Import a tower</strong>
        <input type="file" id="imp-file" accept=".json,application/json">
        <span class="muted small">…or paste its JSON:</span>
        <textarea id="imp-text" rows="5" placeholder='{"schema": 2, "id": "my-tool", ...}' spellcheck="false"></textarea>
        <div class="row"><button class="btn" type="submit">Import</button><span class="muted small">Rules: docs/LOCI-RULES.md · format: modules/SCHEMA.md</span></div>
        <ul class="errors" id="imp-errors"></ul>
      </form>
      <div class="import">
        <strong>Your decks</strong>
        <ul class="deck-admin">${all
          .map(
            (t) => `<li><span><b>${esc(t.title)}</b> <span class="muted small">${t.imported ? "imported" : "built-in"} · ${t.lessons} objects</span></span>
              <span class="row tight"><button class="btn ghost small" data-hide="${esc(t.id)}" type="button">${hidden.includes(t.id) ? "Show" : "Hide"}</button>${t.imported ? `<button class="btn ghost small" data-del="${esc(t.id)}" type="button">Delete</button>` : ""}</span></li>`
          )
          .join("")}</ul>
        <strong style="margin-top:10px">Backup</strong>
        <div class="row"><a class="btn ghost small" href="/api/backup" download>Download backup</a>
          <label class="btn ghost small" for="restore-file">Restore…</label><input type="file" id="restore-file" accept=".json,application/json" hidden></div>
        <span class="muted small">Progress, stars, exams and your own images and texts, in one file.</span>
      </div>
    </div>`;
  view.querySelectorAll("[data-hide]").forEach(
    (b) =>
      (b.onclick = () => {
        const id = b.dataset.hide;
        const h = hiddenDecks();
        store.set("decks.hidden", h.includes(id) ? h.filter((x) => x !== id) : [...h, id]);
        renderAdd();
      })
  );
  view.querySelectorAll("[data-del]").forEach(
    (b) =>
      (b.onclick = async () => {
        if (!confirm(`Delete the deck "${b.dataset.del}"? Your progress in it is kept in case you import it again.`)) return;
        try {
          await api(`modules/${b.dataset.del}`, { method: "DELETE" });
          if (store.get("deck", null) === b.dataset.del) store.set("deck", null);
          toast("Deck deleted");
          updateDeckButton();
          renderAdd();
        } catch (e) {
          toast(e.message);
        }
      })
  );
  $("#restore-file").onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const b = JSON.parse(await f.text());
      if (b.kind !== "loci-lab-backup") throw new Error("This is not a Loci Lab backup file");
      if (!confirm(`Replace your current progress with the backup from ${b.at?.slice(0, 10) || "?"}?`)) return;
      const r = await api("backup", { method: "POST", body: b });
      cache.progress = {};
      cache.custom = {};
      cache.modules = {};
      toast(`Restored ${r.towers} tower(s)`);
      route();
    } catch (err) {
      toast(err.message);
    }
  };
  $("#import").onsubmit = async (e) => {
    e.preventDefault();
    const errs = $("#imp-errors");
    errs.innerHTML = "";
    try {
      const f = $("#imp-file").files[0];
      const text = f ? await f.text() : $("#imp-text").value.trim();
      if (!text) throw new Error("Choose a file or paste the JSON");
      let json;
      try {
        json = JSON.parse(text);
      } catch {
        throw new Error("That is not valid JSON");
      }
      const r = await api("modules", { method: "POST", body: json });
      delete cache.modules[r.id];
      store.set("decks.hidden", hiddenDecks().filter((x) => x !== r.id));
      toast(`Imported ${json.title}`);
      location.hash = `#/t/${r.id}`;
    } catch (err) {
      errs.innerHTML = [err.message, ...(err.details || [])].map((x) => `<li>${esc(x)}</li>`).join("");
    }
  };
}

// ---------- tower ----------
let disposeTower = null;
async function renderTower(id, mode) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  crumbs([["Decks", "#/"], [m.title]]);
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
          <a class="btn ghost" href="#/t/${esc(id)}/tour" title="Walk the whole tower in 3D and recall every object in order">Walk the tower</a>
          <a class="btn ghost" href="#/t/${esc(id)}/exam" title="Random tasks against the clock, no hints">Exam</a>
          <a class="btn ghost" href="#/t/${esc(id)}/stats" title="What you forget, what you have not practised yet">Stats</a>
          <a class="btn ghost" href="#/t/${esc(id)}/ref" title="Every command, searchable, linked to its place in the tower">Reference</a>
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
  crumbs([["Decks", "#/"], [m.title, `#/t/${id}`], [`Level ${li + 1}`, `#/t/${id}`], [ap.name]]);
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
            .map((l) => `<a href="#/t/${esc(id)}/l/${esc(l.id)}"><span class="num-badge">${num(m, l)}</span>${pic(l, 26)}<span>${esc(l.object)}</span><span class="mark ${lessonState(p, l)}" style="margin-left:auto">${starred(p, l) ? "★" : ""}${lessonDone(p, l) ? " ✓" : ""}</span></a>`)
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
  crumbs([["Decks", "#/"], [m.title, `#/t/${id}`], [`Level ${li + 1}`, `#/t/${id}`], [ap.name, `#/t/${id}/a/${ap.id}`], [room.name]]);
  const prev = m._lessons[x.n - 1],
    next = m._lessons[x.n + 1];
  const sk = (s) => `${l.id}|${s}`;
  view.innerHTML = `
    <section class="lesson-head">
      <div class="pic">${pic(l, 92)}<span class="num-badge big">${num(m, l)}</span>${starred(p, l) ? '<span class="pic-star">★</span>' : ""}</div>
      <div>
        <span class="kicker">${esc(ap.name)} · ${esc(room.name)} · object ${x.n + 1 - m._lessons.findIndex((y) => y.ap === ap)} of ${ap.rooms.reduce((n, r) => n + (r.spots || []).length, 0)}</span>
        <div class="title-row"><h1>${esc(l.object)}</h1><button class="btn ghost small" id="make-mine" type="button" title="Use your own image, name or text on this place">✎ ${l.custom ? "Edit my version" : "Make it yours"}</button></div>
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
  $("#make-mine").onclick = () => openCustomizer(m, l, () => renderLesson(id, lessonId));
  [stepVisualize, stepLearn, stepCards, stepPractice, stepExplain][ls.step](ctx);
  $("#next")?.addEventListener("click", goNext);
}

function stepVisualize({ l, host, nextBtn, rerender, markDone }) {
  const senses = l.only ? [] : l.senses || [];
  const shown = senses.slice(0, ls.sense);
  const all = ls.sense >= senses.length;
  host.innerHTML = `
    <h2>Visualize</h2>
    <p class="muted small">Close your eyes after each line and feel it before you go on. One object, one concept: every sense below points to the same thing.</p>
    ${l.mine ? `<div class="mine"><b>Your picture</b><span>${esc(l.mine)}</span></div>` : ""}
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
    ${cmds.length ? `<div class="cmds">${cmds.map((c, i) => `<div class="cmd"><code>${esc(c.cmd)}</code><span class="row tight"><button class="btn ghost small" data-copy="${i}" type="button">Copy</button><button class="btn ghost small" data-type="${i}" type="button" title="Paste at the terminal prompt">▶ Terminal</button></span><span class="desc">${rich(c.desc)}</span></div>`).join("")}</div>` : ""}
    ${l.source ? `<p class="small">Official docs: <a href="${esc(l.source)}" target="_blank" rel="noopener">${esc(l.source.replace(/^https:\/\//, ""))}</a></p>` : ""}
    ${nextBtn()}`;
  host.querySelectorAll("[data-copy]").forEach((b) => (b.onclick = () => copy(cmds[+b.dataset.copy].cmd)));
  host.querySelectorAll("[data-type]").forEach((b) => (b.onclick = () => typeInTerminal(cmds[+b.dataset.type].cmd)));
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
      <div class="row" style="justify-content:space-between"><span class="prompt">${task.kind === "fix" ? `<span class="badge fix" title="Something is broken on purpose: find out what, then repair it">🔧 Fix it</span> ` : ""}${rich(task.prompt)}</span>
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
      ${(task.checks || []).length ? `<details class="verify" open><summary>Check it yourself <span class="muted small">— run these when you think you are done; the lab runs the same checks for the ★</span></summary>
        <ol class="vlist">${task.checks
          .map(
            (c, i) => `<li data-v="${i}"><span class="vmark" aria-hidden="true">⬜</span><div>
              <b>${rich(c.desc)}</b>
              <div class="vcmd"><code>${esc(c.verify || c.cmd)}</code><span class="row tight"><button class="btn ghost small" data-vtype="${i}" type="button" title="Paste at the terminal prompt">▶ Terminal</button><button class="btn ghost small" data-vcopy="${i}" type="button">Copy</button></span></div>
              ${c.see ? `<span class="muted small">You should see: <b>${esc(c.see)}</b></span>` : ""}
              <span class="vgot small" hidden></span></div></li>`
          )
          .join("")}</ol></details>` : ""}
      <div data-extra></div><div data-result></div>
    </div>`
  );
  const el = host.lastElementChild;
  const out = $("[data-result]", el),
    extra = $("[data-extra]", el),
    watchEl = $("[data-watch]", el);

  // Results go into the "Check it yourself" list: a mark per check plus what the lab saw.
  const showChecks = (r) => {
    r.checks.forEach((c, i) => {
      const li = $(`[data-v="${i}"]`, el);
      if (!li) return;
      li.className = c.pass ? "pass" : "fail";
      $(".vmark", li).textContent = c.pass ? "✅" : "❌";
      const g = $(".vgot", li);
      g.hidden = false;
      g.innerHTML = `Lab saw: <code>${esc(c.got || "(nothing)")}</code>`;
    });
    const d = $("details.verify", el);
    if (d) d.open = true;
    return "";
  };
  el.querySelectorAll("[data-vtype]").forEach((b) => (b.onclick = () => typeInTerminal(task.checks[+b.dataset.vtype].verify || task.checks[+b.dataset.vtype].cmd)));
  el.querySelectorAll("[data-vcopy]").forEach((b) => (b.onclick = () => copy(task.checks[+b.dataset.vcopy].verify || task.checks[+b.dataset.vcopy].cmd)));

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
      } else showChecks(r);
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
  crumbs([["Decks", "#/"], [m.title, `#/t/${id}`], [`Level ${li + 1}`, `#/t/${id}`], [ap.name, `#/t/${id}/a/${ap.id}`], ["Project"]]);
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
  crumbs([["Decks", "#/"], [m.title, `#/t/${id}`], [ap.name, `#/t/${id}/a/${ap.id}`], ["Walk"]]);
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
      : `<span class="num-badge big">${num(m, l)}</span>${pic(l, 120)}<div class="big">${esc(l.object)}</div><p class="muted">You are in the ${esc(room.name.toLowerCase())}. What does this object hold?</p>`;
    const back = st.reverse
      ? `${pic(l, 120)}<div class="big">${esc(l.object)}</div>${l.mine ? `<div class="mine">${esc(l.mine)}</div>` : ""}<div>${rich(l.link)}</div>`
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
  crumbs([["Decks", "#/"], [m.title, `#/t/${id}`], ["Review"]]);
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
      <div class="row">${pic(c.x.lesson, 48)}<span class="muted small">${i + 1} / ${queue.length} · ${esc(c.x.ap.name)} · ${esc(c.x.room.name)} · ${esc(c.x.lesson.object)}</span></div>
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

// ---------- tower walk ----------
// The camera flies from house to house down the spiral; at each one you recall its objects by
// number before revealing them. Results feed the same walk history as apartment walks.
async function renderTour(id) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  crumbs([["Decks", "#/"], [m.title, `#/t/${id}`], ["Walk the tower"]]);
  const stops = m.levels.flatMap((lv, li) => lv.apartments.map((ap) => ({ ap, level: li + 1, lv })));
  const score = { knew: 0, missed: 0, missedList: [] };
  let i = 0;
  view.innerHTML = `<section class="page-head compact"><h1>Walk the tower</h1>
      <p class="lede">From the summit down the road, house by house. At each house, walk its rooms in your mind and name every object by its number before you reveal it.</p></section>
    <div class="tower3d tour3d" id="tower3d"></div><div id="tour-panel"></div>`;
  try {
    const { mountTower } = await import("./tower3d.js");
    disposeTower = mountTower($("#tower3d"), m, (ap) => aptProgress(p, ap), () => {});
  } catch (e) {
    $("#tower3d").innerHTML = `<p class="empty" style="padding:20px">3D view unavailable (${esc(e.message)}).</p>`;
  }
  const draw = () => {
    if (i >= stops.length) {
      const total = score.knew + score.missed;
      p.walks[`tower`] = { at: new Date().toISOString(), knew: score.knew, total };
      saveProgress(id);
      $("#tour-panel").innerHTML = `<div class="center"><div class="big-star">${score.missed ? "☆" : "★"}</div><h2>${score.knew} of ${total} objects recalled</h2>
        ${score.missedList.length ? `<p class="muted">Walk these again:</p><div class="ref-locs" style="justify-content:center">${score.missedList.map((l) => `<a class="ref-loc" href="#/t/${esc(id)}/l/${esc(l.id)}"><b>${num(m, l)}</b>${esc(l.object)}</a>`).join("")}</div>` : `<p class="muted">The whole tower, without a gap.</p>`}
        <div class="row" style="justify-content:center;margin-top:16px"><a class="btn" href="#/t/${esc(id)}/tour">Walk again</a><a class="btn ghost" href="#/t/${esc(id)}">Back to the tower</a></div></div>`;
      return;
    }
    const { ap, level } = stops[i];
    disposeTower?.flyTo?.(ap.id);
    const spots = ap.rooms.flatMap((r) => r.spots.map((s) => ({ s, room: r })));
    $("#tour-panel").innerHTML = `<div class="tour-head"><span class="muted small">Stop ${i + 1} of ${stops.length} · Level ${level}</span>
        <h2>${esc(ap.name)}</h2><span class="muted small">Entrance: ${esc(ap.entrance || "")}</span></div>
      <ol class="tour-list">${spots
        .map(
          ({ s, room }, k) => `<li data-k="${k}"><span class="num-badge">${num(m, s)}</span><span class="muted small">${esc(room.name)}</span>
            <span class="tour-hidden"><button class="btn ghost small" data-reveal type="button">Reveal</button></span></li>`
        )
        .join("")}</ol>
      <div class="row"><button class="btn" id="tour-next" type="button">${i + 1 < stops.length ? "Next house ↓" : "Finish"}</button><span class="muted small">Score so far: ${score.knew} recalled, ${score.missed} missed</span></div>`;
    $("#tour-panel").querySelectorAll("li").forEach((li) => {
      const { s } = spots[+li.dataset.k];
      $("[data-reveal]", li).onclick = () => {
        $(".tour-hidden", li).innerHTML = `${pic(s, 30)}<b>${esc(s.object)}</b><span class="muted small">${rich(s.concept)}</span>
          <span class="row tight"><button class="btn ghost small" data-knew type="button">✓ Knew it</button><button class="btn ghost small" data-missed type="button">✗ Missed</button></span>`;
        const mark = (ok) => {
          ok ? score.knew++ : (score.missed++, score.missedList.push(s));
          li.classList.add(ok ? "pass" : "fail");
          $(".tour-hidden .row", li).remove();
        };
        $("[data-knew]", li).onclick = () => mark(true);
        $("[data-missed]", li).onclick = () => mark(false);
      };
    });
    $("#tour-next").onclick = () => {
      i++;
      draw();
    };
  };
  draw();
}

// ---------- stats ----------
async function renderStats(id) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  crumbs([["Decks", "#/"], [m.title, `#/t/${id}`], ["Stats"]]);
  const L = m._lessons;
  const lapses = (l) => (l.cards || []).reduce((n, _, i) => n + (p.cards[`${l.id}|${i}`]?.lapses || 0), 0);
  const forgotten = L.map((x) => ({ x, n: lapses(x.lesson) })).filter((y) => y.n).sort((a, b) => b.n - a.n).slice(0, 12);
  const tasks = towerTasks(m);
  const perLevel = m.levels.map((lv, i) => {
    const t = tasks.filter((x) => x.level === i + 1);
    const ls = L.filter((x) => m.levels[i].apartments.includes(x.ap));
    return { name: lv.name, n: i + 1, tasks: t.length, passed: t.filter((x) => p.tasks[x.id]).length, fixes: t.filter((x) => x.task.kind === "fix").length, fixed: t.filter((x) => x.task.kind === "fix" && p.tasks[x.id]).length, objects: ls.length, done: ls.filter((x) => lessonDone(p, x.lesson)).length };
  });
  const open = tasks.filter((x) => !p.tasks[x.id]);
  let ref = refCache[id];
  if (!ref) ref = refCache[id] = await api(`reference/${id}`).catch(() => null);
  let neverUsed = [];
  if (ref) {
    const ix = refIndex(ref, m, p);
    // one entry per command, shown under its shortest name (docker ps rather than docker container ls)
    const seen = new Set();
    for (const c of ref.commands) {
      const names = [c.cmd, ...c.aliases];
      if (!names.some((n) => ix.links[n]) || names.some((n) => ix.used.has(n))) continue;
      const short = names.sort((a, b) => a.length - b.length)[0];
      if (!seen.has(short)) seen.add(short), neverUsed.push(short);
    }
    neverUsed.sort();
  }
  const exams = (p.exams || []).slice(-10);
  const bar = (a, b) => `<div class="bar"><span style="width:${Math.round((a / Math.max(1, b)) * 100)}%"></span></div>`;
  view.innerHTML = `<section class="page-head"><h1>Stats</h1><p class="lede">Where your tower is solid and where it still has gaps.</p></section>
    <h2>By level</h2>
    <table class="ref-opts stats-table"><thead><tr><th>Level</th><th>Objects mastered</th><th>Tasks passed</th><th>Fix-it tasks</th></tr></thead><tbody>${perLevel
      .map((r) => `<tr><td><b>${r.n}</b> · ${esc(r.name)}</td><td>${r.done}/${r.objects}${bar(r.done, r.objects)}</td><td>${r.passed}/${r.tasks}${bar(r.passed, r.tasks)}</td><td>${r.fixed}/${r.fixes}</td></tr>`)
      .join("")}</tbody></table>
    <h2>Objects you forget most</h2>
    ${forgotten.length ? `<div class="ref-locs">${forgotten.map(({ x, n }) => `<a class="ref-loc" href="#/t/${esc(id)}/l/${esc(x.lesson.id)}" title="forgotten ${n}×"><b>${num(m, x.lesson)}</b>${esc(x.lesson.object)} <span class="muted small">×${n}</span></a>`).join("")}</div>` : `<p class="muted">Nothing yet: cards you answer with “Again” in Review show up here.</p>`}
    <h2>Commands from your lessons you have never used in a passed task</h2>
    ${neverUsed.length ? `<div class="ref-uses">${neverUsed.map((c) => `<a class="chip" href="#/t/${esc(id)}/ref/${encodeURIComponent(c)}">${esc(c)}</a>`).join("")}</div>` : `<p class="muted">You have used every command the lessons teach. Impressive.</p>`}
    <h2>Tasks still open <span class="muted small">${open.length} of ${tasks.length}</span></h2>
    <div class="ref-locs">${open
      .slice(0, 40)
      .map((x) => `<a class="ref-loc" href="${x.project ? `#/t/${id}/p/${x.id.replace(/^project-/, "")}` : `#/t/${id}/l/${x.id}`}">${x.task.kind === "fix" ? "🔧" : x.project ? "🏠" : `<b>${x.n}</b>`}${esc(x.where.split(" · ").pop())}</a>`)
      .join("")}${open.length > 40 ? `<span class="muted small">+${open.length - 40} more</span>` : ""}</div>
    <h2>Exams</h2>
    ${exams.length ? `<div class="exam-chart">${exams.map((e) => `<div title="${new Date(e.at).toLocaleString()}: ${e.passed}/${e.total}"><span style="height:${Math.round((e.passed / e.total) * 100)}%"></span><small>${e.passed}/${e.total}</small></div>`).join("")}</div>` : `<p class="muted">No exams yet. <a href="#/t/${esc(id)}/exam">Take one</a>.</p>`}`;
}

// ---------- exam ----------
// Random tasks from the whole tower (or the levels you choose), against the clock, no hints or
// solutions. The lab checks each one in the sandbox; the score and time are kept in your progress.
let examTimer = null;
function towerTasks(m) {
  const out = [];
  m.levels.forEach((lv, li) =>
    lv.apartments.forEach((ap) => {
      for (const r of ap.rooms) for (const s of r.spots) if (s.task) out.push({ id: s.id, task: s.task, title: s.concept, level: li + 1, where: `${ap.name} · ${s.object}`, n: num(m, s) });
      if (ap.project) out.push({ id: `project-${ap.id}`, task: ap.project, title: ap.project.title, level: li + 1, where: `${ap.name} · project`, project: true });
    })
  );
  return out;
}
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

async function renderExam(id) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  crumbs([["Decks", "#/"], [m.title, `#/t/${id}`], ["Exam"]]);
  clearInterval(examTimer);
  const all = towerTasks(m);
  const run = store.get(`exam.${id}`, null);
  if (run && !run.done) return examTask(id, m, p, run, all);
  const past = (p.exams || []).slice(-8).reverse();
  view.innerHTML = `
    <section class="page-head"><h1>Exam</h1>
      <p class="lede">Random tasks from the tower, against the clock. No hints, no solutions, no tutor until the end: just you, the terminal and the docs you have in your head.</p></section>
    <div class="exam-setup">
      <label>Tasks<select id="ex-n">${[5, 10, 15, 20].map((n) => `<option ${n === 10 ? "selected" : ""}>${n}</option>`).join("")}</select></label>
      <label>Minutes<select id="ex-min">${[15, 30, 45, 60, 90].map((n) => `<option ${n === 30 ? "selected" : ""}>${n}</option>`).join("")}</select></label>
      <fieldset><legend>Levels</legend>${m.levels.map((lv, i) => `<label class="cz-check"><input type="checkbox" value="${i + 1}" checked> ${i + 1} · ${esc(lv.name)}</label>`).join("")}</fieldset>
      <label class="cz-check"><input type="checkbox" id="ex-fix" > Only “Fix it” tasks</label>
      <button class="btn red" id="ex-go" type="button">Start the exam</button>
    </div>
    ${past.length ? `<h2>Past exams</h2><table class="ref-opts exam-past"><tbody>${past
      .map((e) => `<tr><td>${new Date(e.at).toLocaleString()}</td><td><b>${e.passed}/${e.total}</b> passed</td><td>${mmss(e.seconds)} of ${e.minutes}:00</td><td class="muted small">levels ${esc(e.levels.join(", "))}</td></tr>`)
      .join("")}</tbody></table>` : ""}`;
  $("#ex-go").onclick = () => {
    const levels = [...view.querySelectorAll("fieldset input:checked")].map((x) => +x.value);
    let pool = all.filter((t) => levels.includes(t.level) && (!$("#ex-fix").checked || t.task.kind === "fix"));
    if (!pool.length) return toast("No tasks match these choices");
    pool = pool.sort(() => Math.random() - 0.5).slice(0, +$("#ex-n").value);
    store.set(`exam.${id}`, { ids: pool.map((t) => t.id), i: 0, results: {}, start: Date.now(), minutes: +$("#ex-min").value, levels });
    route();
  };
}

function examTask(id, m, p, run, all) {
  const byId = Object.fromEntries(all.map((t) => [t.id, t]));
  const save = () => store.set(`exam.${id}`, run);
  const left = () => run.minutes * 60 - (Date.now() - run.start) / 1000;
  const finish = () => {
    clearInterval(examTimer);
    stopWatch();
    run.done = true;
    const seconds = Math.min(run.minutes * 60, Math.round((Date.now() - run.start) / 1000));
    const passed = run.ids.filter((t) => run.results[t] === "pass").length;
    p.exams = [...(p.exams || []), { at: new Date().toISOString(), total: run.ids.length, passed, seconds, minutes: run.minutes, levels: run.levels }];
    for (const t of run.ids) if (run.results[t] === "pass") p.tasks[t] = true;
    saveProgress(id);
    store.set(`exam.${id}`, null);
    view.innerHTML = `<div class="center exam-result">
      <div class="big-star">${passed === run.ids.length ? "★" : "☆"}</div>
      <h1>${passed} / ${run.ids.length} passed</h1>
      <p class="muted">Time used: ${mmss(seconds)} of ${run.minutes}:00${passed >= run.ids.length * 0.7 ? " · that is a pass (70%)" : " · below 70%: review the ones you missed"}</p>
      <ol class="exam-list">${run.ids
        .map((t) => {
          const x = byId[t];
          const link = x.project ? `#/t/${id}/p/${t.replace(/^project-/, "")}` : `#/t/${id}/l/${t}`;
          return `<li class="${run.results[t] || "skip"}"><span>${run.results[t] === "pass" ? "✅" : run.results[t] === "skip" ? "⏭" : "❌"}</span><a href="${link}">${esc(x.title)}</a><span class="muted small">${esc(x.where)}</span></li>`;
        })
        .join("")}</ol>
      <div class="row" style="justify-content:center"><a class="btn" href="#/t/${esc(id)}/exam">Another exam</a><a class="btn ghost" href="#/t/${esc(id)}">Back to the tower</a></div></div>`;
  };
  if (run.i >= run.ids.length || left() <= 0) return finish();
  const t = byId[run.ids[run.i]];
  if (!t) {
    run.i++;
    save();
    return examTask(id, m, p, run, all);
  }
  view.innerHTML = `
    <div class="exam-bar"><span><b>Task ${run.i + 1}</b> of ${run.ids.length}</span>
      <div class="progress"><span style="width:${(run.i / run.ids.length) * 100}%"></span></div>
      <span class="exam-clock" id="ex-clock">${mmss(left())}</span>
      <button class="btn ghost small" id="ex-end" type="button">End exam</button></div>
    <h2>${esc(t.title)}</h2>
    <div class="task"><span class="prompt">${t.task.kind === "fix" ? `<span class="badge fix">🔧 Fix it</span> ` : ""}${rich(t.task.prompt)}</span>
      <div class="row">
        <button class="btn red" id="ex-start" type="button">Start task</button>
        <button class="btn" id="ex-check" type="button">Check</button>
        <button class="btn ghost small" id="ex-skip" type="button">Skip</button>
        <span class="watching muted small" id="ex-watch" hidden><span class="dot busy"></span> watching your terminal…</span>
      </div>
      <div id="ex-out"></div></div>`;
  examTimer = setInterval(() => {
    const l = left();
    const c = $("#ex-clock");
    if (!c) return clearInterval(examTimer);
    c.textContent = mmss(Math.max(0, l));
    c.classList.toggle("low", l < 120);
    if (l <= 0) finish();
  }, 1000);
  const next = (result) => {
    stopWatch();
    run.results[t.id] = result;
    run.i++;
    save();
    examTask(id, m, p, run, all);
  };
  const check = async (manual) => {
    if (watcher?.busy) return;
    if (watcher) watcher.busy = true;
    try {
      const r = await api("check", { method: "POST", body: { moduleId: id, taskId: t.id } });
      if (r.pass) {
        toast("★ Passed");
        return next("pass");
      }
      if (manual) $("#ex-out").innerHTML = `<p class="small"><span class="badge bad">Not yet</span> ${r.checks.filter((c) => c.pass).length} of ${r.checks.length} checks pass.</p>`;
    } catch (e) {
      if (manual) $("#ex-out").innerHTML = `<p class="errors">${esc(e.message)}</p>`;
    } finally {
      if (watcher) watcher.busy = false;
    }
  };
  $("#ex-start").onclick = async (e) => {
    const b = e.currentTarget;
    b.disabled = true;
    b.innerHTML = `<span class="spin"></span> Preparing sandbox`;
    if ($("#split").classList.contains("term-hidden")) $("#term-toggle").click();
    try {
      const r = await api("sandbox", { method: "POST", body: { moduleId: id, taskId: t.id } });
      reloadTerminal();
      toast(`Sandbox ready in ${r.seconds}s`);
      stopWatch();
      $("#ex-watch").hidden = false;
      watcher = { timer: setInterval(() => check(false), 4000), busy: false };
    } catch (err) {
      $("#ex-out").innerHTML = `<p class="errors">${esc(err.message)}</p>`;
    }
    b.disabled = false;
    b.textContent = "Restart task";
  };
  $("#ex-check").onclick = () => check(true);
  $("#ex-skip").onclick = () => next("skip");
  $("#ex-end").onclick = () => (run.ids.slice(run.i).forEach((x) => (run.results[x] ||= "skip")), finish());
}

// ---------- make a binding place yours ----------
// Shrink an image file to at most 640 px and return it as a data URL (WebP, else JPEG).
function shrinkImage(file) {
  return new Promise((resolve, reject) => {
    if (!/^image\/(png|jpeg|webp|gif|bmp|avif)$/.test(file.type)) return reject(new Error("Use a PNG, JPEG, WebP or GIF image"));
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 640 / Math.max(img.width, img.height));
      const cv = document.createElement("canvas");
      cv.width = Math.max(1, Math.round(img.width * k));
      cv.height = Math.max(1, Math.round(img.height * k));
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      let out = cv.toDataURL("image/webp", 0.86);
      if (!out.startsWith("data:image/webp")) out = cv.toDataURL("image/jpeg", 0.88);
      resolve(out);
    };
    img.onerror = () => (URL.revokeObjectURL(url), reject(new Error("That file could not be read as an image")));
    img.src = url;
  });
}

function openCustomizer(m, l, onSaved) {
  const u = cache.custom[m.id]?.spots?.[l.id] || {};
  let image; // undefined = unchanged, null = remove, string = new data URL
  const dlg = document.createElement("dialog");
  dlg.className = "customizer";
  dlg.innerHTML = `
    <form method="dialog">
      <h2>Make this place yours</h2>
      <p class="muted small">Place ${num(m, l)} binds: <strong>${rich(l.concept)}</strong>. Your own image and words stick better than ours. You can always restore the original.</p>
      <div class="cz-grid">
        <div class="cz-drop" id="cz-drop" tabindex="0" title="Drop an image, paste one, or click to choose">
          <div id="cz-prev">${pic(l, 160)}</div>
          <span class="muted small">Drop an image here, paste with Ctrl+V, or click to choose</span>
          <input type="file" id="cz-file" accept="image/png,image/jpeg,image/webp,image/gif" hidden>
        </div>
        <div class="cz-fields">
          <label>Object name<input id="cz-name" maxlength="60" value="${esc(u.object || "")}" placeholder="${esc(l._orig.object)}"></label>
          <label>Your picture in words
            <textarea id="cz-text" maxlength="800" rows="6" placeholder="What do you see, hear, smell, feel? Make it vivid, odd, personal, and tie it to: ${esc(l.concept)}">${esc(u.text || "")}</textarea></label>
          <label class="cz-check"><input type="checkbox" id="cz-only" ${u.only ? "checked" : ""}> Show only my words (hide the given senses)</label>
        </div>
      </div>
      <p class="errors" id="cz-err" hidden></p>
      <div class="row cz-actions">
        <button class="btn ghost small" id="cz-rmimg" type="button" ${u.image ? "" : "hidden"}>Remove my image</button>
        ${l.custom ? `<button class="btn ghost small" id="cz-restore" type="button">Restore original</button>` : ""}
        <span style="flex:1"></span>
        <button class="btn ghost" value="cancel">Cancel</button>
        <button class="btn" id="cz-save" type="button">Save</button>
      </div>
    </form>`;
  document.body.appendChild(dlg);
  dlg.addEventListener("close", () => dlg.remove());
  const err = (msg) => {
    const e = $("#cz-err", dlg);
    e.textContent = msg || "";
    e.hidden = !msg;
  };
  const take = async (file) => {
    if (!file) return;
    try {
      err("");
      image = await shrinkImage(file);
      $("#cz-prev", dlg).innerHTML = `<img class="own-pic" src="${image}" width="160" height="160" alt="">`;
      $("#cz-rmimg", dlg).hidden = false;
    } catch (e) {
      err(e.message);
    }
  };
  const drop = $("#cz-drop", dlg);
  drop.onclick = () => $("#cz-file", dlg).click();
  drop.onkeydown = (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), $("#cz-file", dlg).click());
  $("#cz-file", dlg).onchange = (e) => take(e.target.files[0]);
  drop.ondragover = (e) => (e.preventDefault(), drop.classList.add("over"));
  drop.ondragleave = () => drop.classList.remove("over");
  drop.ondrop = (e) => (e.preventDefault(), drop.classList.remove("over"), take(e.dataTransfer.files[0]));
  dlg.addEventListener("paste", (e) => {
    const f = [...(e.clipboardData?.files || [])].find((f) => f.type.startsWith("image/"));
    if (f) e.preventDefault(), take(f);
  });
  $("#cz-rmimg", dlg).onclick = () => {
    image = null;
    $("#cz-prev", dlg).innerHTML = iconSVG(l.icon, l.colors, 160);
    $("#cz-rmimg", dlg).hidden = true;
  };
  const done = (c) => {
    cache.custom[m.id] = c;
    applyCustom(m, c);
    dlg.close();
    onSaved();
  };
  $("#cz-restore", dlg)?.addEventListener("click", async () => {
    try {
      done(await api(`custom/${m.id}/${l.id}`, { method: "DELETE" }));
      toast("Original restored");
    } catch (e) {
      err(e.message);
    }
  });
  $("#cz-save", dlg).onclick = async (e) => {
    const b = e.currentTarget;
    b.disabled = true;
    const body = { object: $("#cz-name", dlg).value, text: $("#cz-text", dlg).value, only: $("#cz-only", dlg).checked };
    if (image !== undefined) body.image = image;
    try {
      done(await api(`custom/${m.id}/${l.id}`, { method: "PUT", body }));
      toast("Saved: this place is yours now");
    } catch (e2) {
      err(e2.message);
      b.disabled = false;
    }
  };
  dlg.showModal();
  $("#cz-text", dlg).focus();
}

// ---------- reference (cheat sheet) ----------
// Every command of the tool, searchable, keyboard-driven. Each command shows where it lives in
// the tower (object number + name), a star once you have used it in a passed task, and can be
// pasted straight into the terminal.
let refKeys = null;
const refCache = {};
// "docker compose -f x up" -> "docker compose"; follows subcommands as far as they exist.
// The root word (docker, git, ...) is taken from the known commands.
function commandPaths(text, known) {
  const root = known.root || "docker";
  const out = new Set();
  for (const seg of String(text).split(/\|\||&&|;|\||\$\(|\n|`/)) {
    const toks = seg.trim().split(/\s+/);
    const i = toks.indexOf(root);
    if (i < 0) continue;
    let cur = root;
    for (const t of toks.slice(i + 1)) {
      if (t.startsWith("-")) continue;
      if (known.has(`${cur} ${t}`)) cur = `${cur} ${t}`;
      else break;
    }
    if (cur !== root) out.add(cur);
  }
  return out;
}
function refIndex(ref, m, p) {
  const known = new Set(ref.commands.flatMap((c) => [c.cmd, ...c.aliases]));
  known.root = ref.root || ref.commands[0]?.cmd.split(" ")[0] || "docker";
  const canon = {}; // alias -> every name of the same command
  for (const c of ref.commands) for (const n of [c.cmd, ...c.aliases]) canon[n] = [c.cmd, ...c.aliases];
  const names = (c) => canon[c] || [c];
  const links = {};
  for (const x of m._lessons)
    for (const c of x.lesson.commands || [])
      for (const path of commandPaths(c.cmd, known))
        for (const n of names(path)) {
          links[n] ||= [];
          if (!links[n].some((y) => y.lesson.id === x.lesson.id)) links[n].push(x);
        }
  const used = new Set();
  const solved = [];
  for (const x of m._lessons) if (x.lesson.task && p.tasks[x.lesson.id]) solved.push(x.lesson.task.solution);
  for (const lv of m.levels) for (const ap of lv.apartments) if (ap.project && p.tasks[`project-${ap.id}`]) solved.push(ap.project.solution);
  for (const sol of solved) for (const path of commandPaths(sol || "", known)) names(path).forEach((n) => used.add(n));
  return { known, links, used, names };
}

async function renderReference(id, initialQuery) {
  const [m, p] = await Promise.all([getModule(id), getProgress(id)]);
  crumbs([["Decks", "#/"], [m.title, `#/t/${id}`], ["Reference"]]);
  let ref = refCache[id];
  if (!ref) {
    try {
      ref = refCache[id] = await api(`reference/${id}`);
    } catch (e) {
      view.innerHTML = `<div class="center"><h1>No reference yet</h1><p class="muted">${esc(e.message)}</p><a class="btn" href="#/t/${esc(id)}">Back to the tower</a></div>`;
      return;
    }
  }
  const ix = refIndex(ref, m, p);
  const scope = { all: store.get("ref.all", false) };
  const slug = (c) => "ref-" + c.replace(/\s+/g, "-");
  const linkChips = (x) =>
    x
      .slice(0, 4)
      .map((y) => `<a class="ref-loc" href="#/t/${esc(id)}/l/${esc(y.lesson.id)}" title="${esc(y.ap.name)} · ${esc(y.room.name)}"><b>${num(m, y.lesson)}</b>${esc(y.lesson.object)}</a>`)
      .join("") + (x.length > 4 ? `<span class="muted small">+${x.length - 4}</span>` : "");
  const itemHTML = (c) => {
    const loc = ix.links[c.cmd] || [];
    const used = ix.used.has(c.cmd);
    return `<article class="ref-item${c.common ? "" : " rare"}" id="${slug(c.cmd)}" data-cmd="${esc(c.cmd)}">
      <div class="ref-top">
        <code class="ref-cmd">${esc(c.cmd)}</code>${used ? `<span class="ref-star" title="You used this in a passed task">★</span>` : ""}
        <span class="ref-desc">${esc(c.desc)}</span>
      </div>
      ${loc.length ? `<div class="ref-locs"><span class="muted small">In the tower:</span>${linkChips(loc)}</div>` : ""}
      <div class="ref-usage"><code>${esc(c.usage)}</code>
        <span class="row tight"><button class="btn ghost small" data-rcopy type="button">Copy</button><button class="btn ghost small" data-rtype type="button" title="Paste at the terminal prompt">▶ Terminal</button></span>
      </div>
      <div class="ref-foot">
        ${c.aliases.length ? `<span class="muted small">Same as ${c.aliases.map((a) => `<code>${esc(a)}</code>`).join(", ")}</span>` : ""}
        ${c.options.length ? `<details data-opts><summary>${c.options.length} option${c.options.length > 1 ? "s" : ""}</summary></details>` : ""}
        <a class="small" href="${esc(c.url)}" target="_blank" rel="noopener">docs ↗</a>
      </div>
    </article>`;
  };
  const recipeHTML = (r, i) => {
    const paths = [...commandPaths(r.code, ix.known)];
    const loc = [...new Map(paths.flatMap((pp) => ix.links[pp] || []).map((y) => [y.lesson.id, y])).values()];
    return `<article class="ref-item recipe" data-recipe="${i}">
      <div class="ref-top"><strong class="ref-title">${esc(r.title)}</strong><span class="ref-desc">${esc(r.desc)}</span></div>
      <pre class="ref-code">${esc(r.code)}</pre>
      ${r.verify ? `<div class="ref-verify"><span class="muted small">Check it:</span><code>${esc(r.verify)}</code><button class="btn ghost small" data-vtype type="button" title="Paste the check at the terminal prompt">▶</button>${r.see ? `<span class="muted small">→ ${esc(r.see)}</span>` : ""}</div>` : ""}
      <div class="ref-foot">
        <span class="row tight"><button class="btn ghost small" data-rcopy type="button">Copy</button><button class="btn ghost small" data-rtype type="button" title="Paste at the terminal prompt">▶ Terminal</button></span>
        ${paths.length ? `<span class="ref-uses">${paths.map((pp) => `<button class="chip" data-goto="${esc(pp)}" type="button">${esc(pp)}</button>`).join("")}</span>` : ""}
        ${loc.length ? `<span class="ref-locs">${linkChips(loc)}</span>` : ""}
      </div>
    </article>`;
  };
  const usedCount = ref.commands.filter((c) => ix.used.has(c.cmd)).length;
  view.innerHTML = `
    <section class="ref-bar">
      <div class="ref-search">
        <input id="ref-q" type="search" placeholder="Search commands, flags, recipes…" autocomplete="off" spellcheck="false" value="${esc(initialQuery)}" aria-label="Search the reference">
        <kbd>/</kbd>
        <span class="seg"><a href="javascript:void 0" data-scope="common">Common</a><a href="javascript:void 0" data-scope="all">All ${ref.commands.length}</a></span>
        <span class="muted small" id="ref-count"></span>
      </div>
      <nav class="ref-nav">${ref.sections
        .map((s, i) => `<button class="chip" data-sec="${s.id}" type="button">${i < 9 ? `<kbd>${i + 1}</kbd>` : ""}${esc(s.title)}</button>`)
        .join("")}</nav>
    </section>
    <p class="muted small ref-intro">${esc(m.title)} CLI ${esc(ref.client || "")} · ★ ${usedCount} used in passed tasks · numbers are objects in the tower · <kbd>/</kbd> search, <kbd>Esc</kbd> clear, <kbd>1</kbd>–<kbd>9</kbd> jump · from <a href="${esc(ref.source)}" target="_blank" rel="noopener">the official CLI reference</a></p>
    <div id="ref-body">${ref.sections
      .map((s) => {
        const cmds = ref.commands.filter((c) => c.section === s.id);
        const recs = ref.recipes.map((r, i) => [r, i]).filter(([r]) => r.section === s.id);
        if (!cmds.length && !recs.length) return "";
        return `<section class="ref-sec" id="sec-${s.id}" data-sec="${s.id}"><h2>${esc(s.title)} <span class="muted small">${esc(s.desc)}</span></h2>
          ${recs.map(([r, i]) => recipeHTML(r, i)).join("")}${cmds.map(itemHTML).join("")}
          <p class="empty ref-none" hidden>Nothing here matches.</p></section>`;
      })
      .join("")}</div>`;

  const q = $("#ref-q");
  const byCmd = Object.fromEntries(ref.commands.map((c) => [c.cmd, c]));
  const textOf = (el) => (el.dataset.recipe != null ? ref.recipes[+el.dataset.recipe].code : byCmd[el.dataset.cmd].cmd + " ");
  const hay = new Map();
  view.querySelectorAll(".ref-item").forEach((el) => {
    if (el.dataset.recipe != null) {
      const r = ref.recipes[+el.dataset.recipe];
      hay.set(el, `${r.title} ${r.desc} ${r.code} ${r.verify || ""}`.toLowerCase());
    } else {
      const c = byCmd[el.dataset.cmd];
      const locs = (ix.links[c.cmd] || []).map((y) => `${num(m, y.lesson)} ${y.lesson.object}`).join(" ");
      hay.set(el, `${c.cmd} ${c.aliases.join(" ")} ${c.desc} ${locs} ${c.options.map((o) => `${o.flag} ${o.short || ""} ${o.description || ""}`).join(" ")}`.toLowerCase());
    }
  });
  function apply() {
    const words = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    view.querySelectorAll(".ref-sec").forEach((sec) => {
      let n = 0;
      sec.querySelectorAll(".ref-item").forEach((el) => {
        const inScope = scope.all || words.length || !el.classList.contains("rare");
        const ok = inScope && words.every((w) => hay.get(el).includes(w));
        el.hidden = !ok;
        if (ok) n++;
      });
      sec.hidden = !n && !!words.length;
      sec.querySelector(".ref-none").hidden = !!n;
      shown += n;
    });
    $("#ref-count").textContent = `${shown} shown`;
    view.querySelectorAll("[data-scope]").forEach((a) => a.setAttribute("aria-current", (a.dataset.scope === "all") === scope.all ? "page" : "false"));
    history.replaceState(null, "", `#/t/${id}/ref${q.value.trim() ? "/" + encodeURIComponent(q.value.trim()) : ""}`);
  }
  let deb;
  q.oninput = () => (clearTimeout(deb), (deb = setTimeout(apply, 80)));
  view.querySelectorAll("[data-scope]").forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        scope.all = a.dataset.scope === "all";
        store.set("ref.all", scope.all);
        apply();
      })
  );
  const jump = (secId) => {
    const el = $(`#sec-${secId}`);
    if (!el || el.hidden) return;
    const bar = $(".ref-bar").getBoundingClientRect().bottom;
    view.scrollTo({ top: view.scrollTop + el.getBoundingClientRect().top - bar - 6, behavior: "smooth" });
  };
  view.querySelectorAll(".ref-nav [data-sec]").forEach((b) => (b.onclick = () => jump(b.dataset.sec)));
  $("#ref-body").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const item = b.closest(".ref-item");
    if (b.hasAttribute("data-rcopy")) copy(textOf(item).trim());
    else if (b.hasAttribute("data-rtype")) typeInTerminal(textOf(item));
    else if (b.hasAttribute("data-vtype")) typeInTerminal(ref.recipes[+item.dataset.recipe].verify);
    else if (b.dataset.goto) {
      const target = $(`#${slug(b.dataset.goto)}`);
      if (target) {
        if (target.hidden) (q.value = ""), (scope.all = true), apply();
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.classList.add("flash");
        setTimeout(() => target.classList.remove("flash"), 1600);
      }
    }
  });
  // options tables are built only when opened: 1,700+ rows would slow the page
  $("#ref-body").addEventListener("toggle", (e) => {
    const d = e.target;
    if (!d.matches?.("details[data-opts]") || !d.open || d.dataset.built) return;
    d.dataset.built = 1;
    const c = byCmd[d.closest(".ref-item").dataset.cmd];
    d.insertAdjacentHTML(
      "beforeend",
      `<table class="ref-opts"><tbody>${c.options
        .map((o) => `<tr><td><code>${esc(o.short ? `${o.short}, ` : "")}${esc(o.flag)}</code>${o.type ? ` <span class="muted small">${esc(o.type)}</span>` : ""}</td><td>${esc(o.description || "")}</td></tr>`)
        .join("")}</tbody></table>`
    );
  }, true);
  refKeys = (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    if (e.key === "Escape" && document.activeElement === q) {
      q.value = "";
      apply();
      q.blur();
      return;
    }
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "/") {
      e.preventDefault();
      q.focus();
      q.select();
    } else if (/^[1-9]$/.test(e.key) && ref.sections[+e.key - 1]) jump(ref.sections[+e.key - 1].id);
  };
  document.addEventListener("keydown", refKeys);
  apply();
  if (initialQuery) q.focus();
}

function renderNotFound() {
  crumbs([["Decks", "#/"], ["Not found"]]);
  view.innerHTML = `<div class="center"><h1>Not found</h1><a class="btn" href="#/">Back to the library</a></div>`;
}

// ---------- router ----------
async function route() {
  if (disposeTower) disposeTower(), (disposeTower = null);
  if (refKeys) document.removeEventListener("keydown", refKeys), (refKeys = null);
  clearInterval(examTimer);
  stopWatch();
  clearInterval(ls.timer);
  ls.timer = null;
  const [a, id, kind, sub] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  try {
    if (a === "t" && id) setDeck(id);
    if (!a) await renderLibrary();
    else if (a === "add") await renderAdd();
    else if (a === "t" && !kind) await renderTower(id);
    else if (a === "t" && kind === "list") await renderTower(id, "list");
    else if (a === "t" && kind === "a") await renderApartment(id, sub);
    else if (a === "t" && kind === "l") await renderLesson(id, sub);
    else if (a === "t" && kind === "p") await renderProject(id, sub);
    else if (a === "t" && kind === "walk") await renderWalk(id, sub);
    else if (a === "t" && kind === "review") await renderReview(id);
    else if (a === "t" && kind === "ref") await renderReference(id, decodeURIComponent(sub || ""));
    else if (a === "t" && kind === "exam") await renderExam(id);
    else if (a === "t" && kind === "tour") await renderTour(id);
    else if (a === "t" && kind === "stats") await renderStats(id);
    else renderNotFound();
  } catch (e) {
    view.innerHTML = `<div class="center"><h1>Something went wrong</h1><p class="errors">${esc(e.message)}</p><a class="btn" href="#/">Back to the library</a></div>`;
  }
  view.scrollTop = 0;
}
window.addEventListener("hashchange", route);
route();
updateDeckButton();
refreshStatus();
setInterval(refreshStatus, 10000);

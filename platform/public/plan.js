// Apartment floor plans. Every apartment gets its own layout, generated
// deterministically from its id: rooms of different sizes, doors between
// neighbouring rooms, windows on outer walls, a named entrance, and the
// objects (loci) drawn as pictures at fixed spots inside each room.

import { iconGroup } from "./icons.js";

const W = 1000,
  H = 620,
  M = 40; // margin around the outline

function rng(seedText) {
  let h = 1779033703 ^ seedText.length;
  for (let i = 0; i < seedText.length; i++) {
    h = Math.imul(h ^ seedText.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Binary space partition: split the outline between room groups, proportional to room sizes.
function layout(rooms, rand) {
  const leaves = [];
  const splits = [];
  const weight = (r) => Math.max(0.6, Number(r.size) || Math.max(1, (r.spots || []).length / 2));
  (function split(rect, group) {
    if (group.length === 1) {
      leaves.push({ ...rect, room: group[0], idx: rooms.indexOf(group[0]) });
      return [leaves.length - 1];
    }
    const total = group.reduce((n, r) => n + weight(r), 0);
    let k = 1,
      best = Infinity,
      acc = 0;
    for (let i = 1; i < group.length; i++) {
      acc += weight(group[i - 1]);
      const d = Math.abs(acc - total / 2) + rand() * total * 0.08;
      if (d < best) (best = d), (k = i);
    }
    const left = group.slice(0, k),
      right = group.slice(k);
    let ratio = left.reduce((n, r) => n + weight(r), 0) / total;
    ratio = Math.min(0.72, Math.max(0.28, ratio + (rand() - 0.5) * 0.12));
    const vertical = rect.w > rect.h * (0.9 + rand() * 0.4);
    let a, b, line;
    if (vertical) {
      const cut = Math.round(rect.x + rect.w * ratio);
      a = { x: rect.x, y: rect.y, w: cut - rect.x, h: rect.h };
      b = { x: cut, y: rect.y, w: rect.x + rect.w - cut, h: rect.h };
      line = { vertical, at: cut };
    } else {
      const cut = Math.round(rect.y + rect.h * ratio);
      a = { x: rect.x, y: rect.y, w: rect.w, h: cut - rect.y };
      b = { x: rect.x, y: cut, w: rect.w, h: rect.y + rect.h - cut };
      line = { vertical, at: cut };
    }
    const la = split(a, left),
      lb = split(b, right);
    splits.push({ ...line, left: la, right: lb });
    return [...la, ...lb];
  })({ x: M, y: M, w: W, h: H }, rooms);
  return { leaves, splits };
}

// Longest shared wall segment between two leaves across a split line.
function shared(a, b, line) {
  if (line.vertical) {
    if (a.x + a.w !== line.at || b.x !== line.at) return null;
    const lo = Math.max(a.y, b.y),
      hi = Math.min(a.y + a.h, b.y + b.h);
    return hi - lo > 60 ? { lo, hi } : null;
  }
  if (a.y + a.h !== line.at || b.y !== line.at) return null;
  const lo = Math.max(a.x, b.x),
    hi = Math.min(a.x + a.w, b.x + b.w);
  return hi - lo > 60 ? { lo, hi } : null;
}

function floorFor(name) {
  const n = name.toLowerCase();
  if (/kitchen|bath|toilet|laundry|pantry|wash/.test(n)) return "url(#tile)";
  if (/hall|corridor|entrance|lobby|porch|stair/.test(n)) return "url(#stone)";
  if (/attic|cellar|basement|garage|workshop|storage|closet/.test(n)) return "url(#planks)";
  return "url(#wood)";
}

// Loci sit at fixed PLACES: corners first, then along the walls, walked clockwise
// from the top-left corner (under the room's name). Never in the middle of the room.
function spotPositions(r, n, rand) {
  if (!n) return [];
  const size = Math.max(50, Math.min(92, Math.min(r.w, r.h) / 3.2));
  const inset = size / 2 + 18;
  const x0 = r.x + inset + 6,
    x1 = r.x + r.w - inset - 6,
    y0 = r.y + inset + 50, // below the room name
    y1 = r.y + r.h - inset - 22; // above the label under the object
  const jit = () => (rand() - 0.5) * 6;
  const line = (ax, ay, bx, by) =>
    Array.from({ length: n }, (_, k) => {
      const t = n === 1 ? 0.5 : k / (n - 1);
      return { cx: ax + (bx - ax) * t + jit(), cy: ay + (by - ay) * t + jit(), size };
    });
  // narrow rooms: one row along the long wall
  if (y1 - y0 < size + 60) return line(x0, (y0 + y1) / 2, x1, (y0 + y1) / 2);
  if (x1 - x0 < size + 120) return line((x0 + x1) / 2, y0, (x0 + x1) / 2, y1);
  const c = [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
  ];
  const walls = [
    [c[0], c[1], 190],
    [c[1], c[2], size + 70],
    [c[2], c[3], 190],
    [c[3], c[0], size + 70],
  ];
  const slots = [];
  walls.forEach(([a, b, step]) => {
    slots.push({ x: a[0], y: a[1], corner: true });
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const k = Math.max(0, Math.floor(len / step) - 1);
    for (let j = 1; j <= k; j++) slots.push({ x: a[0] + ((b[0] - a[0]) * j) / (k + 1), y: a[1] + ((b[1] - a[1]) * j) / (k + 1), corner: false });
  });
  const order = slots.map((s, i) => ({ ...s, i }));
  // corners first, then wall middles spread evenly, all kept in clockwise order
  const mids = order.filter((s) => !s.corner);
  const need = Math.max(0, n - 4);
  const pickMids = need >= mids.length ? mids : Array.from({ length: need }, (_, k) => mids[Math.floor(((k + 0.5) * mids.length) / need)]);
  const chosen = [...order.filter((s) => s.corner).slice(0, n), ...pickMids].sort((a, b) => a.i - b.i);
  while (chosen.length < n) {
    const t = chosen.length / n;
    chosen.push({ x: r.x + r.w / 2 + Math.cos(t * 6.28) * r.w * 0.15, y: r.y + r.h / 2 + Math.sin(t * 6.28) * r.h * 0.15, i: 999 + chosen.length });
  }
  return chosen.map((p) => ({ cx: p.x + jit(), cy: p.y + jit(), size }));
}

/**
 * Build the SVG for one apartment.
 * state(lessonId) -> "new" | "seen" | "done"
 */
export function apartmentSVG(apt, state = () => "new", opts = {}) {
  const rand = rng(apt.id + (apt.seed || ""));
  const { leaves, splits } = layout(apt.rooms, rand);
  const doors = [];
  for (const s of splits) {
    let best = null;
    for (const i of s.left)
      for (const j of s.right) {
        const seg = shared(leaves[i], leaves[j], s);
        if (seg && (!best || seg.hi - seg.lo > best.seg.hi - best.seg.lo)) best = { seg, s };
      }
    if (best) {
      const len = Math.min(54, (best.seg.hi - best.seg.lo) * 0.5);
      const mid = best.seg.lo + (best.seg.hi - best.seg.lo) * (0.35 + rand() * 0.3);
      doors.push({ vertical: best.s.vertical, at: best.s.at, from: mid - len / 2, to: mid + len / 2 });
    }
  }

  // entrance on an outer wall of the first room
  const first = leaves.find((l) => l.idx === 0);
  const edges = [];
  if (first.y === M) edges.push("top");
  if (first.x === M) edges.push("left");
  if (first.y + first.h === M + H) edges.push("bottom");
  if (first.x + first.w === M + W) edges.push("right");
  const side = edges[Math.floor(rand() * edges.length)] || "left";
  const entrance = (() => {
    const len = 60;
    if (side === "top" || side === "bottom") {
      const x = first.x + first.w * (0.3 + rand() * 0.4);
      return { side, x1: x - len / 2, x2: x + len / 2, y: side === "top" ? M : M + H };
    }
    const y = first.y + first.h * (0.3 + rand() * 0.4);
    return { side, y1: y - len / 2, y2: y + len / 2, x: side === "left" ? M : M + W };
  })();

  // windows on outer walls (not on the entrance wall of the first room)
  const windows = [];
  for (const l of leaves) {
    const outer = [];
    if (l.y === M) outer.push("top");
    if (l.y + l.h === M + H) outer.push("bottom");
    if (l.x === M) outer.push("left");
    if (l.x + l.w === M + W) outer.push("right");
    for (const e of outer) {
      if (l.idx === 0 && e === side) continue;
      if (rand() < 0.25) continue;
      const horiz = e === "top" || e === "bottom";
      const span = horiz ? l.w : l.h;
      if (span < 120) continue;
      const len = Math.min(110, span * 0.35);
      const c = (horiz ? l.x : l.y) + span * (0.3 + rand() * 0.4);
      windows.push({ e, a: c - len / 2, b: c + len / 2, pos: e === "top" ? M : e === "bottom" ? M + H : e === "left" ? M : M + W });
    }
  }

  // spots
  const spots = [];
  let n = 0;
  for (const room of apt.rooms) {
    const leaf = leaves.find((l) => l.room === room);
    const pos = spotPositions(leaf, (room.spots || []).length, rand);
    (room.spots || []).forEach((l, i) => spots.push({ lesson: l, room, n: opts.number ? opts.number(l) : ++n, ...pos[i] }));
  }

  const wall = "var(--wall, #2a2622)";
  const out = [];
  out.push(`<svg class="plan-svg" viewBox="0 0 ${W + M * 2} ${H + M * 2 + 10}" role="img" aria-label="Floor plan of ${esc(apt.name)}">
  <defs>
    <pattern id="wood" width="60" height="14" patternUnits="userSpaceOnUse"><rect width="60" height="14" fill="var(--floor-wood,#f1e3cc)"/><path d="M0 14H60M30 0V14" stroke="rgba(120,80,40,.18)" stroke-width="1"/></pattern>
    <pattern id="planks" width="80" height="22" patternUnits="userSpaceOnUse"><rect width="80" height="22" fill="var(--floor-planks,#e2d2b6)"/><path d="M0 22H80M50 0V22" stroke="rgba(90,60,30,.22)" stroke-width="1.4"/></pattern>
    <pattern id="tile" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="var(--floor-tile,#e8eef1)"/><path d="M0 0H26V26" fill="none" stroke="rgba(60,90,110,.2)" stroke-width="1.2"/></pattern>
    <pattern id="stone" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="var(--floor-stone,#ebe7e0)"/><path d="M0 20H40M20 0V20M0 40H40M10 20V40M30 20V40" stroke="rgba(80,70,60,.14)" stroke-width="1"/></pattern>
    <filter id="drop" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity=".25"/></filter>
  </defs>`);

  // floors + room walls
  for (const l of leaves) out.push(`<rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" fill="${floorFor(l.room.name)}"/>`);
  for (const l of leaves) out.push(`<rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" fill="none" stroke="${wall}" stroke-width="6"/>`);
  out.push(`<rect x="${M}" y="${M}" width="${W}" height="${H}" fill="none" stroke="${wall}" stroke-width="12"/>`);

  // doors: a clear gap in the wall, a door leaf and its swing
  for (const d of doors) {
    const L = d.to - d.from;
    if (d.vertical) {
      out.push(`<rect x="${d.at - 6}" y="${d.from}" width="12" height="${L}" fill="var(--floor-stone,#ebe7e0)"/>`);
      out.push(`<path d="M${d.at - 8} ${d.from} h16 M${d.at - 8} ${d.to} h16" stroke="${wall}" stroke-width="4"/>`);
      out.push(`<path d="M${d.at} ${d.from} L${d.at + L} ${d.from}" stroke="${wall}" stroke-width="5" stroke-linecap="round"/>`);
      out.push(`<path d="M${d.at + L} ${d.from} A${L} ${L} 0 0 1 ${d.at} ${d.to}" fill="none" stroke="${wall}" stroke-width="2" stroke-dasharray="5 4"/>`);
    } else {
      out.push(`<rect x="${d.from}" y="${d.at - 6}" width="${L}" height="12" fill="var(--floor-stone,#ebe7e0)"/>`);
      out.push(`<path d="M${d.from} ${d.at - 8} v16 M${d.to} ${d.at - 8} v16" stroke="${wall}" stroke-width="4"/>`);
      out.push(`<path d="M${d.from} ${d.at} L${d.from} ${d.at + L}" stroke="${wall}" stroke-width="5" stroke-linecap="round"/>`);
      out.push(`<path d="M${d.from} ${d.at + L} A${L} ${L} 0 0 0 ${d.to} ${d.at}" fill="none" stroke="${wall}" stroke-width="2" stroke-dasharray="5 4"/>`);
    }
  }
  // windows: glass set into the outer wall
  for (const w of windows) {
    const horiz = w.e === "top" || w.e === "bottom";
    if (horiz)
      out.push(`<rect x="${w.a}" y="${w.pos - 9}" width="${w.b - w.a}" height="18" fill="#bfe3f5" stroke="${wall}" stroke-width="3"/><path d="M${w.a} ${w.pos - 3} H${w.b} M${w.a} ${w.pos + 3} H${w.b}" stroke="#5b8fb0" stroke-width="2"/>`);
    else
      out.push(`<rect x="${w.pos - 9}" y="${w.a}" width="18" height="${w.b - w.a}" fill="#bfe3f5" stroke="${wall}" stroke-width="3"/><path d="M${w.pos - 3} ${w.a} V${w.b} M${w.pos + 3} ${w.a} V${w.b}" stroke="#5b8fb0" stroke-width="2"/>`);
  }
  // entrance: red mark on the wall, name under the plan
  const ec = "var(--path,#e5482d)";
  if (entrance.side === "top" || entrance.side === "bottom") {
    const dir = entrance.side === "top" ? 1 : -1; // door leaf swings inwards
    const out_ = entrance.side === "top" ? -1 : 1; // doormat outside
    out.push(`<rect x="${entrance.x1}" y="${entrance.y - 8}" width="${entrance.x2 - entrance.x1}" height="16" fill="var(--floor-stone,#ebe7e0)"/>`);
    out.push(`<rect x="${entrance.x1 - 8}" y="${out_ < 0 ? entrance.y - 30 : entrance.y + 12}" width="${entrance.x2 - entrance.x1 + 16}" height="18" rx="3" fill="${ec}"/>`);
    out.push(`<path d="M${entrance.x1} ${entrance.y} L${entrance.x1} ${entrance.y + dir * 58}" stroke="${ec}" stroke-width="6" stroke-linecap="round"/>`);
  } else {
    const dir = entrance.side === "left" ? 1 : -1;
    const out_ = entrance.side === "left" ? -1 : 1;
    out.push(`<rect x="${entrance.x - 8}" y="${entrance.y1}" width="16" height="${entrance.y2 - entrance.y1}" fill="var(--floor-stone,#ebe7e0)"/>`);
    out.push(`<rect x="${out_ < 0 ? entrance.x - 30 : entrance.x + 12}" y="${entrance.y1 - 8}" width="18" height="${entrance.y2 - entrance.y1 + 16}" rx="3" fill="${ec}"/>`);
    out.push(`<path d="M${entrance.x} ${entrance.y1} L${entrance.x + dir * 58} ${entrance.y1}" stroke="${ec}" stroke-width="6" stroke-linecap="round"/>`);
  }
  out.push(`<rect x="${M}" y="${M + H + 16}" width="22" height="12" fill="${ec}"/><text x="${M + 30}" y="${M + H + 27}" class="plan-entrance">Entrance: ${esc(apt.entrance || "the front door")}</text>`);
  // room names
  for (const l of leaves) out.push(`<text x="${l.x + 16}" y="${l.y + 34}" class="plan-room">${esc(l.room.name)}</text>`);

  // walking route through the objects
  if (spots.length > 1 && opts.route !== false) {
    const d = spots.map((s, i) => `${i ? "L" : "M"}${s.cx.toFixed(0)} ${s.cy.toFixed(0)}`).join(" ");
    out.push(`<path d="${d}" fill="none" stroke="var(--path,#e5482d)" stroke-width="2.5" stroke-dasharray="2 8" stroke-linecap="round" opacity=".7"/>`);
  }
  // objects
  for (const s of spots) {
    const st = state(s.lesson.id);
    const half = s.size / 2;
    out.push(`<a href="${opts.href ? opts.href(s.lesson) : "#"}" class="spot spot-${st}${opts.current === s.lesson.id ? " spot-current" : ""}" data-id="${esc(s.lesson.id)}">
      <title>${esc(s.lesson.object)}</title>
      <ellipse cx="${s.cx}" cy="${s.cy + half - 2}" rx="${half * 0.75}" ry="${half * 0.16}" fill="rgba(0,0,0,.16)"/>
      <circle cx="${s.cx}" cy="${s.cy}" r="${half + 7}" class="spot-ring"/>
      ${s.lesson.image
        ? `<clipPath id="own-${esc(s.lesson.id)}"><rect x="${s.cx - half}" y="${s.cy - half}" width="${s.size}" height="${s.size}" rx="${s.size * 0.18}"/></clipPath><image href="${esc(s.lesson.image)}" x="${s.cx - half}" y="${s.cy - half}" width="${s.size}" height="${s.size}" preserveAspectRatio="xMidYMid slice" clip-path="url(#own-${esc(s.lesson.id)})"/>`
        : `<g filter="url(#drop)">${iconGroup(s.lesson.icon, s.lesson.colors, s.cx - half, s.cy - half, s.size)}</g>`}
      <circle cx="${s.cx - half - 2}" cy="${s.cy - half + 2}" r="${s.n > 99 ? 19 : 16}" class="spot-num"/>
      <text x="${s.cx - half - 2}" y="${s.cy - half + 8}" class="spot-num-t" text-anchor="middle">${s.n}</text>
      ${opts.starred && opts.starred(s.lesson) ? `<text x="${s.cx + half + 2}" y="${s.cy + half - 2}" class="spot-star" text-anchor="middle">★</text>` : ""}
      ${st === "done" ? `<circle cx="${s.cx + half}" cy="${s.cy - half + 2}" r="9" fill="var(--ok,#13804a)"/><path d="M${s.cx + half - 4} ${s.cy - half + 2} l3 3 l5 -6" stroke="#fff" stroke-width="2.2" fill="none"/>` : ""}
      <text x="${s.cx}" y="${s.cy + half + 24}" class="spot-label" text-anchor="middle">${esc(s.lesson.object.length > 18 ? s.lesson.object.slice(0, 17) + "…" : s.lesson.object)}</text>
    </a>`);
  }
  out.push(`</svg>`);
  return out.join("\n");
}

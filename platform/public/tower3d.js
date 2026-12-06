// The tower: a terraced Tower of Babel that you descend by a spiral staircase.
// Level N (from the top) carries N houses = N apartments (chapters).
// Click a house to fly to it and open its floor plan.

import * as THREE from "three";
import { OrbitControls } from "./vendor/OrbitControls.js";

const ROOF = ["#c44536", "#3d5a80", "#6a994e", "#bc6c25", "#7b2cbf", "#2a9d8f", "#d4a017", "#9c6644", "#e76f51", "#457b9d"];

export function mountTower(host, module, progressOf, onPick) {
  const levels = module.levels;
  const L = levels.length;
  // The tower is one continuous spiral road (terrace) winding down around a core.
  // Each lower turn is exactly one road-width wider, so every turn rests on the one below.
  const houses = levels.reduce((n, lv) => n + lv.apartments.length, 0);
  const TURNS = Math.max(1.6, (L - 1) * 0.95 + 0.6);
  const ROAD = 3.4; // road width = how much wider each turn gets
  const R_TOP = 3.6; // radius of the summit platform
  const H = TURNS * 3.4; // height of the road from summit to ground
  const PITCH = H / TURNS; // drop per full turn
  const top = H + 1.2; // summit platform surface
  const R_BOTTOM = R_TOP + ROAD * TURNS;
  const radiusAt = (t) => R_TOP + ROAD * TURNS * t; // inner edge of the road at parameter t (0 = top, 1 = ground)
  const R = () => R_BOTTOM; // kept for camera framing
  const width = () => host.clientWidth || 800;
  const height = () => host.clientHeight || 520;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width(), height());
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xe9e2d0, 60, 140);
  const camera = new THREE.PerspectiveCamera(42, width() / height(), 0.1, 400);
  const span = R_BOTTOM;
  camera.position.set(span * 1.7, top * 1.25 + 8, span * 2.0);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, top * 0.45, 0);
  controls.enableDamping = true;
  controls.minDistance = 8;
  controls.maxDistance = 120;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.6;
  controls.addEventListener("start", () => (controls.autoRotate = false));

  // light
  scene.add(new THREE.HemisphereLight(0xfff6e5, 0x8a7a5c, 1.15));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(30, 60, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  const sc = sun.shadow.camera;
  sc.left = sc.bottom = -span * 1.6;
  sc.right = sc.top = span * 1.6;
  scene.add(sun);

  // ground
  const ground = new THREE.Mesh(new THREE.CircleGeometry(span * 4, 64), new THREE.MeshLambertMaterial({ color: 0xcfc29f }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const sand = new THREE.MeshStandardMaterial({ color: 0xd9c49a, roughness: 0.95 });
  const paving = new THREE.MeshStandardMaterial({ color: 0xbfa77a, roughness: 0.9 });
  const dark = new THREE.MeshLambertMaterial({ color: 0x5b4636 });

  // summit platform (level 1's house stands here)
  const summit = new THREE.Mesh(new THREE.CylinderGeometry(R_TOP, R_TOP, top - H + 0.01, 48), sand);
  summit.position.y = H + (top - H) / 2;
  summit.castShadow = summit.receiveShadow = true;
  scene.add(summit);

  // spiral road: a paved strip on top and a solid wall below its outer edge,
  // reaching exactly down to the next turn, so the whole tower is one solid spiral
  const N = Math.round(TURNS * 160);
  const road = [],
    wallPos = [];
  const pt = (r, a, y) => [Math.cos(a) * r, y, Math.sin(a) * r];
  for (let k = 0; k < N; k++) {
    const t0 = k / N,
      t1 = (k + 1) / N;
    const a0 = t0 * TURNS * Math.PI * 2,
      a1 = t1 * TURNS * Math.PI * 2;
    const y0 = H - t0 * H,
      y1 = H - t1 * H;
    const ri0 = radiusAt(t0) - 0.02,
      ri1 = radiusAt(t1) - 0.02,
      ro0 = radiusAt(t0) + ROAD,
      ro1 = radiusAt(t1) + ROAD;
    // road top (two triangles)
    road.push(...pt(ri0, a0, y0), ...pt(ro0, a0, y0), ...pt(ro1, a1, y1), ...pt(ri0, a0, y0), ...pt(ro1, a1, y1), ...pt(ri1, a1, y1));
    // outer wall down to the turn below (or to the ground)
    const b0 = Math.max(0, y0 - PITCH),
      b1 = Math.max(0, y1 - PITCH);
    wallPos.push(...pt(ro0, a0, y0), ...pt(ro0, a0, b0), ...pt(ro1, a1, b1), ...pt(ro0, a0, y0), ...pt(ro1, a1, b1), ...pt(ro1, a1, y1));
  }
  const mk = (arr, mat) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.material.side = THREE.DoubleSide;
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
    return m;
  };
  mk(road, paving);
  mk(wallPos, sand);
  // the core inside the first turn, from the summit down to the ground
  const core = new THREE.Mesh(new THREE.CylinderGeometry(R_TOP, R_TOP + ROAD * (TURNS - 1) + 0.01, H, 64, 1, true), sand);
  core.position.y = H / 2;
  scene.add(core);

  // steps carved across the road, and arched windows in the outer wall
  const stepCount = Math.round(TURNS * 70);
  const steps = new THREE.InstancedMesh(new THREE.BoxGeometry(ROAD * 0.92, 0.06, 0.12), dark, stepCount);
  const archCount = Math.round(TURNS * 26);
  const arches = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 1.0, 0.12), dark, archCount);
  const m4 = new THREE.Matrix4(),
    q = new THREE.Quaternion(),
    one = new THREE.Vector3(1, 1, 1);
  for (let k = 0; k < stepCount; k++) {
    const t = (k + 0.5) / stepCount,
      a = t * TURNS * Math.PI * 2;
    const r = radiusAt(t) + ROAD / 2;
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a);
    m4.compose(new THREE.Vector3(Math.cos(a) * r, H - t * H + 0.03, Math.sin(a) * r), q, one);
    steps.setMatrixAt(k, m4);
  }
  for (let k = 0; k < archCount; k++) {
    const t = (k + 0.5) / archCount,
      a = t * TURNS * Math.PI * 2;
    const y = H - t * H - Math.min(PITCH, H - t * H) * 0.5;
    if (y < 0.6) continue;
    const r = radiusAt(t) + ROAD + 0.03;
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a + Math.PI / 2);
    m4.compose(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), q, one);
    arches.setMatrixAt(k, m4);
  }
  scene.add(steps, arches);

  // houses
  const pickables = [];
  const labels = [];
  const labelLayer = document.createElement("div");
  labelLayer.className = "tower-labels";
  host.appendChild(labelLayer);
  let colorIdx = 0;
  levels.forEach((lv, i) => {
    const n = lv.apartments.length;
    lv.apartments.forEach((apt, j) => {
      const g = new THREE.Group();
      const roofColor = new THREE.Color(apt.color || ROOF[colorIdx++ % ROOF.length]);
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.5, 1.9), new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.9 }));
      body.position.y = 0.75;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.75, 1.2, 4), new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.7 }));
      roof.position.y = 2.1;
      roof.rotation.y = Math.PI / 4;
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 0.06), new THREE.MeshLambertMaterial({ color: 0x3b2a1e }));
      door.position.set(0, 0.45, 0.97);
      const win = new THREE.MeshLambertMaterial({ color: 0x9fd3f0, emissive: 0x223344 });
      for (const x of [-0.75, 0.75]) {
        const w = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.06), win);
        w.position.set(x, 1.0, 0.97);
        g.add(w);
      }
      for (const m of [body, roof]) (m.castShadow = true), (m.receiveShadow = true);
      g.add(body, roof, door);
      const p = progressOf(apt);
      if (p.done > 0 && p.done === p.total) {
        const flag = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), new THREE.MeshStandardMaterial({ color: 0x2bb673, emissive: 0x0c6b3a }));
        flag.position.y = 3.2;
        g.add(flag);
      }
      if (i === 0) g.position.set(0, top, 0);
      else {
        // levels follow each other along the road; level i gets a stretch proportional to its houses
        const before = levels.slice(1, i).reduce((n, l) => n + l.apartments.length, 0);
        const t = Math.min(0.97, (before + j + 0.5) / (houses - 1));
        const a = t * TURNS * Math.PI * 2;
        const r = radiusAt(t) + ROAD / 2;
        g.position.set(Math.cos(a) * r, H - t * H, Math.sin(a) * r);
        g.rotation.y = -a + Math.PI / 2; // door faces the outer edge of the road
      }
      g.userData = { apt, roof, roofColor };
      g.traverse((o) => (o.userData.house = g));
      scene.add(g);
      pickables.push(g);

      const el = document.createElement("button");
      el.type = "button";
      el.className = "tower-label";
      el.innerHTML = `<b></b><span></span>`;
      el.querySelector("b").textContent = apt.name;
      el.querySelector("span").textContent = `Level ${i + 1} · ${p.done}/${p.total}`;
      el.onclick = () => fly(g);
      labelLayer.appendChild(el);
      labels.push({ el, g });
    });
  });

  // interaction
  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();
  let hovered = null,
    downAt = null,
    flying = null;
  function houseAt(ev) {
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects(pickables, true)[0];
    return hit ? hit.object.userData.house : null;
  }
  function onMove(ev) {
    const h = houseAt(ev);
    if (h !== hovered) {
      if (hovered) hovered.userData.roof.material.emissive.setHex(0x000000);
      hovered = h;
      if (h) h.userData.roof.material.emissive.setHex(0x442200);
      renderer.domElement.style.cursor = h ? "pointer" : "grab";
    }
  }
  function onDown(ev) {
    downAt = [ev.clientX, ev.clientY];
  }
  function onUp(ev) {
    if (!downAt) return;
    const moved = Math.hypot(ev.clientX - downAt[0], ev.clientY - downAt[1]);
    downAt = null;
    if (moved > 6) return;
    const h = houseAt(ev);
    if (h) fly(h);
  }
  function fly(g) {
    controls.autoRotate = false;
    const target = g.position.clone().add(new THREE.Vector3(0, 1.2, 0));
    const dir = new THREE.Vector3(Math.sin(g.rotation.y), 0.55, Math.cos(g.rotation.y)).normalize();
    if (g.position.lengthSq() < 0.01) dir.set(0.6, 0.7, 0.8).normalize();
    flying = {
      t0: performance.now(),
      fromPos: camera.position.clone(),
      fromTgt: controls.target.clone(),
      toPos: target.clone().add(dir.multiplyScalar(7)),
      toTgt: target,
      done: () => onPick(g.userData.apt),
    };
  }
  const el = renderer.domElement;
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerdown", onDown);
  el.addEventListener("pointerup", onUp);

  const v = new THREE.Vector3();
  let raf = 0;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (flying) {
      const k = Math.min(1, (now - flying.t0) / 750);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      camera.position.lerpVectors(flying.fromPos, flying.toPos, e);
      controls.target.lerpVectors(flying.fromTgt, flying.toTgt, e);
      if (k >= 1) {
        const f = flying;
        flying = null;
        f.done();
      }
    }
    controls.update();
    renderer.render(scene, camera);
    const w = width(),
      h = height();
    // place labels above their houses, nudging overlapping ones upwards
    const placed = [];
    const items = labels.map((lb) => {
      v.copy(lb.g.position).add(new THREE.Vector3(0, 3.0, 0)).project(camera);
      return { ...lb, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, vis: v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1 };
    });
    items.sort((a, b) => b.y - a.y);
    for (const it of items) {
      it.el.style.display = it.vis ? "" : "none";
      if (!it.vis) continue;
      const lw = (it.lw ||= it.el.offsetWidth || 120),
        lh = (it.lh ||= it.el.offsetHeight || 34);
      let y = it.y;
      for (let k = 0; k < 8; k++) {
        const hit = placed.find((p) => Math.abs(p.x - it.x) < (p.w + lw) / 2 + 4 && Math.abs(p.y - y) < lh + 4);
        if (!hit) break;
        y = hit.y - lh - 6;
      }
      placed.push({ x: it.x, y, w: lw });
      it.el.style.transform = `translate(${it.x}px, ${y}px) translate(-50%, -100%)`;
    }
  }
  raf = requestAnimationFrame(frame);

  const ro = new ResizeObserver(() => {
    renderer.setSize(width(), height());
    camera.aspect = width() / height();
    camera.updateProjectionMatrix();
  });
  ro.observe(host);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerdown", onDown);
    el.removeEventListener("pointerup", onUp);
    controls.dispose();
    renderer.dispose();
    scene.traverse((o) => {
      o.geometry?.dispose?.();
      if (o.material) [].concat(o.material).forEach((m) => m.dispose());
    });
    host.innerHTML = "";
  };
}

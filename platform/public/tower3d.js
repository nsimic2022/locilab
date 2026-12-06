// The tower: a terraced Tower of Babel that you descend by a spiral staircase.
// Level N (from the top) carries N houses = N apartments (chapters).
// Click a house to fly to it and open its floor plan.

import * as THREE from "three";
import { OrbitControls } from "./vendor/OrbitControls.js";

const ROOF = ["#c44536", "#3d5a80", "#6a994e", "#bc6c25", "#7b2cbf", "#2a9d8f", "#d4a017", "#9c6644", "#e76f51", "#457b9d"];

export function mountTower(host, module, progressOf, onPick) {
  const levels = module.levels;
  const L = levels.length;
  const LH = 3.2; // level height
  const R = (i) => 5 + i * 3.6; // terrace radius of level i
  const top = L * LH;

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
  const span = R(L - 1);
  camera.position.set(span * 1.9, top * 1.15 + 6, span * 2.2);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, top * 0.55, 0);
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

  // terraces (top level = index 0)
  const stone = (i) => new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(0.09, 0.32, 0.72 - i * 0.025), roughness: 0.95 });
  for (let i = 0; i < L; i++) {
    const y = top - (i + 0.5) * LH;
    const geo = new THREE.CylinderGeometry(R(i), R(i) + 0.5, LH, 56, 1);
    const ring = new THREE.Mesh(geo, stone(i));
    ring.position.y = y;
    ring.castShadow = ring.receiveShadow = true;
    scene.add(ring);
    // arches around the wall
    const n = Math.round(R(i) * 2.2);
    const arch = new THREE.InstancedMesh(new THREE.BoxGeometry(0.55, 1.1, 0.3), new THREE.MeshLambertMaterial({ color: 0x5b4636 }), n);
    const m4 = new THREE.Matrix4();
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      m4.makeRotationY(-a);
      m4.setPosition(Math.cos(a) * (R(i) + 0.27), y - 0.35, Math.sin(a) * (R(i) + 0.27));
      arch.setMatrixAt(k, m4);
    }
    scene.add(arch);
  }

  // spiral staircase from the top terrace down to the ground
  const steps = Math.max(40, L * 46);
  const stairs = new THREE.InstancedMesh(new THREE.BoxGeometry(1.1, 0.18, 0.55), new THREE.MeshStandardMaterial({ color: 0xb08d57, roughness: 0.8 }), steps);
  const m4 = new THREE.Matrix4();
  for (let k = 0; k < steps; k++) {
    const t = k / (steps - 1);
    const lvl = Math.min(L - 1, Math.floor(t * L));
    const y = top - t * top + 0.1;
    const r = R(lvl) + 1.1;
    const a = t * Math.PI * 2 * (0.85 * L) + 0.4;
    m4.makeRotationY(-a + Math.PI / 2);
    m4.setPosition(Math.cos(a) * r, y, Math.sin(a) * r);
    stairs.setMatrixAt(k, m4);
  }
  stairs.castShadow = true;
  scene.add(stairs);

  // houses
  const pickables = [];
  const labels = [];
  const labelLayer = document.createElement("div");
  labelLayer.className = "tower-labels";
  host.appendChild(labelLayer);
  let colorIdx = 0;
  levels.forEach((lv, i) => {
    const n = lv.apartments.length;
    const y = top - i * LH; // top surface of level i
    lv.apartments.forEach((apt, j) => {
      const g = new THREE.Group();
      const roofColor = new THREE.Color(apt.color || ROOF[colorIdx++ % ROOF.length]);
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.6, 2.1), new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.9 }));
      body.position.y = 0.8;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.95, 1.3, 4), new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.7 }));
      roof.position.y = 2.25;
      roof.rotation.y = Math.PI / 4;
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 0.06), new THREE.MeshLambertMaterial({ color: 0x3b2a1e }));
      door.position.set(0, 0.45, 1.07);
      const win = new THREE.MeshLambertMaterial({ color: 0x9fd3f0, emissive: 0x223344 });
      for (const x of [-0.75, 0.75]) {
        const w = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.06), win);
        w.position.set(x, 1.0, 1.07);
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
      if (i === 0) g.position.set(0, y, 0);
      else {
        const a = (j / n) * Math.PI * 2 + i * 0.9;
        const r = (R(i - 1) + R(i)) / 2 + 0.25;
        g.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
        g.rotation.y = -a + Math.PI / 2; // door faces outward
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
      v.copy(lb.g.position).add(new THREE.Vector3(0, 3.4, 0)).project(camera);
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

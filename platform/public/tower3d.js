// The tower: a Tower of Babel built as one continuous spiral road winding down
// around a stone core. Level N (from the top) carries N houses = N apartments.
// Click a house to fly to it and open its floor plan.

import * as THREE from "three";
import { OrbitControls } from "./vendor/OrbitControls.js";

const ROOF = ["#b5432f", "#2f5d8a", "#4f8a3c", "#b0661f", "#6e3fa3", "#1f8a80", "#c4951a", "#8a5a3c", "#d0603f", "#3f6f95"];

export function mountTower(host, module, progressOf, onPick) {
  const levels = module.levels;
  const L = levels.length;
  const houses = levels.reduce((n, lv) => n + lv.apartments.length, 0);
  // Each lower turn of the road is exactly one road-width wider, so every turn rests on the one below.
  const TURNS = Math.max(1.6, (L - 1) * 0.95 + 0.6);
  const ROAD = 3.6;
  const R_TOP = 3.8;
  const H = TURNS * 3.6;
  const PITCH = H / TURNS;
  const top = H + 1.4; // summit surface
  const R_BOTTOM = R_TOP + ROAD * TURNS;
  const radiusAt = (t) => R_TOP + ROAD * TURNS * t; // inner edge of the road at t (0 = summit, 1 = ground)
  const angleAt = (t) => t * TURNS * Math.PI * 2;
  const yAt = (t) => H - t * H;
  const width = () => host.clientWidth || 800;
  const height = () => host.clientHeight || 520;

  // ---------- renderer, scene, camera ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width(), height());
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const span = R_BOTTOM;
  // Frame the whole tower, however many levels it has: distance grows with its bounding radius.
  const fitR = Math.hypot(R_BOTTOM, top * 0.6) + 2;
  scene.fog = new THREE.Fog(0xdfe8ee, fitR * 3.2, fitR * 7.5);
  const camera = new THREE.PerspectiveCamera(40, width() / height(), 0.1, 500);
  camera.position.copy(new THREE.Vector3(1.65, 1.05, 1.95).normalize().multiplyScalar(fitR * 2.6)).add(new THREE.Vector3(0, top * 0.5, 0));

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, top * 0.5, 0);
  controls.enableDamping = true;
  controls.minDistance = 7;
  controls.maxDistance = Math.max(130, fitR * 5);
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.45;
  controls.addEventListener("start", () => (controls.autoRotate = false));

  // ---------- light ----------
  scene.add(new THREE.HemisphereLight(0xdcecff, 0x9a8a60, 1.0));
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.2);
  sun.position.set(span * 1.4, top * 3, span * 0.9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0004;
  const scam = sun.shadow.camera;
  scam.left = scam.bottom = -span * 1.5;
  scam.right = scam.top = span * 1.5;
  scam.far = top * 8;
  scene.add(sun);

  // ---------- materials ----------
  const mat = (color, rough = 0.9, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
  const stoneLight = mat(0xe6d3a8);
  const stoneDark = mat(0xc9b083);
  const paving = mat(0xb39a6c, 0.95);
  const shadowStone = mat(0x4a3a2c, 1);
  const grass = mat(0x8fae5e, 1);
  const plaza = mat(0xd8c69c, 1);

  // ---------- ground: grass, a sandy plaza, trees ----------
  const ground = new THREE.Mesh(new THREE.CircleGeometry(span * 6, 72), grass);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const plazaDisc = new THREE.Mesh(new THREE.CircleGeometry(R_BOTTOM + ROAD + 3, 72), plaza);
  plazaDisc.rotation.x = -Math.PI / 2;
  plazaDisc.position.y = 0.02;
  plazaDisc.receiveShadow = true;
  scene.add(plazaDisc);

  const treeCount = 46;
  const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.22, 1.2, 6), mat(0x6b4a2f), treeCount);
  const crowns = new THREE.InstancedMesh(new THREE.ConeGeometry(1.1, 2.6, 7), mat(0x3f7a3a), treeCount);
  const m4 = new THREE.Matrix4(),
    q = new THREE.Quaternion(),
    v3 = new THREE.Vector3();
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < treeCount; k++) {
    const a = rnd() * Math.PI * 2,
      r = R_BOTTOM + ROAD + 6 + rnd() * span * 1.6;
    const s = 0.7 + rnd() * 0.8;
    const x = Math.cos(a) * r,
      z = Math.sin(a) * r;
    m4.compose(v3.set(x, 0.6 * s, z), q.identity(), new THREE.Vector3(s, s, s));
    trunks.setMatrixAt(k, m4);
    m4.compose(v3.set(x, (1.2 + 1.2) * s, z), q, new THREE.Vector3(s, s, s));
    crowns.setMatrixAt(k, m4);
  }
  trunks.castShadow = crowns.castShadow = true;
  scene.add(trunks, crowns);

  // ---------- the spiral: paved road, outer wall down to the next turn, parapet ----------
  const N = Math.round(TURNS * 180);
  const road = [],
    wall = [],
    wallCol = [],
    para = [];
  const P = (r, a, y) => [Math.cos(a) * r, y, Math.sin(a) * r];
  const cLight = new THREE.Color(0xead9b0),
    cDark = new THREE.Color(0xb99c6c),
    tmp = new THREE.Color();
  for (let k = 0; k < N; k++) {
    const t0 = k / N,
      t1 = (k + 1) / N;
    const a0 = angleAt(t0),
      a1 = angleAt(t1),
      y0 = yAt(t0),
      y1 = yAt(t1);
    const ri0 = radiusAt(t0) - 0.02,
      ri1 = radiusAt(t1) - 0.02,
      ro0 = radiusAt(t0) + ROAD,
      ro1 = radiusAt(t1) + ROAD;
    road.push(...P(ri0, a0, y0), ...P(ro0, a0, y0), ...P(ro1, a1, y1), ...P(ri0, a0, y0), ...P(ro1, a1, y1), ...P(ri1, a1, y1));
    const b0 = Math.max(0, y0 - PITCH),
      b1 = Math.max(0, y1 - PITCH);
    wall.push(...P(ro0, a0, y0), ...P(ro0, a0, b0), ...P(ro1, a1, b1), ...P(ro0, a0, y0), ...P(ro1, a1, b1), ...P(ro1, a1, y1));
    // stone bands: lighter at the top of each wall, darker at its foot
    for (const yy of [y0, b0, b1, y0, b1, y1]) {
      const f = PITCH > 0 ? Math.min(1, Math.max(0, (yy - (y0 - PITCH)) / PITCH)) : 1;
      tmp.copy(cDark).lerp(cLight, f);
      wallCol.push(tmp.r, tmp.g, tmp.b);
    }
    // parapet: a low wall along the outer edge of the road
    const ph = 0.42,
      pr0 = ro0 - 0.18,
      pr1 = ro1 - 0.18;
    para.push(...P(pr0, a0, y0), ...P(pr0, a0, y0 + ph), ...P(pr1, a1, y1 + ph), ...P(pr0, a0, y0), ...P(pr1, a1, y1 + ph), ...P(pr1, a1, y1));
    para.push(...P(ro0, a0, y0 + ph), ...P(pr0, a0, y0 + ph), ...P(pr1, a1, y1 + ph), ...P(ro0, a0, y0 + ph), ...P(pr1, a1, y1 + ph), ...P(ro1, a1, y1 + ph));
  }
  const mesh = (arr, material, colors) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    if (colors) g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, material);
    material.side = THREE.DoubleSide;
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
    return m;
  };
  mesh(road, paving);
  mesh(wall, mat(0xffffff, 0.95, { vertexColors: true }), wallCol);
  mesh(para, stoneLight);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(R_TOP, R_TOP + ROAD * (TURNS - 1) + 0.01, H, 72, 1, true), stoneDark);
  core.position.y = H / 2;
  core.receiveShadow = true;
  scene.add(core);

  // summit: a round platform with a cornice
  const summit = new THREE.Mesh(new THREE.CylinderGeometry(R_TOP, R_TOP + 0.05, top - H, 56), stoneLight);
  summit.position.y = H + (top - H) / 2;
  summit.castShadow = summit.receiveShadow = true;
  const cornice = new THREE.Mesh(new THREE.TorusGeometry(R_TOP, 0.14, 8, 64), stoneDark);
  cornice.rotation.x = Math.PI / 2;
  cornice.position.y = top;
  scene.add(summit, cornice);

  // arched openings in the outer wall: a dark recess with a round top, and pale pilasters between
  const archN = Math.round(TURNS * 30);
  const recess = new THREE.InstancedMesh(new THREE.BoxGeometry(0.55, 0.9, 0.08), shadowStone, archN);
  const archTop = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.275, 0.275, 0.08, 14, 1, false, 0, Math.PI), shadowStone, archN);
  const pilaster = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, PITCH * 0.82, 0.16), stoneLight, archN);
  const Y = new THREE.Vector3(0, 1, 0),
    X = new THREE.Vector3(1, 0, 0);
  for (let k = 0; k < archN; k++) {
    const t = (k + 0.5) / archN,
      a = angleAt(t);
    const yTop = yAt(t),
      h = Math.min(PITCH, yTop);
    const yMid = yTop - h * 0.48;
    const r = radiusAt(t) + ROAD + 0.03;
    const face = new THREE.Quaternion().setFromAxisAngle(Y, -a + Math.PI / 2);
    if (h < 1.4) {
      m4.makeScale(0, 0, 0);
      recess.setMatrixAt(k, m4);
      archTop.setMatrixAt(k, m4);
      pilaster.setMatrixAt(k, m4);
      continue;
    }
    m4.compose(v3.set(Math.cos(a) * r, yMid - 0.1, Math.sin(a) * r), face, new THREE.Vector3(1, 1, 1));
    recess.setMatrixAt(k, m4);
    const arc = face.clone().multiply(new THREE.Quaternion().setFromAxisAngle(X, Math.PI / 2));
    m4.compose(v3.set(Math.cos(a) * r, yMid + 0.35, Math.sin(a) * r), arc, new THREE.Vector3(1, 1, 1));
    archTop.setMatrixAt(k, m4);
    const ap = a + (Math.PI / archN) * TURNS;
    const rp = r + 0.02;
    m4.compose(v3.set(Math.cos(ap) * rp, yTop - h * 0.45, Math.sin(ap) * rp), new THREE.Quaternion().setFromAxisAngle(Y, -ap + Math.PI / 2), new THREE.Vector3(1, h / PITCH, 1));
    pilaster.setMatrixAt(k, m4);
  }
  pilaster.castShadow = true;
  scene.add(recess, archTop, pilaster);

  // steps carved across the road
  const stepN = Math.round(TURNS * 80);
  const steps = new THREE.InstancedMesh(new THREE.BoxGeometry(ROAD * 0.86, 0.05, 0.1), mat(0x8c7550), stepN);
  for (let k = 0; k < stepN; k++) {
    const t = (k + 0.5) / stepN,
      a = angleAt(t),
      r = radiusAt(t) + ROAD / 2 - 0.1;
    m4.compose(v3.set(Math.cos(a) * r, yAt(t) + 0.03, Math.sin(a) * r), new THREE.Quaternion().setFromAxisAngle(Y, -a), new THREE.Vector3(1, 1, 1));
    steps.setMatrixAt(k, m4);
  }
  scene.add(steps);

  // ---------- houses ----------
  const wallMat = mat(0xf6eedc, 0.85);
  const timber = mat(0x6e4b2e, 0.8);
  const glass = mat(0xffe3a3, 0.4, { emissive: 0xffb84d, emissiveIntensity: 0.55 });
  const frameMat = mat(0xffffff, 0.6);
  const plinth = mat(0x9c8a6a, 1);

  function gableRoof(w, d, h, color) {
    // a proper gable roof with overhang: a triangular prism
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2 - 0.25, 0);
    shape.lineTo(0, h);
    shape.lineTo(w / 2 + 0.25, 0);
    shape.lineTo(-w / 2 - 0.25, 0);
    const g = new THREE.ExtrudeGeometry(shape, { depth: d + 0.5, bevelEnabled: false });
    g.translate(0, 0, -(d + 0.5) / 2);
    const m = new THREE.Mesh(g, mat(color, 0.7));
    m.castShadow = true;
    return m;
  }

  function house(apt, color, done) {
    const g = new THREE.Group();
    const w = 2.3,
      d = 1.9,
      h = 1.45;
    const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.18, d + 0.3), plinth);
    base.position.y = 0.09;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    body.position.y = 0.18 + h / 2;
    // timber corner posts and a beam under the roof
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, h, 0.12), timber);
        post.position.set((sx * w) / 2, 0.18 + h / 2, (sz * d) / 2);
        g.add(post);
      }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.12, d + 0.04), timber);
    beam.position.y = 0.18 + h;
    const roof = gableRoof(w, d, 1.15, color);
    roof.position.y = 0.18 + h + 0.06;
    roof.rotation.y = Math.PI / 2; // ridge runs front to back, gable faces the road edge
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.75, 0.28), mat(0xa0522d));
    chimney.position.set(0.5, 0.18 + h + 0.75, -0.35);
    // front: door with frame, two lit windows with white frames and shutters
    const fz = d / 2 + 0.01;
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.85, 0.06), timber);
    door.position.set(0, 0.18 + 0.43, fz);
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.93, 0.04), frameMat);
    doorFrame.position.set(0, 0.18 + 0.46, fz - 0.01);
    g.add(base, body, beam, roof, chimney, doorFrame, door);
    for (const x of [-0.72, 0.72]) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.04), frameMat);
      f.position.set(x, 0.18 + 0.95, fz);
      const gl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.05), glass);
      gl.position.set(x, 0.18 + 0.95, fz + 0.01);
      const cross = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.38, 0.06), frameMat);
      cross.position.set(x, 0.18 + 0.95, fz + 0.02);
      for (const s of [-1, 1]) {
        const sh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.5, 0.04), mat(color, 0.7));
        sh.position.set(x + s * 0.33, 0.18 + 0.95, fz);
        g.add(sh);
      }
      g.add(f, gl, cross);
    }
    // flower boxes
    const flowers = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.1, 0.16), mat(0xd94f6a, 0.8));
    flowers.position.set(0, 0.18 + 0.66, fz + 0.06);
    // flag pole with a banner in the roof colour; gold when the apartment is mastered
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 6), mat(0x444444, 0.5));
    pole.position.set(-0.75, 0.18 + h + 1.25, 0.35);
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.32), mat(done ? 0xf5b301 : color, 0.6, { side: THREE.DoubleSide, emissive: done ? 0x6b4a00 : 0x000000 }));
    banner.position.set(-0.47, 0.18 + h + 1.75, 0.35);
    g.add(flowers, pole, banner);
    g.traverse((o) => o.isMesh && ((o.castShadow = true), (o.receiveShadow = true)));
    return { g, roof };
  }

  const pickables = [];
  const labels = [];
  const labelLayer = document.createElement("div");
  labelLayer.className = "tower-labels";
  host.appendChild(labelLayer);
  let colorIdx = 0;
  levels.forEach((lv, i) => {
    lv.apartments.forEach((apt, j) => {
      const color = new THREE.Color(apt.color || ROOF[colorIdx++ % ROOF.length]);
      const p = progressOf(apt);
      const { g, roof } = house(apt, color, p.done > 0 && p.done === p.total);
      if (i === 0) {
        g.position.set(0, top, 0);
        g.scale.setScalar(1.15);
      } else {
        const before = levels.slice(1, i).reduce((n, l) => n + l.apartments.length, 0);
        const t = Math.min(0.97, (before + j + 0.5) / Math.max(1, houses - 1));
        const a = angleAt(t);
        const r = radiusAt(t) + ROAD / 2 - 0.15;
        g.position.set(Math.cos(a) * r, yAt(t), Math.sin(a) * r);
        g.rotation.y = -a + Math.PI / 2; // door faces the outer edge of the road
      }
      g.userData = { apt, roof };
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

  // ---------- interaction ----------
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
      if (h) h.userData.roof.material.emissive.setHex(0x3a1a00);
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
  function fly(g, pick = true) {
    controls.autoRotate = false;
    const target = g.position.clone().add(new THREE.Vector3(0, 1.2, 0));
    const dir = new THREE.Vector3(Math.sin(g.rotation.y), 0.55, Math.cos(g.rotation.y)).normalize();
    if (g.position.lengthSq() < 0.01 || Math.abs(g.position.x) + Math.abs(g.position.z) < 0.01) dir.set(0.6, 0.7, 0.8).normalize();
    flying = {
      t0: performance.now(),
      fromPos: camera.position.clone(),
      fromTgt: controls.target.clone(),
      toPos: target.clone().add(dir.multiplyScalar(7)),
      toTgt: target,
      done: () => pick && onPick(g.userData.apt),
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
    // labels above their houses, nudged upwards when they would overlap;
    // houses on the far side of the tower keep their label hidden (hover still shows the house)
    const placed = [];
    const cx = camera.position.x - controls.target.x,
      cz = camera.position.z - controls.target.z,
      cl = Math.hypot(cx, cz) || 1;
    const items = labels.map((lb) => {
      const gp = lb.g.position,
        gl = Math.hypot(gp.x, gp.z);
      const back = gl > R_TOP + ROAD && (gp.x * cx + gp.z * cz) / (gl * cl) < -0.25;
      v.copy(gp).add(new THREE.Vector3(0, 3.6, 0)).project(camera);
      return { ...lb, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, vis: !back && v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1 };
    });
    items.sort((a, b) => b.y - a.y);
    for (const it of items) {
      it.el.style.display = it.vis ? "" : "none";
      if (!it.vis) continue;
      const lw = it.el.offsetWidth || 120,
        lh = it.el.offsetHeight || 34;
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

  const dispose = () => {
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
  // Fly the camera to an apartment's house without opening it (used by the tower walk).
  dispose.flyTo = (aptId) => {
    const g = pickables.map((o) => o.userData.house || o).find((h) => h?.userData?.apt?.id === aptId);
    if (g) fly(g, false);
  };
  return dispose;
}

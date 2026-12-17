/* SMKID — Magnetic Switch Board: "How it works" in 3D (three.js).
   Modeled after the product renders: a wide pale green-gray board with a raised
   switch panel on the right, white lever tabs through slots, brushed steel magnets.
   12s calm loop: switch -> lever on -> board on -> decorate -> switch as usual.
   Renders only while the figure is on screen. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const fig = document.querySelector(".d-howto3d");
if (fig) init(fig);

function init(fig) {
  const holder = fig.querySelector(".d-howto3d__stage");
  const steps = [...fig.querySelectorAll(".hw-step")];

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  holder.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#e7eae9");
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;


  const camera = new THREE.PerspectiveCamera(28, 3 / 2, 0.1, 200);
  camera.position.set(9, 4, 34);
  camera.lookAt(0.5, 0, 1);

  scene.add(new THREE.HemisphereLight("#ffffff", "#d4d8d7", 1.7));
  const key = new THREE.DirectionalLight("#ffffff", 2.0);
  key.position.set(-10, 12, 16);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 8;
  key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -16, right: 16, top: 14, bottom: -14, near: 1, far: 70 });
  scene.add(key);

  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0, envMapIntensity: 0.12, transparent: true, ...o });
  const steel = () => mat("#d6d8da", { metalness: 0.9, roughness: 0.28, envMapIntensity: 1.2 });
  const shadowAll = (obj) => obj.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

  // Wall
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), mat("#e3e6e5", { transparent: false, roughness: 0.95 }));
  wall.receiveShadow = true;
  scene.add(wall);

  // Layout (board units)
  const PX = 4.7;                 // switch column x
  const SY = [1.7, -1.9];          // switch rows y
  const PIVOT_X = PX + 0.95;       // lever tabs turn around the right end of the slot

  // Existing wall switch: plate + two small toggles
  const plate = new THREE.Mesh(new RoundedBoxGeometry(4.6, 7.6, 0.35, 4, 0.3), mat("#f7f7f5", { transparent: false }));
  plate.position.set(PX, -0.1, 0.18);
  scene.add(plate);
  const nubs = SY.map((y) => {
    const n = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.7, 0.7, 3, 0.15), mat("#ffffff", { transparent: false }));
    n.position.set(PX + 0.3, y, 0.65);
    scene.add(n);
    return n;
  });
  shadowAll(plate); nubs.forEach(shadowAll);

  // Lever caps: a stem that clips on the toggle + a white tab in front of the board
  const levers = SY.map((y, i) => {
    const pivot = new THREE.Group();
    pivot.position.set(PIVOT_X, y, 0);
    const stem = new THREE.Mesh(new RoundedBoxGeometry(1.1, 0.75, 2.2, 3, 0.15), mat("#ffffff"));
    stem.position.set(-0.55, 0, 1.6);
    const tab = new THREE.Mesh(new RoundedBoxGeometry(2.5, 0.85, 0.9, 3, 0.2), mat("#ffffff"));
    tab.position.set(-1.25, 0, 2.55);
    pivot.add(stem, tab);
    pivot.rotation.z = i === 1 ? Math.PI / 2 : 0; // bottom one points down (off), like the render
    shadowAll(pivot);
    scene.add(pivot);
    return pivot;
  });

  // Board + raised switch panel, both with two slots
  const rr = (s, x, y, w, h, r) => {
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };
  const slots = (shape) => SY.forEach((y) => shape.holes.push(rr(new THREE.Path(), PX - 0.75, y - 0.55, 2.0, 1.1, 0.12)));
  const boardShape = rr(new THREE.Shape(), -9.5, -6.2, 19, 12.4, 1.2); slots(boardShape);
  const panelShape = rr(new THREE.Shape(), PX - 2.9, -5.0, 5.8, 9.6, 0.6); slots(panelShape);
  const bevel = { bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.14, bevelSegments: 4, curveSegments: 20 };
  const boardColor = "#b3c3c3";
  const board = new THREE.Group();
  const bMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(boardShape, { depth: 0.55, ...bevel }), mat(boardColor, { roughness: 0.75 }));
  const pMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(panelShape, { depth: 0.3, ...bevel }), mat(boardColor, { roughness: 0.75 }));
  pMesh.position.z = 0.75;
  board.add(bMesh, pMesh);
  shadowAll(board);
  scene.add(board);
  const BOARD_Z = 0.5;
  const FACE_Z = BOARD_Z + 0.55 + 0.14; // front face of the main board

  // Decorations on the left part of the board
  const deco = [];
  const addDeco = (obj, x, y) => { obj.position.set(x, y, FACE_Z); shadowAll(obj); scene.add(obj); deco.push(obj); };
  const mag = (round) => {
    const m = round
      ? new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.42, 40), steel())
      : new THREE.Mesh(new RoundedBoxGeometry(1.15, 1.15, 0.42, 3, 0.1), steel());
    if (round) m.rotation.x = Math.PI / 2;
    m.position.z = 0.21;
    return m;
  };
  const g1 = new THREE.Group(); g1.add(mag(true)); addDeco(g1, -7.3, 3.6);
  const g2 = new THREE.Group(); g2.add(mag(false)); addDeco(g2, -5.1, 3.8);

  const note = new THREE.Group();
  const paper = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.3, 0.04), mat("#fbfaf6"));
  paper.position.z = 0.02;
  const n1 = mag(true); n1.scale.set(0.6, 1, 0.6); n1.position.set(0, 1.25, 0.25);
  note.add(paper, n1);
  addDeco(note, -1.6, 2.4);

  const photo = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.9, 0.05), mat("#ffffff"));
  frame.position.z = 0.025;
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.4), mat("#d3dedf"));
  pic.position.z = 0.055;
  const hill = new THREE.Shape(); hill.moveTo(-1.65, -1.2); hill.lineTo(-0.5, 0.25); hill.lineTo(0.3, -0.45); hill.lineTo(0.95, 0.05); hill.lineTo(1.65, -1.2); hill.closePath();
  const hills = new THREE.Mesh(new THREE.ShapeGeometry(hill), mat("#81AFB6"));
  hills.position.z = 0.06;
  const n2 = mag(false); n2.scale.set(0.55, 0.55, 1); n2.position.set(0, 1.15, 0.25);
  photo.add(frame, pic, hills, n2);
  addDeco(photo, -6.0, -2.4);

  const keyG = new THREE.Group();
  const brass = () => mat("#c8aa6e", { metalness: 0.75, roughness: 0.35 });
  const hook = mag(true); hook.scale.set(0.7, 1, 0.7); hook.position.set(0, 1.0, 0.21);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.09, 12, 36), brass()); ring.position.set(0, 0.25, 0.45);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.7, 0.1), brass()); blade.position.set(0, -1.35, 0.45);
  const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, 0.1), brass()); tooth.position.set(0.28, -1.95, 0.45);
  keyG.add(hook, ring, blade, tooth);
  addDeco(keyG, -1.7, -2.2);

  // ---------- Timeline ----------
  const LOOP = 12;
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const prog = (t, a, b) => ease((t - a) / (b - a));
  const setOpacity = (obj, o) => obj.traverse((m) => { if (m.isMesh && m.material.transparent) { m.material.opacity = o; m.visible = o > 0.01; } });

  function frameAt(t) {
    const out = 1 - prog(t, 11.0, 11.8);

    levers.forEach((g, i) => {
      const p = prog(t, 1.0 + i * 0.25, 2.4 + i * 0.25);
      g.position.z = (1 - p) * 4;
      setOpacity(g, Math.min(p, out));
    });

    const pb = prog(t, 3.0, 4.4);
    board.position.z = BOARD_Z + (1 - pb) * 6;
    setOpacity(board, Math.min(pb, out));

    deco.forEach((d, i) => {
      const a = 5.2 + i * 0.45;
      const p = prog(t, a, a + 0.7);
      d.position.z = FACE_Z + (1 - p) * 2;
      setOpacity(d, Math.min(p, out));
    });

    // switch as usual: the top tab turns down and back up
    const flip = prog(t, 8.4, 9.0) - prog(t, 9.8, 10.4);
    levers[0].rotation.z = flip * Math.PI / 2;

    const active = t < 1.0 ? 0 : t < 2.8 ? 1 : t < 5.0 ? 2 : t < 8.2 ? 3 : t < 11 ? 4 : -1;
    steps.forEach((s, i) => s.classList.toggle("is-on", i === active));
  }

  // ---------- Size, visibility, loop ----------
  function resize() {
    const w = holder.clientWidth, h = Math.round(w * 2 / 3);
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "auto";
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  let running = false, start = 0, raf = 0;
  function tick(now) {
    frameAt(((now - start) / 1000) % LOOP);
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(tick);
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !running) { running = true; start = performance.now(); raf = requestAnimationFrame(tick); }
    else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
  }, { threshold: 0.15 }).observe(holder);

  frameAt(0);
  renderer.render(scene, camera);
  window.__howto = (t) => { running = false; cancelAnimationFrame(raf); frameAt(t); renderer.render(scene, camera); };
}

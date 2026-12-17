/* SMKID — Magnetic Switch Board: "How it works" in 3D (three.js).
   Modeled after the product renders: a wide pale green-gray board with a raised
   switch panel on the right, white lever tabs through slots, brushed steel magnets.
   12s calm loop: switch -> lever on -> board on -> decorate -> switch as usual.
   Renders only while the figure is on screen. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const fig = document.querySelector(".d-howto3d");
if (fig) init(fig);

function init(fig) {
  const holder = fig.querySelector(".d-howto3d__stage");
  const steps = [...fig.querySelectorAll(".hw-step")];

  const renderer = new THREE.WebGLRenderer({ antialias: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.78;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  holder.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#e7eae9");
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;


  // 200mm telephoto (full-frame equivalent): vertical FOV = 2*atan(12/200) ≈ 6.9°, camera far back
  const FOV = 2 * Math.atan(12 / 200) * 180 / Math.PI;
  const camera = new THREE.PerspectiveCamera(FOV, 3 / 2, 1, 600);
  const dir = new THREE.Vector3(9, 4, 34).normalize();
  camera.position.copy(dir.multiplyScalar(150)).add(new THREE.Vector3(0.5, 0, 1));
  camera.lookAt(0.5, 0, 1);

  scene.add(new THREE.HemisphereLight("#ffffff", "#d4d8d7", 0.7));
  const key = new THREE.DirectionalLight("#fff6ec", 2.4);
  key.position.set(-10, 12, 16);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 8;
  key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -16, right: 16, top: 14, bottom: -14, near: 1, far: 70 });
  scene.add(key);
  const fill = new THREE.DirectionalLight("#e8f1ff", 0.5);
  fill.position.set(14, -2, 10);
  scene.add(fill);

  const mat = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.6, metalness: 0, envMapIntensity: 0.3, transparent: true, ...o });
  const steel = () => mat("#d9dbdd", { metalness: 1.0, roughness: 0.32, envMapIntensity: 1.4 });
  const shadowAll = (obj) => obj.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

  // Wall
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), mat("#e3e6e5", { transparent: false, roughness: 0.95 }));
  wall.receiveShadow = true;
  scene.add(wall);

  // Layout (board units) — wide paddle switches like the owner's photo
  const PX = 4.7;                  // switch column x
  const SY = [1.95, -1.95];        // paddle rows y
  const LX = PX + 1.0;             // levers sit on the right part of each paddle, same spot on both
  const TAB_X = 0.55;              // tab travel: left end -TAB_X, right end +TAB_X

  // Existing wall switch: tall plate + two big square paddles (rock left / right)
  const plate = new THREE.Mesh(new RoundedBoxGeometry(6.4, 10.0, 0.35, 4, 0.5), mat("#f7f7f5", { transparent: false }));
  plate.position.set(PX, 0, 0.18);
  scene.add(plate);
  const paddles = SY.map((y) => {
    const g = new THREE.Group();
    const p = new THREE.Mesh(new RoundedBoxGeometry(4.3, 3.75, 0.45, 3, 0.12), mat("#ffffff", { transparent: false, roughness: 0.4, clearcoat: 0.3, clearcoatRoughness: 0.4 }));
    const mark = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.02), mat("#9a9a9a", { transparent: false }));
    mark.position.set(1.4, 0, 0.235);
    g.add(p, mark);
    g.position.set(PX, y, 0.55);
    scene.add(g);
    return g;
  });
  shadowAll(plate); paddles.forEach(shadowAll);

  // Lever caps: clip onto the paddle, a small tab comes out through a horizontal slot
  const levers = SY.map((y) => {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new RoundedBoxGeometry(1.6, 1.1, 0.5, 3, 0.15), mat("#ffffff"));
    base.position.z = 1.05;
    const tab = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.72, 2.3, 3, 0.2), mat("#ffffff"));
    tab.position.z = 2.25;
    g.add(base, tab);
    g.position.set(LX + TAB_X, y, 0);
    shadowAll(g);
    scene.add(g);
    return g;
  });
  // state: +1 = tab at right end (paddle pressed right), -1 = left end
  const setState = (i, v) => {
    levers[i].position.x = LX + v * TAB_X;
    paddles[i].rotation.y = v * 0.06;
  };
  setState(0, 1); setState(1, 1);

  // Board + raised switch panel, both with two slots
  const rr = (s, x, y, w, h, r) => {
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };
  const slots = (shape) => SY.forEach((y) => shape.holes.push(rr(new THREE.Path(), LX - TAB_X - 0.65, y - 0.5, 2 * TAB_X + 1.3, 1.0, 0.3)));
  const boardShape = rr(new THREE.Shape(), -9.5, -6.6, 19.4, 13.2, 1.2); slots(boardShape);
  const panelShape = rr(new THREE.Shape(), PX - 3.5, -5.3, 7.0, 10.6, 0.7); slots(panelShape);
  const bevel = { bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.14, bevelSegments: 4, curveSegments: 20 };
  const boardColor = "#b3c3c3";
  const board = new THREE.Group();
  const bMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(boardShape, { depth: 0.55, ...bevel }), mat(boardColor, { roughness: 0.82, sheen: 0.4, sheenRoughness: 0.8, sheenColor: new THREE.Color("#ffffff") }));
  const pMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(panelShape, { depth: 0.3, ...bevel }), mat(boardColor, { roughness: 0.82, sheen: 0.4, sheenRoughness: 0.8, sheenColor: new THREE.Color("#ffffff") }));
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
    // switch as usual: the top tab slides left (off) and back right (on)
    const flip = prog(t, 8.4, 9.0) - prog(t, 9.8, 10.4);
    setState(0, 1 - 2 * flip);

    const pb = prog(t, 3.0, 4.4);
    board.position.z = BOARD_Z + (1 - pb) * 6;
    setOpacity(board, Math.min(pb, out));

    deco.forEach((d, i) => {
      const a = 5.2 + i * 0.45;
      const p = prog(t, a, a + 0.7);
      d.position.z = FACE_Z + (1 - p) * 2;
      setOpacity(d, Math.min(p, out));
    });


    const active = t < 1.0 ? 0 : t < 2.8 ? 1 : t < 5.0 ? 2 : t < 8.2 ? 3 : t < 11 ? 4 : -1;
    steps.forEach((s, i) => s.classList.toggle("is-on", i === active));
  }

  // ---------- Post: ambient occlusion + soft grade/vignette shader ----------
  const rt = new THREE.WebGLRenderTarget(1, 1, { samples: 4, type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, 1, 1);
  ao.output = GTAOPass.OUTPUT.Default;
  ao.blendIntensity = 0.85;
  ao.updateGtaoMaterial({ radius: 1.6, distanceExponent: 1.4, thickness: 1.2, scale: 1.0, samples: 16 });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
  composer.addPass(ao);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uTime: { value: 0 } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        // gentle S-curve contrast and a slightly warm highlight / cool shadow split
        c = mix(c, c * c * (3.0 - 2.0 * c), 0.25);
        float l = dot(c, vec3(0.299, 0.587, 0.114));
        c += mix(vec3(-0.006, 0.0, 0.01), vec3(0.012, 0.006, -0.006), smoothstep(0.3, 0.9, l));
        // soft vignette
        vec2 d = vUv - 0.5; c *= 1.0 - 0.1 * smoothstep(0.3, 1.0, dot(d, d) * 2.2);
        // fine grain so gradients look like a photo, not banded
        c += (hash(vUv * 1000.0 + uTime) - 0.5) * 0.012;
        gl_FragColor = vec4(c, 1.0);
      }`
  });
  composer.addPass(grade);

  // ---------- Size, visibility, loop ----------
  function resize() {
    const w = holder.clientWidth, h = Math.round(w * 2 / 3);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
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
    grade.uniforms.uTime.value = now * 0.001 % 10;
    composer.render();
    if (running) raf = requestAnimationFrame(tick);
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !running) { running = true; start = performance.now(); raf = requestAnimationFrame(tick); }
    else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
  }, { threshold: 0.15 }).observe(holder);

  frameAt(0);
  composer.render();
  window.__howto = (t) => { running = false; cancelAnimationFrame(raf); frameAt(t); composer.render(); };
}

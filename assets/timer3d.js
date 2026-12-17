/* SMKID — Lift-to-Start Brushing Timer: "How it works" in 3D (three.js).
   Shape comes from the designer's Rhino model (assets/models/brushing-timer.glb),
   colored like the product renders.
   Sensor based: an infrared sensor inside the slot notices the brush leave / return.
   16s loop: brush in -> lift (sensor) -> 3:00 -> cat -> guide -> 0:00 -> put back.
   200mm telephoto view. Renders only while on screen. */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const fig = document.querySelector(".d-timer3d");
if (fig) init(fig);

function init(fig) {
  const holder = fig.querySelector(".d-howto3d__stage");
  const steps = [...fig.querySelectorAll(".hw-step")];

  const renderer = new THREE.WebGLRenderer({ antialias: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.8;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  holder.appendChild(renderer.domElement);

  const BG = "#dcdcdb";
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 110, 190);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // 200mm telephoto (full-frame equivalent)
  const FOV = 2 * Math.atan(12 / 200) * 180 / Math.PI;
  const camera = new THREE.PerspectiveCamera(FOV, 3 / 2, 1, 600);
  const target = new THREE.Vector3(0, 4.4, 0);
  camera.position.copy(new THREE.Vector3(0.42, 0.3, 1).normalize().multiplyScalar(100)).add(target);
  camera.lookAt(target);

  scene.add(new THREE.HemisphereLight("#ffffff", "#cfd3d2", 0.7));
  const key = new THREE.DirectionalLight("#fff6ec", 2.6);
  key.position.set(-10, 16, 12);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 10;
  key.shadow.bias = -0.0005;
  Object.assign(key.shadow.camera, { left: -24, right: 24, top: 24, bottom: -16, near: 1, far: 80 });
  scene.add(key);
  const fill = new THREE.DirectionalLight("#e8f1ff", 0.6);
  fill.position.set(12, 4, 8);
  scene.add(fill);

  const mat = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, metalness: 0, envMapIntensity: 0.3, ...o });
  const shadowAll = (obj) => obj.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

  // Floor (fades into the background through fog)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), mat(BG, { roughness: 0.95, envMapIntensity: 0.1 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // ---------- Product: the designer's own Rhino model (converted to GLB) ----------
  // Model units are arbitrary, so it is only scaled to fit the scene (no sizes shown).
  const S = 0.308;
  const TOP = 19.84 * S;           // top of the silicone rim
  const HOLE_FLOOR = 3.9 * S;      // bottom of the brush slot
  const product = new THREE.Group();
  product.scale.setScalar(S);
  scene.add(product);

  // Screen content drawn on a canvas, used as the display's glow map
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 320;
  const cx = cv.getContext("2d");
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  tex.flipY = false;

  const mats = {
    body: mat("#dcecea", { roughness: 0.6, sheen: 0.3, sheenColor: new THREE.Color("#ffffff") }),
    base: mat("#a9d4d6", { roughness: 0.6 }),
    rim: mat("#a7d3d6", { roughness: 0.5 }),
    pad: mat("#6f8a86", { roughness: 0.9 }),
    led: new THREE.MeshStandardMaterial({ color: "#f4f4f4", emissive: "#ffffff", emissiveIntensity: 0, roughness: 0.4 }),
    display: mat("#0b0b0c", { roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.9, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: 2.0 }),
  };
  const barMat = mats.led;

  // Planar UVs for the tilted display face (front face: x -8..8, tilted about 11 degrees)
  function displayUV(geo) {
    const p = geo.attributes.position, uv = new Float32Array(p.count * 2);
    const n = new THREE.Vector3(0, 0.19, 0.98).normalize();
    const up = new THREE.Vector3(0, n.z, -n.y);
    const c = new THREE.Vector3(0, 11.05, 9.65), v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).sub(c);
      uv[i * 2] = v.x / 16.0 + 0.5;
      uv[i * 2 + 1] = 0.5 - v.dot(up) / 9.9;
    }
    geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  }

  new GLTFLoader().load(new URL("./models/brushing-timer.glb", import.meta.url).href, (gltf) => {
    gltf.scene.traverse((m) => {
      if (!m.isMesh) return;
      const k = m.name in mats ? m.name : (m.parent && m.parent.name in mats ? m.parent.name : "body");
      if (k === "display") displayUV(m.geometry);
      m.material = mats[k];
      m.castShadow = k !== "display" && k !== "led";
      m.receiveShadow = true;
    });
    product.add(gltf.scene);
    if (!running) { frameAt(lastT); composer.render(); }
  });

  // Sensor pulse (point color ring on the rim when the sensor notices the brush)
  const pulse = new THREE.Mesh(new THREE.RingGeometry(1.69, 1.95, 64), new THREE.MeshBasicMaterial({ color: "#81AFB6", transparent: true, opacity: 0, toneMapped: false }));
  pulse.rotation.x = -Math.PI / 2; pulse.position.y = TOP + 0.03;
  scene.add(pulse);

  // ---------- Toothbrush ----------
  const brush = new THREE.Group();
  brush.scale.set(1.6, 1.15, 1.6);
  const white = mat("#f6f6f4", { roughness: 0.35, clearcoat: 0.4 });
  const blue = mat("#8cc0dc", { roughness: 0.45 });
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 9, 32), white); handle.position.y = 4.5;
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.47, 2.2, 32), blue); grip.position.y = 6.4; grip.scale.z = 0.8;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.34, 3.2, 24), white); neck.position.y = 10.6;
  const head = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.6, 6, 16), white); head.position.y = 13.0; head.scale.z = 0.7;
  const bristle = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.6, 0.6), blue); bristle.position.set(0, 13.0, 0.42);
  brush.add(handle, grip, neck, head, bristle);
  shadowAll(brush);
  const BRUSH_IN = new THREE.Vector3(0, HOLE_FLOOR, 0);
  brush.position.copy(BRUSH_IN);
  scene.add(brush);

  // ---------- Screen drawing ----------
  const PX = 16; // pixel art cell
  const catA = [
    "..X.....X...",
    "..XX...XX...",
    "..XXXXXXX...",
    ".XX.XXX.XX..",
    ".XXXXXXXXX..",
    "..XXXXXXX...",
    "..XXXXXXXXX.",
    "..XXXXXXX.XX",
    "..X.X.X.X...",
  ];
  const drawPix = (rows, ox, oy, s, color) => {
    cx.fillStyle = color;
    rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "X") cx.fillRect(ox + x * s, oy + y * s, s - 1, s - 1); }));
  };
  const fmt = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
  function drawScreen(mode, sec, t) {
    cx.clearRect(0, 0, 512, 320);
    if (mode === "off") { tex.needsUpdate = true; return; }
    cx.fillStyle = "#ffffff"; cx.textAlign = "center"; cx.textBaseline = "middle";
    if (mode === "start") {
      cx.font = "300 150px Pretendard, Helvetica, Arial, sans-serif"; cx.fillText(fmt(sec), 256, 140);
      cx.font = "600 22px Pretendard, Helvetica, Arial, sans-serif"; cx.fillText("KEEP YOUR TEETH CLEAN", 256, 250);
    } else if (mode === "cat") {
      cx.font = "400 54px Pretendard, Helvetica, Arial, sans-serif"; cx.fillText(fmt(sec), 256, 58);
      const hop = Math.abs(Math.sin(t * 5)) * 14;
      drawPix(catA, 150, 120 - hop, 12, "#ffffff");
      const bx = 330 + Math.sin(t * 3) * 18;
      cx.strokeStyle = "#ffffff"; cx.lineWidth = 5; cx.beginPath(); cx.arc(bx, 210, 22, 0, Math.PI * 2); cx.stroke();
      cx.beginPath(); cx.moveTo(bx - 14, 196); cx.lineTo(bx + 14, 224); cx.moveTo(bx + 14, 196); cx.lineTo(bx - 14, 224); cx.stroke();
      cx.font = "600 18px Pretendard, Helvetica, Arial, sans-serif"; cx.fillText("BRUSH TEETH TO PLAY WITH CAT", 256, 290);
    } else if (mode === "guide") {
      cx.font = "400 54px Pretendard, Helvetica, Arial, sans-serif"; cx.fillText(fmt(sec), 256, 58);
      for (let i = 0; i < 7; i++) { cx.fillStyle = "#ffffff"; cx.fillRect(122 + i * 40, 150, 32, 40); cx.fillRect(122 + i * 40, 196, 32, 26); }
      const dy = Math.sin(t * 6) * 22;
      cx.fillStyle = "#81AFB6"; cx.fillRect(200, 140 + dy, 110, 18); cx.fillRect(250, 110 + dy, 10, 30);
      cx.fillStyle = "#ffffff"; cx.font = "600 18px Pretendard, Helvetica, Arial, sans-serif"; cx.fillText("BRUSH UP AND DOWN", 256, 275);
    } else if (mode === "end") {
      if (Math.floor(t * 2.5) % 2 === 0) { cx.font = "300 150px Pretendard, Helvetica, Arial, sans-serif"; cx.fillText("0:00", 256, 140); }
      cx.font = "600 22px Pretendard, Helvetica, Arial, sans-serif"; cx.fillText("GREAT JOB!", 256, 250);
    }
    tex.needsUpdate = true;
  }

  // ---------- Timeline (16s) ----------
  const LOOP = 16;
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const prog = (t, a, b) => ease((t - a) / (b - a));
  const T = { lift: [1.5, 3.0], start: 3.0, cat: 4.6, guide: 8.0, end: 11.5, back: [13.0, 14.6] };

  let lastT = 0;
  function frameAt(t) {
    lastT = t;
    // brush: up and out of frame, then back in
    const up = prog(t, T.lift[0], T.lift[1]) - prog(t, T.back[0], T.back[1]);
    brush.position.y = BRUSH_IN.y + up * 14;
    brush.position.x = up * 1.5;
    brush.rotation.z = -up * 0.12;

    // sensor pulse right after the brush leaves and right after it returns
    const pulseAt = (a) => { const k = (t - a) / 0.9; return k > 0 && k < 1 ? k : -1; };
    const k = Math.max(pulseAt(1.9), pulseAt(14.4));
    if (k >= 0) { pulse.material.opacity = 0.9 * (1 - k); pulse.scale.setScalar(1 + k * 0.5); } else pulse.material.opacity = 0;

    // countdown: 3:00 at start, 0:01 just before the end screen
    const sec = t < T.start ? 180 : t >= T.end ? 0 : 180 - Math.floor(179 * (t - T.start) / (T.end - T.start));
    const mode = t < T.start || t >= T.back[0] + 0.6 ? "off" : t < T.cat ? "start" : t < T.guide ? "cat" : t < T.end ? "guide" : "end";
    drawScreen(mode, sec, t);
    barMat.emissiveIntensity = mode === "off" ? 0 : mode === "end" ? (Math.floor(t * 2.5) % 2 ? 0.4 : 2.2) : 1.4;

    const bounds = [1.5, 3.0, 4.6, 8.0, 11.5, 13.0, 16];
    const active = bounds.findIndex((b) => t < b);
    steps.forEach((s, i) => s.classList.toggle("is-on", i === active));
  }

  // ---------- Post: ambient occlusion + soft grade/vignette ----------
  const rt = new THREE.WebGLRenderTarget(1, 1, { samples: 4, type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, 1, 1);
  ao.blendIntensity = 0.8;
  ao.updateGtaoMaterial({ radius: 1.2, distanceExponent: 1.4, thickness: 1.0, scale: 1.0, samples: 16 });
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
        c = mix(c, c * c * (3.0 - 2.0 * c), 0.25);
        float l = dot(c, vec3(0.299, 0.587, 0.114));
        c += mix(vec3(-0.006, 0.0, 0.01), vec3(0.012, 0.006, -0.006), smoothstep(0.3, 0.9, l));
        vec2 d = vUv - 0.5; c *= 1.0 - 0.1 * smoothstep(0.3, 1.0, dot(d, d) * 2.2);
        c += (hash(vUv * 1000.0 + uTime) - 0.5) * 0.012;
        gl_FragColor = vec4(c, 1.0);
      }`
  });
  composer.addPass(grade);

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
  window.__timer = (t) => { running = false; cancelAnimationFrame(raf); frameAt(t); composer.render(); };
}

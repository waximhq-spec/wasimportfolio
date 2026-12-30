/* eslint-disable */
// Three perfume bottles (turn towards the cursor; the one under the cursor lifts its cap).
//   const v = createTrio(element, '/3d/perfume-trio.glb', { labels: true, onReady }); v.dispose() removes it
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const BACKDROP = 'radial-gradient(120% 95% at 50% 58%, #d6cdc8 0%, #cfc5bf 45%, #b7aca6 100%)';
const MAX_TURN = THREE.MathUtils.degToRad(28);
const LIFT = 0.024;
const NAMES = ['iconic', 'reve', 'calla'];
const clamp = THREE.MathUtils.clamp;

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
  const g = c.getContext('2d');
  for (const [x, w] of [[0.2, 0.15], [0.5, 0.17], [0.8, 0.15]]) {
    const r = g.createRadialGradient(x * 1024, 128, 0, x * 1024, 128, w * 1024);
    r.addColorStop(0, 'rgba(60,40,28,0.55)'); r.addColorStop(0.5, 'rgba(60,40,28,0.22)'); r.addColorStop(1, 'rgba(60,40,28,0)');
    g.save(); g.translate(x * 1024, 128); g.scale(1, 0.35); g.translate(-x * 1024, -128); g.fillStyle = r; g.fillRect(0, 0, 1024, 256); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function createTrio(el, url, { labels = true, background = true, onReady } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  el.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y';
  if (background) el.style.background = BACKDROP;

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight(0xfff1de, 1.1); key.position.set(-0.25, 0.4, 0.5); scene.add(key);
  const cam = new THREE.PerspectiveCamera(18, 1, 0.05, 5);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.075), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, -0.0003, 0.003); scene.add(floor);

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const aim = { x: 0, hover: -1 };
  const st = NAMES.map(() => ({ yaw: 0, vy: 0, lift: 0, vl: 0 }));
  let parts = null, visible = true, raf = 0, last = 0, lastInput = -1e9, drag = null, ray = new THREE.Raycaster(), ndc = new THREE.Vector2();

  new GLTFLoader().load(url, ({ scene: g }) => {
    parts = NAMES.map((n) => ({ root: g.getObjectByName('bottle_' + n), cap: g.getObjectByName(n + '_cap'), neck: g.getObjectByName(n + '_neck') }));
    NAMES.forEach((n) => { const l = g.getObjectByName('label_' + n); if (l) l.visible = labels; });
    g.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      if (/_(cap|neck)$/.test(o.name)) o.material.color.setHex(0xa4aab2); // silver, not white
    });
    scene.add(g);
    onReady?.();
  }, undefined, (e) => { console.error('Bottles could not load', e); el.dispatchEvent(new CustomEvent('bottle-failed')); });

  const spring = (s, vk, k, target, kk, c, dt) => { s[vk] += (kk * (target - s[k]) - c * s[vk]) * dt; s[k] += s[vk] * dt; };
  function step(dt, t) {
    const idle = t - lastInput > 2.5 && aim.hover < 0 && !calm;
    const tx = idle ? 0.3 * Math.sin(t * 0.6) : aim.x;
    st.forEach((s, i) => {
      spring(s, 'vy', 'yaw', tx * MAX_TURN * (1 - i * 0.12 + 0.12), 26, 9, dt);
      spring(s, 'vl', 'lift', aim.hover === i ? 1 : 0, 34, 11, dt);
    });
  }
  function pose() {
    if (!parts) return;
    parts.forEach((p, i) => {
      p.root.rotation.y = st[i].yaw;
      p.cap.position.y = (p.cap.userData.y0 ??= p.cap.position.y) + LIFT * st[i].lift / p.root.parent.scale.y;
    });
  }
  function frame(ms) {
    raf = visible ? requestAnimationFrame(frame) : 0;
    const t = ms / 1000; let dt = Math.min(t - last, 0.05); last = t;
    for (; dt > 0; dt -= 1 / 120) step(Math.min(dt, 1 / 120), t);
    pose(); renderer.render(scene, cam);
  }

  const pick = (e, r) => {
    if (!parts) return -1;
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    ray.setFromCamera(ndc, cam);
    const hit = ray.intersectObjects(parts.map((p) => p.root), true)[0];
    if (!hit) return -1;
    let o = hit.object; while (o && !o.name.startsWith('bottle_')) o = o.parent;
    return o ? NAMES.indexOf(o.name.slice(7)) : -1;
  };
  const move = (e) => {
    const r = el.getBoundingClientRect();
    if (e.pointerType === 'touch') { if (drag !== null) { aim.x = clamp(aim.x + (e.clientX - drag) / r.width * 2.4, -1, 1); drag = e.clientX; lastInput = last; } return; }
    aim.x = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1);
    aim.hover = pick(e, r); lastInput = last;
  };
  const leave = () => { drag = null; aim.x = 0; aim.hover = -1; lastInput = last; };
  const down = (e) => { if (e.pointerType === 'touch') drag = e.clientX; };
  el.addEventListener('pointermove', move); el.addEventListener('pointerdown', down);
  for (const n of ['pointerleave', 'pointercancel']) el.addEventListener(n, leave);

  const size = new ResizeObserver(() => {
    const w = el.clientWidth || 1, h = el.clientHeight || 1;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const dist = Math.max(0.165 / 2 / tan, 0.215 / 2 / tan / cam.aspect);
    cam.position.set(0, 0.020, dist); cam.rotation.set(0, 0, 0); cam.updateProjectionMatrix();
    const mid = 0.060, low = 0.020;
    cam.projectionMatrix.elements[9] = (mid - low) * cam.projectionMatrix.elements[5] / dist;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  });
  size.observe(el);
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now() / 1000; raf = requestAnimationFrame(frame); } });
  seen.observe(el);

  return {
    dispose() {
      cancelAnimationFrame(raf); visible = false; size.disconnect(); seen.disconnect();
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', down);
      for (const n of ['pointerleave', 'pointercancel']) el.removeEventListener(n, leave);
      scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { for (const v of Object.values(o.material)) v?.isTexture && v.dispose(); o.material.dispose(); } });
      scene.environment.dispose(); pm.dispose(); renderer.dispose(); renderer.domElement.remove();
    },
  };
}

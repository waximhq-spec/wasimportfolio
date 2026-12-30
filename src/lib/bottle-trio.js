/* eslint-disable */
// Three perfume bottles (turn towards the cursor; the one under the cursor lifts its cap).
//   const v = createTrio(element, '/3d/perfume-trio.glb', { labels: true, onReady }); v.dispose() removes it
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const BACKDROP = 'radial-gradient(60% 85% at 50% 18%, #7a5233 0%, #3a281b 42%, #16110d 100%)';
const MAX_TURN = THREE.MathUtils.degToRad(28);
const LIFT = 0.024;
const NAMES = ['iconic', 'reve', 'calla'];
const REST = [0.2, -0.1, -0.22]; // slightly turned at rest so the depth shows
const clamp = THREE.MathUtils.clamp;


const smooth = 'float s(float a,float b,float x){ x = clamp((x-a)/(b-a),0.,1.); return x*x*(3.-2.*x); }';
// What the metal reflects: a dark room with a few soft light strips and a warm light behind
function studio(renderer) {
  const sc = new THREE.Scene();
  sc.add(new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 d; ${smooth}
      float card(float az,float c,float w,float f){ float x = abs(mod(az-c+540.,360.)-180.); return 1.-s(w,w+f,x); }
      void main(){ vec3 n = normalize(d); float az = degrees(atan(n.x, n.z)), up = n.y;
        float side = 1.-s(.5,.95,abs(up));
        float l = .035;
        l += side*( 3.2*card(az,-55.,8.,20.) + 1.0*card(az,20.,6.,24.) + 2.6*card(az,62.,9.,22.) + 2.6*card(az,180.,16.,30.) );
        l += 1.6*s(.78,.97,up);
        gl_FragColor = vec4(vec3(1.05,.92,.80)*l, 1.); }` })));
  const p = new THREE.PMREMGenerator(renderer);
  const t = p.fromScene(sc, .01, .1, 50).texture;
  p.dispose();
  return t;
}

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
  const g = c.getContext('2d');
  for (const [x, w] of [[0.2, 0.15], [0.5, 0.17], [0.8, 0.15]]) {
    const r = g.createRadialGradient(x * 1024, 128, 0, x * 1024, 128, w * 1024);
    r.addColorStop(0, 'rgba(0,0,0,0.7)'); r.addColorStop(0.5, 'rgba(0,0,0,0.3)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.translate(x * 1024, 128); g.scale(1, 0.35); g.translate(-x * 1024, -128); g.fillStyle = r; g.fillRect(0, 0, 1024, 256); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Dark glossy floor: a veil that hides the mirrored bottles under it, thinner near the bottles so they show as a soft reflection
function floorVeil() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  const v = g.createLinearGradient(0, 0, 0, 256);           // top = far edge, bottom = camera side
  v.addColorStop(0, 'rgba(22,17,13,0)'); v.addColorStop(0.18, 'rgba(22,17,13,0.55)'); v.addColorStop(0.3, 'rgba(22,17,13,0.80)'); v.addColorStop(1, 'rgba(22,17,13,1)');
  g.fillStyle = v; g.fillRect(0, 0, 256, 256);
  g.globalCompositeOperation = 'destination-in';
  const h = g.createLinearGradient(0, 0, 256, 0);
  h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(0.2, 'rgba(0,0,0,1)'); h.addColorStop(0.8, 'rgba(0,0,0,1)'); h.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = h; g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

export function createTrio(el, url, { labels = true, background = true, onReady } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.25;
  el.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y';
  if (background) el.style.background = BACKDROP;

  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  scene.environmentIntensity = 1;
  const key = new THREE.DirectionalLight(0xf4f6ff, 1.7); key.position.set(-0.3, 0.35, 0.5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffb878, 1.5); rim.position.set(0.1, 0.3, -0.5); scene.add(rim); // warm light from behind
  const cam = new THREE.PerspectiveCamera(18, 1, 0.05, 5);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.075), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.0004, 0.003); floor.renderOrder = 3; scene.add(floor);
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.56), new THREE.MeshBasicMaterial({ map: floorVeil(), transparent: true, depthWrite: false }));
  veil.rotation.x = -Math.PI / 2; veil.position.set(0, 0, 0.17); veil.renderOrder = 2; scene.add(veil);
  const mirror = new THREE.Group(); mirror.scale.y = -1; scene.add(mirror);

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const aim = { x: 0, hover: -1 };
  const st = NAMES.map(() => ({ yaw: 0, vy: 0, lift: 0, vl: 0 }));
  let parts = null, visible = true, raf = 0, last = 0, lastInput = -1e9, drag = null, ray = new THREE.Raycaster(), ndc = new THREE.Vector2();

  new GLTFLoader().load(url, ({ scene: g }) => {
    parts = NAMES.map((n) => ({ root: g.getObjectByName('bottle_' + n), cap: g.getObjectByName(n + '_cap'), neck: g.getObjectByName(n + '_neck') }));
    // Pale frosted cream for Reve, not solid beige
    const rb = g.getObjectByName('reve_body'), rl = g.getObjectByName('reve_liquid');
    if (rb) { const m = rb.material; m.transmission = 0; m.transparent = true; m.opacity = 0.9; m.color.setHex(0xf1ecdf); m.roughness = 0.35; m.emissive?.setHex(0x14120d); }
    if (rl) { rl.material.color.setHex(0xf3eedf); rl.material.emissive?.setHex(0x26231a); }
    NAMES.forEach((n) => { const l = g.getObjectByName('label_' + n); if (l) l.visible = labels; });
    g.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      if (/_(cap|neck)$/.test(o.name)) { o.material.color.setHex(0xc4c9d1); o.material.metalness = 1; o.material.roughness = 0.34; }
      else if (/_body$/.test(o.name) && !/reve/.test(o.name)) { o.material.color.setHex(0xf6f7f9); o.material.emissive?.setHex(0x16171a); }
    });
    scene.add(g);
    // Mirrored copy under the floor veil = soft floor reflection
    const copy = g.clone(true); mirror.add(copy);
    parts.forEach((p, i) => { p.mroot = copy.getObjectByName('bottle_' + NAMES[i]); p.mcap = copy.getObjectByName(NAMES[i] + '_cap'); });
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
      const yaw = REST[i] + st[i].yaw;
      const cy = (p.cap.userData.y0 ??= p.cap.position.y) + LIFT * st[i].lift / p.root.parent.scale.y;
      p.root.rotation.y = yaw; p.cap.position.y = cy;
      if (p.mroot) { p.mroot.rotation.y = yaw; p.mcap.position.y = cy; }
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
    const dist = Math.max(0.19 / 2 / tan, 0.215 / 2 / tan / cam.aspect);
    cam.position.set(0, 0.020, dist); cam.rotation.set(0, 0, 0); cam.updateProjectionMatrix();
    const mid = 0.050, low = 0.020;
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
      scene.environment.dispose(); renderer.dispose(); renderer.domElement.remove();
    },
  };
}

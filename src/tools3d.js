import * as THREE from 'three';
import { mesh, clamp, lerp, smoothstep } from './items/utils.js';
import { mapWood } from './items/textures.js';

const C = (hex) => new THREE.Color(hex);
const easeInOut = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
function sampleKeys(t, times, values) { for (let i = 0; i < times.length - 1; i++) { if (t <= times[i + 1]) { const k = (t - times[i]) / (times[i + 1] - times[i]); return lerp(values[i], values[i + 1], easeInOut(clamp(k))); } } return values[values.length - 1]; }

function noShadow(g) { g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; o.frustumCulled = false; } }); return g; }

function makeMallet() {
  const g = new THREE.Group();
  const wood = new THREE.MeshPhysicalMaterial({ map: mapWood(), roughness: 0.46, clearcoat: 0.25, clearcoatRoughness: 0.35 });
  const darkWood = new THREE.MeshStandardMaterial({ color: C('#684427'), roughness: 0.58 });
  const rope = new THREE.MeshStandardMaterial({ color: C('#ead5a8'), roughness: 0.85 });
  const handle = mesh(new THREE.CylinderGeometry(0.062, 0.083, 1.74, 20, 1), wood, { castShadow: false, receiveShadow: false }); handle.position.y = 0.87; g.add(handle);
  for (let i = 0; i < 4; i++) { const wrap = mesh(new THREE.TorusGeometry(0.078 + (i < 2 ? 0.0 : -0.01), 0.014, 6, 24), darkWood, { castShadow: false, receiveShadow: false }); wrap.rotation.x = Math.PI / 2; wrap.position.y = 0.12 + i * 0.08; g.add(wrap); }
  const headGeo = new THREE.CylinderGeometry(0.29, 0.29, 0.95, 44, 1); headGeo.rotateZ(Math.PI / 2); const head = mesh(headGeo, wood, { castShadow: false, receiveShadow: false }); head.position.y = 1.76; g.add(head);
  for (const x of [-0.4, 0.4]) { const band = mesh(new THREE.TorusGeometry(0.292, 0.018, 8, 40), darkWood, { castShadow: false, receiveShadow: false }); band.rotation.y = Math.PI / 2; band.position.set(x, 1.76, 0); g.add(band); }
  for (let i = 0; i < 3; i++) { const wrap = mesh(new THREE.TorusGeometry(0.3, 0.018, 8, 40), rope, { castShadow: false, receiveShadow: false }); wrap.rotation.y = Math.PI / 2; wrap.position.set(-0.035 + i * 0.035, 1.76, 0); g.add(wrap); }
  return noShadow(g);
}

function makeSledge() {
  const g = new THREE.Group();
  const wood = new THREE.MeshPhysicalMaterial({ map: mapWood(), roughness: 0.5, clearcoat: 0.16, clearcoatRoughness: 0.4 });
  const iron = new THREE.MeshPhysicalMaterial({ color: C('#55535a'), roughness: 0.29, metalness: 0.82, clearcoat: 0.3, clearcoatRoughness: 0.28 });
  const edge = new THREE.MeshStandardMaterial({ color: C('#8f8b8d'), roughness: 0.25, metalness: 0.86 });
  const rubber = new THREE.MeshStandardMaterial({ color: C('#2d2723'), roughness: 0.72 });
  const handle = mesh(new THREE.CylinderGeometry(0.064, 0.082, 2.01, 20, 1), wood, { castShadow: false, receiveShadow: false }); handle.position.y = 1.005; g.add(handle);
  const grip = mesh(new THREE.CylinderGeometry(0.085, 0.098, 0.54, 20, 1), rubber, { castShadow: false, receiveShadow: false }); grip.position.y = 0.34; g.add(grip);
  for (let i = 0; i < 7; i++) { const ring = mesh(new THREE.TorusGeometry(0.095, 0.012, 6, 24), rubber, { castShadow: false, receiveShadow: false }); ring.rotation.x = Math.PI / 2; ring.position.y = 0.14 + i * 0.065; ring.scale.setScalar(1 - i * 0.006); g.add(ring); }
  const cap = mesh(new THREE.SphereGeometry(0.085, 16, 10), edge, { castShadow: false, receiveShadow: false }); cap.position.y = 0.055; cap.scale.y = 0.55; g.add(cap);
  const headGeo = new THREE.CylinderGeometry(0.37, 0.37, 1.06, 48, 1); headGeo.rotateZ(Math.PI / 2); const head = mesh(headGeo, iron, { castShadow: false, receiveShadow: false }); head.position.y = 1.95; g.add(head);
  for (const x of [-0.475, 0.475]) { const band = mesh(new THREE.TorusGeometry(0.374, 0.037, 10, 48), edge, { castShadow: false, receiveShadow: false }); band.rotation.y = Math.PI / 2; band.position.set(x, 1.95, 0); g.add(band); }
  for (const x of [-0.17, 0.17]) { const band = mesh(new THREE.TorusGeometry(0.376, 0.025, 8, 48), rubber, { castShadow: false, receiveShadow: false }); band.rotation.y = Math.PI / 2; band.position.set(x, 1.95, 0); g.add(band); }
  const socket = mesh(new THREE.CylinderGeometry(0.135, 0.15, 0.18, 20, 1), iron, { castShadow: false, receiveShadow: false }); socket.position.y = 1.72; g.add(socket);
  return noShadow(g);
}

function makeRoller() {
  const g = new THREE.Group();
  const wood = new THREE.MeshPhysicalMaterial({ map: mapWood(), roughness: 0.43, clearcoat: 0.27, clearcoatRoughness: 0.32 });
  const light = new THREE.MeshPhysicalMaterial({ color: C('#f2d5a6'), roughness: 0.45, clearcoat: 0.2, clearcoatRoughness: 0.4, map: mapWood() });
  const flour = new THREE.MeshStandardMaterial({ color: C('#fff7e8'), roughness: 0.9, transparent: true, opacity: 0.75 });
  const bodyGeo = new THREE.CylinderGeometry(0.25, 0.25, 1.2, 40, 1); bodyGeo.rotateZ(Math.PI / 2); const body = mesh(bodyGeo, wood, { castShadow: false, receiveShadow: false }); g.add(body);
  for (const x of [-0.765, 0.765]) { const rodGeo = new THREE.CylinderGeometry(0.083, 0.105, 0.34, 20, 1); rodGeo.rotateZ(Math.PI / 2); const rod = mesh(rodGeo, wood, { castShadow: false, receiveShadow: false }); rod.position.x = x; g.add(rod); const knob = mesh(new THREE.SphereGeometry(0.125, 20, 14), wood, { castShadow: false, receiveShadow: false }); knob.position.x = Math.sign(x) * 0.955; knob.scale.set(0.8, 0.96, 0.96); g.add(knob); }
  for (const x of [-0.59, 0.59]) { const collar = mesh(new THREE.TorusGeometry(0.255, 0.03, 8, 36), light, { castShadow: false, receiveShadow: false }); collar.rotation.y = Math.PI / 2; collar.position.x = x; g.add(collar); }
  for (let i = 0; i < 13; i++) { const a = (i * 2.1) % 6.28; const r = 0.252; const s = mesh(new THREE.SphereGeometry(0.03, 8, 6), flour, { castShadow: false, receiveShadow: false }); s.position.set(-0.48 + (i % 5) * 0.23, Math.cos(a) * r, Math.sin(a) * r); s.scale.set(2.3, 0.28, 0.7); s.rotation.x = a; g.add(s); }
  return noShadow(g);
}

export class ToolRig {
  constructor(stage) {
    this.stage = stage; this.camera = stage.camera; this.root = new THREE.Group(); this.root.name = 'tool-rig'; this.camera.add(this.root);
    this.groups = { mallet: makeMallet(), sledge: makeSledge(), roller: makeRoller() };
    for (const k of Object.keys(this.groups)) { this.groups[k].visible = false; this.root.add(this.groups[k]); }
    this.restRot = { mallet: -0.18, sledge: -0.23, roller: -0.98 };
    this.tool = 'hand'; this.time = 0; this.rolling = false; this.hit = null; this._appear = 0; this._lastAspect = 0;
    this.baseX = 0.8; this.baseY = -0.65; this.halfW = 1.3; this.baseScale = 0.55;
  }

  _layout() {
    const cam = this.camera; const z = 6.2; const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * z; const halfW = halfH * cam.aspect;
    this.halfH = halfH; this.halfW = halfW; this.baseX = Math.min(halfW * 0.6, 1.55); this.baseY = -halfH * 0.36; this.baseScale = clamp(halfH * 0.31, 0.46, 0.64); this._lastAspect = cam.aspect;
  }

  setTool(name) {
    this.cancelHit(); this.rolling = false; this.tool = name;
    for (const k of Object.keys(this.groups)) this.groups[k].visible = k === name;
    this._appear = 0;
  }

  setRolling(v) { this.rolling = !!v; if (this.tool !== 'roller') this.rolling = false; }

  playHit(tool, onImpact) {
    if (this.hit) return false; if (!this.groups[tool]) return false;
    if (tool === 'mallet') this.hit = { tool, time: 0, dur: 0.58, impactAt: 0.43, done: false, cb: onImpact };
    else this.hit = { tool, time: 0, dur: 0.72, impactAt: 0.52, done: false, cb: onImpact };
    return true;
  }

  cancelHit() { this.hit = null; }
  get busy() { return !!this.hit; }

  update(dt) {
    this.time += dt;
    if (Math.abs(this.camera.aspect - this._lastAspect) > 0.0005) this._layout();
    const active = this.groups[this.tool];
    if (!active) { this.root.visible = false; return; }
    this.root.visible = true;
    this._appear = Math.min(1, this._appear + dt * 5);
    const pop = 1 + (1 - Math.pow(this._appear, 0.6)) * 0.0001;
    let px = this.baseX, py = this.baseY, rot = this.restRot[this.tool], rx = 0, ry = 0;
    for (const k of Object.keys(this.groups)) { const g = this.groups[k]; if (k !== this.tool) continue; g.rotation.set(0, 0, this.restRot[k]); g.position.set(0, 0, 0); }

    if (this.tool === 'roller' && this.rolling) {
      const wave = Math.sin(this.time * 7.4); const sweep = 0.5 + 0.5 * wave;
      px = -this.halfW * 0.44 + this.halfW * 0.91 * sweep; py = this.baseY + this.halfH * 0.06 + Math.abs(wave) * this.halfH * 0.035; rot = -1.05 + wave * 0.05;
    } else if (this.hit) {
      const h = this.hit; h.time += dt; const t = clamp(h.time / h.dur);
      if (h.tool === 'mallet') {
        rot = sampleKeys(t, [0, 0.25, 0.38, 0.43, 0.58, 0.7, 1], [this.restRot.mallet, this.restRot.mallet - 0.3, 0.56, 0.62, 0.5, 0.34, this.restRot.mallet]);
        rx = sampleKeys(t, [0, 0.25, 0.38, 0.43, 0.6, 1], [0, 0.04, -0.08, -0.13, -0.1, 0]);
        ry = sampleKeys(t, [0, 0.25, 0.38, 0.43, 0.56, 0.7, 1], [0, 0.08, -0.1, -0.18, -0.15, -0.07, 0]);
      } else {
        rot = sampleKeys(t, [0, 0.32, 0.47, 0.52, 0.64, 0.78, 1], [this.restRot.sledge, this.restRot.sledge - 0.52, 0.76, 0.82, 0.62, 0.34, this.restRot.sledge]);
        rx = sampleKeys(t, [0, 0.32, 0.47, 0.52, 0.66, 1], [0, 0.06, -0.16, -0.25, -0.17, 0]);
        ry = sampleKeys(t, [0, 0.32, 0.47, 0.52, 0.66, 0.8, 1], [0, 0.11, -0.12, -0.2, -0.16, -0.08, 0]);
      }
      if (!h.done && t >= h.impactAt) { h.done = true; try { h.cb && h.cb(); } catch (err) { console.error(err); } }
      if (t >= 1) this.hit = null;
    }
    const scale = this.baseScale * (0.9 + 0.1 * pop);
    this.root.position.set(px + rx, py + ry, -6.2); this.root.scale.setScalar(scale);
    active.rotation.z = rot;
    // A tiny idle breath keeps the 3D tool alive when resting.
    if (!this.hit && !(this.tool === 'roller' && this.rolling)) active.position.y = Math.sin(this.time * 1.3) * 0.012;
  }
}

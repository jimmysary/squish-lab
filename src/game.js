import * as THREE from 'three';
import { Stage } from './stage.js';
import { ImpactFX } from './fx.js';
import { ToolRig } from './tools3d.js';
import { SoundEngine } from './audio.js';
import { ITEMS, ITEM_BY_ID, ITEM_COUNT, ALL_IDS } from './items/index.js';
import { clamp, lerp, disposeTree } from './items/utils.js';

const SAVE_KEY = 'poplab-save-v2';
const TOOL_KEY = 'poplab-tool';
const TARGET_SIZE = 2.25;
const VALID_TOOLS = ['hand', 'mallet', 'roller', 'sledge'];
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t) => { const c1 = 1.35, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

export class Game {
  constructor(canvas, appEl) {
    this.canvas = canvas; this.appEl = appEl; this.events = new EventTarget();
    this.stage = new Stage(canvas);
    this.fx = new ImpactFX(this.stage);
    this.toolRig = new ToolRig(this.stage);
    this.sfx = new SoundEngine();
    this.state = 'intro'; this.started = false; this.tool = 'hand'; this.currentDef = null; this.currentId = null; this.itemObj = null;
    this.holder = new THREE.Group(); this.holder.position.y = this.stage.plateTop; this.stage.scene.add(this.holder);
    this.pressure = 0; this.squash = 0; this.squashVel = 0; this.entryT = 0; this.time = 0; this.idleT = 0; this.stateTime = 0;
    this.slosh = new THREE.Vector2(0, 0); this.sloshVel = new THREE.Vector2(0, 0);
    this.activePointerId = null; this.downX = 0; this.downY = 0; this.lastX = 0; this.lastY = 0; this.dragDist = 0; this.moved = false; this.startedOnItem = false;
    this.squeezing = false; this.rolling = false; this.rollAccum = 0; this.squeezeSoundT = 0; this.rollSoundT = 0;
    this.raycaster = new THREE.Raycaster(); this.pointer = new THREE.Vector2(); this.hitSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1);
    this.total = 0; this.seen = new Set(); this.bag = []; this._loadSave();
    this._bindPointer();
    const savedTool = (() => { try { return localStorage.getItem(TOOL_KEY); } catch { return null; } })();
    if (VALID_TOOLS.includes(savedTool)) this.tool = savedTool;
    this.toolRig.setTool(this.tool);
    this._loadItem('peach', { initial: true });
    // The opening hero is part of the first shuffle bag — consume it so a full cycle never repeats an item.
    this.bag = this.bag.filter((id) => id !== this.currentId); this._save();
    this.stage.setAutoRotate(true);
  }

  on(type, fn) { const wrapped = (e) => fn(e.detail); this.events.addEventListener(type, wrapped); return () => this.events.removeEventListener(type, wrapped); }
  emit(type, detail = {}) { this.events.dispatchEvent(new CustomEvent(type, { detail })); }

  _loadSave() {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        this.total = Math.max(0, Number(raw.total) || 0);
        this.seen = new Set((Array.isArray(raw.seen) ? raw.seen : []).filter((id) => ITEM_BY_ID[id]));
        this.bag = (Array.isArray(raw.bag) ? raw.bag : []).filter((id) => ITEM_BY_ID[id]);
      }
    } catch {}
    if (!this.bag.length) this.bag = shuffle(ALL_IDS);
  }
  _save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify({ total: this.total, seen: [...this.seen], bag: this.bag })); } catch {} }

  _takeNextId() {
    let idx = this.bag.findIndex((id) => id !== this.currentId && ITEM_BY_ID[id]);
    if (idx < 0) { this.bag = shuffle(ALL_IDS); idx = this.bag.findIndex((id) => id !== this.currentId); if (idx < 0) idx = 0; }
    const id = this.bag.splice(idx, 1)[0] || ALL_IDS[0]; this._save(); return id;
  }

  _disposeCurrent() {
    if (!this.itemObj) return;
    const root = this.itemObj.built.root;
    root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) { const mats = Array.isArray(o.material) ? o.material : [o.material]; mats.forEach((m) => { m.dispose(); }); }
    });
    this.holder.remove(this.itemObj.pivot); this.itemObj = null;
  }

  _loadItem(id, opts = {}) {
    const def = ITEM_BY_ID[id]; if (!def) return false;
    this.toolRig.cancelHit(); this.squeezing = false; this.rolling = false; this.toolRig.setRolling(false);
    this._disposeCurrent();
    this.fx.fadeDecal(0.55);
    const built = def.build(); const bounds = new THREE.Box3().setFromObject(built.root); if (bounds.isEmpty()) throw new Error('Empty model: ' + id);
    const size = bounds.getSize(new THREE.Vector3()); const center = bounds.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z, 0.001); const k = TARGET_SIZE / maxDim;
    const norm = new THREE.Group(); norm.add(built.root); norm.scale.setScalar(k);
    built.root.position.set(-center.x, -bounds.min.y, -center.z);
    const pivot = new THREE.Group(); pivot.add(norm); this.holder.add(pivot);
    const scaled = size.clone().multiplyScalar(k);
    this.itemObj = { def, built, pivot, norm, size: scaled, scaleK: k }; this.currentDef = def; this.currentId = id;
    this.hitSphere.center.set(0, this.stage.plateTop + scaled.y * 0.5, 0); this.hitSphere.radius = Math.max(scaled.x, scaled.z, scaled.y * 0.7) * 0.54;
    this.centerWorld = new THREE.Vector3(0, this.stage.plateTop + scaled.y * 0.5, 0);
    this.pressure = 0; this.squash = 0; this.squashVel = 0; this.entryT = 0; this.idleT = 0; this.rollAccum = 0;
    this.slosh.set(0, 0); this.sloshVel.set(0, 0); this.squeezeSoundT = 0;
    this.emit('item', { def }); this.emit('progress', { value: 0 });
    return true;
  }

  async start() {
    if (!this.itemObj) this._loadItem(this._takeNextId());
    if (this.state === 'intro') { this.state = 'playing'; this.started = true; this.idleT = 0; this.emit('started'); }
    await this.sfx.unlock();
    return true;
  }

  setTool(tool) {
    if (!VALID_TOOLS.includes(tool) || tool === this.tool) return;
    this.toolRig.cancelHit(); this.squeezing = false; this.rolling = false; this.toolRig.setRolling(false);
    this.tool = tool; this.toolRig.setTool(tool); this.entryT = 0.6; // skip re-entry; just ensure pivot stays visible
    try { localStorage.setItem(TOOL_KEY, tool); } catch {}
    this.sfx.uiTick('tap'); this.emit('tool', { tool });
  }

  chooseItem(id) {
    if (this.state !== 'playing' || !ITEM_BY_ID[id]) return false;
    if (id === this.currentId) return false;
    const i = this.bag.indexOf(id); if (i >= 0) this.bag.splice(i, 1);
    this._loadItem(id, { manual: true }); this.sfx.uiTick('tap'); this._save(); return true;
  }

  interrupt() {
    this.activePointerId = null; this.squeezing = false; this.rolling = false; this.toolRig.setRolling(false); this.appEl.classList.remove('is-dragging');
  }

  _bindPointer() {
    this.canvas.addEventListener('pointerdown', (e) => this._onPointerDown(e));
    window.addEventListener('pointermove', (e) => this._onPointerMove(e), { passive: true });
    window.addEventListener('pointerup', (e) => this._onPointerUp(e, false));
    window.addEventListener('pointercancel', (e) => this._onPointerUp(e, true));
    window.addEventListener('blur', () => { if (this.activePointerId !== null) this.interrupt(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.interrupt(); });
  }

  _ndcFromEvent(e) { const rect = this.canvas.getBoundingClientRect(); this.pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1); }
  _hitTest(e) {
    if (!this.itemObj) return false; this._ndcFromEvent(e); this.raycaster.setFromCamera(this.pointer, this.stage.camera);
    try { if (this.raycaster.intersectObject(this.itemObj.pivot, true).length > 0) return true; } catch {}
    return this.raycaster.ray.intersectsSphere(this.hitSphere);
  }

  _onPointerDown(e) {
    if (this.state !== 'playing' || !this.itemObj) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (this.activePointerId !== null) return;
    this.activePointerId = e.pointerId; this.downX = this.lastX = e.clientX; this.downY = this.lastY = e.clientY; this.dragDist = 0; this.moved = false;
    this.startedOnItem = this._hitTest(e); this.idleT = 0; this.stage.setAutoRotate(false); this.appEl.classList.add('is-dragging');
    if (this.startedOnItem && !this.toolRig.busy) {
      if (this.tool === 'hand') { this.squeezing = true; this.squeezeSoundT = 0; }
      else if (this.tool === 'roller') { this.rolling = true; this.rollAccum = 0; this.toolRig.setRolling(true); }
    }
  }

  _onPointerMove(e) {
    if (e.pointerId !== this.activePointerId) return;
    const dx = e.clientX - this.lastX, dy = e.clientY - this.lastY; this.lastX = e.clientX; this.lastY = e.clientY; this.dragDist += Math.hypot(dx, dy);
    if (this.dragDist > 7) this.moved = true;
    if (dx || dy) { this.sloshVel.x = clamp(this.sloshVel.x - dx * 0.036, -6.5, 6.5); this.sloshVel.y = clamp(this.sloshVel.y + dy * 0.024, -4.5, 4.5); }
    if (this.state !== 'playing') return;
    if (this.rolling && this.startedOnItem) {
      const dist = Math.hypot(dx, dy); if (dist > 0.45) { this.rollAccum += dist; this._setPressure(this.pressure + Math.min(dist, 90) * 0.00188); this.sfx.roll(this.pressure); this.squashVel += Math.min(dist, 30) * 0.035; if (this.pressure >= 0.999) this.smash('roller'); }
    }
  }

  _onPointerUp(e, cancelled = false) {
    if (e.pointerId !== this.activePointerId) return;
    const tool = this.tool; const started = this.startedOnItem; const moved = this.moved; const wasSqueezing = this.squeezing; const wasRolling = this.rolling;
    this.activePointerId = null; this.squeezing = false; this.rolling = false; this.toolRig.setRolling(false); this.appEl.classList.remove('is-dragging'); this.idleT = 0;
    if (cancelled || this.state !== 'playing' || !this.itemObj) return;
    const id = this.currentId;
    if (wasSqueezing || wasRolling) this.sfx.release(id);
    if ((tool === 'mallet' || tool === 'sledge') && started && !moved && !this.toolRig.busy) { this.toolRig.playHit(tool, () => this._applyToolHit(tool)); }
  }

  _applyToolHit(tool) {
    if (this.state !== 'playing' || !this.itemObj) return;
    const def = this.currentDef; this.sfx.impact(tool);
    if (tool === 'sledge') { this.squashVel += 4.8; this._setPressure(1); this.smash('sledge'); return; }
    if (tool === 'mallet') { this.squashVel += 3.1; this._setPressure(this.pressure + 0.36); if (this.pressure >= 0.999) this.smash('mallet'); }
  }

  _setPressure(v) { const n = clamp(v); const changed = Math.abs(n - this.pressure); this.pressure = n; if (changed >= 0.003 || n === 0 || n === 1) this.emit('progress', { value: n }); }

  smash(reason = 'hand') {
    if (this.state !== 'playing' || !this.itemObj) return;
    const def = this.currentDef; this.squeezing = false; this.rolling = false; this.toolRig.setRolling(false);
    this.state = 'smashing'; this.stateTime = 0; this.idleT = 0; this.stage.setAutoRotate(false); this._setPressure(1);
    this.itemObj.pivot.visible = false;
    this.sfx.smash(def.id);
    this.fx.burst(def, this.centerWorld.clone());
    this.total += 1; this.seen.add(def.id); this._save();
    this.emit('smash', { def, total: this.total, tool: reason }); this.emit('stats', { total: this.total, seen: this.seen.size });
  }

  _nextItem() {
    const id = this._takeNextId(); this._loadItem(id, { auto: true }); this.state = 'playing'; this.stateTime = 0; this.idleT = 0;
    this.emit('state', { state: 'playing' });
  }

  update(dt) {
    dt = Math.min(Math.max(dt, 0), 0.05); this.time += dt; this.fx.update(dt); this.stage.updateDust(this.time);
    // Liquid slosh: an under-damped spring, kicked by swipe velocity. Keep the motion in the soft toy range.
    const sk = 27, sc = 3.2; this.sloshVel.x += (-sk * this.slosh.x - sc * this.sloshVel.x) * dt; this.sloshVel.y += (-sk * this.slosh.y - sc * this.sloshVel.y) * dt; this.slosh.x += this.sloshVel.x * dt; this.slosh.y += this.sloshVel.y * dt; const sl = this.slosh.length(); if (sl > 1.05) this.slosh.multiplyScalar(1.05 / sl);

    let target = 0; if (this.state === 'playing') { if (this.squeezing && this.tool === 'hand') target = 0.07 + this.pressure * 0.74; else if (this.rolling && this.tool === 'roller') target = 0.08 + this.pressure * 0.64; }
    const kq = 132, cq = 11.5; this.squashVel += (-kq * (this.squash - target) - cq * this.squashVel) * dt; this.squash += this.squashVel * dt; this.squash = clamp(this.squash, -0.26, 0.86);
    this.entryT += dt;
    if (this.itemObj) {
      const def = this.currentDef; const j = def.jiggle || 1; const e = easeOutCubic(clamp(this.entryT / 0.5)); const es = Math.max(0.015, easeOutBack(clamp(this.entryT / 0.56)));
      const sq = this.squash; const wide = 1 + sq * 0.33 * j; const tall = Math.max(0.22, 1 - sq * 0.46 * j);
      this.itemObj.pivot.scale.set(wide * es, tall * es, wide * es);
      this.itemObj.pivot.rotation.y = (1 - e) * 0.62; this.itemObj.pivot.rotation.z = Math.sin(this.time * 5.2) * sq * 0.018;
      if (this.itemObj.built.update && this.state !== 'smashing') this.itemObj.built.update(dt, this.time, { slosh: this.slosh, squash: sq, pressure: this.pressure, time: this.time, tool: this.tool, state: this.state });
    }

    if (this.state === 'playing') {
      if (this.squeezing && this.tool === 'hand' && this.itemObj) {
        this._setPressure(this.pressure + dt * 0.72); this.squeezeSoundT -= dt; if (this.squeezeSoundT <= 0) { this.sfx.squish(this.currentId, this.pressure); this.squeezeSoundT = lerp(0.145, 0.085, this.pressure); }
        if (this.pressure >= 0.999) { this.smash('hand'); }
      }
      if (this.activePointerId === null && !this.toolRig.busy) { this.idleT += dt; if (this.idleT > 5.5) this.stage.setAutoRotate(true); }
    } else if (this.state === 'smashing') {
      this.stateTime += dt; if (this.stateTime >= 1.42) this._nextItem();
    }

    this.stage.controls.update(dt); this.toolRig.update(dt);
  }

  render() { this.stage.render(); }
}

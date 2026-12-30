import * as THREE from 'three';
import { clamp, between, smoothstep, makeStarGeometry } from './items/utils.js';

const UP = new THREE.Vector3(0, 1, 0);
const TMP = new THREE.Object3D();

function rgba(hex, a) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
}

export class ImpactFX {
  constructor(stage) {
    this.stage = stage; this.scene = stage.scene; this.plateTop = stage.plateTop;
    this.group = new THREE.Group(); this.scene.add(this.group);
    this.dropGeo = new THREE.IcosahedronGeometry(1, 1);
    this.chunkGeo = new THREE.DodecahedronGeometry(1, 0);
    this.starGeo = makeStarGeometry(1, 0.44, 0.24, 5);
    this.dropMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.13, metalness: 0, clearcoat: 0.92, clearcoatRoughness: 0.15, transparent: true, opacity: 0.94 });
    this.chunkMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.64, metalness: 0 });
    this.starMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.24, metalness: 0.32, emissive: new THREE.Color('#ffc862'), emissiveIntensity: 0.18 });
    this.batches = []; this.rings = []; this.decal = null;
    this.ringGeo = new THREE.RingGeometry(0.82, 1, 72);
  }

  _randColor(list, rng = Math.random) { return new THREE.Color(list[Math.floor(rng() * list.length)]); }

  burst(def, center) {
    const f = def.fx || {}; const drops = f.drops && f.drops.length ? f.drops : ['#ffb64a', '#ffe7ac']; const chunks = f.chunks && f.chunks.length ? f.chunks : [f.accent || '#c7713a'];
    this.clearDecal();
    this._spawnDecal(def, center);
    this._spawnDrops(f.drops || drops, f.dropCount || 44, center);
    this._spawnChunks(f.chunks || chunks, f.chunkCount || 16, center);
    if (f.starCount) this._spawnStars(f.starCount, center, def.id);
    this._spawnRing(center, drops[0], 0, 1.0, 0.55, 0.68);
    this._spawnRing(center, '#fff4d6', 0.06, 1.0, 0.72, 0.36);
  }

  _spawnDrops(colors, count, center) {
    const mesh = new THREE.InstancedMesh(this.dropGeo, this.dropMat, count); mesh.castShadow = true; mesh.receiveShadow = false; mesh.frustumCulled = false; mesh.renderOrder = 2; this.group.add(mesh);
    const items = [];
    for (let i = 0; i < count; i++) {
      const az = Math.random() * Math.PI * 2; const spread = 0.85 + Math.random() * 0.15; const speed = 1.2 + Math.pow(Math.random(), 0.65) * 5.5;
      const yy = between(Math.random, 2.3, 8.4);
      const p = new THREE.Vector3(center.x + (Math.random() - 0.5) * 0.38, center.y + (Math.random() - 0.35) * 0.5, center.z + (Math.random() - 0.45) * 0.38);
      const v = new THREE.Vector3(Math.cos(az) * speed * spread, yy, Math.sin(az) * speed * spread + 0.5);
      items.push({ p, v, size: between(Math.random, 0.025, 0.085) * (i % 7 === 0 ? 1.45 : 1), age: 0, life: between(Math.random, 0.9, 1.75), color: this._randColor(colors).multiplyScalar(between(Math.random, 0.9, 1.12)), bounces: 0, base: Math.random() * 6.28 });
      mesh.setColorAt(i, items[i].color);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    this.batches.push({ mesh, items, kind: 'drop' });
  }

  _spawnChunks(colors, count, center) {
    const mesh = new THREE.InstancedMesh(this.chunkGeo, this.chunkMat, count); mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.renderOrder = 2; this.group.add(mesh);
    const items = [];
    for (let i = 0; i < count; i++) {
      const az = Math.random() * Math.PI * 2; const speed = 1.0 + Math.random() * 4.2; const yy = between(Math.random, 2.1, 6.9);
      const p = new THREE.Vector3(center.x + (Math.random() - 0.5) * 0.3, center.y + (Math.random() - 0.3) * 0.4, center.z + (Math.random() - 0.4) * 0.3);
      const v = new THREE.Vector3(Math.cos(az) * speed, yy, Math.sin(az) * speed);
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6));
      items.push({ p, v, q, spin: new THREE.Vector3((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12), size: between(Math.random, 0.045, 0.125) * (i % 6 === 0 ? 1.35 : 1), age: 0, life: between(Math.random, 1.1, 2.0), color: this._randColor(colors).multiplyScalar(between(Math.random, 0.85, 1.1)), bounces: 0 });
      mesh.setColorAt(i, items[i].color);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    this.batches.push({ mesh, items, kind: 'chunk' });
  }

  _spawnStars(count, center, id) {
    const mesh = new THREE.InstancedMesh(this.starGeo, this.starMat, count); mesh.castShadow = false; mesh.receiveShadow = false; mesh.frustumCulled = false; mesh.renderOrder = 3; this.group.add(mesh);
    const palette = id === 'peachSoda' ? ['#fff2c2', '#ffe15f', '#ffffff', '#ffc5d4'] : ['#ffd45a', '#fff5cf', '#ffacbd', '#fff5cf'];
    const items = [];
    for (let i = 0; i < count; i++) {
      const az = Math.random() * Math.PI * 2; const speed = 1.4 + Math.random() * 4.3; const yy = between(Math.random, 3.2, 8.0);
      const p = new THREE.Vector3(center.x + (Math.random() - 0.5) * 0.35, center.y + (Math.random() - 0.3) * 0.4, center.z + (Math.random() - 0.4) * 0.35);
      const v = new THREE.Vector3(Math.cos(az) * speed, yy, Math.sin(az) * speed);
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6));
      items.push({ p, v, q, spin: new THREE.Vector3((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9), size: between(Math.random, 0.045, 0.1), age: 0, life: between(Math.random, 1.25, 2.15), color: new THREE.Color(palette[i % palette.length]), bounces: 0 });
      mesh.setColorAt(i, items[i].color);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    this.batches.push({ mesh, items, kind: 'star' });
  }

  _spawnRing(center, color, delay, fromScale, toScale, life) {
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false });
    const mesh = new THREE.Mesh(this.ringGeo, mat); mesh.rotation.x = -Math.PI / 2; mesh.position.set(center.x, this.plateTop + 0.045, center.z); mesh.scale.setScalar(fromScale); mesh.renderOrder = 2; this.group.add(mesh);
    this.rings.push({ mesh, mat, age: -delay, life, fromScale, toScale });
  }

  _spawnDecal(def, center) {
    const c = document.createElement('canvas'); c.width = c.height = 512; const ctx = c.getContext('2d');
    const drops = def.fx?.drops || ['#ffb64a']; const main = drops[0]; const secondary = drops[1 % drops.length]; const rng = Math.random;
    ctx.clearRect(0, 0, 512, 512); ctx.translate(256, 256);
    const blobs = 9 + Math.floor(rng() * 5);
    for (let i = 0; i < blobs; i++) {
      const a = rng() * Math.PI * 2, d = rng() * 116, r = 34 + rng() * 78; const x = Math.cos(a) * d, y = Math.sin(a) * d * 0.91;
      const gr = ctx.createRadialGradient(x, y, 0, x, y, r); const col = i % 3 === 0 ? secondary : main; gr.addColorStop(0, rgba(col, 0.78)); gr.addColorStop(0.72, rgba(col, 0.62)); gr.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(x, y, r * (0.8 + rng() * 0.4), r * (0.78 + rng() * 0.35), rng() * 3.14, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 44; i++) { const a = rng() * Math.PI * 2, d = 65 + Math.pow(rng(), 0.72) * 180, r = 2.5 + rng() * 14; const col = i % 4 === 0 ? secondary : main; ctx.fillStyle = rgba(col, 0.42 + rng() * 0.4); ctx.beginPath(); ctx.ellipse(Math.cos(a) * d, Math.sin(a) * d * 0.93, r * (0.8 + rng() * 0.7), r * (0.6 + rng() * 0.55), rng() * 3.14, 0, Math.PI * 2); ctx.fill(); }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = this.stage.renderer.capabilities.getMaxAnisotropy();
    const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, opacity: 0.86, roughness: 0.22, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), mat); mesh.rotation.x = -Math.PI / 2; mesh.rotation.z = Math.random() * 6.28; mesh.position.set(center.x, this.plateTop + 0.012, center.z); mesh.renderOrder = 1; mesh.receiveShadow = true; mesh.castShadow = false; this.group.add(mesh);
    this.decal = { mesh, mat, tex, age: 0, fading: false, opacity: 0.86 };
  }

  fadeDecal(duration = 0.5) { if (!this.decal) return; this.decal.fading = true; this.decal.fadeTime = 0; this.decal.fadeDuration = duration; }
  clearDecal() { if (!this.decal) return; this.group.remove(this.decal.mesh); this.decal.mat.dispose(); this.decal.tex.dispose(); this.decal.mesh.geometry.dispose(); this.decal = null; }

  update(dt) {
    for (const batch of this.batches) {
      let alive = 0; const { mesh, items, kind } = batch;
      for (let i = 0; i < items.length; i++) {
        const p = items[i]; if (p.dead) continue; p.age += dt;
        if (p.age >= p.life) { p.dead = true; TMP.position.set(0, -50, 0); TMP.quaternion.identity(); TMP.scale.setScalar(0.0001); TMP.updateMatrix(); mesh.setMatrixAt(i, TMP.matrix); continue; }
        alive++;
        p.v.y -= (kind === 'star' ? 8.3 : kind === 'chunk' ? 11.2 : 10.2) * dt; p.v.multiplyScalar(Math.pow(kind === 'chunk' ? 0.55 : 0.25, dt));
        p.p.addScaledVector(p.v, dt);
        const rad = Math.hypot(p.p.x, p.p.z);
        const floor = this.plateTop + p.size * 0.6;
        if (rad < 1.86 && p.p.y < floor && p.v.y < 0) {
          p.p.y = floor; if (p.bounces < (kind === 'chunk' ? 2 : 1)) { p.bounces++; p.v.y *= -0.33; p.v.x *= 0.62; p.v.z *= 0.62; } else { p.v.y = 0; p.v.x *= 0.82; p.v.z *= 0.82; }
          if (kind === 'chunk') p.spin.multiplyScalar(0.72);
        } else if (p.p.y < -3.8) { p.dead = true; TMP.position.set(0, -50, 0); TMP.scale.setScalar(0.0001); TMP.updateMatrix(); mesh.setMatrixAt(i, TMP.matrix); continue; }
        const fade = clamp((p.life - p.age) / 0.22); let s = p.size * fade;
        if (kind === 'drop') { const sp = p.v.length(); const dir = p.v.clone().normalize(); TMP.quaternion.setFromUnitVectors(UP, dir); TMP.position.copy(p.p); TMP.scale.set(s, s * (1 + Math.min(1.3, sp * 0.11)), s); }
        else { if (p.spin) { const ang = p.spin.length() * dt; if (ang > 1e-5) { const dq = new THREE.Quaternion().setFromAxisAngle(p.spin.clone().normalize(), ang); p.q.premultiply(dq); } } TMP.quaternion.copy(p.q); TMP.position.copy(p.p); TMP.scale.setScalar(s); }
        TMP.updateMatrix(); mesh.setMatrixAt(i, TMP.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true; if (alive === 0) { batch.dead = true; }
    }
    for (let i = this.batches.length - 1; i >= 0; i--) if (this.batches[i].dead) { const b = this.batches[i]; this.group.remove(b.mesh); b.mesh.dispose(); this.batches.splice(i, 1); }
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i]; r.age += dt; if (r.age < 0) continue; const t = clamp(r.age / r.life); r.mesh.scale.setScalar(r.fromScale + (r.toScale - r.fromScale) * (1 - Math.pow(1 - t, 2.2))); r.mat.opacity = (1 - t) * 0.68; if (t >= 1) { this.group.remove(r.mesh); r.mat.dispose(); this.rings.splice(i, 1); }
    }
    if (this.decal) {
      const d = this.decal; d.age += dt;
      if (d.fading) { d.fadeTime += dt; const k = clamp(1 - d.fadeTime / d.fadeDuration); d.mat.opacity = d.opacity * k; if (k <= 0) this.clearDecal(); }
    }
  }

  clearAll() { for (const b of this.batches) { this.group.remove(b.mesh); b.mesh.dispose(); } this.batches = []; for (const r of this.rings) { this.group.remove(r.mesh); r.mat.dispose(); } this.rings = []; this.clearDecal(); }
}

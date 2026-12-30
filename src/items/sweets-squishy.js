import * as THREE from 'three';
import { TAU, seeded, between, clamp, lerp, smoothstep, mod, deform, colorize, mesh, makeLeaf, makeStem, makeStarGeometry, orientY } from './utils.js';
import { bumpCrunch, bumpMeat, mapWood } from './textures.js';

const V3 = THREE.Vector3;
const C = (hex) => new THREE.Color(hex);

/* ── 黑芝麻汤圆 ─────────────────────────────────────────── */
export function makeTangyuan() {
  const root = new THREE.Group();
  const bowlPts = [[0, -0.58], [0.28, -0.58], [0.53, -0.55], [0.72, -0.47], [0.86, -0.34], [0.98, -0.1], [1.05, 0.16], [1.075, 0.3], [1.085, 0.36], [1.055, 0.4], [1.0, 0.39], [0.96, 0.34], [0.92, 0.2], [0.85, -0.03], [0.7, -0.25], [0.5, -0.38], [0.24, -0.44], [0, -0.45]];
  const bowlGeo = new THREE.LatheGeometry(bowlPts.map((p) => new THREE.Vector2(p[0], p[1])), 96);
  const bowlMat = new THREE.MeshPhysicalMaterial({ color: C('#7caeb0'), roughness: 0.2, clearcoat: 0.82, clearcoatRoughness: 0.16, side: THREE.DoubleSide });
  root.add(mesh(bowlGeo, bowlMat));
  const rim = mesh(new THREE.TorusGeometry(1.045, 0.022, 8, 96), new THREE.MeshStandardMaterial({ color: '#d9b46c', roughness: 0.28, metalness: 0.45 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.385; root.add(rim);
  const balls = [
    { x: -0.38, y: 0.08, z: 0.22, r: 0.38, green: false }, { x: 0.34, y: 0.1, z: 0.22, r: 0.39, green: false, leak: true },
    { x: -0.02, y: 0.14, z: -0.34, r: 0.36, green: false }, { x: 0.02, y: 0.32, z: 0.08, r: 0.4, green: true },
    { x: -0.5, y: 0.0, z: -0.25, r: 0.31, green: false },
  ];
  const whiteMat = new THREE.MeshPhysicalMaterial({ color: C('#fff5e2'), roughness: 0.29, clearcoat: 0.55, clearcoatRoughness: 0.22, sheen: 0.75, sheenColor: C('#fffdf3'), sheenRoughness: 0.5, transmission: 0.08, thickness: 0.45 });
  const greenMat = new THREE.MeshPhysicalMaterial({ color: C('#c1d58a'), roughness: 0.32, clearcoat: 0.48, clearcoatRoughness: 0.25, sheen: 0.65, sheenColor: C('#f5ffd9'), sheenRoughness: 0.5 });
  const ballGeo = new THREE.SphereGeometry(1, 44, 32);
  balls.forEach((b) => { const m = mesh(ballGeo, b.green ? greenMat : whiteMat); m.position.set(b.x, b.y, b.z); m.scale.set(b.r, b.r * 0.94, b.r); root.add(m); });
  const blackMat = new THREE.MeshPhysicalMaterial({ color: C('#211710'), roughness: 0.13, clearcoat: 0.86, clearcoatRoughness: 0.12 });
  const lb = balls[1];
  const leakDir = new V3(0.26, 0.68, 0.68).normalize();
  const blob = mesh(new THREE.SphereGeometry(0.145, 26, 18), blackMat); blob.position.copy(leakDir).multiplyScalar(lb.r * 0.92).add(new V3(lb.x, lb.y, lb.z)); blob.scale.set(1.1, 0.48, 0.88); blob.quaternion.setFromUnitVectors(new V3(0, 1, 0), leakDir); root.add(blob);
  const path = []; for (let i = 0; i <= 6; i++) { const th = lerp(0.72, 1.86, i / 6); const phi = 0.67 + 0.18 * Math.sin(i * 0.55); const p = new V3(Math.sin(th) * Math.cos(phi), Math.cos(th), Math.sin(th) * Math.sin(phi)).multiplyScalar(lb.r * 1.012).add(new V3(lb.x, lb.y, lb.z)); path.push(p); }
  root.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path), 22, 0.045, 8, false), blackMat));
  const drop = mesh(new THREE.SphereGeometry(0.074, 16, 12), blackMat); drop.position.copy(path[path.length - 1]); drop.scale.set(1, 1.22, 0.9); root.add(drop);
  const flakeMat = new THREE.MeshStandardMaterial({ color: '#ffd062', roughness: 0.55 });
  for (const f of [[-0.1, 0.7, 0.32], [0.14, 0.69, 0.34], [-0.26, 0.62, 0.33], [0.02, 0.64, 0.46]]) { const m = mesh(new THREE.SphereGeometry(0.022, 8, 6), flakeMat); m.position.set(...f); m.scale.y = 0.45; root.add(m); }
  root.rotation.set(0.12, 0.3, 0.015);
  return { root };
}

/* ── 焦糖布丁 ───────────────────────────────────────────── */
export function makeFlan() {
  const root = new THREE.Group();
  const radiusAt = (t) => lerp(0.93, 0.65, smoothstep(0, 0.86, t)) + 0.0025 * Math.sin(t * 34);
  const profile = []; for (let i = 0; i <= 48; i++) { const t = i / 48; profile.push(new THREE.Vector2(radiusAt(t), -0.55 + 1.03 * t)); }
  const bodyGeo = new THREE.LatheGeometry(profile, 80);
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: C('#ffc541'), roughness: 0.22, clearcoat: 0.48, clearcoatRoughness: 0.22, sheen: 0.45, sheenColor: C('#fff7d1'), sheenRoughness: 0.5, bumpMap: bumpCrunch(), bumpScale: 0.012 });
  root.add(mesh(bodyGeo, bodyMat));
  const caramelMat = new THREE.MeshPhysicalMaterial({ color: C('#7d370f'), roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08, sheen: 0.3, sheenColor: C('#ffbd70'), sheenRoughness: 0.4 });
  const cap = mesh(new THREE.SphereGeometry(0.655, 72, 22, 0, TAU, 0, Math.PI / 2), caramelMat); cap.scale.y = 0.2; cap.position.y = 0.49; root.add(cap);
  [0.2, 1.15, 2.45, 3.25, 4.45, 5.3].forEach((a, i) => {
    const len = [0.24, 0.42, 0.3, 0.5, 0.35, 0.22][i]; const yy = 0.5 - len * 0.5; const tt = (yy + 0.55) / 1.03; const rr = radiusAt(tt) + 0.025;
    const d = mesh(new THREE.CapsuleGeometry(0.053 + (i % 2) * 0.016, len, 5, 10), caramelMat); d.position.set(Math.cos(a) * rr, yy, Math.sin(a) * rr); d.rotation.y = a; root.add(d);
  });
  const creamMat = new THREE.MeshPhysicalMaterial({ color: C('#fffaf0'), roughness: 0.3, clearcoat: 0.32, clearcoatRoughness: 0.28, sheen: 0.4, sheenColor: C('#ffffff') });
  const creamGeo = new THREE.SphereGeometry(1, 28, 20);
  [[0.0, 0.7, 0.0, 0.22, 0.15, 0.22], [0.04, 0.83, 0.0, 0.16, 0.14, 0.16], [-0.025, 0.94, 0.01, 0.105, 0.11, 0.105]].forEach((c) => { const m = mesh(creamGeo, creamMat); m.position.set(c[0], c[1], c[2]); m.scale.set(c[3], c[4], c[5]); root.add(m); });
  const cherryMat = new THREE.MeshPhysicalMaterial({ color: C('#d6242d'), roughness: 0.16, clearcoat: 0.9, clearcoatRoughness: 0.12 });
  const cherry = mesh(new THREE.SphereGeometry(0.16, 32, 24), cherryMat); cherry.position.set(-0.015, 1.13, 0.02); cherry.scale.set(1.02, 0.95, 0.98); root.add(cherry);
  root.add(makeStem([[0.02, 1.25, 0.02], [0.06, 1.42, 0.03], [0.17, 1.53, 0.02], [0.29, 1.56, 0.0]], 0.02, '#345a26'));
  const leaf = makeLeaf({ length: 0.3, width: 0.14, colorBase: '#356027', colorTip: '#79a144', curl: 0.1, fold: 0.2 }); leaf.position.set(0.15, 1.48, 0.025); orientY(leaf, new V3(0.7, 0.3, 0.3)); root.add(leaf);
  root.rotation.set(0.08, 0.36, 0.02);
  return { root };
}

/* ── 会晃的液体捏捏 ─────────────────────────────────────── */
const LIQUID = {
  galaxy: { top: '#9a7bff', mid: '#5d3fd0', bottom: '#241b78', shine: '#ffd887', tint: '#b8a9ff', rim: '#ddd5ff', opacity: 0.88, starCount: 19, bubbleCount: 7, starColors: ['#ffd35c', '#fff4cd', '#ffafbe', '#fff4cd'], leaf: false, peach: false, seed: 201 },
  peachSoda: { top: '#ff9fbd', mid: '#f65d8d', bottom: '#bc2e67', shine: '#fff5d1', tint: '#ffd6e2', rim: '#ffeef2', opacity: 0.88, starCount: 15, bubbleCount: 13, starColors: ['#fff2c2', '#ffe15f', '#ffffff', '#ffd0dc'], leaf: true, peach: true, seed: 202 },
  oceanStars: { top: '#7cd8ee', mid: '#269fca', bottom: '#0e528d', shine: '#e5fbff', tint: '#b8eeff', rim: '#e0f8ff', opacity: 0.86, starCount: 19, bubbleCount: 10, starColors: ['#ffe068', '#fff9e5', '#ffffff', '#ffc85e'], leaf: false, peach: false, seed: 203 },
};

export const LIQUID_VARIANTS = Object.keys(LIQUID);

function peachify(geo, amount = 1) {
  deform(geo, (v) => {
    v.x *= 1.035; v.y *= 1.03; v.z *= 1.0;
    const groove = Math.exp(-Math.pow(v.x / 0.15, 2)) * smoothstep(-0.42, 0.72, v.z) * smoothstep(-0.95, 0.6, v.y);
    v.z -= 0.15 * amount * groove; v.x += Math.sign(v.x) * 0.03 * amount * groove;
    if (v.y > 0.35) v.y += 0.075 * Math.pow((v.y - 0.35) / 0.72, 2);
  });
  return geo;
}

export function makeLiquidSquishy(variant) {
  const cfg = LIQUID[variant]; const root = new THREE.Group(); const rng = seeded(cfg.seed);
  const outerGeo = new THREE.SphereGeometry(1.14, 80, 56); if (cfg.peach) peachify(outerGeo, 1);
  const shellMat = new THREE.MeshPhysicalMaterial({ color: C(cfg.tint), roughness: 0.035, metalness: 0, transparent: true, opacity: 0.14, clearcoat: 1, clearcoatRoughness: 0.025, envMapIntensity: 2.7, iridescence: 0.48, iridescenceIOR: 1.22, iridescenceThicknessRange: [130, 390], depthWrite: false });
  const rimMat = new THREE.MeshPhysicalMaterial({ color: C(cfg.rim), roughness: 0.08, metalness: 0, transparent: true, opacity: 0.085, clearcoat: 1, clearcoatRoughness: 0.04, side: THREE.BackSide, depthWrite: false });
  const rim = mesh(outerGeo, rimMat, { noShadow: true, renderOrder: 9 }); rim.castShadow = false; rim.receiveShadow = false; root.add(rim);
  const outer = mesh(outerGeo, shellMat, { noShadow: true, renderOrder: 11 }); outer.castShadow = false; outer.receiveShadow = false; root.add(outer);

  const liquidGeo = new THREE.SphereGeometry(0.925, 64, 44); const basePositions = Float32Array.from(liquidGeo.attributes.position.array);
  const cTop = C(cfg.top), cMid = C(cfg.mid), cBot = C(cfg.bottom), cShine = C(cfg.shine);
  colorize(liquidGeo, (x, y, z, i, out) => {
    const t = smoothstep(-0.92, 0.92, y);
    if (t < 0.5) out.copy(cBot).lerp(cMid, smoothstep(0, 0.5, t)); else out.copy(cMid).lerp(cTop, smoothstep(0.5, 1, t));
    const swirl = 0.5 + 0.5 * Math.sin(y * 5.1 + Math.atan2(z, x) * 2.0 + x * 1.8);
    out.lerp(cShine, 0.12 * swirl + 0.05 * smoothstep(0.2, 1, y)); return out;
  });
  const liquidMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.13, clearcoat: 0.75, clearcoatRoughness: 0.14, transparent: true, opacity: cfg.opacity, depthWrite: false, side: THREE.FrontSide });
  const liquid = mesh(liquidGeo, liquidMat, { renderOrder: 2 }); liquid.castShadow = true; liquid.receiveShadow = false; root.add(liquid);

  const starGeo = makeStarGeometry(1, 0.44, 0.24, 5);
  const starMats = cfg.starColors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.22, metalness: c === '#fff4cd' || c === '#fff2c2' || c === '#fff9e5' || c === '#ffffff' ? 0.05 : 0.38, emissive: c, emissiveIntensity: 0.32, transparent: true, opacity: 1, depthWrite: true }));
  const stars = [];
  for (let i = 0; i < cfg.starCount; i++) {
    const yy = between(rng, -0.6, 0.61); const angle = rng() * TAU; const rad = Math.sqrt(Math.max(0.01, between(rng, 0.1, 0.68) ** 2 - yy * yy));
    const base = new V3(Math.cos(angle) * rad, yy, Math.sin(angle) * rad); const size = between(rng, 0.07, 0.13);
    const m = mesh(starGeo, starMats[i % starMats.length]); m.scale.setScalar(size); m.position.copy(base); m.rotation.set(rng() * TAU, rng() * TAU, rng() * TAU);
    m.castShadow = false; m.receiveShadow = false; m.renderOrder = 4; root.add(m);
    stars.push({ m, base, size, phase: rng() * TAU, speed: between(rng, 0.3, 1.1) * (rng() > 0.5 ? 1 : -1), wob: between(rng, 0.02, 0.05) });
  }

  const bubbleGeo = new THREE.SphereGeometry(1, 14, 10);
  const bubbleMat = new THREE.MeshPhysicalMaterial({ color: C('#ffffff'), roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.5, depthWrite: false, envMapIntensity: 1.8 });
  const bubbles = [];
  for (let i = 0; i < cfg.bubbleCount; i++) {
    const b = mesh(bubbleGeo, bubbleMat, { renderOrder: 3 }); b.castShadow = false; b.receiveShadow = false;
    const m = between(rng, 0.022, 0.062); b.userData.r = m; b.userData.phase = rng(); b.userData.speed = between(rng, 0.045, 0.11); b.userData.x = between(rng, -0.58, 0.58); b.userData.z = between(rng, -0.58, 0.58); b.userData.ox = between(rng, -0.05, 0.05);
    root.add(b); bubbles.push(b);
  }

  if (cfg.leaf) {
    const leaf = makeLeaf({ length: 0.58, width: 0.26, colorBase: '#3d7a2d', colorTip: '#a7ca4d', curl: 0.18, fold: 0.3, roll: 0.3, vein: true }); leaf.position.set(0.03, 1.14, -0.02); orientY(leaf, new V3(0.78, 0.38, 0.2), 0.3); root.add(leaf);
    root.add(makeStem([[0.01, 1.08, -0.02], [0.0, 1.24, -0.01], [0.06, 1.34, 0.0]], 0.036, '#66482c'));
  } else {
    const charmMat = new THREE.MeshStandardMaterial({ color: variant === 'oceanStars' ? '#fff7dc' : '#ffd45e', roughness: 0.2, metalness: 0.5, emissive: variant === 'oceanStars' ? '#9bd8e9' : '#ffae34', emissiveIntensity: 0.26 });
    const charmDirs = variant === 'oceanStars' ? [new V3(-0.62, 0.56, 0.65), new V3(0.68, 0.22, 0.68), new V3(0.34, 0.78, 0.45)] : [new V3(-0.55, 0.62, 0.64), new V3(0.62, 0.44, 0.65), new V3(0.1, 0.86, 0.5)];
    charmDirs.forEach((d, i) => { d.normalize(); const m = mesh(starGeo, charmMat); m.scale.setScalar([0.1, 0.065, 0.075][i]); m.position.copy(d).multiplyScalar(1.15); m.lookAt(d.clone().multiplyScalar(2.4)); m.castShadow = false; m.receiveShadow = false; root.add(m); });
  }

  root.rotation.y = cfg.peach ? 0.28 : 0.2; root.rotation.z = cfg.peach ? -0.04 : 0;

  const update = (dt, time, ctx) => {
    const sx = ctx && ctx.slosh ? ctx.slosh.x : 0; const sy = ctx && ctx.slosh ? ctx.slosh.y : 0;
    const pos = liquidGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const bx = basePositions[i * 3], by = basePositions[i * 3 + 1], bz = basePositions[i * 3 + 2];
      const f = smoothstep(-0.92, 0.92, by) * 0.88 + 0.12;
      const wave = 1 + 0.018 * Math.sin(time * 2.1 + by * 3.4 + bx * 2.7) + 0.013 * Math.sin(time * 1.5 + bz * 4.3 + 1.2);
      pos.setXYZ(i, bx * wave + sx * 0.2 * f, by * (1 + 0.006 * Math.sin(time * 1.7 + bx * 4.0)) + sy * 0.15 * f, bz * wave + 0.015 * sx * f * Math.sin(time * 1.3 + by * 3));
    }
    pos.needsUpdate = true; liquidGeo.computeVertexNormals();
    for (const s of stars) {
      const f = 0.45 + 0.55 * ((s.base.y + 0.7) / 1.4);
      s.m.position.set(s.base.x + sx * 0.28 * f + Math.sin(time * 1.1 + s.phase) * s.wob, s.base.y + sy * 0.22 * f + Math.sin(time * 1.8 + s.phase) * s.wob, s.base.z + Math.cos(time * 1.3 + s.phase) * s.wob);
      s.m.rotation.y += dt * s.speed; s.m.rotation.x += dt * s.speed * 0.42; s.m.rotation.z += dt * s.speed * 0.2;
    }
    for (const b of bubbles) {
      const cyc = mod(time * b.userData.speed + b.userData.phase, 1); const yy = -0.66 + cyc * 1.32; const ff = smoothstep(-0.7, 0.7, yy) * 0.7 + 0.3;
      const size = b.userData.r * (0.35 + 0.65 * Math.pow(Math.sin(Math.PI * cyc), 0.45));
      b.position.set(b.userData.x + sx * 0.22 * ff + Math.sin(time * 1.5 + b.userData.phase * 20) * 0.035, yy + sy * 0.14 * ff, b.userData.z + Math.cos(time * 1.3 + b.userData.phase * 12) * 0.035);
      b.scale.setScalar(Math.max(0.001, size));
    }
  };
  return { root, update };
}

export const makeGalaxy = () => makeLiquidSquishy('galaxy');
export const makePeachSoda = () => makeLiquidSquishy('peachSoda');
export const makeOceanStars = () => makeLiquidSquishy('oceanStars');

/* ── 芝士小熊软糖 ───────────────────────────────────────── */
export function makeGummyBear() {
  const root = new THREE.Group();
  const gummyMat = new THREE.MeshPhysicalMaterial({ color: C('#ffb53a'), roughness: 0.14, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.07, transmission: 0.42, thickness: 0.72, ior: 1.4, attenuationColor: C('#ff8a13'), attenuationDistance: 0.7, sheen: 0.3, sheenColor: C('#fff0b0'), sheenRoughness: 0.4 });
  const lightMat = new THREE.MeshPhysicalMaterial({ color: C('#ffd16d'), roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.08, transmission: 0.28, thickness: 0.45, ior: 1.38, attenuationColor: C('#ffad2c'), attenuationDistance: 0.6 });
  const pinkMat = new THREE.MeshPhysicalMaterial({ color: C('#ff9c7a'), roughness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.15, transmission: 0.2, thickness: 0.3 });
  const sph = new THREE.SphereGeometry(1, 36, 26);
  const add = (mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => { const m = mesh(sph, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.set(rx, ry, rz); root.add(m); return m; };
  add(gummyMat, 0, 0.0, 0, 0.61, 0.71, 0.51);
  add(gummyMat, 0, 0.85, 0.0, 0.56, 0.52, 0.47);
  add(gummyMat, -0.38, 1.22, -0.03, 0.215, 0.23, 0.17, 0.05, 0, -0.24);
  add(gummyMat, 0.38, 1.22, -0.03, 0.215, 0.23, 0.17, 0.05, 0, 0.24);
  add(pinkMat, -0.38, 1.23, 0.115, 0.117, 0.13, 0.055, 0, 0, -0.24);
  add(pinkMat, 0.38, 1.23, 0.115, 0.117, 0.13, 0.055, 0, 0, 0.24);
  add(lightMat, 0, 0.73, 0.39, 0.27, 0.19, 0.2);
  add(lightMat, 0, -0.17, 0.415, 0.33, 0.42, 0.13);
  add(gummyMat, -0.63, 0.28, 0.06, 0.19, 0.34, 0.2, 0, 0, -0.7);
  add(gummyMat, 0.63, 0.28, 0.06, 0.19, 0.34, 0.2, 0, 0, 0.7);
  add(gummyMat, -0.34, -0.63, 0.15, 0.28, 0.25, 0.3);
  add(gummyMat, 0.34, -0.63, 0.15, 0.28, 0.25, 0.3);
  add(gummyMat, -0.34, -0.75, 0.35, 0.19, 0.15, 0.21);
  add(gummyMat, 0.34, -0.75, 0.35, 0.19, 0.15, 0.21);
  const eyeMat = new THREE.MeshPhysicalMaterial({ color: C('#2c1809'), roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.08 });
  const noseMat = new THREE.MeshPhysicalMaterial({ color: C('#7a3c1a'), roughness: 0.2, clearcoat: 0.9 });
  for (const sx of [-1, 1]) {
    const eye = add(eyeMat, sx * 0.205, 0.965, 0.425, 0.058, 0.072, 0.045); eye.castShadow = false;
    const glint = add(new THREE.MeshBasicMaterial({ color: '#fff9ed' }), sx * 0.205 - 0.018, 0.99, 0.466, 0.017, 0.02, 0.012); glint.castShadow = false; glint.receiveShadow = false;
  }
  add(noseMat, 0, 0.795, 0.585, 0.07, 0.055, 0.05);
  const smileMat = new THREE.MeshStandardMaterial({ color: '#9a5129', roughness: 0.5 });
  const smile = mesh(new THREE.TorusGeometry(0.075, 0.016, 6, 16, Math.PI * 0.78), smileMat); smile.position.set(0, 0.71, 0.565); smile.rotation.z = Math.PI * 1.1; root.add(smile);
  const starMat = new THREE.MeshStandardMaterial({ color: '#ffe87c', roughness: 0.2, metalness: 0.35, emissive: '#ffb42e', emissiveIntensity: 0.42 });
  const sg = makeStarGeometry(1, 0.44, 0.25, 5); const floaters = [];
  [[-0.24, 0.06, 0.34, 0.085], [0.2, -0.2, 0.36, 0.06], [0.03, 0.22, 0.2, 0.045]].forEach((a, i) => { const m = mesh(sg, starMat); m.position.set(a[0], a[1], a[2]); m.scale.setScalar(a[3]); m.castShadow = false; root.add(m); floaters.push({ m, y: a[1], phase: i * 1.9, x: a[0] }); });
  const sugarGeo = new THREE.IcosahedronGeometry(0.028, 0); const sugarMat = new THREE.MeshStandardMaterial({ color: '#fff8dd', roughness: 0.55, transparent: true, opacity: 0.78 });
  const rng = seeded(55); const sugar = [];
  for (let i = 0; i < 46; i++) { const a = rng() * TAU; const y = between(rng, -0.58, 1.22); const rr = Math.sqrt(Math.max(0.02, 1 - Math.pow((y - 0.22) / 1.0, 2))); const x = Math.cos(a) * rr * 0.64; const z = Math.sin(a) * rr * 0.5 + 0.02; if (z > -0.05) sugar.push([x, y, z]); }
  const si = new THREE.InstancedMesh(sugarGeo, sugarMat, sugar.length); const dummy = new THREE.Object3D();
  sugar.forEach((p, i) => { dummy.position.set(p[0], p[1], p[2]); dummy.rotation.set(rng() * 3, rng() * 3, rng() * 3); dummy.scale.setScalar(between(rng, 0.35, 1.0)); dummy.updateMatrix(); si.setMatrixAt(i, dummy.matrix); }); si.instanceMatrix.needsUpdate = true; si.castShadow = false; root.add(si);
  root.rotation.set(0.02, 0.22, 0.02);
  const update = (dt, time) => { floaters.forEach((s) => { s.m.position.y = s.y + Math.sin(time * 1.6 + s.phase) * 0.028; s.m.rotation.y += dt * 0.55; s.m.rotation.z += dt * 0.22; }); };
  return { root, update };
}

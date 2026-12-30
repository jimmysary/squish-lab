import * as THREE from 'three';
import {
  TAU, seeded, between, clamp, lerp, smoothstep, deform, colorize, mesh, makeLeaf, makeStem, makeCalyx, orientY,
} from './utils.js';
import {
  mapWatermelon, mapPeach, mapApple, bumpCitrus, bumpFuzz, bumpCrunch, bumpSkin, mapKiwi,
} from './textures.js';

const V3 = THREE.Vector3;
const C = (hex) => new THREE.Color(hex);

function leafAt(parent, pos, dir, opts = {}) {
  const leaf = makeLeaf(opts);
  leaf.position.copy(pos);
  orientY(leaf, dir, opts.roll || 0);
  parent.add(leaf);
  return leaf;
}

/* ── 🍉 西瓜 ─────────────────────────────────────────────── */
export function makeWatermelon() {
  const root = new THREE.Group();
  const geo = new THREE.SphereGeometry(1.03, 72, 52);
  geo.scale(1.04, 0.93, 1.0);
  const mat = new THREE.MeshPhysicalMaterial({ map: mapWatermelon(), roughness: 0.36, clearcoat: 0.32, clearcoatRoughness: 0.42, sheen: 0.35, sheenColor: C('#c8e1a1'), sheenRoughness: 0.8 });
  root.add(mesh(geo, mat));
  root.add(makeStem([[-0.02, 0.955, 0.02], [0.03, 1.11, 0.03], [0.18, 1.2, 0.0], [0.36, 1.12, 0.04], [0.40, 0.98, 0.02]], 0.055, '#5d4b27', { roughness: 0.82 }));
  root.add(makeStem([[0.05, 1.05, 0.02], [0.2, 0.94, 0.08], [0.36, 0.97, 0.05], [0.33, 1.08, 0.03]], 0.018, '#758036'));
  leafAt(root, new V3(0.02, 1.05, 0.02), new V3(0.78, 0.45, 0.24), { length: 0.5, width: 0.24, colorBase: '#4c7c2e', colorTip: '#9ebd48', curl: 0.16, roll: 0.4 });
  root.rotation.y = 0.32;
  return { root };
}

/* ── 🍓 草莓 ─────────────────────────────────────────────── */
export function makeStrawberry() {
  const root = new THREE.Group();
  const profile = [];
  const N = 46;
  for (let i = 0; i <= N; i++) {
    const t = i / N; const s = Math.sin(Math.PI * clamp(t, 0.001, 0.999));
    const r = Math.max(0.008, Math.pow(s, 0.62) * (1.01 - 0.23 * t));
    profile.push(new THREE.Vector2(r, -1 + 1.94 * t));
  }
  const geo = new THREE.LatheGeometry(profile, 64);
  geo.scale(1, 1, 0.9);
  const seedA = C('#c71631'), seedB = C('#f23945'), seedC = C('#ff6256');
  colorize(geo, (x, y, z, i, out) => {
    const t = clamp((y + 1) / 1.94);
    if (t < 0.55) out.copy(seedA).lerp(seedB, smoothstep(0, 0.55, t)); else out.copy(seedB).lerp(seedC, smoothstep(0.55, 1, t));
    const blossom = Math.exp(-((y + 0.78) * (y + 0.78)) / 0.32); out.lerp(C('#ffb19d'), blossom * 0.14);
    out.multiplyScalar(0.88 + 0.12 * Math.sin(Math.atan2(z, x) * 9 + 2));
    return out;
  });
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.34, clearcoat: 0.42, clearcoatRoughness: 0.3, sheen: 0.3, sheenColor: C('#ffb2a1'), sheenRoughness: 0.7 });
  root.add(mesh(geo, mat));
  const rng = seeded(13);
  const seedGeo = new THREE.SphereGeometry(1, 6, 5);
  const seedMat = new THREE.MeshStandardMaterial({ color: '#ffd46a', roughness: 0.44, metalness: 0 });
  const seeds = [];
  for (let row = 0; row < 16; row++) {
    const t = 0.14 + row / 16 * 0.76;
    const y = -1 + 1.94 * t; const baseR = Math.pow(Math.sin(Math.PI * t), 0.62) * (1.01 - 0.23 * t);
    const cnt = Math.max(6, Math.round(9 + baseR * 20));
    for (let j = 0; j < cnt; j++) {
      const a = (j / cnt) * TAU + row * 0.43 + between(rng, -0.08, 0.08);
      const r = (baseR + 0.006) * between(rng, 0.985, 1.005);
      seeds.push({ x: Math.cos(a) * r, y: y + between(rng, -0.02, 0.02), z: Math.sin(a) * r * 0.9, nx: Math.cos(a), ny: 0.25 + t * 0.5, nz: Math.sin(a) * 0.9, s: between(rng, 0.85, 1.16) });
    }
  }
  const inst = new THREE.InstancedMesh(seedGeo, seedMat, seeds.length);
  inst.castShadow = false; inst.receiveShadow = false;
  const dummy = new THREE.Object3D();
  seeds.forEach((s, i) => {
    const n = new V3(s.nx, s.ny, s.nz).normalize();
    dummy.position.set(s.x, s.y, s.z); dummy.quaternion.setFromUnitVectors(new V3(0, 1, 0), n);
    dummy.scale.set(0.024 * s.s, 0.041 * s.s, 0.015 * s.s); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
  });
  inst.instanceMatrix.needsUpdate = true; root.add(inst);
  const crown = makeCalyx({ count: 7, length: 0.36, width: 0.22, radius: 0.03, lift: 0.48, droop: 0, seed: 8, stem: true, leafOpts: { fold: 0.3, curl: 0.05 } });
  crown.position.y = 0.925; root.add(crown);
  root.rotation.y = 0.42; root.rotation.z = -0.06;
  return { root };
}

/* ── 🍑 水蜜桃 ───────────────────────────────────────────── */
export function makePeach() {
  const root = new THREE.Group();
  const geo = new THREE.SphereGeometry(1, 80, 56);
  deform(geo, (v) => {
    const nx = v.x, ny = v.y, nz = v.z;
    let x = nx * 1.02, y = ny * 1.06, z = nz * 0.97;
    if (y > 0.35) y += 0.085 * Math.pow((y - 0.35) / 0.7, 2);
    const groove = Math.exp(-Math.pow(x / 0.12, 2)) * smoothstep(-0.45, 0.75, z) * smoothstep(-0.9, 0.65, y);
    z -= 0.215 * groove; x += Math.sign(x) * 0.034 * groove;
    const shoulder = 1 - 0.07 * smoothstep(0.35, 1, y); x *= shoulder; z *= shoulder;
    v.set(x + 0.022 * Math.sin(y * 2.6), y, z);
  });
  const mat = new THREE.MeshPhysicalMaterial({ map: mapPeach(), bumpMap: bumpFuzz(), bumpScale: 0.035, roughness: 0.66, clearcoat: 0.08, clearcoatRoughness: 0.6, sheen: 1.0, sheenColor: C('#ffeadf'), sheenRoughness: 0.72 });
  root.add(mesh(geo, mat));
  root.add(makeStem([[0.01, 1.07, -0.02], [0.0, 1.22, 0.0], [0.05, 1.32, 0.01]], 0.04, '#6c4a2d'));
  leafAt(root, new V3(0.02, 1.15, 0.0), new V3(0.78, 0.38, 0.18), { length: 0.64, width: 0.28, vein: true, colorBase: '#3e7a2e', colorTip: '#a9c84c', curl: 0.18, fold: 0.3, roll: 0.3 });
  leafAt(root, new V3(0.0, 1.14, 0.0), new V3(-0.55, 0.62, -0.26), { length: 0.4, width: 0.2, colorBase: '#437e30', colorTip: '#8fba44', curl: 0.12, roll: -0.2 });
  root.rotation.y = -0.24; root.rotation.z = 0.05;
  return { root };
}

/* ── 🍊 橙子 ─────────────────────────────────────────────── */
export function makeOrange() {
  const root = new THREE.Group();
  const geo = new THREE.SphereGeometry(1.0, 68, 48);
  deform(geo, (v) => {
    const bump = 0.014 * Math.sin(v.x * 9) * Math.sin(v.z * 9 + 1) * Math.sin(v.y * 7);
    v.x *= 1.025 + bump; v.y *= 0.94; v.z *= 1.015 + bump; if (v.y < 0) v.y *= 0.96;
  });
  const mat = new THREE.MeshPhysicalMaterial({ color: C('#ff8a1c'), bumpMap: bumpCitrus(), bumpScale: 0.075, roughness: 0.46, clearcoat: 0.2, clearcoatRoughness: 0.4, sheen: 0.25, sheenColor: C('#ffd69e'), sheenRoughness: 0.55 });
  root.add(mesh(geo, mat));
  const crown = makeCalyx({ count: 5, length: 0.24, width: 0.15, radius: 0.02, lift: 0.1, droop: 0.3, seed: 3, stem: true, leafOpts: { curl: 0.06 } });
  crown.position.y = 0.915; root.add(crown);
  leafAt(root, new V3(0.06, 0.95, 0.02), new V3(0.8, 0.3, 0.25), { length: 0.52, width: 0.24, colorBase: '#3f7e2f', colorTip: '#9dc746', curl: 0.16, roll: 0.25 });
  root.rotation.y = 0.48; root.rotation.z = -0.05;
  return { root };
}

/* ── 🍋 柠檬 ─────────────────────────────────────────────── */
export function makeLemon() {
  const root = new THREE.Group();
  const geo = new THREE.SphereGeometry(1.0, 72, 48);
  deform(geo, (v) => {
    const t = Math.pow(Math.abs(v.y), 4);
    v.x *= 0.83 * (1 - 0.26 * t); v.z *= 0.83 * (1 - 0.26 * t); v.y = v.y * 1.02 + Math.sign(v.y) * 0.14 * t;
    v.x += 0.07 * v.y * v.y - 0.03;
  });
  const mat = new THREE.MeshPhysicalMaterial({ color: C('#ffda24'), bumpMap: bumpCitrus(), bumpScale: 0.068, roughness: 0.43, clearcoat: 0.36, clearcoatRoughness: 0.32, sheen: 0.28, sheenColor: C('#fff0a1'), sheenRoughness: 0.6 });
  root.add(mesh(geo, mat));
  root.add(makeStem([[0.03, 1.05, 0.0], [0.04, 1.2, 0.02], [0.1, 1.26, 0.02]], 0.033, '#667031'));
  leafAt(root, new V3(0.05, 1.12, 0.0), new V3(0.8, 0.42, 0.2), { length: 0.5, width: 0.23, colorBase: '#477f2e', colorTip: '#a7c74d', curl: 0.14, roll: 0.25 });
  root.rotation.z = 0.38; root.rotation.y = 0.46;
  return { root };
}

/* ── 🍎 苹果 ─────────────────────────────────────────────── */
export function makeApple() {
  const root = new THREE.Group();
  const geo = new THREE.SphereGeometry(1.04, 80, 56);
  deform(geo, (v) => {
    const x = v.x * 1.03, z = v.z * 0.97;
    let y = v.y * 0.99;
    const dent = Math.exp(-(x * x + z * z) / 0.13) * smoothstep(0.42, 0.98, Math.abs(v.y));
    y -= Math.sign(v.y) * 0.2 * dent;
    const lobe = 1 + 0.025 * Math.sin(Math.atan2(z, x) * 5 + 0.5) * smoothstep(-0.4, 0.5, y);
    v.set(x * lobe + 0.025 * Math.sin(y * 2.3), y, z * lobe);
  });
  const mat = new THREE.MeshPhysicalMaterial({ map: mapApple(), bumpMap: bumpSkin(), bumpScale: 0.018, roughness: 0.24, clearcoat: 0.5, clearcoatRoughness: 0.2, sheen: 0.18, sheenColor: C('#ffd7c1'), sheenRoughness: 0.6 });
  root.add(mesh(geo, mat));
  root.add(makeStem([[0.0, 0.82, 0.0], [0.02, 0.97, 0.01], [0.09, 1.12, 0.02]], 0.055, '#65401f'));
  leafAt(root, new V3(0.02, 0.88, 0.01), new V3(0.78, 0.42, 0.2), { length: 0.62, width: 0.29, vein: true, colorBase: '#3b752c', colorTip: '#a4c448', curl: 0.18, roll: 0.35 });
  leafAt(root, new V3(-0.01, 0.86, 0.01), new V3(-0.5, 0.72, 0.3), { length: 0.4, width: 0.2, colorBase: '#427c2f', colorTip: '#8cb740', curl: 0.14, roll: -0.4 });
  root.rotation.y = 0.55; root.rotation.z = 0.04;
  return { root };
}

/* ── 🥑 牛油果 ───────────────────────────────────────────── */
function pearShape(scale = 1) {
  const s = new THREE.Shape(); const W = 0.76 * scale, H = 0.95 * scale;
  s.moveTo(0, -H * 1.08);
  s.bezierCurveTo(W * 0.52, -H * 0.96, W * 1.05, -H * 0.4, W * 0.98, -H * 0.1);
  s.bezierCurveTo(W * 0.97, H * 0.2, W * 0.68, H * 0.62, W * 0.42, H * 0.88);
  s.bezierCurveTo(W * 0.26, H * 1.07, W * 0.1, H * 1.14, 0, H * 1.15);
  s.bezierCurveTo(-W * 0.1, H * 1.14, -W * 0.26, H * 1.07, -W * 0.42, H * 0.88);
  s.bezierCurveTo(-W * 0.68, H * 0.62, -W * 0.97, H * 0.2, -W * 0.98, -H * 0.1);
  s.bezierCurveTo(-W * 1.05, -H * 0.4, -W * 0.52, -H * 0.96, 0, -H * 1.08);
  return s;
}

export function makeAvocado() {
  const root = new THREE.Group();
  const shape = pearShape(1);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.32, steps: 1, bevelEnabled: true, bevelThickness: 0.24, bevelSize: 0.15, bevelSegments: 8, curveSegments: 44 });
  geo.computeBoundingBox(); const bb = geo.boundingBox; const cz = (bb.min.z + bb.max.z) / 2; const frontZ = (bb.max.z - bb.min.z) / 2; geo.translate(0, 0, -cz);
  const skinMat = new THREE.MeshPhysicalMaterial({ color: C('#334a22'), bumpMap: bumpCrunch(), bumpScale: 0.055, roughness: 0.54, clearcoat: 0.2, clearcoatRoughness: 0.45, sheen: 0.25, sheenColor: C('#8b9852'), sheenRoughness: 0.7 });
  root.add(mesh(geo, skinMat));
  const face = new THREE.ShapeGeometry(pearShape(0.86), 48);
  const cCore = C('#f0e89b'), cMidA = C('#d2dc74'), cMidB = C('#98be50'), cEdge = C('#557a32');
  colorize(face, (x, y, z, i, out) => {
    const d = Math.hypot(x / 0.53, (y + 0.05) / 0.74);
    if (d < 0.72) out.copy(cCore).lerp(cMidA, smoothstep(0.1, 0.72, d)); else if (d < 1.22) out.copy(cMidA).lerp(cMidB, smoothstep(0.72, 1.22, d)); else out.copy(cMidB).lerp(cEdge, smoothstep(1.22, 1.95, d));
    out.multiplyScalar(0.9 + 0.1 * Math.sin(Math.atan2(z, x) * 18)); return out;
  });
  const faceMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.46, clearcoat: 0.22, clearcoatRoughness: 0.4 });
  const faceMesh = mesh(face, faceMat); faceMesh.position.z = frontZ + 0.012; root.add(faceMesh);
  const pit = mesh(new THREE.SphereGeometry(0.31, 40, 28), new THREE.MeshPhysicalMaterial({ color: C('#7e4a24'), bumpMap: bumpCrunch(), bumpScale: 0.05, roughness: 0.42, clearcoat: 0.32, clearcoatRoughness: 0.35 }));
  pit.scale.set(0.92, 1.03, 0.5); pit.position.set(0.015, -0.07, frontZ + 0.085); root.add(pit);
  const depression = mesh(new THREE.TorusGeometry(0.332, 0.032, 8, 48), new THREE.MeshStandardMaterial({ color: '#c8d36a', roughness: 0.55 }));
  depression.position.copy(pit.position); depression.position.z -= 0.025; depression.scale.set(0.93, 1.04, 0.7); root.add(depression);
  root.rotation.y = 0.13; root.rotation.x = -0.04;
  return { root };
}

/* ── 火龙果 ─────────────────────────────────────────────── */
export function makeDragonfruit() {
  const root = new THREE.Group();
  const geo = new THREE.SphereGeometry(1, 68, 48);
  deform(geo, (v) => { v.x *= 0.82 * (1 - 0.07 * Math.abs(v.y)); v.y *= 1.06; v.z *= 0.82 * (1 - 0.07 * Math.abs(v.y)); });
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: C('#ef2b76'), roughness: 0.32, clearcoat: 0.36, clearcoatRoughness: 0.3, sheen: 0.28, sheenColor: C('#ff9fc5'), sheenRoughness: 0.6 });
  root.add(mesh(geo, bodyMat));
  const rng = seeded(22); const total = 19;
  for (let i = 0; i < total; i++) {
    const yN = 1 - (i + 0.5) * 2 / total; const rad = Math.sqrt(Math.max(0, 1 - yN * yN)); const theta = i * 2.399963;
    const nx = Math.cos(theta) * rad, nz = Math.sin(theta) * rad;
    const pos = new V3(nx * 0.84, yN * 1.07, nz * 0.84);
    const dir = new V3(nx * 0.75, yN * 0.75 + 0.3, nz * 0.75);
    const len = between(rng, 0.55, 0.86);
    const leaf = makeLeaf({ length: len, width: between(rng, 0.22, 0.34), colorBase: '#e63982', colorTip: '#a8c74b', fold: 0.34, curl: 0.28, roughness: 0.45, clearcoat: 0.3 });
    leaf.position.copy(pos).addScaledVector(new V3(nx, yN, nz).normalize(), -0.07);
    orientY(leaf, dir, between(rng, -0.65, 0.65));
    leaf.rotateX(between(rng, -0.2, 0.28));
    root.add(leaf);
  }
  root.add(makeStem([[0.0, 1.0, 0.0], [0.02, 1.17, 0.02], [-0.05, 1.3, 0.0]], 0.055, '#6d7f38', { roughness: 0.8 }));
  root.rotation.y = 0.26;
  return { root };
}

/* ── 🍇 葡萄串 ───────────────────────────────────────────── */
export function makeGrapes() {
  const root = new THREE.Group();
  const rng = seeded(31);
  const layers = [
    { y: 0.93, n: 1, R: 0.04 }, { y: 0.68, n: 5, R: 0.43 }, { y: 0.42, n: 7, R: 0.6 }, { y: 0.15, n: 9, R: 0.65 },
    { y: -0.12, n: 8, R: 0.62 }, { y: -0.38, n: 7, R: 0.53 }, { y: -0.62, n: 5, R: 0.4 }, { y: -0.83, n: 3, R: 0.24 }, { y: -1.0, n: 1, R: 0.02 },
  ];
  const positions = []; const colors = [];
  const palette = ['#602a82', '#743d96', '#512c74', '#8b55a4', '#4a2a6a', '#6b3690', '#794899'].map(C);
  layers.forEach((layer, li) => {
    for (let k = 0; k < layer.n; k++) {
      const a = (k / layer.n) * TAU + li * 0.86; const rr = layer.n === 1 ? 0 : layer.R * Math.sqrt((k + 0.28 + rng() * 0.35) / layer.n);
      positions.push(new V3(Math.cos(a) * rr + between(rng, -0.035, 0.035), layer.y + between(rng, -0.04, 0.04), Math.sin(a) * rr * 0.84 + between(rng, -0.03, 0.03)));
      colors.push(palette[Math.floor(rng() * palette.length)].clone().multiplyScalar(between(rng, 0.82, 1.12)));
    }
  });
  const geo = new THREE.SphereGeometry(1, 22, 16);
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.3, clearcoat: 0.48, clearcoatRoughness: 0.25, sheen: 0.6, sheenColor: C('#d4c7e3'), sheenRoughness: 0.8 });
  const inst = new THREE.InstancedMesh(geo, mat, positions.length);
  const dummy = new THREE.Object3D();
  positions.forEach((p, i) => { const s = between(rng, 0.265, 0.36); dummy.position.copy(p); dummy.scale.set(s, s * between(rng, 0.95, 1.09), s); dummy.rotation.set(rng() * 3, rng() * 3, rng() * 3); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix); inst.setColorAt(i, colors[i]); });
  inst.instanceMatrix.needsUpdate = true; if (inst.instanceColor) inst.instanceColor.needsUpdate = true; inst.castShadow = true; inst.receiveShadow = true;
  root.add(inst);
  root.add(makeStem([[0.02, 0.98, 0.0], [0.02, 1.26, 0.01], [0.09, 1.45, 0.02], [0.3, 1.55, 0.03]], 0.048, '#6c4f2d', { roughness: 0.82 }));
  root.add(makeStem([[0.06, 1.25, 0.02], [0.25, 1.32, 0.1], [0.5, 1.26, 0.16], [0.56, 1.38, 0.12]], 0.018, '#728140'));
  leafAt(root, new V3(0.11, 1.34, 0.02), new V3(0.8, 0.28, 0.35), { length: 0.6, width: 0.3, vein: true, colorBase: '#42792d', colorTip: '#a2c44b', curl: 0.18, fold: 0.32, roll: 0.3 });
  leafAt(root, new V3(0.04, 1.22, 0.0), new V3(-0.55, 0.45, 0.45), { length: 0.4, width: 0.22, colorBase: '#457b2d', colorTip: '#8eb841', curl: 0.12, roll: -0.5 });
  root.rotation.y = 0.28; root.rotation.z = -0.04;
  return { root };
}

/* ── 🥭 芒果 ─────────────────────────────────────────────── */
export function makeMango() {
  const root = new THREE.Group();
  const geo = new THREE.SphereGeometry(1, 72, 52);
  deform(geo, (v) => {
    const ny = v.y; v.x *= 0.83; v.z *= 0.78; v.y *= 1.1; v.x += 0.15 * v.y * v.y - 0.045;
    v.y += 0.04 * Math.sin(ny * 2.1); v.z += 0.025 * ny;
  });
  const cBase = C('#ffb21a'), cBlush = C('#f14a2e'), cGold = C('#ffd14e'), cGreen = C('#90ad31');
  colorize(geo, (x, y, z, i, out) => {
    out.copy(cBase).lerp(cGold, smoothstep(-0.2, 0.7, y));
    out.lerp(cBlush, smoothstep(0.08, 0.78, x) * (0.55 + 0.35 * smoothstep(0.0, 0.7, y)));
    out.lerp(cGreen, smoothstep(-0.45, -1.0, y) * 0.46);
    out.multiplyScalar(0.9 + 0.1 * smoothstep(-0.5, 0.8, y)); return out;
  });
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, bumpMap: bumpFuzz(), bumpScale: 0.022, roughness: 0.36, clearcoat: 0.42, clearcoatRoughness: 0.32, sheen: 0.25, sheenColor: C('#ffe3b2'), sheenRoughness: 0.65 });
  root.add(mesh(geo, mat));
  root.add(makeStem([[0.05, 1.02, 0.0], [0.08, 1.16, 0.01], [0.15, 1.25, 0.02]], 0.042, '#67502e'));
  leafAt(root, new V3(0.08, 1.12, 0.01), new V3(0.82, 0.4, 0.22), { length: 0.6, width: 0.27, vein: true, colorBase: '#39742c', colorTip: '#a1c347', curl: 0.19, roll: 0.35 });
  leafAt(root, new V3(0.02, 1.02, 0.01), new V3(-0.42, 0.68, 0.32), { length: 0.42, width: 0.21, colorBase: '#40792c', colorTip: '#8cb63e', curl: 0.14, roll: -0.25 });
  root.rotation.z = 0.22; root.rotation.y = -0.3;
  return { root };
}

/* ── 🥝 猕猴桃 ───────────────────────────────────────────── */
export function makeKiwi() {
  const root = new THREE.Group();
  const shape = new THREE.Shape(); shape.absellipse(0, 0, 0.72, 1.0, 0, TAU, false, 0);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.35, steps: 1, bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.19, bevelSegments: 8, curveSegments: 60 });
  geo.computeBoundingBox(); const bb = geo.boundingBox; const zc = (bb.min.z + bb.max.z) / 2; const frontZ = (bb.max.z - bb.min.z) / 2; geo.translate(0, 0, -zc);
  const skin = new THREE.MeshPhysicalMaterial({ color: C('#7a593a'), bumpMap: bumpFuzz(), bumpScale: 0.085, roughness: 0.7, clearcoat: 0.08, sheen: 0.5, sheenColor: C('#d2bd93'), sheenRoughness: 0.9 });
  root.add(mesh(geo, skin));
  const faceGeo = new THREE.CircleGeometry(1, 80); faceGeo.scale(0.72 * 0.86, 1.0 * 0.86, 1);
  const faceMat = new THREE.MeshPhysicalMaterial({ map: mapKiwi(), roughness: 0.4, clearcoat: 0.25, clearcoatRoughness: 0.35 });
  const face = mesh(faceGeo, faceMat); face.position.z = frontZ + 0.012; root.add(face);
  root.rotation.y = 0.14; root.rotation.x = -0.03;
  return { root };
}

/* ── 榴莲 ───────────────────────────────────────────────── */
export function makeDurian() {
  const root = new THREE.Group();
  const geo = new THREE.SphereGeometry(1, 72, 52);
  deform(geo, (v) => { const t = Math.abs(v.y); v.x *= 0.91 * (1 - 0.08 * t); v.z *= 0.91 * (1 - 0.08 * t); v.y *= 1.15; });
  const cA = C('#6f812d'), cB = C('#a7ae47'), cC = C('#c2b665');
  colorize(geo, (x, y, z, i, out) => { out.copy(cA).lerp(cB, smoothstep(-0.9, 0.8, y)); out.lerp(cC, 0.15 * Math.sin(x * 7 + z * 5)); return out; });
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, bumpMap: bumpCrunch(), bumpScale: 0.09, roughness: 0.56, clearcoat: 0.14, clearcoatRoughness: 0.5, sheen: 0.22, sheenColor: C('#dfdb9c'), sheenRoughness: 0.7 });
  root.add(mesh(geo, mat));
  const spikeGeo = new THREE.ConeGeometry(0.12, 0.43, 5, 1);
  spikeGeo.translate(0, 0.215, 0);
  colorize(spikeGeo, (x, y, z, i, out) => { const t = clamp((y + 0.0) / 0.43); out.setRGB(1, 1, 1).multiplyScalar(lerp(0.72, 1.06, t)); return out; });
  spikeGeo.computeVertexNormals();
  const spikeMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.55, clearcoat: 0.12, clearcoatRoughness: 0.5 });
  const rng = seeded(77); const total = 152;
  const spikes = new THREE.InstancedMesh(spikeGeo, spikeMat, total);
  const dummy = new THREE.Object3D(); const palette = ['#8a9c3e', '#9fa747', '#b4aa54', '#7e8e38', '#a5ac4e'].map(C);
  for (let i = 0; i < total; i++) {
    const yy = 1 - (i + 0.5) * 2 / total; const rr = Math.sqrt(Math.max(0, 1 - yy * yy)); const theta = i * 2.399963;
    const nx = Math.cos(theta) * rr, nz = Math.sin(theta) * rr;
    const n = new V3(nx / 0.91, yy / 1.15, nz / 0.91).normalize();
    const sx = between(rng, 0.82, 1.28), sz = between(rng, 0.82, 1.25), sy = between(rng, 0.78, 1.42);
    const surf = new V3(nx * 0.91, yy * 1.15, nz * 0.91);
    const dir = n.clone().multiplyScalar(0.86).add(new V3(nx, yy, nz).normalize().multiplyScalar(0.14)).normalize();
    dummy.position.copy(surf).addScaledVector(dir, 0.2 * sy);
    dummy.quaternion.setFromUnitVectors(new V3(0, 1, 0), dir); dummy.scale.set(sx, sy, sz); dummy.updateMatrix();
    spikes.setMatrixAt(i, dummy.matrix); spikes.setColorAt(i, palette[Math.floor(rng() * palette.length)].clone().multiplyScalar(between(rng, 0.85, 1.15)));
  }
  spikes.instanceMatrix.needsUpdate = true; if (spikes.instanceColor) spikes.instanceColor.needsUpdate = true; spikes.castShadow = true; spikes.receiveShadow = true; root.add(spikes);
  root.add(makeStem([[0.0, 1.05, 0.0], [0.0, 1.25, 0.01], [0.08, 1.43, 0.02], [0.24, 1.52, 0.0]], 0.095, '#655d30', { roughness: 0.86, segments: 20 }));
  const cut = mesh(new THREE.TorusGeometry(0.098, 0.018, 8, 28), new THREE.MeshStandardMaterial({ color: '#918550', roughness: 0.68 }));
  cut.rotation.x = Math.PI / 2; cut.position.set(0.0, 1.26, 0.012); root.add(cut);
  root.rotation.y = 0.4;
  return { root };
}

/* ── 🍅 番茄 ─────────────────────────────────────────────── */
export function makeTomato() {
  const root = new THREE.Group();
  const geo = new THREE.SphereGeometry(1, 76, 52);
  deform(geo, (v) => {
    const a = Math.atan2(v.z, v.x); const lobe = 1 - 0.052 * Math.pow(0.5 + 0.5 * Math.cos(a * 5 + 0.4), 4) * smoothstep(-0.75, 0.6, v.y);
    v.x *= 1.04 * lobe; v.z *= 1.0 * lobe; v.y *= 0.9;
    const dent = Math.exp(-(v.x * v.x + v.z * v.z) / 0.09) * smoothstep(0.35, 0.9, v.y); v.y -= 0.12 * dent;
    const dentB = Math.exp(-(v.x * v.x + v.z * v.z) / 0.1) * smoothstep(0.35, 0.9, -v.y); v.y += 0.055 * dentB;
  });
  const cTop = C('#ff5a3f'), cMid = C('#e83426'), cBot = C('#bd2620'), cRaw = C('#ecc04c');
  colorize(geo, (x, y, z, i, out) => { out.copy(cBot).lerp(cMid, smoothstep(-0.85, 0.05, y)).lerp(cTop, smoothstep(0.1, 0.75, y) * 0.72); out.lerp(cRaw, Math.exp(-Math.pow(y - 0.55, 2) / 0.07) * 0.17); return out; });
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, bumpMap: bumpSkin(), bumpScale: 0.022, roughness: 0.25, clearcoat: 0.53, clearcoatRoughness: 0.17, sheen: 0.14, sheenColor: C('#ffab95'), sheenRoughness: 0.55 });
  root.add(mesh(geo, mat));
  const crown = makeCalyx({ count: 6, length: 0.46, width: 0.23, radius: 0.06, lift: 0.16, droop: 0.18, seed: 33, stem: true, leafOpts: { fold: 0.55, curl: -0.12, colorBase: '#3e742d', colorTip: '#9fbe46' } });
  crown.position.y = 0.815; root.add(crown);
  root.rotation.y = 0.46; root.rotation.z = -0.03;
  return { root };
}

/* ── 🫐 蓝莓 ─────────────────────────────────────────────── */
export function makeBlueberry() {
  const root = new THREE.Group(); const rng = seeded(61);
  const spots = [[0, 0.04, 0.0]];
  for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + 0.2; spots.push([Math.cos(a) * 0.57, 0.02 + between(rng, -0.02, 0.04), Math.sin(a) * 0.5]); }
  for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + 0.64; spots.push([Math.cos(a) * 0.31, 0.47 + between(rng, -0.03, 0.03), Math.sin(a) * 0.29]); }
  spots.push([-0.1, 0.86, 0.03], [0.14, 0.9, -0.07]);
  const palette = ['#344077', '#3c4988', '#2d376a', '#4b5593', '#343c72', '#56609d'].map(C);
  const geo = new THREE.SphereGeometry(1, 26, 19);
  const crownGeo = new THREE.TorusGeometry(0.105, 0.032, 5, 5); crownGeo.rotateX(Math.PI / 2);
  const crownMat = new THREE.MeshStandardMaterial({ color: '#66688d', roughness: 0.62 });
  const innerMat = new THREE.MeshStandardMaterial({ color: '#232746', roughness: 0.78 });
  spots.forEach((p, bi) => {
    const r = bi === 0 ? 0.41 : between(rng, 0.3, 0.385) * (bi > 6 ? 0.9 : 1);
    const c = palette[Math.floor(rng() * palette.length)].clone().multiplyScalar(between(rng, 0.86, 1.13));
    const gm = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.52, clearcoat: 0.22, clearcoatRoughness: 0.42, sheen: 0.68, sheenColor: C('#b7c4f0'), sheenRoughness: 0.82 });
    const g = new THREE.Group(); const b = mesh(geo, gm); b.scale.set(r, r * 0.9, r); g.add(b);
    const crown = mesh(crownGeo, crownMat); crown.position.y = r * 0.855; crown.scale.setScalar(r / 0.34); crown.rotation.y = rng() * 2; g.add(crown);
    const dent = mesh(new THREE.CircleGeometry(0.075, 12), innerMat); dent.rotation.x = -Math.PI / 2; dent.position.y = r * 0.86; dent.scale.setScalar(r / 0.34); g.add(dent);
    g.position.set(p[0] + between(rng, -0.03, 0.03), p[1] + r * 0.76, p[2] + between(rng, -0.03, 0.03)); g.rotation.set(between(rng, -0.2, 0.2), rng() * 4, between(rng, -0.18, 0.18)); root.add(g);
  });
  root.add(makeStem([[0.0, 0.9, -0.06], [0.08, 1.16, -0.04], [0.22, 1.27, 0.0]], 0.032, '#6a5232'));
  leafAt(root, new V3(0.05, 1.04, -0.02), new V3(0.86, 0.3, 0.25), { length: 0.56, width: 0.28, vein: true, colorBase: '#3e792e', colorTip: '#9cc345', curl: 0.2, roll: 0.3 });
  leafAt(root, new V3(0.02, 1.02, -0.02), new V3(-0.5, 0.52, 0.4), { length: 0.38, width: 0.2, colorBase: '#417b2f', colorTip: '#87b240', curl: 0.12, roll: -0.3 });
  root.rotation.y = 0.26;
  return { root };
}

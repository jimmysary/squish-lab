import * as THREE from 'three';
import { TAU, seeded, between, clamp, lerp, smoothstep, deform, colorize, mesh, makeLeaf, makeStem, orientY } from './utils.js';
import { mapDuckEgg, mapTeaEgg, mapQuailEgg, mapRamenEgg, mapWood, mapCheeseCrust, mapSteak, mapSausage, mapBacon, bumpCrunch, bumpMeat, bumpSkin } from './textures.js';

const V3 = THREE.Vector3;
const C = (hex) => new THREE.Color(hex);

function leafAt(parent, pos, dir, opts = {}) { const leaf = makeLeaf(opts); leaf.position.copy(pos); orientY(leaf, dir, opts.roll || 0); parent.add(leaf); return leaf; }

/* ── 蛋蛋家族 ───────────────────────────────────────────── */
function eggGeometry(rx = 0.86, ry = 1.14) {
  const geo = new THREE.SphereGeometry(1, 68, 52);
  deform(geo, (v) => {
    const ny = v.y;
    const taper = 1 - 0.15 * Math.pow(Math.max(0, ny), 1.6) - 0.025 * Math.pow(Math.max(0, -ny), 2);
    v.x = v.x * rx * taper; v.z = v.z * rx * taper; v.y = ny * ry;
  });
  return geo;
}

export function makeEgg() {
  const root = new THREE.Group();
  const geo = eggGeometry(0.85, 1.13);
  const mat = new THREE.MeshPhysicalMaterial({ color: C('#fff8ea'), roughness: 0.28, clearcoat: 0.5, clearcoatRoughness: 0.22, sheen: 0.42, sheenColor: C('#fff5da'), sheenRoughness: 0.8, bumpMap: bumpSkin(), bumpScale: 0.012 });
  root.add(mesh(geo, mat));
  root.rotation.set(-0.08, 0.42, -0.16);
  return { root };
}

export function makeDuckEgg() {
  const root = new THREE.Group();
  const geo = eggGeometry(0.86, 1.17);
  const mat = new THREE.MeshPhysicalMaterial({ map: mapDuckEgg(), roughness: 0.36, clearcoat: 0.3, clearcoatRoughness: 0.3, sheen: 0.35, sheenColor: C('#e2fff3'), sheenRoughness: 0.72, bumpMap: bumpSkin(), bumpScale: 0.018 });
  root.add(mesh(geo, mat));
  root.rotation.set(0.04, -0.36, 0.18);
  return { root };
}

export function makeTeaEgg() {
  const root = new THREE.Group();
  const geo = eggGeometry(0.87, 1.13);
  const mat = new THREE.MeshPhysicalMaterial({ map: mapTeaEgg(), roughness: 0.29, clearcoat: 0.46, clearcoatRoughness: 0.24, sheen: 0.2, sheenColor: C('#edcba5'), sheenRoughness: 0.7, bumpMap: bumpSkin(), bumpScale: 0.02 });
  root.add(mesh(geo, mat));
  root.rotation.set(-0.05, 0.66, 0.2);
  return { root };
}

export function makeRamenEgg() {
  const root = new THREE.Group();
  const shape = new THREE.Shape(); shape.absellipse(0, 0, 0.7, 0.97, 0, TAU, false, 0);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.34, steps: 1, bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.19, bevelSegments: 8, curveSegments: 56 });
  geo.computeBoundingBox(); const bb = geo.boundingBox; const zc = (bb.min.z + bb.max.z) / 2; const frontZ = (bb.max.z - bb.min.z) / 2; geo.translate(0, 0, -zc);
  const whiteMat = new THREE.MeshPhysicalMaterial({ color: C('#fff6e4'), roughness: 0.3, clearcoat: 0.38, clearcoatRoughness: 0.26, sheen: 0.4, sheenColor: C('#fff0d0'), sheenRoughness: 0.8 });
  root.add(mesh(geo, whiteMat));
  const faceGeo = new THREE.CircleGeometry(1, 80); faceGeo.scale(0.7 * 0.9, 0.97 * 0.9, 1);
  const faceMat = new THREE.MeshPhysicalMaterial({ map: mapRamenEgg(), roughness: 0.25, clearcoat: 0.56, clearcoatRoughness: 0.2, emissive: C('#f8a329'), emissiveMap: mapRamenEgg(), emissiveIntensity: 0.07 });
  const face = mesh(faceGeo, faceMat); face.position.z = frontZ + 0.012; root.add(face);
  const rim = mesh(new THREE.TorusGeometry(0.62, 0.015, 6, 72), new THREE.MeshStandardMaterial({ color: '#f1e7d1', roughness: 0.45 })); rim.position.z = frontZ + 0.02; rim.scale.set(0.92, 1.17, 0.8); root.add(rim);
  root.rotation.set(-0.05, 0.15, 0.05);
  return { root };
}

export function makeQuailEggs() {
  const root = new THREE.Group(); const rng = seeded(16);
  const geo = eggGeometry(0.31, 0.42);
  const mat = new THREE.MeshPhysicalMaterial({ map: mapQuailEgg(), roughness: 0.4, clearcoat: 0.32, clearcoatRoughness: 0.32, sheen: 0.3, sheenColor: C('#f7e7c7'), sheenRoughness: 0.75, bumpMap: bumpSkin(), bumpScale: 0.026 });
  for (let i = 0; i < 10; i++) {
    const arc = new THREE.TorusGeometry(0.63 + i * 0.012, 0.036 + (i % 3) * 0.008, 6, 42, Math.PI * (1.1 + (i % 4) * 0.18));
    const straw = mesh(arc, new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(0.09 + rng() * 0.025, 0.42, 0.43 + rng() * 0.16), roughness: 0.85 }));
    straw.rotation.x = Math.PI / 2 + between(rng, -0.09, 0.09); straw.rotation.z = rng() * TAU; straw.position.y = 0.05 + i * 0.02; straw.scale.z = 0.88; root.add(straw);
  }
  const positions = [[0, 0.34, 0], [0.39, 0.31, 0.14], [-0.36, 0.32, 0.21], [0.12, 0.33, -0.38], [-0.19, 0.33, -0.36], [0.19, 0.77, 0.03], [-0.21, 0.76, 0.08], [0.01, 1.16, -0.04]];
  positions.forEach((p, i) => { const egg = mesh(geo, mat); egg.position.set(p[0] + between(rng, -0.035, 0.035), p[1], p[2] + between(rng, -0.035, 0.035)); egg.rotation.set(between(rng, -0.38, 0.38), rng() * TAU, between(rng, -0.42, 0.42)); const s = between(rng, 0.9, 1.09); egg.scale.setScalar(s); root.add(egg); });
  root.rotation.y = 0.25;
  return { root };
}

/* ── 🍗 脆皮鸡腿 ─────────────────────────────────────────── */
export function makeDrumstick() {
  const root = new THREE.Group();
  const profile = []; const N = 44;
  for (let i = 0; i <= N; i++) {
    const t = i / N; const s = Math.max(0.001, Math.sin(Math.PI * clamp(t, 0.001, 0.999)));
    const r = Math.pow(s, 0.6) * (0.84 - 0.11 * t) + 0.018 * Math.sin(t * 18);
    profile.push(new THREE.Vector2(i === N ? 0 : Math.max(0.012, r), 0.06 + 1.28 * t));
  }
  const meatGeo = new THREE.LatheGeometry(profile, 64);
  const meatMat = new THREE.MeshPhysicalMaterial({ color: C('#d7b28d'), map: mapCheeseCrust(), bumpMap: bumpCrunch(), bumpScale: 0.16, roughness: 0.48, clearcoat: 0.09, clearcoatRoughness: 0.55, sheen: 0.25, sheenColor: C('#ffdb9e'), sheenRoughness: 0.65 });
  const meat = mesh(meatGeo, meatMat); root.add(meat);
  const boneMat = new THREE.MeshPhysicalMaterial({ color: C('#f3e8d0'), roughness: 0.36, clearcoat: 0.28, clearcoatRoughness: 0.3 });
  const bone = mesh(new THREE.CylinderGeometry(0.094, 0.12, 0.84, 20, 1), boneMat); bone.position.y = -0.22; root.add(bone);
  const knobGeo = new THREE.SphereGeometry(0.16, 24, 18);
  for (const dx of [-0.108, 0.108]) { const k = mesh(knobGeo, boneMat); k.position.set(dx, -0.61, 0); k.scale.set(1, 1.2, 1.05); root.add(k); }
  const knobJoin = mesh(new THREE.SphereGeometry(0.14, 20, 16), boneMat); knobJoin.position.set(0, -0.585, 0); root.add(knobJoin);
  const rng = seeded(44);
  const crustGeo = new THREE.IcosahedronGeometry(1, 0);
  const crustA = new THREE.MeshStandardMaterial({ color: '#b47731', roughness: 0.68, flatShading: true });
  const crustB = new THREE.MeshStandardMaterial({ color: '#dfa358', roughness: 0.62, flatShading: true });
  for (let i = 0; i < 46; i++) {
    const t = between(rng, 0.1, 0.96); const y = 0.06 + 1.28 * t; const s = Math.max(0.001, Math.sin(Math.PI * t)); const rad = Math.pow(s, 0.6) * (0.84 - 0.11 * t); if (rad < 0.08) continue;
    const a = rng() * TAU; const sz = between(rng, 0.045, 0.105); const fl = mesh(crustGeo, i % 3 === 0 ? crustA : crustB); fl.position.set(Math.cos(a) * (rad - 0.008), y + between(rng, -0.02, 0.02), Math.sin(a) * (rad - 0.008)); fl.scale.set(sz * between(rng, 0.75, 1.2), sz * between(rng, 0.55, 0.95), sz * between(rng, 0.75, 1.2)); fl.rotation.set(rng() * 6, rng() * 6, rng() * 6); root.add(fl);
  }
  const herbMat = new THREE.MeshStandardMaterial({ color: '#6f8c3c', roughness: 0.6 });
  const herbGeo = new THREE.BoxGeometry(1, 1, 1);
  for (let i = 0; i < 22; i++) {
    const t = between(rng, 0.18, 0.9); const y = 0.06 + 1.28 * t; const s = Math.max(0.001, Math.sin(Math.PI * t)); const rad = Math.pow(s, 0.6) * (0.84 - 0.11 * t);
    const a = rng() * TAU; const h = mesh(herbGeo, herbMat); h.position.set(Math.cos(a) * (rad + 0.008), y + between(rng, -0.03, 0.03), Math.sin(a) * (rad + 0.008)); h.scale.set(between(rng, 0.025, 0.06), 0.018, between(rng, 0.025, 0.06)); h.rotation.set(rng() * 3, rng() * 3, rng() * 3); root.add(h);
  }
  root.rotation.set(0.05, 0.35, -0.47);
  return { root };
}

/* ── 🥩 雪花牛排 ─────────────────────────────────────────── */
function steakShape(scale = 1) {
  const s = new THREE.Shape(); const n = 110;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU; const r = 1 + 0.115 * Math.sin(3 * a + 0.7) + 0.06 * Math.sin(5 * a + 1.4) + 0.035 * Math.sin(9 * a + 2.1);
    const x = Math.cos(a) * r * 0.93 * scale; const y = Math.sin(a) * r * 0.75 * scale;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  s.closePath(); return s;
}
function fitUV(geo) {
  geo.computeBoundingBox(); const bb = geo.boundingBox; const p = geo.attributes.position; const uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - bb.min.x) / (bb.max.x - bb.min.x), (p.getY(i) - bb.min.y) / (bb.max.y - bb.min.y));
  uv.needsUpdate = true; return geo;
}
export function makeSteak() {
  const root = new THREE.Group();
  const bodyShape = steakShape(1);
  const geo = new THREE.ExtrudeGeometry(bodyShape, { depth: 0.28, steps: 1, bevelEnabled: true, bevelThickness: 0.16, bevelSize: 0.15, bevelSegments: 6, curveSegments: 14 });
  geo.computeBoundingBox(); const bb = geo.boundingBox; const zc = (bb.min.z + bb.max.z) / 2; const frontZ = (bb.max.z - bb.min.z) / 2; geo.translate(0, 0, -zc);
  const fatMat = new THREE.MeshPhysicalMaterial({ color: C('#f0cdb0'), roughness: 0.36, clearcoat: 0.33, clearcoatRoughness: 0.35, sheen: 0.35, sheenColor: C('#fff3dd'), sheenRoughness: 0.6 });
  root.add(mesh(geo, fatMat));
  const face = fitUV(new THREE.ShapeGeometry(steakShape(0.955), 16));
  const faceMat = new THREE.MeshPhysicalMaterial({ map: mapSteak(), roughness: 0.25, clearcoat: 0.58, clearcoatRoughness: 0.2, sheen: 0.15, sheenColor: C('#ffd4c2'), sheenRoughness: 0.5 });
  const top = mesh(face, faceMat); top.position.z = frontZ + 0.012; root.add(top);
  const topZ = frontZ + 0.075; const rng = seeded(51);
  const sprig = new THREE.Group();
  const stem = makeStem([[-0.72, -0.45, topZ], [-0.35, -0.15, topZ + 0.02], [0.08, 0.28, topZ + 0.01], [0.42, 0.56, topZ + 0.015]], 0.022, '#47612e', { roughness: 0.6 }); sprig.add(stem);
  for (let i = 0; i < 13; i++) { const t = i / 13; const x = lerp(-0.72, 0.42, t) + between(rng, -0.03, 0.03); const y = lerp(-0.45, 0.56, t) + between(rng, -0.02, 0.02); const side = i % 2 === 0 ? 1 : -1; const leaf = makeLeaf({ length: between(rng, 0.2, 0.33), width: 0.06, colorBase: '#3b5a2b', colorTip: '#7ea44a', curl: 0.05, fold: 0.1 }); leaf.position.set(x, y, topZ + 0.025); orientY(leaf, new V3(side * 0.7, 0.62, 0.3), side * 0.2); sprig.add(leaf); }
  root.add(sprig);
  const pepperMat = new THREE.MeshStandardMaterial({ color: '#2a2019', roughness: 0.52 });
  for (let i = 0; i < 6; i++) { const p = mesh(new THREE.SphereGeometry(0.037, 10, 8), pepperMat); p.position.set(between(rng, -0.55, 0.6), between(rng, -0.35, 0.38), topZ + 0.015); p.scale.y = 0.82; root.add(p); }
  root.rotation.set(-0.1, 0.14, -0.04);
  return { root };
}

/* ── 烤肠 ───────────────────────────────────────────────── */
function taperedTube(curve, TS, RS, radiusFn) {
  const frames = curve.computeFrenetFrames(TS, false); const pos = [], uv = [], idx = [];
  for (let i = 0; i <= TS; i++) {
    const t = i / TS; const P = curve.getPointAt(t); const N = frames.normals[i], B = frames.binormals[i]; const rad = radiusFn(t);
    for (let j = 0; j <= RS; j++) {
      const a = (j / RS) * TAU; const cx = Math.cos(a), sy = Math.sin(a);
      pos.push(P.x + rad * (cx * N.x + sy * B.x), P.y + rad * (cx * N.y + sy * B.y), P.z + rad * (cx * N.z + sy * B.z)); uv.push(t, j / RS);
    }
  }
  for (let i = 0; i < TS; i++) for (let j = 0; j < RS; j++) { const a = i * (RS + 1) + j, b = a + RS + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); return geo;
}
export function makeSausage() {
  const root = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([new V3(-0.96, -0.5, 0.0), new V3(-0.66, -0.62, 0.08), new V3(-0.3, -0.42, 0.14), new V3(0.02, -0.12, 0.12), new V3(0.34, 0.16, 0.05), new V3(0.66, 0.4, -0.02), new V3(0.98, 0.68, -0.05)]);
  const geo = taperedTube(curve, 72, 24, (t) => { const s = Math.max(0.0001, Math.sin(Math.PI * clamp(t, 0.0005, 0.9995))); return 0.31 * Math.pow(s, 0.24) * (1 + 0.045 * Math.sin(t * 13.5)); });
  const mat = new THREE.MeshPhysicalMaterial({ map: mapSausage(), bumpMap: bumpMeat(), bumpScale: 0.035, roughness: 0.32, clearcoat: 0.5, clearcoatRoughness: 0.22, sheen: 0.2, sheenColor: C('#ffc399'), sheenRoughness: 0.55 });
  root.add(mesh(geo, mat));
  const end = curve.getPointAt(0.985); const tan = curve.getTangentAt(0.985).normalize();
  const skewerMat = new THREE.MeshStandardMaterial({ color: '#dcc18c', roughness: 0.78, map: mapWood() });
  const skewer = mesh(new THREE.CylinderGeometry(0.028, 0.036, 1.0, 12, 1), skewerMat);
  skewer.position.copy(end).addScaledVector(tan, 0.46); skewer.quaternion.setFromUnitVectors(new V3(0, 1, 0), tan); root.add(skewer);
  const tip = mesh(new THREE.SphereGeometry(0.032, 10, 8), skewerMat); tip.position.copy(end).addScaledVector(tan, 0.96); tip.scale.y = 1.5; root.add(tip);
  root.rotation.set(-0.05, 0.22, 0.05);
  return { root };
}

/* ── 爆汁牛肉丸 ─────────────────────────────────────────── */
export function makeMeatball() {
  const root = new THREE.Group(); const rng = seeded(24);
  const geo = new THREE.SphereGeometry(0.88, 72, 52);
  deform(geo, (v) => {
    const bump = 1 + 0.045 * Math.sin(v.x * 8 + 1.2) * Math.sin(v.y * 7 + 0.4) * Math.sin(v.z * 9 + 2.0) + 0.022 * Math.sin(v.x * 19 + v.z * 15);
    v.x *= 1.03 * bump; v.y *= 0.96 * bump; v.z *= 1.02 * bump;
  });
  const cTop = C('#8f4e27'), cMid = C('#783b1c'), cBot = C('#542712');
  colorize(geo, (x, y, z, i, out) => out.copy(cBot).lerp(cMid, smoothstep(-0.8, 0.0, y)).lerp(cTop, smoothstep(0.1, 0.8, y) * 0.8));
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, bumpMap: bumpCrunch(), bumpScale: 0.085, roughness: 0.27, clearcoat: 0.6, clearcoatRoughness: 0.2, sheen: 0.2, sheenColor: C('#e5a36a'), sheenRoughness: 0.6 });
  root.add(mesh(geo, mat));
  const dotGeo = new THREE.BoxGeometry(1, 1, 1); const dotMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65, vertexColors: false });
  const dots = [];
  for (let i = 0; i < 18; i++) { const a = rng() * TAU; const yy = between(rng, -0.25, 0.92); const rr = Math.sqrt(Math.max(0, 1 - yy * yy)); dots.push({ p: new V3(Math.cos(a) * rr * 0.9, yy * 0.84, Math.sin(a) * rr * 0.9), c: ['#668b3b', '#8eaa58', '#b2c873'][i % 3], s: between(rng, 0.04, 0.085) }); }
  for (let i = 0; i < 22; i++) { const a = rng() * TAU; const yy = between(rng, 0.1, 0.93); const rr = Math.sqrt(Math.max(0, 1 - yy * yy)); dots.push({ p: new V3(Math.cos(a) * rr * 0.9, yy * 0.84, Math.sin(a) * rr * 0.9), c: '#f6e3bd', s: between(rng, 0.025, 0.045), flat: true }); }
  const inst = new THREE.InstancedMesh(dotGeo, dotMat, dots.length); inst.castShadow = false;
  const dummy = new THREE.Object3D();
  dots.forEach((d, i) => { const n = d.p.clone().normalize(); dummy.position.copy(d.p).addScaledVector(n, 0.012); dummy.quaternion.setFromUnitVectors(new V3(0, 1, 0), rng() > 0.5 ? n : new V3(n.x, n.y + Math.sin(i), n.z).normalize()); dummy.rotation.z += rng() * 3; if (d.flat) dummy.scale.set(d.s, d.s * 0.42, d.s * 0.72); else dummy.scale.set(d.s, d.s * 0.6, d.s); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix); inst.setColorAt(i, C(d.c)); });
  inst.instanceMatrix.needsUpdate = true; if (inst.instanceColor) inst.instanceColor.needsUpdate = true; root.add(inst);
  const stick = mesh(new THREE.CylinderGeometry(0.037, 0.05, 1.2, 12, 1), new THREE.MeshStandardMaterial({ color: '#d8b87e', roughness: 0.82, map: mapWood() }));
  stick.position.set(0.13, 1.16, -0.01); stick.rotation.z = -0.08; root.add(stick);
  const stickTip = mesh(new THREE.SphereGeometry(0.048, 12, 8), new THREE.MeshStandardMaterial({ color: '#d8b87e', roughness: 0.82 })); stickTip.position.set(0.175, 1.76, -0.01); root.add(stickTip);
  root.rotation.set(0.02, 0.36, 0.03);
  return { root };
}

/* ── 🥓 培根 ─────────────────────────────────────────────── */
export function makeBacon() {
  const root = new THREE.Group(); const US = 60, VS = 6; const width = 0.54;
  const center = (u) => new V3(lerp(-1.08, 1.08, u), 0.23 * Math.sin(u * 6.6 + 0.4) + 0.11 * Math.sin(u * 13.2 + 1.3), 0.24 * Math.cos(u * 4.8 - 0.5));
  const pos = [], uv = [], idx = []; const up = new V3(0, 1, 0);
  for (let i = 0; i <= US; i++) {
    const u = i / US; const p = center(u); const e = 0.003; const tan = center(Math.min(1, u + e)).sub(center(Math.max(0, u - e))).normalize();
    const cross = up.clone().addScaledVector(tan, -up.dot(tan)).normalize();
    const twist = 0.58 * Math.sin(u * TAU * 0.92 + 0.5) + 0.15 * Math.sin(u * 19);
    const q = new THREE.Quaternion().setFromAxisAngle(tan, twist); const cv = cross.clone().applyQuaternion(q);
    for (let j = 0; j <= VS; j++) { const v = j / VS; const edge = Math.sin(v * Math.PI); const q2 = p.clone().addScaledVector(cv, (v - 0.5) * width * (0.92 + 0.08 * edge)); q2.z += 0.02 * Math.sin(u * 30 + v * 8); pos.push(q2.x, q2.y, q2.z); uv.push(u, v); }
  }
  for (let i = 0; i < US; i++) for (let j = 0; j < VS; j++) { const a = i * (VS + 1) + j, b = a + VS + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const mat = new THREE.MeshPhysicalMaterial({ map: mapBacon(), bumpMap: bumpMeat(), bumpScale: 0.04, roughness: 0.31, clearcoat: 0.48, clearcoatRoughness: 0.24, side: THREE.DoubleSide, sheen: 0.25, sheenColor: C('#ffc0a4'), sheenRoughness: 0.55 });
  root.add(mesh(geo, mat));
  root.rotation.set(-0.14, 0.18, 0.12);
  return { root };
}

import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (current, target, lambda, dt) => lerp(current, target, 1 - Math.exp(-lambda * dt));
export const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mod = (n, m) => ((n % m) + m) % m;

/** Small deterministic PRNG so every item is art-directed, not chaotic. */
export function seeded(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const between = (rng, a, b) => a + (b - a) * rng();
export const pickOne = (rng, arr) => arr[Math.floor(rng() * arr.length)];

/** A few math helpers for our procedural fruit and meat sculpting. */
export function deform(geometry, fn) {
  const p = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    fn(v, i, p);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  p.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

export function colorize(geometry, fn) {
  const p = geometry.attributes.position;
  const c = new Float32Array(p.count * 3);
  const out = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const res = fn(p.getX(i), p.getY(i), p.getZ(i), i, out);
    if (res && res.isColor) out.copy(res);
    c[i * 3] = out.r; c[i * 3 + 1] = out.g; c[i * 3 + 2] = out.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return geometry;
}

let maxAnisotropy = 4;
export function setMaxAnisotropy(n) { maxAnisotropy = Math.min(8, Math.max(1, n || 4)); }

export function canvasTexture(width, height, draw, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = opts.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  if (opts.repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(opts.repeat[0], opts.repeat[1]);
  }
  if (opts.wrapS) tex.wrapS = THREE.RepeatWrapping;
  if (opts.wrapT) tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

export function mesh(geometry, material, opts = {}) {
  const m = new THREE.Mesh(geometry, material);
  m.castShadow = opts.castShadow !== false && !opts.noShadow;
  m.receiveShadow = opts.receiveShadow !== false;
  if (opts.noShadow) m.userData.noShadow = true;
  if (opts.name) m.name = opts.name;
  if (opts.renderOrder !== undefined) m.renderOrder = opts.renderOrder;
  return m;
}

export function group(...children) {
  const g = new THREE.Group();
  children.flat().forEach((c) => c && g.add(c));
  return g;
}

export function blobShadow(root) {
  root.traverse((o) => {
    if (o.isMesh) {
      if (o.userData.noShadow) { o.castShadow = false; o.receiveShadow = false; }
    }
  });
  return root;
}

export function setShadows(root, cast = true, receive = true) {
  root.traverse((o) => {
    if (o.isMesh || o.isInstancedMesh) {
      if (!o.userData.noShadow) { o.castShadow = cast; o.receiveShadow = receive; }
    }
  });
  return root;
}

export function orientY(obj, dir, roll = 0) {
  const d = dir.clone().normalize();
  obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
  if (roll) obj.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), roll));
  return obj;
}

/** Curved leaf, softly folded along the midrib. Grows along local +Y from its base. */
export function makeLeaf(opts = {}) {
  const { length = 0.56, width = 0.25, colorBase = '#457b2e', colorTip = '#a9c94d', fold = 0.26, curl = 0.18, roughness = 0.52, clearcoat = 0.25, vein = false } = opts;
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(width * 0.78, length * 0.16, width * 0.66, length * 0.62, 0, length);
  shape.bezierCurveTo(-width * 0.66, length * 0.62, -width * 0.78, length * 0.16, 0, 0);
  const geo = new THREE.ShapeGeometry(shape, 18);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i); const y = pos.getY(i); const t = y / length;
    const z = fold * Math.abs(x) + curl * Math.pow(t, 2.1) + 0.035 * Math.sin(y / length * 18 + x * 9) * Math.abs(x) / Math.max(0.001, width);
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  const a = new THREE.Color(colorBase); const b = new THREE.Color(colorTip); const c = new THREE.Color();
  colorize(geo, (x, y, z, i, out) => {
    const t = clamp(y / length);
    out.copy(a).lerp(b, smoothstep(0.08, 0.95, t));
    const edge = Math.abs(x) / (width * 0.5);
    const veinFactor = 1 - 0.18 * Math.exp(-Math.pow(x / 0.018, 2));
    out.multiplyScalar(lerp(1.06, 0.86, clamp(edge)) * veinFactor);
    return out;
  });
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness, metalness: 0, clearcoat, clearcoatRoughness: 0.45, side: THREE.DoubleSide });
  const m = mesh(geo, mat);
  const g = new THREE.Group(); g.add(m);
  if (vein) {
    const pts = [new THREE.Vector3(0, 0.01, 0.01), new THREE.Vector3(0, length * 0.38, fold * 0.02 + curl * 0.08), new THREE.Vector3(0, length * 0.72, curl * 0.36), new THREE.Vector3(0, length * 0.97, curl * 0.9)];
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.0085, 5, false);
    g.add(mesh(tube, new THREE.MeshStandardMaterial({ color: colorBase, roughness: 0.6 })));
  }
  return g;
}

export function makeStem(points, radius = 0.045, color = '#76512c', opts = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => Array.isArray(p) ? new THREE.Vector3(...p) : p));
  const geo = new THREE.TubeGeometry(curve, opts.segments || 24, radius, opts.radialSegments || 7, false);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: opts.roughness ?? 0.74, metalness: 0 });
  const m = mesh(geo, mat);
  const g = new THREE.Group(); g.add(m);
  const end = opts.endCap === false ? null : mesh(new THREE.SphereGeometry(radius, 8, 6), mat);
  if (end) { const e = points[points.length - 1]; end.position.set(...(Array.isArray(e) ? e : [e.x, e.y, e.z])); g.add(end); }
  return g;
}

export function makeCalyx(opts = {}) {
  const { count = 6, length = 0.4, width = 0.23, radius = 0.04, lift = 0.28, droop = 0.2, colorBase = '#4c7c2e', colorTip = '#95b645', seed = 4, stem = true, leafOpts = {} } = opts;
  const rng = seeded(seed);
  const g = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const a = (i / count) * TAU + between(rng, -0.2, 0.2);
    const leaf = makeLeaf({ length: length * between(rng, 0.82, 1.12), width: width * between(rng, 0.8, 1.1), colorBase, colorTip, ...leafOpts });
    const dir = new THREE.Vector3(Math.cos(a), between(rng, lift, lift + 0.22), Math.sin(a));
    orientY(leaf, dir, between(rng, -0.3, 0.3));
    leaf.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
    if (droop) leaf.rotateX(droop * between(rng, 0.2, 1));
    g.add(leaf);
  }
  if (stem) {
    const s = makeStem([[0, -0.01, 0], [0.03, length * 0.37, 0.015], [0.08, length * 0.72, 0.02]], 0.038, '#6f7b36', { endCap: true });
    s.rotation.z = -0.14;
    g.add(s);
  }
  return g;
}

export function makeStarShape(points = 5, outer = 0.09, inner = 0.042) {
  const shape = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (i / (points * 2)) * TAU - Math.PI / 2;
    const x = Math.cos(a) * r; const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

export function makeStarGeometry(outer = 0.09, inner = 0.042, depth = 0.03, points = 5) {
  const shape = makeStarShape(points, outer, inner);
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: depth * 0.35, bevelSize: depth * 0.4, bevelSegments: 2, curveSegments: 2 });
  g.center();
  return g;
}

export function addLeafAt(parent, pos, dir, opts = {}) {
  const leaf = makeLeaf(opts);
  leaf.position.copy(pos);
  orientY(leaf, dir, opts.roll || 0);
  parent.add(leaf);
  return leaf;
}

export function standard(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0, ...extra });
}

export function physical(color, extra = {}) {
  return new THREE.MeshPhysicalMaterial({ color, roughness: 0.4, metalness: 0, clearcoat: 0.3, clearcoatRoughness: 0.3, ...extra });
}

export function disposeTree(root) {
  root.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        for (const key of Object.keys(m)) {
          const val = m[key];
          if (val && val.isTexture) val.dispose();
        }
        m.dispose();
      }
    }
  });
}

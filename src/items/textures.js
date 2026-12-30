import * as THREE from 'three';
import { TAU, between, canvasTexture, clamp, lerp, seeded } from './utils.js';

const cache = new Map();
const cached = (key, make) => { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); };

/* Tiny tileable value noise for our bump maps. */
function hash2(x, y, seed) { const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453; return n - Math.floor(n); }
function vnoise(x, y, seed) {
  const xi = Math.floor(x), yi = Math.floor(y); const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(hash2(xi, yi, seed), hash2(xi + 1, yi, seed), u), lerp(hash2(xi, yi + 1, seed), hash2(xi + 1, yi + 1, seed), u), v);
}
function fbm(x, y, seed, oct = 4) { let s = 0, a = 0.5, f = 1, n = 0; for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, y * f, seed + i * 3.7); n += a; a *= 0.5; f *= 2.03; } return s / n; }

function grayscaleBump(key, size, fn) {
  return cached('bump-' + key, () => canvasTexture(size, size, (ctx, w, h) => {
    const image = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const v = clamp(fn(x / w, y / h, x, y)) * 255; const i = (y * w + x) * 4;
      image.data[i] = v; image.data[i + 1] = v; image.data[i + 2] = v; image.data[i + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
  }, { srgb: false, wrapS: true, wrapT: true }));
}

export function bumpCitrus() { return grayscaleBump('citrus', 256, (u, v) => 0.52 + 0.16 * (fbm(u * 17, v * 17, 2, 3) - 0.5) + 0.28 * Math.pow(vnoise(u * 91, v * 91, 7), 6)); }
export function bumpFuzz() { return grayscaleBump('fuzz', 256, (u, v) => 0.5 + 0.25 * (fbm(u * 110, v * 110, 5, 2) - 0.5) + 0.1 * (fbm(u * 21, v * 21, 8, 3) - 0.5)); }
export function bumpCrunch() { return grayscaleBump('crunch', 256, (u, v) => 0.5 + 0.38 * (fbm(u * 27, v * 27, 11, 4) - 0.5) + 0.22 * (fbm(u * 76, v * 76, 3, 2) - 0.5)); }
export function bumpMeat() { return grayscaleBump('meat', 256, (u, v) => 0.5 + 0.34 * (fbm(u * 31, v * 31, 17, 4) - 0.5) + 0.16 * (vnoise(u * 85, v * 85, 2) - 0.5)); }
export function bumpSkin() { return grayscaleBump('skin', 256, (u, v) => 0.5 + 0.3 * (fbm(u * 22, v * 22, 24, 4) - 0.5) + 0.2 * (fbm(u * 65, v * 65, 1, 2) - 0.5)); }

export function mapWatermelon() {
  return cached('map-watermelon', () => canvasTexture(1024, 512, (ctx, W, H) => {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#4c9846'); bg.addColorStop(0.42, '#72b657'); bg.addColorStop(0.7, '#4f9f47'); bg.addColorStop(1, '#2d723c');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const rng = seeded(31);
    for (let i = 0; i < 70; i++) {
      const x = rng() * W, y = rng() * H, r = between(rng, 18, 95);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rng() > 0.5 ? 'rgba(191,220,123,0.16)' : 'rgba(14,57,30,0.13)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    const stripe = (cx, width, color, phase, dark) => {
      for (let off = -W; off <= W; off += W) {
        ctx.beginPath();
        for (let y = 0; y <= H + 8; y += 8) {
          const t = y / H;
          const w = Math.sin(t * TAU * 3 + phase) * 9 + Math.sin(t * TAU * 7 + phase * 1.6) * 4;
          const hw = width * 0.5 * (0.82 + 0.18 * Math.sin(t * TAU * 5 + phase * 0.7));
          const px = cx + off + w - hw - (dark ? Math.sin(y * 0.31 + phase) * 2 : 0);
          if (y === 0) ctx.moveTo(px, y); else ctx.lineTo(px, y);
        }
        for (let y = H + 8; y >= 0; y -= 8) {
          const t = y / H;
          const w = Math.sin(t * TAU * 3 + phase) * 9 + Math.sin(t * TAU * 7 + phase * 1.6) * 4;
          const hw = width * 0.5 * (0.82 + 0.18 * Math.sin(t * TAU * 5 + phase * 0.7));
          ctx.lineTo(cx + off + w + hw + (dark ? Math.sin(y * 0.27 + phase) * 2 : 0), y);
        }
        ctx.closePath(); ctx.fillStyle = color; ctx.fill();
      }
    };
    const count = 13;
    for (let k = 0; k < count; k++) {
      const cx = (k + 0.25) * W / count; const phase = k * 1.73;
      stripe(cx + 18, W / count * 0.45, 'rgba(13,62,33,0.94)', phase, true);
      stripe(cx + 12, W / count * 0.42, 'rgba(11,53,28,0.4)', phase + 0.2, false);
      stripe(cx + W / count * 0.5, 6, 'rgba(22,86,45,0.56)', phase + 2.4, false);
    }
    ctx.save(); ctx.globalAlpha = 0.1; ctx.fillStyle = '#fff2b4';
    for (let i = 0; i < 700; i++) ctx.fillRect(rng() * W, rng() * H, between(rng, 1, 2.4), between(rng, 0.7, 1.6));
    ctx.restore();
  }));
}

export function mapPeach() {
  return cached('map-peach', () => canvasTexture(512, 512, (ctx, W, H) => {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#ff5f73'); g.addColorStop(0.22, '#ff7e79'); g.addColorStop(0.54, '#ffa083'); g.addColorStop(0.82, '#ffc28e'); g.addColorStop(1, '#ffd8a4');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const rng = seeded(61);
    for (let i = 0; i < 36; i++) {
      const x = rng() * W, y = rng() * H, r = between(rng, 40, 135);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, rng() > 0.45 ? 'rgba(255,63,96,0.21)' : 'rgba(255,239,188,0.14)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    const rg = ctx.createRadialGradient(W * 0.5, 20, 0, W * 0.5, 20, 130);
    rg.addColorStop(0, 'rgba(255,241,188,0.68)'); rg.addColorStop(1, 'rgba(255,241,188,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, 170);
    for (let i = 0; i < 900; i++) { ctx.fillStyle = rng() > 0.45 ? 'rgba(210,95,73,0.15)' : 'rgba(255,247,224,0.24)'; const s = between(rng, 0.6, 2.2); ctx.fillRect(rng() * W, rng() * H, s, s); }
    for (let i = 0; i < 25; i++) {
      const x = rng() * W; ctx.beginPath(); ctx.strokeStyle = 'rgba(255,212,171,0.23)'; ctx.lineWidth = between(rng, 3, 12); ctx.moveTo(x, H * 0.18); ctx.bezierCurveTo(x + 20, H * 0.36, x - 20, H * 0.61, x + 8, H * 0.96); ctx.stroke();
    }
  }, { wrapS: true }));
}

export function mapApple() {
  return cached('map-apple', () => canvasTexture(512, 512, (ctx, W, H) => {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#e74a32'); g.addColorStop(0.16, '#d61e2b'); g.addColorStop(0.55, '#c41125'); g.addColorStop(0.84, '#d9382b'); g.addColorStop(1, '#ae2b25');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const rng = seeded(12);
    for (let k = 0; k < 42; k++) {
      const x = rng() * W; ctx.beginPath();
      for (let y = -10; y <= H + 10; y += 12) { const xx = x + Math.sin(y * 0.018 + k) * 19 + Math.sin(y * 0.05 + k * 2) * 5; if (y === -10) ctx.moveTo(xx, y); else ctx.lineTo(xx, y); }
      ctx.strokeStyle = rng() > 0.35 ? `rgba(255,176,83,${between(rng, 0.05, 0.18)})` : `rgba(255,226,144,${between(rng, 0.04, 0.12)})`;
      ctx.lineWidth = between(rng, 2, 12); ctx.stroke();
    }
    const rg = ctx.createRadialGradient(W * 0.5, 8, 0, W * 0.5, 8, 150); rg.addColorStop(0, 'rgba(231,203,89,0.82)'); rg.addColorStop(0.55, 'rgba(224,176,59,0.28)'); rg.addColorStop(1, 'rgba(200,90,35,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, 175);
    for (let i = 0; i < 470; i++) { ctx.fillStyle = rng() > 0.5 ? 'rgba(255,208,116,0.34)' : 'rgba(83,11,10,0.15)'; const s = between(rng, 0.6, 2.4); ctx.fillRect(rng() * W, rng() * H, s, s); }
    ctx.fillStyle = 'rgba(255,156,102,0.13)'; ctx.fillRect(W * 0.15, 0, 65, H);
  }, { wrapS: true }));
}

export function mapSteak() {
  return cached('map-steak', () => canvasTexture(512, 512, (ctx, W, H) => {
    const g = ctx.createRadialGradient(W * 0.44, H * 0.4, 20, W * 0.5, H * 0.5, W * 0.72);
    g.addColorStop(0, '#da5a53'); g.addColorStop(0.45, '#c33e42'); g.addColorStop(0.78, '#a92e39'); g.addColorStop(1, '#8f2531');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const rng = seeded(42);
    for (let i = 0; i < 50; i++) {
      const x = rng() * W, y = rng() * H, r = between(rng, 16, 110);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, rng() > 0.5 ? 'rgba(255,140,122,0.13)' : 'rgba(86,15,30,0.15)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    const wavy = (y0, amp, freq, phase, lw, alpha, color = '#ffe5cc') => {
      ctx.beginPath();
      for (let x = -30; x <= W + 30; x += 8) { const y = y0 + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 2.1 + phase * 1.8) * amp * 0.35; if (x === -30) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.strokeStyle = color; ctx.globalAlpha = alpha * between(rng, 0.75, 1.05); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.stroke(); ctx.globalAlpha = 1;
    };
    for (let i = 0; i < 30; i++) wavy(between(rng, 30, H - 30), between(rng, 7, 20), between(rng, 0.018, 0.04), rng() * TAU, between(rng, 2.2, 11), between(rng, 0.45, 0.86));
    for (let i = 0; i < 20; i++) wavy(between(rng, 20, H - 20), between(rng, 4, 12), between(rng, 0.03, 0.07), rng() * TAU, between(rng, 0.8, 2.4), between(rng, 0.28, 0.55), '#ffd8c0');
    for (let i = 0; i < 85; i++) { ctx.fillStyle = rng() > 0.2 ? 'rgba(255,240,214,0.8)' : 'rgba(41,19,17,0.8)'; const s = between(rng, 1, 3.1); ctx.beginPath(); ctx.ellipse(rng() * W, rng() * H, s, s * between(rng, 0.5, 1.2), rng() * 3, 0, TAU); ctx.fill(); }
  }));
}

export function mapSausage() {
  return cached('map-sausage', () => canvasTexture(512, 128, (ctx, W, H) => {
    const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#81361f'); g.addColorStop(0.14, '#b3532e'); g.addColorStop(0.5, '#c46339'); g.addColorStop(0.86, '#b04c2a'); g.addColorStop(1, '#7c321c');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const rng = seeded(8);
    for (let i = 0; i < 17; i++) { const x = 30 + i * 27 + between(rng, -8, 8); ctx.save(); ctx.translate(x, H / 2); ctx.rotate(0.32); const grd = ctx.createLinearGradient(-18, 0, 18, 0); grd.addColorStop(0, 'rgba(57,27,16,0)'); grd.addColorStop(0.45, 'rgba(54,24,14,0.62)'); grd.addColorStop(0.55, 'rgba(54,24,14,0.62)'); grd.addColorStop(1, 'rgba(57,27,16,0)'); ctx.fillStyle = grd; ctx.fillRect(-19, -120, 38, 240); ctx.restore(); }
    for (let i = 0; i < 120; i++) { ctx.fillStyle = rng() > 0.55 ? 'rgba(247,190,118,0.38)' : 'rgba(82,31,19,0.4)'; ctx.beginPath(); ctx.arc(rng() * W, rng() * H, between(rng, 0.5, 2.2), 0, TAU); ctx.fill(); }
    const sh = ctx.createLinearGradient(0, 0, 0, H); sh.addColorStop(0, 'rgba(48,20,12,0.22)'); sh.addColorStop(0.22, 'rgba(255,190,130,0.14)'); sh.addColorStop(0.65, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(40,17,11,0.38)'); ctx.fillStyle = sh; ctx.fillRect(0, 0, W, H);
  }));
}

export function mapBacon() {
  return cached('map-bacon', () => canvasTexture(512, 128, (ctx, W, H) => {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#752824'); g.addColorStop(0.12, '#a83a33'); g.addColorStop(0.5, '#c04b3f'); g.addColorStop(0.88, '#9e3931'); g.addColorStop(1, '#6c2522');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const rng = seeded(53);
    for (let k = 0; k < 8; k++) {
      const y0 = 10 + k * 15 + between(rng, -3, 3);
      for (let pass = 0; pass < 3; pass++) {
        ctx.beginPath(); for (let x = -20; x <= W + 20; x += 7) { const y = y0 + Math.sin(x * 0.026 + k * 1.9) * between(rng, 3, 7) + Math.sin(x * 0.067 + k) * 2.2; if (x === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
        ctx.strokeStyle = pass === 0 ? 'rgba(255,224,193,0.78)' : 'rgba(255,183,156,0.25)'; ctx.lineWidth = pass === 0 ? between(rng, 3, 8) : between(rng, 5, 11); ctx.lineCap = 'round'; ctx.stroke();
      }
    }
    for (let i = 0; i < 40; i++) { const x = rng() * W, y = rng() * H; ctx.strokeStyle = 'rgba(255,222,193,0.45)'; ctx.lineWidth = between(rng, 1, 3); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + between(rng, 4, 26), y + between(rng, 1, 6)); ctx.stroke(); }
  }));
}

export function mapTeaEgg() {
  return cached('map-teaegg', () => canvasTexture(512, 512, (ctx, W, H) => {
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#9b6636'); g.addColorStop(0.45, '#bb834c'); g.addColorStop(0.78, '#a46a38'); g.addColorStop(1, '#87542a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const rng = seeded(19);
    for (let i = 0; i < 34; i++) { const x = rng() * W, y = rng() * H, r = between(rng, 20, 92); const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, rng() > 0.4 ? 'rgba(242,209,150,0.28)' : 'rgba(64,36,18,0.24)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
    const branch = (x, y, ang, len, width, depth) => {
      let px = x, py = y, a = ang;
      for (let s = 0; s < len; s++) { const nx = px + Math.cos(a) * between(rng, 13, 27), ny = py + Math.sin(a) * between(rng, 13, 27); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.strokeStyle = `rgba(65,35,18,${between(rng, 0.55, 0.88)})`; ctx.lineWidth = Math.max(0.8, width * (1 - s / (len + 2))); ctx.lineCap = 'round'; ctx.stroke(); if (depth > 0 && rng() < 0.32) branch(nx, ny, a + (rng() > 0.5 ? 1 : -1) * between(rng, 0.55, 1.1), Math.floor(len * 0.45), width * 0.65, depth - 1); px = nx; py = ny; a += between(rng, -0.62, 0.62); }
    };
    for (let i = 0; i < 15; i++) branch(rng() * W, rng() * H, rng() * TAU, Math.floor(between(rng, 4, 9)), between(rng, 2, 5), 2);
    ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#ffe4af'; for (let i = 0; i < 240; i++) ctx.fillRect(rng() * W, rng() * H, between(rng, 1, 2.5), between(rng, 1, 2.5)); ctx.restore();
  }));
}

export function mapDuckEgg() {
  return cached('map-duckegg', () => canvasTexture(512, 512, (ctx, W, H) => {
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#dceee1'); g.addColorStop(0.42, '#c2e0d4'); g.addColorStop(0.8, '#b6d6ce'); g.addColorStop(1, '#99bdb7');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const rng = seeded(72);
    for (let i = 0; i < 28; i++) { const x = rng() * W, y = rng() * H, r = between(rng, 30, 115); const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, rng() > 0.5 ? 'rgba(246,255,239,0.3)' : 'rgba(78,118,113,0.14)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < 150; i++) { const x = rng() * W, y = rng() * H; ctx.fillStyle = rng() > 0.35 ? 'rgba(95,119,106,0.3)' : 'rgba(249,247,218,0.45)'; ctx.beginPath(); ctx.ellipse(x, y, between(rng, 0.7, 3.2), between(rng, 0.6, 2.4), rng() * 3, 0, TAU); ctx.fill(); }
  }));
}

export function mapQuailEgg() {
  return cached('map-quail', () => canvasTexture(512, 512, (ctx, W, H) => {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f3e6cd'); g.addColorStop(0.55, '#e6d0ad'); g.addColorStop(1, '#cfb488');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const rng = seeded(36);
    for (let i = 0; i < 64; i++) { const x = rng() * W, y = rng() * H, r = between(rng, 6, 27); ctx.fillStyle = `rgba(${Math.floor(between(rng, 62, 112))},${Math.floor(between(rng, 39, 69))},${Math.floor(between(rng, 22, 43))},${between(rng, 0.32, 0.68)})`; ctx.beginPath(); ctx.ellipse(x, y, r * between(rng, 0.55, 1.3), r * between(rng, 0.6, 1.25), rng() * 3, 0, TAU); ctx.fill(); }
    for (let i = 0; i < 160; i++) { ctx.fillStyle = 'rgba(74,48,29,0.45)'; ctx.beginPath(); ctx.arc(rng() * W, rng() * H, between(rng, 0.6, 2.6), 0, TAU); ctx.fill(); }
  }));
}

export function mapRamenEgg() {
  return cached('map-ramenegg', () => canvasTexture(512, 512, (ctx, W, H) => {
    ctx.fillStyle = '#fff9eb'; ctx.fillRect(0, 0, W, H);
    const halo = ctx.createRadialGradient(W / 2, H / 2, 80, W / 2, H / 2, 242); halo.addColorStop(0, 'rgba(255,228,154,0.82)'); halo.addColorStop(0.65, 'rgba(255,236,188,0.44)'); halo.addColorStop(1, 'rgba(255,250,238,0)'); ctx.fillStyle = halo; ctx.fillRect(0, 0, W, H);
    const y = ctx.createRadialGradient(W * 0.47, H * 0.44, 6, W / 2, H / 2, 166);
    y.addColorStop(0, '#e95f0e'); y.addColorStop(0.22, '#f16d13'); y.addColorStop(0.6, '#f48a1c'); y.addColorStop(0.84, '#f7a832'); y.addColorStop(0.94, '#fbc44e'); y.addColorStop(1, 'rgba(251,212,130,0.15)');
    ctx.fillStyle = y; ctx.beginPath(); ctx.arc(W / 2, H / 2, 172, 0, TAU); ctx.fill();
    const sheen = ctx.createRadialGradient(W * 0.41, H * 0.35, 0, W * 0.41, H * 0.35, 65); sheen.addColorStop(0, 'rgba(255,239,193,0.7)'); sheen.addColorStop(1, 'rgba(255,239,193,0)'); ctx.fillStyle = sheen; ctx.beginPath(); ctx.arc(W * 0.41, H * 0.35, 65, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(212,103,23,0.28)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(W / 2, H / 2, 166, 164, 0, 0, TAU); ctx.stroke();
  }));
}

export function mapKiwi() {
  return cached('map-kiwi', () => canvasTexture(512, 512, (ctx, W, H) => {
    const cx = W / 2, cy = H / 2;
    ctx.fillStyle = '#73522f'; ctx.fillRect(0, 0, W, H);
    const radial = ctx.createRadialGradient(cx, cy, 8, cx, cy, 250);
    radial.addColorStop(0, '#fff6d6'); radial.addColorStop(0.13, '#f5efbf'); radial.addColorStop(0.19, '#e9eb95'); radial.addColorStop(0.28, '#c6dc68'); radial.addColorStop(0.55, '#8ebf46'); radial.addColorStop(0.82, '#6ca237'); radial.addColorStop(0.95, '#4f812d'); radial.addColorStop(1, '#4b3a25');
    ctx.beginPath(); ctx.ellipse(cx, cy, 250, 250, 0, 0, TAU); ctx.fill(); ctx.fillStyle = radial; ctx.fill();
    const rng = seeded(28);
    for (let i = 0; i < 54; i++) {
      const a = (i / 54) * TAU + between(rng, -0.05, 0.05); const r0 = between(rng, 50, 68), r1 = between(rng, 195, 232);
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a + between(rng, -0.045, 0.045)) * r1, cy + Math.sin(a) * r1);
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(243,244,181,0.52)' : 'rgba(219,237,122,0.28)'; ctx.lineWidth = between(rng, 2, 7); ctx.lineCap = 'round'; ctx.stroke();
    }
    for (let i = 0; i < 32; i++) { const a = (i / 32) * TAU + 0.08; const r = between(rng, 108, 150); const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; ctx.save(); ctx.translate(x, y); ctx.rotate(a + 0.2); ctx.fillStyle = '#221c15'; ctx.beginPath(); ctx.ellipse(0, 0, between(rng, 3.8, 6.2), between(rng, 8, 11), 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.ellipse(-1.5, -2.5, 1.3, 3, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    const core = ctx.createRadialGradient(cx - 12, cy - 15, 2, cx, cy, 63); core.addColorStop(0, '#fffce9'); core.addColorStop(0.72, '#f6efc2'); core.addColorStop(1, 'rgba(242,236,176,0)'); ctx.fillStyle = core; ctx.beginPath(); ctx.arc(cx, cy, 64, 0, TAU); ctx.fill();
  }));
}

export function mapWood() {
  return cached('wood', () => canvasTexture(256, 256, (ctx, W, H) => {
    ctx.fillStyle = '#c48e56'; ctx.fillRect(0, 0, W, H);
    const rng = seeded(17);
    for (let i = 0; i < 65; i++) {
      const y = rng() * H; ctx.beginPath(); for (let x = 0; x <= W; x += 8) { const yy = y + Math.sin((x + i * 29) * 0.03) * 5 + Math.sin(x * 0.08 + i) * 2; if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); }
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(89,49,17,0.24)' : 'rgba(251,220,166,0.22)'; ctx.lineWidth = between(rng, 0.7, 4); ctx.stroke();
    }
    for (let i = 0; i < 4; i++) { const x = rng() * W, y = rng() * H; for (let k = 0; k < 5; k++) { ctx.strokeStyle = `rgba(83,46,18,${0.14 + k * 0.03})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y, 7 + k * 4.5, 3 + k * 2.2, 0.25, 0, TAU); ctx.stroke(); } }
  }, { repeat: [1, 1] }));
}

export function mapCheeseCrust() {
  return cached('map-crust', () => canvasTexture(512, 512, (ctx, W, H) => {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d89539'); g.addColorStop(0.36, '#c2802f'); g.addColorStop(0.75, '#a36023'); g.addColorStop(1, '#8d4b1f');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const rng = seeded(45);
    for (let i = 0; i < 24; i++) { const x = rng() * W, y = rng() * H, r = between(rng, 30, 130); const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, rng() > 0.5 ? 'rgba(244,187,94,0.36)' : 'rgba(113,58,19,0.28)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < 300; i++) { ctx.fillStyle = rng() > 0.5 ? 'rgba(76,39,16,0.34)' : 'rgba(255,222,149,0.34)'; ctx.beginPath(); ctx.ellipse(rng() * W, rng() * H, between(rng, 1, 7), between(rng, 1, 5), rng() * 3, 0, TAU); ctx.fill(); }
  }));
}

export function texturePack() {
  return { mapWatermelon, mapPeach, mapApple, mapSteak, mapSausage, mapBacon, mapTeaEgg, mapDuckEgg, mapQuailEgg, mapRamenEgg, mapKiwi, mapWood, mapCheeseCrust, bumpCitrus, bumpFuzz, bumpCrunch, bumpMeat, bumpSkin };
}

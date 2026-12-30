import { clamp, lerp } from './items/utils.js';

const SOUND_GROUP = {
  crunchy: new Set(['apple', 'drumstick', 'bacon', 'teaEgg', 'quailEggs', 'durian', 'dragonfruit']),
  liquid: new Set(['galaxy', 'peachSoda', 'oceanStars']),
  egg: new Set(['egg', 'ramenEgg', 'duckEgg']),
  sticky: new Set(['tangyuan', 'flan', 'gummyBear']),
  meat: new Set(['steak', 'meatball', 'sausage']),
  melon: new Set(['watermelon']),
  berry: new Set(['strawberry', 'blueberry', 'grapes']),
  citrus: new Set(['orange', 'lemon']),
  creamy: new Set(['avocado', 'mango', 'kiwi']),
};

export class SoundEngine {
  constructor() {
    this.ctx = null; this.enabled = true; this.master = null; this.reverb = null; this.noiseBuffer = null; this.ready = false;
    this._lastSquish = 0;
  }

  async unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') { try { await this.ctx.resume(); } catch {} } return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ctx = new AC({ latencyHint: 'interactive' }); this.ctx = ctx;
      this.master = ctx.createGain(); this.master.gain.value = this.enabled ? 0.82 : 0;
      const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.knee.value = 16; comp.ratio.value = 3.2; comp.attack.value = 0.004; comp.release.value = 0.18;
      this.master.connect(comp); comp.connect(ctx.destination);
      const len = Math.floor(ctx.sampleRate * 2.2); const ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) { const t = i / len; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.5) * (i < 240 ? i / 240 : 1); } }
      const conv = ctx.createConvolver(); conv.buffer = ir; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200; const rg = ctx.createGain(); rg.gain.value = 0.34; conv.connect(lp); lp.connect(rg); rg.connect(this.master); this.reverb = conv;
      const nb = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate); const nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1; this.noiseBuffer = nb;
      this.ready = true; if (ctx.state === 'suspended') { try { await ctx.resume(); } catch {} }
    } catch (err) { console.warn('Sound disabled:', err); this.ready = false; }
  }

  setEnabled(v) { this.enabled = !!v; if (this.master && this.ctx) { try { this.master.gain.setTargetAtTime(this.enabled ? 0.82 : 0, this.ctx.currentTime, 0.025); } catch {} } }

  _can() { return !!(this.ctx && this.ready && this.enabled && this.ctx.state !== 'closed'); }
  _now(when = 0) { return this.ctx.currentTime + 0.006 + when; }

  _bus(wet = 0.16) {
    const ctx = this.ctx; const bus = ctx.createGain(); bus.gain.value = 0.92; bus.connect(this.master);
    if (wet > 0) { const send = ctx.createGain(); send.gain.value = wet; bus.connect(send); send.connect(this.reverb); }
    try { setTimeout(() => { try { bus.disconnect(); } catch {} }, 5000); } catch {}
    return bus;
  }

  _noise(bus, o = {}) {
    if (!this._can() || !this.noiseBuffer) return;
    const ctx = this.ctx, t = this._now(o.when || 0); const dur = Math.max(0.008, o.dur || 0.15); const src = ctx.createBufferSource(); src.buffer = this.noiseBuffer;
    const flt = ctx.createBiquadFilter(); flt.type = o.type || 'bandpass'; const f0 = Math.max(20, o.f0 || 1200), f1 = Math.max(20, o.f1 || f0); flt.frequency.setValueAtTime(f0, t); if (Math.abs(f1 - f0) > 1) flt.frequency.exponentialRampToValueAtTime(f1, t + dur); flt.Q.value = o.q ?? 0.9;
    const g = ctx.createGain(); const gain = Math.max(0.0002, o.gain ?? 0.22); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + Math.max(0.002, o.attack || 0.004)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(bus); src.start(t, 0, dur + 0.04); src.stop(t + dur + 0.05);
  }

  _tone(bus, o = {}) {
    if (!this._can()) return; const ctx = this.ctx, t = this._now(o.when || 0); const dur = Math.max(0.015, o.dur || 0.15); const osc = ctx.createOscillator(); osc.type = o.type || 'sine';
    const f0 = Math.max(20, o.f0 || 180), f1 = Math.max(20, o.f1 || f0); osc.frequency.setValueAtTime(f0, t); if (Math.abs(f1 - f0) > 0.5) osc.frequency.exponentialRampToValueAtTime(f1, t + dur); if (o.detune) osc.detune.value = o.detune;
    const g = ctx.createGain(); const gain = Math.max(0.0002, o.gain ?? 0.2); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + Math.max(0.002, o.attack || 0.004)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(bus); if (o.vibrato) { const lfo = ctx.createOscillator(); lfo.frequency.value = o.vibrato.rate || 17; const lg = ctx.createGain(); lg.gain.value = o.vibrato.depth || 12; lfo.connect(lg); lg.connect(osc.frequency); lfo.start(t); lfo.stop(t + dur + 0.03); }
    osc.start(t); osc.stop(t + dur + 0.03);
  }

  _boing(bus, o = {}) {
    if (!this._can()) return; const ctx = this.ctx, t = this._now(o.when || 0); const dur = o.dur || 0.34; const osc = ctx.createOscillator(); osc.type = o.type || 'sine';
    const f0 = o.f0 || 260; osc.frequency.setValueAtTime(f0, t); osc.frequency.exponentialRampToValueAtTime(Math.max(30, f0 * 0.47), t + dur * 0.22); osc.frequency.exponentialRampToValueAtTime(f0 * 0.76, t + dur * 0.52); osc.frequency.exponentialRampToValueAtTime(f0 * 0.58, t + dur);
    const lfo = ctx.createOscillator(); lfo.frequency.value = o.wobble || 19; const lg = ctx.createGain(); lg.gain.value = o.wobbleDepth || 28; lfo.connect(lg); lg.connect(osc.frequency); lfo.start(t); lfo.stop(t + dur + 0.05);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.gain ?? 0.24, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(bus); osc.start(t); osc.stop(t + dur + 0.04);
  }

  _crackle(bus, o = {}) {
    const count = o.count || 6, span = o.span || 0.2, start = o.when || 0;
    for (let i = 0; i < count; i++) { const jitter = (Math.random() - 0.5) * (span / count) * 0.7; this._noise(bus, { when: start + (i / count) * span + jitter, dur: o.dur || 0.02, gain: (o.gain || 0.16) * (0.65 + Math.random() * 0.65), type: o.type || 'bandpass', f0: (o.f0 || 2800) * (0.8 + Math.random() * 0.45), f1: (o.f1 || 1100) * (0.8 + Math.random() * 0.4), q: o.q || 1.2, attack: 0.002 }); }
  }

  _bubbles(bus, times, minF = 380, maxF = 1050, gain = 0.1) {
    times.forEach((when, i) => { const f = lerp(minF, maxF, (i * 0.618) % 1); this._tone(bus, { type: 'sine', f0: f, f1: f * (1.35 + Math.random() * 0.3), dur: 0.055 + Math.random() * 0.03, gain: gain * (0.8 + Math.random() * 0.4), attack: 0.003, when }); });
  }

  _chime(bus, when, f, gain = 0.1, dur = 0.55) {
    this._tone(bus, { type: 'sine', f0: f, f1: f, dur, gain, when, attack: 0.002 });
    this._tone(bus, { type: 'sine', f0: f * 2.01, f1: f * 2.01, dur: dur * 0.6, gain: gain * 0.24, when: when + 0.004, attack: 0.002 });
  }

  smash(id) {
    if (!this._can()) return;
    const bus = this._bus(0.24); const N = (o) => this._noise(bus, o); const T = (o) => this._tone(bus, o); const B = (o) => this._boing(bus, o);
    switch (id) {
      case 'watermelon':
        N({ dur: 0.04, gain: 0.48, type: 'bandpass', f0: 3400, f1: 1300, q: 1.1 }); N({ dur: 0.03, gain: 0.34, type: 'bandpass', f0: 2600, f1: 900, q: 1.3, when: 0.035 });
        T({ type: 'sine', f0: 178, f1: 52, dur: 0.28, gain: 0.68 }); N({ dur: 0.34, gain: 0.52, type: 'lowpass', f0: 1050, f1: 170, q: 0.7, when: 0.012 });
        N({ dur: 0.48, gain: 0.38, type: 'bandpass', f0: 1700, f1: 360, q: 0.8, when: 0.025 }); this._bubbles(bus, [0.08, 0.14, 0.21, 0.3], 380, 880, 0.09); this._crackle(bus, { when: 0.1, count: 8, span: 0.3, gain: 0.1, f0: 3600, f1: 1500, dur: 0.012 }); break;
      case 'strawberry':
        N({ dur: 0.3, gain: 0.33, type: 'bandpass', f0: 1500, f1: 280, q: 0.85 }); N({ dur: 0.17, gain: 0.18, type: 'highpass', f0: 3200, f1: 5200, q: 0.7, when: 0.01 }); T({ type: 'sine', f0: 235, f1: 95, dur: 0.13, gain: 0.42 }); this._bubbles(bus, [0.06, 0.12], 500, 1000, 0.085); this._crackle(bus, { when: 0.08, count: 8, span: 0.22, gain: 0.075, f0: 4200, f1: 2100, dur: 0.011 }); break;
      case 'peach':
        T({ type: 'sine', f0: 150, f1: 55, dur: 0.23, gain: 0.5 }); N({ dur: 0.42, gain: 0.47, type: 'bandpass', f0: 700, f1: 190, q: 0.75 }); N({ dur: 0.25, gain: 0.27, type: 'bandpass', f0: 3000, f1: 800, q: 0.7, when: 0.02 }); this._bubbles(bus, [0.08, 0.17, 0.24], 420, 880, 0.085); N({ dur: 0.25, gain: 0.26, type: 'bandpass', f0: 350, f1: 130, q: 0.8, when: 0.05 }); break;
      case 'orange':
        N({ dur: 0.24, gain: 0.34, type: 'bandpass', f0: 2100, f1: 4500, q: 0.8 }); N({ dur: 0.38, gain: 0.4, type: 'bandpass', f0: 1100, f1: 260, q: 0.75, when: 0.015 }); T({ type: 'sine', f0: 158, f1: 58, dur: 0.16, gain: 0.4 }); this._bubbles(bus, [0.08, 0.14, 0.2, 0.29], 560, 1250, 0.09); break;
      case 'apple':
        N({ dur: 0.045, gain: 0.78, type: 'bandpass', f0: 1900, f1: 450, q: 0.9 }); N({ dur: 0.032, gain: 0.58, type: 'bandpass', f0: 2800, f1: 650, q: 1.3, when: 0.035 }); N({ dur: 0.22, gain: 0.42, type: 'lowpass', f0: 1200, f1: 260, q: 0.7, when: 0.012 }); T({ type: 'sine', f0: 155, f1: 55, dur: 0.18, gain: 0.5 }); N({ dur: 0.3, gain: 0.3, type: 'bandpass', f0: 2400, f1: 600, q: 0.8, when: 0.02 }); this._crackle(bus, { when: 0.03, count: 11, span: 0.25, gain: 0.16, f0: 3600, f1: 1300, dur: 0.014 }); break;
      case 'avocado':
        N({ dur: 0.36, gain: 0.45, type: 'lowpass', f0: 520, f1: 120, q: 0.7 }); T({ type: 'sine', f0: 112, f1: 43, dur: 0.28, gain: 0.5 }); N({ dur: 0.38, gain: 0.36, type: 'bandpass', f0: 400, f1: 150, q: 0.8, when: 0.02 }); T({ type: 'triangle', f0: 175, f1: 68, dur: 0.18, gain: 0.4, when: 0.2 }); N({ dur: 0.08, gain: 0.28, type: 'lowpass', f0: 500, f1: 120, when: 0.2 }); break;
      case 'dragonfruit':
        T({ type: 'sine', f0: 255, f1: 92, dur: 0.15, gain: 0.5 }); N({ dur: 0.34, gain: 0.41, type: 'bandpass', f0: 1800, f1: 300, q: 0.75 }); N({ dur: 0.3, gain: 0.28, type: 'bandpass', f0: 360, f1: 140, q: 0.8, when: 0.02 }); this._crackle(bus, { when: 0.07, count: 18, span: 0.42, gain: 0.1, f0: 4200, f1: 2200, dur: 0.012 }); break;
      case 'lemon':
        N({ dur: 0.23, gain: 0.34, type: 'bandpass', f0: 1250, f1: 4800, q: 1.1 }); N({ dur: 0.2, gain: 0.21, type: 'highpass', f0: 5200, f1: 1700, q: 0.8, when: 0.025 }); N({ dur: 0.3, gain: 0.32, type: 'bandpass', f0: 1900, f1: 380, q: 0.75, when: 0.015 }); T({ type: 'sine', f0: 205, f1: 82, dur: 0.13, gain: 0.36 }); this._bubbles(bus, [0.09, 0.15, 0.21, 0.27, 0.34], 650, 1500, 0.075); break;
      case 'grapes':
        for (let i = 0; i < 8; i++) { const tt = i * 0.035 + Math.random() * 0.02; T({ type: 'sine', f0: 250 + Math.random() * 200, f1: 105 + Math.random() * 70, dur: 0.055, gain: 0.19, when: tt }); N({ dur: 0.028, gain: 0.14, type: 'bandpass', f0: 1900, f1: 800, q: 1.2, when: tt }); } N({ dur: 0.34, gain: 0.33, type: 'bandpass', f0: 1300, f1: 340, q: 0.8, when: 0.02 }); T({ type: 'sine', f0: 140, f1: 52, dur: 0.2, gain: 0.42, when: 0.02 }); break;
      case 'mango':
        T({ type: 'sine', f0: 128, f1: 47, dur: 0.24, gain: 0.55 }); N({ dur: 0.45, gain: 0.45, type: 'bandpass', f0: 520, f1: 140, q: 0.75 }); N({ dur: 0.3, gain: 0.27, type: 'bandpass', f0: 1750, f1: 480, q: 0.75, when: 0.02 }); N({ dur: 0.27, gain: 0.3, type: 'bandpass', f0: 330, f1: 120, when: 0.12 }); this._bubbles(bus, [0.16, 0.24], 280, 520, 0.09); break;
      case 'kiwi':
        N({ dur: 0.34, gain: 0.38, type: 'bandpass', f0: 900, f1: 240, q: 0.75 }); T({ type: 'sine', f0: 162, f1: 65, dur: 0.16, gain: 0.4 }); N({ dur: 0.26, gain: 0.27, type: 'bandpass', f0: 380, f1: 130, q: 0.8, when: 0.04 }); this._crackle(bus, { when: 0.06, count: 11, span: 0.32, gain: 0.085, f0: 3300, f1: 1500, dur: 0.013 }); break;
      case 'durian':
        N({ dur: 0.085, gain: 0.54, type: 'bandpass', f0: 2100, f1: 470, q: 0.9 }); T({ type: 'sine', f0: 95, f1: 37, dur: 0.38, gain: 0.78 }); N({ dur: 0.46, gain: 0.47, type: 'lowpass', f0: 650, f1: 160, q: 0.7, when: 0.03 }); N({ dur: 0.36, gain: 0.33, type: 'bandpass', f0: 1300, f1: 280, q: 0.8, when: 0.02 }); this._crackle(bus, { when: 0.01, count: 14, span: 0.2, gain: 0.16, f0: 3400, f1: 1300, dur: 0.017 }); T({ type: 'sine', f0: 360, f1: 100, dur: 0.18, gain: 0.22, when: 0.14 }); break;
      case 'tomato':
        N({ dur: 0.4, gain: 0.5, type: 'bandpass', f0: 1600, f1: 240, q: 0.75 }); T({ type: 'sine', f0: 180, f1: 60, dur: 0.2, gain: 0.42 }); N({ dur: 0.25, gain: 0.3, type: 'bandpass', f0: 4500, f1: 1400, q: 0.8, when: 0.01 }); this._crackle(bus, { when: 0.11, count: 8, span: 0.3, gain: 0.085, f0: 4300, f1: 2300, dur: 0.012 }); break;
      case 'blueberry':
        for (let i = 0; i < 6; i++) { const tt = i * 0.038 + Math.random() * 0.015; T({ type: 'sine', f0: 300 + Math.random() * 250, f1: 500 + Math.random() * 450, dur: 0.065, gain: 0.17, when: tt }); } N({ dur: 0.28, gain: 0.26, type: 'bandpass', f0: 1500, f1: 360, q: 0.8, when: 0.01 }); T({ type: 'sine', f0: 140, f1: 55, dur: 0.14, gain: 0.32, when: 0.02 }); break;
      case 'egg':
        [0, 0.026, 0.052, 0.074].forEach((tt, i) => N({ dur: 0.021, gain: 0.43 + i * 0.05, type: 'bandpass', f0: 2700 + i * 320, f1: 4700, q: 1.8, when: tt })); T({ type: 'sine', f0: 125, f1: 55, dur: 0.12, gain: 0.34 }); T({ type: 'sine', f0: 270, f1: 78, dur: 0.14, gain: 0.38, when: 0.12 }); N({ dur: 0.26, gain: 0.32, type: 'lowpass', f0: 1100, f1: 230, q: 0.7, when: 0.12 }); this._crackle(bus, { when: 0.16, count: 10, span: 0.3, gain: 0.08, f0: 4000, f1: 1900, dur: 0.011 }); break;
      case 'ramenEgg':
        T({ type: 'sine', f0: 300, f1: 110, dur: 0.12, gain: 0.38 }); N({ dur: 0.38, gain: 0.44, type: 'bandpass', f0: 1300, f1: 250, q: 0.75 }); N({ dur: 0.38, gain: 0.34, type: 'lowpass', f0: 620, f1: 170, q: 0.7, when: 0.02 }); this._bubbles(bus, [0.1, 0.18], 240, 470, 0.11); N({ dur: 0.22, gain: 0.25, type: 'bandpass', f0: 2500, f1: 600, q: 0.7, when: 0.015 }); break;
      case 'duckEgg':
        [0, 0.03, 0.063].forEach((tt, i) => N({ dur: 0.022, gain: 0.4 + i * 0.07, type: 'bandpass', f0: 2650 + i * 260, f1: 4600, q: 1.6, when: tt })); T({ type: 'sine', f0: 132, f1: 50, dur: 0.18, gain: 0.4 }); N({ dur: 0.43, gain: 0.41, type: 'bandpass', f0: 900, f1: 220, q: 0.75, when: 0.05 }); T({ type: 'sine', f0: 255, f1: 75, dur: 0.16, gain: 0.28, when: 0.12 }); N({ dur: 0.27, gain: 0.14, type: 'highpass', f0: 4800, f1: 2500, q: 0.7, when: 0.1, attack: 0.04 }); break;
      case 'quailEggs':
        for (let i = 0; i < 8; i++) { const tt = i * 0.03 + Math.random() * 0.02; N({ dur: 0.019, gain: 0.25 + Math.random() * 0.16, type: 'bandpass', f0: 3200 + Math.random() * 1400, f1: 1300, q: 1.3, when: tt }); T({ type: 'sine', f0: 290 + i * 24, f1: 140, dur: 0.05, gain: 0.12, when: tt }); } N({ dur: 0.32, gain: 0.3, type: 'bandpass', f0: 1200, f1: 280, q: 0.8, when: 0.05 }); break;
      case 'teaEgg':
        [0, 0.024, 0.05, 0.082, 0.12].forEach((tt, i) => N({ dur: 0.021, gain: 0.35 + (i % 3) * 0.1, type: 'bandpass', f0: 2500 + i * 340, f1: 4200, q: 1.5, when: tt })); T({ type: 'sine', f0: 144, f1: 52, dur: 0.2, gain: 0.42, when: 0.02 }); N({ dur: 0.32, gain: 0.35, type: 'bandpass', f0: 1050, f1: 250, q: 0.8, when: 0.04 }); this._crackle(bus, { when: 0.06, count: 13, span: 0.3, gain: 0.12, f0: 3200, f1: 1300, dur: 0.015 }); break;
      case 'drumstick':
        N({ dur: 0.065, gain: 0.5, type: 'bandpass', f0: 2000, f1: 550, q: 0.8 }); T({ type: 'sine', f0: 165, f1: 55, dur: 0.19, gain: 0.48 }); N({ dur: 0.36, gain: 0.35, type: 'bandpass', f0: 650, f1: 170, q: 0.75, when: 0.01 }); this._crackle(bus, { when: 0.02, count: 15, span: 0.27, gain: 0.17, f0: 3100, f1: 1200, dur: 0.018 }); N({ dur: 0.25, gain: 0.22, type: 'bandpass', f0: 1400, f1: 350, q: 0.75, when: 0.06 }); break;
      case 'steak':
        N({ dur: 0.44, gain: 0.45, type: 'lowpass', f0: 520, f1: 150, q: 0.7 }); N({ dur: 0.2, gain: 0.42, type: 'bandpass', f0: 1800, f1: 310, q: 0.85 }); T({ type: 'sine', f0: 142, f1: 58, dur: 0.22, gain: 0.5 }); this._bubbles(bus, [0.11, 0.2, 0.28], 230, 520, 0.08); N({ dur: 0.3, gain: 0.25, type: 'bandpass', f0: 700, f1: 180, q: 0.8, when: 0.05 }); break;
      case 'sausage':
        N({ dur: 0.034, gain: 0.7, type: 'bandpass', f0: 2250, f1: 480, q: 1.1 }); T({ type: 'sine', f0: 650, f1: 410, dur: 0.05, gain: 0.22 }); T({ type: 'sine', f0: 148, f1: 55, dur: 0.2, gain: 0.43 }); N({ dur: 0.35, gain: 0.4, type: 'bandpass', f0: 1250, f1: 300, q: 0.8, when: 0.015 }); N({ dur: 0.3, gain: 0.24, type: 'lowpass', f0: 700, f1: 180, q: 0.7, when: 0.03 }); break;
      case 'meatball':
        T({ type: 'sine', f0: 125, f1: 45, dur: 0.3, gain: 0.74 }); T({ type: 'triangle', f0: 250, f1: 80, dur: 0.12, gain: 0.2 }); N({ dur: 0.38, gain: 0.42, type: 'bandpass', f0: 600, f1: 170, q: 0.75, when: 0.015 }); N({ dur: 0.22, gain: 0.29, type: 'bandpass', f0: 1800, f1: 420, q: 0.8, when: 0.02 }); this._bubbles(bus, [0.12, 0.2], 200, 430, 0.08); break;
      case 'bacon':
        N({ dur: 0.1, gain: 0.42, type: 'bandpass', f0: 3100, f1: 1300, q: 1.0 }); N({ dur: 0.08, gain: 0.32, type: 'bandpass', f0: 2400, f1: 1100, q: 1.0, when: 0.08 }); this._crackle(bus, { when: 0.02, count: 16, span: 0.32, gain: 0.16, f0: 3800, f1: 1500, dur: 0.019 }); T({ type: 'sine', f0: 150, f1: 60, dur: 0.12, gain: 0.25 }); N({ dur: 0.32, gain: 0.12, type: 'highpass', f0: 5600, f1: 2200, q: 0.7, when: 0.06, attack: 0.025 }); break;
      case 'tangyuan':
        T({ type: 'sine', f0: 220, f1: 82, dur: 0.15, gain: 0.42 }); N({ dur: 0.4, gain: 0.37, type: 'bandpass', f0: 430, f1: 140, q: 0.75 }); N({ dur: 0.33, gain: 0.31, type: 'lowpass', f0: 1000, f1: 210, q: 0.7, when: 0.02 }); T({ type: 'sine', f0: 148, f1: 52, dur: 0.17, gain: 0.4, when: 0.12 }); N({ dur: 0.2, gain: 0.27, type: 'bandpass', f0: 1200, f1: 300, q: 0.8, when: 0.13 }); this._bubbles(bus, [0.19, 0.26], 190, 390, 0.075); break;
      case 'flan':
        B({ f0: 310, f1: 150, dur: 0.4, gain: 0.28, wobble: 21, wobbleDepth: 34 }); T({ type: 'sine', f0: 145, f1: 58, dur: 0.2, gain: 0.38 }); N({ dur: 0.4, gain: 0.36, type: 'bandpass', f0: 650, f1: 170, q: 0.75, when: 0.01 }); N({ dur: 0.26, gain: 0.25, type: 'bandpass', f0: 1800, f1: 450, q: 0.75, when: 0.02 }); this._bubbles(bus, [0.13, 0.21], 320, 620, 0.075); break;
      case 'galaxy':
        N({ dur: 0.42, gain: 0.34, type: 'bandpass', f0: 1350, f1: 380, q: 0.8 }); T({ type: 'sine', f0: 165, f1: 62, dur: 0.18, gain: 0.35 }); this._bubbles(bus, [0.06, 0.12, 0.19, 0.27, 0.35, 0.44], 430, 1180, 0.08); [1046, 1318, 1568, 1760, 2093].forEach((f, i) => this._chime(bus, 0.04 + i * 0.075, f, 0.095, 0.62)); break;
      case 'peachSoda':
        T({ type: 'sine', f0: 210, f1: 76, dur: 0.14, gain: 0.35 }); N({ dur: 0.52, gain: 0.27, type: 'highpass', f0: 4200, f1: 1700, q: 0.65, attack: 0.012 }); N({ dur: 0.34, gain: 0.34, type: 'bandpass', f0: 1300, f1: 300, q: 0.75, when: 0.01 }); this._bubbles(bus, [0.05, 0.1, 0.16, 0.22, 0.29, 0.36, 0.45], 520, 1400, 0.085); break;
      case 'oceanStars':
        N({ dur: 0.32, gain: 0.32, type: 'bandpass', f0: 650, f1: 2700, q: 0.7, attack: 0.06 }); N({ dur: 0.46, gain: 0.37, type: 'bandpass', f0: 2300, f1: 500, q: 0.75, when: 0.08 }); T({ type: 'sine', f0: 152, f1: 56, dur: 0.2, gain: 0.33 }); this._bubbles(bus, [0.1, 0.18, 0.27, 0.36], 430, 1050, 0.075); [1318, 1568, 1976, 2349].forEach((f, i) => this._chime(bus, 0.07 + i * 0.085, f, 0.085, 0.55)); break;
      case 'gummyBear':
        B({ f0: 255, f1: 140, dur: 0.38, gain: 0.28, wobble: 22, wobbleDepth: 28 }); T({ type: 'sine', f0: 135, f1: 54, dur: 0.22, gain: 0.42 }); N({ dur: 0.36, gain: 0.33, type: 'bandpass', f0: 600, f1: 170, q: 0.8, when: 0.01 }); T({ type: 'sine', f0: 150, f1: 98, dur: 0.11, gain: 0.16, when: 0.18 }); T({ type: 'sine', f0: 130, f1: 86, dur: 0.1, gain: 0.11, when: 0.31 }); this._bubbles(bus, [0.11, 0.24], 380, 780, 0.075); break;
      default:
        T({ type: 'sine', f0: 170, f1: 55, dur: 0.22, gain: 0.5 }); N({ dur: 0.36, gain: 0.43, type: 'bandpass', f0: 1300, f1: 300, q: 0.8 }); break;
    }
  }

  _group(id) { for (const k of Object.keys(SOUND_GROUP)) if (SOUND_GROUP[k].has(id)) return k; return 'fruit'; }

  squish(id, pressure) {
    if (!this._can()) return; const p = clamp(pressure); const group = this._group(id); const now = performance.now(); if (now - this._lastSquish < 82) return; this._lastSquish = now;
    const bus = this._bus(0.08); const amp = 0.28 + 0.72 * p;
    if (group === 'crunchy') { this._noise(bus, { dur: 0.07 + p * 0.02, gain: 0.11 * amp, type: 'bandpass', f0: 1700 + p * 1100, f1: 600, q: 1.15 }); this._noise(bus, { dur: 0.06, gain: 0.07 * amp, type: 'lowpass', f0: 460, f1: 190, q: 0.7 }); if (Math.random() < 0.55) this._noise(bus, { dur: 0.011, gain: 0.1 * amp, type: 'bandpass', f0: 3800 + Math.random() * 700, f1: 1900, q: 1.5, when: 0.01 }); }
    else if (group === 'liquid') { this._noise(bus, { dur: 0.12, gain: 0.085 * amp, type: 'bandpass', f0: 950, f1: 300, q: 0.8 }); this._tone(bus, { type: 'sine', f0: 380 + p * 220, f1: 560 + p * 300, dur: 0.055, gain: 0.032 + 0.032 * p }); if (p > 0.5) this._tone(bus, { type: 'sine', f0: 680 + p * 110, f1: 900 + p * 120, dur: 0.04, gain: 0.028, when: 0.07 }); }
    else if (group === 'egg') { this._noise(bus, { dur: 0.03, gain: 0.075 * amp, type: 'bandpass', f0: 2800 + p * 500, f1: 1700, q: 1.6 }); this._tone(bus, { type: 'sine', f0: 165, f1: 112, dur: 0.075, gain: 0.045 * amp }); }
    else if (group === 'sticky') { this._noise(bus, { dur: 0.15, gain: 0.09 * amp, type: 'lowpass', f0: 430, f1: 150, q: 0.8 }); this._tone(bus, { type: 'sine', f0: 185 + p * 30, f1: 130 + p * 25, dur: 0.11, gain: 0.045 * amp, vibrato: { rate: 18, depth: 12 } }); }
    else if (group === 'meat') { this._noise(bus, { dur: 0.13, gain: 0.095 * amp, type: 'bandpass', f0: 520, f1: 190, q: 0.8 }); this._noise(bus, { dur: 0.08, gain: 0.055 * amp, type: 'lowpass', f0: 330, f1: 130, q: 0.7 }); }
    else if (group === 'melon') { this._noise(bus, { dur: 0.1, gain: 0.13 * amp, type: 'bandpass', f0: 600, f1: 230, q: 0.8 }); this._tone(bus, { type: 'sine', f0: 140, f1: 92, dur: 0.08, gain: 0.04 * amp }); }
    else if (group === 'berry') { this._noise(bus, { dur: 0.085, gain: 0.1 * amp, type: 'bandpass', f0: 1650, f1: 500, q: 0.85 }); if (Math.random() < 0.55) this._noise(bus, { dur: 0.011, gain: 0.07 * amp, type: 'bandpass', f0: 4300, f1: 2200, q: 1.4 }); }
    else if (group === 'citrus') { this._noise(bus, { dur: 0.12, gain: 0.095 * amp, type: 'bandpass', f0: 1700, f1: 450, q: 0.9 }); this._noise(bus, { dur: 0.06, gain: 0.045 * amp, type: 'highpass', f0: 4800, f1: 3200, q: 0.7, when: 0.02 }); }
    else { this._noise(bus, { dur: 0.11, gain: 0.1 * amp, type: 'bandpass', f0: 780, f1: 240, q: 0.8 }); this._tone(bus, { type: 'sine', f0: 105, f1: 82, dur: 0.08, gain: 0.04 * amp }); }
  }

  release(id) {
    if (!this._can()) return; const g = this._group(id); const bus = this._bus(0.08); if (g === 'sticky' || g === 'liquid') this._boing(bus, { f0: g === 'liquid' ? 290 : 250, f1: 160, dur: 0.22, gain: 0.09, wobble: 16, wobbleDepth: 16 }); else this._tone(bus, { type: 'sine', f0: 150, f1: 215, dur: 0.12, gain: 0.055, attack: 0.005 });
  }

  impact(tool) {
    if (!this._can()) return; const bus = this._bus(0.16);
    if (tool === 'mallet') { this._tone(bus, { type: 'triangle', f0: 265, f1: 155, dur: 0.07, gain: 0.3 }); this._noise(bus, { dur: 0.055, gain: 0.27, type: 'bandpass', f0: 1650, f1: 600, q: 0.9 }); this._tone(bus, { type: 'sine', f0: 104, f1: 62, dur: 0.08, gain: 0.23 }); }
    else if (tool === 'sledge') { this._tone(bus, { type: 'triangle', f0: 540, f1: 290, dur: 0.2, gain: 0.27 }); this._tone(bus, { type: 'sine', f0: 845, f1: 720, dur: 0.1, gain: 0.12 }); this._noise(bus, { dur: 0.11, gain: 0.42, type: 'bandpass', f0: 3900, f1: 1100, q: 0.8 }); this._tone(bus, { type: 'sine', f0: 92, f1: 36, dur: 0.33, gain: 0.64 }); }
  }

  roll(pressure = 0.5) {
    if (!this._can()) return; const now = performance.now(); if (now - this._lastRoll < 110) return; this._lastRoll = now; const bus = this._bus(0.1); this._noise(bus, { dur: 0.13, gain: 0.07 + pressure * 0.05, type: 'bandpass', f0: 460 + pressure * 220, f1: 260, q: 1.4 }); this._tone(bus, { type: 'triangle', f0: 145 + pressure * 30, f1: 98 + pressure * 20, dur: 0.07, gain: 0.03 });
  }

  uiTick(kind = 'tap') {
    if (!this._can()) return; const bus = this._bus(0.05); if (kind === 'click') this._tone(bus, { type: 'sine', f0: 880, f1: 620, dur: 0.045, gain: 0.08 }); else if (kind === 'open') { this._tone(bus, { type: 'sine', f0: 520, f1: 760, dur: 0.07, gain: 0.09 }); this._tone(bus, { type: 'sine', f0: 780, f1: 1040, dur: 0.07, gain: 0.06, when: 0.055 }); } else if (kind === 'close') this._tone(bus, { type: 'sine', f0: 640, f1: 420, dur: 0.06, gain: 0.07 }); else this._tone(bus, { type: 'sine', f0: 680, f1: 520, dur: 0.035, gain: 0.045 });
  }

  success() { if (!this._can()) return; const bus = this._bus(0.25); this._chime(bus, 0, 1046, 0.1, 0.45); this._chime(bus, 0.08, 1318, 0.09, 0.45); this._chime(bus, 0.16, 1568, 0.085, 0.55); }
}

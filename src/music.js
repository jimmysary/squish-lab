import { TRACKS } from './music/tracks.js';

function formatTime(sec) { if (!Number.isFinite(sec)) return '0:00'; const s = Math.max(0, Math.round(sec)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

export class MusicPlayer {
  constructor() {
    this.tracks = TRACKS; this.index = 0; this.playing = false; this.started = false; this.userEnabled = true; this._resumeOnVisible = false;
    this.audio = new Audio(); this.audio.preload = 'metadata'; this.audio.loop = true; this.audio.volume = 0.56; this.audio.setAttribute('playsinline', '');
    this.listeners = new Set();
    this.audio.addEventListener('play', () => { this.playing = true; this._emit('state'); });
    this.audio.addEventListener('pause', () => { this.playing = false; this._emit('state'); });
    this.audio.addEventListener('timeupdate', () => this._emit('progress'));
    this.audio.addEventListener('loadedmetadata', () => this._emit('progress'));
    this.audio.addEventListener('error', () => this._emit('error', { track: this.track }));
    this.audio.addEventListener('ended', () => { if (this.playing && this.audio.loop) { /* audio.loop handles repeat */ } });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { if (this.playing) { this._resumeOnVisible = true; this.audio.pause(); } }
      else if (this._resumeOnVisible) { this._resumeOnVisible = false; this.audio.play().catch(() => {}); }
    });
    try { const saved = Number(localStorage.getItem('poplab-track-index')); if (Number.isInteger(saved) && saved >= 0 && saved < this.tracks.length) this.index = saved; } catch {}
    this._applySource();
  }

  get track() { return this.tracks[this.index] || this.tracks[0]; }
  get progress() { const d = this.audio.duration; if (!Number.isFinite(d) || d <= 0) return 0; return Math.min(1, Math.max(0, this.audio.currentTime / d)); }
  get timeLabel() { return formatTime(this.audio.currentTime || 0); }
  get durationLabel() { return formatTime(Number.isFinite(this.audio.duration) ? this.audio.duration : this.track?.duration || 0); }

  _emit(type, data) { for (const fn of this.listeners) { try { fn(type, this, data); } catch (err) { console.error(err); } } }
  subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }

  _resolve(file) { return new URL('music/' + encodeURIComponent(file), document.baseURI).href; }
  _applySource() { const t = this.track; if (!t) return; this.audio.src = this._resolve(t.file); try { this.audio.load(); } catch {} }

  async start() {
    if (!this.tracks.length) return false;
    this.started = true; this.userEnabled = true;
    if (!this.audio.src) this._applySource();
    try { await this.audio.play(); return true; } catch (err) { this.playing = false; this._emit('state'); return false; }
  }

  async playIndex(i) {
    if (!this.tracks.length) return; i = (i + this.tracks.length) % this.tracks.length; this.index = i; this.started = true; this.userEnabled = true;
    try { localStorage.setItem('poplab-track-index', String(i)); } catch {}
    this._applySource(); this._emit('state');
    try { await this.audio.play(); } catch (err) { this.playing = false; this._emit('state'); }
  }

  async toggle() {
    if (!this.started) return this.start();
    if (this.playing) { this.audio.pause(); this.userEnabled = false; return; }
    this.userEnabled = true; try { await this.audio.play(); } catch { this.playing = false; this._emit('state'); }
  }

  async next() { await this.playIndex(this.index + 1); }
  async prev() { await this.playIndex(this.index - 1); }
  async setTrack(i) { if (i === this.index && this.playing) return; await this.playIndex(i); }
  async setUserEnabled(v) { this.userEnabled = !!v; if (v) { if (this.started) { try { await this.audio.play(); } catch {} } } else { this.audio.pause(); } this._emit('state'); }
  pause() { this.audio.pause(); }
}

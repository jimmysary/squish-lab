import './style.css';
import { Game } from './game.js';
import { MusicPlayer } from './music.js';
import { initUI } from './ui.js';

function hasWebGL() {
  try { const c = document.createElement('canvas'); return !!(window.WebGL2RenderingContext && c.getContext('webgl2')); } catch { return false; }
}

function showFallback(reason) {
  const fallback = document.getElementById('webgl-fallback'); const overlay = document.getElementById('start-overlay'); const app = document.getElementById('app');
  if (overlay) overlay.hidden = true; if (fallback) fallback.hidden = false; if (app) app.classList.add('is-error');
  console.error('[PopLab]', reason);
}

function boot() {
  const app = document.getElementById('app'); const canvas = document.getElementById('scene');
  if (!hasWebGL()) { showFallback('WebGL is not available'); return; }
  try {
    const game = new Game(canvas, app); const music = new MusicPlayer(); const ui = initUI(game, music);
    window.__poplab = { game, music, ui };
    let last = performance.now();
    const frame = (now) => {
      requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      game.update(dt); game.render();
    };
    requestAnimationFrame(frame);
  } catch (err) { showFallback(err); }
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

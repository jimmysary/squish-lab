import { CATEGORIES, CATEGORY_ORDER, ITEMS, ITEM_BY_ID, ITEM_COUNT } from './items/index.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const pad2 = (n) => String(n).padStart(2, '0');
const formatTime = (sec) => { if (!Number.isFinite(sec)) return '0:00'; const s = Math.max(0, Math.round(sec)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const HINTS = {
  hand: { text: '按住果子用力捏 · 滑动旋转视角', icon: '#i-hand' },
  mallet: { text: '轻点果子敲一锤 · 连敲三下就爆', icon: '#i-mallet' },
  roller: { text: '按住果子来回擀 · 滑动旋转视角', icon: '#i-roller' },
  sledge: { text: '一锤定音 · 轻点一下直接爆开', icon: '#i-sledge' },
};

export function initUI(game, music) {
  const app = $('#app'); const stageEl = $('#stage');
  const startOverlay = $('#start-overlay'); const startBtn = $('#start-btn');
  const modalLayer = $('#modal-layer'); const collectionSheet = $('#collection-sheet'); const musicSheet = $('#music-sheet'); const helpModal = $('#help-modal');
  const collectionBtn = $('#collection-btn'); const musicBtn = $('#music-btn'); const helpBtn = $('#help-btn'); const brandBtn = $('#brand-btn');
  const burstLayer = $('#burst-layer'); const liveRegion = $('#live-region'); const toastEl = $('#toast');
  const meterEl = $('#meter'); const meterFill = $('#meter-fill'); const meterLabel = $('#meter-label');
  const collectionGrid = $('#collection-grid'); const collectionFilters = $('#collection-filters'); const collectionTitleCount = $('#collection-title-count'); const collectionBadge = $('#collection-badge');
  const totalCount = $('#total-count'); const trackList = $('#track-list'); const npEl = $('#now-playing'); const npCover = $('#np-cover');
  const npKicker = $('#np-kicker'); const npTitle = $('#np-title'); const npSub = $('#np-sub'); const npProgressFill = $('#np-progress-fill');
  const musicPlay = $('#music-play'); const musicPrev = $('#music-prev'); const musicNext = $('#music-next');
  const sfxToggle = $('#sfx-toggle'); const musicToggle = $('#music-toggle');
  const toolButtons = $$('.tool-btn'); const hintPill = $('#hint-pill'); const hintUse = hintPill.querySelector('use'); const hintText = $('#hint-text');
  const itemName = $('#item-name'); const itemEn = $('#item-en'); const itemDesc = $('#item-desc'); const itemIndex = $('#item-index'); const catBadge = $('#cat-badge');
  let activeModal = null; let lastFocus = null; let collectionFilter = 'all'; let toastTimer = 0; let starting = false;
  let sfxPref = true, musicPref = true;
  try { sfxPref = localStorage.getItem('poplab-sfx-enabled') !== '0'; musicPref = localStorage.getItem('poplab-music-enabled') !== '0'; } catch {}
  game.sfx.setEnabled(sfxPref); if (!musicPref) music.userEnabled = false;
  sfxToggle.checked = sfxPref; musicToggle.checked = musicPref;

  function showToast(message, duration = 2200) {
    toastEl.textContent = message; toastEl.classList.add('is-visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), duration);
  }
  function renderStats() {
    totalCount.textContent = String(game.total); collectionBadge.textContent = String(game.seen.size);
    collectionTitleCount.textContent = `${game.seen.size} / ${ITEM_COUNT}`;
    if (activeModal === 'collection') buildCollectionGrid();
  }

  function renderItem(def) {
    if (!def) return;
    const cat = def.categoryInfo || CATEGORIES[def.category];
    itemName.textContent = def.name; itemEn.textContent = def.en; itemDesc.textContent = def.desc; itemIndex.textContent = pad2(def.no); catBadge.textContent = cat.name;
    app.style.setProperty('--accent', cat.accent); app.style.setProperty('--accent-ink', cat.accentInk);
    renderProgress(0);
    if (activeModal === 'collection') buildCollectionGrid();
  }

  function renderProgress(value) {
    const p = Math.max(0, Math.min(1, Number(value) || 0)); const pct = Math.round(p * 100);
    meterFill.style.width = `${p * 100}%`; meterEl.setAttribute('aria-valuenow', String(pct)); meterEl.classList.toggle('is-max', p >= 0.999);
    meterLabel.innerHTML = `捏爆进度 <b>${pct}%</b>`;
  }

  function renderTool(tool) {
    toolButtons.forEach((btn) => { const active = btn.dataset.tool === tool; btn.classList.toggle('is-active', active); btn.setAttribute('aria-checked', active ? 'true' : 'false'); btn.tabIndex = active ? 0 : -1; });
    app.dataset.tool = tool; const hint = HINTS[tool] || HINTS.hand; hintText.textContent = hint.text; hintUse.setAttribute('href', hint.icon);
    hintPill.classList.remove('is-pulse'); void hintPill.offsetWidth; hintPill.classList.add('is-pulse');
  }

  function spawnBurst(def) {
    const flash = document.createElement('div'); flash.className = 'burst-flash'; burstLayer.append(flash); setTimeout(() => flash.remove(), 480);
    const word = document.createElement('div'); word.className = 'burst-word';
    word.style.setProperty('--rot', `${(Math.random() * 14 - 8).toFixed(1)}deg`); word.style.setProperty('--burst', def.burstColor || def.categoryInfo.accent);
    const main = document.createElement('span'); main.textContent = def.burst || '啵！';
    const small = document.createElement('small'); small.append('解压值 '); const b = document.createElement('b'); b.textContent = '+1'; small.append(b);
    word.append(main, small); burstLayer.append(word); setTimeout(() => word.remove(), 1400);
    stageEl.classList.remove('is-shaking'); void stageEl.offsetWidth; stageEl.classList.add('is-shaking'); setTimeout(() => stageEl.classList.remove('is-shaking'), 380);
    liveRegion.textContent = `${def.name}，${String(def.burst || '啵').replace(/[！!！～~]/g, '')}！解压值加一。`;
    try { if (navigator.vibrate) navigator.vibrate([16, 22, 42]); } catch {}
  }

  /* ── Collection ─────────────────────────────────────── */
  function buildFilters() {
    const counts = {}; ITEMS.forEach((it) => { counts[it.category] = (counts[it.category] || 0) + 1; });
    const frag = document.createDocumentFragment();
    const defs = [{ key: 'all', label: '全部', count: ITEMS.length }, ...CATEGORY_ORDER.map((key) => ({ key, label: CATEGORIES[key].name, count: counts[key] || 0 }))];
    defs.forEach((d) => { const btn = document.createElement('button'); btn.type = 'button'; btn.className = `filter-chip${d.key === collectionFilter ? ' is-active' : ''}`; btn.dataset.filter = d.key; btn.setAttribute('role', 'tab'); btn.setAttribute('aria-selected', d.key === collectionFilter ? 'true' : 'false'); btn.textContent = `${d.label} ${d.count}`; frag.append(btn); });
    collectionFilters.replaceChildren(frag);
  }
  function buildCollectionGrid() {
    const frag = document.createDocumentFragment();
    for (const def of ITEMS) { if (collectionFilter !== 'all' && def.category !== collectionFilter) continue; const seen = game.seen.has(def.id); const current = game.currentId === def.id && seen;
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = `collection-card ${seen ? 'is-seen' : 'is-locked'}${current ? ' is-current' : ''}`; btn.dataset.itemId = def.id; btn.dataset.seen = seen ? '1' : '0';
      btn.style.setProperty('--card-a', def.bg[0]); btn.style.setProperty('--card-b', def.bg[1]);
      btn.setAttribute('aria-label', seen ? `${def.name}，第 ${def.no} 号，点击让它上台` : `第 ${def.no} 号，未解锁`);
      if (seen) { btn.innerHTML = `<span class="cc-num">${pad2(def.no)}</span><span class="cc-emoji">${def.emoji}</span><span class="cc-text"><span class="cc-name"></span><span class="cc-cat"></span></span>${current ? '<span class="cc-current">在台上</span>' : ''}`; $('.cc-name', btn).textContent = def.name; $('.cc-cat', btn).textContent = `${def.categoryInfo.name} · ${def.categoryInfo.en}`; }
      else { btn.innerHTML = `<span class="cc-num">${pad2(def.no)}</span><span class="cc-emoji">?</span><span class="cc-text"><span class="cc-name">未解锁</span><span class="cc-cat">捏爆它就能点亮</span></span>`; }
      frag.append(btn);
    }
    if (!frag.childNodes.length) { const empty = document.createElement('p'); empty.className = 'sheet-lead'; empty.textContent = '这个分类还没有登场，换个分类看看。'; collectionGrid.replaceChildren(empty); } else collectionGrid.replaceChildren(frag);
  }

  /* ── Music sheet ────────────────────────────────────── */
  const tracks = music.tracks || [];
  function buildTrackList() {
    const frag = document.createDocumentFragment();
    tracks.forEach((track, i) => {
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'track-row'; btn.dataset.track = String(i); btn.setAttribute('role', 'option'); btn.setAttribute('aria-selected', 'false');
      btn.innerHTML = `<span class="track-index">${pad2(i + 1)}</span><span class="track-eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="track-meta"><span class="track-title"></span><span class="track-sub"></span></span><span class="track-dur">${formatTime(track.duration || 0)}</span>`;
      $('.track-title', btn).textContent = track.title; $('.track-sub', btn).textContent = `${track.subtitle || ''}${track.key ? ' · ' + track.key : ''}${track.bpm ? ' · ' + track.bpm + ' BPM' : ''}`;
      frag.append(btn);
    });
    trackList.replaceChildren(frag); const titleSpan = $('#music-title span'); if (titleSpan) titleSpan.textContent = `${tracks.length} 首`;
  }

  function renderMusic() {
    const track = music.track; if (!track) return; const playing = music.playing;
    npTitle.textContent = track.title; npSub.textContent = `${track.key || ''} · ${track.bpm || ''} BPM · ${track.mood || ''}`;
    npKicker.textContent = playing ? 'NOW PLAYING' : (music.started ? 'PAUSED · 轻触继续' : 'READY · 点击播放');
    npEl.classList.toggle('is-playing', playing); npCover.style.background = `linear-gradient(140deg, #ffe29a, ${track.accent || '#ff9d55'})`;
    const use = musicPlay.querySelector('use'); use.setAttribute('href', playing ? '#i-pause' : '#i-play'); musicPlay.setAttribute('aria-label', playing ? '暂停播放' : '播放钢琴曲');
    musicBtn.classList.toggle('is-playing', playing); musicBtn.setAttribute('aria-label', playing ? '打开歌单，正在播放' : '打开歌单');
    if (musicSheet && !musicSheet.hidden) renderMusicProgress();
    for (const row of $$('.track-row', trackList)) { const i = Number(row.dataset.track); const active = i === music.index; row.classList.toggle('is-active', active); row.classList.toggle('is-playing', active && playing); row.setAttribute('aria-selected', active ? 'true' : 'false'); }
  }
  function renderMusicProgress() { npProgressFill.style.width = `${(music.progress || 0) * 100}%`; }
  music.subscribe((type) => {
    if (type === 'progress') { if (activeModal === 'music') renderMusicProgress(); return; }
    if (type === 'error') { showToast('这首钢琴曲没加载出来，换一首试试～', 2600); return; }
    renderMusic();
  });

  /* ── Modal management ───────────────────────────────── */
  function getFocusable() { return $$('button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])', modalLayer).filter((el) => el.offsetParent !== null); }
  function openModal(name) {
    if (!game.started) return; game.interrupt(); lastFocus = document.activeElement; activeModal = name;
    modalLayer.hidden = false; modalLayer.classList.toggle('is-help', name === 'help'); modalLayer.setAttribute('aria-hidden', 'false');
    collectionSheet.hidden = name !== 'collection'; musicSheet.hidden = name !== 'music'; helpModal.hidden = name !== 'help';
    if (name === 'collection') buildCollectionGrid(); if (name === 'music') { renderMusic(); renderMusicProgress(); }
    game.sfx.uiTick('open');
    const focusFirst = () => { const f = getFocusable(); if (f.length) f[0].focus({ preventScroll: true }); };
    requestAnimationFrame(focusFirst); setTimeout(() => { if (activeModal === name && !modalLayer.contains(document.activeElement)) focusFirst(); }, 70);
  }
  function closeModal() {
    if (!activeModal) return; activeModal = null; modalLayer.hidden = true; modalLayer.setAttribute('aria-hidden', 'true'); modalLayer.classList.remove('is-help');
    collectionSheet.hidden = true; musicSheet.hidden = true; helpModal.hidden = true; game.sfx.uiTick('close');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
  }

  /* ── Event wiring ───────────────────────────────────── */
  startBtn.addEventListener('click', () => {
    if (starting) return; starting = true; startBtn.disabled = true; app.dataset.state = 'playing';
    startOverlay.classList.add('is-leaving'); startOverlay.setAttribute('aria-hidden', 'true');
    game.start(); if (musicPref) music.start(); else music.userEnabled = false;
    setTimeout(() => { startOverlay.hidden = true; startBtn.disabled = false; starting = false; }, 680);
    setTimeout(() => { game.sfx.uiTick('open'); }, 420);
  });

  toolButtons.forEach((btn) => btn.addEventListener('click', () => game.setTool(btn.dataset.tool)));
  collectionBtn.addEventListener('click', () => openModal('collection'));
  musicBtn.addEventListener('click', () => openModal('music'));
  helpBtn.addEventListener('click', () => openModal('help')); brandBtn.addEventListener('click', () => openModal('help'));
  $$('[data-close-modal]', modalLayer).forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); closeModal(); }));
  modalLayer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab' || !activeModal) return; const f = getFocusable(); if (!f.length) return; const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  collectionFilters.addEventListener('click', (e) => { const btn = e.target.closest('[data-filter]'); if (!btn) return; collectionFilter = btn.dataset.filter; $$('.filter-chip', collectionFilters).forEach((b) => { const active = b === btn; b.classList.toggle('is-active', active); b.setAttribute('aria-selected', active ? 'true' : 'false'); }); buildCollectionGrid(); game.sfx.uiTick('tap'); });
  collectionGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-item-id]'); if (!card) return; const id = card.dataset.itemId; const def = ITEM_BY_ID[id];
    if (card.dataset.seen !== '1') { game.sfx.uiTick('tap'); showToast(`「${def.name}」还没解锁，先捏爆一个随机好物吧。`); return; }
    if (game.state !== 'playing') { showToast('等这一口爆完，再让它上台～'); return; }
    if (id === game.currentId) { showToast('它已经在台上啦，快捏爆它。'); return; }
    if (game.chooseItem(id)) { closeModal(); showToast(`「${def.name}」重新上台，这次打算怎么捏？`); }
  });

  trackList.addEventListener('click', (e) => { const row = e.target.closest('.track-row'); if (!row) return; const i = Number(row.dataset.track); if (i === music.index) { if (!music.started) { musicPref = true; persistPrefs(); music.start(); } else music.toggle(); } else music.playIndex(i); game.sfx.uiTick('tap'); });
  musicPlay.addEventListener('click', () => { if (!music.started) { musicPref = true; persistPrefs(); music.start(); } else { if (!music.playing) musicPref = true; persistPrefs(); music.toggle(); } });
  musicPrev.addEventListener('click', () => { if (!music.started) { musicPref = true; persistPrefs(); music.start(); } else music.prev(); game.sfx.uiTick('tap'); });
  musicNext.addEventListener('click', () => { if (!music.started) { musicPref = true; persistPrefs(); music.start(); } else music.next(); game.sfx.uiTick('tap'); });

  function persistPrefs() { try { localStorage.setItem('poplab-sfx-enabled', sfxPref ? '1' : '0'); localStorage.setItem('poplab-music-enabled', musicPref ? '1' : '0'); } catch {} sfxToggle.checked = sfxPref; musicToggle.checked = musicPref; }
  sfxToggle.addEventListener('change', () => { sfxPref = sfxToggle.checked; game.sfx.setEnabled(sfxPref); persistPrefs(); if (sfxPref) game.sfx.uiTick('tap'); });
  musicToggle.addEventListener('change', () => { musicPref = musicToggle.checked; music.userEnabled = musicPref; persistPrefs(); if (musicPref) { if (!music.started) music.start(); else music.setUserEnabled(true); } else music.setUserEnabled(false); });

  document.addEventListener('keydown', (e) => {
    if (activeModal) { if (e.key === 'Escape') { e.preventDefault(); closeModal(); } return; }
    if (!game.started) return; if (e.metaKey || e.ctrlKey || e.altKey) return;
    const map = { '1': 'hand', '2': 'mallet', '3': 'roller', '4': 'sledge' }; if (map[e.key]) { const btn = toolButtons.find((b) => b.dataset.tool === map[e.key]); if (btn) btn.click(); }
  });

  game.on('item', (detail) => renderItem(detail.def));
  game.on('progress', (detail) => renderProgress(detail.value));
  game.on('tool', (detail) => renderTool(detail.tool));
  game.on('stats', () => { renderStats(); });
  game.on('smash', (detail) => { spawnBurst(detail.def); });
  game.on('started', () => { app.dataset.state = 'playing'; });

  /* ── Initial paint ──────────────────────────────────── */
  buildFilters(); buildCollectionGrid(); buildTrackList();
  renderStats(); renderItem(game.currentDef); renderTool(game.tool); renderMusic(); renderMusicProgress();
  try { if (window.matchMedia('(pointer:fine)').matches) requestAnimationFrame(() => startBtn.focus({ preventScroll: true })); } catch {}

  return { openModal, closeModal, showToast, renderItem, renderStats };
}

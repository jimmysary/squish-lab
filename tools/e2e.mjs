import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const URL = process.env.POPLAB_URL || 'http://127.0.0.1:4173/';
const EDGE = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const OUT = path.resolve('test-results'); fs.mkdirSync(OUT, { recursive: true });
const logs = []; const errors = []; const results = [];
function check(cond, message) { if (!cond) throw new Error('CHECK FAILED: ' + message); results.push(message); console.log('  ✓ ' + message); }
function attach(page, label) { page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logs.push(`[${label}][${m.type()}] ${m.text()}`); }); page.on('pageerror', (e) => errors.push(`[${label}] ${e.stack || e.message}`)); }
async function snap(page, name) { await page.screenshot({ path: path.join(OUT, name) }); console.log('  · screenshot ' + name); }
async function waitPlaying(page) { await page.waitForFunction(() => window.__poplab && window.__poplab.game.state === 'playing' && window.__poplab.game.itemObj, null, { timeout: 15000 }); }
async function itemPoint(page) { return await page.evaluate(() => { const g = window.__poplab.game; const v = g.centerWorld.clone().project(g.stage.camera); const r = g.canvas.getBoundingClientRect(); return { x: r.left + (v.x * 0.5 + 0.5) * r.width, y: r.top + (-v.y * 0.5 + 0.5) * r.height }; }); }
async function drag(page, x1, y1, x2, y2, steps = 24, delay = 12) { await page.mouse.move(x1, y1); await page.mouse.down(); for (let i = 1; i <= steps; i++) { await page.mouse.move(x1 + (x2 - x1) * i / steps, y1 + (y2 - y1) * i / steps); await page.waitForTimeout(delay); } await page.mouse.up(); }

const browser = await chromium.launch({ headless: true, executablePath: EDGE, args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: 'zh-CN' });
const page = await context.newPage(); attach(page, 'mobile');
try {
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForFunction(() => window.__poplab && window.__poplab.game, null, { timeout: 30000 });
  await page.waitForTimeout(1200);
  check((await page.title()).includes('捏爆研究所'), 'document title is branded');
  check(await page.locator('#start-overlay').isVisible(), 'intro overlay visible before start');
  const base = await page.evaluate(() => { const { game, music } = window.__poplab; return { id: game.currentId, items: game.bag.length, saved: game.total, tracks: music.tracks.length, fallback: !document.querySelector('#webgl-fallback').hidden, canvas: [game.canvas.width, game.canvas.height], gl: game.stage.renderer.getContext().getParameter(game.stage.renderer.getContext().VERSION) }; });
  check(base.id === 'peach', 'first hero item is peach'); check(!base.fallback, 'WebGL canvas initialized without fallback');
  await snap(page, '01-intro-mobile.png');
  await page.locator('#start-btn').click();
  await page.waitForFunction(() => window.__poplab.game.state === 'playing', null, { timeout: 20000 });
  await page.waitForTimeout(900);
  check(await page.locator('#start-overlay').isHidden(), 'intro overlay leaves after start');
  check(await page.evaluate(() => window.__poplab.music.playing || window.__poplab.music.audio.readyState >= 1), 'piano music started or is loading');
  await page.evaluate(() => { const g = window.__poplab.game; g.stage.setAutoRotate(false); g.stage.renderer.render(g.stage.scene, g.stage.camera); });
  await page.waitForTimeout(300);
  await snap(page, '02-peach-game-mobile.png');

  // Collection sheet
  await page.locator('#collection-btn').click(); await page.waitForTimeout(400);
  check(await page.locator('#collection-sheet').isVisible(), 'collection sheet opens');
  check(await page.locator('.collection-card').count() === 30, 'collection shows all 30 items');
  check(await page.locator('.collection-card.is-seen').count() === 0, 'collection starts fully locked for a clean profile');
  await snap(page, '03-collection-mobile.png');
  await page.locator('.filter-chip[data-filter="egg"]').click(); await page.waitForTimeout(200);
  check(await page.locator('.collection-card').count() === 5, 'collection category filter narrows to five eggs');
  await page.locator('.filter-chip[data-filter="all"]').click(); await page.waitForTimeout(200);
  check(await page.locator('.collection-card').count() === 30, 'collection All filter restores 30 cards');
  await page.locator('#collection-sheet .round-close').click(); await page.waitForTimeout(250);

  // Music sheet
  await page.locator('#music-btn').click(); await page.waitForTimeout(400);
  check(await page.locator('.track-row').count() === 6, 'music sheet lists six original piano tracks');
  check(await page.locator('#music-sheet').isVisible(), 'music sheet opens');
  await snap(page, '04-music-mobile.png');
  const t0 = await page.evaluate(() => window.__poplab.music.index);
  await page.locator('#music-next').click(); await page.waitForFunction((i) => window.__poplab.music.index !== i, t0, { timeout: 6000 });
  const nextTitle = await page.locator('#np-title').textContent(); const expectedNext = await page.evaluate(() => window.__poplab.music.track.title);
  check(nextTitle === expectedNext, 'next button switches the piano track and updates the player card');
  await page.locator('#music-prev').click(); await page.waitForFunction((i) => window.__poplab.music.index === i, t0, { timeout: 6000 });
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  check(await page.locator('#modal-layer').isHidden(), 'Escape closes the sheet');

  // Hand squeeze: hold until squash threshold
  await page.evaluate(() => { window.__burstLog = []; new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.classList && n.classList.contains('burst-word')) window.__burstLog.push(n.textContent); }).observe(document.querySelector('#burst-layer'), { childList: true }); });
  let pt = await itemPoint(page); await page.mouse.move(pt.x, pt.y); await page.mouse.down();
  await page.waitForTimeout(450); await snap(page, '05-hand-squeeze.png');
  await page.waitForFunction(() => window.__poplab.game.state === 'smashing', null, { timeout: 20000 });
  await page.mouse.up(); await page.waitForTimeout(60);
  const afterHand = await page.evaluate(() => { const g = window.__poplab.game; return { total: g.total, seen: [...g.seen], word: window.__burstLog[0] || document.querySelector('.burst-word > span')?.textContent || '', fx: g.fx.batches.length, decal: !!g.fx.decal, mixer: g.stage.controls.getAzimuthalAngle() }; });
  console.log('  afterHand =', JSON.stringify(afterHand));
  check(afterHand.total === 1 && afterHand.seen.length === 1, 'hand squeeze smashes and records the item');
  check(afterHand.word.length > 0 && afterHand.fx > 0 && afterHand.decal, 'burst word, 3D particles and decal all fire');
  await snap(page, '06-hand-smash.png');
  await waitPlaying(page); await page.waitForTimeout(550);
  const nextId = await page.evaluate(() => window.__poplab.game.currentId);
  check(nextId !== 'peach', 'next random item cycles in after smash');
  check(await page.locator('#total-count').textContent() === '1', 'HUD counter updates to one');
  await snap(page, '07-next-item-mobile.png');

  // Small mallet, three taps
  await page.locator('.tool-btn[data-tool="mallet"]').click(); await page.waitForTimeout(300);
  check(await page.evaluate(() => window.__poplab.game.tool === 'mallet'), 'mallet tool selected');
  let smashed = false;
  for (let i = 0; i < 3; i++) {
    await page.waitForFunction(() => window.__poplab.game.state === 'playing' && !window.__poplab.game.toolRig.busy, null, { timeout: 5000 });
    pt = await itemPoint(page); await page.mouse.click(pt.x, pt.y);
    await page.waitForTimeout(380); if (i === 0) await snap(page, '08-mallet-hit.png');
    await page.waitForTimeout(420);
    if (i < 2) check(await page.evaluate(() => window.__poplab.game.state === 'playing'), `mallet hit ${i + 1} does not smash immediately`);
    else { await page.waitForFunction(() => window.__poplab.game.state === 'smashing', null, { timeout: 12000 }); smashed = true; }
  }
  check(smashed, 'three mallet hits smash the item'); await page.waitForTimeout(250); await snap(page, '09-mallet-smash.png');
  await waitPlaying(page); await page.waitForTimeout(500);
  check(await page.evaluate(() => window.__poplab.game.total === 2), 'mallet smash increments counter');

  // Rolling pin, press + back-and-forth strokes
  await page.locator('.tool-btn[data-tool="roller"]').click(); await page.waitForTimeout(350);
  pt = await itemPoint(page); const r = await page.locator('#scene').boundingBox(); const midY = pt.y; let reached = false;
  await page.mouse.move(pt.x, pt.y); await page.mouse.down();
  for (let pass = 0; pass < 5 && !reached; pass++) {
    const dir = pass % 2 === 0 ? 1 : -1; const targetX = pt.x + dir * 150;
    for (let k = 1; k <= 26; k++) { await page.mouse.move(pt.x + (targetX - pt.x) * k / 26, midY + Math.sin(k * 0.7 + pass) * 38); await page.waitForTimeout(9); const st = await page.evaluate(() => window.__poplab.game.state); if (st === 'smashing') { reached = true; break; } }
    if (!reached) { await snap(page, '10-roller-squeeze.png'); }
  }
  await page.mouse.up();
  check(reached, 'rolling pin strokes smash the item'); await page.waitForTimeout(200); await snap(page, '11-roller-smash.png');
  await waitPlaying(page); await page.waitForTimeout(500); check(await page.evaluate(() => window.__poplab.game.total === 3), 'roller smash increments counter');

  // Sledge: one tap = smash
  await page.locator('.tool-btn[data-tool="sledge"]').click(); await page.waitForTimeout(350);
  pt = await itemPoint(page); await page.mouse.click(pt.x, pt.y);
  await page.waitForFunction(() => window.__poplab.game.state === 'smashing', null, { timeout: 12000 }); await page.waitForTimeout(160); await snap(page, '12-sledge-smash.png');
  await waitPlaying(page); await page.waitForTimeout(500); check(await page.evaluate(() => window.__poplab.game.total === 4), 'sledge one-hit smash increments counter');

  // Liquid slosh + orbit
  await page.evaluate(() => { const g = window.__poplab.game; g.visibleTest = g.chooseItem('galaxy'); }); await page.waitForTimeout(900);
  check(await page.evaluate(() => window.__poplab.game.currentId === 'galaxy'), 'collection-style chooser can load galaxy squish');
  const beforeAz = await page.evaluate(() => window.__poplab.game.stage.controls.getAzimuthalAngle());
  await page.evaluate(() => { const g = window.__poplab.game; g.stage.setAutoRotate(false); });
  const stageBox = await page.locator('#scene').boundingBox(); const sx = stageBox.x + stageBox.width * 0.82, sy = stageBox.y + stageBox.height * 0.22;
  await page.mouse.move(sx, sy); await page.mouse.down();
  for (let k = 1; k <= 16; k++) { await page.mouse.move(sx - k * 10, sy + k * 1.3); await page.waitForTimeout(10); }
  const sloshAtSwipe = await page.evaluate(() => { const g = window.__poplab.game; return { slosh: g.slosh.length(), az: g.stage.controls.getAzimuthalAngle() }; });
  await page.mouse.up(); await page.waitForTimeout(120); await snap(page, '13-galaxy-slosh.png');
  check(sloshAtSwipe.slosh > 0.04, 'liquid slosh responds to a screen swipe');
  check(Math.abs(sloshAtSwipe.az - beforeAz) > 0.08, 'swipe orbits the camera to a new angle');
  await page.waitForTimeout(1200);
  const sloshSettled = await page.evaluate(() => window.__poplab.game.slosh.length());
  check(sloshSettled < sloshAtSwipe.slosh, 'slosh is a damped wobble that settles');

  // Collection after unlocks
  await page.locator('#collection-btn').click(); await page.waitForTimeout(350);
  check(await page.locator('.collection-card.is-seen').count() === 4, 'four unlocked items glow in the collection');
  const seenIds = await page.locator('.collection-card.is-seen').evaluateAll((els) => els.map((e) => e.dataset.itemId));
  const currentId = await page.evaluate(() => window.__poplab.game.currentId); const pickSeen = seenIds.find((x) => x !== currentId);
  await page.locator(`.collection-card[data-item-id="${pickSeen}"]`).click(); await page.waitForTimeout(800);
  check(await page.evaluate(() => window.__poplab.game.currentId) === pickSeen, 'tapping an unlocked card puts it back on stage');
  await waitPlaying(page); await page.waitForTimeout(600);

  // Responsive layout checks
  const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, sh: document.documentElement.scrollHeight, ih: innerHeight }));
  check(overflow.sw <= overflow.iw + 1 && overflow.sh <= overflow.ih + 1, 'mobile viewport has no horizontal or vertical overflow');
  await page.setViewportSize({ width: 360, height: 640 }); await page.waitForTimeout(700); await snap(page, '14-small-mobile.png');
  const overflowSmall = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth })); check(overflowSmall.sw <= overflowSmall.iw + 1, 'small 360x640 layout does not overflow');
  await page.setViewportSize({ width: 1440, height: 900 }); await page.waitForTimeout(700); await page.evaluate(() => { const g = window.__poplab.game; g.stage.setAutoRotate(false); g.controls = g.stage.controls; }); await snap(page, '15-desktop-game.png');
  await page.locator('#help-btn').click(); await page.waitForTimeout(350); await snap(page, '16-help-desktop.png'); check(await page.locator('#help-modal').isVisible(), 'help modal opens on desktop'); await page.keyboard.press('Escape');

  const audioState = await page.evaluate(() => ({ ctx: window.__poplab.game.sfx.ctx?.state || 'none', ready: window.__poplab.game.sfx.ready }));
  check(audioState.ready, 'Web Audio sound engine unlocked');

  // Persistence after reload
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForFunction(() => window.__poplab && window.__poplab.game, null, { timeout: 20000 });
  const persisted = await page.evaluate(() => ({ total: window.__poplab.game.total, seen: window.__poplab.game.seen.size }));
  check(persisted.total === 4 && persisted.seen === 4, 'smash count and collection persist across reload');
  if (errors.length) throw new Error('PAGE ERRORS: ' + errors.join('\n'));
  console.log('\nRESULT: PASS — ' + results.length + ' checks. Warnings/errors log: ' + logs.length);
  if (logs.length) console.log(logs.slice(0, 24).join('\n'));
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify({ ok: true, checks: results, logs, errors }, null, 2));
} catch (err) {
  console.error('\nRESULT: FAIL — ' + (err.stack || err));
  if (logs.length) console.error(logs.slice(-30).join('\n'));
  if (errors.length) console.error(errors.slice(-10).join('\n'));
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify({ ok: false, error: String(err.stack || err), checks: results, logs, errors }, null, 2));
  try { await page.screenshot({ path: path.join(OUT, 'failure.png') }); } catch {}
  process.exitCode = 1;
} finally { await browser.close(); }

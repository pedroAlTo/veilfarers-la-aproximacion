// Takes the picture of each stage that the Developer screen shows, out of the built game: `npm run build`, this, and `npm run build` again.
// node scripts/previews.mjs [part of the name]. Needs Playwright. Writes src/art/previews/<kind>.webp.
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright'), ROOT = resolve(import.meta.dirname, '..'), OUT = resolve(ROOT, 'src/art/previews'); mkdirSync(OUT, { recursive: true });
const { PHASES } = await import('../src/rules/trial.js'), only = process.argv[2] || '', list = PHASES.filter(p => p.kind.includes(only)), [part, of] = (process.argv[3] || '0/1').split('/').map(Number);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', e => console.log('ERR', e.message)); await p.goto('file://' + ROOT + '/game/index.html'); await p.waitForFunction(() => window.game?.fresh); await p.mouse.click(3, 3); await p.waitForTimeout(500);
for (const r of list.filter((_, i) => i % of === part)) {
  await p.evaluate(r => { game.fresh(r.theme ? { theme: r.theme, route: [0, r.stage], seed: 3 } : { route: r.stage ? [0, r.stage] : [0], seed: 3 }); const g = game.g; g.pending = []; g.state = 'play'; g.events.length = 0; game.show('pause'); game.view.draw(g, .016, true); }, r); await p.waitForTimeout(1300);
  // In the side-scrolling ones, where most of what is its own can be seen at once.
  const url = await p.evaluate(async lane => {
    const g = game.g, cv = document.querySelector('canvas'); if (lane) { const w = g.world, L = g.lane, own = w.teeth.length ? w.teeth.filter(o => !o.trap).map(o => o.x) : [...w.teeth || [], ...w.icicles, ...w.stalks, ...w.columns, ...w.tongues, ...w.jaws, ...w.presses, ...w.machines.filter(m => ['piston', 'saw'].includes(m.role))].map(o => o.x), W = g.view.w; let best = L.x + 900, most = -1; for (const x of own) { const n = own.filter(q => Math.abs(q - x) < W * .8).length; if (n > most && x < 15000) { most = n; best = x; } } w.machines = w.machines.filter(m => m.x > best - W); if (w.teeth.length) { best = w.teeth.filter(o => !o.trap)[4].x + 60; w.growths = []; w.stalks = []; w.machines = w.machines.filter(m => m.role === 'tooth'); for (let i = 0; i < w.tiles.length; i++) if (w.hp.has(i)) { w.tiles[i] = 0; w.hp.delete(i); } w.version++; } L.x = best - 120; g.player.x = L.x - W * .55; L.next = 999; }
    for (let i = 0; i < (lane ? 150 : 40); i++) { g.state = 'play'; g.pending = []; g.player.inv = lane ? 9 : 0; g.player.hull = 1e5; game.step(1, {}); if (!lane && i > 30) await new Promise(q => setTimeout(q, 20)); game.view.draw(g, .016, true); if (lane && i % 30 === 0) await new Promise(q => setTimeout(q, 60)); }
    if (lane) { const w = g.world; for (let i = 0; i < 280 && w.columns.length; i++) { const L = g.lane, up = w.columns.filter(v => Math.abs(v.x - L.x) < g.view.w && ((L.t + v.phase * 4.6) % 4.6) > 1.4 && ((L.t + v.phase * 4.6) % 4.6) < 2.2).length; if (up) break; g.state = 'play'; g.player.inv = 9; g.player.hull = 1e5; game.step(1, {}); game.view.draw(g, .016, true); } }
    for (const f of g.foes) if (f.role === 'tooth') { f.s = 'up'; f.up = 1; } game.step(1, {}); const c = document.createElement('canvas'); c.width = 640; c.height = 360; const k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; game.view.draw(g, .016, true); k.drawImage(cv, 0, 0, 640, 360); return c.toDataURL('image/webp', .8);
  }, !!r.theme); writeFileSync(resolve(OUT, r.kind + '.webp'), Buffer.from(url.split(',')[1], 'base64')); console.log(r.kind, r.name);
}
await b.close();

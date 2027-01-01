// The pictures of docs/objetos, taken from the built game as they are drawn there: `npm run build` and `node scripts/items-art.mjs`. Needs Playwright.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright'), ROOT = resolve(import.meta.dirname, '..'), OUT = resolve(ROOT, 'docs/objetos'), bytes = url => Buffer.from(url.split(',')[1], 'base64');
const KINDS = ['shard', 'credit', 'module', 'repair', 'overdrive', 'pulse', 'crate', 'chest', 'relic', 'jewel', 'core', 'log', 'wreck', 'scale', 'pass', 'console', 'beacon', 'capsule', 'bomb', 'shuttle', 'relay', 'mast', 'probe'];
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } }); await p.goto('file://' + ROOT + '/game/index.html#play'); await p.waitForFunction(() => window.game?.fresh); await p.mouse.click(3, 3); await p.waitForTimeout(500);
await p.evaluate(() => { game.fresh({ seed: 5 }); game.view.draw(game.g, .016, true); }); await p.waitForTimeout(800);
const { url, map, small } = await p.evaluate(async ([kinds, badges]) => {
  // Colour and light together. The credits carry their own light already.
  const S = game.view.S, list = kinds.map(k => { const f = S[k].right[k === 'shard' ? 1 : 0], c = document.createElement('canvas'); c.width = f.a.width; c.height = f.a.height; const x = c.getContext('2d'); x.drawImage(f.a, 0, 0); if (f.e && k !== 'credit') { x.globalCompositeOperation = 'lighter'; x.drawImage(f.e, 0, 0); } return [k, c]; });
  let x = 0, y = 0, tall = 0; const W = 900, map = {}; for (const [k, c] of list) { if (x + c.width > W) { x = 0; y += tall + 2; tall = 0; } map[k] = [x, y, c.width, c.height]; x += c.width + 2; tall = Math.max(tall, c.height); } map.size = [W, y + tall];
  const all = document.createElement('canvas'); [all.width, all.height] = map.size; const k = all.getContext('2d'); for (const [id, c] of list) k.drawImage(c, map[id][0], map[id][1]);
  const i = new Image(); i.src = badges; await i.decode(); const d = document.createElement('canvas'); d.width = i.width / 2; d.height = i.height / 2; const q = d.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(i, 0, 0, d.width, d.height);
  return { url: all.toDataURL('image/webp', .92), map, small: d.toDataURL('image/webp', .9) };
}, [KINDS, 'data:image/webp;base64,' + readFileSync(resolve(ROOT, 'src/art/badges.webp')).toString('base64')]);
writeFileSync(resolve(OUT, 'objetos.webp'), bytes(url)); writeFileSync(resolve(OUT, 'insignias.webp'), bytes(small)); writeFileSync(resolve(OUT, 'objetos.json'), JSON.stringify(map) + '\n'); await b.close();

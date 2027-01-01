// Fotografía a los jefes en pleno combate, tal como se ven en pantalla, para las hojas en papel (hojas.mjs).
// Con el servidor de desarrollo en marcha (`npx vite --port 5199`): node docs/imprimir/fotos.mjs <carpeta> <parte>/<partes> [jefes o MID] [segundos] [nivel]
import { createRequire } from 'node:module'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
const OUT = process.argv[2].replace(/\/?$/, '/'); const [part, of] = process.argv[3].split('/').map(Number), only = process.argv[4]?.split(',');
const TIMES = (process.argv[5] || '4,8,13,19,26,34').split(',').map(Number), tag = 's', level = +(process.argv[6] || 22);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1600, height: 900 } }); p.on('pageerror', e => console.log('ERR', e.message.slice(0, 200)));
await p.goto('http://localhost:5199/#play'); await p.waitForFunction(() => window.game?.fresh, null, { timeout: 60000 }); await p.mouse.click(3, 3);
const list = await p.evaluate(async () => { const T = await import('/src/rules/trial.js'); window.T = T; window.W = await import('/src/rules/weakness.js'); return T.RIVALS.filter(r => r.kind && !r.holds).concat(T.MIDDLES).map(r => ({ kind: r.kind, side: !!r.theme, mid: !!r.mid })); });
for (const r of list.filter(r => only ? (only[0] === 'MID' ? r.mid : only.includes(r.kind)) : !r.mid).filter((_, i) => i % of === part)) {
  const t0 = Date.now();
  await p.evaluate(({ r, level }) => {
    const plan = { ...T.PLAN(), boss: r.kind, safe: 1, level, minute: 6, depth: 2, gun: 'focus', guns: 3, missile: 'homing', missiles: 2, where: 0 }; let g; try { plan.gear = r.side ? T.NOTHING() : T.draft({ ...plan, level: 9 }); g = T.trial(plan, { seed: 7 }); } catch (e) { plan.missile = ''; g = T.trial(plan, { seed: 7 }); }
    game.g = g; game.view.reset(); game.show('play'); window.sec = 0; window.run = async (to, r) => {
      while (sec < to) { const g = game.g; g.pending = []; if (g.state !== 'play') { g.state = 'play'; g.offers = null; } const pl = g.player; pl.hull = Math.max(pl.hull, 1e5); if (g.lane) { g.lane.lives = 3; } const f = g.foes.find(o => o.kind === r.kind && !o.gone);
        let ask = { x: 0, y: 0 }; if (f) { if (f.hp < f.maxHp * .12) f.hp = f.maxHp * .12; if (g.lane) { const wx = g.lane.x - g.view.w * .5, wy = f.y + Math.sin(sec * 1.3) * 60; ask = { x: Math.sign(wx - pl.x) * (Math.abs(wx - pl.x) > 8), y: Math.sign(wy - pl.y) * (Math.abs(wy - pl.y) > 8) }; } else { let q = r.kind === 'devourer' ? { x: f.x, y: f.y } : W.weakOf(g, f); if (!q || !isFinite(q.x)) q = f; const d = q.into ? 0 : 230, side = pl.x < q.x ? -1 : 1, wx = q.x + (q.behind ? 0 : side * d), wy = q.y + (q.into ? 0 : Math.sin(sec * 1.1) * 50), n = Math.hypot(wx - pl.x, wy - pl.y) || 1; if (n > 10) ask = { x: (wx - pl.x) / n, y: (wy - pl.y) / n }; if (f.gone) ask = { x: 0, y: 0 }; } } else if (!g.lane) ask = { x: g.view ? .4 : 0, y: 0 };
        game.step(1, ask); sec += 1 / 60; if (Math.round(sec * 60) % 45 === 0) { game.view.draw(g, .016, true); await new Promise(q => setTimeout(q, 5)); } }
      game.show('play'); };
  }, { r, level });
  for (const [i, t] of TIMES.entries()) { await p.evaluate(([t, r]) => run(t, r), [t, r]); await p.waitForTimeout(260); await p.evaluate(() => document.querySelector('#speed, .speed')?.remove()); await p.screenshot({ path: `${OUT}${r.kind}-${tag}${i}.jpg`, type: 'jpeg', quality: 90 }); }
  console.log(r.kind, ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
await b.close();

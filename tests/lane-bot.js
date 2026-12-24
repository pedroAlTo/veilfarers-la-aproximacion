// A pilot for the Slipstream: it takes the row of the nearest enemy, keeps off shots and walls, and fires the wave cannon when it is full.
import { newGame, step, STEP, stats, buy, leaveShop, trapState } from '../src/rules/game.js';
import { tongue, arch, biting, pricks } from '../src/rules/lane.js';
import { STAGE, FOES } from '../src/data/index.js';
import { solidAt, boxHits, MID, TILE } from '../src/rules/world.js';
const DIRS = [[0, 0], ...Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)])];
export function drift({ seed = 7, route = [0, STAGE.slipstream], limit = 420, setup, each, theme } = {}) {
  const g = newGame({ seed, route, theme }); g.pending = []; setup?.(g); const L0 = g.lane; let dir = [0, 0], n = 0, hits = 0, best = 0; const marks = [];
  while (g.time < limit && g.state !== 'over' && g.lane && !g.lane.done) {
    if (g.state === 'shop') { buy(g, 0); if (g.state === 'shop') leaveShop(g); continue; } const p = g.player, L = g.lane, b = L.boss && !L.boss.gone ? L.boss : null;
    if (n++ % 5 === 0) {
      const item = g.items.find(o => (o.kind === 'power' || o.kind === 'repair') && o.x > p.x - 120 && o.x < p.x + 330), foe = b || g.foes.filter(f => f.x > p.x + 30 && f.x < L.x + g.view.w).sort((a, c) => a.x - c.x)[0], row = item ? item.y : foe === b && b ? b.own ? b.y + b.own.core[1] * b.side : b.y : foe ? foe.y : MID * TILE, col = item ? item.x : L.x - g.view.w * .5; let least = 1e9;
      for (const d of DIRS) { let c = 0; for (const t of [.12, .3, .5]) { const x = p.x + d[0] * 180 * t, y = p.y + d[1] * 180 * t; if (boxHits(g.world, x + L.scroll * t, y, 20, 9)) c += 60; for (let k = 40; k < 330; k += 24) if (solidAt(g.world, x + k, y)) { c += (330 - k) * .09; break; } for (const q of g.bullets) { const e = Math.hypot(q.x + q.vx * t - x, q.y + q.vy * t - y); if (e < 26) c += (26 - e) * 2.4; } for (const f of g.foes) for (const q of FOES[f.kind].parts || [0]) { const e = Math.hypot(f.x + q * f.dir - 40 * t - x, f.y - y) - FOES[f.kind].r; if (e < 34) c += (34 - e) * 1.6; } for (const l of g.lashes) if (x < l.x && Math.abs(l.y - y) < l.h + 16) c += 40; for (const q of g.world.traps) if (Math.abs(q.x - x) < 34 && trapState(g, q)[0]) c += 26; if (Math.abs(y - MID * TILE) > 205) c += 6; for (const v of g.world.tongues) if (Math.abs(v.x - x) < v.span && tongue(g, v)) for (let i = 0; i < 11; i++) { const [q, r] = arch(v, i / 10), e = Math.hypot(q - x, r - y); if (e < 34) c += (34 - e) * 1.6; } for (const o of g.world.jaws) if (Math.abs(o.x - x) < o.wide * .6) { if (pricks(g, o, x, y, 24, 20)) c += 34; const tip = o.y - o.side * o.high * biting(g, o); if ((y - tip) * o.side > -14) c += 9; } }
        c += Math.abs(row - p.y - d[1] * 40) * .11 + Math.abs(col - p.x - d[0] * 40) * .03; if (b?.mark > 0 || b?.dash) c -= Math.abs(b.y - p.y - d[1] * 60) * .4; if (c < least) { least = c; dir = d; } }
    }
    step(g, { x: dir[0], y: dir[1], nova: L.charge >= 1 && g.foes.length > 0 }); each?.(g); for (const e of g.events) { if (e.type === 'hull') hits++; if (e.type === 'boss' || e.type === 'phase') marks.push(Math.round(L.t)); } best = Math.max(best, L.got.length);
  }
  return { state: L0.lost ? 'thrown' : L0.done ? 'done' : g.state, time: Math.round(L0.t), at: Math.round((L0.x / TILE) % 5184), hits, fell: L0.fell, best, left: L0.got.length, hull: Math.round(g.player.hull / stats(g).hull * 100), marks: marks.join('/'), game: g };
}
if (process.argv[1]?.endsWith('lane-bot.js')) for (let seed = +process.argv[2] || 1; seed <= (+process.argv[3] || 8); seed++) { const { game, ...r } = drift({ seed, theme: process.argv[4] }); console.log(process.argv[4] || '', seed, JSON.stringify(r)); }

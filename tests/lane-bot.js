// A pilot for the Slipstream: it takes the row of the nearest enemy, keeps off shots and walls, and fires the wave cannon when it is full.
import { newGame, step, STEP, stats, buy, leaveShop, trapState } from '../src/rules/game.js';
import { tongue, arch, biting, pricks } from '../src/rules/lane.js';
import { STAGE, FOES, LANE, RING, PRESS } from '../src/data/index.js';
import { solidAt, boxHits, MID, TILE } from '../src/rules/world.js';
import { inside, swaps } from '../src/rules/lane-arsenal.js';
import { pressAt } from '../src/rules/lane-machines.js';
import { limbs } from '../src/rules/lane-stalks.js';
import { eyeOf, gapOf } from '../src/rules/lane-ring.js';
const DIRS = [[0, 0], ...Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)])];
// Bursts while something is in the way, and now and then a whole charge.
const hold = (L, g) => { const t = L.t % 6; return t < 3 ? L.charge < 1 : g.foes.length > 0 && Math.floor(t * 4.4) % 2 === 0; };
// The Ouroboros: it waits in front of the gap, goes in, turns with it and leaves before it bites.
function round(g, b, dir) {
  const p = g.player, [x, y] = eyeOf(b), a = gapOf(b), leave = b.left < RING.warn + .5, wrap = q => Math.atan2(Math.sin(q), Math.cos(q)), at = (r, q = a) => [x + Math.cos(q) * r, y + Math.sin(q) * r], now = Math.atan2(p.y - y, p.x - x), far = Math.hypot(p.x - x, p.y - y), off = wrap(a - now);
  let go; if (b.in) go = leave ? at(RING.outer + 60) : at(RING.orb + 24); else if (b.gate !== 'open' || leave) { if (Math.abs(wrap(now - Math.PI)) < .8 && far > RING.outer + 40) return dir; go = far < RING.outer + 26 ? at(RING.outer + 60, now) : at(RING.outer + 70, now + Math.max(-.5, Math.min(.5, wrap(Math.PI - now)))); } else go = Math.abs(off) < .3 ? at(RING.orb + 24) : at(RING.outer + 40, now + Math.max(-.5, Math.min(.5, off)));
  const dx = go[0] - p.x, dy = go[1] - p.y, l = Math.hypot(dx, dy) || 1; return l < 4 ? [0, 0] : [dx / l, dy / l];
}
export function drift({ seed = 7, route = [0, STAGE.slipstream], limit = 420, setup, each, theme, ship } = {}) {
  const g = newGame({ seed, route, theme, ship }); g.pending = []; setup?.(g); const L0 = g.lane; let dir = [0, 0], n = 0, hits = 0, best = 0; const marks = [];
  while (g.time < limit && g.state !== 'over' && g.lane && !g.lane.done) {
    if (g.state === 'shop') { buy(g, 0); if (g.state === 'shop') leaveShop(g); continue; } const p = g.player, L = g.lane, b = L.boss && !L.boss.gone ? L.boss : null, bees = b?.warded ? g.foes.filter(f => f.role === 'bee' && f.x > p.x + 20) : [];
    if (n++ % 5 === 0) {
      const item = g.items.find(o => (o.kind === 'power' || o.kind === 'repair') && o.x > p.x - 120 && o.x < p.x + 330), other = item?.what && swaps(g, inside(item)), foe = bees.sort((a, c) => a.x - c.x)[0] || b || g.foes.filter(f => f.x > p.x + 30 && f.x < L.x + g.view.w).sort((a, c) => a.x - c.x)[0], row = item ? item.y : foe === b && b ? b.own?.core ? b.y + b.own.core[1] * b.side : b.y : foe ? foe.y : MID * TILE, col = item ? item.x - (other ? 115 : 0) : L.x - g.view.w * .5; let least = 1e9;
      for (const d of DIRS) { let c = 0; for (const t of [.12, .3, .5]) { const x = p.x + d[0] * LANE.speed * t, y = p.y + d[1] * LANE.speed * t; if (boxHits(g.world, x + L.scroll * t, y, 20, 9)) c += 60; for (let k = 40; k < 330; k += 24) if (solidAt(g.world, x + k, y)) { c += (330 - k) * .09; break; } for (const q of g.bullets) { const e = Math.hypot(q.x + q.vx * t - x, q.y + q.vy * t - y); if (e < 26) c += (26 - e) * 2.4; } for (const f of g.foes) for (const q of FOES[f.kind].parts || [0]) { const e = Math.hypot(f.x + q * f.dir - 40 * t - x, f.y - y) - FOES[f.kind].r; if (e < 34) c += (34 - e) * 1.6; } for (const l of g.lashes) if (x < l.x && Math.abs(l.y - y) < l.h + 16) c += 40; for (const q of g.world.traps) if (Math.abs(q.x - x) < 34 && trapState(g, q)[0]) c += 26; if (Math.abs(y - MID * TILE) > 205) c += 6; for (const f of g.foes) if (f.ray && f.phase > 1) { const co = Math.cos(f.a), si = Math.sin(f.a), u = Math.max(0, Math.min(f.ray[2], (x - f.ray[0]) * co + (y - f.ray[1]) * si)), e = Math.hypot(f.ray[0] + co * u - x, (f.ray[1] + si * u - y) * 1.4); if (e < 34) c += 20 + (34 - e); } for (const f of g.foes) if (f.role === 'stalk' && f.bend && Math.abs(f.x0 - x) < 260) for (const [u, v, r] of limbs(f)) { const e = Math.hypot(u - L.scroll * t - x, v - y) - r; if (e < 30) c += 14 + (30 - e) * 1.2; } for (const o of g.world.presses) if (Math.abs(o.x - x) < PRESS.half + 34 && Math.abs(y - pressAt(g, o)) > PRESS.gap - 22) c += 24; for (const o of g.items) if (o.what && Math.hypot(o.x - x, o.y - y) < 60 && swaps(g, inside(o))) c += 34; for (const q of b?.lasers || []) { const u = x - q.x, v = y - q.y, l = u * Math.cos(q.a) + v * Math.sin(q.a); if (l > 0 && Math.abs(v * Math.cos(q.a) - u * Math.sin(q.a)) < 36) c += 14; } for (const q of b?.rain || []) if (Math.abs(q.x - x) < 32 && q.y < y + 10 && q.wait < .5) c += 12; if (b?.busy > 0 && b.rain && Math.abs(y - b.y) < 100 && x > b.x - 520) c += 9; for (const v of g.world.tongues) if (Math.abs(v.x - x) < v.span && tongue(g, v)) for (let i = 0; i < 11; i++) { const [q, r] = arch(v, i / 10), e = Math.hypot(q - x, r - y); if (e < 34) c += (34 - e) * 1.6; } for (const o of g.world.jaws) if (Math.abs(o.x - x) < o.wide * .6) { if (pricks(g, o, x, y, 24, 20)) c += 34; const tip = o.y - o.side * o.high * biting(g, o); if ((y - tip) * o.side > -14) c += 9; } }
        c += Math.abs(row - p.y - d[1] * 40) * .11 + Math.abs(col - p.x - d[0] * 40) * .03; if (b?.mark > 0 || b?.dash) c -= Math.abs(b.y - p.y - d[1] * 60) * .4; if (c < least) { least = c; dir = d; } }
    }
    if (b?.gate && b.sunk <= 0) dir = round(g, b, dir);
    step(g, { x: dir[0], y: dir[1], fire: hold(L, g), power: g.hope >= 100 && g.foes.length > 2 }); each?.(g); for (const e of g.events) { if (e.type === 'hull') hits++; if (e.type === 'boss' || e.type === 'phase') marks.push(Math.round(L.t)); } best = Math.max(best, Object.values(L.arms).reduce((a, b) => a + b, 0));
  }
  return { state: L0.lost ? 'thrown' : L0.done ? 'done' : g.state, time: Math.round(L0.t), at: Math.round((L0.x / TILE) % 5184), hits, fell: L0.fell, best, arms: L0.gun + ' ' + Object.entries(L0.arms).map(q => q.join('')).join(' '), hull: Math.round(g.player.hull / stats(g).hull * 100), marks: marks.join('/'), game: g };
}
if (process.argv[1]?.endsWith('lane-bot.js')) for (let seed = +process.argv[2] || 1; seed <= (+process.argv[3] || 8); seed++) { const { game, ...r } = drift({ seed, theme: process.argv[4] }); console.log(process.argv[4] || '', seed, JSON.stringify(r)); }

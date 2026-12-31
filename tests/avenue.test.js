// The avenue of the eclipse (rules/avenue.js): the side stage that has no ceiling until the gates of its temple.
import test from 'node:test'; import assert from 'node:assert/strict';
import { newGame, step } from '../src/rules/game.js'; import { AVENUE as V, MONUMENT, MODULE, STAGE, SCRIPT, FLIERS, LANE, FOES } from '../src/data/index.js';
import { LANE_X, MID, TILE, solidAt } from '../src/rules/world.js'; import { streetAt, ground } from '../src/rules/lane-map.js'; import { avenue, down } from '../src/rules/avenue.js';
const X0 = LANE_X * TILE, TOP = (MID - LANE.half) * TILE, SEEDS = [1, 2, 3, 4, 5, 6, 7, 8], open = (seed, more) => newGame({ seed, theme: '08', route: [0, STAGE.slipstream], ...more }), until = X0 + V.gate * MODULE.step;

test('los distritos caben todos antes de las puertas, enteros y en otro orden en cada partida', () => {
  const orders = new Set(); for (const s of SEEDS) { const c = avenue(s); assert.ok(c.zones.length >= V.districts.length + 3, `${c.zones.length}`); for (const o of V.districts) assert.ok(c.zones.some(z => z.parts === o.parts)); assert.ok(c.last <= c.end - V.door && c.last > c.end - V.door - 5000, `${c.last} ${c.end}`); orders.add(c.zones.map(z => z.parts.join()).join('/'));
    c.zones.reduce((u, z) => { assert.equal(z.at[0], u); for (let i = 1; i < 6; i++) assert.ok(z.at[i] > z.at[i - 1]); return z.at[5]; }, 0); for (let i = 1; i < c.line.length; i++) assert.ok(c.line[i][0] > c.line[i - 1][0]); } assert.ok(orders.size > 5);
});
test('el suelo es la línea ámbar y no hay nada colgando del aire; el techo empieza en las puertas', () => {
  for (const s of SEEDS) { const g = open(s), w = g.world, c = w.lane.city; for (let x = X0 + 2.5; x < until; x += 45) {
    const y = streetAt(w, x), k = c.line.findIndex(p => p[0] * V.size + X0 > x), [a, b] = [c.line[k - 1], c.line[k]], u = ((x - X0) / V.size - a[0]) / (b[0] - a[0]); assert.ok(Math.abs(y - TOP - down(a[1] + (b[1] - a[1]) * u)) < 1.5, `${s} ${x}`); assert.ok(solidAt(w, x, y + 3)); if (!w.lane.isles.some(o => Math.abs(o.x - x) < o.wide / 2 + 5)) assert.ok(!solidAt(w, x, y - 4) || w.machines.some(m => Math.abs(m.x - x) < 60), `${s} ${x}`);
    for (let v = TOP + 6; v < TOP + 150; v += 12) assert.ok(!solidAt(w, x, v), `${s} ${x} ${v}`); }
    for (const list of [w.columns, w.machines, w.lane.isles]) for (const o of list || []) if (o.x < until && o.side) assert.equal(o.side, 1, `${o.kind || o.piece} ${o.x}`); assert.ok(ground(w, until + 210, -1) > TOP); }
});
test('los monumentos se posan en llano, enteros, y dejan pasar por encima', () => {
  for (const s of SEEDS) { const w = open(s).world, list = w.lane.isles.filter(o => o.x < until); assert.ok(list.length >= 5, `${s}: ${list.length}`); for (const o of list) { const foot = o.y + o.high / 2, levels = [-.4, -.2, 0, .2, .4].map(u => streetAt(w, o.x + o.wide * u)); assert.ok(Math.max(...levels) - Math.min(...levels) < 1, `${s} ${o.x}`); assert.ok(o.y - o.high / 2 - TOP >= MONUMENT.free - 6, `${s} ${o.piece} ${o.y - o.high / 2 - TOP}`); assert.ok(o.wide > 80 && o.wide <= MONUMENT.wide[1] + 1); } }
});
test('las torretas esperan en la calle, separadas, y nadie vuela ni cae por debajo de ella (los pistones y las serpientes salen del suelo)', () => {
  for (const s of [3, 5]) { const g = open(s), L = g.lane, fixed = new Set(); const low = {}; let n = 0; g.pending = []; while (L.x < until - 40 && n++ < 60 * 400) { g.pending = []; g.state = 'play'; g.player.inv = 9; g.player.hull = 1e4; g.player.y = TOP + 90; g.player.x = L.x - 200; step(g, {}); if (n % 12) continue;
      for (const f of g.foes) { if (f.gone || !FLIERS[f.role] || f === L.boss) continue; const y = streetAt(g.world, f.x); if (!y) continue; if (['aimer', 'ground', 'hatch'].includes(FLIERS[f.role].way)) { assert.equal(f.side ?? 1, 1); if (!fixed.has(f)) { for (const q of g.foes) if (q !== f && fixed.has(q)) assert.ok(Math.abs(q.x - f.x) > 60, `${s} ${f.role} ${q.role} ${Math.abs(q.x - f.x)}`); fixed.add(f); } } else if (f.y > y + 2 && !['piston', 'serpent'].includes(f.role)) low[f.role] = (low[f.role] || 0) + 1; } for (const o of g.items) if (o.lane && !o.still && o.y > (streetAt(g.world, o.x) || 1e9) + 2) low[o.kind] = 1; }
    assert.ok(fixed.size > 8, `${fixed.size}`); assert.deepEqual(low, {}); }
});

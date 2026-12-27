// The teeth of the flesh stage and the columns of energy of the temple.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step } from '../src/rules/game.js';
import { STAGE, TOOTH, TEETH, COLUMN, LANE, SCRIPT, THEMES, FLIERS } from '../src/data/index.js';
import { add, wound, touches, smash } from '../src/rules/lane.js';
import { touchesTooth, tipOf } from '../src/rules/lane-teeth.js';
import { columnAt, scorches } from '../src/rules/lane-columns.js';
import { surface } from '../src/rules/lane-map.js';
import { MID, TILE } from '../src/rules/world.js';
const enter = (theme, seed = 5) => { const g = newGame({ seed, theme, route: [0, STAGE.slipstream] }); g.pending = []; g.lane.next = SCRIPT.length; return g; };
const run = (g, secs, each) => { for (let i = 0; i < secs * 60; i++) { g.player.inv = 9; g.lane.x -= g.lane.scroll / 60; g.state = 'play'; step(g, {}); each?.(g); } };
function alone(side = 1) { const g = enter('03'); Object.assign(g.world, { machines: [], growths: [], gates: [], cores: [] }); step(g, {}); const x = g.lane.x + 160, f = add(g, 'tooth', x, 0, { x0: x, out: MID * TILE + 110 * side, side, high: 150, k: .25, shape: 0, flip: 1 }); return [g, f]; }
const drift = (g, vx, secs, each) => { for (let i = 0; i < secs * 60; i++) { g.state = 'play'; g.lane.x -= g.lane.scroll / 60; g.player.x += vx / 60; g.player.vx = 0; g.player.inv = 9; step(g, {}); each?.(g); } };
test('los dientes salen solo en la carne, en bocas de varios: donde hay uno arriba no lo hay abajo; unas abiertas y otras cerradas', () => {
  for (const t of THEMES) assert.equal(enter(t.art).world.teeth?.length > 0, t.art === '03');
  for (let seed = 1; seed < 13; seed++) { const w = enter('03', seed).world, all = [0, 1, 2, 3, 4].map(m => w.teeth.filter(o => o.mouth === m)).filter(l => l.length); assert.ok(all.length >= 4, `${seed} ${all.length}`); assert.ok(all.some(l => l[0].trap) && all.some(l => !l[0].trap));
    for (const l of all) { assert.equal(l.length, TOOTH.n); l.forEach((o, i) => { if (i) { assert.notEqual(o.side, l[i - 1].side); assert.ok(o.x - l[i - 1].x > 40); } assert.ok(o.k <= TOOTH.k, 'nunca ampliado'); assert.ok(TEETH['tooth' + o.shape].long * o.k > o.high, 'su corte queda dentro del suelo'); const gap = Math.abs(surface(w, o.x, -o.side) - o.out) - o.high; assert.ok(gap > 20 && gap < 160, 'cierra ' + gap); }); } }
});
test('un diente cerrado se esconde al recibir disparos, tiembla y se cierra de golpe; nunca se rompe', () => {
  for (const side of [1, -1]) { const [g, f] = alone(side); run(g, .1); assert.equal(f.s, 'up'); const at = { x: f.x0, y: f.out - side * 60, r: 4 }; assert.ok(touches(g, f, at)); let blows = 0; while (f.s === 'up') { wound(g, f, 10, at); blows++; } assert.ok(blows > 1); assert.ok(!f.gone);
    const seen = [], when = {}; let t = 0; run(g, TOOTH.sink + TOOTH.low + TOOTH.warn + .4, g => { t += 1 / 60; if (seen.at(-1) !== f.s) { seen.push(f.s); when[f.s] = t; } if (f.s === 'low') { assert.ok(f.up <= TOOTH.left + 1e-9); assert.equal(wound(g, f, 1e6, at), false); assert.ok(!touchesTooth(f, at.x, at.y, 12, 4)); } });
    assert.deepEqual(seen, ['sink', 'low', 'warn', 'snap', 'up']); assert.ok(when.up - when.snap < .15, 'de golpe'); assert.ok((when.snap - when.low) * (LANE.speed + LANE.scroll) > 300, 'da tiempo a pasar'); assert.equal(f.hp, f.maxHp); }
});
test('una boca abierta se cierra tras la nave: la que no para sale, y a la que se entretiene la muerde', () => {
  const go = v => { const [g, f] = alone(); g.foes = []; const all = Array.from({ length: 6 }, (_, i) => add(g, 'tooth', 0, 0, { x0: g.lane.x + i * 62, out: MID * TILE + (i % 2 ? -140 : 140), side: i % 2 ? -1 : 1, high: 250, k: .36, shape: 0, flip: 1, trap: true })); g.player.x = g.lane.x - 120; g.player.y = MID * TILE; let bitten = false; drift(g, v, 520 / (v + LANE.scroll), g => { bitten ||= all.some(f => f.s === 'up' && touchesTooth(f, g.player.x, g.player.y, 12, 4)); }); return [bitten, all]; };
  const [quick, all] = go(LANE.speed); assert.equal(quick, false); assert.ok(all.slice(0, 5).every(f => f.s === 'up')); assert.equal(go(0)[0], true); const [g, f] = alone(); f.trap = true; delete f.s; g.player.x = f.x0 - 200; run(g, 3); assert.equal(f.s, 'open', 'lejos, espera');
});
test('las columnas de energía salen del suelo y del techo del templo, avisan antes y siempre se pueden esquivar', () => {
  for (const t of THEMES) assert.equal(enter(t.art).world.columns.length > 0, t.art === '08');
  assert.ok(COLUMN.warn * LANE.speed > COLUMN.half * 2 + 60, 'la nave sale de debajo antes de que salga');
  for (let seed = 1; seed < 9; seed++) { const g = enter('08', seed), all = g.world.columns; assert.ok(all.length > 12 && all.some(v => v.side > 0) && all.some(v => v.side < 0)); for (const v of all) assert.ok(Math.abs(surface(g.world, v.x, -v.side) - v.y) - v.high >= COLUMN.free - 1); }
  const g = enter('08'), v = g.world.columns[0], y = v.y - v.side * v.high * .5; let burns = 0, last = null; for (let i = 0; i < COLUMN.period * 60; i++) { g.lane.t = i / 60; const s = columnAt(g, v); if (scorches(g, v, v.x, y, 12, 4)) { burns++; assert.ok(s.warn == null); } if (s?.warn == null && last?.warn != null) assert.ok(last.warn > .97); last = s; } assert.ok(burns > 50 && burns < COLUMN.period * 60 * .4, String(burns));
  let hit = false; g.world.columns = [{ ...v, x: g.player.x, y: g.player.y + 60, side: 1, high: 120, phase: 0 }]; g.world.machines = []; for (let i = 0; i < 300 && !hit; i++) { g.lane.x -= g.lane.scroll / 60; g.world.columns[0].x = g.player.x; step(g, {}); hit = g.events.some(e => e.type === 'hull' || e.type === 'plate'); } assert.ok(hit);
});
test('chocar con el terreno, un diente o una estalactita quita todo el escudo, y sin escudo se pierde la nave', () => {
  for (const what of ['wall', 'tooth', 'icicle']) { const g = enter('03'), p = g.player, L = g.lane; step(g, {}); p.hull = 100; p.inv = 0; L.guard = 3; assert.ok(smash(g, what)); assert.equal(L.guard, 0); assert.equal(L.lives, LANE.lives); assert.equal(smash(g, what), false, 'un respiro para salir'); p.inv = 0; assert.ok(smash(g, what)); assert.equal(L.lives, LANE.lives - 1); assert.ok(L.down > 0); }
  const g = enter('02'), p = g.player; g.world.machines = []; p.inv = 0; g.lane.guard = 1; let out = 0; for (let i = 0; i < 400 && g.lane.lives === LANE.lives; i++) { g.state = 'play'; step(g, { x: 0, y: 1 }); out += g.events.filter(e => e.type === 'shield').length; } assert.equal(out, 1); assert.equal(g.lane.lives, LANE.lives - 1);
});
test('las estalactitas de hielo y las de lava aguantan el doble', () => assert.equal(FLIERS.icicle.hp, 180));

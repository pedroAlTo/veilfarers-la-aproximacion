// Hard but fair: the bosses go at the pace of the ship, so that every blow can be dodged with any of them and with no upgrades.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, stats, boss, spawn } from '../src/rules/game.js';
import { STAGE, SCRIPT, LANE, SHIPS, QUEEN, FAIR } from '../src/data/index.js';
import { LANE_X, TILE } from '../src/rules/world.js';
import { CY } from '../src/rules/lane.js';
import { begin } from '../src/rules/acts.js';
import { tempo } from '../src/rules/tempo.js';
const REACT = .35, ids = Object.keys(SHIPS);
// The four passes of the Hive Queen, by a pilot that takes a third of a second to react and then leaves the row by the wider side. How many reach the ship.
const passes = (ship, sticky) => {
  const g = newGame({ seed: 5, route: [0, STAGE.slipstream], theme: '09', ship }), p = g.player, L = g.lane; g.pending = []; L.x = (LANE_X + LANE.stop) * TILE; L.next = SCRIPT.length; p.x = L.x - 250; for (let i = 0; i < 300; i++) { p.inv = 1; step(g, {}); }
  const f = boss(g), home = L.x + g.view.w * QUEEN.hold; Object.assign(f, { begun: true, s: 'open', t0: 0, warded: false, phase: 2, hp: f.maxHp * .6, turn: 3, wait: 0, seat: home, x: home, rain: [], rocks: [] }); g.foes = [f]; p.y = CY; let hits = 0, on = 0, side = 0, row = null, n = 0, beat = 1;
  for (let i = 0; i < 60 * 40 && !(n && !f.dash); i++) { const d = f.dash; if (d) { n = Math.max(n, d.n + 2); beat = g.tempo; } if (f.lane && row !== d.n) { row = d.n; on = 0; if (sticky) p.mire = p.mired = QUEEN.honey.secs; } if (d) on += 1 / 60; side = f.lane || d?.s === 'fly' ? on > REACT ? d.y > CY ? -1 : 1 : 0 : 0; g.bullets.length = 0; p.inv = 0; L.guard = 0; p.hull = stats(g).hull; step(g, { y: side }); if (g.events.some(e => e.type === 'hull')) hits++; }
  return { hits, n, beat };
};
test('todas las naves, sin una sola mejora, pueden esquivar las pasadas de la Hive Queen', () => { for (const id of ids) { const r = passes(id); assert.equal(r.n, 5, id); assert.equal(r.hits, 0, `${id}: ${r.hits}`); } });
test('la miel no da más tiempo: quien se deja cubrir paga su error', () => { const a = passes('vanguard'), b = passes('vanguard', true); assert.equal(b.beat, a.beat, 'el reloj no la tiene en cuenta'); assert.ok(b.hits > 0); });
test('el reloj del jefe va a la velocidad de la nave, y solo el del jefe', () => {
  assert.equal(tempo(FAIR.map, FAIR.map), 1); assert.equal(tempo(300, 100), 1, 'nunca va más deprisa'); assert.equal(tempo(1, 100), FAIR.least);
  const time = ship => { const g = newGame({ seed: 4, ship }); g.pending = []; const p = g.player; step(g, {}); assert.equal(g.tempo, 1, 'sin jefe no cambia nada'); const f = spawn(g, 'colossus', p.x + 300, p.y, { plain: true }); f.enter = 0; begin(g, f, 'ram'); g.zones.push({ x: p.x + 900, y: p.y, r: 9, warn: 1, t: 0, life: 9, look: 'bolt', dmg: 1 }); const z = g.zones.at(-1); let n = 0; while (!z.hit && n < 400) { p.inv = 1; step(g, {}); n++; } return [n / 60, g.tempo, stats(g).speed]; };
  const slow = time('bulwark'), fast = time('racer'); assert.ok(slow[0] > 1.5 && fast[0] < 1.05, `${slow} ${fast}`); assert.ok(Math.abs(slow[1] - Math.max(FAIR.least, slow[2] / FAIR.map)) < 1e-9);
});

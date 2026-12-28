// The light of what is picked up: what the rules tell, and what lights up with it (data/gleams.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step } from '../src/rules/game.js';
import { GLEAM, GLEAMS, gleamOf, LANE_ARMS } from '../src/data/index.js';
import { take } from '../src/rules/lane-arsenal.js';
const calm = g => { g.pending = []; g.state = 'play'; g.offers = null; for (const k of ['foes', 'bullets', 'items', 'shards']) g[k].length = 0; };
const game = o => { const g = newGame({ route: [0], seed: 3, ...o }); g.view = { w: 480, h: 270 }; for (let i = 0; i < 5; i++) { calm(g); step(g, {}); } calm(g); g.events = []; return g; };
const pick = (g, kind, more) => { g.items.push({ x: g.player.x, y: g.player.y, kind, value: 1, t: 0, still: true, region: 0, ...more }); step(g, {}); return g.events.find(e => e.type === 'item' && e.kind === kind); };
const lane = o => { const g = newGame({ route: [0, 16], theme: 0, seed: 4, ...o }); g.pending = []; g.state = 'play'; g.events = []; return g; }, arm = (g, id) => { g.events = []; take(g, { set: id, what: id }); return g.events.find(e => e.type === 'piece'); };

test('cada objeto que da algo enciende la nave, y Module además el icono de lo que ha subido', () => {
  for (const kind of ['credit', 'module', 'overdrive', 'chest', 'relic', 'jewel', 'log', 'scale']) { const g = game(), o = gleamOf(pick(g, kind), g); assert.ok(o && !o.dull && GLEAMS[kind].tone === o.tone, kind); }
  const g = game(); g.weapons.missile = 2; const e = pick(g, 'module'), o = gleamOf(e, g); assert.equal(o.to, 'kit:' + e.gain.id); assert.ok(o.fly); assert.ok(GLEAM.wait + GLEAM.fly < 1);
  assert.equal(gleamOf(pick(game(), 'core'), game()), null); // it has its own light where it falls
});
test('lo que se coge sin que haga falta no brilla: solo una chispa apagada', () => {
  const full = game(); assert.equal(gleamOf(pick(full, 'repair'), full).dull, true); const hurt = game(); hurt.player.hull = 40; const o = gleamOf(pick(hurt, 'repair'), hurt); assert.ok(!o.dull); assert.equal(o.to, 'hull');
  const none = game(); assert.equal(gleamOf(pick(none, 'pulse'), none).dull, true); const some = game(); some.shards.push({ x: some.player.x + 500, y: some.player.y, value: 1, t: 2, vx: 0, vy: 0 }); assert.ok(!gleamOf(pick(some, 'pulse'), some).dull);
});
test('en la fase lateral cada insignia enciende la suya', () => {
  for (const id of ['laser', 'homing', 'speed', 'option'].filter(id => LANE_ARMS[id])) { const g = lane(), o = gleamOf(arm(g, id), g); assert.equal(o.to, 'kit:' + id); assert.ok(o.fly && !o.dull, id); }
  const g = lane(); g.lane.guard = 0; assert.equal(gleamOf(arm(g, 'shield'), g).to, 'shield'); assert.equal(gleamOf(arm(g, 'shield'), g).dull, true); assert.equal(gleamOf(arm(g, 'life'), g).dull, true); g.player.hull = 20; assert.equal(gleamOf(arm(g, 'life'), g).to, 'hull');
  // In the Classic mode a full badge gives points.
  const c = lane({ classic: true }); for (let i = 0; i < 12; i++) arm(c, 'speed'); assert.equal(gleamOf(arm(c, 'speed'), c).to, 'place');
});

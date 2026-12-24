// The Slipstream: how it is reached, that it can be crossed, its weapons and its boss, and that the run goes on as if nothing had happened.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, stats, boss, home, depth } from '../src/rules/game.js';
import { STAGE, STAGES, SCRIPT, LADDER, PIECES, FLIERS, FOES, LANE, HARVESTER, DRIFT } from '../src/data/index.js';
import { openPortals, cross, choices } from '../src/rules/routes.js';
import { LANE_X, TILE, MID, MAP_W, MAP_H, solidAt, flow } from '../src/rules/world.js';
import { drift } from './lane-bot.js';
const enter = (o = {}) => { const g = newGame({ seed: 5, route: [0, STAGE.slipstream], ...o }); g.pending = []; return g; }, run = (g, s, ask = {}, each) => { for (let i = 0; i < s * 60; i++) { g.player.inv = 1; each?.(g); step(g, ask); } };
test('se abre como tercer portal tras la primera región, y no cuenta como paso', () => {
  const g = newGame({ seed: 3 }); g.pending = []; openPortals(g); assert.equal(g.portals.length, 3); const o = g.portals.find(q => q.lane), next = choices(g).map(q => q.to).sort(), doom = g.doom; assert.equal(o.to, STAGE.slipstream); cross(g, o); assert.ok(home(g).lane && g.lane); assert.equal(depth(g), 1); assert.equal(g.doom, doom + 600); assert.deepEqual(choices(g).map(q => q.to).sort(), next, 'detrás esperan los mismos dos caminos');
  const at = [...Array(8).keys()].map(n => { const h = newGame({ seed: 3, route: [0, 1, 2, 3, 4, 5, 6, 0].slice(0, n + 1) }); openPortals(h); return h.portals.some(q => q.lane); }); assert.deepEqual(at.map((v, i) => v ? i + 1 : 0).filter(Boolean), [1, 4, 7]); assert.equal(DRIFT.first, 1);
});
test('el camino se puede cruzar de punta a punta, y el guion solo usa enemigos y piezas que existen', () => {
  for (const seed of [1, 2, 9]) { const g = enter({ seed }), w = g.world; for (const [i, hp] of w.hp) if (hp === 20) w.tiles[i] = 0; const y = MID * TILE, f = flow(w, LANE_X + 5, MID, LANE.length, MAP_H); assert.ok(f.dist[(MID - f.y0) * f.W + LANE_X + LANE.length - 20 - f.x0] > 0, String(seed)); assert.ok(!solidAt(w, (LANE_X + 5) * TILE, y)); }
  assert.ok(SCRIPT.every(s => FLIERS[s.who] && FOES[s.who] && s.at < LANE.stop)); assert.ok(SCRIPT.every((s, i) => !i || STAGES && s.at >= 0)); assert.ok(LADDER.every(id => PIECES[id])); assert.equal(MAP_W * MAP_H, enter().world.tiles.length);
});
test('el arsenal duerme y vuelve igual, y los relojes de la partida esperan', () => {
  const g = enter(); g.weapons = { cannon: 5, arc: 3 }; g.modules = { hull: 3 }; const wait = g.doom - g.time, force = g.time + g.head; run(g, 3); assert.deepEqual(g.weapons, {}); assert.ok(Math.abs(g.doom - g.time - wait) < 1e-6); assert.ok(Math.abs(g.time + g.head - force) < 1e-6); g.player.inv = 0; g.player.hull = 1; g.bullets.push({ x: g.player.x, y: g.player.y, vx: 0, vy: 0, r: 4, look: 'ember', t: 0 }); step(g, {}); assert.equal(g.state, 'over'); assert.deepEqual(g.weapons, { cannon: 5, arc: 3 });
});
test('cada cápsula da la siguiente pieza y un golpe quita la última; el cañón de onda carga solo', () => {
  const g = enter(); step(g, {}); for (const id of LADDER.slice(0, 4)) { g.items.push({ kind: 'power', x: g.player.x, y: g.player.y, t: 0, lane: true }); step(g, {}); assert.equal(g.lane.got.at(-1), id); } assert.equal(g.options.length, 0); step(g, {}); assert.equal(g.options.length, 1); g.player.inv = 0; const hull = g.player.hull; g.bullets.push({ x: g.player.x, y: g.player.y, vx: 0, vy: 0, r: 4, look: 'ember', t: 0 }); step(g, {}); assert.equal(g.lane.got.length, 3); assert.ok(Math.abs(hull - g.player.hull - stats(g).hull * LANE.hit) < .1);
  run(g, LANE.wave.fill + .1); assert.equal(g.lane.charge, 1); step(g, { nova: true }); assert.ok(g.shots.some(q => q.kind === 'wave' && q.dmg === LANE.wave.dmg[1])); assert.ok(g.lane.charge < .1);
});
test('la nave no sale de la pantalla y un muro que la alcanza no la deja encerrada', () => { const g = enter(); run(g, 170, { x: -1, y: 0 }, q => { q.player.hull = 100; q.state = 'play'; if (q.lane.t > 1) assert.ok(q.player.x >= q.lane.x - q.view.w + 33 && q.player.x <= q.lane.x + q.view.w); }); assert.ok(g.lane.x > (LANE_X + LANE.stop - 90) * TILE); });
test('al jefe solo se le alcanza por el canal: antes las cuatro compuertas, después el núcleo abierto', () => {
  const g = enter(); g.lane.x = (LANE_X + LANE.stop) * TILE; g.lane.next = SCRIPT.length; g.player.x = g.lane.x - 200; run(g, 7, {}, q => { q.player.y = MID * TILE + 200; q.shots.length = 0; }); const f = boss(g); assert.equal(f.kind, 'harvester'); const send = (dy, dmg) => { g.shots.length = 0; g.lane.fire = 9; g.shots.push({ id: 'lane', kind: 'pulse', x: f.x - 170, y: f.y + dy, vx: 620, vy: 0, r: 4, dmg, pierce: 0 }); const y = f.y; for (let i = 0; i < 40; i++) { g.player.inv = 1; f.y = y; f.wait = 9; step(g, {}); } };
  send(34, 9999); assert.equal(f.shutters.length, 4); for (let i = 3; i >= 0; i--) { send(0, 9999); assert.equal(f.shutters.length, i); } assert.equal(f.phase, 2); f.open = 5; send(0, 9e9); assert.equal(f.phase, 3, 'ninguna fase se salta'); f.open = -1; const hp = f.hp; send(0, 500); assert.equal(f.hp, hp, 'cerrado no recibe daño'); f.open = 5; send(0, 9e9); assert.ok(f.gone && g.lane.done); assert.equal(g.portals.length, 2); assert.ok(g.state === 'shop' || g.pending.length); assert.equal(HARVESTER.at.length, 4);
});
test('un piloto normal la termina a veces, y la partida sigue', () => { const all = [1, 2, 3, 4, 5, 6, 7, 8].map(seed => drift({ seed })); const ok = all.filter(r => r.state === 'done'); assert.ok(ok.length >= 2, all.map(r => r.state).join()); assert.ok(ok.every(r => r.time > 150 && r.time < 330)); const g = ok[0].game; g.pending = []; g.state = 'play'; g.offers = null; cross(g, g.portals[0]); assert.equal(g.lane, null); assert.ok(g.weapons.cannon); g.pending = []; g.state = 'play'; for (let i = 0; i < 120; i++) step(g, {}); assert.ok(['play', 'shop'].includes(g.state)); });

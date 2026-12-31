// The walls that do not show that they break, the long throat of the Star-Eater and the hardest stage of the Slipstream, at its end.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, stats, hitTile } from '../src/rules/game.js';
import { createWorld, wipe, solidAt, TILE, MAP_W, REGION_W, CRACKED, EMPTY } from '../src/rules/world.js';
import { stopsShot, rattle } from '../src/rules/snares.js';
import { middle, wayOut } from '../src/rules/throat.js';
import { finish, add } from '../src/rules/lane.js';
import { cross } from '../src/rules/routes.js';
import { trial, PLAN } from '../src/rules/trial.js';
import { STAGE, STAGES, SECRET, THROAT, DEEP, SHIPS } from '../src/data/index.js';
const at = i => [(i % MAP_W + .5) * TILE, (Math.floor(i / MAP_W) + .5) * TILE], inside = (o = {}) => { const g = newGame({ seed: 3, route: [0, 1, STAGE.throat], ...o }); g.pending = []; return g; }, X0 = 2 * REGION_W;
const run = (g, n, input, each) => { for (let i = 0; i < n; i++) { g.pending = []; if (g.state === 'shop') g.state = 'play'; step(g, input(g)); if (each?.(g) === false) return; } };
const keen = g => ({ x: 1, y: Math.max(-1, Math.min(1, (middle((g.player.x + 60) / TILE - X0) * TILE - g.player.y) / 40)) });

test('some of the walls look whole, and the first blow brings out the cracks of all of it', () => {
  let all = 0, blind = 0; for (let seed = 1; seed <= 120; seed++) { const w = createWorld(seed, [seed % 8]); for (const s of w.secrets) { const plug = s.rooms[0].plug, n = plug.filter(i => w.blind.has(i)).length; all++; assert.ok(!n || n === plug.length); if (n) blind++; assert.ok(plug.every(i => w.tiles[i] === CRACKED)); } const kept = [...w.tiles]; if (seed < 5) { wipe(w, 0); assert.equal(w.blind.size, 0); assert.notDeepEqual([...w.tiles], kept); } }
  assert.ok(Math.abs(blind / all - SECRET.blind) < .12, `${blind}/${all}`);
  const g = trial({ ...PLAN(), boss: 'secret-blind', safe: 1 }), w = g.world, s = w.secrets.find(s => s.region === g.here), plug = s.rooms[0].plug; assert.ok(plug.every(i => w.blind.has(i))); g.events.length = w.changed.length = 0; hitTile(g, ...at(plug[4]), 5); assert.equal(w.blind.size, 0); assert.ok(plug.every(i => w.changed.includes(i) && w.tiles[i] === CRACKED)); assert.ok(g.events.some(e => e.type === 'fissure'));
  g.events.length = 0; hitTile(g, ...at(plug[4]), 90); assert.equal(w.tiles[plug[4]], EMPTY); assert.ok(!g.events.some(e => e.type === 'fissure')); assert.ok(trial({ ...PLAN(), boss: 'secret-chest' }).world.blind.size === 0);
});

test('one of the walls of the Star-Eater always leads to the long throat, and nothing else does', () => {
  for (let seed = 1; seed <= 60; seed++) { const w = createWorld(seed, [STAGE.eater]); assert.equal(w.secrets.filter(s => s.holds === 'throat').length, 1, String(seed)); }
  for (let seed = 1; seed <= 24; seed++) { const g = trial({ ...PLAN(), boss: seed % 2 ? 'secret-portal' : 'secret-throat', safe: 1 }, { seed }), s = g.world.secrets.find(s => s.region === g.here && s.holds === (seed % 2 ? 'portal' : 'throat')); for (const q of s.rooms) { for (const i of q.plug) hitTile(g, ...at(i), 99); run(g, 1, () => ({})); } const o = g.portals.find(o => o.hid); assert.ok(o); assert.equal(o.to === STAGE.throat, seed % 2 === 0); assert.ok(!solidAt(g.world, o.x, o.y)); }
});

test('it is one long way with a row of teeth on each side, and a single way out', () => {
  for (let seed = 1; seed < 9; seed++) { const g = inside({ seed }), T = g.world.snares, far = (THROAT.to - THROAT.from) * TILE; assert.ok(far > 2400); assert.ok(T.length > far / 62 - 3, String(T.length)); for (const side of [-1, 1]) assert.ok(T.filter(f => f.side === side).length > 18); assert.ok(T.every(f => f.firm && f.trap));
    assert.deepEqual(g.portals.map(o => [o.to, o.theme]), [[STAGE.slipstream, DEEP.id]]); for (let x = 10; x < THROAT.to + THROAT.out; x++) assert.ok(!solidAt(g.world, (X0 + x) * TILE, middle(x) * TILE), String(x)); assert.ok(!solidAt(g.world, wayOut(2).x, wayOut(2).y)); }
});

test('nobody who goes on is bitten, whatever the ship; the teeth shut behind and never ahead', () => {
  for (const ship of Object.keys(SHIPS).filter((_, i) => i % 6 === 0).concat('bulwark', 'admiral', 'racer')) { const g = inside({ ship }); let hurt = 0, shut = 0;
    run(g, 60 * 90, keen, g => { hurt += g.events.filter(e => e.type === 'hull' || e.type === 'shield').length; for (const f of g.world.snares) if (f.s === 'up' || f.s === 'snap') { shut++; assert.ok(f.x0 <= g.player.x + 2, `${ship}: shut ahead`); } return g.player.x < (X0 + THROAT.to) * TILE; });
    assert.ok(g.player.x >= (X0 + THROAT.to) * TILE, ship + ' does not arrive'); assert.equal(hurt, 0, ship); assert.ok(shut > 0); }
});

test('whoever stops is bitten, and can still go on', () => {
  const g = inside({ ship: 'bulwark' }); let bites = 0; run(g, 60 * 30, () => ({ x: 0, y: keen(g).y }), g => { bites += g.events.filter(e => e.why === 'snare' || e.type === 'shield').length; g.player.hull = stats(g).hull; }); assert.ok(bites >= 3, String(bites)); g.state = 'play';
  run(g, 60 * 90, keen, g => { g.player.hull = stats(g).hull; return g.here === 2 && g.player.x < (X0 + THROAT.to) * TILE; }); assert.ok(g.player.x >= (X0 + THROAT.to) * TILE);
});

test('shots do nothing to those teeth, and they do not open again', () => {
  const g = inside(); run(g, 60 * 14, keen); const f = g.snares.near.find(f => f.s === 'up'); assert.ok(f); for (let i = 0; i < 50; i++) { assert.ok(stopsShot(g, { x: f.x0, y: f.out - f.side * 30, r: 3, dmg: 500 })); rattle(g, f.x0, f.y, 40, 900); } assert.equal(f.s, 'up'); assert.equal(f.hp, f.maxHp); run(g, 60 * 8, keen); assert.equal(f.s, 'up');
});

test('its way out leads to the hardest stage of the Slipstream, and the run goes on after it', () => {
  const g = inside({ seed: 5 }), o = g.portals[0]; cross(g, o); g.pending = []; const L = g.lane, w = g.world; assert.equal(L.theme.id, DEEP.id); assert.equal(w.theme, null); const plain = newGame({ seed: 5, route: [0, 1, STAGE.throat, STAGE.slipstream], theme: '03' }); assert.ok(Math.abs(L.hard / plain.lane.hard - DEEP.deep.hold) < 1e-9);
  assert.ok(new Set(w.teeth.map(f => f.mouth)).size > new Set(plain.world.teeth.map(f => f.mouth)).size); assert.ok(w.machines.filter(m => m.role === 'stalk').length > plain.world.machines.filter(m => m.role === 'stalk').length); assert.ok(!w.machines.some(m => m.calm)); assert.ok(plain.world.machines.some(m => m.calm));
  const count = g => { let n = 0; for (let i = 0; i < 60 * 26; i++) { g.pending = []; g.state = 'play'; g.player.inv = 9; step(g, {}); n = Math.max(n, ...g.foes.map(f => f.squad ? f.i + 1 : 0)); } return n; }; assert.ok(count(g) > count(plain));
  const cores = g.cores, f = add(g, 'ironclad', L.x, g.player.y); f.kind = DEEP.boss; finish(g, f); assert.ok(g.pending.includes('jewel')); g.pending = []; assert.ok(g.cores > cores || !('cores' in g)); assert.equal(g.portals.length, 2); assert.ok(g.portals.every(o => STAGES[o.to] && !STAGES[o.to].lane)); cross(g, g.portals[0]); assert.ok(!g.lane); assert.equal(g.depths.at(-1), 2); assert.equal(g.snares.front, null);
});

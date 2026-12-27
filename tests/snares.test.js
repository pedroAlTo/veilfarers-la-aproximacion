// The obstacles of the Slipstream in the normal maps (rules/snares.js, rules/snares-map.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, stats } from '../src/rules/game.js';
import { createWorld, solidAt, TILE, MAP_W, REGION_W } from '../src/rules/world.js';
import { STAGES, SNARES, SNARE, ICICLE } from '../src/data/index.js';
import { limbs } from '../src/rules/lane-stalks.js';
const at = id => STAGES.findIndex(s => s.id === id), play = (id, seed = 1) => { const g = newGame({ seed, route: [0, at(id)] }); g.pending = []; g.weapons = {}; return g; };
const run = (g, n, each) => { for (let i = 0; i < n; i++) { g.state = 'play'; g.pending = []; g.foes = []; g.bullets = []; g.spawnWait = 9; each?.(i); step(g, {}, 1 / 60); } };
const kind = (g, role, more = () => true) => g.world.snares.filter(f => f.role === role && more(f));

test('each region of the table has its obstacles, the others none, and the rest of the map does not move', () => {
  for (const s of STAGES) if (!s.lane) {
    let n = 0; for (let seed = 1; seed < 7; seed++) { const w = createWorld(seed, [at(s.id)]); n += w.snares.length; if (!SNARES[s.id]) assert.equal(w.snares.length, 0, s.id); for (const f of w.snares) assert.ok(SNARES[s.id][{ tooth: 'teeth', stalk: 'stalks', icicle: 'icicles', column: 'columns' }[f.role]], `${s.id} ${f.role}`); }
    if (SNARES[s.id]) assert.ok(n >= 20, `${s.id}: ${n}`);
  }
});

test('they stand on real ground, with their mouth in the open', () => {
  for (const id of Object.keys(SNARES)) for (let seed = 1; seed < 5; seed++) { const w = createWorld(seed, [at(id)]); for (const f of w.snares) {
    const side = f.role === 'icicle' ? -1 : f.side, y = f.role === 'tooth' ? f.y0 : f.role === 'icicle' ? f.out : f.role === 'column' ? f.y0 : null; if (y == null) continue;
    assert.ok(!solidAt(w, f.x0, y - side * 8), `${id} ${f.role} open`); assert.ok(solidAt(w, f.x0, y + side * 8), `${id} ${f.role} ground`); } }
});

test('a mouth that begins shut is never the only way', () => {
  let shut = 0; for (const id of ['eater', 'maw', 'garden']) for (let seed = 1; seed < 9; seed++) for (const f of createWorld(seed, [at(id)]).snares) if (f.role === 'tooth' && !f.trap) { shut++; assert.ok(f.way, id); } assert.ok(shut > 10, String(shut));
});

test('an open mouth shuts on the ship, hurts it and opens again when it is away', () => {
  const g = play('eater'), all = kind(g, 'tooth', f => f.trap), f = all[0], p = g.player, hull = () => p.hull + p.charges * 1000; let was = 0;
  run(g, 200, i => { p.x = f.x0; p.y = f.out - f.side * f.high * .5; p.vx = p.vy = 0; if (!i) { p.inv = 0; was = hull(); } }); assert.ok(f.s === 'up', f.s); assert.ok(hull() < was);
  run(g, 60 * 9, () => { p.x = f.x0 - 230; p.y = f.out - f.side * f.high * .5; p.inv = 9; }); assert.equal(f.s, 'open');
});

test('a tentacle reaches for the ship on both sides', () => {
  for (const id of ['maw', 'hive']) { const g = play(id), f = kind(g, 'stalk')[0], p = g.player; for (const way of [-1, 1]) { f.sees = true; run(g, 260, () => { p.x = f.x0 + way * 110; p.y = f.y0 - f.side * 110; p.vx = p.vy = 0; p.inv = 9; }); const tip = limbs(f).at(-1); assert.ok((tip[0] - f.x0) * way > 0, `${id} ${way} ${tip[0] - f.x0}`); } }
});

test('an icicle stirs for a ship from the right too, and hangs again when nobody sees it', () => {
  const g = play('hollow'), f = kind(g, 'icicle', o => !o.stay)[0], p = g.player; run(g, 5, () => { p.x = f.x0 + 60; p.y = f.y0 + 60; p.inv = 9; }); f.near = 90; f.fate = 'fall';
  run(g, 300, () => { p.x = f.x0 + 40; p.y = f.out + 130; p.vx = p.vy = 0; p.inv = 9; }); assert.notEqual(f.s, 'hang'); f.s = 'bare';
  run(g, 60 * (SNARE.heal + 1), () => { p.x = f.x0 > (g.here + .4) * REGION_W * TILE ? f.x0 - 1100 : f.x0 + 1100; p.inv = 9; }); assert.equal(f.s, 'hang');
});

test('shots work on them, and they are no enemies', () => {
  const g = play('maw'), f = kind(g, 'stalk')[0], p = g.player, kills = g.kills; run(g, 30, () => { p.x = f.x0 - 100; p.y = f.y0 - f.side * 130; p.inv = 9; }); const n = f.links, [x, y] = limbs(f)[2] || limbs(f).at(-1);
  g.shots.push({ id: 'cannon', kind: 'pulse', x, y, vx: 0, vy: 0, r: 5, dmg: 10, pierce: 0, set: true }); run(g, 1, () => { p.inv = 9; }); assert.ok(f.links < n, `${f.links} ${n}`); assert.equal(g.kills, kills); assert.ok(!g.foes.includes(f));
});

test('the honey slows the ship down in a normal map', () => {
  const g = play('hive'), p = g.player, dist = mire => { p.x = 300 + g.here * REGION_W * TILE - 100; p.y = 80 * TILE; p.vx = 0; const x = p.x; let far = 0; for (let i = 0; i < 40; i++) { if (mire) p.mire = 1; g.state = 'play'; g.foes = []; g.pending = []; p.inv = 9; step(g, { x: 1 }, 1 / 60); } return p.x - x; };
  const free = dist(false), slow = dist(true); assert.ok(slow < free * .6, `${slow} ${free}`);
});

test('to be caught is a heavy blow, and to brush against a still one a light one', () => {
  const taken = (role, still) => { const g = play('maw'), p = g.player, f = kind(g, role, o => role !== 'tooth' || (still ? !o.trap : o.trap))[0] || (still && Object.assign(kind(g, role)[0], { trap: false })); let lost = 0; p.charges = 0; g.revived = true;
    run(g, 240, () => { p.x = f.x0; p.y = f.out - f.side * f.high * .5; p.vx = p.vy = 0; p.charges = 0; if (lost) p.inv = 9; else { const was = p.hull = stats(g).hull; p.inv = p.mauled = g.snares.rest = 0; step(g, {}, 1 / 60); lost = Math.max(0, was - p.hull) / was; p.x = f.x0; } }); return lost; };
  const caught = taken('tooth', false), brushed = taken('tooth', true); assert.ok(caught > .3 && caught < .6, `caught ${caught}`); assert.ok(brushed > 0 && brushed < caught * .8, `brushed ${brushed}`);
});

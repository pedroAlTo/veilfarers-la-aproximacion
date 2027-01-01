// Where a run starts and how hard it is, and the Classic mode: the side stages in a row, with points.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, hurt, clock, stats, buy, home } from '../src/rules/game.js';
import { choices, cross } from '../src/rules/routes.js';
import { strikeShip, add, toughness, worth, finish } from '../src/rules/lane.js';
import { take } from '../src/rules/lane-arsenal.js';
import { gain } from '../src/rules/classic.js';
import { createLog } from '../src/rules/hangar.js';
import { DARES, STAGES, STAGE, CLASSIC, THEMES, LANE, ARM_TOP, LANE_ARMS, CAPSULE, THREAT } from '../src/data/index.js';
import { drift } from './lane-bot.js';
const run = (g, secs, ask = {}, each) => { for (let i = 0; i < secs * 60; i++) { step(g, ask); each?.(g); } }, quiet = o => { const g = newGame({ seed: 5, ...o }); g.pending = []; g.foes = []; g.spawnWait = g.eventWait = 1e9; return g; };
const REGIONS = STAGES.map((_, i) => i).filter(i => !STAGES[i].room && !STAGES[i].lane);

test('Hard y Extreme: los enemigos aguantan y pegan más, los muros hacen daño y la amenaza sube más rápido', () => {
  assert.deepEqual(DARES.map(d => [d.foes, d.hold, d.threat, d.walls]), [[1, .85, 1, false], [1.5, 1.5, 1.5, true], [2, 2, 2, true]]);
  const life = (dare, kind) => { const g = quiet({ dare }); return spawn(g, kind, g.player.x + 200, g.player.y, { plain: true }).maxHp; }, blow = dare => { const g = quiet({ dare }), p = g.player; p.charges = 0; p.inv = 0; const was = p.hull; hurt(g, 8, 'test'); return was - p.hull; }, bite = dare => { const g = quiet({ dare }), f = spawn(g, 'walker', g.player.x, g.player.y); return f.maxHp; };
  for (const [i, d] of DARES.entries()) { for (const kind of ['scout', 'walker', 'bastion', 'devourer']) assert.ok(Math.abs(life(i, kind) / life(0, kind) - d.hold / DARES[0].hold) < 1e-9, `${kind} ${d.id}`); const armour = stats(quiet({})).armour || 0; assert.ok(Math.abs((blow(i) + armour) / (blow(0) + armour) - d.foes) < .05, `${blow(i)} ${blow(0)}`); assert.ok(bite(i) > 0); const g = quiet({ dare: i }); assert.equal(g.hard, d.walls); g.time = 600; g.head = 0; const n = quiet({}); n.time = 600; n.head = 0; assert.ok(Math.abs(clock(g) / clock(n) - d.threat) < 1e-9); assert.ok(clock(n) > THREAT * 3); }
});
test('en las fases laterales la dificultad también cuenta', () => {
  const lane = dare => { const g = newGame({ seed: 3, route: [0, STAGE.slipstream], theme: '01', dare }); g.pending = []; step(g, {}); return g; }, life = dare => { const g = lane(dare); return add(g, 'scout', g.lane.x + 100, g.player.y).maxHp; }, blow = dare => { const g = lane(dare), p = g.player; p.inv = 0; g.lane.guard = 0; g.lane.back = 99; const was = p.hull; strikeShip(g, .2, ''); return was - p.hull; };
  assert.ok(Math.abs(life(1) / life(0) - 1.5 / .85) < .01 && Math.abs(life(2) / life(0) - 2 / .85) < .01); assert.ok(Math.abs(blow(1) / blow(0) - 1.5) < .01 && Math.abs(blow(2) / blow(0) - 2) < .01);
});
test('solo se empieza donde ya se ganó, y cada dificultad pide haber ganado la anterior', () => {
  let kept = '{}'; const log = createLog(() => kept, v => { kept = v; }); assert.ok(log.starts(0, 0) && !log.starts(0, 1)); for (const i of REGIONS.slice(1)) assert.ok(!log.starts(i, 0));
  log.add('boss1'); assert.ok(log.starts(1, 0) && log.starts(1, 1) && !log.starts(1, 2) && !log.starts(4, 0)); assert.equal(log.beaten(1), 1); log.add('hard1'); assert.ok(log.starts(1, 2)); assert.equal(log.beaten(1), 2); log.add('extreme1'); assert.equal(log.beaten(1), 3); assert.equal(createLog(() => kept, () => {}).beaten(1), 3, 'se recuerda');
  assert.ok(createLog(() => '{"boss3":2,"healed":1}', () => {}).starts(3, 1), 'lo ganado antes de esta versión cuenta');
});
test('una partida puede empezar en cualquier región, y desde ella sigue por portales', () => {
  for (const k of REGIONS) { const g = newGame({ seed: 11, route: [k] }); g.pending = []; assert.equal(home(g).id, STAGES[k].id); assert.equal(g.threat, 1); const all = choices(g); assert.ok(all.length >= 2 && all.every(o => o.to !== 'win' && o.to !== k), STAGES[k].id); run(g, 6, { x: 1 }, () => { if (g.state === 'shop') buy(g, 0); g.pending = []; g.player.inv = 1; }); assert.ok(Number.isFinite(g.player.x) && g.state !== 'over', STAGES[k].id); cross(g, all[0]); assert.equal(g.route.length, 2); }
});

const classic = o => { const g = newGame({ seed: 4, classic: true, ...o }); step(g, {}); return g; }, done = g => { g.lane.boss = { kind: g.lane.theme.boss, x: g.lane.x, y: g.player.y, hp: 0, maxHp: 1 }; finish(g, g.lane.boss); };
test('Classic: las dieciséis fases laterales seguidas, y las mejoras llegan hasta el final', () => {
  assert.deepEqual([...CLASSIC.order].sort(), THEMES.map(t => t.id).sort()); assert.equal(CLASSIC.tough.length, CLASSIC.order.length + 1); assert.equal(CLASSIC.hard.length, CLASSIC.order.length); assert.ok(CLASSIC.bag.every(id => CAPSULE[id] || LANE_ARMS[id]));
  const g = classic({ perks: { hull: 5, damage: 5 } }); assert.deepEqual(g.perks, {}, 'el taller no cuenta: las puntuaciones se comparan'); assert.equal(g.lane.lives, CLASSIC.ships); g.lane.arms = { focus: 12, homing: 7, option: 3, barrier: 2, coil: 1 }; g.lane.gun = 'focus'; g.lane.lives = 5; g.lane.guard = 3; let hard = 0;
  for (let n = 0; n < CLASSIC.order.length; n++) {
    assert.equal(g.lane.theme.id, CLASSIC.order[n]); assert.equal(g.classic.stage, n); assert.deepEqual(g.lane.arms, { focus: 12, homing: 7, option: 3, barrier: 2, coil: 1 }); assert.equal(g.lane.lives, 5); assert.equal(g.lane.guard, 3); assert.ok(toughness(g) >= hard); hard = toughness(g);
    const score = g.classic.score; done(g); assert.ok(g.classic.score > score + CLASSIC.points.boss); assert.deepEqual(g.pending, [], 'sin pantallas de mejoras'); assert.equal(g.portals.length, 1); g.portals[0].t = 9; for (let i = 0; i < 400 && g.portals.length && g.lane?.done; i++) { g.player.x = g.portals[0].x; g.player.y = g.portals[0].y; step(g, {}); } }
  assert.equal(g.state, 'win');
});
test('Classic: sin escudo un impacto destruye la nave, y perderlas todas acaba la partida', () => {
  const g = classic(), p = g.player, L = g.lane, hit = guard => { p.inv = 0; L.guard = guard; L.back = 99; return strikeShip(g, .05, 'bullet'); }; L.arms = { focus: 9, option: 2 }; g.classic.chain = 5; assert.ok(hit(1)); assert.equal(L.lives, CLASSIC.ships, 'el escudo aguanta uno'); assert.equal(g.classic.chain, 5);
  assert.ok(hit(0)); assert.equal(L.lives, CLASSIC.ships - 1); assert.equal(g.classic.chain, 1, 'el multiplicador se pierde'); assert.deepEqual(L.arms, { focus: 9, option: 2 }, 'las mejoras no'); run(g, LANE.down + .1); assert.ok(L.guard >= 1 && L.down <= 0); const told = []; while (L.lives > 0) { hit(0); run(g, LANE.down + .1, {}, () => told.push(...g.events.map(e => e.type))); } assert.equal(g.state, 'over'); assert.ok(told.includes('over'));
});
test('Classic: options que siguen a la nave y disparan, vidas, barreras y condensadores', () => {
  const g = classic(), L = g.lane, give = what => take(g, { what, t: 0, turn: 0, x: 0, y: 0 }); L.next = 1e9; for (let i = 0; i < 6; i++) give('option'); assert.equal(L.arms.option, LANE.option.most); const spots = []; run(g, 1.5, { x: .4, y: .6 }, () => { g.player.inv = 1; }); assert.equal(g.options.length, 4); for (const o of g.options) spots.push(Math.round(o.x) + ',' + Math.round(o.y)); assert.equal(new Set(spots).size, 4);
  g.shots = []; step(g, { fire: true }); for (let i = 0; i < 40 && !g.shots.length; i++) step(g, {}); const rows = new Set(g.shots.map(q => Math.round(q.y / 4))); assert.ok(g.shots.length >= 5 && rows.size >= 4, 'cada option dispara desde su sitio');
  const ships = L.lives; give('life'); assert.equal(L.lives, ships + 1); L.lives = CLASSIC.most; const score = g.classic.score; give('life'); assert.equal(L.lives, CLASSIC.most); assert.equal(g.classic.score - score, CLASSIC.points.spare * g.classic.chain, 'lo que sobra, puntos'); const hits = worth(g).hits, guard = L.guard; give('barrier'); assert.equal(worth(g).hits, hits + 1); assert.equal(L.guard, guard + 1);
  const fill = n => { const h = classic(); h.lane.next = 1e9; if (n) h.lane.arms.coil = n; let t = 0; while (h.lane.charge < 1 && t < 600) { h.player.inv = 1; step(h, { fire: true }); t++; } return t; }; assert.ok(fill(4) < fill(0) * .65);
  L.arms = { focus: 8 }; L.gun = 'focus'; take(g, { set: 'laser', what: 'gun', t: 0, turn: Object.keys(CAPSULE.gun ? { spread: 1, focus: 1, laser: 1 } : {}).indexOf('laser') }); assert.equal(L.gun, 'laser'); assert.equal(L.arms.laser, 1); assert.ok(!L.arms.focus); take(g, { what: 'gun', t: 0, turn: 1 }); assert.deepEqual([L.gun, L.arms.focus], ['focus', 9], 'el arma que se deja vuelve como estaba');
});
test('Classic: los puntos suben con el multiplicador, y una partida corriente no los lleva', () => {
  const g = classic(); gain(g, 100, true); assert.equal(g.classic.score, 100); g.classic.chain = 4; gain(g, 100, true); assert.equal(g.classic.score, 500); gain(g, 100); assert.equal(g.classic.score, 600); assert.equal(quiet({}).classic, null); gain(quiet({}), 100);
  const r = drift({ seed: 2, classic: true, stages: 2, limit: 1100, setup: h => { h.lane.lives = 60; } }); assert.ok(r.game.classic.stage >= 1, r.marks); assert.ok(r.game.classic.score > 100000); assert.ok(r.game.classic.kit.arms.option >= 1); assert.ok(Object.values(r.game.classic.kit.arms).every(n => n <= ARM_TOP)); assert.ok(r.game.credits === 0 || r.game.credits < 40);
});

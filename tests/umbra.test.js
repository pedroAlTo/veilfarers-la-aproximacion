// The ship of the Leviathan: its nine spines, its breath, and the light that climbs along the author's drawing. And the tiers of the ships and of the upgrades.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, strike } from '../src/rules/game.js';
import { usePower } from '../src/rules/powers.js';
import { createLog } from '../src/rules/hangar.js';
import { SHIPS, SPINES, WEAPONS, MODULES, FUSIONS, PERKS, BENCH, CHARGED, TOP_TIER, ROMAN, gradeOf, perkGrade } from '../src/data/index.js';
import { LEVIATHAN_RIG as RIG } from '../src/data/leviathan-rig.js';
const quiet = (o = {}) => { const g = newGame({ seed: 7, ship: 'umbra', ...o }); g.pending = []; g.wave = -1e9; g.foes.length = 0; g.weapons = {}; g.player.inv = 1e6; return g; };
const run = (g, secs, each) => { const seen = []; for (let i = 0; i < secs * 60; i++) { g.pending = []; g.state = 'play'; g.player.inv = 9; step(g, {}); seen.push(...g.events.map(e => e.type)); each?.(g, i); } return seen; };
const wall = (g, d) => Object.assign(spawn(g, 'dart', g.player.x + d, g.player.y, { plain: true }), { hp: 1e6, maxHp: 1e6, wait: 99, speed: 0 }), hurt = f => 1e6 - f.hp;
const kill = g => { const f = spawn(g, 'dart', g.player.x + 300, g.player.y - 120, { plain: true }); f.hp = 1; strike(g, f, 99, 'laser'); };

test('cada baja enciende una espina, no más de una a la vez; con las nueve sopla sola y vuelve a empezar', () => {
  const g = quiet(); kill(g); kill(g); assert.equal(g.spines, 1, 'una por golpe de reloj'); for (let n = 2; n < SPINES.n; n++) { run(g, SPINES.each + .02); kill(g); assert.equal(g.spines, n); } assert.ok(!g.sigh);
  const near = wall(g, 160), far = wall(g, 420), back = wall(g, -160); for (const f of [near, far, back]) f.hp = f.maxHp; run(g, SPINES.each + .02); for (const f of [near, far, back]) f.hp = 1e6; kill(g); assert.ok(g.sigh); const seen = run(g, SPINES.sigh.life + .1); assert.ok(!g.sigh); assert.equal(g.spines, 0); assert.ok(hurt(near) > 50 && hurt(far) > 50, 'atraviesa'); assert.equal(hurt(back), 0, 'solo hacia delante'); assert.ok(!seen.includes('seabreath'), 'la corta no suena como la grande');
});
test('el poder: primero sube la luz, sin daño, y luego el aliento atraviesa todo y borra las balas', () => {
  const g = quiet(), near = wall(g, 160), far = wall(g, 420); g.hope = 100; assert.ok(usePower(g)); const early = run(g, SPINES.breath.from - .1); assert.ok(!early.includes('seabreath')); assert.equal(hurt(near) + hurt(far), 0);
  near.x = g.player.x + 160; far.x = g.player.x + 420; near.y = far.y = g.player.y; g.bullets.push({ x: g.player.x + 200, y: g.player.y, vx: 0, vy: 0, r: 3, dmg: 1, life: 9, t: 0 }); const seen = run(g, .3); assert.ok(seen.includes('seabreath')); assert.ok(!g.bullets.some(b => !b.gone && b.x > g.player.x + 100 && Math.abs(b.y - g.player.y) < 20)); run(g, 3, () => { near.y = far.y = g.player.y; }); assert.ok(hurt(near) > 900 && hurt(far) > 900, `${hurt(near)} ${hurt(far)}`); assert.ok(!g.special);
});
test('las espinas del Leviatán se encienden de la cola a la corona, una detrás de otra, y todas tienen su dibujo', () => {
  const all = Object.entries(RIG.spines), at = all.map(([, q]) => q[0]).sort((a, b) => a - b); assert.equal(all.length, 11); assert.equal(at[0], 0); assert.equal(at.at(-1), 1); for (let i = 1; i < at.length; i++) assert.ok(at[i] - at[i - 1] > .05 && at[i] - at[i - 1] < .15);
  const of = id => RIG.spines[id][0]; assert.ok(of('10-aleta-caudal') < of('06-vientre') && of('06-vientre') < of('01-garganta') && of('01-garganta') < of('cabeza')); for (const [id, q] of all) { assert.ok(q.length > 1, id); assert.ok(RIG.pins[id] && RIG.pins[id + '-luz'], id); }
});
test('cada nave y cada mejora tiene su tier, del I al IV; la del Leviatán está uno por encima de la media', () => {
  const tiers = Object.values(SHIPS).map(s => s.tier); assert.ok(tiers.every(n => Number.isInteger(n) && n >= 1 && n <= TOP_TIER)); assert.equal(new Set(tiers).size, TOP_TIER); const mean = Math.round(tiers.reduce((a, b) => a + b, 0) / tiers.length); assert.equal(SHIPS.umbra.tier, mean + 1); assert.equal(SHIPS.vanguard.tier, Math.min(...tiers), 'la primera es de las sencillas');
  for (const id of ['goshawk', 'swift', 'aeon']) assert.equal(SHIPS[id].tier, 3, 'las tres de los finales valen lo mismo'); assert.ok(CHARGED.umbra);
  for (const id of [...Object.keys(WEAPONS), ...Object.keys(MODULES), ...Object.keys(FUSIONS)]) assert.ok(gradeOf(id) >= 1 && gradeOf(id) <= TOP_TIER, id); for (const id in WEAPONS) assert.equal(gradeOf('evo_' + id), Math.min(TOP_TIER, gradeOf(id) + 1)); for (const [id, f] of Object.entries(FUSIONS)) for (const part of f.of) assert.ok(gradeOf(id) > gradeOf(part) || gradeOf(id) === TOP_TIER, id);
  for (const id in PERKS) assert.ok(perkGrade(id) >= 1 && perkGrade(id) <= TOP_TIER); assert.equal(perkGrade('hull'), 1); assert.equal(perkGrade('slots'), TOP_TIER); assert.ok(Object.keys(BENCH).every(id => PERKS[id])); assert.equal(ROMAN[TOP_TIER], 'IV'); assert.ok(!createLog(() => '{}', () => {}).open('umbra'));
});

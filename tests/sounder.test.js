// The Echo Sounder: it marks the secrets that the ship passes near, and the higher its level, the farther it hears. And the three ships of the endings.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, strike, spawn, stats } from '../src/rules/game.js';
import { usePower } from '../src/rules/powers.js';
import { walls, wallOf, stepSounder } from '../src/rules/sounder.js';
import { AMPS, AMP_TOP, ECHO, ENDINGS, SHIPS, echoReach, ampSay } from '../src/data/index.js';
import { createLog } from '../src/rules/hangar.js';
const quiet = (o = {}) => { const g = newGame({ seed: 7, ...o }); g.pending = []; g.wave = -1e9; g.foes.length = 0; return g; };
test('llega más lejos con cada nivel', () => { assert.equal(echoReach(0), 0); assert.equal(echoReach(1), ECHO.near); assert.equal(echoReach(AMP_TOP), ECHO.far); for (let n = 1; n < AMP_TOP; n++) assert.ok(echoReach(n + 1) > echoReach(n)); assert.equal(ampSay('amp_echo', 1), `${ECHO.near} m`); assert.ok(AMPS.amp_echo.echo); });
test('marca el muro al pasar cerca, una vez, y se queda marcado; sin él no se marca nada', () => {
  const g = [7, 8, 9, 10, 11, 12].map(seed => quiet({ seed })).find(o => walls(o).length), q = walls(g)[0], { x, y } = wallOf(q), near = d => { g.events = []; Object.assign(g.player, { x: x + d, y }); stepSounder(g); return g.events.filter(e => e.type === 'sounded').length; }; assert.equal(near(50), 0); assert.ok(!q.sounded);
  g.amps.amp_echo = 1; for (const o of walls(g)) o.sounded = o !== q; for (const o of g.items) if (o.secret) o.sounded = true; assert.equal(near(ECHO.near + 40), 0); assert.equal(near(ECHO.near - 20), 1); assert.ok(q.sounded); assert.equal(near(20), 0, 'solo avisa la primera vez'); q.sounded = false; g.amps.amp_echo = 12; assert.equal(near(echoReach(12) - 30), 1, 'desde más lejos');
});
test('de dos salas marca primero el muro de la primera, y el otro al abrirla; solo los de su región', () => {
  let ok = false; for (let seed = 1; seed < 40 && !ok; seed++) { const g = quiet({ seed }), s = g.world.secrets.find(q => q.region === 0 && q.rooms.length > 1); if (!s) continue; ok = true; assert.ok(walls(g).includes(s.rooms[0]) && !walls(g).includes(s.rooms[1])); s.rooms[0].open = true; assert.ok(!walls(g).includes(s.rooms[0]) && walls(g).includes(s.rooms[1])); assert.ok(walls(g).every(q => g.world.secrets.some(o => o.region === 0 && o.rooms.includes(q)))); } assert.ok(ok);
});
test('cada final abre su nave, y hasta entonces ninguna', () => {
  let kept = null; const log = createLog(() => kept, v => { kept = v; }); for (const id of Object.keys(ENDINGS)) assert.ok(!log.open(id)); for (const [id, end] of Object.entries(ENDINGS)) assert.deepEqual(log.add('end_' + end), [id]); const later = createLog(() => kept, () => {}); for (const id of Object.keys(ENDINGS)) assert.ok(later.open(id));
  for (const id of Object.keys(ENDINGS)) assert.ok(!/home|order|one box|captain/i.test(SHIPS[id].unlock.text), 'no se cuenta cuál es');
});
test('lo que hace cada una: el azor crece con los que tiene cerca, el vencejo pega más al primero y el eón con el tiempo; sus poderes hacen daño', () => {
  const crowd = (g, n) => { for (let i = 0; i < n; i++) Object.assign(spawn(g, 'dart', g.player.x + 60 + i * 6, g.player.y + (i % 5) * 9 - 18), { hp: 1e6, maxHp: 1e6, wait: 99 }); }; const a = quiet({ ship: 'goshawk' }), base = stats(a).damage; crowd(a, 10); a.weapons = {}; a.player.inv = 99; for (let i = 0; i < 4; i++) step(a, {}); assert.ok(stats(a).damage > base * 1.05); a.crowd = 99; assert.ok(Math.abs(stats(a).damage / base - 1.24) < .01);
  const hit = whole => { const g = quiet({ ship: 'swift' }); g.rng = () => .5; const f = Object.assign(spawn(g, 'dart', g.player.x + 90, g.player.y), { hp: 1e6, maxHp: whole ? 1e6 : 2e6 }); strike(g, f, 100, 'laser'); return 1e6 - f.hp; }; assert.ok(Math.abs(hit(true) / hit(false) - 1.5) < .01); const t = quiet({ ship: 'aeon' }), one = stats(t).damage; t.time = 600; assert.ok(Math.abs(stats(t).damage / one - 1.1) < .01); t.time = 9000; assert.ok(Math.abs(stats(t).damage / one - 1.3) < .01);
  for (const ship of Object.keys(ENDINGS)) { const g = quiet({ ship }); g.weapons = {}; crowd(g, 12); g.hope = 100; assert.ok(usePower(g), ship); let i = 0; for (; i < 420 && g.special; i++) { g.player.inv = 99; g.pending = []; g.state = 'play'; step(g, {}); } assert.ok(!g.special && i > 180, ship); for (let k = 0; k < 40; k++) step(g, {}); const lost = g.foes.filter(f => f.maxHp === 1e6).reduce((n, f) => n + 1e6 - f.hp, 0); assert.ok(lost > 600, `${ship}: ${lost}`); }
});

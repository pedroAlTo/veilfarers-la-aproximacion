// The story from the fifth chapter to its end: every way through it, what each decision writes down, and what it costs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { step } from '../src/rules/game.js';
import { skipTo, lead } from '../src/rules/tale.js';
import { best } from '../src/rules/tale-way.js';
import { HOLD } from '../src/rules/tale-six.js';
import { DRIFT } from '../src/rules/tale-five.js';
import { walk } from './tale-walk.js';
const to = n => g => g.tale.chapter > n, some = (L, who) => L.lines.some(l => l.who === who);
for (const [way, me, break_, say] of [['A', 'hero', true, 0], ['A', 'heroine', false, 2], ['B', 'heroine', false, 0], ['B', 'hero', false, 1]]) test(`capítulo 5 ${way} con ${me}: hasta las puertas del 6`, () => {
  const L = walk(skipTo(5, way, me, ''), { break_, say, until: to(5), secs: 700 }), S = L.g.tale, F = S.flags; assert.equal(S.chapter, 6); assert.deepEqual(L.doors.map(o => o.chap + o.way), ['6A', '6B']); if (way === 'A') { assert.equal(F.index, break_ ? 'burned' : 'whole'); assert.equal(F.signature, ['blamed', 'shared', 'quiet'][say]); } else assert.equal(F.promise, say ? 'no' : 'yes');
  for (const id of ['whoami', 'line5']) assert.notEqual(F[id], undefined, id); for (const who of way === 'A' ? ['amaranth', 'kurogane'] : ['kaelen', 'ethereal']) { assert.ok(S.has(who), who); assert.ok(some(L, who), who); }
});
test('en la deriva nadie lleva la nave, y al acabar vuelve a llevarse', () => {
  const g = walk(skipTo(5, 'A', 'hero', ''), { until: q => q.tale.at === 'drift', secs: 500 }).g; for (let i = 0; i < 60; i++) step(g, {}); assert.ok(g.adrift); const y = g.player.vy; for (let i = 0; i < 60; i++) step(g, { y: 1, x: 1 }); assert.ok(Math.abs(g.player.vy - y) < 6); assert.ok(Math.abs(g.player.vx) < 60, 'y se va parando'); for (let i = 0; i < 60 * (DRIFT.past + 20) && g.adrift; i++) { if (g.state === 'talk') break; g.foes.length = 0; step(g, {}); } assert.ok(!g.adrift);
});
for (const [way, me, break_, give, say] of [['A', 'hero', true, true, 0], ['A', 'heroine', false, false, 1], ['B', 'hero', false, true, 2], ['B', 'heroine', false, false, 0]]) test(`capítulo 6 ${way} con ${me}: lo que se entrega${give ? '' : ' y no se entrega'}, y la salida con Celestia`, () => {
  const g0 = skipTo(6, way, me, ''), had = best(g0), was = lead(g0.tale), L = walk(g0, { break_, give, say, until: to(6), secs: 900 }), S = L.g.tale, F = S.flags; assert.deepEqual(L.doors.map(o => o.chap + o.way), ['7A']); assert.ok(S.has('celestia')); assert.equal(F.row, ['truth', 'cover', 'on'][say]);
  if (way === 'A') { assert.equal(F.varga, give ? 'paid' : 'kept'); assert.equal(S.has('volkov'), give); assert.equal(F.beam, break_ ? 'off' : 'on'); assert.equal(F.lead, break_ ? 5 : -3); } else { assert.equal(F.capsule, give ? 'shut' : 'open'); assert.equal(S.has('nyx'), !give); assert.ok(!F.button); }
  const now = L.g; assert.equal(!!(now[had.kind][had.id] > 0), !give, 'la mejor mejora ' + (give ? 'ya no está' : 'sigue')); assert.ok(was > 5);
});
test('el botón verde: hay que mantenerlo, y soltarlo a medias no hace nada', () => {
  const g = walk(skipTo(6, 'B', 'hero', ''), { until: q => q.tale.at === 'button' && !q.talk, secs: 500 }).g, S = g.tale; const hold = (secs, on) => { for (let i = 0; i < secs * 60 && g.state === 'play'; i++) { g.player.inv = 9; g.foes = g.foes.filter(f => f.boss); step(g, { hold: on }); g.talks.length = 0; if (g.talk) { g.talk = null; } g.fold = false; } }; S.rang = 99; S.calls = 3; hold(HOLD * .6, true); assert.ok(S.held > .3); hold(1, false); assert.equal(S.held, 0); assert.equal(S.flags.capsule, undefined); hold(HOLD + .5, true); assert.equal(S.flags.capsule, 'open'); assert.ok(S.has('nyx'));
});

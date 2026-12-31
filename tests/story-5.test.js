// The story from the fifth chapter to its end: every way through it, what each decision writes down, and what it costs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { step } from '../src/rules/game.js';
import { skipTo, lead } from '../src/rules/tale.js';
import { best } from '../src/rules/tale-way.js';
import { HOLD } from '../src/rules/tale-six.js';
import { DRIFT } from '../src/rules/tale-five.js';
import { AHEAD, THORNS } from '../src/rules/tale-seven.js';
import { uncover } from '../src/rules/secrets.js';
import { STAGE } from '../src/data/index.js';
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
for (const [way, me, break_, say] of [['A', 'hero', false, 0], ['A', 'heroine', true, 1], ['B', 'heroine', true, 0], ['B', 'hero', false, 2]]) test(`capítulo 7 desde ${way} con ${me}: ${break_ ? 'tras Corvane y el corazón parado' : 'las cápsulas y la bestia viva'}, hasta la última puerta`, () => {
  const g0 = skipTo(7, way, me, ''), was = lead(g0.tale), L = walk(g0, { break_, say, until: to(7), secs: 700 }), S = L.g.tale, F = S.flags, at = id => L.steps.includes('7:' + id); assert.deepEqual(L.doors.map(o => [o.to, o.chap]), [[STAGE.maw, 8]]); assert.equal(S.ways[7], 'A'); assert.ok(S.has('captain'));
  assert.equal(F.fight, ['struck', 'yield', 'quiet'][say]); assert.equal(F.pods, break_ ? 'chase' : 'picked'); assert.equal(F.heart, break_ ? 'killed' : 'left'); assert.equal(F.thirtytwo !== undefined, break_, 'los treinta y dos solo se cuentan en su nave'); assert.equal(at('tea'), break_); assert.ok(at('pass') && at('letters')); if (way === 'B') assert.equal(F.signature, ['blamed', 'shared', 'quiet'][say]);
  assert.equal(lead(S), Math.max(3, was + (break_ ? AHEAD : 0) - (F.line7 && F.gap7 ? 2 : 0))); assert.ok(!L.g.portals.some(o => o.theme && !o.chap), 'el corazón no abre otra salida'); assert.ok(L.lines.filter(l => l.chapter === 7 && !l.chat).length > 150);
});
test('capítulo 7: el pasillo de los dientes es un desvío; vuelve a donde estaba y deja al Devorador más lejos', () => {
  const pass = q => q.tale.at === 'yet' && !q.talk, g = walk(skipTo(7, 'A', 'hero', ''), { until: pass, secs: 500 }).g, S = g.tale, s = g.world.secrets.find(s => s.holds === 'throat' && s.region === g.here), was = lead(S), lit = g.beacons[g.here]; assert.ok(s, 'la garganta esconde el pasillo'); g.portals.length = 0;
  s.rooms.forEach((q, i) => uncover(g, s, i)); assert.deepEqual(g.portals.map(o => [o.to, o.chap, o.zone]), [[STAGE.throat, 7, 'L']]); const G = walk(g, { until: q => q.tale.flags.throat, secs: 200 }).g; assert.equal(G.route[G.here], STAGE.eater); assert.equal(S.at, 'yet'); assert.equal(G.beacons[G.here], lit); assert.equal(lead(S), was + AHEAD); assert.ok(G.places.yet);
  const t = G.world.secrets.find(s => s.holds === 'throat' && s.region === G.here); if (t) { t.rooms.forEach((q, i) => uncover(G, t, i)); assert.equal(G.portals.length, 0, 'solo una vez'); }
});
test('en la historia, una sala secreta no saca de ella: guarda un premio', () => {
  let some = 0; for (const [n, way] of [[3, 'A'], [3, 'B'], [4, 'A'], [5, 'A'], [5, 'B'], [6, 'A'], [6, 'B']]) { const g = skipTo(n, way, 'hero', ''); g.portals.length = 0; for (const s of g.world.secrets) if (s.region === g.here && s.holds === 'portal') { some++; const had = g.items.length; s.rooms.forEach((q, i) => uncover(g, s, i)); assert.equal(g.portals.length, 0, n + way); assert.ok(g.items.length > had); } } assert.ok(some, 'alguna guardaba un portal');
});
test('los espinos: cerrados si no se prometió, a medias si se calló, y se abren solos a quien lo prometió', () => {
  for (const [promise, up] of [['yes', 1], ['no', 1], ['quiet', THORNS.half]]) { const g0 = skipTo(7, 'B', 'hero', '', {}, { promise }), g = walk(g0, { until: q => q.tale.at === 'thorns' && q.places.briar, secs: 500 }).g, o = g.places.briar; assert.equal(o.how, promise); assert.equal(o.up, up); assert.ok(o.roots.length === 8 && o.roots.every(r => r.k <= .95)); }
});

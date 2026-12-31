// The story from the third chapter on: that every way of going through it gets to its end, that what is decided is written down, and what each step asks for.
import test from 'node:test';
import assert from 'node:assert/strict';
import { step } from '../src/rules/game.js';
import { skipTo } from '../src/rules/tale.js';
import { fallBack, pack, unpack } from '../src/rules/tale-save.js';
import { morrow } from '../src/rules/tale-four.js';
import { FUEL } from '../src/rules/tale-hydros.js';
import { best } from '../src/rules/tale-way.js';
import { PIECE } from '../src/rules/tale-way.js';
import { TILE, MAP_W } from '../src/rules/world.js';
import { paths, CHAPTERS } from '../src/story/paths.js';
import { PAGES } from '../src/story/pages.js';
import { SCRIPTS } from '../src/story/scripts.js';
import { BENCH_TALKS, TALKS, ownTalk } from '../src/story/bench-chapters.js';
import { PLACES } from '../src/story/flight-places.js';
import { AMONG, CREW } from '../src/story/flight-crew.js';
import { choose } from '../src/rules/chatter.js';
import { newTale } from '../src/rules/tale.js';
import { WHO } from '../src/story/script.js';
import { CAST, VOICES, GESTURES } from '../src/story/cast.js';
import { walk } from './tale-walk.js';
const to = n => g => g.tale.chapter > n, inOrder = (list, all) => list.reduce((i, s) => { const at = all.indexOf(s, i); assert.ok(at >= 0, `${s} en ${all.join(' ')}`); return at; }, 0);
for (const [way, me, break_, flag] of [['A', 'hero', true, 'hive'], ['B', 'heroine', false, 'crystal']]) test(`capítulo 3 ${way}: de la llegada a las puertas, y lo que se decide queda`, () => {
  const g0 = skipTo(3, way, me, ''), L = walk(g0, { break_, say: break_ ? 0 : 1, until: to(3), secs: 700 }), S = L.g.tale; assert.equal(S.chapter, 4); assert.equal(S.flags[flag], break_ ? 'broken' : 'left'); inOrder(['3:arrive', '3:waking', '3:system', '3:name', '3:truth', '3:hall', '3:boss', '3:after', '3:doors'], L.steps); assert.ok(L.lines.length > 150);
  for (const who of way === 'A' ? ['bloomstrider', 'valerius'] : ['joric', 'celestiari']) assert.ok(L.lines.some(l => l.who === who), who); assert.ok(!L.lines.some(l => /\b(ailuran|cat)\b/i.test(l.text) && l.who === 'contact'), 'nadie dice lo que es Contacto');
});
test('lo que se ve en cada sitio del capítulo 3 está de pie en el suelo', () => { for (const way of ['A', 'B']) { const g = skipTo(3, way, 'hero', ''); for (const id of ['waking', 'system']) { const o = g.places[id]; assert.equal(o.base - o.y, PIECE.half, id); for (let k = -2; k < 3; k++) assert.ok(g.world.tiles[(o.base / TILE) * MAP_W + Math.floor(o.x / TILE) + k], 'suelo'); assert.equal(g.world.decor[g.here].filter(d => d.tale && d.x === o.x).length, 1); } } });
for (const [me, stay] of [['hero', false], ['heroine', true]]) test(`capítulo 4 con ${me}: el mismo día dos veces, y la decisión de la luz grande`, () => {
  const L = walk(skipTo(4, 'A', me, ''), { break_: stay, until: to(4), secs: 1500 }), S = L.g.tale; assert.equal(S.chapter, 4.5); assert.equal(S.flags.day, 2); assert.equal(L.steps.filter(s => s === '4:noon').length, 2); assert.equal(S.flags.petition, stay ? 'went' : 'stayed'); assert.equal(S.flags.cousin, stay ? 'plugged' : 'left'); assert.ok(S.has('lisa-park'));
  const n = L.lines.findIndex(l => l.step === 'night'); assert.ok(n > 0 && L.lines.slice(n).some(l => l.step === 'six'), 'después de medianoche son otra vez las seis');
});
for (const leave of [false, true]) test(`Hydros Prime: las duchas, la perla y la baliza ${leave ? 'que se queda' : 'que se recoge'}`, () => {
  const g = skipTo(4.5, 'A', 'hero', ''); assert.equal(g.tale.fuel, FUEL.most[0]); const had = best(g), L = walk(g, { break_: leave, until: to(4.5) }), S = L.g.tale; assert.equal(S.chapter, 5); assert.equal(S.flags.beacon, leave ? 'left' : 'picked'); assert.deepEqual(L.doors.map(o => o.chap + o.way), ['5A', '5B']); if (had && !leave) assert.ok(!(L.g[had.kind][had.id] > 0), 'la mejora mejor se ha quemado'); if (had && leave) assert.ok(L.g[had.kind][had.id] > 0);
});
test('cada corriente gasta una ducha, y sin ninguna es un golpe', () => { const g = skipTo(4.5, 'A', 'hero', ''); g.talks.length = 0; const hit = () => { g.talk = null; g.talks.length = 0; g.state = 'play'; g.events.push({ type: 'current' }); step(g, {}); }; for (let i = 0; i < 3; i++) hit(); assert.ok(g.tale.fuel <= FUEL.most[0] - 1); assert.ok(g.tale.flags.swirl); });
test('caer en el capítulo 4 devuelve al mismo día, y la caída del primero se recuerda en el segundo', () => { const g = walk(skipTo(4, 'A', 'hero', ''), { until: q => q.tale.at === 'cups' && !q.talk && !!q.saved, secs: 400 }).g, b = fallBack(g); assert.equal(b.tale.chapter, 4); assert.equal(b.tale.deaths, 1); assert.ok(b.tale.past.falls.length >= 1); });
test('el árbol de decisiones y el diario llegan hasta Hydros', () => { const g = walk(skipTo(4.5, 'A', 'hero', ''), { until: to(4.5) }).g, all = paths(g.tale); for (const id of ['line4', 'petition', 'cousin', 'beacon', 'fifth']) if (id !== 'fifth') assert.ok(all.some(q => q.id === id), id); for (const q of all) { assert.ok(CHAPTERS[q.chapter], q.id); assert.ok(q.ways.filter(w => w.on).length <= 1, q.id); } const S = g.tale, q = { me: 'Kai', mate: 'Juno', who: S.me, crew: '', S }; for (const n of [3, 4, 4.5]) assert.ok(PAGES[n](q).rows.length > 2, String(n)); });
test('el guion de los capítulos 3 en adelante: retratos, gestos, largos, y siempre se puede callar', () => {
  for (const [n, T] of [...Object.entries(SCRIPTS), ['taller', BENCH_TALKS]]) { assert.ok(T.texts.length > 30, n); for (const [scene, who, mood, text] of T.texts) { const at = `${n} ${scene}: ${text}`; const w = WHO[who] || who; if (!['note', 'answer', 'me', 'other', 'friend'].includes(w)) { assert.ok(CAST[w] || VOICES[w], at); if (CAST[w]) assert.ok(GESTURES.includes(mood), `${mood} ${at}`); } assert.ok(!/ailuran/i.test(text), at); assert.ok(!/will remember/i.test(text), at); if (who === 'note') assert.ok(!/\b(Kai|Juno)\b/.test(text), at); } }
});
test('el taller tiene charlas propias de cada capítulo, una vez cada una', () => {
  for (const q of TALKS) assert.ok(BENCH_TALKS[q.id], q.id); const S = newTale('hero', ''); S.chapter = 4; S.flags.years = 'told'; let q = ownTalk(S, 'across'); assert.equal(q.key, 'own-years'); S.visits = { [q.key]: 1 }; assert.equal(ownTalk(S, 'across'), null); assert.equal(ownTalk(S, 'lost').key, 'own-sameday'); S.board('kryllian'); assert.equal(ownTalk(S, 'lost').key, 'own-told');
});
test('en vuelo: lo que se dice de cada sitio y entre ellos', () => {
  const all = [...Object.values(PLACES).flatMap(t => Object.values(t)), ...Object.values(CREW).flatMap(t => Object.values(t))]; for (const list of all) { assert.equal(list.length, 3); assert.equal(new Set(list.map(l => l[1])).size, 3); for (const [mood, text] of list) { assert.ok(GESTURES.includes(mood), mood + ' ' + text); assert.ok(text.length <= 118, text); } }
  for (const l of AMONG.flat()) { assert.ok(CAST[l[0]], l[0]); assert.ok(GESTURES.includes(l[1])); } const S = newTale('hero', ''); S.chapter = 3; assert.ok(!Array.from({ length: 6 }, () => choose(S, 'synthetic', 'voices', .9)).some(l => /Hask/.test(l[1])), 'Hask no va a bordo');
});
test('quien vuelve al principio de una zona tiene al Devorador igual de lejos que la primera vez', () => {
  for (const [n, way] of [[2, 'A'], [2, 'B'], [3, 'A'], [4, 'A']]) { const g = skipTo(n, way, 'hero', ''), left = g.doom - g.time; assert.ok(left > 500, `${n}${way} ${left}`); const q = unpack(pack(g)); assert.ok(q.time > 0); assert.ok(Math.abs(q.doom - q.time - left) < 1, `${n}${way}: ${q.doom - q.time} y no ${left}`); if (n === 4) { g.time += 700; const d = morrow(g, {}); assert.ok(d.doom - d.time > 500, 'y el segundo día, también'); } }
});

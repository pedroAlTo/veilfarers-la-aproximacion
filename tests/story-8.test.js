// The end of the story: the crew list, the last fight, the two doors, the three endings and everything that comes after them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { step } from '../src/rules/game.js';
import { skipTo } from '../src/rules/tale.js';
import { HELPERS, HELP, count, pairOf } from '../src/rules/tale-help.js';
import { LEVER } from '../src/rules/tale-ends.js';
import { ANSWERS } from '../src/story/chapter-eight.js';
import { pagesOf, JOURNAL } from '../src/story/after.js';
import { createLog, WOKEN } from '../src/rules/hangar.js';
import { SHIPS } from '../src/data/index.js';
import { score } from '../src/rules/score.js';
import { MENU, CREDITS_KAI, CREDITS_JUNO } from '../src/data/music.js';
import { flow, TILE } from '../src/rules/world.js';
import { walk } from './tale-walk.js';
const start = (me = 'hero', flags = {}, ties = {}, way = 'A') => { const g = skipTo(8, way, me, '', {}, flags); Object.assign(g.tale.ties, ties); return g; }, twin = { hero: 'heroine', heroine: 'hero' };
for (const [me, door, tie, done] of [['hero', 0, 2, 'home'], ['heroine', 1, 2, 'order'], ['hero', 0, -2, 'box'], ['heroine', 1, -2, 'box']]) test(`capítulo 8 con ${me}: por la puerta ${door ? 'que no suena' : 'que suena'}, ${tie < 0 ? 'mal' : 'bien'} avenidos, se llega a «${done}»`, () => {
  const L = walk(start(me, {}, { [twin[me]]: tie }), { door, secs: 900 }), S = L.g.tale; assert.equal(L.g.state, 'told'); assert.equal(S.done, done); assert.equal(S.flags.door, door ? 'silent' : 'sound'); assert.ok(L.lines.length > 200); assert.equal(S.flags.stays, door ? me : twin[me]);
  assert.ok(!L.lines.some(l => l.step === 'boss' && l.who), 'nadie habla durante la pelea'); assert.ok(pagesOf(S).length >= 6, 'páginas de los años'); for (const p of pagesOf(S)) assert.ok(p.text, 'página vacía');
});
test('las dos puertas del final no llevan cartel, y solo una de ellas se oye', () => { const L = walk(start(), { until: g => g.portals.length === 2, secs: 700 }); assert.deepEqual(L.g.portals.map(o => o.door).sort(), ['silent', 'sound']); assert.ok(L.g.portals.every(o => o.bare)); });
test('la lista de la tripulación: contestan todos menos quien tiene motivos', () => {
  const all = S => Object.values(S.crew).every(Boolean); const g = start(), S = g.tale; for (const w of ANSWERS) if (!S.has(w)) S.aboard.push(w); for (const w of ANSWERS) S.ties[w] = 0; S.flags.row = 'truth'; S.flags.years = 'told'; count(S); assert.equal(Object.keys(S.crew).length, ANSWERS.length); assert.ok(all(S));
  S.ties['lisa-park'] = HELP.sour; count(S); assert.equal(S.crew['lisa-park'], false); S.ties['lisa-park'] = 0; S.flags.row = 'cover'; count(S); assert.equal(S.crew[pairOf(S)[1]], false); assert.equal(Object.values(S.crew).filter(q => !q).length, 1); S.flags.row = 'truth'; S.flags.years = 'hidden'; count(S); assert.equal(Object.values(S.crew).filter(q => !q).length, 1);
  assert.deepEqual([...HELPERS].sort(), [...ANSWERS].sort(), 'cada uno sabe hacer algo');
});
test('en la última pelea cada uno ayuda por turno, y al acabar no queda nada', () => {
  const G = walk(start(), { until: g => g.tale.at === 'boss' && g.bossOf[g.here] === 1, secs: 700 }).g, S = G.tale; const seen = new Set(), n = Object.values(S.crew).filter(Boolean).length; assert.ok(n > 8);
  for (let i = 0; i < 60 * HELP.every * (n + 1); i++) { G.player.inv = 9; G.pending = []; G.state = 'play'; for (const f of G.foes) f.hp = f.max || f.hp; step(G, {}); for (const e of G.events) if (e.type === 'help') seen.add(e.who); } assert.equal(seen.size, n); 
  const L = walk(G, { until: g => g.tale.at === 'waiting', secs: 200 }).g; for (const id of ['wing', 'broadside', 'bloom', 'web']) assert.equal(L.places[id], undefined); assert.ok(!L.spare && !L.draws && !L.veins && !L.lure);
});
test('en los finales no hay enemigos, trampas ni puertas cerradas, y la nave no dispara', () => {
  for (const [door, tie, at] of [[0, 2, 'dock'], [1, 2, 'print'], [0, -2, 'field']]) { const g = walk(start('hero', {}, { heroine: tie }), { door, until: q => q.tale.at === at, secs: 900 }).g; for (let i = 0; i < 60 * 14; i++) { g.talks.length = 0; g.talk = null; if (g.state === 'talk') g.state = 'play'; g.tale.at = at; g.tale.said = true; step(g, { nova: true }); assert.equal(g.shots.length, 0, at); assert.equal(g.foes.length, 0, at); } assert.ok(!g.world.traps.some(t => t.region === g.here) && !g.world.marks.some(t => t.region === g.here)); assert.ok(g.world.doors.every(d => d.region !== g.here || d.lair || d.open), at); for (const o of Object.values(g.places)) if (o?.look && o.x) { const f = flow(g.world, Math.floor(g.player.x / TILE), Math.floor(g.player.y / TILE), 240, 160), far = f.dist[(Math.floor(o.y / TILE) - f.y0) * f.W + Math.floor(o.x / TILE) - f.x0]; assert.ok(far > 0 || Math.hypot(o.x - g.player.x, o.y - g.player.y) < 40, `${at}: se llega a ${o.look}`); } }
});
test('la palanca: hay que quedarse al lado, y al irse baja', () => {
  const g = walk(start('hero', {}, { heroine: 2 }), { door: 1, until: q => q.tale.at === 'pull' && !q.talk, secs: 900 }).g, o = g.places.lever, p = g.player, stay = (secs, off) => { for (let i = 0; i < secs * 60 && g.tale.at === 'pull'; i++) { p.x = o.x + off; p.y = o.y; step(g, {}); } }; stay(LEVER.time * .6, 0); assert.ok(o.charge > .5); stay(1, 200); assert.ok(o.charge < .5); stay(LEVER.time + .3, 0); assert.ok(o.done); assert.notEqual(g.tale.at, 'pull');
});
test('cada final abre su nave, y quien se despertó queda apuntado de una vuelta a otra', () => {
  const log = createLog(() => ({}), () => {}); for (const [end, ship] of [['home', 'goshawk'], ['order', 'swift'], ['box', 'aeon']]) { assert.ok(!log.open(ship), ship); assert.deepEqual(log.finish(end), [ship]); assert.ok(log.open(ship) && SHIPS[ship]); assert.deepEqual(log.finish(end), [], 'solo la primera vez'); }
  assert.ok(!log.everybody); log.woke(WOKEN.slice(0, 10)); assert.ok(!log.everybody); log.woke(WOKEN.slice(10)); assert.ok(log.everybody);
});
test('el cuaderno de quien se fue a casa tiene páginas para los dos hermanos', () => { for (const who of ['hero', 'heroine']) { assert.ok(JOURNAL[who].length >= 5); for (const p of JOURNAL[who]) assert.ok(p.text); } });
test('las canciones: la instrumental en la portada, y en los créditos una con el hermano y otra con la hermana', () => { const now = (q, me) => score(me ? { tale: { me } } : null, q).id; assert.equal(now('menu'), MENU); assert.equal(MENU, 'louder-than-the-dark-instrumental'); assert.equal(now('credits', 'hero'), CREDITS_KAI); assert.equal(CREDITS_KAI, 'louder-than-the-dark'); assert.equal(now('credits', 'heroine'), CREDITS_JUNO); assert.equal(CREDITS_JUNO, 'harmony-in-dissonance'); assert.equal(now('hush'), null); assert.notEqual(now('bench'), MENU); });

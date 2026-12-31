// What the pause of the story mode tells: all that has been said, and what has been decided.
import test from 'node:test';
import assert from 'node:assert/strict';
import { story, skipTo, wake, press, say, stepTale, ring, words } from '../src/rules/tale.js';
import { goOn, snap } from '../src/rules/tale-save.js';
import { paths, CHAPTERS } from '../src/story/paths.js';
import { roll } from '../src/controls/pad.js';
import { STAGE } from '../src/data/index.js';
import { tell } from './tale-bot.js';
const taken = S => Object.fromEntries(paths(S).map(q => [q.id, q.ways.find(w => w.on)?.say])), lines = S => S.log.flatMap(q => q.l.filter(l => l[0]));
test('todo lo que se dice queda escrito, en orden, con su hora y su capítulo', () => {
  const g = story('hero', 'Rolf'), r = tell(g, { help: 'shuttle', lamp: 'break', say: 0, door: 0 }), S = g.tale, said = r.log.lines.filter(l => !l.chat).map(l => l.text); assert.equal(g.state, 'told');
  assert.deepEqual(lines(S).filter(l => l[2] !== '…' || !(l[3] & 2)).map(l => words(S, l[2])), said); assert.ok(said.length > 100); assert.ok(S.log.every(q => q.l.length && Number.isInteger(q.m))); assert.equal(S.log[0].m, 14 * 60 + 2); assert.deepEqual([...new Set(S.log.map(q => q.c))], [1, 2]);
  // Los comentarios de vuelo no lo llenan, y las respuestas propias van marcadas.
  const chat = r.log.lines.filter(l => l.chat && !said.includes(l.text)); assert.ok(chat.length && !lines(S).some(l => words(S, l[2]) === chat[0].text)); const mine = lines(S).filter(l => l[3] & 2); assert.ok(mine.length >= 2 && mine.every(l => l[0] === 'hero')); assert.ok(lines(S).some(l => l[0] === 'kryx' && l[3] & 1) && lines(S).some(l => l[0] === 'kryx' && !(l[3] & 1)));
  // Para volver a verla entera: dónde fue, los silencios, los cortes y los golpes, en su sitio.
  assert.ok(S.log.every(q => q.p in STAGE)); assert.deepEqual([...new Set(S.log.map(q => q.p))], ['threshold', 'hour', 'belt']); assert.ok(S.log.some(q => q.d)); const hush = S.log.flatMap(q => q.l.filter(l => !l[0]).map(l => l[1])); assert.ok(hush.includes('gap') && hush.includes('cut') && hush.every(k => ['gap', 'cut', 'thud'].includes(k))); assert.ok(S.log.every(q => q.l[0][0]), 'ninguna empieza callada');
  assert.deepEqual(taken(S), { box: 'Rolf Marrow', hask: 'Picked up', dock: 'Shuttle Nine', route: 'The belt', lamp: 'Broke it', deal: 'The truth', echo: 'Picked up', next: { hive: 'Seed carrier', hollow: 'Rescue cutter' }[S.next] }); // the pilot may brush against the other portal on its way
});
test('el árbol solo enseña lo que ya se ha decidido, y no nombra lo que nadie ha dicho', () => {
  const S = wake(story('heroine', '').tale); assert.deepEqual(paths(S), []); S.flags.box = 'captain'; assert.deepEqual(paths(S).map(q => q.ways.map(w => w.say)), [['Juno Marrow', 'Kai Marrow', 'Said nothing']]);
  S.missed = true; S.flags.dock = 'shuttle'; assert.deepEqual(taken(S), { box: 'Said nothing', hask: 'Let it ring', dock: 'Shuttle Nine' }); assert.deepEqual(paths(S)[2].ways.map(w => w.say), ['Shuttle Nine', 'The repeater', null]); S.flags.dock = 'neither'; assert.equal(taken(S).dock, 'Neither');
  for (const q of paths(S)) { assert.equal(q.ways.filter(w => w.on).length, 1); assert.ok(CHAPTERS[q.chapter - 1]); }
  S.flags.echo = false; assert.equal(taken(S).echo, 'Let it ring');
});
test('callarse y no coger una llamada también cuentan', () => {
  const g = skipTo('belt', 'hero', 'Kai'), S = g.tale; g.talks.length = 0; S.log.length = 0; say(g, { stop: true, lines: [{ ask: () => [{ say: 'Yes.', mood: 'neutral' }, { lines: [['heroine', 'neutral', 'Well?']] }] }] }); g.breath = 0; stepTale(g, 1 / 60); assert.ok(g.talk?.ask); press(g, 1);
  assert.deepEqual(S.log[0].l, [['hero', 'neutral', '…', 2], ['heroine', 'neutral', 'Well?', 0]]); press(g); ring(g, 'kryx', () => {}); for (let i = 0; i < 60 * 21 && g.ring; i++) stepTale(g, 1 / 60); assert.deepEqual(S.log.at(-1).l[0], ['kryx', '', '', 1]);
});
test('se guarda con la partida, y un guardado de antes sigue sirviendo', () => {
  const g = story('hero', 'Kai'); tell(g, { until: q => q.tale.at === 'calls' && !q.talk && q.leaf?.tale.at === 'calls' }); const n = g.tale.log.length; assert.ok(n >= 2); g.saved.spot = snap(g); const h = goOn(JSON.parse(JSON.stringify(g.saved))); assert.deepEqual(h.tale.log, JSON.parse(JSON.stringify(g.tale.log)));
  const old = JSON.parse(JSON.stringify(g.saved)); delete old.spot; delete old.check; delete old.tale.log; const k = goOn(old); say(k, { lines: [['hero', 'neutral', 'Hey.']] }); k.talks = k.talks.slice(-1); k.talk = null; k.state = 'play'; k.breath = 0; stepTale(k, 1 / 60); assert.equal(k.tale.log.length, 1);
});
test('lo que no cabe se mueve con las direcciones, y al llegar al borde se sale', () => {
  const box = { scrollTop: 0, scrollLeft: 0, clientHeight: 500, clientWidth: 900, scrollHeight: 900, scrollWidth: 900, scrollTo(o) { Object.assign(this, { scrollTop: o.top ?? this.scrollTop, scrollLeft: o.left ?? this.scrollLeft }); } };
  assert.equal(roll(box, 'up'), false); assert.equal(roll(box, 'right'), false); assert.equal(roll(box, 'down'), true); assert.equal(box.scrollTop, 200); assert.equal(roll(box, 'down'), true); assert.equal(box.scrollTop, 400); assert.equal(roll(box, 'down'), false); assert.equal(roll(box, 'up'), true);
});

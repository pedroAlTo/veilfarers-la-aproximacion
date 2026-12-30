// The blips of the text, as in the old role-playing games: one voice for each speaker. And the scenes that are played again.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { story } from '../src/rules/tale.js';
import { createLetters } from '../src/screens/letters.js';
import { CAST, VOICES } from '../src/story/cast.js';
import { tell } from './tale-bot.js';
registerHooks({ load: (url, ctx, next) => url.endsWith('.json') ? { format: 'module', source: 'export default ' + readFileSync(new URL(url), 'utf8'), shortCircuit: true } : next(url, ctx) });
const { keyOf, LIST } = await import('../src/sound/samples.js'), { reelOf } = await import('../src/screens/replay.js');
const type = (who, text, pace = 62, fps = 60) => { const out = [], say = createLetters({ play: e => out.push({ ...e, at }) }); let at = 0, n = 0; while (n < text.length) { const was = n; n += pace / fps; at += 1 / fps; say(who, text, was, n, 1 / fps); } return out; };
test('cada personaje tiene su propio pitido, distinto de los demás, y las balizas comparten el suyo', () => {
  const voices = Object.keys(CAST).map(who => LIST['letter:' + who]); assert.ok(voices.every(Boolean)); assert.equal(new Set(voices.map(v => JSON.stringify(v.map(l => [l[0], l[2]])))).size, Object.keys(CAST).length);
  for (const v of [...voices, LIST['letter:machine']]) for (const l of v) { assert.ok(existsSync(new URL(`../art/sonidos/${l[0]}.ogg`, import.meta.url)), l[0]); assert.ok(l[1] <= .2, 'bajito'); } for (const who of Object.keys(VOICES)) assert.equal(keyOf(type(who, 'OPEN')[0]), 'letter:machine'); assert.equal(keyOf(type('hero', 'Open')[0]), 'letter:hero');
});
test('suena con las letras, no con los espacios ni los puntos, y nunca más de unas dieciocho veces por segundo', () => {
  const text = 'It was open when we came.', heard = type('hero', text); assert.ok(heard.length >= 5 && heard.length < text.length * .5); for (let i = 1; i < heard.length; i++) assert.ok(heard[i].at - heard[i - 1].at >= .054); assert.deepEqual(type('hero', '... — ...'), []); assert.equal(type('hero', '…').length, 0, 'callarse no suena');
  const fast = type('hero', text, 93); assert.ok(fast.length < heard.length, 'en vuelo se escribe más deprisa, pero no pita más seguido'); const slow = type('hero', text, 62, 20); assert.ok(slow.length >= 4);
});
test('todas las letras de golpe no suenan', () => { const out = [], say = createLetters({ play: e => out.push(e) }); say('hero', 'It was open.', 0, 1e4, 1 / 60); say('hero', 'It was open when we came, and it was not the wind.', 3, 1e4, 1 / 60); assert.deepEqual(out, []); });
test('se vuelve a ver una conversación, o el capítulo entero en su orden', () => {
  const g = story('heroine', 'Juno'); tell(g, { help: 'shuttle', lamp: 'leave', say: 0, door: 0 }); const { log } = g.tale; assert.deepEqual(reelOf(log, '3'), [log[3]]); const one = reelOf(log, 'c1'), two = reelOf(log, 'c2'); assert.ok(one.length > 5 && two.length > 5); assert.deepEqual([...one, ...two], log); assert.deepEqual(reelOf(log, '999'), []); assert.deepEqual(reelOf(undefined, 'c1'), []);
});

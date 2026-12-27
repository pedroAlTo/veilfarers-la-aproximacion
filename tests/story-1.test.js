// The story mode: both chapters can be finished by all their ways, and what is decided counts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { story, skipTo, again, HOUR } from '../src/rules/tale.js';
import { tell } from './tale-bot.js';
const met = (S, who) => S.aboard.includes(who);
test('de principio a fin, ayudando a la lanzadera, por el cinturón y apagando el faro', () => {
  const g = story('hero', 'Rolf'), r = tell(g, { help: 'shuttle', lamp: 'break', say: 0, door: 0 }), S = g.tale, L = r.log; assert.equal(g.state, 'told'); assert.equal(S.route, 'belt'); assert.equal(S.flags.dock, 'shuttle'); assert.equal(S.flags.lamp, 'broken'); assert.equal(S.flags.hask, true); assert.equal(S.min, HOUR);
  assert.ok(met(S, 'synthetic') && met(S, 'kryx') && met(S, 'kryllian')); assert.ok(L.lines.some(l => l.text.includes('Rolf')), 'el nombre elegido se dice'); assert.ok(L.lines.every(l => !/\{\w+\}/.test(l.text)), 'ninguna llave sin cambiar'); assert.equal(L.spoken, 0, 'nadie habla durante un jefe');
  assert.ok(L.asks.length >= 2 && L.asks.every(a => a.length > 1 && a.includes('…')), 'siempre se puede callar'); for (const e of ['blackout', 'hum', 'saved', 'link', 'cut', 'ring', 'pickup', 'lampout', 'open']) assert.ok(L.events.includes(e), e);
  // En la nave, en color; desde otra, como un holograma.
  for (const l of L.lines) if (['hero', 'heroine'].includes(l.who)) assert.ok(!l.holo); assert.ok(L.lines.some(l => l.who === 'kryx' && l.holo) && L.lines.some(l => l.who === 'kryx' && !l.holo)); assert.ok(L.lines.filter(l => ['contact', 'captain', 'corsair'].includes(l.who)).every(l => l.holo));
  // El mismo comentario no vuelve enseguida.
  const said = new Map(); for (const l of L.lines.filter(q => q.chat && q.at !== 'lamp')) { assert.ok(!(l.time - said.get(l.text) < 90), l.text); said.set(l.text, l.time); }
});
test('sin ayudar a nadie: hay otra forma de entrar, por el cementerio, y el que viene detrás tarda más', () => {
  const g = story('heroine', ''), r = tell(g, { help: 'neither', say: 9, door: 1 }), S = g.tale; assert.equal(g.state, 'told'); assert.equal(S.flags.dock, 'neither'); assert.equal(S.key, true); assert.equal(S.route, 'graveyard'); assert.equal(S.flags.lamp, 'left'); assert.equal(S.names.heroine, 'Juno'); assert.ok(met(S, 'pilot') && met(S, 'rift-spinner')); assert.equal(r.log.spoken, 0);
  const wait = dock => { const q = skipTo('belt', 'hero', 'Kai', {}, { box: 'hero', dock }); return q.doom - q.time; }; assert.ok(wait('neither') > wait('shuttle'));
});

// The story mode: the missed call, dying, saving, and what the script says.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { newGame, step } from '../src/rules/game.js';
import { story, skipTo, wake, newTale, press, stepTalk, HOUR, TIES } from '../src/rules/tale.js';
import { again, pack, unpack, SEED } from '../src/rules/tale-save.js';
import { uncover } from '../src/rules/secrets.js';
import { choose, voices, CHAT } from '../src/rules/chatter.js';
import { ONE, DUOS } from '../src/story/chapter-one.js';
import { TWO } from '../src/story/chapter-two.js';
import { FLIGHT } from '../src/story/flight.js';
import { CAST, VOICES, GESTURES } from '../src/story/cast.js';
import { tell } from './tale-bot.js';
const pass = g => { for (let i = 0; i < 4000 && g.state === 'talk'; i++) { stepTalk(g, 1 / 30); press(g, 0); } }, run = (g, n) => { for (let i = 0; i < n; i++) { g.player.inv = 9; if (g.state === 'shop') { g.state = 'play'; g.pending = []; } step(g, {}); } };
test('el repetidor, la llamada perdida y el cementerio', () => {
  const g = story('hero', 'Kai'), r = tell(g, { help: 'repeater', lamp: 'pass', say: 1, door: 1, call: false }), S = g.tale; assert.equal(g.state, 'told'); assert.equal(S.flags.dock, 'repeater'); assert.ok(!S.flags.hask); assert.equal(S.route, 'graveyard'); assert.equal(S.flags.lamp, 'left'); assert.equal(S.flags.echo, false, 'tampoco contesta al eco'); assert.equal(S.missed, false, 'se le devuelve la llamada'); assert.ok(r.log.lines.some(l => /Returning your call/.test(l.text)));
});
test('al caer empieza otra vez la zona, a las 14:27 y con lo que llevaba; lo de después de guardar no cuenta', () => {
  const g = skipTo('belt', 'heroine', 'Ada'); run(g, 40); assert.equal(g.state, 'talk'); pass(g); run(g, 5); assert.ok(g.saved, 'se guarda al empezar la zona'); const q = JSON.parse(JSON.stringify(g.saved)); g.tale.board('kryx'); g.tale.rel('kryx', 3); g.level = 40; g.weapons.arc = 9;
  const b = again(JSON.parse(JSON.stringify(q))), S = b.tale; assert.equal(S.deaths, 1); assert.equal(S.min, HOUR); assert.equal(S.names.heroine, 'Ada'); assert.ok(!S.has('kryx')); assert.equal(b.level, 16); assert.deepEqual(b.weapons, q.gear.weapons); assert.equal(b.here, 2); assert.equal(b.seed ?? SEED, g.seed ?? SEED); run(b, 60); const l = b.talk?.line || b.talks[0]; assert.ok(l, 'alguien lo comenta'); assert.notEqual(b.state, 'over');
  assert.deepEqual(pack(unpack(JSON.parse(JSON.stringify(q)))).gear, q.gear, 'guardar y cargar no cambia nada');
});
test('la primera mejora del capítulo uno llega después de hablar, y no se pierde al caer', () => {
  const g = story('hero', 'Kai'); run(g, 40); assert.equal(g.state, 'talk'); pass(g); assert.deepEqual(g.saved.gear.pending, ['level']); const b = again(JSON.parse(JSON.stringify(g.saved))); assert.deepEqual(b.pending, ['level']);
});
test('las relaciones van de -5 a +5, y quien se lleva mal deja de hablar', () => {
  const S = newTale('hero', ''); S.rel('hero', 3); assert.ok(!('hero' in S.ties)); S.rel('heroine', 9); assert.equal(S.ties.heroine, TIES); S.rel('heroine', -20); assert.equal(S.ties.heroine, -TIES); assert.ok(!voices(S).includes('heroine')); S.board('kryx'); S.board('kryx'); assert.equal(S.aboard.filter(w => w === 'kryx').length, 1); assert.ok(voices(S).includes('kryx')); assert.deepEqual(wake(JSON.parse(JSON.stringify(S))).ties, S.ties);
});
test('cada comentario tiene tres versiones, y la tercera sale una vez por capítulo y nunca la primera', () => {
  for (const [who, t] of Object.entries(FLIGHT)) for (const [key, list] of Object.entries(t)) { assert.equal(list.length, 3, who + ' ' + key); assert.equal(new Set(list.map(l => l[1])).size, 3); }
  const S = newTale('hero', ''), third = FLIGHT.heroine.hit[2], got = Array.from({ length: 12 }, () => choose(S, 'heroine', 'hit', .1)); assert.notEqual(got[0], third); assert.equal(got.filter(l => l === third).length, 1); assert.notEqual(got[2], got[3]);
  const far = newTale('hero', ''); far.board('kryx'); far.rel('kryx', CHAT.trust - 1); assert.ok(!Array.from({ length: 12 }, () => choose(far, 'kryx', 'hit', .1)).includes(FLIGHT.kryx.hit[2]), 'con un extraño no se le escapa');
});
test('el guion: todos tienen retrato, caben en el visor, siempre se puede callar y nadie explica nada', () => {
  const lines = [], asks = [], S = me => Object.assign(newTale(me, ''), { flags: { hask: true, dock: 'shuttle', lamp: 'broken' } }), walk = list => { for (const l of list) if (Array.isArray(l)) lines.push(l); else { if (l.lines) walk(l.lines); if (l.ask) for (const me of ['hero', 'heroine']) for (const route of ['belt', 'graveyard']) { const a = l.ask(Object.assign(S(me), { route })); asks.push(a); for (const o of a) { if (o.say) lines.push([me, o.mood, o.say]); if (o.lines) walk(o.lines); } } } };
  for (const T of [ONE, TWO]) for (const s of Object.values(T)) walk(s.lines); for (const d of Object.values(DUOS)) d.forEach(walk); for (const t of Object.values(FLIGHT)) for (const l of Object.values(t).flat()) lines.push(['hero', ...l]); assert.ok(lines.length > 400, String(lines.length));
  for (const [who, mood, text] of lines) { assert.ok(CAST[who] || VOICES[who], who); if (CAST[who]) assert.ok(GESTURES.includes(mood), `${who} ${mood}: ${text}`); assert.ok(text.length <= 118, `${text.length}: ${text}`); assert.ok(!/(\{[KJ]\}|Kai|Juno) will remember|\bpress (the|a|e|any)\b|weak (spot|point)|�/i.test(text), text); }
  for (const a of asks) { assert.ok(a.length >= 2 && a.some(o => !o.say), 'una de ellas es callar'); assert.equal(new Set(a.map(o => String(o.act))).size, a.length, 'todas cambian algo distinto'); }
  const art = f => existsSync(new URL(`../src/art/comms/${f}.webp`, import.meta.url)); for (const who of Object.keys(CAST)) { if (!CAST[who].holo) assert.ok(art(who), who); if (!['hero', 'heroine'].includes(who)) assert.ok(art(who + '-holo'), who); } assert.ok(art('static') && art('console') && art('faces'));
});
test('fuera de la historia no cambia nada', () => { const g = newGame({ seed: 7 }); assert.ok(!g.tale && !g.places && !g.hold); for (let i = 0; i < 120; i++) { g.pending = []; g.state = 'play'; step(g, {}); } assert.ok(!g.talk && !g.hush); });
test('todo lo que hay por el suelo en la historia y en sus salas secretas tiene dibujo', () => {
  const read = f => readFileSync(new URL(`../src/draw/${f}.js`, import.meta.url), 'utf8'), art = read('art'), view = read('view'), pieces = read('mission-show').match(/const OWN = \[(.*?)\]/)[1], loop = view.slice(view.indexOf('for (const o of g.items)')), before = loop.slice(0, loop.indexOf('sprite(S[o.kind]'));
  for (const g of [story('hero', 'Kai'), skipTo('belt', 'hero', 'Kai'), skipTo('graveyard', 'hero', 'Kai')]) { for (const s of g.world.secrets) if (s.region === g.here) s.rooms.forEach((q, i) => uncover(g, s, i)); const kinds = new Set(g.items.map(o => o.kind)); if (!g.here) assert.ok(kinds.has('clearance'));
    for (const k of kinds) assert.ok(new RegExp(`S\\.${k} = `).test(art) || pieces.includes(`'${k}'`) || before.includes(`o.kind === '${k}'`), k); }
});

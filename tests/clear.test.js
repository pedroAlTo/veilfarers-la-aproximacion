// What the author asked for after playing the story (0.75.0): the weapons never fall silent between two talks, a talk that has begun is not heard again, and it is always said where to go and how long it takes.
import test from 'node:test'; import assert from 'node:assert/strict';
import { step, boss, target } from '../src/rules/game.js';
import { skipTo, story, press, stepTalk, tag } from '../src/rules/tale.js';
import { fallBack } from '../src/rules/tale-save.js';
import { route, lost } from '../src/rules/guide.js';
import { WAKING } from '../src/rules/tale-two.js';
import { DAY } from '../src/rules/tale-four.js';
import { TILE, MAP_W, EMPTY } from '../src/rules/world.js';
import { walk } from './tale-walk.js';
const DT = 1 / 60, quiet = g => { g.talks.length = 0; g.talk = null; g.ring = null; g.state = 'play'; g.tale.said = false; g.pending = []; };
// A run that only goes on: it answers, and nothing touches it. `see` looks at each moment of the flight.
function fly(g, secs, see = () => {}, say = 0) { for (let i = 0; i < secs * 60; i++) { if (g.state === 'talk') { stepTalk(g, DT); if (i % 4 === 0 && g.talk) press(g, g.talk.ask ? Math.min(say, g.talk.ask.length - 1) : 0); continue; } if (g.state !== 'play') { g.state = 'play'; g.pending = []; g.offers = null; } g.player.inv = 1; g.player.hull = 1e4; step(g, { x: 0, y: 0 }); if (see(g) === true) return true; } return false; }

test('entre dos conversaciones la nave sigue disparando: solo se callan las armas donde no hay a quién disparar', () => {
  const g = skipTo(3, 'A', 'hero', ''); quiet(g); g.tale.at = 'name'; g.tale.wait = 1e6; let shots = 0, calm = 0; fly(g, 6, h => { calm += h.still; for (const e of h.events) shots += e.type === 'shot' || e.type === 'fire'; shots += h.shots.length; }); assert.ok(calm > 60, 'nadie más entra'); assert.ok(!g.sheathed); assert.ok(shots > 0, 'y se dispara');
  const end = skipTo(8, 'A', 'hero', '', {}, {}, 'H'); quiet(end); fly(end, 1); assert.ok(end.sheathed, 'en un final no hay armas'); assert.equal(end.shots.length, 0);
});
test('una conversación que ya ha empezado no se vuelve a oír después de morir, y lo contestado vale', () => {
  let g = skipTo(2, 'A', 'hero', ''); const said = new Set(); const hear = h => { if (h.talk?.line && !h.talk.chat) said.add(h.talk.line.text); };
  for (let i = 0; i < 4000 && g.tale.at === 'debt'; i++) { if (g.state === 'talk') { stepTalk(g, DT); hear(g); if (i % 3 === 0) press(g, 0); } else step(g, {}); } assert.equal(g.tale.at, 'fly'); g.tale.wait = 0; fly(g, 4, hear); const L = g.places.lamp; quiet(g); g.tale.at = 'day'; g.tale.wait = 0; g.player.x = L.x - 200; g.player.y = L.y; for (let i = 0; i < 900 && !(g.talk && !g.talk.chat); i++) { if (g.talk) g.talk = null; step(g, {}); g.player.inv = 1; } assert.ok(g.talk && g.tale.at === 'said', 'junto a la luz se habla'); const first = g.talk.line?.text; assert.ok(first);
  const keys = Object.keys(g.tale.begun); assert.ok(keys.length >= 1); g.state = 'over'; g.saved.check = null; const b = fallBack(g); for (const k of keys) assert.ok(k in b.tale.over, k);
  quiet(b); b.tale.at = 'day'; b.tale.wait = 0; b.player.x = b.places.lamp.x - 200; b.player.y = b.places.lamp.y; const again = new Set(); fly(b, 2, h => { if (h.talk?.line && !h.talk.chat) again.add(h.talk.line.text); }); assert.ok(!again.has(first), 'no se repite'); assert.notEqual(b.tale.at, 'day'); assert.ok(b.tale.log.some(q => q.l.length > 2), 'y se puede leer en la pausa');
});
test('lo que se decidió antes de morir sigue decidido, y la pregunta que quedó sin contestar se vuelve a hacer', () => {
  const scene = { stop: true, lines: [['hero', 'neutral', 'One.'], { ask: () => [{ say: 'Yes', act: S => { S.flags.x = 'yes'; } }, { say: null, act: S => { S.flags.x = 'quiet'; } }] }, ['heroine', 'neutral', 'Two.'], { ask: () => [{ say: 'Red', act: S => { S.flags.y = 'red'; } }, { say: null, act: S => { S.flags.y = 'quiet'; } }] }, ['hero', 'neutral', 'Three.']] };
  const g = skipTo(3, 'A', 'hero', ''); quiet(g); let done = 0; const key = tag(scene); g.tale.over = { [key]: [0] }; g.talks.push({ scene, then: () => done++ }); g.breath = 0; for (let i = 0; i < 5 && g.state !== 'talk'; i++) step(g, {}); assert.equal(g.tale.flags.x, 'yes'); assert.ok(g.talk?.ask, 'se pregunta lo que faltaba'); assert.equal(g.talk.ask[0].say, 'Red'); press(g, 0); assert.equal(g.tale.flags.y, 'red'); assert.deepEqual(g.tale.begun[key], [0, 0]);
  const b = skipTo(3, 'A', 'hero', ''); quiet(b); b.tale.over = { [key]: [0, 1] }; b.talks.push({ scene, then: () => done++ }); b.breath = 0; for (let i = 0; i < 5; i++) step(b, {}); assert.equal(b.state, 'play'); assert.equal(done, 1); assert.equal(b.tale.flags.y, 'quiet');
});
test('en cada momento de la historia está escrito qué hay que hacer, salvo mientras cae un jefe o se cuenta algo', () => {
  for (const [n, way, until] of [[2, 'A'], [3, 'A'], [3, 'B'], [4, 'A'], [5, 'B'], [6, 'B'], [7, 'A'], [8, 'A']]) {
    const g = skipTo(n, way, 'hero', ''), bare = {}; walk(g, { secs: 500, until: h => { if (h.tale.chapter !== n) return true; if (h.state === 'play' && !h.goal && !boss(h) && h.time > 1) bare[h.tale.at] = (bare[h.tale.at] || 0) + DT; return false; } });
    for (const [at, secs] of Object.entries(bare)) assert.ok(secs < 2, `${n}${way} ${at}: ${secs.toFixed(1)} s sin objetivo`);
  }
});
test('lo que lleva un tiempo se cuenta: despertar, la medianoche, las llamadas', () => {
  const g = skipTo(2, 'A', 'hero', ''); quiet(g); g.tale.at = 'waking'; const q = g.places.sleepers; g.player.x = q.x; g.player.y = q.y; step(g, {}); assert.ok(Math.abs(g.count.left - WAKING.time) < .2); assert.ok(g.count.runs); g.player.x = q.x - 400; step(g, {}); assert.ok(!g.count.runs, 'lejos se para');
  const d = skipTo(4, 'A', 'hero', ''); quiet(d); d.tale.at = 'eleven'; d.tale.min = 9 * 60 + 20; step(d, {}); const was = d.count.left; assert.ok(Math.abs(was - (23 * 60 + 50 - 9 * 60 - 20) / DAY.pace) < .5); for (let i = 0; i < 60; i++) step(d, {}); assert.ok(Math.abs(was - d.count.left - 1) < .1, 'un segundo cada segundo'); assert.ok(d.goal && d.aim, 'y se sabe adónde ir');
  const s = d.places.night; d.player.x = s.x; d.player.y = s.y; quiet(d); step(d, {}); const near = d.count.left; for (let i = 0; i < 60; i++) step(d, {}); assert.ok(near - d.count.left > 3, 'junto a la Prosperity, más deprisa');
  const c = story('hero', ''); quiet(c); c.tale.at = 'fly'; c.hold = true; step(c, {}); assert.ok(c.goal && c.count.left > 60); c.stay = 80; for (let i = 0; i < 5; i++) step(c, {}); assert.ok(c.ring); assert.ok(c.count.left > 19 && c.count.left <= 20);
});
test('la flecha de la historia sale desde el principio y sigue un camino por el que se puede pasar', () => {
  const g = skipTo(4, 'A', 'hero', ''); quiet(g); step(g, {}); assert.ok(lost(g)); const o = target(g), r = route(g, o), p = g.player; assert.ok(Math.hypot(r.x - p.x, r.y - p.y) < 20 * 16 * 1.5, 'un trozo del camino'); assert.equal(g.world.tiles[Math.floor(r.y / TILE) * MAP_W + Math.floor(r.x / TILE)], EMPTY); assert.ok(r.far >= Math.hypot(o.x - p.x, o.y - p.y) - 1);
  let x = p.x, y = p.y, n = 0; while (Math.hypot(o.x - x, o.y - y) > 330 && n++ < 200) { p.x = x; p.y = y; const q = route(g, o); assert.ok(Math.hypot(q.x - x, q.y - y) > 8, 'siempre se avanza'); x = q.x; y = q.y; } assert.ok(n < 60, 'y llega: ' + n);
});

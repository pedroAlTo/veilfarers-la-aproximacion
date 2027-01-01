// The opening: black, the studio presents, the name of the game, and then the game. And the credits: the author in everything, and each theme with whoever wrote it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createOpening, OPENING, starts } from '../src/intro/opening.js';
import { MENU, CLOCK } from '../src/data/music.js';
import { AUTHOR, MUSIC } from '../src/story/credits.js';
// A player of music that obeys the browser: it does not sound until something is pressed, unless it is `free`.
function make({ free = false, muted = false, broken = false } = {}) {
  const seen = [], q = { on: false, at: 0, pressed: free, refused: false, asked: null }, audio = { muted, volume: () => 3, start() { q.pressed = true; this.music.start(); }, music: { get now() { return q.on ? [{ id: q.asked, at: q.at }] : []; }, get refused() { return q.refused; }, start() { q.on = true; q.refused = !q.pressed || broken; }, frame(dt, { id }) { q.asked = id; if (q.on && !q.refused) q.at += dt; } } };
  const o = createOpening({ audio, see: s => seen.push(s) }); return { o, q, seen, run(s) { for (let i = 0; i < Math.round(s * 20); i++) o.frame(.05); } };
}
test('cada logo entra, se queda y se va en cuatro segundos o más, uno detrás de otro y después de un negro', () => {
  const at = starts(), all = l => l.reduce((a, b) => a + b); assert.ok(at.studio >= .5, 'primero, negro'); for (const k of ['studio', 'game']) { assert.ok(all(OPENING[k]) >= 4, k); assert.ok(OPENING[k][0] + OPENING[k][2] >= 4, 'solo los fundidos ya los suman'); }
  assert.ok(at.game >= at.studio + all(OPENING.studio)); assert.ok(at.end >= at.game + all(OPENING.game));
});
test('donde el navegador no deja sonar, lo pide; al pulsar empiezan la canción y los logos, y al final sale el juego', () => {
  const { o, q, seen, run } = make(); run(1); assert.deepEqual(seen, ['ask']); run(30); assert.equal(o.state, 'ask', 'espera lo que haga falta'); assert.equal(q.at, 0);
  o.press(); run(.2); assert.equal(o.state, 'reel'); assert.equal(q.asked, MENU); o.ready(); run(starts().end - .5); assert.equal(o.state, 'reel'); assert.ok(o.busy); run(1); assert.equal(o.state, 'open'); assert.ok(!o.busy, 'ya se puede jugar'); run(OPENING.open + .1); assert.deepEqual(seen, ['ask', 'quiet', 'reel', 'load', 'open', 'done']);
});
test('en el programa de Windows empieza solo, sin pedir nada', () => { const { seen, run } = make({ free: true }); run(.3); assert.deepEqual(seen, ['reel']); });
test('no se abre hasta que el juego está cargado, y una pulsación se salta los logos', () => {
  const { o, run } = make({ free: true }); run(2); o.press(); assert.equal(o.state, 'load'); run(20); assert.equal(o.state, 'load'); assert.ok(o.busy); o.ready(); run(.1); assert.equal(o.state, 'open');
});
test('sin música, o si el archivo no suena, los logos salen igual', () => {
  const a = make({ muted: true }); a.run(.2); assert.deepEqual(a.seen, ['reel']); assert.ok(!a.q.on); const b = make({ broken: true }); b.run(.5); b.o.press(); b.run(.3); assert.equal(b.o.state, 'reel');
});
test('el juego terminado lo arranca antes de leer los dibujos, y los logos existen', () => {
  const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), code = read('src/intro/index.js'); for (const [, f] of code.matchAll(/art\('(.+?)'\)/g)) assert.ok(existsSync(new URL('../src/art/interface/' + f, import.meta.url)), f);
  const page = read('index.html'); assert.ok(page.indexOf('id="intro"') < page.indexOf('<canvas'), 'negro desde el principio'); assert.match(read('scripts/build.mjs'), /scripts\.slice\(0, first\), \.\.\.art/);
});
test('en los créditos, cada tema del juego con su autor', () => {
  const slug = n => n.toLowerCase().replace(/ /g, '-').replace('the-harmony', 'harmony'), told = MUSIC.flatMap(([who, l]) => { assert.ok(who && l.length); return l.map(slug); }), files = readdirSync(new URL('../src/sound/music', import.meta.url)).map(f => f.replace('.mp3', ''));
  assert.deepEqual([...told, CLOCK].sort(), files.sort(), 'el reloj es una grabación, no un tema'); assert.ok(MUSIC[0][0] === AUTHOR && MUSIC[0][1].length === 2);
});

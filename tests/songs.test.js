// The music section: what has been heard can be listened to again. And the words of the two songs, on time.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
registerHooks({ load: (url, ctx, next) => url.endsWith('.json') ? { format: 'module', source: 'export default ' + readFileSync(new URL(url), 'utf8'), shortCircuit: true } : next(url, ctx) });
globalThis.localStorage = { getItem: () => null, setItem: () => {} };
const { newGame, spawn } = await import('../src/rules/game.js'), { createLog } = await import('../src/rules/hangar.js'), { placesOf, placeNow, nameOfPlace, faceOfPlace } = await import('../src/rules/songs.js'), { score } = await import('../src/rules/score.js'), { TRACKS } = await import('../src/story/credits.js'), { createSongs, HEARD } = await import('../src/screens/songs.js'), { sing } = await import('../src/screens/verse.js'), { LYRICS, lineAt } = await import('../src/story/lyrics.js'), { SHIPS, CREDITS_KAI, CREDITS_JUNO, MENU, STAGE } = await import('../src/data/index.js'), { AFTER_PACE } = await import('../src/screens/after.js');
const LOOPS = JSON.parse(readFileSync('src/data/loops.json', 'utf8')), make = old => { let kept = old ? JSON.stringify(old) : null; const log = createLog(() => kept, v => { kept = v; }), ui = { log, audio: { muted: false, volume: () => 3, music: { now: [] } }, view: { S: { poster: {}, portrait: id => id } }, picture: f => f, preview: f => f }; return { log, ui, songs: createSongs(ui), disk: () => JSON.parse(kept || '{}') }; };

test('cada tema sabe dónde suena, con su nombre y su imagen', () => {
  for (const q of TRACKS) { const all = placesOf(q.id); assert.ok(all.length, q.id); for (const at of all) { assert.ok(nameOfPlace(at), at); const [from, file] = faceOfPlace(at); if (from === 'ship') assert.ok(SHIPS[file], at); else assert.ok(existsSync(from === 'previews' ? `src/art/previews/${file}.webp` : `src/art/interface/${file}`), `${at} ${file}`); } }
  const g = newGame({ seed: 5 }); assert.ok(placesOf(score(g).id).includes(placeNow(g, ''))); spawn(g, 'bastion', g.player.x + 300, g.player.y, { region: 0 }); assert.equal(placeNow(g, ''), 'duel:bastion'); assert.ok(placesOf(score(g).id).includes('duel:bastion')); const l = newGame({ seed: 5, route: [0, STAGE.slipstream], stage: 1 }); if (l.lane) assert.ok(placesOf(score(l).id).includes(placeNow(l, ''))); assert.equal(placeNow(g, 'menu'), 'menu'); assert.equal(placeNow(g, 'hush'), '');
});
test('un tema se abre al oírlo unos segundos, se escribe, y recuerda dónde fue', () => {
  const { songs, log, disk } = make(); assert.ok(!songs.hear(1, 'brawler', 'duel:bastion')); assert.ok(!songs.hear(HEARD - .5, 'red-alert', 'place:hive'), 'otro tema empieza a contar de nuevo'); assert.ok(songs.hear(1, 'red-alert', 'place:throat')); assert.ok(!songs.hear(9, 'red-alert', 'place:hive')); assert.ok(!log.totals.song_brawler); assert.equal(placesOf('red-alert')[disk()['song_red-alert'] - 1], 'place:throat'); assert.ok(!songs.hear(9, null, '')); assert.ok(!songs.hear(9, 'clock', ''), 'el reloj no es un tema');
});
test('en la sección suena lo elegido si ya se conoce; si no, la música de los menús', () => {
  const { songs, log } = make(); assert.equal(songs.sound, 'menu'); songs.shown = 'brawler'; songs.turn(); assert.equal(songs.playing, null); assert.ok(songs.html().includes('disabled')); assert.ok(!songs.html().includes('Brawler'), 'sin su nombre'); log.heard('brawler', 1); songs.turn(); assert.equal(score(null, songs.sound).id, 'brawler'); assert.ok(songs.html().includes('Brawler')); songs.turn(); assert.equal(songs.sound, 'menu'); songs.turn(); songs.stop(); assert.equal(songs.playing, null);
});
test('pulsar un tema lo reproduce en el acto; con el mando o el teclado, pulsar el que suena lo para; escuchar va antes que el volumen', () => {
  const { songs, log, ui } = make(); let said = []; ui.audio.play = e => said.push(e.type); ui.toast = t => said.push(t); songs.press('brawler', true); assert.equal(songs.shown, 'brawler'); assert.equal(songs.playing, null, 'uno por descubrir no suena'); assert.deepEqual(said, ['nope']);
  log.heard('brawler', 1); log.heard('red-alert', 1); songs.press('brawler', false); assert.equal(songs.playing, 'brawler'); songs.press('brawler', false); assert.equal(songs.playing, 'brawler', 'otro clic no lo para'); songs.press('red-alert', true); assert.equal(songs.playing, 'red-alert'); songs.press('red-alert', true); assert.equal(songs.playing, null);
  const h = songs.html(); assert.ok(h.indexOf('data-go="listen"') < h.indexOf('data-go="music"')); said = []; ui.audio.muted = true; songs.press('brawler', false); assert.equal(said.length, 1, 'si la música está apagada, se dice');
});
test('quien ya había jugado tiene abiertos los temas de las regiones vencidas', () => { const { log } = make({ runs: 4, boss0: 1, healed: 1 }); assert.ok(log.totals['song_robot-invasion'] && log.totals.song_brawler); assert.ok(!log.totals['song_louder-than-the-dark']); });
test('la letra va en orden, dentro de la canción, y los créditos duran lo que la suya', () => {
  for (const [id, me] of [[CREDITS_KAI, 'hero'], [CREDITS_JUNO, 'heroine']]) { const all = LYRICS[id]; assert.ok(all.length > 30); all.forEach(([a, b, text], i) => { assert.ok(a < b && b - a < 8 && text && !/[[\]]/.test(text), text); if (i) assert.ok(all[i - 1][1] <= a + 1e-6, text); }); assert.ok(all.at(-1)[1] < AFTER_PACE.credits[me] && AFTER_PACE.credits[me] < LOOPS[id], id); } assert.ok(!LYRICS[MENU], 'la instrumental no tiene');
  assert.equal(lineAt(CREDITS_KAI, 5), null); assert.equal(lineAt(CREDITS_KAI, 13).now, 'Out past the last porch light,'); assert.equal(lineAt(CREDITS_KAI, 17.5).was, ''); assert.equal(lineAt(CREDITS_KAI, 66).was, 'We go louder than the dark,'); assert.equal(lineAt('brawler', 20), null);
});
test('el verso sigue a la grabación, y se borra si deja de sonar', () => {
  const part = () => ({ textContent: '' }), box = { dataset: {}, firstChild: part(), lastChild: part(), on: false, classList: { toggle: (_, v) => { box.on = v; } } }; sing(box, { now: [{ id: CREDITS_JUNO, to: 1, at: 234 }] }); assert.equal(box.lastChild.textContent, 'There was no box for home.'); assert.ok(box.on); sing(box, { now: [{ id: CREDITS_JUNO, to: 0, at: 235 }] }); assert.equal(box.lastChild.textContent, ''); assert.ok(!box.on);
});

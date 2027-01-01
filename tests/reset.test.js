// Reset progress: of the story there is nothing left either, neither where it was nor who you were.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
// The bundler reads the .json files by itself; Node has to be told.
registerHooks({ load: (url, ctx, next) => url.endsWith('.json') ? { format: 'module', source: 'export default ' + readFileSync(new URL(url), 'utf8'), shortCircuit: true } : next(url, ctx) });
const disk = {}; globalThis.localStorage = { getItem: k => disk[k] ?? null, setItem: (k, v) => { disk[k] = String(v); } };
await import('../src/rules/game.js'); const { createLog } = await import('../src/rules/hangar.js'), { createStory } = await import('../src/screens/story.js'), { story } = await import('../src/rules/tale.js');

test('borrar el progreso borra también la historia: la partida guardada, a quién llevas, los nombres, las fichas y los finales', () => {
  let kept = null; const log = createLog(() => kept, v => { kept = v; }), ui = { log, view: { chart: () => '' } }; let tales = createStory(ui);
  disk['vf-aprox-name-heroine'] = 'Ada'; tales.choose('heroine'); assert.equal(tales.names.heroine, 'Ada'); const g = story('heroine', 'Ada'); tales.arrived(g); g.tale.chapter = 2; tales.reach(g); assert.ok(tales.from(2)); log.heard('brawler', 1); log.bench.earn(12); log.finish('home'); log.woke(['kryx']); assert.equal(tales.kept.tale.me, 'heroine');
  log.wipe(); tales.wipe();
  for (const q of [tales, tales = createStory(ui)]) { assert.equal(q.kept, null); assert.equal(q.resume(), null); assert.ok(!q.from(2)); assert.equal(q.me, 'hero'); assert.deepEqual(q.names, { hero: 'Kai', heroine: 'Juno' }); }
  assert.equal(log.bench.tokens, 0); assert.ok(Object.values(log.totals).every(n => !n)); assert.equal(tales.begin().tale.names.hero, 'Kai');
});

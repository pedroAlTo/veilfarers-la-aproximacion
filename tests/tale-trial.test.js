// The story tried out by the author, from the Developer screen: from any of its regions, with other decisions behind it, and without touching the real one. And the chapters, that open as they are reached.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
registerHooks({ load: (url, ctx, next) => url.endsWith('.json') ? { format: 'module', source: 'export default ' + readFileSync(new URL(url), 'utf8'), shortCircuit: true } : next(url, ctx) });
const disk = {}; globalThis.localStorage = { getItem: k => disk[k] ?? null, setItem: (k, v) => { disk[k] = String(v); } };
const { step } = await import('../src/rules/game.js'), { createLog } = await import('../src/rules/hangar.js'), { TEST, THREATS, spots, decided, decide, startTest, threatThen } = await import('../src/rules/tale-trial.js'), { createStory, LEAVES } = await import('../src/screens/story.js'), { skipTo, story } = await import('../src/rules/tale.js'), { pack, unpack, fallBack } = await import('../src/rules/tale-save.js'), { clock } = await import('../src/rules/game.js'), { threatOf } = await import('../src/rules/trial.js'), { paths, chapters } = await import('../src/story/paths.js');
const at = (n, zone = '', more = {}) => ({ ...TEST(), n, zone, ...more }), run = (g, n = 90) => { for (let i = 0; i < n; i++) step(g, {}); return g; };

test('la prueba empieza en cualquier región de la historia, con la mitad de la amenaza de siempre', () => {
  const all = spots(); assert.equal(new Set(all.map(q => q.n + q.way + q.zone)).size, all.length); for (const n of chapters()) assert.ok(all.some(q => q.n === n), 'capítulo ' + n); assert.deepEqual(all.filter(q => q.n === 8).map(q => q.zone), ['', 'H', 'O', 'X'], 'los tres finales');
  for (const q of all) { const plan = { ...TEST(), ...q }, g = startTest(plan, '', {}); assert.ok(['play', 'talk'].includes(run(g).state), JSON.stringify(q)); assert.equal(g.tale.chapter, q.n); if (q.n > 1) { const half = threatThen(plan, ''), whole = threatThen({ ...plan, threat: 1 }, ''); assert.ok(Math.abs(half * 2 - whole) <= 2, `${half} de ${whole}`); assert.ok(g.threat >= half && g.threat <= half + 1, `${g.threat} ${half}`); } }
  assert.equal(TEST().threat, .5); assert.ok(THREATS.includes(1));
});
test('en la historia de verdad la amenaza sube entera', () => { const g = skipTo(8, 'A', 'hero', ''), t = startTest(at(8), '', {}); assert.equal(g.tale.test, undefined); assert.ok(Math.abs(clock(g) - clock(t) * 2) < 1e-6); });
test('en una fase lateral de la historia, quien vuelve no encuentra enemigos del primer minuto', () => { const g = skipTo(4.5, 'A', 'hero', ''); assert.ok(g.lane); assert.equal(g.threat, threatOf(g)); assert.ok(g.threat > 5); assert.equal(unpack(pack(g)).threat, g.threat); });
test('cada decisión anterior se puede cambiar, y las demás siguen como estaban', () => {
  const plan = at(8), list = decided(plan, ''); assert.ok(list.length > 25); for (const q of list) { const p = at(8); decide(p, q.id, ''); const now = decided(p, ''), mine = now.find(o => o.id === q.id) || {}; if (q.ways.length > 1 && !['fifth'].includes(q.id)) assert.notEqual(mine.took, q.took, q.id); run(startTest(p, '', {}), 30); }
  const p = at(5); decide(p, 'route', ''); assert.equal(decided(p, '').find(q => q.id === 'route').took, 'graveyard'); assert.ok(startTest(p, '', {}).tale.path.includes('graveyard')); assert.ok(!decided(at(1), '').length);
});
test('una llamada que se dejó sonar sigue en el árbol cuando ya se ha devuelto', () => { const S = { ...story('hero', '').tale, flags: { hask: false }, missed: false }; assert.deepEqual(paths(S).find(q => q.id === 'hask').ways.map(w => w.on), [false, true]); });
test('quien cae en una prueba vuelve a la misma, y con «no morir» no cae', () => { const g = run(startTest(at(3, '', { threat: 1.5 }), 'Ada', {})); g.saved ||= pack(g); const next = fallBack(g, {}); assert.equal(next.tale.test.threat, 1.5); assert.equal(next.tale.names.hero, 'Ada'); assert.ok(startTest(at(3, '', { safe: 1 }), '', {}).safe); });
test('nada de una prueba se escribe: ni la historia, ni los capítulos, ni lo que se gana', () => {
  let kept = null; const log = createLog(() => kept, v => { kept = v; }), tales = createStory({ log, view: { chart: () => '' } }); log.bank(7); const was = kept, before = JSON.stringify(log.totals); log.trial = log.apart = true;
  const g = tales.test(at(7, 'N')); tales.arrived(g); tales.reach(g); tales.keep(g); tales.rewind(g); log.bank(50); log.bench.earn(9); log.finish('home'); log.woke(['kryx']); log.heard('brawler'); assert.equal(log.totals.cores, 57, 'dura lo que dura la prueba');
  log.trial = log.apart = false; assert.equal(JSON.stringify(log.totals), before); assert.equal(kept, was); assert.equal(tales.kept, null); assert.ok(!disk['vf-aprox-chapters']); log.bank(1); assert.equal(JSON.parse(kept).cores, 8);
});
test('un capítulo no se ve hasta haber llegado a él, y luego se repite con lo que se decidió', () => {
  const ui = { log: createLog(() => null, () => {}), view: { chart: () => '' } }, tales = createStory(ui), seen = () => [...tales.html().matchAll(/data-go="(tale-[\d.]+)"/g)].map(m => m[1]); for (const k of Object.keys(disk)) delete disk[k]; assert.deepEqual(seen(), []);
  const g = skipTo(3, 'B', 'heroine', 'Ada', {}, { lamp: 'left', deal: 'lie' }); tales.arrived(g); assert.deepEqual(seen(), ['tale-3'], 'quien viene de antes tiene el suyo'); tales.reach(g); const h = skipTo(4, 'B', 'heroine', 'Ada', {}, { lamp: 'left', deal: 'lie', hive: 'broken' }); tales.arrived(h); tales.reach(h); assert.deepEqual(seen(), ['tale-3', 'tale-4']); assert.equal(LEAVES.length, chapters().length - 1);
  const back = tales.from(3).tale; assert.equal(back.chapter, 3); assert.equal(back.me, 'heroine'); assert.equal(back.names.heroine, 'Ada'); assert.equal(back.flags.lamp, 'left'); assert.equal(back.flags.deal, 'lie'); assert.equal(back.flags.hive, undefined, 'lo de después todavía no se ha decidido'); assert.ok(!tales.from(5)); assert.equal(tales.kept.tale.chapter, 4, 'verlo no toca la partida');
});

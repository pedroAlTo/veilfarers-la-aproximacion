// The music: every place and every boss has its theme, the last minute before the Devourer, and how one theme gives way to another.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { shelf } from '../scripts/shelf.mjs';
import { newGame, step, spawn } from '../src/rules/game.js';
import { score, dread } from '../src/rules/score.js';
import { STAGES, THEMES, FOES, DEVOURER, STAGE, MENU, CREDITS_KAI, CREDITS_JUNO, INTERLUDE, HUNT, CLOCK, PLACES, CURRENTS, DUELS, ICICLE } from '../src/data/index.js';
registerHooks({ load: (url, ctx, next) => url.endsWith('.json') ? { format: 'module', source: 'export default ' + readFileSync(new URL(url), 'utf8'), shortCircuit: true } : next(url, ctx) });
const { createMusic } = await import('../src/sound/music.js'), { FILES, LIST, keyOf, stillHolds } = await import('../src/sound/samples.js'), LOOPS = JSON.parse(readFileSync('src/data/loops.json', 'utf8'));
const quiet = o => { const g = newGame({ seed: 5, ...o }); g.pending = []; g.spawnWait = g.crateWait = g.eventWait = 1e9; return g; };

test('cada región, cada fase lateral y cada jefe tienen su tema, y todos los archivos existen', () => {
  for (const s of STAGES) if (!s.lane) assert.ok(PLACES[s.id], s.id); for (const t of THEMES) assert.ok(CURRENTS[t.boss], t.boss); for (const k in FOES) if (FOES[k].boss) assert.ok(DUELS[k], k);
  const used = new Set([MENU, CREDITS_KAI, CREDITS_JUNO, INTERLUDE, HUNT, CLOCK, ...Object.values(PLACES), ...Object.values(CURRENTS), ...Object.values(DUELS)]); for (const id of used) assert.ok(existsSync(`src/sound/music/${id}.mp3`) && LOOPS[id] > 30, id); assert.equal(readdirSync('src/sound/music').length, used.size, 'no sobra ninguno');
  const all = shelf(); assert.ok(FILES.every(f => all.has(f))); assert.ok(Object.values(DUELS).every(id => !Object.values(PLACES).includes(id)));
});
test('el último minuto: se apaga, 20 s de silencio, 20 s de reloj y 10 s de su tema', () => {
  const g = quiet(); assert.equal(g.doom, 900); const at = left => { g.time = g.doom - left; g.pending = []; g.state = 'play'; g.player.inv = 9; step(g, {}); return score(g).id; };
  assert.equal(at(61), PLACES.threshold); assert.equal(dread(g), null); assert.equal(at(59.5), null); assert.equal(score(g).fade, 10, 'se apaga en diez segundos'); assert.ok(dread(g) > 59);
  assert.equal(at(49), null); assert.equal(at(30.5), null); assert.equal(at(29.9), CLOCK); assert.equal(at(10.5), CLOCK); assert.equal(at(9.9), HUNT); assert.equal(at(-.1), HUNT); assert.equal(g.beast.kind, 'devourer'); assert.equal(dread(g), null);
  g.state = 'over'; assert.equal(score(g).id, null); assert.equal(score(g, 'menu').id, MENU); assert.equal(score(g, 'bench').id, INTERLUDE); assert.equal(score(g, 'credits').id, CREDITS_KAI); assert.deepEqual(score(g, { id: 'brawler', fade: .5 }), { id: 'brawler', fade: .5 }, 'lo que pide la sección de música'); assert.equal(score(g, 'hush').id, null);
});
test('un jefe despierto cambia el tema; dormido, no', () => {
  const g = quiet(), b = spawn(g, 'bastion', g.player.x + 300, g.player.y, { region: 0 }); b.sleeps = true; assert.equal(score(g).id, PLACES.threshold); b.sleeps = false; assert.equal(score(g).id, DUELS.bastion); b.gone = true; g.foes = []; assert.equal(score(g).id, PLACES.threshold);
  const l = quiet({ route: [0, STAGE.slipstream], stage: 1 }); if (l.lane) assert.equal(score(l).id, CURRENTS[l.lane.theme.boss]);
});
test('los temas se cruzan, vuelven a empezar sobre su último acorde y paran con la pausa', () => {
  const made = [], m = createMusic(src => { const el = { src, currentTime: 0, volume: 1, paused: true, ended: false, play() { this.paused = false; }, pause() { this.paused = true; } }; made.push(el); return el; }), run = (s, want) => { for (let i = 0; i < s * 20; i++) { for (const el of made) if (!el.paused) el.currentTime += .05; m.frame(.05, want); } };
  const a = { id: 'gridwalker', fade: 1, back: true }, b = { id: 'brawler', fade: 1 }; run(1, a); assert.equal(made.length, 0, 'nada antes de tocar algo'); m.start(); run(2, a); assert.equal(m.now.length, 1); assert.ok(made[0].volume > .3);
  run(.5, b); assert.equal(m.now.length, 2); run(1, b); assert.deepEqual(m.now.map(d => d.id), ['brawler']); assert.ok(made[0].paused); run(2, a); assert.ok(m.now[0].at > 3, 'sigue donde estaba');
  m.hold(true); const t = m.now[0].at; run(3, a); assert.equal(m.now[0].at, t); m.hold(false); run(LOOPS.gridwalker - t + 1, a); assert.equal(m.now.length, 2); assert.equal(m.now.filter(d => d.ring).length, 1); assert.ok(m.now.find(d => !d.ring).at < 2);
  run(2, { id: null, fade: 1 }); assert.equal(m.now.length, 0); assert.ok(made.every(el => el.paused)); m.level(0); run(2, a); assert.ok(made.every(el => el.volume === 0 || el.paused));
});
test('cada sonido de la lista está bien escrito, y los que eligió el autor están en su sitio', () => {
  for (const [k, layers] of Object.entries(LIST)) { assert.ok(layers.length, k); for (const [file, volume, pitch = 1, secs = 0, loose = 0, late = 0] of layers) assert.ok([file].flat().every(n => FILES.includes(n)) && volume > 0 && volume <= 1 && pitch >= .25 && pitch < 3 && secs >= 0 && loose < .6 && late >= 0, k); }
  assert.equal(LIST.levelup[0][0], 'jingle_hit10'); assert.equal(LIST.over[0][0], 'jingle_hit15'); assert.equal(LIST[keyOf({ type: 'item', kind: 'credit' })][0][0], 'jingle_steel00'); assert.equal(LIST.clank[0][0], 'clank'); assert.equal(LIST.rattle[0][0], 'arma_ametralladora'); assert.equal(LIST[keyOf({ type: 'spin' })][0][0], 'premio_ruleta'); assert.equal(LIST[keyOf({ type: 'spin', rare: true })][0][0], 'premio_especial');
});
test('lo que cuelga de un techo se rompe como lo que es: la piedra suena a piedra, y solo el hielo y el cristal a cristal', () => {
  for (const type of ['icecrack', 'loose', 'shatter']) for (const skin of new Set(Object.values(ICICLE.skins))) { const files = LIST[keyOf({ type, skin })].flatMap(l => l[0]), glass = files.some(f => f.startsWith('glass')); assert.equal(glass, skin === 'ice' || skin === 'crystal', `${type} ${skin}`); if (skin === 'rock') assert.equal(files[0], 'roca_rota', 'la del autor'); }
});
test('la Hive Queen: cada abeja que sale suena a huevo que se rompe, y sus pasadas con su propio soplo', () => {
  const first = e => LIST[keyOf(e)][0][0]; assert.equal(first({ type: 'burst', egg: true, look: 'orange' }), 'huevo_roto'); assert.equal(first({ type: 'swoop' }), 'pasada_veloz'); assert.notEqual(first({ type: 'burst', look: 'orange' }), 'huevo_roto');
});
test('la mesa de sonidos conoce todo lo que suena, y va al día con el juego', () => {
  const box = {}; new Function('window', readFileSync('docs/sonidos/sucesos.js', 'utf8'))(box); new Function('window', readFileSync('docs/sonidos/datos.js', 'utf8'))(box); const known = box.SUCESOS.flatMap(([, l]) => l.map(e => e[0])); assert.equal(new Set(known).size, known.length);
  for (const k in LIST) assert.ok(known.includes(k), k); assert.deepEqual(box.SONIDOS.list, LIST); assert.equal(box.SONIDOS.music.MENU, MENU); assert.equal(box.SONIDOS.music['duels/bastion'], DUELS.bastion);
});
test('lo elegido en la mesa vale hasta que el juego cambia ese sonido', () => {
  const mine = { rattle: [['mio_x', .1]], xp: [['glass_001', .1]] }; assert.deepEqual(stillHolds(mine, { rattle: LIST.rattle, xp: LIST.xp }), mine); assert.deepEqual(stillHolds(mine, { rattle: [['scroll_001', .1]], xp: LIST.xp }), { xp: mine.xp }); assert.deepEqual(stillHolds({ tick: mine.xp }, { tick: [] }), { tick: mine.xp }); assert.deepEqual(stillHolds(), {});
});
test('la mesa puede cambiar los temas, y sin cambios vuelven los de siempre', async () => {
  const M = await import('../src/data/music.js'), was = [M.MENU, M.DUELS.kryx]; M.retune({ MENU: 'brawler', 'duels/kryx': 'clock' }); assert.deepEqual([M.MENU, M.DUELS.kryx], ['brawler', 'clock']); M.retune(); assert.deepEqual([M.MENU, M.DUELS.kryx], was);
});
test('la torreta suena a ráfagas, al ritmo al que dispara, y se calla entre ellas', async () => {
  const { BURSTS, PULSE, burstOf } = await import('../src/sound/samples.js'), b = BURSTS.rattle; assert.ok(LIST.rattle[0][1] <= .15, 'bajito');
  for (const every of [.1, 5 / 60, 4 / 60]) for (const luck of [0, .5, .999]) {
    const r = burstOf(b, every, 'arma_ametralladora', 1.32, () => luck); assert.ok(r.shots.length >= b.rounds[0] && r.shots.length <= b.rounds[1]); r.shots.forEach((q, i) => { assert.ok(Math.abs(q.at - i * every) < 1e-9); assert.ok(q.from >= 0 && q.from + PULSE.arma_ametralladora <= 1.32 + 1e-9); });
    assert.ok(r.rest > r.secs, 'más silencio que ruido');
  }
  assert.equal(burstOf(b, .02, 'arma_ametralladora', 1.32).shots[1].at, b.least); const other = burstOf(b, .1, 'otro', 9, () => 0); assert.equal(other.shots.length, 1); assert.ok(Math.abs(other.shots[0].secs - .4) < 1e-9);
});
test('la torreta dice a qué ritmo dispara', async () => {
  const { newGame, step } = await import('../src/rules/game.js'), g = newGame({ seed: 3 }); g.pending = []; g.weapons = { turret: 1 }; const at = []; let every = 0; for (let i = 0; i < 90; i++) { step(g, {}); g.player.inv = 9; if (g.state === 'shop') g.state = 'play'; for (const e of g.events) if (e.type === 'rattle') { at.push(i); every = e.every; } }
  assert.ok(at.length > 5); assert.ok(Math.abs((at[3] - at[2]) / 60 - every) < 1e-6, `${at} ${every}`);
});
test('lo que no se puede repartir suelto solo está dentro del juego, y la mesa lo toma de ahí', () => {
  const closed = [...readFileSync('docs/licencias/sonidos-sueltos.txt', 'utf8').matchAll(/^([a-z][a-z_]+) {2,}\S/gm)].map(m => m[1]), loose = readdirSync('art/sonidos').map(f => f.replace('.ogg', '')); assert.ok(closed.length >= 21, 'la lista de la licencia');
  const box = {}; new Function('window', readFileSync('docs/sonidos/biblioteca.js', 'utf8'))(box); assert.deepEqual(Object.keys(box.LIBRARY).sort(), loose.sort()); for (const f of closed) assert.ok(!loose.includes(f), f); for (const f of FILES) assert.ok(loose.includes(f) || closed.includes(f), `${f}: falta apuntar su licencia`);
  assert.match(readFileSync('docs/sonidos/index.html', 'utf8'), /\.\.\/art\/sounds\.js/);
});

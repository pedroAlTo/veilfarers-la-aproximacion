// The workshop of the story: gate tokens, what Tikka sells and what she says.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newGame, step, stats, earn, openShop, makeOffers, spawn, fell } from '../src/rules/game.js';
import { createLog } from '../src/rules/hangar.js';
import { ADVANCED, refit } from '../src/rules/bench.js';
import { story, skipTo, stepDone, press, stepTalk } from '../src/rules/tale.js';
import { toll, fallBack, goOn, snap } from '../src/rules/tale-save.js';
import { BENCH, ARMS_COST, PERKS, WEAPONS, TOKENS, CORES, OPENS } from '../src/data/index.js';
import { DREAM, AWAKE, FITTED, SHORT, OF } from '../src/story/bench.js';
import { CAST, GESTURES } from '../src/story/cast.js';
import { FLIGHT } from '../src/story/flight.js';
import { TWO } from '../src/story/chapter-two.js';
const shelf = () => { let text = null; return [() => text, v => { text = v; }]; };
const how = (log, reach = log.totals.reach) => ({ perks: log.bench.perks(log.perks), reach, bench: { tokens: log.bench.tokens, opened: log.bench.opened, due: log.bench.due } });
// Until the ship is on its way and the run has been written.
const fly = g => { for (let i = 0; i < 400 && !g.saved; i++) { g.player.inv = 9; if (g.state === 'shop') { g.state = 'play'; g.pending = []; } for (let k = 0; k < 4000 && g.state === 'talk'; k++) { stepTalk(g, 1 / 30); press(g, 0); } step(g, {}); } assert.ok(g.saved); return g; };
const alone = l => Array.isArray(l[0]) ? l : [['kryllian', ...l]];
const lines = l => Array.isArray(l) ? [l] : l.lines.flatMap(lines), read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('las fichas solo existen en la historia, que da además los núcleos de siempre', () => {
  const g = story('hero', 'Ada'); earn(g, 3); assert.equal(g.tokens, 3); assert.equal(g.cores, 3); assert.ok(g.events.some(e => e.type === 'token' && e.n === 3)); assert.ok(g.events.some(e => e.type === 'cores' && e.n === 3));
  const h = newGame({ seed: 3 }); earn(h, 3); assert.equal(h.cores, 3); assert.equal(h.tokens, 0); assert.ok(!h.events.some(e => e.type === 'token'));
});
test('las dan las misiones, los jefes, las élites y algún enemigo corriente', () => {
  const g = skipTo(2, 'A', 'hero', 'Ada'), was = g.tokens; stepDone(g, 0, 0); assert.equal(g.tokens - was, TOKENS.step); assert.equal(g.cores, CORES.step); const q = skipTo(2, 'A', 'hero', 'Ada'); stepDone(q, 0, 0, 3); assert.equal(q.tokens, TOKENS.mission); assert.ok(TOKENS.mission > TOKENS.step);
  const fall = (g, n = 3000) => { let k = 0; for (let i = 0; i < n; i++) { const f = spawn(g, 'rasp', g.player.x + 400, g.player.y, { plain: true }); if (!f) continue; fell(g, f); g.foes.length = g.shards.length = 0; k += g.items.filter(o => o.kind === 'token').length; g.items.length = 0; } return k; };
  const n = fall(skipTo(2, 'A', 'hero', 'Ada')); assert.ok(n > 15 && n < 70, `${n} de 3000`); assert.equal(fall(newGame({ seed: 3 })), 0, 'en los otros modos, no'); assert.ok(CORES.boss > CORES.elite);
});
test('lo que se gana y lo que se compra dura entre partidas, también al empezar otra historia', () => {
  const disk = shelf(); let log = createLog(...disk); log.trial = true; log.bench.earn(30); assert.ok(log.bench.buy('damage')); assert.ok(log.bench.buy('saw')); const left = 30 - BENCH.damage[1] - ARMS_COST[2]; assert.equal(log.bench.tokens, left);
  log = createLog(...disk); assert.equal(log.bench.tokens, left); assert.equal(log.bench.level('damage'), 1); assert.deepEqual(log.bench.opened, ['saw']); assert.equal(log.perks.damage || 0, 0, 'fuera de la historia no cuenta'); log.wipe(); assert.equal(log.bench.tokens, 0); assert.equal(log.bench.bought, 0);
});
test('las mejoras suben de precio, tienen tope y no se fían', () => {
  const log = createLog(...shelf()); assert.equal(log.bench.buy('hull'), false); log.bench.earn(5000); for (const [id, [max]] of Object.entries(BENCH)) { assert.ok(PERKS[id], id); assert.ok(OF[id] in FITTED, id); let last = 0; for (let i = 0; i < max; i++) { const c = log.bench.cost(id); assert.ok(c > last, id); last = c; assert.ok(log.bench.buy(id)); } assert.equal(log.bench.cost(id), 0); assert.equal(log.bench.buy(id), false); }
});
test('se suman a las del taller general', () => {
  const log = createLog(...shelf()); log.bench.earn(500); for (const id of ['speed', 'damage', 'hull', 'learn', 'speed']) log.bench.buy(id); const both = log.bench.perks({ speed: 2, damage: 1 }); assert.deepEqual([both.speed, both.damage, both.hull, both.learn], [4, 2, 1, 1]);
  const a = stats(skipTo(2, 'A', 'hero', 'Ada', { perks: { speed: 2, damage: 1 } })), g = skipTo(2, 'A', 'hero', 'Ada', { ...how(log), perks: both }), b = stats(g); for (const k of ['speed', 'damage', 'hull', 'learn']) assert.ok(b[k] > a[k], k); assert.equal(g.tokens, log.bench.tokens);
});
test('un arma avanzada comprada sale en la siguiente subida, y las que ya abre el juego no se venden', () => {
  for (const id of ADVANCED) assert.ok(WEAPONS[id].tier > 1 && ARMS_COST[WEAPONS[id].tier] > 0, id); const log = createLog(...shelf()); assert.equal(log.bench.ware(0)[1].length, ADVANCED.length); assert.equal(log.bench.ware(OPENS[4])[1].length, 0); assert.ok(log.bench.ware(OPENS[2])[1].every(id => WEAPONS[id].tier > 2));
  log.bench.earn(100); const id = ADVANCED.find(q => WEAPONS[q].tier === 4); assert.ok(log.bench.buy(id)); assert.equal(log.bench.buy(id), false); const g = story('hero', 'Ada', how(log)); assert.deepEqual(g.due, [id]);
  const shut = story('hero', 'Ada'); for (let i = 0; i < 40; i++) assert.ok(!makeOffers(shut, 4).some(o => o.id === id), 'sin comprarla no sale');
  g.pending = []; openShop(g, 'level'); assert.ok(g.offers.some(o => o.id === id)); const e = g.events.find(q => q.type === 'due'); assert.equal(e.id, id); assert.deepEqual(g.due, []); log.bench.shown(id); assert.deepEqual(log.bench.due, []); assert.deepEqual(log.bench.opened, [id], 'y sigue abierta');
});
test('al caer se conservan, y volver al punto de control ya trae lo comprado', () => {
  const log = createLog(...shelf()); let g = fly(skipTo(2, 'A', 'hero', 'Ada', how(log))); const start = stats(g).hull; stepDone(g, 0, 0); log.bench.earn(g.tokens); log.bench.earn(20); g.tale.visits['dream-lost'] = 3; g.state = 'over'; assert.ok(log.bench.buy('hull')); toll(g);
  g = fallBack(g, how(log)); assert.equal(g.tokens, log.bench.tokens); assert.ok(stats(g).hull > start); assert.equal(Math.round(g.player.hull), Math.round(stats(g).hull), 'entero, con el casco nuevo'); assert.equal(g.tale.visits['dream-lost'], 3, 'no repite la primera charla');
  const q = goOn(JSON.parse(JSON.stringify(g.saved)), how(log)); assert.equal(q.tokens, log.bench.tokens); assert.equal(q.tale.visits['dream-lost'], 3);
});
test('entre una región y otra, lo comprado se pone sin perder nada de lo que se lleva', () => {
  const log = createLog(...shelf()), g = skipTo(2, 'A', 'hero', 'Ada', how(log)); g.player.hull = 40; log.bench.earn(100); log.bench.buy('hull'); log.bench.buy('shield'); const w = { ...g.weapons }, was = stats(g).charges; refit(g, how(log)); assert.ok(g.player.hull > 40 && g.player.hull < stats(g).hull); assert.ok(stats(g).charges > was); assert.deepEqual(g.weapons, w); for (let i = 0; i < 30; i++) step(g, {});
});
test('las charlas: varias de cada, gente con retrato, gestos que existen y frases que caben', () => {
  const said = new Set(), all = [['sueño', DREAM], ['a bordo', AWAKE]]; for (const [name, book] of all) for (const k of ['lost', 'across']) { assert.ok(book[k].length >= (k === 'lost' ? 5 : 1), `${name} ${k}`); for (const talk of book[k]) for (const [who, mood, text] of talk.flatMap(lines)) { assert.ok(CAST[who], who); assert.ok(GESTURES.includes(mood), mood); assert.ok(text.length < 110, text); assert.ok(!said.has(text) || text.length < 20, 'repetida: ' + text); said.add(text); } }
  // While she dreams, nobody says her name, and only the two of them and she are there.
  for (const talk of [...DREAM.lost, ...DREAM.across]) for (const [who, , text] of talk.flatMap(lines)) { assert.ok(['kryllian', 'hero', 'heroine'].includes(who)); assert.ok(!/Tikka|Hask/.test(text), text); }
  for (const [k, list] of Object.entries({ ...FITTED, SHORT })) { assert.ok(list.length >= 3, k); for (const [who, mood, text] of list.flatMap(alone)) { assert.ok(CAST[who] && GESTURES.includes(mood), text); for (const id of ADVANCED) assert.ok(text.replaceAll('{W}', WEAPONS[id].name).length < 110, text); } } for (const t of said) assert.ok(!/Silence|remember this/i.test(t), t);
});
test('se abre al caer y al pasar de región, y no desde el menú', () => {
  const main = read('src/main.js'); assert.match(main, /stopBy\('lost', rewind\)/); assert.equal(main.match(/stopBy\('across'/g).length, 2); for (const p of ['src/screens/title.js', 'src/screens/story.js']) assert.ok(!/data-go="bench/.test(read(p)), p);
});
test('Tikka solo coquetea con las máquinas, y no a todas horas', () => {
  const talks = [DREAM, AWAKE].flatMap(b => [...b.lost, ...b.across]).map(t => t.flatMap(lines)), hers = talks.flat().filter(l => l[0] === 'kryllian'), sweet = hers.filter(l => l[1] === 'flirtation'); assert.ok(sweet.length >= 8 && sweet.length <= hers.length / 2, `${sweet.length} de ${hers.length}`); assert.ok(talks.flat().every(l => l[1] !== 'flirtation' || l[0] === 'kryllian'));
  // Whoever interrupts her gets another subject.
  let caught = 0; for (const t of [...talks, ...Object.values(FITTED).flat().map(alone)]) t.forEach((l, i) => { if (l[1] !== 'flirtation' || !t[i + 1] || t[i + 1][0] === 'kryllian') return; const next = t.slice(i + 2).find(q => q[0] === 'kryllian'); if (next) { caught++; assert.notEqual(next[1], 'flirtation', next[2]); } }); assert.ok(caught >= 6, String(caught));
  const air = Object.values(FLIGHT.kryllian); assert.ok(air.every(t => t.filter(l => l[0] === 'flirtation').length <= 1 && t[2][0] !== 'flirtation'), 'nunca la que se le escapa'); for (const [k, list] of Object.entries(FITTED)) { const n = list.map(alone).filter(t => t[0][1] === 'flirtation').length; assert.ok(n && n < list.length, k); } assert.ok(FITTED.arm.flatMap(alone).some(l => l[2].includes('{W}')), 'nombra lo que ha puesto');
  const jokes = Object.keys(TWO).filter(k => JSON.stringify(TWO[k]).includes('"kryllian","flirtation"')); assert.deepEqual(jokes, ['awake', 'day', 'crate', 'ahead', 'backkryllian'], 'en las escenas que duelen no hay bromas');
});
test('en la historia el núcleo y sus fichas caen juntos y se recogen por separado', () => {
  const g = fly(skipTo(2, 'A', 'hero', 'Ada')), f = spawn(g, 'gunner', g.player.x + 400, g.player.y); g.items = []; const was = [g.cores, g.tokens]; fell(g, f); const by = k => g.items.filter(o => o.kind === k); assert.equal(by('core').length, 1); assert.equal(by('token').length, 1); assert.equal(by('core')[0].value, by('token')[0].value);
  const grab = k => { const o = by(k)[0]; o.x = g.player.x; o.y = g.player.y; step(g, {}); }; const n = by('core')[0].value; by('token')[0].x += 900; grab('core'); assert.equal(g.cores, was[0] + n); assert.equal(g.tokens, was[1]); grab('token'); assert.equal(g.cores, was[0] + n); assert.equal(g.tokens, was[1] + n);
  const h = newGame({ seed: 3 }); h.items = []; fell(h, spawn(h, 'gunner', h.player.x + 400, h.player.y)); assert.ok(!h.items.some(o => o.kind === 'token'), 'en los otros modos, no hay fichas');
});
test('los núcleos de la historia pagan el taller normal; lo comprado con fichas no sale de la historia', () => {
  const disk = shelf(); let log = createLog(...disk); log.trial = true; log.bank(40); log.bench.earn(60); assert.ok(log.bench.buy('damage')); assert.ok(log.bench.buy('saw')); log.trial = false; log = createLog(...disk);
  assert.equal(log.totals.cores, 40); assert.ok(log.buy('damage')); assert.equal(log.level('damage'), 1); assert.equal(log.bench.level('damage'), 1, 'cada taller lleva su cuenta');
  const g = newGame({ seed: 3, perks: log.perks, reach: log.totals.reach }); assert.equal(g.opened.length, 0); assert.equal(g.due.length, 0); assert.equal(log.totals.reach, 0); assert.ok(!makeOffers(g, 200).some(o => o.id === 'saw'), 'el arma comprada no se ofrece fuera');
  for (const k of ['weapon_saw', 'evolution_saw', 'kills', 'bosses']) assert.equal(log.totals[k], 0, k);
});

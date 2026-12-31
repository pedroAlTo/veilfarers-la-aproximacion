// The languages: how a text is found and filled in, that nothing is written outside of them, and that whoever opens a language has it whole.
import test from 'node:test';
import assert from 'node:assert/strict';
import { collect, loose, looseIn } from '../scripts/textos.mjs';
import '../src/rules/game.js';
import es from '../src/lang/es.js';
import pl from '../src/lang/pl.js';
import de from '../src/lang/de.js';
import fr from '../src/lang/fr.js';
import ja from '../src/lang/ja.js';
import { tr, stat, speakIn, guess, first, mould, num, pct, LANGS, READY, TRIAL } from '../src/lang/index.js';
import * as D from '../src/data/index.js';
import { story, words, say, stepTale } from '../src/rules/tale.js';
const { dress } = await import('../src/screens/texts.js'), TABLES = { es, pl, de, fr, ja };
// A language with only these texts, so that what is already translated does not matter here. Afterwards it is left as it was.
function lend(id, only, run) { const T = TABLES[id], was = { ...T }, fill = q => { for (const k in T) delete T[k]; Object.assign(T, q); }; fill(only); speakIn(id); try { run(); } finally { speakIn('en'); fill(was); } }

test('Lo que no está traducido se ve en inglés, con sus huecos rellenos', () => {
  assert.equal(tr('Start game'), 'Start game'); assert.equal(tr('Level {n}', { n: 1200 }), 'Level 1,200'); assert.equal(tr('Open§region'), 'Open'); assert.equal(tr('{who} waits', {}), '{who} waits');
  lend('es', { 'Level {n}': 'Nivel {n}', 'Open§region': 'Abierta' }, () => { assert.equal(tr('Level {n}', { n: 12000 }), 'Nivel 12.000'); assert.equal(tr('Open§region'), 'Abierta'); assert.equal(tr('Open'), 'Open'); assert.equal(tr('Quit'), 'Quit'); });
});
test('Cada lengua tiene sus plurales', () => {
  assert.deepEqual([0, 1, 2].map(n => tr('{n} {n:core|cores}', { n })), ['0 cores', '1 core', '2 cores']);
  lend('pl', { '{n} {n:core|cores}': '{n} {n:rdzeń|rdzenie|rdzeni}' }, () => assert.deepEqual([1, 2, 5, 12, 22, 25].map(n => tr('{n} {n:core|cores}', { n })), ['1 rdzeń', '2 rdzenie', '5 rdzeni', '12 rdzeni', '22 rdzenie', '25 rdzeni']));
  lend('fr', { '{n} {n:core|cores}': '{n} {n:noyau|noyaux}' }, () => assert.deepEqual([0, 1, 2].map(n => tr('{n} {n:core|cores}', { n })), ['0 noyau', '1 noyau', '2 noyaux']));
  lend('ja', { '{n} {n:core|cores}': 'コア{n}個' }, () => assert.equal(tr('{n} {n:core|cores}', { n: 3 }), 'コア3個'));
});
test('Una frase puede cambiar según sea Kai o Juno, y el nombre es el del jugador', () => {
  lend('es', { 'You look tired, {ME}.': 'Pareces {me:cansado|cansada}, {ME}.' }, () => { assert.equal(words(story('hero', 'Rolf').tale, 'You look tired, {ME}.'), 'Pareces cansado, Rolf.'); assert.equal(words(story('heroine', 'Ada').tale, 'You look tired, {ME}.'), 'Pareces cansada, Ada.'); });
});
test('Los números de los datos van aparte: una frase vale para todos los niveles', () => {
  assert.equal(mould('3 shots every 40 rounds'), '{1} shots every {2} rounds'); assert.equal(stat('+12.5 hull'), '+12.5 hull');
  lend('es', { '+{1}% damage': '+{1} % de daño', '+{1} laser': '+{1} láser', 'faster reload': 'recarga más rápida' }, () => { assert.equal(stat('+12.5% damage'), '+12,5 % de daño'); assert.equal(stat('+1 laser, +20% damage, faster reload'), '+1 láser, +20 % de daño, recarga más rápida'); assert.equal(stat('+1 laser, wider'), '+1 láser, wider'); });
});
test('Los números y los tantos por ciento se escriben como en cada lengua', () => {
  assert.equal(num(12345), '12,345'); assert.equal(pct(.013), '1.3%'); speakIn('de'); assert.equal(num(12345), '12.345'); assert.match(pct(.013), /^1,3\s%$/); speakIn('en');
});
test('La primera frase de un texto', () => { assert.equal(first('Resting on the reef. Follow its signal'), 'Resting on the reef'); assert.equal(first('Defeat Quebranta'), 'Defeat Quebranta'); assert.equal(first('Every 1.5 s. More'), 'Every 1.5 s'); assert.equal(first('一つ。二つ。'), '一つ'); });
test('Se empieza en la lengua guardada, o en la del ordenador si está abierta', () => {
  assert.equal(guess('es', ['de']), 'es'); assert.equal(guess(null, ['xx', 'en-GB']), 'en'); assert.equal(guess('zz', []), 'en'); assert.equal(guess(null, ['qq']), 'en');
});

test('Los datos cambian de lengua y vuelven a como estaban', () => {
  const before = JSON.stringify([D.SHIPS, D.WEAPONS, D.FUSIONS, D.STAGES, D.FOES, D.LOGS]); lend('es', { Laser: 'Láser' }, () => { dress('es'); assert.equal(D.WEAPONS.laser.name, 'Láser'); });
  dress(TRIAL); assert.match(D.SHIPS.vanguard.name, /^⟦.+⟧$/); assert.match(D.STAGES[0].text, /^⟦.+⟧$/); assert.match(tr('Every {n} s', { n: 3 }), /^⟦.*3.*⟧$/); dress('en'); assert.equal(JSON.stringify([D.SHIPS, D.WEAPONS, D.FUSIONS, D.STAGES, D.FOES, D.LOGS]), before);
});
test('Lo que se ha dicho se guarda sin traducir, y se lee en la lengua de ahora', () => {
  const g = story('hero', 'Rolf'), S = g.tale, said = 'Is that you, {K}?'; g.talks.length = 0; g.talk = null; say(g, { stop: true, lines: [['heroine', 'fear', said]] });
  lend('es', { [said]: '¿Eres tú, {K}?' }, () => { for (let i = 0; i < 400 && !g.talk?.line; i++) stepTale(g, 1 / 60); assert.equal(g.talk?.line?.text, '¿Eres tú, Rolf?'); assert.equal(S.heard.at(-1)[2], said); assert.ok(JSON.stringify(S.log).includes(said)); });
  assert.equal(words(S, said), 'Is that you, Rolf?');
});

test('Ningún texto escrito en las pantallas se salta las lenguas', () => { assert.deepEqual(loose(), []); assert.deepEqual(looseIn('x(`<p>${a} ships left</p>`)', 'f').length, 1); assert.deepEqual(looseIn("x(tr('Ships left'), 'tile', a ? 'left' : 'right')", 'f'), []); });
test('Los textos de los datos que se ven están todos en la lista', async () => {
  // A new ship, weapon or region comes into the lists by itself; a new kind of text has to be added to screens/texts.js. These ones are never seen.
  const all = await collect(), UNSEEN = /^(DOORS|MODULAR|BOSSES|ITEMS|HELP|ACES|ELEMENTS|OWN|RIVALS|MIDS|MID_FOES)\b|^FOES\.\w+\.name|^EVENTS\.\w+\.text|^MISSIONS\.\w+\.done|\.(bits|out|from|thin|top|bottom|code)\b/, seen = new Set(), missing = [];
  (function walk(o, path) { if (typeof o === 'string') { const t = o.trim(); if (/[a-z]{3,}/.test(t) && /^[A-Z+−]/.test(t) && !/[=/]|^[A-Za-z0-9+/]{40,}/.test(t) && !UNSEEN.test(path) && !path.includes('.say.') && !all.has(t) && !all.has(mould(t))) missing.push(`${path}: ${t.slice(0, 60)}`); return; } if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o); for (const k of Object.keys(o)) walk(o[k], path ? `${path}.${k}` : k); })({ ...D }, '');
  assert.deepEqual(missing, []); assert.ok(all.size > 2500, String(all.size));
});
test('Las traducciones que hay encajan con sus textos', async () => {
  const all = await collect(), STORY = ['K', 'J', 'ME', 'W', 'me', 'box', 'who'], gaps = t => new Set([...t.matchAll(/\{(\w+)/g)].map(m => m[1])), tags = t => (t.match(/<[^>]*>|[~#]/g) || []).sort().join(); // a stress (*so*) may fall on another word in another language, and a language may not need the `{me:he|she}` of the English
  for (const [id, table] of Object.entries(TABLES)) for (const [text, said] of Object.entries(table)) {
    assert.ok(all.has(text), `${id}: ya no está en el juego: ${text}`); if (!said) continue; const has = gaps(text); for (const g of gaps(said)) assert.ok(has.has(g) || STORY.includes(g), `${id}: {${g}} no existe en: ${text}`); for (const g of has) assert.ok(g === 'me' || gaps(said).has(g), `${id}: falta {${g}} en: ${said}`); assert.equal((said.match(/\*/g) || []).length % 2, 0, `${id}: cursiva sin cerrar en: ${said}`); assert.equal(tags(said), tags(text), `${id}: etiquetas de: ${text}`); assert.ok(!said.includes('"'), `${id}: comillas rectas en: ${said}`); assert.doesNotMatch(said, /\{[^}]*\{/, `${id}: un hueco dentro de otro no se rellena: ${said}`);
  }
});
test('La nave de la Casa Valerius y la evolución Pearl Crown tienen cada una su nombre', () => {
  const names = () => [D.SHIPS.valerius.name, D.WEAPONS.pearl.evolution.name]; dress('es'); try { assert.deepEqual(names(), ['Ensoñación', 'Corona de perlas']); } finally { dress('en'); } assert.deepEqual(names(), ['Reverie', 'Pearl Crown']);
});
test('Una lengua solo se ofrece cuando está entera', async () => { const all = await collect(); for (const id of READY) { assert.ok(id in LANGS); if (id !== 'en') assert.deepEqual([...all.keys()].filter(t => !TABLES[id][t]), [], id); } assert.ok(READY.includes('en')); });

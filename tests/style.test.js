// The art direction: each region keeps to its own drawings, and what is dyed exists and lives there.
import test from 'node:test';
import assert from 'node:assert/strict';
import { STAGES, STYLES, STYLE, FOES, BESTIARY } from '../src/data/index.js';
import { existsSync, readFileSync } from 'node:fs';
import { PAINTED } from '../src/data/scenes.js';
import { newGame } from '../src/rules/game.js';
const SET = { threshold: '01', belt: '02', eater: '03', maw: '03', storm: '04', hollow: '05', forge: '06', garden: '07', temple: '08', hour: '08', hive: '09', cradle: '09', datavault: '10', vault: '10', reef: '11', graveyard: '12' }, regions = STAGES.filter(s => !s.lane);
test('cada región solo tiene decorado suyo', () => { for (const s of regions) { const g = newGame({ seed: 5, route: [STAGES.indexOf(s)] }), decor = g.world.decor[0]; assert.ok(decor.length > 20, `${s.id}: ${decor.length}`); for (const d of decor) { const m = d.kind.match(/^p(\d\d)_/); if (m) assert.equal(m[1], SET[s.id], `${d.kind} in ${s.id}`); else assert.ok(!/^(torch|catwalk|roots|crystals|geyser2|tumour|roe|teeth|tentacles)$/.test(d.kind), `${d.kind} in ${s.id}`); } } });
test('los colores son válidos y quien se tiñe existe', () => { for (const s of regions) assert.ok(STYLE[s.id], s.id); for (const s of STYLES) { assert.match(s.body, /^#[0-9a-f]{6}$/); assert.match(s.light, /^#[0-9a-f]{6}$/); assert.ok(s.dye >= 0 && s.dye <= 1); for (const k of ['wall', 'sky', 'paint']) assert.ok(s[k] >= .6 && s[k] <= 1.4, `${s.id} ${k}`); for (const id of s.foes) assert.ok(FOES[id], id); } });
test('en las regiones que tiñen, todo visitante violeta o gris va teñido', () => { const FREE = ['virus', 'spikeball', 'sac', 'krill', 'brood', 'golem', 'pillarlaser', 'crystalmine']; for (const s of regions) { const st = STYLE[s.id]; if (!st.foes) continue; for (const id of [...Object.keys(s.mix || {}), ...s.elites, ...(s.guns || []).flat(), s.rush].filter(Boolean)) assert.ok(BESTIARY[id] || st.foes.includes(id) || FREE.includes(id), `${id} in ${s.id}`); } });
test('cada ilustración existe y es de una región de verdad', () => {
  for (const [id, name] of Object.entries(PAINTED)) { assert.ok(STYLES.some(s => s.id === id), id); assert.ok(existsSync(new URL(`../src/art/interface/paint-${name}.webp`, import.meta.url)), name); }
});

test('nada explica cómo se vence a un jefe: ni línea bajo su barra ni rótulo con instrucciones', () => {
  const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8'), notices = read('src/screens/notices.js'); assert.ok(!read('index.html').includes('bosscue') && !/f\.say|Tell\b/.test(read('src/rules/rigs.js') + read('src/rules/acts.js') + read('src/screens/hud.js')));
  for (const id of ['phase', 'transform', 'rewind', 'beast', 'beastopen', 'beastshut', 'inside']) { const at = notices.indexOf(` ${id}: `); assert.ok(at > 0, id); const line = notices.slice(at, at + 260).split(/, (?=\w+: (?:e|\(\)) =>)/)[0]; assert.match(line, /banner\([^,]+, ''/, id); }
  for (const id of ['breath', 'ribs', 'gap', 'hangar', 'exposed', 'mended', 'fed']) assert.ok(!new RegExp(`[ {]${id}: (e|\\(\\)) =>`).test(notices), id);
});

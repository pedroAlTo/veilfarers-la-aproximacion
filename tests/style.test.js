// The art direction: each region keeps to its own drawings, and what is dyed exists and lives there.
import test from 'node:test';
import assert from 'node:assert/strict';
import { STAGES, STYLES, STYLE, FOES, BESTIARY } from '../src/data/index.js';
import { newGame } from '../src/rules/game.js';
import { hueOf, close } from '../src/draw/rim.js';
const SET = { threshold: '01', belt: '02', eater: '03', maw: '03', storm: '04', hollow: '05', forge: '06', garden: '07', temple: '08', hour: '08', hive: '09', cradle: '09', datavault: '10', vault: '10', reef: '11', graveyard: '12' }, regions = STAGES.filter(s => !s.lane);
test('cada región solo tiene decorado suyo', () => { for (const s of regions) { const g = newGame({ seed: 5, route: [STAGES.indexOf(s)] }), decor = g.world.decor[0]; assert.ok(decor.length > 20, `${s.id}: ${decor.length}`); for (const d of decor) { const m = d.kind.match(/^p(\d\d)_/); if (m) assert.equal(m[1], SET[s.id], `${d.kind} in ${s.id}`); else assert.ok(!/^(torch|catwalk|roots|crystals|geyser2|tumour|roe|teeth|tentacles)$/.test(d.kind), `${d.kind} in ${s.id}`); } } });
test('los colores son válidos y quien se tiñe existe', () => { for (const s of regions) assert.ok(STYLE[s.id], s.id); for (const s of STYLES) { assert.match(s.body, /^#[0-9a-f]{6}$/); assert.match(s.light, /^#[0-9a-f]{6}$/); assert.ok(s.dye >= 0 && s.dye <= 1); for (const k of ['wall', 'sky', 'paint']) assert.ok(s[k] >= .6 && s[k] <= 1.4, `${s.id} ${k}`); for (const id of s.foes) assert.ok(FOES[id], id); } });
test('en las regiones que tiñen, todo visitante violeta o gris va teñido', () => { const FREE = ['virus', 'spikeball', 'sac', 'krill', 'brood', 'golem', 'pillarlaser', 'crystalmine']; for (const s of regions) { const st = STYLE[s.id]; if (!st.foes) continue; for (const id of [...Object.keys(s.mix || {}), ...s.elites, ...(s.guns || []).flat(), s.rush].filter(Boolean)) assert.ok(BESTIARY[id] || st.foes.includes(id) || FREE.includes(id), `${id} in ${s.id}`); } });
test('el borde de luz sale solo si la nave es del color de la región', () => {
  const dots = (...c) => Uint8ClampedArray.from(c.flatMap(q => [...q, 255])), red = hueOf(dots([200, 40, 60], [180, 30, 50])), at = id => STYLES.find(s => s.id === id).hue;
  for (const id of ['eater', 'graveyard', 'forge', 'hive']) assert.ok(close(red, at(id)), id); for (const id of ['threshold', 'belt', 'hollow', 'maw', 'garden', 'reef', 'temple']) assert.ok(!close(red, at(id)), id);
  assert.equal(hueOf(dots([90, 90, 92])), null); assert.equal(hueOf(dots([200, 0, 0], [0, 200, 200])), null); assert.ok(close(355, 5));
});

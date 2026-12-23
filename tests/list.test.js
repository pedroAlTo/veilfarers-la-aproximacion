// The page where the author marks combinations must know every piece of the game.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { WEAPONS, MODULES, FUSIONS } from '../src/data/index.js';
const here = new URL('../docs/evoluciones/', import.meta.url), window = {}; new Function('window', readFileSync(new URL('pieces.js', here), 'utf8'))(window);
test('la lista de evoluciones tiene las mismas piezas y combinaciones que el juego', () => {
  const [weapons, modules, fusions] = window.PIECES.map(p => p[1]); for (const [mine, game] of [[weapons, WEAPONS], [modules, MODULES], [fusions, FUSIONS]]) { assert.deepEqual(Object.keys(mine).sort(), Object.keys(game).sort()); for (const id of Object.keys(game)) { assert.equal(mine[id][0], game[id].name); assert.ok(existsSync(new URL(`icons/${id}.png`, here)), id); } }
  const [two, evo] = window.DONE.map(d => d[2]); for (const [id, f] of Object.entries(FUSIONS)) assert.deepEqual([[...two[id][0]].sort(), two[id][1]], [[...f.of].sort(), f.name]); for (const [id, w] of Object.entries(WEAPONS)) if (w.evolution) assert.deepEqual([evo['evo_' + id][0], evo['evo_' + id][1]], [[id, w.needs], w.evolution.name]);
});
test('el juego está entero en inglés', () => { const walk = o => typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(walk) : []; return import('../src/data/index.js').then(d => { for (const s of walk({ ...d })) assert.doesNotMatch(s, /[áéíóúñ¿¡]|\b(el|la|los|las|del|una|con|nave|enemigos|daño)\b/i, s); }); });

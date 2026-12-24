// The kit where the author designs evolutions must know every piece of the game, and its ideas have to be possible.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WEAPONS, MODULES, FUSIONS, WEAPON_SLOTS } from '../src/data/index.js';
const here = new URL('../docs/evoluciones/', import.meta.url), window = {}; for (const f of ['pieces', 'iconos', 'proposal', 'ideas', 'model']) new Function('window', readFileSync(new URL(f + '.js', here), 'utf8'))(window);
test('el kit de evoluciones tiene las mismas piezas y combinaciones que el juego', () => {
  const old = list => Object.fromEntries(Object.entries(list).filter(([, o]) => !o.code)), [weapons, modules, fusions] = window.PIECES.map(p => p[1]); for (const [mine, game] of [[weapons, old(WEAPONS)], [modules, old(MODULES)], [fusions, old(FUSIONS)]]) { assert.deepEqual(Object.keys(mine).sort(), Object.keys(game).sort()); for (const id of Object.keys(game)) { assert.equal(mine[id][0], game[id].name); assert.ok(window.GAME_ICONS[id], id); } }
  const [two, evo] = window.DONE.map(d => d[2]); for (const [id, f] of Object.entries(old(FUSIONS))) assert.deepEqual([[...two[id][0]].sort(), two[id][1]], [[...f.of].sort(), f.name]); for (const [id, w] of Object.entries(old(WEAPONS))) if (w.evolution) assert.deepEqual([evo['evo_' + id][0], evo['evo_' + id][1]], [[id, w.needs], w.evolution.name]);
});
test('todo lo que hay en el kit está en el juego con el mismo nombre, las mismas parejas y su icono', () => {
  const m = window.createModel(window), pieces = Object.entries({ ...WEAPONS, ...MODULES, ...FUSIONS }), icons = JSON.parse(readFileSync(new URL('../src/art/icons.json', import.meta.url), 'utf8')), codeOf = id => id.startsWith('evo_') ? (WEAPONS[id.slice(4)].code ? WEAPONS[id.slice(4)].code + 'E' : id) : (WEAPONS[id] || MODULES[id] || FUSIONS[id]).code || id, game = new Set(pieces.map(([id]) => codeOf(id)));
  for (const [id, o] of pieces) { assert.ok(icons[id] >= 1 && icons[id] <= 200, id); const n = m.get(codeOf(id)); assert.equal(n.name, o.name); if (o.of) assert.deepEqual([...n.of].sort(), o.of.map(codeOf).sort(), id); if (WEAPONS[id]?.evolution) { game.add(codeOf('evo_' + id)); assert.equal(m.get(codeOf('evo_' + id)).name, o.evolution.name); } }
  for (const n of m.all()) assert.ok(game.has(n.id), `${n.id} ${n.name} is only in the kit`);
});
test('las ideas del kit son posibles: piezas que existen, sin parejas ni nombres repetidos, y caben en la nave', () => {
  const m = window.createModel(window), all = m.all(), { weapons, modules, one, two, three } = window.IDEAS; assert.deepEqual([weapons, modules, one, two, three].map(l => l.length), [21, 20, 22, 10, 10]);
  assert.equal(new Set(all.map(n => n.name)).size, all.length); assert.equal(new Set(all.map(n => n.id)).size, all.length);
  for (const n of all) { assert.ok(n.icon >= 1 && n.icon <= 200 && n.what && n.ranks.length === 5, n.id); if (!n.of) continue; assert.equal(m.parts(n.id).length, 2, n.id); assert.equal(m.twin(...n.of, n.id), undefined, `${n.id} repeats a pair`); const r = m.room(n.id); assert.ok(r.weapons <= WEAPON_SLOTS && r.modules <= 6, `${n.id} ${JSON.stringify(r)}`); }
  for (const [list, t] of [[one, 1], [two, 2], [three, 3]]) for (const [id] of list) assert.equal(m.tier(id), t, id);
});
test('el kit guarda lo que se cambia, no deja círculos y recupera lo de la página anterior', () => {
  const m = window.createModel(window), id = m.make('evo', { of: ['BL', 'shield'], name: 'Prueba' }); assert.equal(m.tier(id), 1); m.change('cannon', { what: 'Otra cosa' }); const again = window.createModel(window, JSON.parse(JSON.stringify(m.data))); assert.equal(again.get(id).name, 'Prueba'); assert.equal(again.get('cannon').what, 'Otra cosa'); assert.match(again.text(), /Prueba[\s\S]*Bouncing Laser \+ Shields/); assert.match(again.text(), /CAMBIOS[\s\S]*Otra cosa/);
  assert.ok(m.above('G1').has('BL')); m.drop(id); assert.equal(m.get(id), null);
  const n = window.createModel(window); n.inherit({ own: [{ id: 'own1', name: 'Bouncing laser', what: 'x' }, { id: 'own2', name: 'Nueva', what: 'y' }], mine: [{ parts: ['own1', 'own2', 'luck'], name: 'Mezcla', what: 'z', ranks: 'r' }], notes: { megamagnet: 'más' } }); const mix = n.all().find(o => o.name === 'Mezcla'); assert.equal(mix.of[0], 'BL'); assert.equal(n.get(mix.of[1]).name, 'Nueva'); assert.match(mix.note, /Luck/); assert.equal(n.get('megamagnet').note, 'más');
});
test('el juego está entero en inglés', () => { const walk = o => typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(walk) : []; return import('../src/data/index.js').then(d => { for (const s of walk({ ...d })) assert.doesNotMatch(s, /[áéíóúñ¿¡]|\b(el|la|los|las|del|una|con|nave|enemigos|daño)\b/i, s); }); });

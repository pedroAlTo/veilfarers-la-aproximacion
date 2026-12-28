// The list of objects for the author (docs/objetos) has to say what the game does. If something of it changes: npm run objetos.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newGame, step, buy, reroll, rerollCost, extraCost, openShop } from '../src/rules/game.js';
import { WEAPONS, MODULES, FUSIONS, AMPS, PERKS, SHIPS } from '../src/data/index.js';
import { page, what, NUMBERS as N } from '../scripts/items.mjs';
import * as T from '../docs/objetos/textos.mjs';
const calm = g => { g.pending = []; g.state = 'play'; g.offers = null; for (const k of ['foes', 'bullets', 'items', 'shards']) g[k].length = 0; };
const game = o => { const g = newGame({ route: [0], seed: 3, ...o }); g.view = { w: 480, h: 270 }; for (let i = 0; i < 5; i++) { calm(g); step(g, {}); } calm(g); g.player.hull = 40; return g; };
const take = (g, kind, more) => { g.items.push({ x: g.player.x, y: g.player.y, kind, value: 1, t: 0, still: true, region: 0, ...more }); step(g, {}); return g; };
test('la lista de objetos está al día y tiene un texto para cada pieza', () => {
  for (const id of [...Object.keys(WEAPONS), ...Object.keys(WEAPONS).filter(id => WEAPONS[id].evolution).map(id => 'evo_' + id), ...Object.keys(MODULES), ...Object.keys(FUSIONS)]) assert.ok(what(id).length > 12 && !/[{}]|undefined|NaN/.test(what(id)), id);
  for (const [mine, theirs] of [[T.MODULES, MODULES], [T.AMPS, AMPS], [T.PERKS, PERKS]]) assert.deepEqual(Object.keys(mine).sort(), Object.keys(theirs).sort()); for (const [id] of T.SHIPS) assert.ok(SHIPS[id], id);
  const now = page(), text = now.slice(now.indexOf('<body>')); assert.doesNotMatch(text, /undefined|NaN|\{[ab]\}/); assert.equal(readFileSync(new URL('../docs/objetos/index.html', import.meta.url), 'utf8') === now, true, 'npm run objetos');
});
test('lo que dice de cada objeto del mapa es lo que pasa al cogerlo', () => {
  assert.equal(take(game(), 'credit').credits, N.credit); assert.equal(take(game(), 'log').credits, N.log); assert.equal(Math.round(take(game(), 'repair').player.hull), 40 + N.repair); assert.ok(Math.abs(take(game(), 'overdrive').over - N.over) < .1);
  for (const kind of ['chest', 'relic', 'jewel']) { const g = take(game(), kind); assert.equal(g.state, 'shop'); assert.equal(g.shop, kind); if (kind === 'jewel') assert.equal(g.offers.length, N.rich); assert.ok(Math.min(...g.offers.filter(o => o.kind !== 'aid').map(o => o.tier)) >= (kind === 'relic' ? 2 : 1), kind); }
  const m = game(), sum = () => Object.values({ ...m.weapons, ...Object.fromEntries(Object.entries(m.modules).map(([k, v]) => ['m' + k, v])) }).reduce((a, b) => a + b, 0), had = sum(); take(m, 'module'); assert.ok(sum() > had);
  const far = game(); far.shards.push({ x: far.player.x + 500, y: far.player.y, value: 1, t: 2, vx: 0, vy: 0 }); take(far, 'pulse'); assert.ok(far.shards[0].pulled); assert.equal(take(game(), 'scale').scale, true); assert.deepEqual(take(game(), 'hulk', { ship: 'phantom' }).found, ['phantom']);
});
test('los créditos se gastan en la pantalla de mejoras, a los precios que dice la lista', () => {
  const g = game(); g.credits = 500; g.pending = ['level']; openShop(g); assert.equal(rerollCost(g), N.reroll); reroll(g); assert.equal(rerollCost(g), N.reroll + N.rerollMore); assert.equal(g.credits, 500 - N.reroll);
  assert.equal(extraCost(g), N.extra); const paid = g.credits, first = g.offers.length; buy(g, 0); while (g.chain) buy(g, 0); assert.equal(g.credits, paid); assert.equal(g.state, 'shop'); assert.ok(first > 1); buy(g, g.offers.findIndex(o => !o.sold)); assert.equal(g.credits, paid - N.extra); assert.equal(extraCost(g), N.extra + N.extraMore);
  const poor = game(); poor.credits = N.extra - 1; poor.pending = ['level']; openShop(poor); buy(poor, 0); while (poor.chain) buy(poor, 0); assert.equal(poor.state, 'play');
});

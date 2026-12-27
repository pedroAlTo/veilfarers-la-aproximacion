// The weapon of each ship: tenth level, and what it does from the fifth.
import test from 'node:test'; import assert from 'node:assert/strict';
import { SHIPS, OWN, ELEMENTS, WEAPONS, POWER, MAX_LEVEL, OWN_TOP, ownOf, ownText, topOf } from '../src/data/index.js';
import { newGame, step, spawn, weaponStats, makeOffers, openShop, buy } from '../src/rules/game.js';
import { raise } from '../src/rules/fusions.js';
const quiet = o => { const g = newGame({ seed: 3, ...o }); g.pending = []; g.state = 'play'; g.foes = []; step(g, {}); g.foes = []; g.pending = []; g.state = 'play'; return g; };
// What the second fire alone takes from a crowd that holds for ever.
const dealt = (ship, level, secs = 12) => { const g = quiet({ ship }), id = ownOf(ship); g.weapons = { [id]: level }; g.evolved = {}; g.spent = {}; let n = 0; const dummies = []; for (let i = 0; i < 12; i++) { const f = spawn(g, 'scout', g.player.x + 60 + i * 9, g.player.y + (i % 3 - 1) * 14); f.hp = f.maxHp = 1e7; dummies.push(f); }
  for (let i = 0; i < secs * 60; i++) { g.pending = []; g.state = 'play'; g.spawnWait = 9; g.player.inv = 9; g.foes = dummies; dummies.forEach((f, j) => { f.x = g.player.x + (60 + j * 9) * g.player.dir; f.y = g.player.y + (j % 3 - 1) * 14; }); step(g, {}); n = Math.max(n, g.fx.filter(q => q.own).length); } return { hp: dummies.reduce((s, f) => s + 1e7 - f.hp, 0), n, g }; };
test('todas las naves tienen su arma, con su efecto y su color', () => { for (const id of Object.keys(SHIPS)) { const w = ownOf(id); assert.ok(w in SHIPS[id].start && OWN[w] && ELEMENTS[SHIPS[id].tone] && ownText(id).length > 20, id); assert.equal(topOf(id, w), OWN_TOP); assert.equal(topOf(id, Object.keys(WEAPONS).find(k => k !== w)), MAX_LEVEL); } });
test('el arma de la nave llega al nivel 20 y las demás se paran en el 10', () => {
  const g = quiet({}); g.weapons = { cannon: 1, laser: 1 }; const seen = []; for (let i = 0; i < 200; i++) { g.pending = ['level']; openShop(g); g.offers = makeOffers(g, 40); const k = g.offers.findIndex(o => o.kind === 'weapon' && (o.id === 'cannon' || o.id === 'laser')); if (k < 0) break; buy(g, k); while (g.chain) buy(g, 0); g.taken = false; g.state = 'play'; seen.push(g.weapons.cannon); } assert.equal(g.weapons.cannon, OWN_TOP); assert.equal(g.weapons.laser, MAX_LEVEL); assert.ok(weaponStats(g, 'cannon').dmg > WEAPONS.cannon.levels[9].dmg * 2);
  g.modules.haste = 1; assert.ok(makeOffers(g, 40).some(o => o.kind === 'evolution' && o.id === 'cannon'), 'por encima del 10 sigue pudiendo evolucionar');
  const e = quiet({}); e.weapons.cannon = 10; e.modules.haste = 10; e.evolved.cannon = 1; raise(e, 'evo_cannon', 19); assert.deepEqual([e.weapons.cannon, e.modules.haste], [20, 10]); });
test('antes del 10 no hace nada más; desde el 10, sí, y al 20 es mucho más fuerte', () => {
  const one = {}; for (const id of Object.keys(SHIPS)) one[ownOf(id)] ||= id; assert.equal(Object.keys(one).length, Object.keys(OWN).length);
  for (const [w, ship] of Object.entries(one)) { const a = dealt(ship, 8), b = dealt(ship, 10), c = dealt(ship, 20); assert.equal(a.g.timers.own, undefined, w); assert.ok(b.g.timers.own != null && b.hp > a.hp * 1.1, `${w} ${a.hp} ${b.hp}`); assert.ok(c.hp > b.hp * 2.2, `${w} ${b.hp} ${c.hp}`); assert.ok(c.n < 130, w + c.n); } });
test('cada color deja su huella', () => { const ship = tone => Object.keys(SHIPS).find(id => SHIPS[id].tone === tone && !SHIPS[id].evolved), mark = { cyan: 'slow', violet: 'hush', orange: 'burn', green: 'venom', rose: 'snag' }; for (const [tone, key] of Object.entries(mark)) { const { g } = dealt(ship(tone), 20, 4); assert.ok(g.foes.some(f => f[key] > 0), tone); } });
test('del nivel 1 al 20 hay un mundo, y cada dos niveles se nota sin que ninguno lo haga todo', () => {
  const one = {}; for (const id of Object.keys(SHIPS)) one[ownOf(id)] ||= id;
  for (const [w, ship] of Object.entries(one)) { const all = [8, 10, 12, 14, 16, 18, 20].map(n => dealt(ship, n, 8).hp); all.slice(1).forEach((v, i) => { assert.ok(v > all[i] * 1.12, `${w} ${i * 2 + 10}: ${all}`); }); assert.ok(all.at(-1) > all[0] * 6, `${w} ${all}`); }
});
test('un arma evolucionada pega unas cinco veces más al 20 que al 1', () => { const g = quiet({ ship: 'vanguard' }), d = n => { g.weapons.missile = MAX_LEVEL; g.evolved.missile = n; return weaponStats(g, 'missile').dmg * (1 + POWER * (n - 1)); }; assert.ok(d(20) > d(1) * 4.5 && d(20) < d(1) * 5.5); for (let i = 2; i <= 20; i++) assert.ok(d(i) > d(i - 1) * 1.07); });

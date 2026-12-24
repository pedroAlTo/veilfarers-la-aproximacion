// The way of a run: two portals after each boss, the secret rooms, how much harder each step is, and the Devourer.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, stats, strike, boss, target, home, depth, grade, PORTAL } from '../src/rules/game.js';
import { THEMES, STAGES, STAGE, SECRETS, FOES, DEVOURER, WAY, PERKS } from '../src/data/index.js';
import { choices, cross, depthsOf, bossLife, openPortals } from '../src/rules/routes.js';
import { LEGS, REGION_W, TILE, MAP_H, MID, flow, solidAt } from '../src/rules/world.js';
import { play } from './bot.js';
const quiet = o => { const g = newGame({ seed: 5, ...o }); g.pending = []; g.spawnWait = g.crateWait = g.eventWait = 1e9; return g; };
const run = (g, s, ask = {}, each) => { for (let i = 0; i < s * 60; i++) { g.pending = []; g.state = 'play'; g.player.inv = 9; each?.(g); step(g, ask); } };
const id = k => STAGES[k]?.id ?? k, by = (...names) => names.map(n => STAGE[n]);

test('cada región tiene su jefe, su hueco en el recorrido y sus textos', () => {
  for (const s of STAGES) { assert.ok(s.name && s.text, s.id); if (s.room) continue; if (s.lane) { assert.ok(FOES[s.boss].boss); continue; } assert.ok([s.boss].flat().every(k => FOES[k]?.boss), s.id); assert.ok(Object.keys(s.mix).every(k => FOES[k]), s.id); assert.ok(s.at?.length || s.needs, s.id); }
  assert.equal(new Set(STAGES.map(s => s.name)).size, STAGES.length); assert.deepEqual([...new Set([...STAGES.flatMap(s => s.boss || []), ...THEMES.map(t => t.boss)])].sort(), Object.keys(FOES).filter(k => FOES[k].boss).sort());
});
test('siempre se abren dos portales distintos que no repiten la región de la que se sale', () => {
  for (let seed = 1; seed < 60; seed++) { const g = quiet({ seed, known: { devourer: seed % 2 } }); for (let n = 1; n < LEGS - 2; n++) { const all = choices(g); assert.equal(all.length, 2); assert.notEqual(all[0].to, all[1].to); assert.ok(all.every(o => o.to !== g.route.at(-1)), g.route.join()); const win = all.some(o => o.to === 'win'); if (!home(g).room) assert.equal(win, depth(g) + 1 >= WAY, g.route.join()); if (!g.known?.devourer && !(seed % 2)) assert.ok(all.every(o => o.to !== STAGE.maw)); cross(g, all.find(o => o.to !== 'win' && (seed % 3 || !o.secret)) || all.find(o => o.to !== 'win')); assert.equal(g.here, n); assert.ok(!solidAt(g.world, g.player.x, g.player.y)); } }
});
test('ciertas combinaciones abren una sala secreta, y después sigue el camino', () => {
  for (const s of SECRETS) { const g = quiet({ route: by('threshold', ...s.path) }), hidden = choices(g).filter(o => o.secret); assert.equal(hidden.length, 1, s.path.join()); assert.equal(id(hidden[0].to), s.to); const before = depth(g); cross(g, hidden[0]); assert.ok(home(g).room); assert.equal(g.portals.length, 2); assert.ok(g.portals.every(o => o.to === 'win' || !STAGES[o.to].room)); cross(g, g.portals.find(o => o.to !== 'win')); assert.equal(depth(g), before + 1); }
  assert.ok(!choices(quiet({ route: by('threshold', 'belt') })).some(o => o.secret)); assert.deepEqual(depthsOf(by('threshold', 'graveyard', 'hollow', 'vault', 'forge')), [0, 1, 2, 3, 3]);
});
test('un portal pide quedarse dentro un momento, y no hay vuelta atrás', () => {
  const g = quiet(); g.beacons[0] = 3; openPortals(g); const o = g.portals[0], at = () => { g.player.x = o.x; g.player.y = o.y; }; run(g, PORTAL.wait + .1); at(); step(g, {}); assert.equal(g.here, 0); run(g, PORTAL.hold + .1, {}, q => { if (!q.here) at(); }); assert.equal(g.here, 1); assert.equal(g.route[1], o.to); assert.ok(solidAt(g.world, 100 * TILE, MID * TILE), 'lo de antes queda cerrado'); assert.ok(g.player.x > REGION_W * TILE);
});
test('cada paso es más duro que el anterior', () => { for (const k of ['kryx', 'colossus', 'quartz', 'heart']) for (let d = 1; d < 14; d++) assert.ok(bossLife(k, d) > bossLife(k, d - 1), k); const g = quiet({ route: [0, 1, 2, 3, 4, 5, 6] }); let last = -1; for (let i = 0; i < 7; i++) { g.here = i; assert.ok(grade(g) > last); last = grade(g); } });
test('en cada sala secreta se llega al premio y a los dos portales', () => {
  for (const s of STAGES.filter(q => q.room)) for (let seed = 1; seed < 12; seed++) { const g = quiet({ seed, route: [0, STAGE[s.id]] }), f = flow(g.world, Math.floor(g.player.x / TILE), MID, REGION_W, MAP_H), ok = o => f.dist[(Math.floor(o.y / TILE) - f.y0) * f.W + Math.floor(o.x / TILE) - f.x0] >= 0; assert.ok(g.portals.length === 2 && g.portals.every(ok), s.name); assert.ok(g.items.length > 0 && g.items.some(ok), s.name); }
});
test('las regiones y los jefes nuevos se pueden terminar', () => { for (const s of ['graveyard', 'hollow', 'forge', 'maw', 'temple', 'datavault']) { const o = play({ seed: 3, route: [0, STAGE[s]], limit: 1000, known: { devourer: 1 }, setup: g => { g.weapons = { cannon: 5, missile: 5, arc: 5 }; }, until: g => { g.player.inv = 9; g.player.hull = 90; return g.bossOf[1] === 2; } }); assert.equal(o.game.bossOf[1], 2, s); } });
test('el Devorador llega a los 30 minutos, y 10 más por cada región pasada', () => {
  const g = quiet(); assert.equal(g.doom, 1800); cross(g, { to: STAGE.belt }); assert.equal(g.doom, 2400); cross(g, { to: STAGE.vault, secret: true }); assert.equal(g.doom, 3000); cross(g, { to: STAGE.eater }); assert.equal(g.doom, 3000, 'salir de una sala secreta no suma');
  const h = quiet({ perks: { trail: PERKS.trail.max } }); cross(h, { to: STAGE.belt }); assert.equal(h.doom, 1800 + 600 + 60 * PERKS.trail.max); h.time = h.doom - 30; run(h, .1); assert.ok(h.woken && !h.beast); cross(h, { to: STAGE.eater }); assert.ok(!h.woken, 'pasar de región lo despista'); h.time = h.doom + 1; run(h, .1); assert.equal(h.beast?.kind, 'devourer'); const due = h.doom; cross(h, { to: STAGE.storm }); assert.equal(h.doom, due); assert.equal(h.beast, null); run(h, 7); assert.equal(h.beast?.kind, 'devourer', 'atraviesa el portal detrás de la nave');
});
test('al Devorador solo se le hace daño de verdad con la piel rota', () => {
  const meet = o => { const g = quiet(o); g.time = 1801; run(g, .1); return [g, g.beast]; }, [g, f] = meet(), hit = () => { const was = f.hp; strike(g, f, 1000, 'cannon'); return was - f.hp; }; const shut = hit(); f.open = 5; assert.ok(hit() > shut * 5); f.open = 0; f.crack = 0; for (let i = 0; i < 40 && !(f.open > 0); i++) strike(g, f, 1, 'dark'); assert.ok(f.open > 0); assert.equal(f.crack, 0); const was = f.hp; f.open = 0; run(g, 5); assert.ok(f.hp > was, 'cerrado, se cura');
});
test('matarlo cuenta, abre The Maw y da su premio', () => {
  const g = quiet(); g.time = 1801; run(g, .1); const f = g.beast; f.open = 5; f.hp = 1; g.player.hull = 10; let told = false; strike(g, f, 50, 'cannon'); told = g.events.some(e => e.type === 'slain'); assert.ok(told && g.slain && !g.beast); assert.equal(g.player.hull, stats(g).hull); assert.ok(g.items.some(o => o.kind === 'jewel')); assert.ok(g.portals.some(o => o.to === STAGE.maw && o.torn)); run(g, 5); assert.equal(g.beast, null, 'no vuelve');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, buy, leaveShop, reroll, makeOffers, rollTier, spawn, hurt, stats, weaponStats, needFor, boss, extraCost, quota, trapState, target } from '../src/rules/game.js';
import { WEAPONS, MODULES, TIERS, MISSIONS, EVENTS, SHIPS, STAGES, LATE, FOES } from '../src/data/index.js';
import { createWorld, flow, arena, solidAt, LEGS, MID, TILE, MAP_W, MAP_H, CRACKED } from '../src/rules/world.js';
import { pickMissions } from '../src/rules/missions.js';
import { startEvent } from '../src/rules/events.js';
import { createLog } from '../src/rules/hangar.js';
import { play } from './bot.js';
const quiet = o => { const g = newGame(o); g.pending = []; g.spawnWait = g.crateWait = g.eventWait = 1e9; return g; };
const run = (g, s, ask = {}) => { for (let i = 0; i < s * 60 && g.state === 'play'; i++) step(g, ask); };

test('cada partida trae dos misiones por región y nunca dos iguales seguidas', () => { const seen = new Set(); for (let s = 1; s < 200; s++) { const g = newGame({ seed: s }), l = g.plan; assert.equal(l.length, LEGS * 2); l.forEach((id, i) => { seen.add(id); assert.ok(MISSIONS[id]); assert.ok(!i || l[i - 1] !== id, l.join()); }); assert.ok(MISSIONS[l[0]].first, l[0]); } assert.equal(seen.size, Object.keys(MISSIONS).length); });
test('las once misiones se pueden terminar', () => { for (const id of Object.keys(MISSIONS)) { let done = false; play({ seed: 5, stage: 1, limit: 600, missions: Array(8).fill(id), until: g => { g.player.inv = 9; g.player.hull = 90; return done ||= g.round[1] > 0; } }); assert.ok(done, id); } });
test('todos los sucesos empiezan, terminan y devuelven la calma', () => { for (const id of Object.keys(EVENTS)) for (const stage of [0, 3]) { const g = newGame({ stage }); g.eventWait = 1e9; g.pending = []; startEvent(g, id); assert.equal(g.event.id, id); let calm = false; for (let i = 0; i < (EVENTS[id].life + 25) * 60 && !calm; i++) { g.player.inv = 9; g.pending = []; g.state = 'play'; step(g, { y: Math.sin(i / 40) }); calm = !g.event; } assert.ok(calm, id); } });
test('las naves se desbloquean con lo hecho en todas las partidas', () => { let saved = null; const log = createLog(() => saved, v => { saved = v; }); assert.deepEqual(Object.keys(SHIPS).filter(log.open), ['vanguard', 'skarrh']); assert.deepEqual(log.add('done_escort', 1), []); assert.deepEqual(log.progress('bulwark'), [1, 2]); assert.deepEqual(log.add('done_escort', 1), ['bulwark']); assert.deepEqual(log.add('boss0', 1), ['bastion']); assert.ok(createLog(() => saved, () => {}).open('bulwark')); assert.ok(!createLog(() => '{roto', () => {}).open('bulwark')); });
test('la horda crece dentro de cada región, con respiros', () => { for (let stage = 0; stage < 4; stage++) { const g = quiet({ stage }), at = s => { g.stay = s; return quota(g); }; assert.ok(at(145) > at(10) * 2, STAGES[stage].name); assert.ok(at(85) < at(80) * .6); } });
test('quien se queda demasiado es perseguido por el Segador, que no muere', () => { const g = newGame(); g.eventWait = 1e9; g.pending = []; g.stay = LATE; for (let i = 0; i < 60; i++) { g.player.inv = 9; g.pending = []; g.state = 'play'; step(g, {}); } const k = g.foes.find(f => f.kind === 'keeper'); assert.ok(k); g.weapons = { cannon: 5 }; for (let i = 0; i < 600; i++) { g.player.inv = 9; g.pending = []; g.state = 'play'; step(g, {}); } assert.ok(!k.gone); });
test('las trampas avisan antes de quemar', () => { const g = quiet(), t = g.world.traps[0]; assert.ok(t); let warned = false, on = false, last = 0; for (let i = 0; i < 600; i++) { g.time += 1 / 60; const [s] = trapState(g, t); if (s === 2 && last !== 2 && i > 60) { assert.equal(last, 1); on = true; } if (s === 1) warned = true; last = s; } assert.ok(warned && on); });

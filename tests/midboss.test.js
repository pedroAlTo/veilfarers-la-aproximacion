// The ships of the middle: two for each place, that wait on the way of its side-scrolling stage and roam its region, with the dance and the attacks of their author.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { MID, MIDS, MID_FOES, midsOf, FOES, SHIPS, STAGES, STAGE, THEMES, SCRIPT, LANE } from '../src/data/index.js';
import { newGame, step, spawn, strike } from '../src/rules/game.js';
import { X0, CY } from '../src/rules/lane.js';
import { rig, TURN, WARN, GO, OPEN } from '../src/rules/mid-pose.js';
import { events } from '../src/rules/mid-acts.js';
import { spotOf, felt, meetsMid, harm } from '../src/rules/midboss.js';
import { TILE, solidAt, boxHits } from '../src/rules/world.js';
import { trial, PLAN, MIDDLES } from '../src/rules/trial.js';
const all = Object.values(MIDS), run = (g, n, each = () => {}, ask = {}) => { for (let i = 0; i < n; i++) { g.pending = []; g.player.hull = 100; if (g.lane) g.lane.lives = 3; step(g, ask); each(g); g.events.length = 0; } };
const meet = (s, where, seed = 5) => trial({ ...PLAN(), boss: s.id, where, safe: 1 }, { seed }), mine = (g, s) => g.foes.find(f => f.kind === s.id && f.mid);

test('son veinticuatro, dos por lugar, cada una con sus piezas, y ningún nombre se repite', () => {
  assert.equal(all.length, 24); const names = [...Object.entries(FOES).filter(([k]) => !MID_FOES[k]).flatMap(([, f]) => [f.name, f.boss]), ...Object.values(SHIPS).map(s => s.name.replace(/^VF-\S+ /, ''))]; assert.equal(new Set(all.map(s => s.name)).size, 24); for (const s of all) assert.ok(!names.includes(s.name), s.name);
  for (const t of THEMES) assert.equal(midsOf(t.art).length, 2, t.id); for (const s of all) { assert.ok(existsSync(new URL(`../src/art/giants/${s.id.replace('mid', 'mid-')}.webp`, import.meta.url)), s.id); assert.ok(existsSync(new URL(`../src/art/previews/${s.id}.webp`, import.meta.url)), s.id); assert.equal(s.parts.length, 3); }
});
test('cada una anda por una región, la de su lugar, y ninguna echó a quien ya estaba', () => {
  for (const s of all) { const at = STAGES.filter(q => q.elites?.includes(s.id)); assert.ok(at.length, s.id); assert.ok(at.some(q => q.id === THEMES.find(t => midsOf(t.art).includes(s.id)).place), s.id); } for (const q of STAGES) if (q.elites?.some(id => MID_FOES[id])) assert.ok(q.elites.some(id => !MID_FOES[id]), q.id); for (const id of ['vault', 'hour', 'cradle', 'throat']) assert.ok(!STAGES.find(q => q.id === id).elites.some(k => MID_FOES[k]), id);
});
test('avisa antes de atacar, ataca, y solo después abre su punto débil', () => {
  for (const s of all) { const at = t => rig(s, t), hits = t => events(s, at(t), at).filter(e => e.hit > 0).length; assert.equal(at(.5).U, 0, s.name); assert.ok(at(OPEN + .5).U > .4, s.name); let first = 0; for (let t = 0; t < TURN && !first; t += .05) if (hits(t)) first = t; assert.ok(first > WARN + .5, `${s.name} ${first}`); let warned = 0; for (let t = WARN; t < GO; t += .05) warned = Math.max(warned, at(t).Q); assert.ok(warned > .5, s.name); }
});
test('en la lateral hay dos, paran la corriente mientras están, y no hay nada más donde esperan', () => {
  assert.deepEqual(SCRIPT.filter(s => ['first', 'second'].includes(s.who)).map(s => s.at), LANE.mid.from);
  for (const t of THEMES) { const g = newGame({ seed: 9, route: [0, STAGE.slipstream], theme: t.id }); for (const at of LANE.mid.from) { const x = X0 + at * TILE; assert.ok(!g.world.machines.some(m => m.x > x - 420 && m.x < x + 60), `${t.id} ${at}`); } }
  for (const s of all) { const g = meet(s, 0), L = g.lane; let f = null, far = 0, was = 0; run(g, 60 * 6, () => { f ||= mine(g, s); if (f) { was ||= L.x; far = L.x - was; } }); assert.ok(f, s.name); assert.ok(far < LANE.speed * 6 * .45, `${s.name}: ${far}`); assert.ok(Math.abs(f.y - CY) < 250); }
});
test('ninguna se queda para siempre: tras sus turnos se va sola, y la fase sigue', () => {
  const s = MIDS[2], g = meet(s, 0), L = g.lane; let f = null, gone = 0; run(g, 60 * 80, () => { f ||= mine(g, s); if (f?.gone && !gone) gone = g.lane.x; }); assert.ok(gone, 'se fue'); assert.ok(f.hp > 0 && f.mid.turns >= MID.turns); assert.ok(L.x > gone + 200 || L.boss);
});
test('el casco aguanta casi todo; el punto débil, abierto y tocado, no', () => {
  for (const where of [0, 1]) { const s = MIDS[7], g = meet(s, where); let f = null, open = 0, shut = 0; run(g, 60 * 12, () => { f = mine(g, s); if (!f || !f.mid.pose) return; const [x, y] = spotOf(f), q = { x, y, r: 3 }; if (f.mid.pose.U > .6) { open = felt(f, q); assert.ok(f.mid.lit > 0); assert.equal(felt(f, { x, y: y + 70, r: 3 }), MID.skin); } else if (f.mid.pose.U === 0) shut = felt(f, q); }); assert.equal(open, MID.core); assert.equal(shut, MID.skin); assert.ok(meetsMid(f, f.x, f.y, 4) && !meetsMid(f, f.x + 200, f.y, 4)); }
});
test('en su región nunca se mete en una pared, ni ella ni lo que lanza', () => {
  for (const s of all) for (const seed of [3, 8]) { const g = meet(s, 1, seed); let turns = 0, t = 0; run(g, 60 * 24, () => { t += 1 / 60; const f = mine(g, s); if (!f) return; turns = Math.max(turns, f.mid.turns); assert.ok(!solidAt(g.world, f.x, f.y), `${s.name} ${seed} ${f.mid.clock}`); for (const o of f.mid.acts) if (o.fly && o.hit > 0) assert.ok(!solidAt(g.world, o.x, o.y), `${s.name}: ${o.kind}`); }, { x: Math.cos(t), y: Math.sin(t * 1.3) }); assert.ok(turns > 0, `${s.name} ${seed}`); }
});
test('hace daño a quien no se mueve de donde apunta, y la mayoría de sitios quedan a salvo', () => {
  let touched = 0; for (const s of all) { const g = meet(s, 0); let hit = false, worst = 0; const p = g.player; run(g, 60 * 16, () => { const f = mine(g, s); if (!f || f.mid.off) return; let bad = 0, n = 0; for (let x = -400; x < 100; x += 25) for (let y = -120; y <= 120; y += 20) { n++; if (f.mid.acts.some(o => harm(o, g.lane.x + x, CY + y) >= 0)) bad++; } if (bad) hit = true; worst = Math.max(worst, bad / n); p.inv = 9; }); assert.ok(worst < .4, `${s.name} ${worst.toFixed(2)}`); touched += hit; } assert.equal(touched, 24);
});
test('al caer deja su premio y limpia sus ataques; y no aparecen dos emboscadas a la vez', () => {
  const s = MIDS[11], g = meet(s, 1); run(g, 200); const f = mine(g, s), n = g.kills; f.hp = 1; g.blow = null; strike(g, f, 1e4); assert.ok(f.gone && g.kills > n); run(g, 5); assert.ok(!mine(g, s) || mine(g, s) !== f);
  const h = newGame({ seed: 3, route: [STAGE.belt] }), p = h.player; spawn(h, midsOf('02')[0], p.x + 200, p.y); let ambushes = 0; for (let k = 0; k < 6; k++) { h.fear = 1e3; run(h, 30, () => { ambushes += h.events.filter(e => e.type === 'ambush').length; }); } assert.ok(ambushes > 0); assert.equal(h.foes.filter(q => FOES[q.kind].mid && !q.asleep && !q.gone).length <= 1, true);
});
test('el modo desarrollador las tiene todas, en su lateral y en su región', () => {
  assert.deepEqual(MIDDLES.map(r => r.kind), all.map(s => s.id)); for (const r of MIDDLES) { const lane = trial({ ...PLAN(), boss: r.kind, safe: 1 }, { seed: 4 }), map = trial({ ...PLAN(), boss: r.kind, where: 1, safe: 1 }, { seed: 4 }); assert.equal(lane.lane.theme.id, r.theme); assert.ok(!map.lane && map.route[map.here] === r.region); const f = map.foes.find(q => q.kind === r.kind && !q.asleep); assert.ok(f && !boxHits(map.world, f.x, f.y, 14, 14), r.name); run(lane, 200); assert.ok(mine(lane, MIDS[r.mid]), r.name); }
});

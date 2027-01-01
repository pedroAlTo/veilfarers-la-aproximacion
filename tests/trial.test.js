// The tests of the author: they start in front of whoever is asked for, with what is asked for, and leave no trace.
import test from 'node:test';
import assert from 'node:assert/strict';
import { RIVALS, PHASES, STARTS, PLAN, trial, draft, threatAt, summon } from '../src/rules/trial.js';
import { step, boss, stats, newGame, clock } from '../src/rules/game.js';
import { levelOf } from '../src/rules/fusions.js';
import { createLog } from '../src/rules/hangar.js';
import { FOES, FUSIONS, WEAPONS, SHIPS, STAGES, THEMES, DEEP, SCRIPT, LANE } from '../src/data/index.js';
const run = (g, n) => { for (let i = 0; i < n; i++) { g.pending = []; step(g, {}); } };
test('están todos los jefes, y cada uno aparece enseguida', () => {
  assert.deepEqual(RIVALS.filter(r => r.kind && !r.holds).map(r => r.kind).sort(), Object.keys(FOES).filter(k => FOES[k].boss && !FOES[k].idle).concat('devourer').sort());
  for (const [i, { kind, holds }] of RIVALS.entries()) { const g = trial({ ...PLAN(), boss: kind, safe: 1, depth: i % 4 }, { seed: i + 3 }); run(g, 120); assert.equal(g.state, 'play', kind); if (kind === 'devourer') assert.ok(g.beast); else if (holds) assert.ok(g.world.secrets.some(s => s.holds === holds) && !boss(g), kind); else if (kind) assert.equal(boss(g)?.kind, kind); else assert.ok(!boss(g) && g.beacons[g.here] === 0); }
});
test('están todas las fases, laterales y normales, y cada una empieza por donde se le pide', () => {
  assert.deepEqual(PHASES.filter(r => r.theme).map(r => r.theme), [...THEMES.map(t => t.id), DEEP.id]); assert.equal(PHASES.filter(r => !r.theme).length, STAGES.filter(s => !s.lane).length); assert.equal(new Set([...PHASES, ...RIVALS].map(r => r.kind)).size, PHASES.length + RIVALS.length);
  for (const [i, r] of PHASES.entries()) { const g = trial({ ...PLAN(), boss: r.kind, safe: 1, depth: i % 3 }, { seed: i + 2 }); assert.equal(g.route[g.here], r.stage); run(g, 120); assert.equal(g.state, 'play', r.kind); assert.ok(!boss(g), r.kind); assert.equal(!!g.lane, !!r.theme); if (g.lane) { assert.equal(g.lane.theme.id || g.lane.theme.art, r.theme); assert.ok(g.lane.scroll > 0); } }
  const at = start => { const g = trial({ ...PLAN(), boss: 'lane-05', start, safe: 1 }); const x = g.lane.x, next = g.lane.next; run(g, 60); assert.ok(g.lane.x > x && !g.lane.boss && g.items.every(o => o.still)); if (start) assert.ok(g.foes.length < 12, `${start}: ${g.foes.length}`); return [x, next]; }, all = STARTS.map((_, i) => at(i)); for (let i = 1; i < 4; i++) assert.ok(all[i][0] > all[i - 1][0] + 2000 && all[i][1] > all[i - 1][1]);
});
test('lleva lo que se le pide, con las piezas de cada evolución', () => {
  for (const id of Object.keys(FUSIONS)) { const g = trial({ ...PLAN(), gear: { ...PLAN().gear, fused: { [id]: 3 } } }); assert.equal(levelOf(g, id), 3, id); for (const m of FUSIONS[id].of) assert.ok(levelOf(g, m) > 0, `${id}: ${m}`); assert.ok(Number.isFinite(stats(g).damage)); }
  for (const id of Object.keys(WEAPONS).filter(w => WEAPONS[w].evolution)) assert.equal(trial({ ...PLAN(), gear: { ...PLAN().gear, evolved: { [id]: 4 } } }).evolved[id], 4, id);
  for (const ship of ['vanguard', 'claw', 'obelisk'].filter(s => SHIPS[s])) { const plan = { ...PLAN(), ship, depth: 5, level: 60, minute: 40 }; plan.gear = draft(plan); assert.ok(Object.keys(plan.gear.weapons).length > 1); const g = trial(plan); assert.equal(g.level, 60); assert.equal(g.threat, threatAt(plan)); assert.equal(g.player.hull, stats(g).hull); run(g, 60); }
});
test('el reloj del Devorador: apagado, normal, a un minuto o completo', () => {
  const at = hunt => { const g = trial({ ...PLAN(), hunt, safe: 1 }); run(g, 90); return g; }; assert.ok(at(0).slain); assert.ok(!at(1).woken); assert.ok(at(2).woken && !at(2).beast); assert.ok(at(3).beast); const g = at(0); summon(g); run(g, 2); assert.ok(g.beast);
});
test('quien no puede morir recibe los golpes y sigue; y nada queda apuntado', () => {
  const g = trial({ ...PLAN(), boss: 'goliath', depth: 6, minute: 60, safe: 1 }); let hits = 0; for (let i = 0; i < 60 * 40; i++) { g.pending = []; step(g, {}); hits += g.events.some(e => e.type === 'hull'); assert.notEqual(g.state, 'over'); } assert.ok(hits > 3);
  let kept = 0; const log = createLog(() => '{}', () => { kept++; }); log.trial = true; assert.deepEqual([log.add('wins', 9), log.meet(g), log.deeds(g)], [[], [], []]); assert.equal(kept + log.totals.wins, 0); log.trial = false; log.add('wins', 1); assert.equal(log.totals.wins, 1);
});
test('la amenaza no retrocede en el Slipstream, y al final de una partida larga se dispara', () => {
  const threat = min => threatAt({ minute: min, depth: 8 }); assert.ok(threat(54) >= 50 && threat(54) <= 60, threat(54)); assert.equal(threatAt({ minute: 12, depth: 2 }), 1 + Math.floor((720 * .45 + 144) * .75 / 45));
  const g = newGame({ seed: 3, route: [0, 16] }); g.pending = []; const was = clock(g); for (let i = 0; i < 1200; i++) { g.pending = []; step(g, {}); } assert.ok(g.lane && Math.abs(clock(g) - was) < 1e-6);
});
test('cada fase tiene su captura en la pantalla de Developer', async () => { const { existsSync } = await import('node:fs'); for (const r of PHASES) assert.ok(existsSync(new URL(`../src/art/previews/${r.kind}.webp`, import.meta.url)), r.kind); });

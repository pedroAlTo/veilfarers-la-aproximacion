// What Tikka sells in the story, and what has been bought there. It is written with the rest of what is kept between games (rules/hangar.js), and only the story reads it.
import { BENCH, BENCH_RISE, ARMS_COST, WEAPONS, tierOf } from '../data/index.js';
import { stats } from './game.js';
export const ADVANCED = Object.keys(WEAPONS).filter(id => WEAPONS[id].tier > 1);
export const BENCH_KEYS = ['tokens', ...Object.keys(BENCH).map(id => 'bench_' + id), ...ADVANCED.map(id => 'arm_' + id)];
// `log`: the totals; `keep`: writes them down. A weapon is 1 when it has been bought and 2 once it has been offered on board.
export function createBench(log, keep) {
  const level = id => log['bench_' + id] || 0, arms = n => ADVANCED.filter(id => log['arm_' + id] && (!n || log['arm_' + id] === n));
  const cost = id => id in BENCH ? level(id) < BENCH[id][0] ? Math.round(BENCH[id][1] * (1 + BENCH_RISE * level(id))) : 0 : log['arm_' + id] ? 0 : ARMS_COST[WEAPONS[id].tier];
  return {
    level, cost, get tokens() { return log.tokens; }, earn(n) { log.tokens += n; keep(); }, get opened() { return arms(); }, get due() { return arms(1); }, shown(id) { if (log['arm_' + id] === 1) { log['arm_' + id] = 2; keep(); } },
    // What is for sale: the upgrades, and the weapons that neither the other modes nor the bench have opened yet.
    ware: reach => [Object.keys(BENCH), ADVANCED.filter(id => WEAPONS[id].tier > tierOf(reach))],
    buy(id) { const c = cost(id); if (!c || log.tokens < c) return false; log.tokens -= c; if (id in BENCH) log['bench_' + id]++; else log['arm_' + id] = 1; keep(); return true; },
    get bought() { return Object.keys(BENCH).reduce((n, id) => n + level(id), 0) + arms().length; },
    // The levels of the two workshops together.
    perks: base => ({ ...base, ...Object.fromEntries(Object.keys(BENCH).map(id => [id, (base[id] || 0) + level(id)])) }),
  };
}
// What a run of the story takes from the bench. `how.bench`: { tokens, opened, due }.
export const supply = (g, how = {}) => Object.assign(g, { tokens: 0, opened: [], due: [], ...how.bench });
// The same with the run already on its way: the new hull and cells come full.
export function refit(g, how) { const was = stats(g), p = g.player; g.perks = how.perks; supply(g, how); const now = stats(g); p.hull += Math.max(0, now.hull - was.hull); p.charges += Math.max(0, now.charges - was.charges); return g; }

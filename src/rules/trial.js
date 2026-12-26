// The trials of the author: a run that starts where and how it is asked to, in front of a boss or with the Devourer already here.
// Nothing of it counts for the records (rules/hangar.js, `trial`). Its screen is screens/developer.js.
import { STAGES, THEMES, FOES, SHIPS, WEAPONS, FUSIONS, PERKS, STAGE, SCRIPT, LANE, DEVOURER, THREAT, MAX_LEVEL, tierOf } from '../data/index.js';
import { newGame, stats, clock, openShop, buy, BEACONS, HOPE_MAX } from './game.js';
import { arena, TILE, MID } from './world.js';
import { X0, CY, worth } from './lane.js';
import { levelOf, spend, raise } from './fusions.js';

// Every boss once, in the first region that has it; those of the Slipstream, each with its stage.
export const RIVALS = [];
STAGES.forEach((s, stage) => { if (!s.lane) for (const kind of [s.boss || []].flat()) if (!RIVALS.some(r => r.kind === kind)) RIVALS.push({ kind, stage, name: FOES[kind].boss, place: s.name }); });
for (const t of THEMES) RIVALS.push({ kind: t.boss, stage: STAGE.slipstream, theme: t.art, name: FOES[t.boss].boss, place: 'Slipstream' });
RIVALS.push({ kind: 'devourer', stage: STAGE.belt, name: 'The Devourer', place: 'It comes at once' }, { kind: '', stage: STAGE.belt, name: 'No boss', place: 'The start of a region' });

export const HUNTS = ['Off', 'Normal', '1 minute left', 'Full: it comes'], WORKS = ['Nothing', 'Yours', 'Everything'], NOTHING = () => ({ weapons: {}, modules: {}, evolved: {}, fused: {}, amps: {}, power: {} });
export const PLAN = () => ({ boss: 'bastion', ship: 'vanguard', depth: 0, minute: 0, level: 1, work: 1, hunt: 0, safe: 0, gun: 'focus', guns: 1, missile: '', missiles: 1, gear: NOTHING() });

// Something on board, with everything that it is made of.
function fit(g, id) {
  const evo = id.startsWith('evo_') && id.slice(4); if (levelOf(g, id) >= MAX_LEVEL || (evo || FUSIONS[id]) && levelOf(g, id)) return;
  if (evo) { fit(g, evo); fit(g, WEAPONS[evo].needs); g.evolved[evo] = 1; spend(g, id); } else if (FUSIONS[id]) { FUSIONS[id].of.forEach(m => fit(g, m)); g.fused[id] = 1; spend(g, id); } else (WEAPONS[id] ? g.weapons : g.modules)[id] = MAX_LEVEL;
}
export function equip(g, gear) {
  for (const k of ['weapons', 'modules']) for (const [id, n] of Object.entries(gear[k])) g[k][id] = Math.max(n, g[k][id] || 0); Object.assign(g.amps, gear.amps); Object.assign(g.power, gear.power);
  const up = (id, n) => { fit(g, id); const was = levelOf(g, id), evo = id.startsWith('evo_'); if (n > was) { (evo ? g.evolved : g.fused)[evo ? id.slice(4) : id] = n; raise(g, id, n - was); } };
  for (const [id, n] of Object.entries(gear.evolved)) up('evo_' + id, n); for (const [id, n] of Object.entries(gear.fused)) up(id, n);
}
const works = (plan, perks) => [{}, perks, Object.fromEntries(Object.entries(PERKS).map(([id, p]) => [id, p.max]))][plan.work] || {}, rival = plan => RIVALS.find(r => r.kind === plan.boss) || RIVALS[0], before = n => Array.from({ length: n }, (_, i) => i ? 1 + (i - 1) % 3 : 0);

export function trial(plan, { seed = 7, perks = {}, found = [], hard = false } = {}) {
  const r = rival(plan), lane = STAGES[r.stage].lane, g = newGame({ seed, route: [...before(plan.depth + (lane ? 1 : 0)), r.stage], theme: r.theme, ship: plan.ship, perks: works(plan, perks), found, hard, known: { devourer: 1, reach: plan.depth + 1 } }), p = g.player;
  g.time = plan.minute * 60; g.head = 0; g.pending = []; g.level = plan.level; g.tier = Math.max(g.tier, tierOf(plan.depth + 1)); g.events.length = 0; g.safe = !!plan.safe; g.hope = HOPE_MAX; equip(g, plan.gear); g.threat = threatOf(g);
  const s = stats(g); p.hull = s.hull; p.charges = s.charges; const hunt = r.kind === 'devourer' ? 3 : plan.hunt; g.slain = !hunt; if (hunt) g.doom = [0, Math.max(g.time + DEVOURER.warn + 1, DEVOURER.at + DEVOURER.extra * plan.depth), g.time + DEVOURER.warn, g.time][hunt]; if (hunt === 3) g.woken = true;
  if (lane) { const L = g.lane; g.world.growths.length = 0; Object.assign(L, { x: X0 + LANE.stop * TILE, next: SCRIPT.length, scroll: 0, guard: worth(g).hits, gun: plan.gun, arms: { [plan.gun]: plan.guns, ...(plan.missile ? { [plan.missile]: plan.missiles } : {}) } }); p.x = L.x - g.view.w * .55; p.y = CY; }
  else if (r.kind && r.kind !== 'devourer') { const a = arena(g.here); g.want = r.kind; g.round[g.here] = 1; g.beacons[g.here] = BEACONS; p.x = a.x0 + 72; p.y = MID * TILE; }
  return g;
}
export const threatOf = g => 1 + Math.floor(clock(g) / THREAT);
// The threat that a plan gives, to show it before starting.
export const threatAt = plan => threatOf({ time: plan.minute * 60, away: 0, head: 0, here: 0, depths: [plan.depth] });
// The Devourer, now, whatever was left.
export function summon(g) { if (g.beast) return; g.slain = false; g.woken = true; g.doom = g.time; }
// What a ship of that level could carry: it goes up one by one with the offers of the game, evolving whenever it can.
export function draft(plan, { seed = 7, perks = {} } = {}) {
  const g = newGame({ seed, route: before(plan.depth + 1), ship: plan.ship, perks: works(plan, perks), known: { reach: plan.depth + 1 } }), worth = o => o.kind === 'evolution' || o.kind === 'fusion' && !o.from ? 20 : o.kind === 'aid' ? -1 : o.tier * 2 + Math.min(4, o.from || 0) + g.rng() * 3;
  for (let i = 1; i < plan.level; i++) { g.pending = ['level']; g.state = 'play'; openShop(g); if (!g.offers) continue; const best = g.offers.map(worth); buy(g, best.indexOf(Math.max(...best))); }
  const own = SHIPS[plan.ship].evolved, gear = NOTHING(); for (const k of Object.keys(gear)) gear[k] = { ...g[k] }; if (own && gear.evolved[own] === 1) delete gear.evolved[own]; return gear;
}

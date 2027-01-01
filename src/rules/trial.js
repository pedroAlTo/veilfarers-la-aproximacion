// The trials of the author: a run that starts where and how it is asked to, in front of a boss or with the Devourer already here.
// Nothing of it counts for the records (rules/hangar.js, `trial`). Its screen is screens/developer.js.
import { MIDS, midsOf, STAGES, THEMES, DEEP, FOES, SHIPS, WEAPONS, FUSIONS, PERKS, STAGE, SCRIPT, LANE, DEVOURER, THREAT, MAX_LEVEL, tierOf } from '../data/index.js';
import { spawn, settle, newGame, stats, clock, openShop, buy, BEACONS, HOPE_MAX } from './game.js';
import { boxHits, arena, TILE, MID, MAP_W, buildRegion, wipe } from './world.js';
import { arrive } from './routes.js';
import { X0, CY, worth } from './lane.js';
import { levelOf, spend, raise } from './fusions.js';
import { blind } from './burrows.js';

// Every boss once, in the first region that has it; those of the Slipstream, each with its stage.
export const RIVALS = [];
STAGES.forEach((s, stage) => { if (!s.lane) for (const kind of [s.boss || []].flat()) if (!RIVALS.some(r => r.kind === kind)) RIVALS.push({ kind, stage, name: FOES[kind].boss, place: s.name }); });
for (const t of THEMES) RIVALS.push({ kind: t.boss, stage: STAGE.slipstream, theme: t.id, side: true, name: FOES[t.boss].boss, place: t.name });
RIVALS.push({ kind: 'devourer', stage: STAGE.belt, name: 'The Devourer', place: 'It comes at once' }, { kind: '', stage: STAGE.belt, name: 'No boss', place: 'The start of a region' });

// A secret room of each kind, in front of the wall that hides it; that wall shows its cracks, but for the last one.
for (const [holds, name, more] of [['chest', 'Secret rooms: chests'], ['ship', 'Secret rooms: a ship'], ['portal', 'Secret rooms: a portal'], ['boss', 'Secret rooms: a boss'], ['throat', 'Secret rooms: The Long Throat', { stage: STAGE.eater }], ['chest', 'Secret rooms: a wall that looks whole', { kind: 'secret-blind', blind: true }]]) RIVALS.push({ kind: 'secret-' + holds, holds, stage: STAGE.belt, name, place: 'In front of the wall', ...more });

// The ships of the middle (data/midbosses.js), each in its side-scrolling stage or, when the plan says so (`where`), in its region.
export const MIDDLES = Object.values(MIDS).map(s => { const t = THEMES.find(t => midsOf(t.art).includes(s.id)), stage = STAGES.findIndex(q => q.elites?.includes(s.id)); return { kind: s.id, mid: s.n, theme: t.id, stage: STAGE.slipstream, region: stage, name: s.name, place: t.name }; }), WHERE = ['Side stage', 'Region'];

// Every stage, from its start: the side-scrolling ones, each with its look, and the regions of the map. `kind` is only its name in a plan.
export const PHASES = [...[...THEMES, DEEP].map(t => ({ kind: 'lane-' + t.id, phase: true, face: t.boss, stage: STAGE.slipstream, theme: t.id, name: t.name, place: FOES[t.boss].boss })), ...STAGES.flatMap((s, stage) => s.lane ? [] : [{ kind: 'region-' + s.id, phase: true, face: [s.boss || []].flat()[0], stage, name: s.name, place: s.room ? 'Secret region' : 'Region' }])];
// Where a side-scrolling stage begins, in parts of the way to its boss.
export const STARTS = [['The start', 0], ['A quarter in', .25], ['Halfway', .5], ['Three quarters in', .75]];

export const HUNTS = ['Off', 'Normal', '1 minute left', 'Full: it comes'], WORKS = ['Nothing', 'Yours', 'Everything'], NOTHING = () => ({ weapons: {}, modules: {}, evolved: {}, fused: {}, amps: {}, power: {} });
export const PLAN = () => ({ boss: 'bastion', where: 0, start: 0, ship: 'vanguard', depth: 0, minute: 0, level: 1, dare: 0, work: 1, hunt: 0, safe: 0, gun: 'focus', guns: 1, missile: '', missiles: 1, gear: NOTHING() });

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
export { rival };
const works = (plan, perks) => [{}, perks, Object.fromEntries(Object.entries(PERKS).map(([id, p]) => [id, p.max]))][plan.work] || {}, rival = plan => { const r = [...RIVALS, ...MIDDLES, ...PHASES].find(r => r.kind === plan.boss) || RIVALS[0]; return r.mid && plan.where ? { ...r, theme: undefined, stage: r.region, place: STAGES[r.region].name } : r; }, before = n => Array.from({ length: n }, (_, i) => i ? 1 + (i - 1) % 3 : 0);

export function trial(plan, { seed = 7, perks = {}, found = [] } = {}) {
  const r = rival(plan), lane = STAGES[r.stage].lane, g = newGame({ seed, route: [...before(plan.depth + (lane ? 1 : 0)), r.stage], theme: r.theme, ship: plan.ship, perks: works(plan, perks), found, dare: plan.dare || 0, known: { devourer: 1, reach: plan.depth + 1 } }), p = g.player;
  g.time = plan.minute * 60; g.head = 0; g.pending = []; g.level = plan.level; g.tier = Math.max(g.tier, tierOf(plan.depth + 1)); g.events.length = 0; g.safe = !!plan.safe; g.hope = HOPE_MAX; equip(g, plan.gear); g.threat = threatOf(g);
  const s = stats(g); p.hull = s.hull; p.charges = s.charges; const hunt = r.kind === 'devourer' ? 3 : plan.hunt; g.slain = !hunt; if (hunt) g.doom = [0, Math.max(g.time + DEVOURER.warn + 1, DEVOURER.at + DEVOURER.extra * plan.depth), g.time + DEVOURER.warn, g.time][hunt]; if (hunt === 3) g.woken = true;
  if (lane) {
    const L = g.lane, w = g.world, late = SCRIPT.findIndex(s => s.at === LANE.mid.from[(r.mid + 1) % 2]), x = r.mid ? X0 + SCRIPT[late].at * TILE - g.view.w - 60 : r.phase ? L.x + (X0 + LANE.stop * TILE - L.x) * (STARTS[plan.start] || STARTS[0])[1] : X0 + LANE.stop * TILE, edge = x + g.view.w; if (r.mid) { w.machines = w.machines.filter(m => m.x > edge); w.growths = w.growths.filter(at => at > edge); } else if (!r.phase) w.growths.length = 0; else if (plan.start) { w.machines = w.machines.filter(m => m.x > edge); w.growths = w.growths.filter(at => at > edge); }
    Object.assign(L, { x, ...(r.mid ? { next: late } : r.phase ? { next: plan.start ? SCRIPT.findIndex(s => X0 + s.at * TILE > edge) : 0 } : { next: SCRIPT.length, scroll: 0 }), guard: worth(g).hits, gun: plan.gun, arms: { [plan.gun]: plan.guns, ...(plan.missile ? { [plan.missile]: plan.missiles } : {}) } }); p.x = L.x - g.view.w * .55; p.y = CY;
  }
  else if (r.mid) near(g, r.kind);
  else if (r.holds) buried(g, r);
  else if (r.kind && r.kind !== 'devourer' && !r.phase) { const a = arena(g.here); g.want = r.kind; g.round[g.here] = 1; g.beacons[g.here] = BEACONS; p.x = a.x0 + 72; p.y = MID * TILE; }
  return g;
}
// One of them, awake, in the nearest free place in front of the ship.
function near(g, kind) { const p = g.player; for (let r = 260; r > 60; r -= 20) for (let i = 0; i < 24; i++) { const a = (i % 2 ? -1 : 1) * Math.ceil(i / 2) * .26, x = p.x + Math.cos(a) * r, y = p.y + Math.sin(a) * r; if (!boxHits(g.world, x, y, 26, 26)) return spawn(g, kind, x, y); } return spawn(g, kind, p.x, p.y); }
// Builds the region again until it has that room, and leaves the ship before its wall.
function buried(g, { holds, blind: whole }) {
  const w = g.world, leg = g.here; for (let i = 0; i < 40; i++) { wipe(w, leg); w.seed = g.seed + i * 101; w.want = holds; buildRegion(w, leg, g.route[leg]); if (w.secrets.some(s => s.region === leg)) break; } w.want = null; g.foes.length = g.items.length = 0; settle(g, leg); arrive(g, leg);
  const s = w.secrets.find(s => s.region === leg && s.holds === holds); w.blind.clear(); if (whole) blind(w, s.rooms[0].plug); const i = s.rooms[0].plug[9]; Object.assign(g.player, { x: (i % MAP_W - 6) * TILE, y: (Math.floor(i / MAP_W) + .5) * TILE }); for (const f of g.foes) if (Math.hypot(f.x - g.player.x, f.y - g.player.y) < 260) f.gone = true;
}
export const threatOf = g => 1 + Math.floor(clock(g) / THREAT);
// The threat that a plan gives, to show it before starting.
export const threatAt = plan => threatOf({ time: plan.minute * 60, away: 0, head: 0, here: 0, dare: plan.dare || 0, depths: [plan.depth] });
// The Devourer, now, whatever was left.
export function summon(g) { if (g.beast) return; g.slain = false; g.woken = true; g.doom = g.time; }
// What a ship of that level could carry: it goes up one by one with the offers of the game, evolving whenever it can.
export function draft(plan, { seed = 7, perks = {} } = {}) {
  const g = newGame({ seed, route: before(plan.depth + 1), ship: plan.ship, perks: works(plan, perks), known: { reach: plan.depth + 1 } }), worth = o => o.kind === 'evolution' || o.kind === 'fusion' && !o.from ? 20 : o.kind === 'aid' ? -1 : o.tier * 2 + Math.min(4, (o.from || 0) / 2) + g.rng() * 3;
  for (let i = 1; i < plan.level; i++) { g.pending = ['level']; g.state = 'play'; openShop(g); if (!g.offers) continue; const best = g.offers.map(worth); buy(g, best.indexOf(Math.max(...best))); while (g.chain) buy(g, 0); }
  const own = SHIPS[plan.ship].evolved, gear = NOTHING(); for (const k of Object.keys(gear)) gear[k] = { ...g[k] }; if (own && gear.evolved[own] === 1) delete gear.evolved[own]; return gear;
}

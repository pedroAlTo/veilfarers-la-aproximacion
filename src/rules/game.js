// The rules, without drawing or sound, so tests and the balance pilot run them in Node.
// World units are pixels; y grows downwards. The ship always moves forward, in the direction `player.dir`.
import { stepGuide } from './guide.js';
import { lancer, lancers, height, fresh } from './cannon.js';
import { stepSnares, stopsShot, rattle, rake, graze } from './snares.js';
import { might, sharp, slips, stung } from './fleet.js';
import { aimed, seasoned, pace, sting, fallen, broken } from './flagships.js';
import * as house from './houses.js';
import { told, first } from './endings.js';
import { did, scar, clean } from './deeds.js';
import { LANCER, MIRROR, RIGS, QUEEN, SECRET, LEAK, PLATED, DRAG, STRIDE, SURGE, WALL, BLOW, CELL, TRAPPED, paceOf, BOSSES, FAIR, FIGHT, WEAPONS, MODULES, FUSIONS, FOES, STAGES, ITEMS, TIERS, POWER, LOGS, SHIPS, CORES, TOKENS, RICH, DEVOURER, UNVEIL, MAX_LEVEL, topOf, TOP_RANK, AMPS, AMP_TOP, AMP_REPAIR, SWEEP, RAISE, same, WEAPON_SLOTS, MODULE_SLOTS, THREAT, RISE, DARES, CLASSIC, STAGE, LATE, LENGTH, REGION_TIME, tierOf } from '../data/index.js';
import { guarded, HABITS } from './bestiary.js';
import { ways, steer, intercept, fizzle, veil } from './shots.js';
import { createWorld, arena, solidAt, slide, sight, rayLength, clearTile, flow, arrives, downhill, boxHits, within, LEGS, TILE, MAP_W, MAP_H, REGION_W, WORLD_H, PANEL, MID } from './world.js';
import { reveal } from './burrows.js';
import { MAIN, home, depth, grade, crowdOf, bossLife, levelLife, levelBlow, depthsOf, openPortals, stepPortals, arrive, nextPortal } from './routes.js';
import { stepHunt, crack, slay, THINK as BEASTS } from './devourer.js';
import { pickMissions, setMission, advance, missionItem, dropCapsule, stepLoad, stepHauler, hitHauler, goalOf, dock, ward, hitMast, reap } from './missions.js';
import { stepEvents, stepAllies, RIVAL } from './events.js';
import { ENGINES } from './bosses.js';
import { among, gatherCrowd, partCrowd } from './crowd.js';
import { stepMantis } from './mantis.js';
import { go, stepBoss, stepRays, clearField, endAct } from './acts.js';
import { comeIn } from './entrance.js';
import { stepLane, struck, touches, chip } from './lane.js';
import { midMind, felt } from './midboss.js';
import { record } from './classic.js';
import { stepRig, isRig, heads, walled } from './rigs.js';
import { breaks } from './ward.js';
import { stepDen } from './den.js';
import { tempo } from './tempo.js';
import { fall, stepWreck } from './wreck.js';
import { PARTS, tend, soak, floorOf } from './weakness.js';
import { usePower, stepPower, habits, frozen } from './powers.js';
import { levelOf, split, rank, ready, mates, several, openDark, reflect, flight, travel, gather, stepFusions, amp, free, spend, raise, armed, fitted as inPlace } from './fusions.js';
import { ARMS, carry, ail } from './arsenal.js';
import { kit, tune, refit, ready as load, weigh, given, felled, dodge, wounded, deadly, touched } from './gear.js';
import { gear } from './tools.js';
import { MACHINE } from './lane-machines.js';
import { inMirror } from './mirrors.js';
import { sent, stings, shattered } from './echoes.js';
import { stepDoors, doorItem, keyTo } from './doors.js';
import { stepSecrets } from './secrets.js';
import { stepSounder } from './sounder.js';
import { stepTale } from './tale.js';
import { lift, stepOwn } from './own.js';
import { onFire, swell, inBlast, lastBranch, onPower, onCrystal, onPearl, crown, runOver, stepEvolutions } from './evolutions.js';
export const STEP = 1 / 60, HOPE_MAX = 100, FEAR_MAX = 100, BEACONS = 3, PULL = .5, CALM = 3, CRUISE = 27, SPEED = 108, PACE = 1.14, TRAP = 4.4;

export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const mulberry = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const needFor = level => Math.round(2 + level * 8.4 + level * level * 1.24);
export const emit = (g, type, data = {}) => g.events.push({ type, ...data });
export const one = (g, list) => Array.isArray(list) ? list[Math.floor(g.rng() * list.length)] : list;
export const turnTo = (a, to, most) => { const d = Math.atan2(Math.sin(to - a), Math.cos(to - a)); return a + clamp(d, -most, most); };

export const solid = (g, x, y) => solidAt(g.world, x, y);
// `dare`: how hard, over DARES. `classic`: the side stages in a row (rules/classic.js). `route`: the regions taken so far, one for each leg. `stage`: how many legs are already behind. `known`: what was done in other games.
export function newGame({ seed = 7, stage = 0, ship = 'vanguard', missions, perks = {}, found = [], route, known = {}, theme, dare = 0, classic = false, tale = null } = {}) {
  if (classic) { route = [STAGE.slipstream]; theme = CLASSIC.order[0]; perks = {}; dare = 0; }
  const way = route ? [...route] : Array.from({ length: stage + 1 }, (_, i) => MAIN[i] ?? 1 + i % 3); stage = way.length - 1; const depths = depthsOf(way), step = depths[stage], world = createWorld(seed, way, stage, theme), none = () => Array(LEGS).fill(0), g = {
    seed, world, ship, tale, dare, hard: DARES[dare].walls, classic: classic ? record() : null, healed: 0, perks, found, known, route: way, depths, portals: [], rng: mulberry(seed), time: 0, away: 0, head: step * REGION_TIME, threat: 1, sweep: 0, stage, here: stage, stay: 0, state: 'play', ids: 0, events: [], view: { w: 480, h: 270 },
    player: { x: (stage * REGION_W + 9) * TILE, y: MID * TILE, vx: CRUISE, vy: 0, dir: 1, turn: 0, hull: SHIPS[ship].hull, inv: 1, charges: 0, calm: 0, kx: 0, ky: 0, trail: [] },
    weapons: { ...SHIPS[ship].start }, evolved: {}, power: {}, modules: {}, fused: {}, amps: {}, spent: {}, gulp: 0, gulpWait: 0, darks: [], lastDark: -9, surge: 0, salvo: 0, salvoWait: 1, turret: null, run: 0, stuck: 0, timers: {}, orbit: 0, over: 0,
    lane: null, foes: [], shots: [], bullets: [], shards: [], items: [], lines: [], beams: [], lashes: [], rays: [], cover: null, pearls: [], options: [], zones: [], allies: [],
    plan: missions || pickMissions(mulberry(seed * 31 + 5)), missions: [], round: none(), names: [], event: null, eventWait: 24, recent: [], dark: 0, fever: 0, heat: 1, cargo: 0, load: null, hauler: null, cores: 0, dust: 0, tokens: 0, grit: 0, opened: [], due: [], free: perks.reroll || 0, revived: false, steam: 0, steps: 0, special: null, decoy: null, mark: null, meal: 0,
    level: 1, xp: 0, pending: ['level'], credits: 0, hope: 0, fear: 0, kills: 0, spawnWait: 1, crateWait: 16, pull: 0, offers: null, shop: null, rerolls: 0, extras: 0, taken: false, beast: null, scent: null, woken: false, doom: DEVOURER.at, slain: false, scale: false,
    fx: [], snares: { near: [], drops: [], t: 0, moods: {}, bags: {} }, kit: kit(), from: step, tier: Math.max(1, tierOf(known.reach || 0)), beacons: none(), bossOf: none(), pass: null, secrets: 0, secretTotal: 0, note: 0, flow: null, flowWait: 0,
  };
  if (classic) g.pending = []; const born = SHIPS[ship].evolved; if (born) { g.weapons[born] = MAX_LEVEL; g.evolved[born] = 1; g.spent[born] = 'evo_' + born; }
  for (let i = 0; i < stage; i++) { g.bossOf[i] = 2; g.beacons[i] = BEACONS; } for (let i = 0; i < step * 7; i++) g.pending.push('level'); g.level += step * 7; settle(g, stage); arrive(g, stage);
  g.player.charges = stats(g).charges; g.player.hull = stats(g).hull; emit(g, 'stage', { index: stage, kind: way[stage], depth: step }); g.fresh = true; return g;
}
// Puts in a leg what its map asks for. Turrets drawn inside structures stand on the floor or hang from the ceiling when there is one.
// The elites of a region. The ships of the middle (midboss.js) never come two at a time by surprise, nor by chance into the story, whose encounters are written.
export const heavies = (g, leg, alone) => { const { elites } = home(g, leg); return alone || g.tale ? (elites || []).filter(k => !FOES[k].mid) : elites; };
export function settle(g, leg) {
  const { world } = g, { guns } = home(g, leg), elites = heavies(g, leg), GUN = { floorgun: 0, ceilgun: 1, mine: 2, barrel: 3 }, seat = (kind, x, y, side) => spawn(g, kind, x, y - side * (FOES[kind].seat || 0)), rays = guns ? lancers(g, leg, world.marks.filter(m => m.region === leg)) : new Set(), rig = RIGS[LANCER.look[home(g, leg).id]];
  for (const m of world.marks) {
    if (m.region !== leg || m.kind === 'beacon') continue; if (m.secret) g.secretTotal++;
    if (m.kind === 'turret') { if (!guns || g.foes.some(f => Math.abs(f.x - m.x) < 40 && Math.abs(f.y - m.y) < 24)) continue; if (solidAt(world, m.x, m.y + TILE)) seat(one(g, guns[0]), m.x, m.y + TILE / 2, 1); else if (solidAt(world, m.x, m.y - TILE)) seat(guns[1], m.x, m.y - TILE / 2, -1); else spawn(g, 'turret', m.x, m.y); }
    else if (m.kind in GUN) { const kind = one(g, guns[GUN[m.kind]]); if (rays.has(m)) spawn(g, 'lancer', m.x, m.y - m.side * height(rig, LANCER.scale), fresh(m.side)); else seat(kind, m.x, m.y, m.side || 0); } else if (m.kind === 'nest') seat('spores', m.x, m.y, 1); else if (m.kind === 'sleeper') spawn(g, m.who, m.x, m.y, { asleep: true, region: leg, plain: true }); else if (m.kind === 'guard') { const f = spawn(g, one(g, elites), m.x, m.y, { asleep: true, region: leg, door: m.door }); f.hp = f.maxHp = FOES[f.kind].hp * RISE.hp(depth(g, leg) * REGION_TIME) * 1.2 * sturdy(g); }
    else if (m.kind === 'hulk') { const id = Object.keys(SHIPS).find(k => SHIPS[k].found === g.route[leg] && !g.found.includes(k)); g.items.push(id ? { ...m, t: 0, still: true, ship: id } : { ...m, kind: 'core', t: 0, still: true, value: CORES.wreck }); } else g.items.push({ ...m, t: 0, still: true, value: 5 });
  }
}

// ── What the ship is made of ───────────────────────────────────────────────────────────────
// Every module is written for five steps and has ten levels: each one is worth half a step.
const mod = (g, id) => (g.modules[id] || 0) / 2, step5 = (list, n) => { const i = Math.floor(n); return list[i] + ((list[i + 1] ?? list[i]) - list[i]) * (n - i); };
// What each level of the ship itself gives, more with the workshop. Its speed stops somewhere: a ship too fast to steer is no gift.
export const grown = (g, what) => (g.level - 1) * (RAISE.each + .01 * (g.perks['rise_' + what] || 0));
// The class of ship, its modules, and what was bought in the workshop (`perks`).
export const stats = g => { const c = SHIPS[g.ship], own = id => g.ship === id, perk = id => g.perks[id] || 0, low = own('legion') && g.player.hull < c.hull / 2; return {
  damage: amp(g, 'damage') * might(g) * seasoned(g) * house.seasoned(g) * told(g) * g.kit.mul.damage * c.damage * (1 + grown(g, 'damage')) * (1 + (own('loco') ? g.steam : own('obelisk') ? .025 * g.steps : 0)) * (own('devourer') ? 1.5 - .5 * Math.min(1, g.player.hull / SHIPS.devourer.hull) : 1) * (1 + .1 * mod(g, 'damage')) * (1 + .06 * perk('damage')) * (g.special?.id === 'phantom' ? 2 : 1), cooldown: 1 / amp(g, 'haste') * pace(g) * house.pace(g) * (1 - .07 * mod(g, 'haste')) / (1 + g.surge) / g.kit.mul.rate * (1 - .04 * perk('haste')) * (g.over > 0 ? .5 : 1) * (own('racer') ? 1 - .05 * mod(g, 'speed') : own('helios') && g.player.hull >= SHIPS.helios.hull ? .85 : own('legion') && low ? .8 : 1), area: Math.sqrt(amp(g, 'area')) * ((own('solaris') ? 1.2 : 1) + .1 * mod(g, 'area') + .05 * perk('area')) * (1 + g.surge), speed: SPEED * c.speed * (1 + Math.min(RAISE.fastest, grown(g, 'speed'))) * (g.special?.id === 'racer' ? 2 : 1) * (1 + (own('loco') ? g.steam : own('legion') && low ? .25 : 0)) * (1 + .09 * mod(g, 'speed')) * (1 + .04 * perk('speed')),
  resist: 1 + grown(g, 'armour'), hull: g.kit.mul.hull + c.hull + RAISE.hull * (g.level - 1) + 25 * mod(g, 'hull') + 10 * perk('hull'), armour: c.armour + 1.5 * mod(g, 'armour') + perk('armour'), reach: 52 * (1 + .6 * mod(g, 'magnet')) * (1 + .25 * perk('magnet')) * (own('ouroboros') ? 1.6 : 1), sweep: SWEEP[g.modules.magnet || 0], learn: (own('vanguard') ? 1.1 : 1) + .1 * mod(g, 'learn') + .05 * perk('learn'), crit: g.kit.mul.sure ? 1 : (own('skarrh') ? .14 : own('prismatic') ? .16 : own('eagle') ? .06 + Math.min(.2, .01 * g.level) : .06) + house.keen(g) + .05 * mod(g, 'crit') + .03 * perk('crit'), critical: (own('ronin') ? 3 : 2) + .2 * perk('critical'),
  charges: c.shield + 3 * mod(g, 'shield') / 5 + perk('shield'), recharge: step5([14, 9, 6.5, 5.9, 5.3, 4.8], mod(g, 'shield')) / c.mend, safe: own('phantom') ? 1.3 : .65, regen: (g.kit.mul.regen + .1 * perk('regen') + (own('bloom') ? .25 : 0) + (g.amps.amp_regen ? AMP_REPAIR : 0)) * amp(g, 'regen'), greed: 1 + .15 * perk('greed') + (own('scrap') ? .4 : 0), hope: 1 + .12 * mod(g, 'hope') + .1 * perk('hope') + (own('chronos') ? .25 : 0), slots: MODULE_SLOTS + own('bulwark'),
}; };
// Repairs, never beyond the whole hull. What was really repaired is counted: a ship of the hangar asks for it.
export function mend(g, n) { const p = g.player, got = Math.min(stats(g).hull, p.hull + n) - p.hull; p.hull += got; if (got > 0) g.healed += got; }
// Cores: what the workshop is paid with. Whole ones are told to the game, which keeps them at once.
// The story gives them too, for that same workshop, and besides it gives gate tokens, for the bench of Tikka (rules/bench.js).
const pay = (g, what, rest, type, n, x = g.player.x, y = g.player.y) => { const sum = (g[rest] || 0) + n * stats(g).greed, whole = Math.floor(sum + 1e-6); g[rest] = sum - whole; if (whole > 0) { g[what] += whole; emit(g, type, { n: whole, x, y }); } };
export const bank = (g, n, x, y) => pay(g, 'cores', 'dust', 'cores', n, x, y), mint = (g, n, x, y) => pay(g, 'tokens', 'grit', 'token', n, x, y);
export const earn = (g, n, x, y) => { bank(g, n, x, y); if (g.tale) mint(g, n, x, y); };
export const weaponStats = (g, id) => refit(g, id, lift(g, id, g.evolved[id] ? WEAPONS[id].evolution : WEAPONS[id].levels[Math.min(MAX_LEVEL, g.weapons[id]) - 1]));

// ── Offers ─────────────────────────────────────────────────────────────────────────────────
// { kind: 'weapon' | 'module' | 'evolution' of a weapon | 'fusion' of two upgrades, id, tier, from, to, power }. Rarity says how many draws may follow it.
export function rollTier(g, least = 0, boost = 1) { const odds = TIERS.map((t, i) => i < least ? 0 : t.odds * (i ? (1 + Math.min(4, grade(g)) * .3) * (g.ship === 'prism' ? 2 : 1) * (1 + .2 * (g.perks.luck || 0)) * (1 + .15 * mod(g, 'luck')) * amp(g, 'luck') * boost : 1) * (least && i === 3 ? 8 : 1)); let n = g.rng() * odds.reduce((a, b) => a + b, 0); for (let i = 0; i < 4; i++) if ((n -= odds[i]) <= 0 && odds[i]) return i; return least; }
export function makeOffers(g, count = 3, least = 0, boost = 1) {
  // What has opened on the way comes on top of the first lists, but the chance of finding something new stays the same as before: it is shared
  // out, and what goes well with the pieces on board has twice the share.
  const pool = [], open = (list, id) => (list[id].tier || 1) <= g.tier || g.opened.includes(id), suits = id => mates(id).some(([, m]) => levelOf(g, m) && !g.spent[m]) || WEAPONS[id] && inPlace(g).includes(WEAPONS[id].needs), share = (list, base) => { const all = Object.keys(list).filter(id => open(list, id)), sum = all.reduce((n, id) => n + (list[id].tier && suits(id) ? 2 : 1), 0); return id => base / sum * (list[id].tier && suits(id) ? 2 : 1); }, gun = share(WEAPONS, 7.5), part = share(MODULES, 12);
  // The places bought in the workshop serve for either of the two.
  const owned = armed(g), fitted = inPlace(g), bay = stats(g).slots, spare = Math.max(0, owned.length - WEAPON_SLOTS) + Math.max(0, fitted.length - bay) < (g.perks.slots || 0);
  for (const [id, w] of Object.entries(WEAPONS)) { const level = g.weapons[id] || 0; if (level >= MAX_LEVEL && !g.evolved[id] && !g.spent[id] && g.modules[w.needs] && free(g, w.needs, 'evo_' + id)) pool.push([{ kind: 'evolution', id }, 40]); else if (level) { if (g.evolved[id] ? levelOf(g, 'evo_' + id) < TOP_RANK && !g.spent['evo_' + id] : !g.spent[id] && level < topOf(g.ship, id)) pool.push([{ kind: 'weapon', id }, g.evolved[id] ? 2.4 : 3.2]); } else if ((owned.length < WEAPON_SLOTS || spare) && open(WEAPONS, id)) pool.push([{ kind: 'weapon', id }, (owned.length < 3 ? 2.4 : 1.2) * gun(id)]); }
  for (const id of Object.keys(MODULES)) { const level = g.modules[id] || 0, wanted = owned.some(w => WEAPONS[w].needs === id); if (level && level < MAX_LEVEL && !g.spent[id]) pool.push([{ kind: 'module', id }, mates(id).some(([, m]) => levelOf(g, m) && !g.spent[m]) ? 2.3 : 1.7]); else if (!level && (fitted.length < bay || spare) && open(MODULES, id)) pool.push([{ kind: 'module', id }, (wanted ? 2.2 : id === 'magnet' ? 1.8 : 1) * part(id)]); }
  for (const id of Object.keys(FUSIONS)) if (ready(g, id)) pool.push([{ kind: 'fusion', id }, 40]); else if (g.fused[id] < TOP_RANK && !g.spent[id]) pool.push([{ kind: 'fusion', id }, g.fused[id] < MAX_LEVEL ? 2.4 : 1.6]);
  // The amplifiers are always there, in the background: they take no place.
  for (const id of Object.keys(AMPS)) if ((g.amps[id] || 0) < AMP_TOP) pool.push([{ kind: 'amp', id }, g.amps[id] ? 1.1 : .5]);
  // What has just been bought at the bench of the story is among the first cards that have a place for it.
  if (g.due.length) { const e = pool.find(([o]) => o.kind === 'weapon' && !g.weapons[o.id] && g.due.includes(o.id)); if (e) e[1] = 1e9; }
  const out = [];
  while (out.length < count && pool.length) {
    let pick = g.rng() * pool.reduce((s, e) => s + e[1], 0), i = 0; while (i < pool.length - 1 && (pick -= pool[i][1]) > 0) i++; const o = pool.splice(i, 1)[0][0]; if (o.kind === 'evolution') { out.push({ ...o, tier: 2, from: 0, to: 1, power: 0 }); continue; } if (o.kind === 'fusion' && !g.fused[o.id]) { out.push({ ...o, tier: 2, from: 0, to: 1, power: 0 }); continue; }
    // An evolved weapon goes on to the last level: each one is more damage.
    const [from, top] = reach(g, o); // A rarity that there is no room to enjoy goes down.
    let tier = rollTier(g, least, boost); while (tier > 0 && top - from <= tier) tier--; out.push(offer(g, o, tier));
  }
  return out;
}
// How far that thing has got, how far it can go, and the card that takes it higher. A level that brings nothing by itself is given together with the next one.
const reach = (g, o) => { const evo = o.kind === 'weapon' && !!g.evolved[o.id]; return [evo ? levelOf(g, 'evo_' + o.id) : (o.kind === 'weapon' ? g.weapons : o.kind === 'fusion' ? g.fused : o.kind === 'amp' ? g.amps : g.modules)[o.id] || 0, evo || o.kind === 'fusion' ? TOP_RANK : o.kind === 'amp' ? AMP_TOP : o.kind === 'weapon' ? topOf(g.ship, o.id) : MAX_LEVEL, evo]; };
function offer(g, { kind, id }, tier) {
  const [from, top, evo] = reach(g, { kind, id }), values = kind === 'fusion' ? FUSIONS[id].ranks : kind === 'weapon' && !evo ? WEAPONS[id].levels : null; let to = Math.min(top, from + TIERS[tier].gain); if (values && from) while (to < Math.min(top, values.length) && same(values[to - 1], values[from - 1])) to++;
  return { kind, id, tier, from, to, power: evo ? to - from : 0 };
}
export const rerollCost = g => g.shop === 'elite' ? Infinity : g.free > 0 ? 0 : 5 + 5 * g.rerolls, extraCost = g => g.shop === 'elite' ? Infinity : 25 + 20 * g.extras;
const LEAST = { level: 0, chest: 1, relic: 2, jewel: 1, elite: 2 };
// When nothing is left to improve, hull or credits take the empty places. What each quality gives: a part of the hull, and credits.
export const AID = { repair: [.35, .6, 1, 1], credit: [15, 30, 60, 120] };
// The prize of the Slipstream: a weapon already evolved, of any Mark, that takes no place. First those that are still far away.
const elites = g => { const all = Object.keys(WEAPONS).filter(id => WEAPONS[id].evolution && !g.evolved[id] && !g.spent[id]), late = all.filter(id => (WEAPONS[id].tier || 1) > g.tier), out = []; for (const list of [late, all]) while (out.length < 3 && list.some(id => !out.includes(id))) { const id = one(g, list.filter(q => !out.includes(q))); out.push(id); } return out.map(id => ({ kind: 'evolution', id, elite: true, tier: 3, from: 0, to: 1, power: 0 })); };
const deal = g => { if (g.shop === 'elite') { const list = elites(g); if (list.length) return list; } const count = Math.min(5, (g.rich ? RICH.offers : g.ship === 'orrery' ? 4 : 3) + (g.shop === 'level' && g.rng() < (rank(g, 'archive')?.odds || 0) ? 1 : 0)), least = LEAST[g.shop], boost = g.rich ? RICH.boost : 1, list = makeOffers(g, count, least, boost); for (const id of g.due.filter(id => g.weapons[id] || list.some(o => o.id === id))) { g.due = g.due.filter(q => q !== id); emit(g, 'due', { id }); } for (const id of Object.keys(AID)) if (list.length < Math.min(3, count)) list.push({ kind: 'aid', id, tier: rollTier(g, least, boost), from: 0, to: 0, power: 0 }); return list; };
export function openShop(g) { g.state = 'shop'; g.taken = false; g.chain = null; g.shop = g.pending[0]; g.rich = g.shop === 'jewel' || g.shop !== 'elite' && g.rng() < RICH.chance * (g.ship === 'diamond' ? 10 : 1); g.offers = deal(g);
  // With nothing left to improve, the player may have said to take always the same supplies: then the run does not stop. A full hull takes credits.
  if (g.offers.every(o => o.kind === 'aid')) { g.auto ??= ''; if (g.auto) { const id = g.auto === 'repair' && g.player.hull >= stats(g).hull - .5 ? 'credit' : g.auto, o = g.offers.find(q => q.id === id); apply(g, o); g.offers = null; g.state = 'play'; g.pending.shift(); emit(g, 'supplies', { id, n: id === 'repair' ? Math.round(stats(g).hull * AID.repair[o.tier]) : AID.credit[o.tier], x: g.player.x, y: g.player.y }); return; } }
  emit(g, 'levelup', { kind: g.shop, rich: g.rich, tier: Math.max(...g.offers.map(o => o.tier)) }); }
function apply(g, o) {
  const before = stats(g);
  if (o.kind === 'aid') { const n = AID[o.id][o.tier], p = g.player, full = stats(g).hull; if (o.id === 'repair') mend(g, full * n); else g.credits += n; return; }
  if (o.kind === 'evolution' || o.elite) did(g, 'evolved'); if (o.kind === 'fusion') { if (!o.from) did(g, 'fused'); g.fused[o.id] = o.to; if (o.from) raise(g, o.id, o.to - o.from); else spend(g, o.id); emit(g, 'fusion', { id: o.id, rank: o.to, x: g.player.x, y: g.player.y }); }
  if (o.elite) { g.weapons[o.id] = Math.max(MAX_LEVEL, g.weapons[o.id] || 0); g.evolved[o.id] = 1; g.spent[o.id] ??= 'evo_' + o.id; emit(g, 'evolve', { id: o.id }); return; } if (o.kind === 'evolution') { g.evolved[o.id] = 1; spend(g, 'evo_' + o.id); emit(g, 'evolve', { id: o.id }); } if (o.kind === 'weapon') { if (g.evolved[o.id]) { g.evolved[o.id] = o.to; raise(g, 'evo_' + o.id, o.to - o.from); } else g.weapons[o.id] = o.to; g.power[o.id] = (g.power[o.id] || 0) + o.power; }
  if (o.kind === 'amp') g.amps[o.id] = o.to;
  if (o.kind === 'module') g.modules[o.id] = o.to;
  if (o.kind !== 'amp') { const now = stats(g); g.player.hull += Math.max(0, now.hull - before.hull); g.player.charges += Math.max(0, now.charges - before.charges); }
}
// A rare upgrade draws again, for that same thing alone: with luck, one rarity lower; without it, a common one, which ends the chain. `g.chain.rest` keeps the other cards.
function link(g, o) {
  const first = !o.from && (o.kind === 'fusion' || o.kind === 'evolution'); if (!o.tier || first || o.elite || o.kind === 'aid') return false; const [from, top] = reach(g, o); if (from >= top) return false;
  const tier = g.rng() < TIERS[o.tier].again ? o.tier - 1 : 0; g.chain = { rest: g.chain?.rest || g.offers, from: o.tier, n: (g.chain?.n || 0) + 1 }; g.offers = [offer(g, o, tier)]; return true;
}
// The first choice is free, and so is what it draws. Any other in the same visit is paid with credits.
export function buy(g, index) { const o = g.offers?.[index], after = g.chain; if (!o || o.sold || g.taken && o.kind === 'aid') return false; if (g.taken && !after) { if (g.credits < extraCost(g)) return false; g.credits -= extraCost(g); g.extras++; } apply(g, o); o.sold = true; g.taken = true; if (link(g, o)) return true; if (after) { g.offers = after.rest; g.chain = null; } if (g.offers.every(x => x.sold || x.kind === 'aid') || g.credits < extraCost(g)) leaveShop(g); return true; }
export function reroll(g) { if (g.state !== 'shop' || g.taken || g.chain || g.offers.every(o => o.kind === 'aid') || g.credits < rerollCost(g)) return false; if (g.free > 0) g.free--; else { g.credits -= rerollCost(g); g.rerolls++; } g.offers = deal(g); return true; }
export function leaveShop(g) { if (!g.taken || g.chain) return; g.offers = null; g.state = 'play'; g.pending.shift(); g.player.inv = Math.max(g.player.inv, .8); }

// ── Damage ─────────────────────────────────────────────────────────────────────────────────
export const clock = g => { const t = g.time - g.away; return ((t * DRAG + SURGE.k * Math.max(0, t - SURGE.from) ** 2) * DARES[g.dare].threat + depth(g) * STRIDE + g.head) * (g.tale?.test?.threat ?? 1); }; // `away`: seconds in the Slipstream, which do not count. `test`: rules/tale-trial.js. // A region tried again keeps the strength its enemies had.
// How much harder the enemies hit, and how much they hold, for the difficulty of the run. The Classic mode has a ladder of its own.
export const rough = g => DARES[g.dare].foes, sturdy = g => g.classic ? 1 : DARES[g.dare].hold;
export function spawn(g, kind, x, y, extra = {}) {
  // Fixed ones are born with the map, so they grow by step. A boss is stronger the later the ship reaches it.
  const f = FOES[kind], late = depth(g), champ = !f.boss && !f.elite && !f.fixed && f.dmg > 0 && f.xp > 0 && !f.lone && !extra.plain && g.rng() < Math.min(RISE.most, RISE.champion * (g.threat - 2)), hp = (f.boss ? levelLife(kind, bossLife(kind, late) * (1 + RISE.boss * late) * (1 + clamp((clock(g) - REGION_TIME * (late + 1)) / 400, -.15, 1.2)), g.level) : f.lone ? f.hp : f.hp * (f.fixed ? f.blast ? 1 : RISE.hp(late * REGION_TIME) : RISE.hp(clock(g)))) * (champ ? 3 : 1) * (f.dmg > 0 && !f.blast ? sturdy(g) : 1);
  const foe = { id: ++g.ids, kind, x, y, hp, maxHp: hp, t: 0, dir: x > (g.player?.x || 0) ? -1 : 1, wait: 1 + g.rng() * 1.5, flash: 0, seed: g.rng() * 6.28, slow: 0, pearl: 0, champ, ...extra }; if (f.boss) foe.since = g.time; g.foes.push(foe); return foe;
}
// How much faster a weapon is because of an evolution of its own.
const hurry = (g, id) => { const v = id === 'turret' && rank(g, 'vulcan'), x = id === 'option' && rank(g, 'crossfire'); return (v ? 1 + v.most * Math.min(1, g.kit.calm / 12) : 1) * (x ? 1 + x.rate : 1); };
export const boss = g => g.foes.find(f => FOES[f.kind].boss) || null;
// How much harder everything hits while a boss is fought. Not in the Slipstream, where the ship carries other arms.
const fury = g => !g.lane && boss(g) ? levelBlow(g.level) : 1;
export const near = (f, x, y, r) => { const info = FOES[f.kind], R = (f.r ?? info.r) + r; if (f.hull) return f.hull.some(h => (h.x - x) ** 2 + (h.y - y) ** 2 < (h.r + r) ** 2); if (!info.parts) return (f.x - x) ** 2 + (f.y - y) ** 2 < R * R; return Math.abs(f.y - y) < R && info.parts.some(p => (f.x + p * f.dir - x) ** 2 + (f.y - y) ** 2 < R * R); };
export const seen = (g, f, extra = 24) => Math.abs(f.x - g.player.x) < g.view.w + extra + 40 && Math.abs(f.y - g.player.y) < g.view.h + extra + 40;
export function strike(g, f, amount, id, quiet) {
  if (f.gone) return; if (g.lane) { struck(g, f, amount, id); return; } if (f.kind === 'keeper') { if (g.rng() < .15) emit(g, 'block', { x: f.x, y: f.y }); return; } if (f.shut) { if (g.rng() < .3) emit(g, 'block', { x: f.x, y: f.y }); return; } if (f.asleep) f.asleep = false; if (isRig(f)) { if (g.blow) f.struck = { x: g.blow.x, y: g.blow.y, at: g.blow }; return; } if (FOES[f.kind].mid) amount *= felt(f, g.blow); if (f.dull) { amount *= f.dull; if (g.rng() < .3) emit(g, 'block', { x: f.x, y: f.y }); } if (f.shy || f.closed) { if (g.blow) f.struck = true; if (f.closed && g.rng() < .3) emit(g, 'block', { x: f.x, y: f.y }); return; } if (FOES[f.kind].spot && !(f.frozen > 0) && !['nova', 'debt', 'dark'].includes(id)) { if (guarded(f, g.blow || g.player)) { if (g.rng() < .25) emit(g, 'block', { x: f.x, y: f.y }); return; } amount *= 2; } const got = FOES[f.kind].boss ? soak(g, f) : 1; if (!got) { const q = g.blow || g.player; f.parry = (f.parry || 0) + 1; f.struck = { x: q.x, y: q.y, at: q }; g.rng(); return; } amount *= got * weigh(g, f, id) * sharp(g, f) * aimed(g, f) * house.aimed(g, f) * first(g, f); const s = stats(g), info = FOES[f.kind], crit = g.rng() < s.crit, d = amount * s.damage * (g.ship === 'ironbore' && (info.elite || info.boss) || g.ship === 'mantis' && near(f, g.player.x, g.player.y, 130) ? g.ship === 'mantis' ? 1.3 : 1.25 : 1) * (1 + POWER * (g.power[id] || 0)) * (crit ? s.critical : 1) * (f.core ? 1.25 : 1) * (f.kind === 'devourer' ? crack(g, f, crit, id) : 1) * (.9 + g.rng() * .2); if (f.debt != null && id !== 'debt') { f.debt += d / s.damage; f.flash = .05; return; } f.hp = info.boss ? Math.max(Math.min(f.hp, floorOf(f)), f.hp - d) : f.hp - d; f.flash = .08; if (crit && g.ship === 'crane') g.hope = Math.min(HOPE_MAX, g.hope + .4); if (g.ship === 'cryos' && !info.lone && g.rng() < .2) f.slow = Math.max(f.slow, .9); if (g.ship === 'leviatan' && f.hp < f.maxHp * .2 && !info.elite && !info.boss && !info.fixed && !info.lone) f.hp = 0;
  if (!quiet || crit) emit(g, 'number', { x: f.x, y: f.y - FOES[f.kind].r, value: Math.round(d), crit }); if (crit && id !== 'dark') openDark(g, f); sting(g, f, crit); house.sting(g, f); if (f.hp <= 0) destroy(g, f, id); given(g, f, id, crit, amount);
}
// With many crystals about, a new one joins the nearest: a fatter one, that is worth what both were and counts as as many as it holds (`n`). Nothing is lost.
export const GEMS = { many: 120, near: 90, full: 240 };
export function shard(g, x, y, value, dark) {
  if (g.shards.length >= GEMS.many) { let best = null, far = g.shards.length < GEMS.full ? GEMS.near ** 2 : Infinity; for (const q of g.shards) { const d = (q.x - x) ** 2 + (q.y - y) ** 2; if (d < far && !q.pulled && !q.gone) { far = d; best = q; } } if (best) { best.value += value; best.n = (best.n || 1) + 1; if (dark) best.dark = (best.dark || 0) + 1; best.t = Math.min(best.t, 1.2); return; } }
  const q = { x, y, value, t: 0, vx: 0, vy: 0 }; if (dark) q.dark = 1; if (solidAt(g.world, x, y)) q.pulled = true; else { q.vx = (g.rng() - .5) * 40; q.vy = (g.rng() - .5) * 40; } g.shards.push(q);
}
// A boss in pieces falls when its rule says so.
export const fell = (g, f) => destroy(g, f, 'rig');
function destroy(g, f, id) {
  const info = FOES[f.kind]; f.gone = true; g.kills++; g.streak = (g.streak || 0) + 1; if (g.ship === 'bubble' && info.xp && g.rng() < 1 / 12) for (let i = 0; i < 4; i++) shard(g, f.x + (g.rng() - .5) * 30, f.y + (g.rng() - .5) * 30, info.xp); if (f.kind === 'devourer') slay(g, f); g.hope = Math.min(HOPE_MAX, g.hope + (info.elite || info.boss ? 22 : .62) * stats(g).hope); if (g.ship === 'weaver' && ++g.meal % 12 === 0) mend(g, 1); if (g.ship === 'singularity' && !info.blast && g.rng() < .1) { g.implode = (g.implode || 0) + 1; if (g.implode < 4) blast(g, f.x, f.y, 46, 26 * (1 + g.level * .085)); g.implode--; } if (g.ship === 'ark' && info.xp && g.rng() < .008) drop(g, f.x, f.y - 6, 'repair'); if (f.goal) advance(g, f.region, f.x, f.y); reap(g, f); fallen(g, f); house.fallen(g, f); if (info.elite) did(g, 'elites'); if (info.boss) { clean(g, f); emit(g, 'beaten', { kind: f.kind, hidden: f.region % 1 > 0 }); } if (info.boss || info.elite) drop(g, f.x + 18, f.y, 'core', (info.boss ? CORES.boss : CORES.elite) * (g.ship === 'corsair' ? 2 : 1)); else if (f.champ && g.rng() < CORES.champ) drop(g, f.x, f.y - 8, 'core', 1); else if (g.tale && info.xp && g.rng() < TOKENS.odds) drop(g, f.x, f.y - 8, 'token', 1); if (f.convoy && g.event?.id === 'convoy') { for (let i = 0; i < 3; i++) drop(g, f.x + (i - 1) * 14, f.y, 'credit'); if (--g.event.left <= 0) drop(g, f.x, f.y - 16, 'chest'); } if (f.kind === 'generator') for (let i = 0; i < 4; i++) drop(g, f.x + (g.rng() - .5) * 40, f.y + (g.rng() - .5) * 26, 'credit'); if (info.boss || f.kind === 'devourer') { fall(g, f); if (!f.hushes) emit(g, 'boom', { x: f.x, y: f.y, r: 28, kind: 'plate' }); } else emit(g, 'boom', { x: f.x, y: f.y, r: info.r, kind: f.kind, ...(info.mid && { foe: f }) }); felled(g, f, id);
  if (info.xp >= 20) for (let i = 0; i < 10; i++) shard(g, f.x + (g.rng() - .5) * 50, f.y + (g.rng() - .5) * 40, info.xp / 10); else if (info.xp) shard(g, f.x, f.y, info.xp * (f.champ ? 5 : 1)); if (info.splits) for (let i = -1; i < 2; i++) spawn(g, info.splits, f.x, f.y + i * 12, { dir: f.dir, wave: 40 + i * 30, plain: true }); if (info.blast) blast(g, f.x, f.y, info.blast, 55 * RISE.hp(clock(g)) / stats(g).damage);
  if (f.kind === 'crate') drop(g, f.x, f.y, pickItem(g)); else if (info.elite || info.boss) drop(g, f.x, f.y, 'chest'); else if (f.champ || g.rng() < (info.xp ? .08 : 0)) drop(g, f.x, f.y, 'credit');
  if (info.boss) { endAct(g, f); for (let i = 0; i < 8; i++) shard(g, f.x + (g.rng() - .5) * 60, f.y + (g.rng() - .5) * 60, needFor(g.level) * 1.2 / 8); // what its fight has not let gather
    g.bullets.length = g.lashes.length = 0; g.pull = 0; const hidden = f.region % 1 > 0; if (hidden) { g.secrets++; g.secretTotal++; drop(g, f.x - 18, f.y, SECRET.spoils); } else g.bossOf[f.region] = 2; for (const o of g.foes) if (!o.gone && !FOES[o.kind].fixed && seen(g, o) && o.kind !== 'devourer') { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 6, kind: o.kind }); } for (const q of g.shards) q.pulled = true; mend(g, 40); g.zones.length = 0; if (!hidden) { openPortals(g, f.region); emit(g, 'gate', { region: f.region, kind: g.route[f.region] }); } }
}
function pickItem(g) { const list = Object.entries(ITEMS); let n = g.rng() * list.reduce((s, [, i]) => s + i.weight, 0); for (const [id, i] of list) if ((n -= i.weight) <= 0) return id; return 'repair'; }
// In the story a core falls with its tokens beside it: each one is picked up on its own.
export const drop = (g, x, y, kind, value = 1) => { const both = kind === 'core' && g.tale; if (both) g.items.push({ x: x - 13, y, kind: 'token', value, t: .4 }); g.items.push({ x: both ? x + 13 : x, y, kind, value, t: 0, ...(both && { paid: true }) }); };
export function hitTile(g, x, y, dmg) { if (g.den) return; if (g.lane) return chip(g, x, y, dmg); const i = Math.floor(y / TILE) * MAP_W + Math.floor(x / TILE), hp = g.world.hp.get(i); if (hp == null) return; if (reveal(g.world, i)) emit(g, 'fissure', { x: (i % MAP_W + .5) * TILE, y: (Math.floor(i / MAP_W) + .5) * TILE }); if (hp > dmg) { g.world.hp.set(i, hp - dmg); g.world.changed.push(i); return; } const panel = g.world.tiles[i] === PANEL; clearTile(g.world, i); emit(g, 'crumble', { x: (i % MAP_W + .5) * TILE, y: (Math.floor(i / MAP_W) + .5) * TILE, panel }); if (panel && g.rng() < .12) drop(g, (i % MAP_W + .5) * TILE, (Math.floor(i / MAP_W) + .5) * TILE, 'credit'); }
const FLIES = /^(bullet|shot)/;
export function hurt(g, amount, why = '') {
  const p = g.player; if (p.inv > 0 || g.state !== 'play' || dodge(g) || slips(g) || house.phased(g)) return false; g.fear = Math.min(FEAR_MAX, g.fear + 4 * g.kit.mul.fear); dropCapsule(g);
  if (why !== 'wall') amount *= BLOW * rough(g) * fury(g) / stats(g).resist; if (g.weapons.field && FLIES.test(why)) amount *= 1 - (weaponStats(g, 'field').guard || 0); if (p.charges > 0) { const left = wear(g, amount * (why.startsWith('bullet') ? 1 - SHIPS[g.ship].screen : 1)); if (left <= 1) { const n = amount * LEAK * Math.max(1 - PLATED, 1 - stats(g).armour / amount); p.hull = Math.max(1, p.hull - n); emit(g, 'number', { x: p.x, y: p.y - 22, value: Math.max(1, Math.round(n)), hurt: true }); p.inv = stats(g).safe + .2; wounded(g, amount, true); return true; } amount = left; }
  lose(g, amount, why); return true;
}
// A blow wears the shield down, and only what the shield cannot hold goes on to the hull. It gives back that part.
export const cell = g => CELL * RISE.blow(g.threat) ** .5;
function wear(g, amount) { const p = g.player, need = amount / cell(g), took = Math.min(p.charges, need), out = took >= p.charges - .03; p.charges = out ? 0 : p.charges - took; p.calm = 0; emit(g, 'shield', { x: p.x, y: p.y, out }); stung(g, true, out); house.touched(g, true, out); if (out) { broken(g); scar(g); } return amount * (1 - took / need); }
// It comes back by itself, little by little, once nothing has hit the ship for a while.
export function mendShield(g, cells) { const p = g.player, top = stats(g).charges, was = p.charges; if (was >= top) return; p.charges = Math.min(top, was + cells); if (p.charges === top) emit(g, 'recharge'); }
// The blow of a boss whose rule has not been played. The shield does not stop it: a cell takes off a part. Nor does the moment of safety after a smaller hit; that of a power does.
export function maul(g, share, why = '', more = fury(g) / stats(g).resist) {
  const p = g.player, s = stats(g); if (g.state !== 'play' || p.mauled > 0 || p.inv > (p.sore || 0) + .05) return false; let n = Math.min(.85, share * BLOW * rough(g) * more); if (p.charges > 0) { const part = Math.min(1, p.charges); wear(g, part * cell(g)); n *= 1 - .4 * part; } p.mauled = 1.5; emit(g, 'maul', { x: p.x, y: p.y, why }); lose(g, s.hull * n + s.armour, why); return true;
}
// Caught inside something that shuts: half of the hull, whatever it had to protect it.
export function caught(g, why) { const p = g.player; p.inv = p.mauled = 0; p.charges = 0; return maul(g, TRAPPED / BLOW, why, 1); }
function lose(g, amount, why) {
  const p = g.player; p.calm = 0; p.hull -= reflect(g, Math.max(2, amount * (1 - PLATED), amount - stats(g).armour)); p.inv = p.sore = stats(g).safe; g.steam = 0; stung(g); scar(g); house.touched(g); if (g.ship === 'nautilus') { for (const f of g.foes) if (near(f, p.x, p.y, 210)) f.slow = Math.max(f.slow, 2.5); for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 32400) b.gone = true; emit(g, 'ink', { x: p.x, y: p.y }); } emit(g, 'hull', { x: p.x, y: p.y, why, amount }); wounded(g, amount); if (p.hull <= 0 && g.safe) p.hull = stats(g).hull; if (p.hull <= 0) deadly(g); if (p.hull <= 0 && g.spare) { p.hull = stats(g).hull * g.spare; g.spare = 0; p.inv = 3; g.bullets.length = 0; emit(g, 'revive', { x: p.x, y: p.y }); } if (p.hull <= 0) house.stubborn(g); if (p.hull <= 0 && g.perks.revive && !g.revived) { g.revived = true; p.hull = stats(g).hull / 2; p.inv = 3; g.bullets.length = 0; blast(g, p.x, p.y, 150, 200 * RISE.hp(clock(g)) / stats(g).damage); emit(g, 'revive', { x: p.x, y: p.y }); } if (p.hull <= 0) { p.hull = 0; g.state = 'over'; did(g, 'falls'); emit(g, 'boom', { x: p.x, y: p.y, r: 24, kind: 'player' }); emit(g, 'over'); }
}
// Touching a wall throws the ship back and scratches it: next to nothing in normal, a tenth of its hull in hard. Not to the one that drills them, nor while it breaks into a shelter.
export function crash(g, hit, dx, dy) {
  const p = g.player; if (g.ship === 'ironbore' || g.cover || g.special?.id === 'phantom') return; const s = stats(g), sx = hit & 1 ? Math.sign(dx) || p.dir : 0, sy = hit & 2 ? Math.sign(dy) || 1 : 0; p.kx = -sx * WALL.back; p.ky = -sy * WALL.side; if (sx) p.vx = 0; if (sy) p.vy = 0;
  if (p.scraped > 0) return; p.scraped = WALL.every; const n = s.hull * (g.hard ? WALL.hard : WALL.normal); if (p.inv <= 0 || !g.hard) { p.hull -= n; if (!g.hard) p.hull = Math.max(1, p.hull); emit(g, 'number', { x: p.x, y: p.y - 22, value: Math.max(1, Math.round(n)), hurt: true }); if (g.hard) g.steam = 0; } emit(g, 'crash', { x: p.x + sx * 16, y: p.y + sy * 8, soft: !g.hard });
}
export const bullet = (g, x, y, a, speed, r = 3, look = 'ember') => { const v = speed * paceOf('shot', g.threat) * (g.ship === 'eclipse' ? .85 : 1); if (g.bullets.length < 340) { const b = { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r, look, t: 0, from: g.shooter, dmg: (6 + grade(g) * 2.4) * RISE.blow(g.threat) }; g.bullets.push(b); return b; } };
export const aim = (g, f) => { const m = g.mark || g.player; return Math.atan2(m.y - f.y, m.x - f.x); };
export const closest = (g, x, y, reach, skip) => { let best = null, d = reach * reach; among(g, x, y, reach, f => { const e = (f.x - x) ** 2 + (f.y - y) ** 2; if (e >= d || f.gone || f.shy || skip?.has(f) || isRig(f) && f.nodes || !seen(g, f, -20)) return; d = e; best = f; }); return best; };
export function blast(g, x, y, r, dmg, id) { let n = 0; [r, dmg] = swell(g, x, y, r, dmg, id); if (g.ship === 'arsenal') dmg *= 1.15; emit(g, 'blast', { x, y, r, small: id === 'micro' }); among(g, x, y, r, f => { if (!f.gone && near(f, x, y, r)) { n++; strike(g, f, dmg, id); if (!f.gone) inBlast(g, f, id); } }, true); if (!g.lane) rattle(g, x, y, r, dmg); several(g, n); for (let a = -r; a <= r; a += TILE * .7) for (let b = -r; b <= r; b += TILE * .7) if (a * a + b * b < r * r) hitTile(g, x + a, y + b, dmg * .5); return n; }
// A missile that reaches something. Those of a cluster leave smaller ones behind.
function explode(g, q, s) { q.gone = true; g.golden = q.golden; const n = blast(g, q.x, q.y, q.blast * s.area, q.dmg, q.id); g.golden = false; if (q.left && n) split(g, q); else if (q.id === 'micro' && n) lastBranch(g, q); }
// The barrier vessel stops what comes from the front.
const shielded = (f, dir) => (FOES[f.kind].guard || f.guard) && dir === -f.dir;

// ── Weapons: all fire on their own ─────────────────────────────────────────────────────────
const FIRE = {
  ...ARMS,
  cannon(g, w) { const p = g.player, d = p.dir; for (let i = 0; i < w.shots; i++) { const k = i - (w.shots - 1) / 2, a = w.fan ? k * w.fan / (w.shots - 1) : 0; g.shots.push({ id: 'cannon', kind: 'pulse', x: p.x + d * 16, y: p.y + k * 5, vx: Math.cos(a) * 400 * d, vy: Math.sin(a) * 400, r: 3, dmg: w.dmg, pierce: (w.pierce || 0) + (g.ship === 'railgun'), gold: !!w.fan }); } emit(g, 'shot'); },
  laser(g, w, s) { const p = g.player, width = w.width * s.area; for (const back of w.rear ? [1, -1] : [1]) { const dir = p.dir * back, len = rayLength(g.world, p.x + dir * 14, p.y, dir, Math.min(560, g.view.w + 60)); hitTile(g, p.x + dir * (16 + len), p.y, w.dmg); if (!g.lane) rake(g, p.x + dir * 14, p.y, dir * len, width / 2, w.dmg); g.beams.push({ back, len, width, t: 0, life: w.steady ? .15 : .22, steady: w.steady }); let n = 0; for (const f of g.foes) { if (f.head != null) { if (f.hull?.some(h => (h.x - p.x) * dir > -h.r && (h.x - p.x) * dir < len + 14 + h.r && Math.abs(h.y - p.y) < h.r + width / 2)) { n++; strike(g, f, w.dmg, 'laser', w.steady); } continue; } const e = (f.x - p.x) * dir, r = FOES[f.kind].r; if (!f.gone && e > -r && e < len + 14 + (FOES[f.kind].parts ? 60 : r) && Math.abs(f.y - p.y) < r + width / 2) { n++; strike(g, f, w.dmg * (shielded(f, dir) ? .4 : 1), 'laser', w.steady); } } several(g, n); } if (!w.steady) emit(g, 'laser'); },
  // The turret has gone to the side of the hull that looks where the ship is heading.
  turret(g, w) { for (const t of w.second ? [g.turret, g.turret.twin] : [g.turret]) if (t) this.round(g, w, t); const since = g.time - (g.turret.at ?? -9); g.turret.at = g.time; emit(g, 'rattle', { every: since < .3 ? since : 0 }); },
  round(g, w, t) { const c = Math.cos(t.a), s = Math.sin(t.a); t.kick = 1; t.side = -(t.side || 1); if (solidAt(g.world, t.x, t.y)) return; for (let i = 0; i < w.barrels; i++) { const k = w.barrels > 1 ? (i - .5) * 5 : 0, a = t.a + (g.rng() - .5) * .09; g.shots.push({ id: 'turret', kind: 'round', x: t.x + c * 9 - s * k, y: t.y + s * 9 + c * k, vx: Math.cos(a) * 540, vy: Math.sin(a) * 540, r: 2.5, dmg: w.dmg, pierce: +(g.ship === 'railgun') }); } },
  missile(g, w) { const p = g.player; for (let i = 0; i < w.shots; i++) g.shots.push({ id: 'missile', kind: 'missile', x: p.x - p.dir * 4, y: p.y, a: (p.dir > 0 ? 0 : Math.PI) + (i % 2 ? 1 : -1) * (.7 + (i >> 1) * .35), speed: 90, vx: 0, vy: 0, r: 4, dmg: w.dmg, blast: w.blast, life: 3.2 }); emit(g, 'missile'); },
  option(g, w) { for (const o of g.options) { let a = g.player.dir > 0 ? 0 : Math.PI; if (g.turret && rank(g, 'crossfire')) a = g.turret.a; else if (w.aim) { const f = closest(g, o.x, o.y, 360); if (f) a = Math.atan2(f.y - o.y, f.x - o.x); } if (!solidAt(g.world, o.x, o.y)) g.shots.push({ id: 'option', kind: 'dot', x: o.x, y: o.y, vx: Math.cos(a) * 370, vy: Math.sin(a) * 370, r: 3, dmg: w.dmg, pierce: (w.pierce || 0) + (g.ship === 'railgun'), gold: !!w.aim }); } },
  field(g, w, s) { const p = g.player, r = w.radius * s.area; let n = 0; for (const f of g.foes) if (!f.gone && near(f, p.x, p.y, r)) { n++; strike(g, f, w.dmg, 'field', true); if (w.slow) f.slow = .5; } several(g, n); },
  arc(g, w, s) { const done = new Set(), reach = w.reach * s.area; let x = g.player.x, y = g.player.y; const path = [[x, y]]; for (let i = 0; i < w.jumps + (g.ship === 'tempest' ? 2 : 0); i++) { const f = closest(g, x, y, i ? reach * .75 : reach, done); if (!f) break; done.add(f); x = f.x; y = f.y; path.push([x, y]); } for (const f of done) strike(g, f, w.dmg, 'arc'); several(g, done.size); if (path.length > 1) { g.lines.push({ path, t: 0, life: .2 }); emit(g, 'arc'); } else g.timers.arc = .15; },
};
// The most dangerous one in sight: bosses and elites first, then whoever is closest.
const menace = g => { let best = null, most = -1e9; for (const f of g.foes) { if (f.gone || f.kind === 'keeper' || f.shy || isRig(f) || !seen(g, f, -20)) continue; const i = FOES[f.kind], n = (i.boss || f.kind === 'node' || i.lone ? 900 : i.elite ? 600 : f.champ ? 200 : 0) - Math.hypot(f.x - g.player.x, f.y - g.player.y); if (n > most) { most = n; best = f; } } return best; };
// `open`: false while a weapon only reloads. In the Slipstream it fires with the button (rules/lane.js); what turns round the ship never stops.
export function stepWeapons(g, dt, open = true) {
  const s = stats(g), p = g.player; g.over = Math.max(0, g.over - dt); p.trail.unshift([p.x, p.y]); if (p.trail.length > 90) p.trail.length = 90;
  for (const id of Object.keys(g.weapons)) {
    const w = weaponStats(g, id);
    if (id === 'option' && !g.lane) { while (g.options.length < w.count) g.options.push({ x: p.x, y: p.y }); g.options.forEach((o, i) => { const back = p.trail[Math.min(p.trail.length - 1, (i + 1) * 10)], side = (i % 2 ? 1 : -1) * (20 + 9 * (i >> 1)), k = 1 - Math.exp(-14 * dt); o.x += (back[0] - p.dir * (6 + (i >> 1) * 10) - o.x) * k; o.y += (back[1] + side - o.y) * k; }); }
    if (id === 'turret') { const t = g.turret ||= { a: p.dir > 0 ? 0 : Math.PI, kick: 0 }; t.a = turnTo(t.a, Math.atan2(p.vy, p.vx), 9 * dt); t.kick = Math.max(0, t.kick - dt * 12); t.x = p.x + Math.cos(t.a) * 19; t.y = p.y + Math.sin(t.a) * 13; if (w.second) { const q = t.twin ||= { a: t.a, kick: 0 }, f = menace(g); q.a = turnTo(q.a, f ? Math.atan2(f.y - p.y, f.x - p.x) : t.a + Math.PI, 12 * dt); q.kick = Math.max(0, q.kick - dt * 12); q.x = p.x + Math.cos(q.a) * 21; q.y = p.y + Math.sin(q.a) * 14; } }
    if (id === 'field') g.kit.field = w.radius;
    if (id === 'pearl') {
      const halo = crown(g);
      g.orbit += w.spin * dt * (g.over > 0 ? 1.6 : 1); g.pearls.length = 0;
      for (let i = 0; i < w.count; i++) { const outer = w.double && i % 2, n = w.double ? Math.ceil(w.count / 2) : w.count, a = (outer ? -1 : 1) * g.orbit + (w.double ? i >> 1 : i) / n * 6.2832, r = w.radius * s.area * (outer ? 1.6 : 1) * halo; g.pearls.push({ x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r }); }
      for (const q of g.pearls) { if (!g.lane) graze(g, q.x, q.y, 6, w.dmg); among(g, q.x, q.y, 6, f => { if (!f.gone && f.pearl <= 0 && near(f, q.x, q.y, 6)) { f.pearl = .4; strike(g, f, w.dmg, 'pearl'); } }, true); for (const b of g.bullets) if ((b.x - q.x) ** 2 + (b.y - q.y) ** 2 < 100) { b.gone = true; emit(g, 'block', { x: b.x, y: b.y }); onPearl(g, b, q); } } continue;
    }
    g.timers[id] = (g.timers[id] ?? .3) - dt; if (g.timers[id] <= 0 && (open || id === 'field')) { g.timers[id] = w.cd * s.cooldown * (id === 'option' && g.ship === 'hive' ? .75 : 1) / hurry(g, id); FIRE[id](g, w, s); if (!g.lane) onFire(g, id, w, s); const again = gear(g, 'recycler'); if (again && w.cd > .15 && g.rng() < again) { g.timers[id] = .06; const m = rank(g, 'magazine'); if (m) { g.kit.quick = g.time < (g.kit.loaded || 0) ? Math.min(m.most, g.kit.quick + 1) : 1; g.kit.loaded = g.time + m.life; } } }
  }
  carry(g, dt, Object.assign(id => g.weapons[id] && weaponStats(g, id), { area: s.area })); if (!g.lane) { stepEvolutions(g, dt); stepOwn(g, dt); }
  const chief = boss(g), dome = chief && !(chief.hid > 0) && !(chief.enter > 0) && !(chief.morph > 0) && !chief.sleeps && !isRig(chief) && !soak(g, chief) ? chief : null, rig = chief && isRig(chief) ? chief : null;
  for (const q of g.shots) {
    if (!q.set) load(g, q); if (q.kind === 'missile') { q.life -= dt; q.arm -= dt; q.speed = Math.min(250 * (q.fast || 1), q.speed + 260 * dt); if (!q.target || q.target.gone) q.target = closest(g, q.x, q.y, q.id === 'micro' ? 240 : 420, q.skip); if (q.target) q.a = turnTo(q.a, Math.atan2(q.target.y - q.y, q.target.x - q.x), 7 * dt); q.vx = Math.cos(q.a) * q.speed; q.vy = Math.sin(q.a) * q.speed; }
    const rock = q.blast || q.kind === 'missile'; if (rock || !g.lane) { q.x += q.vx * dt; q.y += q.vy * dt; } else { if (sent(g, q, dt, 0) && !q.twice) { q.twice = true; q.dmg *= MIRROR.own; } if (stings(g, q)) { q.gone = true; continue; } } let wall = solidAt(g.world, q.x, q.y); const glass = wall && g.lane && g.world.lane.mirrors && inMirror(g.world.lane, q.x, q.y); if (glass) { if (rock) shattered(g, q, glass); else wall = false; } if (q.blast && (wall || q.life <= 0)) { explode(g, q, s); continue; } if (wall) { q.gone = true; hitTile(g, q.x, q.y, q.dmg); emit(g, 'spark', { x: q.x - q.vx * dt, y: q.y, wall: true }); continue; } if (Math.abs(q.x - p.x) > g.view.w + 40 || Math.abs(q.y - p.y) > g.view.h + 40) { q.gone = true; continue; }
    if (!g.lane && g.snares.near.length && !(q.arm > 0) && stopsShot(g, q)) { if (q.blast) explode(g, q, s); q.gone = true; emit(g, 'spark', { x: q.x, y: q.y }); continue; }
    if (dome && breaks(g, dome, q, dt)) { dome.parry = (dome.parry || 0) + 1; dome.struck = { x: q.x, y: q.y, at: q }; if (q.blast) explode(g, q, s); q.gone = true; continue; }
    // A boss in pieces: its doors stop everything, and its body, whatever is not on its way to a weak point.
    if (rig && !(rig.enter > 0) && (walled(rig, q) || near(rig, q.x, q.y, q.r) && !heads(rig, q))) { rig.struck = { x: q.x, y: q.y, at: q }; emit(g, 'block', { x: q.x, y: q.y }); if (q.blast) explode(g, q, s); q.gone = true; continue; }
    if (q.arm > 0) continue; among(g, q.x, q.y, q.r, f => { if (f.gone || f === rig || q.hit?.has(f.id) || !(g.lane ? touches(g, f, q) : near(f, q.x, q.y, q.r))) return false; if (q.blast) { explode(g, q, s); return true; } const stopped = shielded(f, Math.sign(q.vx)); g.blow = q; strike(g, f, q.dmg * (stopped ? FOES[f.kind].boss ? .35 : .15 : 1), q.id, stopped); g.blow = null; emit(g, stopped ? 'block' : 'spark', { x: q.x, y: q.y }); if (stopped || f.struck?.at === q) return q.gone = true; if (q.pierce-- > 0) (q.hit ||= new Set()).add(f.id); else return q.gone = true; }, true);
  }
  for (const list of [g.beams, g.lines]) for (const b of list) if ((b.t += dt) > b.life) b.gone = true;
}

// In the Slipstream: the ship power and what each ship does by itself. Rules/lane.js moves the rest.
export function stepAboard(g, dt, open) {
  const own = g.shots.filter(q => q.id === 'lane'), n = g.shards.length, p = g.player; g.shots = g.shots.filter(q => q.id !== 'lane'); stepWeapons(g, dt, open);
  // What stands on something stays where it is, whatever pulls at it.
  const held = g.foes.filter(f => f.way === 'ground' || f.way === 'hatch' || f.way === 'mid' || MACHINE[f.way]).map(f => [f, f.x, f.y]); habits(g, dt); stepPower(g, dt); escort(g, dt); ail(g, dt); for (const [f, x, y] of held) { f.x = x; f.y = y; }
  g.shards.length = Math.min(n, g.shards.length); g.shots = [...own, ...g.shots]; p.dir = 1; p.turn = 0;
}
// ── Enemies ────────────────────────────────────────────────────────────────────────────────
export function walk(g, f, dx, dy) { if (FOES[f.kind].boss) { f.x += dx; f.y += dy; return 0; } const r = Math.min(7, FOES[f.kind].r * .7); if (boxHits(g.world, f.x, f.y, r, r)) { f.x += dx; f.y += dy; return 0; } return slide(g.world, f, dx, dy, r, r); }
// Straight to the ship when it can see it; round the walls when it cannot.
export function heading(g, f) { if ((f.look = (f.look || 0) - 1) <= 0) { f.look = 14; f.clear = sight(g.world, f.x, f.y, g.mark.x, g.mark.y); } if (!f.clear && g.flow) { const d = downhill(g.flow, f.x, f.y); if (d) return Math.atan2(d[1], d[0]); } return aim(g, f); }
export function chase(g, f, speed, dt, wobble = 0) { const a = heading(g, f) + Math.sin(f.t * 5 + f.seed) * wobble; if (Math.abs(Math.cos(a)) > .2) f.dir = Math.sign(Math.cos(a)); return walk(g, f, Math.cos(a) * speed * dt, Math.sin(a) * speed * dt); }
const volley = (g, f, gun, x, y, r = gun.r || 3) => { for (let i = 0; i < gun.n; i++) { const b = bullet(g, x, y, aim(g, f) + (i - (gun.n - 1) / 2) * gun.fan, gun.v * 1.12 * RISE.swift(g.threat), r, gun.look); if (gun.way) ways(g, b, gun.way); } };
const THINK = {
  brood(g, f, dt, v) { chase(g, f, v, dt, .35); },
  dart(g, f, dt, v) { const hit = walk(g, f, f.dir * v * (f.rush ? 1.7 : 1) * dt, Math.cos(f.t * 2.6 + (f.phase || 0)) * (f.wave ?? 40) * dt); if (f.rush) { if (Math.sign(f.x - g.mark.x) === f.dir && Math.abs(f.x - g.mark.x) > g.view.w + 80) f.gone = true; if (hit & 1) f.y += (f.phase % 2 ? 1 : -1) * 60 * dt; } else if (hit & 1 || (Math.abs(f.x - g.mark.x) > g.view.w + 60 && Math.sign(f.x - g.mark.x) === f.dir)) f.dir *= -1; },
  // Comes close, keeps its distance and fires its gun.
  gunship(g, f, dt, v) { const { gun } = FOES[f.kind], d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); const gap = gun.gap * paceOf('gap', g.threat); if (d > gap || !f.clear) chase(g, f, v, dt); else { f.dir = Math.sign(g.mark.x - f.x) || 1; heading(g, f); walk(g, f, d < gap * .7 ? -f.dir * v * dt : 0, Math.sign(g.mark.y - f.y) * v * .35 * dt); } if ((f.wait -= dt) < 0 && f.clear && seen(g, f, -50)) { f.wait = gun.wait; volley(g, f, gun, f.x + f.dir * 16, f.y + 3); } },
  // Lays small mines that follow the ship.
  layer(g, f, dt, v) { const d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (d > 150 || !f.clear) chase(g, f, v, dt); else { heading(g, f); f.dir = Math.sign(g.mark.x - f.x) || 1; walk(g, f, -f.dir * v * dt, Math.sin(f.t + f.seed) * v * .5 * dt); } if ((f.wait -= dt) < 0 && seen(g, f, -50)) { f.wait = 4.2; for (let i = 0; i < FOES[f.kind].drops; i++) spawn(g, FOES[f.kind].lays, f.x + f.dir * 8, f.y + 6, { a: aim(g, f) + (i - 1) * .9 }); } },
  hunter(g, f, dt, v) { f.a = turnTo(f.a ?? aim(g, f), heading(g, f), 2.2 * dt); if (walk(g, f, Math.cos(f.a) * v * dt, Math.sin(f.a) * v * dt)) f.a = turnTo(f.a, heading(g, f), 9 * dt); if (Math.abs(Math.cos(f.a)) > .15) f.dir = Math.sign(Math.cos(f.a)); },
  // Stops, marks its line and charges.
  xiphos(g, f, dt, v) { f.wait -= dt; if (f.dash > 0) { f.dash -= dt; if (walk(g, f, Math.cos(f.a) * 240 * dt, Math.sin(f.a) * 240 * dt)) f.dash = 0; } else if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) f.dash = .7; } else { chase(g, f, v, dt); if (f.wait < 0 && f.clear && seen(g, f, -60)) { f.wait = 3; f.mark = .6; f.a = aim(g, f); f.dir = Math.sign(Math.cos(f.a)) || 1; } } },
  krill(g, f, dt, v) { chase(g, f, v, dt); if ((f.wait -= dt) < 0 && seen(g, f, -40)) { f.wait = 3.2; for (let i = 0; i < 8; i++) bullet(g, f.x, f.y, i * Math.PI / 4 + f.t, 60, 3, 'veil'); } },
  turret(g, f, dt) { const { gun } = FOES[f.kind]; f.dir = Math.sign(g.mark.x - f.x) || 1; if ((f.wait -= dt) < 0) { f.wait = gun.wait; if (Math.hypot(g.mark.x - f.x, g.mark.y - f.y) < 330 && sight(g.world, f.x, f.y, g.mark.x, g.mark.y)) volley(g, f, gun, f.x + f.dir * 8, f.y - 3); } },
  lancer,
  // Wakes up when the ship is near, and bursts.
  mine(g, f, dt) { const d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) { f.gone = true; emit(g, 'boom', { x: f.x, y: f.y, r: 16, kind: f.kind }); for (let i = 0; i < 12; i++) bullet(g, f.x, f.y, i * .5236, 92, 3, FOES[f.kind].look); } } else if (d < 84) { f.mark = .7; f.a = 0; } },
  nest(g, f, dt) { if ((f.wait -= dt) < 0) { f.wait = 3.4; if (Math.hypot(g.mark.x - f.x, g.mark.y - f.y) < 360 && g.foes.length < 420) for (let i = 0; i < 2; i++) spawn(g, 'swarmer', f.x + (i ? 8 : -8), f.y - 14); } },
  still() {},
  // Sabotage: rings of fire while the ship is near.
  generator(g, f, dt) { const { gun } = FOES[f.kind]; if ((f.wait -= dt) < 0) { f.wait = gun.wait; if (Math.hypot(g.mark.x - f.x, g.mark.y - f.y) < 330) { f.turn = (f.turn || 0) + .31; for (let i = 0; i < gun.n; i++) bullet(g, f.x, f.y, f.turn + i * gun.fan, gun.v, 3.5, home(g).veil ? 'veil' : 'ember'); } } },
  // Waits, and runs away from the ship by the longest way. It stops for breath from time to time.
  courier(g, f, dt, v) {
    const d = Math.hypot(g.player.x - f.x, g.player.y - f.y); if (!f.run && d > 250) { walk(g, f, 0, Math.sin(f.t * 2 + f.seed) * 14 * dt); return; } if (!f.run) { f.run = 1; f.puff = 5; emit(g, 'courier', { x: f.x, y: f.y }); } if (d > 640) { f.run = 0; return; }
    if ((f.puff -= dt) < -1.6) f.puff = 5; if (f.puff < 0) { f.dir = Math.sign(g.player.x - f.x) || 1; return; } const m = g.flow, x0 = f.region * REGION_W * TILE + 90, x1 = x0 + 150 * TILE;
    if ((f.think = (f.think || 0) - dt) <= 0) { f.think = .16; let best = -1e9; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832, x = f.x + Math.cos(a) * 52, y = f.y + Math.sin(a) * 52, tx = Math.floor(x / TILE) - m.x0, ty = Math.floor(y / TILE) - m.y0; if (x < x0 || x > x1 || y < 50 || y > WORLD_H - 50 || boxHits(g.world, x, y, 8, 8) || !sight(g.world, f.x, f.y, x, y)) continue; const far = tx >= 0 && ty >= 0 && tx < m.W && ty < m.H ? m.dist[ty * m.W + tx] : 60, k = (far < 0 ? 0 : far) + Math.hypot(x - g.player.x, y - g.player.y) / 26 + Math.cos(a - (f.a ?? a)) * 1.6; if (k > best) { best = k; f.a = a; } } if ((f.wait -= .16) < 0) { f.wait = 2.4; spawn(g, home(g).veil ? 'spore' : 'seeker', f.x, f.y, { a: aim(g, f), plain: true }); } }
    if (Math.abs(Math.cos(f.a || 0)) > .2) f.dir = Math.sign(Math.cos(f.a)); walk(g, f, Math.cos(f.a || 0) * v * dt, Math.sin(f.a || 0) * v * dt);
  },
  // A crack in the Veil: shut it cannot be hurt; open it lets enemies in.
  rift(g, f, dt) { const d = Math.hypot(g.player.x - f.x, g.player.y - f.y); if (d > 420) { f.shut = true; f.wait = .8; return; } if ((f.wait -= dt) < 0) { f.shut = !f.shut; f.wait = f.shut ? 1.8 : 4.2; if (!f.shut) { emit(g, 'rift', { x: f.x, y: f.y }); const mix = home(g); for (let i = 0; i < 4 + grade(g) * 2; i++) { const a = i * 1.7, x = f.x + Math.cos(a) * 26, y = f.y + Math.sin(a) * 22; if (!solidAt(g.world, x, y)) spawn(g, pickFoe(g, mix), x, y, { plain: true }); } } } },
  cargo(g, f, dt, v) { const hit = walk(g, f, f.dir * v * dt, Math.sin(f.t * 1.3 + f.seed) * 16 * dt); if (hit & 1) { f.up ||= f.y > MID * TILE ? -1 : 1; walk(g, f, 0, f.up * v * dt); } else f.up = 0; if (g.event?.id !== 'convoy') { f.convoy = false; if (!seen(g, f)) f.gone = true; } },
  // It comes when the ship stays too long. Nothing stops it, and it is faster every second.
  keeper(g, f, dt, v) { const rush = 1 + f.t / 38, a = f.a = turnTo(f.a ?? aim(g, f), aim(g, f), 1.6 * rush * dt), k = v * Math.min(6, rush); f.dir = Math.cos(a) < 0 ? -1 : 1; f.x += Math.cos(a) * k * dt; f.y += Math.sin(a) * k * dt; },
  rock(g, f, dt, v) { f.vx ??= Math.cos(f.seed) * v; f.vy ??= Math.sin(f.seed) * v; const hit = walk(g, f, f.vx * dt, f.vy * dt); if (hit & 1) f.vx *= -1; if (hit & 2) f.vy *= -1; },
  elite(g, f, dt, v) { const info = FOES[f.kind], { gun } = info, d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (d > 150 || !f.clear || info.parts == null) chase(g, f, v, dt); else { heading(g, f); f.dir = Math.sign(g.mark.x - f.x) || 1; walk(g, f, d < 110 ? -f.dir * v * dt : 0, Math.sign(g.mark.y - f.y) * v * .6 * dt); } if ((f.wait -= dt) < 0 && seen(g, f, -40)) { f.wait = gun.wait; volley(g, f, gun, f.x + f.dir * (info.parts ? 44 : 0), f.y, 4); if (info.brings && (f.beat = (f.beat || 0) + 1) % 2) for (let i = 0; i < 3; i++) spawn(g, info.brings, f.x - f.dir * 20, f.y + (i - 1) * 18); } },
  kryx: stepMantis,
  // Broadside: marks lanes and fires along them. Then it opens its hangar, and at the end it raises a shield in front.
  goliath(g, f, dt) {
    const step = phase(g, f); f.guard = step > 2 && f.t % 10 < 5; if (!keep(g, f, dt, 265, 46)) return; const n = f.beat = (f.beat || 0) + 1, lane = (y, warn) => g.lashes.push({ y, h: 10, t: 0, warn, life: warn + .5, x: f.x + f.dir * 190, dir: f.dir, look: 'gold' });
    if (n % 5 === 0) { const y = g.mark.y; for (const d of step > 1 ? [-60, 60] : [-44, 44]) lane(y + d, 1); lane(y, 1.5); emit(g, 'warn'); f.wait = 2.2; } else if (step > 1 && n % 5 === 2) { for (let i = 0; i < 3; i++) spawn(g, 'escort', f.x - f.dir * 40, f.y + 60 + i * 14, { a: aim(g, f) + (i - 1) * .7, plain: true }); f.wait = .9; } else { for (let i = 0; i < 6; i++) bullet(g, f.x + f.dir * (150 - i * 50), f.y - 20, aim(g, f) + (i - 2.5) * .1, 112); f.wait = step > 2 ? .6 : .85; }
  },
  // Fires plasma, then opens its ribs (more damage reaches it), and at the end lashes with its tentacles.
  titan(g, f, dt) {
    const step = phase(g, f); f.core = step > 1; if (!keep(g, f, dt, 275, 42)) return; const n = f.beat = (f.beat || 0) + 1, mouth = f.x + f.dir * 180, my = f.y + 16, lash = (y, h, warn) => g.lashes.push({ y, h, t: 0, warn, life: warn + .5, x: mouth, dir: f.dir, look: 'veil' }), spores = c => { for (let i = 0; i < c; i++) spawn(g, 'spore', f.x - f.dir * 20, f.y - 40 + i * 22, { a: aim(g, f) + (i - (c - 1) / 2) * .6, plain: true }); };
    if (step === 1) { if (n % 6 === 4) { lash(g.mark.y, 17, 1.1); emit(g, 'warn'); f.wait = 1.8; } else if (n % 6 === 5) { spores(3); f.wait = 1.1; } else { for (let i = 0; i < 9; i++) bullet(g, mouth, my, aim(g, f) + (i - 4) * .15, 108, 4, 'veil'); f.wait = .95; } }
    if (step === 2) { if (n % 12 === 0) { lash(g.mark.y, 17, 1); emit(g, 'warn'); f.wait = 1.2; } else if (n % 12 === 6) { spores(4); f.wait = .6; } else { f.turn = (f.turn || 0) + .37; for (let i = 0; i < 6; i++) bullet(g, f.x, f.y, f.turn + i * 1.0472, 78, 4, 'veil'); f.wait = .4; } }
    if (step === 3) { if (n % 4 < 2) { const y = g.mark.y; for (const d of n % 8 < 4 ? [-64, 0, 64] : [-34, 34]) lash(y + d, 11, .9); emit(g, 'warn'); f.wait = 1.25; } else if (n % 4 === 2) { spores(4); f.wait = .8; } else { for (let i = 0; i < 13; i++) bullet(g, mouth, my, aim(g, f) + (i - 6) * .16, 112, 4, 'veil'); f.wait = .9; } }
  },
  // Prism beams; then its core pulls the ship in; then rings of shots that stop in time and set off again.
  sentinel(g, f, dt) {
    const step = phase(g, f); g.pull = step === 2 && f.t % 9 < 5 ? 52 : 0; f.core = step > 1; if (!keep(g, f, dt, 275, 40)) return; const n = f.beat = (f.beat || 0) + 1, head = f.x + f.dir * 124, lane = (y, warn) => g.lashes.push({ y, h: 9, t: 0, warn, life: warn + .5, x: head, dir: f.dir, look: 'veil' }), ring = (c, v, warp) => { for (let i = 0; i < c; i++) { const b = bullet(g, f.x, f.y, f.t + i / c * 6.2832, v, 4, 'veil'); if (b && warp) b.warp = warp; } };
    if (step === 1) { if (n % 5 === 0) { const y = g.mark.y; [-72, -24, 24, 72].forEach((d, i) => lane(y + d, .9 + i * .16)); emit(g, 'warn'); f.wait = 2; } else { for (let i = 0; i < 7; i++) bullet(g, head, f.y, aim(g, f) + (i - 3) * .19, 112, 4, 'veil'); f.wait = .85; } }
    if (step === 2) { if (n % 10 === 0) { emit(g, 'gravity'); f.wait = .6; } else { f.turn = (f.turn || 0) + .29; for (let i = 0; i < 6; i++) bullet(g, f.x, f.y, f.turn + i * 1.0472, 80, 4, 'veil'); f.wait = .36; } }
    if (step === 3) { if (n % 5 === 0) { for (let i = 0; i < 4; i++) spawn(g, 'hunter', f.x + (i - 1.5) * 70, f.y + (i % 2 ? 110 : -110), { plain: true }); f.wait = .8; } else if (n % 5 === 3) { lane(g.mark.y - 30, .9); lane(g.mark.y + 30, 1.1); emit(g, 'warn'); f.wait = 1.2; } else { ring(20, 120, 1.35); f.wait = 1.05; } }
  },
  kraken(g, f, dt) {
    g.pull = 0; const step = phase(g, f), ready = keep(g, f, dt, 255, 44), rage = step > 1, act = Math.floor(f.t / 5.5) % 3; if (step > 2 && (f.ink = (f.ink || 0) - dt) <= 0) { f.ink = 2.1; const m = g.mark; for (let i = 0; i < 5; i++) g.zones.push({ x: m.x + Math.cos(i * 1.2566 + f.t) * 74, y: m.y + Math.sin(i * 1.2566 + f.t) * 74, r: 30, t: 0, warn: 1, life: 1.4, look: 'bolt', dmg: 22 }); } if (act !== f.turn) { f.turn = act; f.wait = .7; if (act === 1) emit(g, 'gravity'); } if (act === 1) g.pull = rage ? 70 : 56; if (!ready) return; const mouth = f.x + f.dir * 40;
    if (act === 0) { const c = rage ? 9 : 7; for (let i = 0; i < c; i++) bullet(g, mouth, f.y, aim(g, f) + (i / (c - 1) - .5) * 1.3, 98, 4, 'veil'); f.wait = 1; } if (act === 1) { f.turn = (f.turn || 0) + .4; for (let i = 0; i < 5; i++) bullet(g, mouth, f.y, f.turn + i * 1.2566, 66, 4, 'veil'); f.wait = .38; }
    if (act === 2) { g.lashes.push({ y: g.mark.y, h: 12, t: 0, warn: .85, life: 1.3, x: mouth, dir: f.dir, look: 'veil' }); emit(g, 'warn'); f.wait = rage ? .8 : 1.15; for (let i = 0; i < 2; i++) spawn(g, 'swarmer', mouth, f.y + (i ? 24 : -24), { called: f.id }); }
  },
};
// Thirds of its life. Each change is announced.
export function phase(g, f) { const now = Math.max(f.phase || 1, f.hp > f.maxHp * .66 ? 1 : f.hp > f.maxHp * .33 ? 2 : 3); if (now !== (f.phase || 1)) { f.phase = now; f.wait = 1.2; g.bullets.length = 0; g.fear = Math.min(FEAR_MAX - 1, g.fear + 10); emit(g, 'phase', { kind: f.kind, level: now, x: f.x, y: f.y }); } return now; }
// A boss keeps its distance in front of the ship, inside its arena, and turns when passed. True when it may attack.
export function keep(g, f, dt, gap, speed) {
  const p = g.mark || g.player, a = arena(f.region), d = p.x - f.x, w = 205; if (Math.abs(d) > 36 && Math.sign(d) !== f.dir && (f.turning = (f.turning || 0) + dt) > (f.kind === 'goliath' ? 1.7 : .5)) { f.dir = Math.sign(d); f.turning = 0; } else if (Math.sign(d) === f.dir) f.turning = 0;
  // Every few seconds it chooses another place: nearer, farther, over or under the ship. It moves with weight.
  if ((f.drift = (f.drift || 0) - dt) <= 0) { f.drift = 1.8 + g.rng() * 2.4; f.far = .8 + g.rng() * .75; f.off = (g.rng() - .5) * 190; } go(f, clamp(p.x - f.dir * gap * 1.25 * f.far, a.x0 + w, a.x1 - w), clamp(p.y + f.off + Math.sin(f.t * 1.7) * 14, a.y0 + 105, a.y1 - 105), speed * 2.5, dt); f.x = clamp(f.x, a.x0 + w, a.x1 - w); f.wait -= dt; return f.wait <= 0 && Math.abs(d) < 620;
}
export function edge(g, kind) { // A free place just outside the screen, from which the ship can be reached. More of them come from ahead.
  const p = g.player, W = g.view.w + 26, H = g.view.h + 24, m = g.flow, joined = (x, y) => { if (!m) return true; const tx = Math.floor(x / TILE) - m.x0, ty = Math.floor(y / TILE) - m.y0; return tx < 0 || ty < 0 || tx >= m.W || ty >= m.H ? null : m.dist[ty * m.W + tx] > 0; }; let spare = null;
  for (let i = 0; i < 26; i++) { const k = g.rng(), ahead = k < (kind === 'hunter' ? .2 : .55), top = k > .78; const x = top ? p.x + (g.rng() * 2 - 1) * W : p.x + (ahead ? p.dir : -p.dir) * (W + g.rng() * 20), y = top ? p.y + (g.rng() < .5 ? -1 : 1) * (H + g.rng() * 16) : p.y + (g.rng() * 2 - 1) * H; if (within(g.here, x, y) && !boxHits(g.world, x, y, 9, 9)) { const q = joined(x, y); if (q) return [x, y]; if (q == null) spare ||= [x, y]; } }
  // In a narrow place: any point of the way that is out of sight.
  for (let i = 0; m && i < 60; i++) { const n = Math.floor(g.rng() * m.dist.length); if (m.dist[n] < 12) continue; const x = (m.x0 + n % m.W + .5) * TILE, y = (m.y0 + Math.floor(n / m.W) + .5) * TILE; if ((Math.abs(x - p.x) > W - 20 || Math.abs(y - p.y) > H - 20) && within(g.here, x, y, 20) && !boxHits(g.world, x, y, 9, 9)) return [x, y]; } return spare;
}
// How many should be alive now. Like a tide: it climbs with the minutes, swells in waves of 45 s and gives a short rest after each one.
// A narrow place holds fewer of them: ROOMY is how open the ground round the ship has to be for all of them to come.
const ROOMY = .62;
export function quota(g) {
  const [few, many] = crowdOf(g), k = Math.min(1, g.stay / LENGTH), beat = g.stay % 45, fit = g.flow ? clamp(g.flow.room / ROOMY, .4, 1) : 1, over = Math.max(0, g.stay - LENGTH) / 60, base = few + (many - few) * k ** 1.15;
  if (g.beast) return many * DEVOURER.crowd;
  return base * (g.hush ?? 1) * (1 + over * .35) * (beat > 38 && g.stay > 30 ? .45 : .78 + beat / 38 * .5) * g.heat * fit * paceOf('crowd', g.threat);
}
function pickFoe(g, s, fight) { const all = Object.entries(s.mix).filter(([, [, from]]) => g.threat >= from), mix = fight ? all.slice(0, 1) : all; let n = g.rng() * mix.reduce((q, m) => q + m[1][0], 0); for (const [id, [w]] of mix) if ((n -= w) <= 0) return id; return mix[0][0]; }
// A boss comes to its hall, always from the right (rules/entrance.js). `region`: that of the hall, which may be a secret one.
export function awake(g, kind, a, region) {
  const p = g.player; for (const f of g.foes) if (f.kind === 'keeper') f.gone = true; const f = spawn(g, kind, a.x1, BOSSES[kind]?.sleeps ? (a.y0 + a.y1) / 2 : clamp(p.y, a.y0 + 150, a.y1 - 150), { region, wait: 2.2 }); comeIn(g, f, a); clearField(g, f);
  emit(g, 'boss', { kind: f.kind });
}
function direct(g, dt) {
  const fight = boss(g), p = g.player, here = g.here, s = home(g), a = arena(here), inside = p.x > a.x0 + 60 && p.x < a.x1 && p.y > a.y0 && p.y < a.y1; g.stay += dt; g.note -= dt;
  if (inside && !g.bossOf[here] && !g.hold) { if (g.beacons[here] >= BEACONS) { g.bossOf[here] = 1; awake(g, g.want || (FOES[s.boss[0]]?.rig && g.rng() < .7 ? s.boss[0] : one(g, s.boss)), a, here); } else if (g.note <= 0) { g.note = 9; emit(g, 'locked', { left: BEACONS - g.beacons[here], mission: g.missions[here] }); } }
  stepPortals(g, dt); if (g.state !== 'play' || g.here !== here) return; stepDoors(g, dt); stepSecrets(g); stepSounder(g); stepHunt(g, dt); if (s.room) { reaper(g, s.late || 80); return; }
  if ((g.spawnWait -= dt) <= 0 && fight) g.spawnWait = .45; // During the fight only the waves of the boss come.
  if (g.spawnWait <= 0) {
    g.spawnWait = .45; const alive = g.foes.reduce((n, f) => n + (!FOES[f.kind].fixed && !f.asleep), 0), want = quota(g) * (g.beast ? .4 : 1) * (g.bossOf[here] === 2 ? .7 : 1); let n = alive < want ? Math.min(13, Math.ceil((want - alive) * .2)) : g.rng() < .3 && alive < want * 1.35 ? 1 : 0;
    while (n-- > 0) {
      let kind = pickFoe(g, s, fight); if (FOES[kind].most && g.foes.filter(f => f.kind === kind && !f.child).length >= FOES[kind].most) kind = pickFoe(g, s, true); const at = edge(g, kind); if (!at) continue; const { group } = FOES[kind], prey = ward(g) && g.rng() < (g.hauler ? .4 : .6);
      if (group) { const dir = at[0] > p.x ? -1 : 1, wave = 20 + g.rng() * 40; for (let i = 0; i < group; i++) { const x = at[0] - dir * i * 30; if (!boxHits(g.world, x, at[1], 8, 8)) spawn(g, kind, x, at[1], { wave, dir, phase: i * .45 }); } n -= group - 1; } else spawn(g, kind, ...at, prey ? { prey } : {});
    }
  }
  if (!g.peace && (g.crateWait -= dt) <= 0) { g.crateWait = 18 + g.rng() * 7; const at = edge(g, 'crate'); if (at) spawn(g, 'crate', at[0] + Math.sign(p.x - at[0]) * 60, at[1]); }
  const now = 1 + Math.floor(clock(g) / THREAT); if (now > g.threat) { if (g.time > 1) emit(g, 'threat', { level: now }); g.threat = now; }
  // Fear grows with time and with every hit. Full, an elite of this region comes with a chest.
  g.fear = Math.min(FEAR_MAX, g.fear + dt * .95 * g.kit.mul.fear); if (g.fear >= FEAR_MAX && !fight && !g.beast) { const at = edge(g, 'eater'); if (at) { g.fear = 0; const busy = g.foes.some(f => FOES[f.kind].mid && !f.asleep), kind = one(g, heavies(g, here, busy)); spawn(g, kind, ...at); emit(g, 'ambush', { kind }); } }
  if (g.spawnWait < 1e6 && !fight && g.bossOf[here] < 2) reaper(g, LATE);
  if (!(g.hush < 1)) stepEvents(g, dt, !!fight || !!g.beast);
}
// A ship adrift that has been touched: the light that shows what it is, and its way to the hangar. A wreck stays where it is.
function unveil(g, o, dt) { const was = o.shown; o.shown += dt; if (was < UNVEIL.at && o.shown >= UNVEIL.at) emit(g, 'unveil', { ship: o.ship, x: o.x, y: o.y }); if (o.ship && o.shown > UNVEIL.leave) { o.gone = true; emit(g, 'depart', { x: o.x, y: o.y }); } }
export const unveiling = g => g.items.some(o => o.shown < UNVEIL.at);
// Whoever stays too long in one place is found by the Reaper. The Devourer leaves nothing for it.
function reaper(g, late) { if (g.beast || g.tale) return; if (g.stay > late - 30 && !g.warned) { g.warned = true; emit(g, 'late', { left: 30 }); } if (g.stay > late && !g.foes.some(f => f.kind === 'keeper')) { const at = edge(g, 'hunter'); if (at) { spawn(g, 'keeper', ...at); emit(g, 'late', { left: 0 }); } } }
// Beams that go on and off, and circles that burst: both hurt everybody.
export const trapState = (g, t) => { const u = (g.time + t.phase * TRAP) % TRAP; return u < 2.2 ? [0, u / 2.2] : u < 3 ? [1, (u - 2.2) / .8] : [2, (u - 3) / 1.4]; };
function hazards(g, dt) {
  const p = g.player; g.burn = (g.burn || 0) - dt; const tick = g.burn <= 0; if (tick) g.burn = .2;
  for (const t of g.world.traps) { if (Math.abs(t.x - p.x) > g.view.w + 60) continue; const [on] = trapState(g, t); if (on < 2) continue; if (Math.abs(p.x - t.x) < 16 && p.y > t.y0 - 4 && p.y < t.y1 + 4) hurt(g, 15 + grade(g) * 4, 'trap'); if (tick) for (const f of g.foes) if (!f.gone && !FOES[f.kind].fixed && !FOES[f.kind].boss && Math.abs(f.x - t.x) < 14 && f.y > t.y0 && f.y < t.y1) strike(g, f, 14 + grade(g) * 10, 'trap', true); }
  for (const z of g.zones) { z.t += dt * (g.tempo ?? 1); if (!z.hit && z.t > z.warn) { z.hit = true; emit(g, 'burst', { x: z.x, y: z.y, r: z.r, look: z.look }); if (Math.hypot(p.x - z.x, p.y - z.y) < z.r + 7) hurt(g, z.dmg + grade(g) * 3, 'zone'); for (const f of g.foes) if (!f.gone && !FOES[f.kind].boss && near(f, z.x, z.y, z.r)) strike(g, f, 40 + grade(g) * 45, 'trap', true); } if (z.t > z.life) z.gone = true; }
}
const CROWD = new Set(['brood', 'xiphos', 'gunship', 'layer', ...Object.keys(HABITS)]);
function crowd(g) { const cells = new Map(); for (const f of g.foes) { if (!CROWD.has(FOES[f.kind].mind || f.kind)) continue; const key = (f.x >> 4) * 1000 + (f.y >> 4), list = cells.get(key); if (list) { for (const o of list) { const dx = f.x - o.x, dy = f.y - o.y, d = dx * dx + dy * dy; if (d < 190 && d > .01) { const k = .7 / Math.sqrt(d); walk(g, f, dx * k, dy * k); } } list.push(f); } else cells.set(key, [f]); } }

// One step. Whatever moved the ship at once, it cannot leave it where it could not have flown to.
export function step(g, input, dt = STEP) {
  const p = g.player, { here, lane } = g, { x, y } = p; g.pressing = !!input.hold; tick(g, input, dt);
  if (!lane && !g.lane && !g.den && g.here === here && Math.hypot(p.x - x, p.y - y) > TILE * 2 && !boxHits(g.world, x, y, 15, 7) && !arrives(flow(g.world, Math.floor(x / TILE), Math.floor(y / TILE), 70, 60), p.x, p.y)) { p.x = x; p.y = y; p.vx = p.vy = 0; }
  if (g.tale) stepTale(g, dt); return g;
}
function tick(g, input, dt) {
  if (g.fresh) g.fresh = false; else g.events.length = 0; const p = g.player, s = stats(g); if (g.state !== 'play') return g; g.time += dt; stepWreck(g, dt); if (g.lane) { stepLane(g, input, dt); if (g.tale) stepTale(g, dt); return g; } if (g.den) { if ((input.nova || input.power) && g.den.s === 'in' && usePower(g)) onPower(g); g.kit.top = s.hull; tune(g, dt); stepDen(g, input, dt); return g; } g.heat = 1; if ((input.nova || input.power) && !g.sheathed && usePower(g)) onPower(g); g.kit.top = s.hull; tune(g, dt); if (g.kit.stasis > 0) g.kit.stasis -= dt; const still = frozen(g) || g.kit.stasis > 0, way = home(g).room ? 0 : tierOf(depth(g) - g.from + 1); if (way > g.tier) { g.tier = way; emit(g, 'arsenal', { tier: way }); }
  // With the engines off (`adrift`, story mode) nobody steers: it goes on with what it had.
  let ix = g.adrift ? 0 : input.x || 0, iy = g.adrift ? 0 : input.y || 0; const len = Math.hypot(ix, iy); if (len > 1) { ix /= len; iy /= len; }
  // The ship never stops. Steering against its course turns it round.
  if (p.turn > 0) p.turn -= dt; else if (ix * p.dir < -.35) { p.turn = .15; p.dir *= -1; p.vx = p.dir * CRUISE; emit(g, 'turn'); }
  g.steer = [ix, iy]; const mired = (p.mire = Math.max(0, (p.mire || 0) - dt)) > 0 ? QUEEN.honey.slow : 1; p.mauled = Math.max(0, (p.mauled || 0) - dt); p.sore = Math.max(0, (p.sore || 0) - dt); const goal = g.adrift ? p.dir * CRUISE * .16 : p.dir * Math.max(CRUISE, ix * p.dir * s.speed) * mired, k = 1 - Math.exp((g.adrift ? -.5 : -13) * dt); if (s.regen && p.hull < s.hull) mend(g, s.regen * dt); p.vx += (goal - p.vx) * k; p.vy += (iy * s.speed * mired - p.vy) * k; const fight = boss(g), beat = g.tempo = fight || g.beast ? tempo(s.speed, FAIR.map) : 1, late = dt * beat, pull = beat * (fight && g.pull ? Math.sign(fight.x - p.x) * g.pull : g.beast?.inhale > 0 ? Math.sign(g.beast.x - p.x) * 78 : 0); const [wasX, wasY, was] = [p.x, p.y, p.clear || 0]; const drag = fight?.drag || [0, 0], fade = Math.exp(-7 * dt); p.kx *= fade; p.ky *= fade; const mx = p.vx + (pull + drag[0] * beat) * PULL + p.kx, my = p.vy + drag[1] * beat * PULL + p.ky; p.hitWall = slide(g.world, p, mx * dt, my * dt, 15, 7); p.clear = p.hitWall ? 0 : (p.clear || 0) + dt; p.scraped = Math.max(0, (p.scraped || 0) - dt); if (p.hitWall) crash(g, p.hitWall, mx, my); travel(g, Math.hypot(p.x - wasX, p.y - wasY) * 2, dt); p.inv = Math.max(0, p.inv - dt); if (g.ship === 'ironbore' && p.hitWall) for (const [a, b] of [[24, 0], [24, -9], [24, 9], [0, 15], [0, -15], [-20, 0]]) hitTile(g, p.x + a * p.dir, p.y + b, 99);
  if ((p.calm += dt) > CALM && p.charges < s.charges && g.event?.id !== 'storm') mendShield(g, dt * flight(g) / s.recharge);
  if ((g.flowWait -= dt) <= 0) { g.flowWait = .22; g.flow = flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), 46, 34, g.flow); } const leg = g.here; direct(g, dt); if (g.state !== 'play' || g.here !== leg) return g; gatherCrowd(g); if (!g.sheathed) stepWeapons(g, dt); partCrowd(); habits(g, dt); stepPower(g, dt); stepFusions(g, dt); ail(g, dt); if (!still) { hazards(g, dt); stepSnares(g, dt); } stepHauler(g, dt); stepLoad(g, dt); escort(g, dt);
  for (const f of [...g.foes]) { const info = FOES[f.kind], far = Math.abs(f.x - p.x) > g.view.w * 1.7 + 90 || Math.abs(f.y - p.y) > g.view.h * 1.7 + 110; if (f.gone || ((info.fixed || f.asleep || f.goal && !info.elite) && far)) continue; f.flash -= dt; f.pearl -= dt; if (still && !info.lone) continue; if (f.frozen > 0 || f.snag > 0) { f.frozen -= dt; f.snag -= dt; f.wait = Math.max(f.wait, .3); continue; } f.t += late; f.slow -= dt; g.shooter = f.kind; g.mark = g.decoy || (f.prey && ward(g) || p); if (f.asleep) { if (Math.hypot(f.x - p.x, f.y - p.y) > 300) continue; f.asleep = false; if (info.elite) emit(g, 'ambush', { kind: f.kind, name: f.name }); } if (!info.boss && !info.fixed) f.wait += dt * (1 - 1 / paceOf('rest', g.threat)); if (!info.boss) f.wait -= dt * Math.min(.5, RISE.haste * (g.threat - 1)); if (info.life && f.t > info.life) { destroy(g, f); continue; } const mind = info.mid ? midMind : THINK[info.elite ? 'elite' : info.mind || f.kind] || HABITS[info.mind] || BEASTS[f.kind] || PARTS[f.kind] || RIVAL[f.kind] || ENGINES[f.kind], v = info.speed * PACE * (1 + Math.min(.36, RISE.speed * (g.threat - 1))) * (info.lone ? .7 : info.boss ? 1 : f.kind === 'courier' ? .55 : paceOf('fly', g.threat)) * (f.slow > 0 && !info.lone ? .5 : 1); if (isRig(f)) stepRig(g, f, late); else if (info.boss) stepBoss(g, f, late, () => mind(g, f, late, v)); else mind(g, f, late, v); if (info.boss && !f.sleeps && !(f.enter > 0)) tend(g, f, late); if (f.prey) bite(g, f, dt); if (far && !info.boss && !info.lone) { if (info.elite) { const at = edge(g, 'eater'); if (at) [f.x, f.y] = at; } else f.gone = true; } } g.mark = null; crowd(g);
  if (!still) intercept(g); const veiled = !still && veil(g); if (!still) for (const b of g.bullets) { if (b.gone) continue; b.t += late; if (b.way) steer(g, b, p, late); if (b.warp && b.t > .75) { if (b.t < b.warp) continue; const a = Math.atan2(p.y - b.y, p.x - b.x) + (g.rng() - .5) * .5; b.warp = 0; b.vx = Math.cos(a) * 165; b.vy = Math.sin(a) * 165; } if (b.curve) { const co = Math.cos(b.curve * late), si = Math.sin(b.curve * late), v = b.vx; b.vx = v * co - b.vy * si; b.vy = v * si + b.vy * co; b.curve *= 1 - .35 * late; } if (b.brake) { const k = Math.exp(-b.brake * late); b.vx *= k; b.vy *= k; } if (b.sway) { const l = Math.hypot(b.vx, b.vy) || 1, k = Math.cos(b.t * 6.5) * b.sway * late / l; b.x -= b.vy * k; b.y += b.vx * k; } b.x += b.vx * late; b.y += b.vy * late; if (b.t > 7 || solidAt(g.world, b.x, b.y)) fizzle(g, b); else if (veiled && veiled(b)) b.gone = true; else if (Math.abs(b.x - p.x) < b.r + 9 && Math.abs(b.y - p.y) < b.r + 4 && hurt(g, b.dmg, 'bullet:' + (b.from || ''))) b.gone = true; }
  if (p.inv <= 0) for (const f of g.foes) if (!f.gone && FOES[f.kind].dmg && !(still && !FOES[f.kind].fixed) && !(f.enter > 0) && !(f.gape > 0) && !(f.bay > 0) && near(f, p.x, p.y, 4)) { if (runOver(g, f)) continue; if (f.rush > 0 && maul(g, FIGHT.maul.rush, f.kind)) break; hurt(g, FOES[f.kind].dmg * RISE.blow(g.threat) * (f.champ ? 1.4 : 1) * (g.ship === 'grappler' ? .6 : 1), f.kind); if (!FOES[f.kind].boss && !FOES[f.kind].lone) strike(g, f, g.ship === 'grappler' ? 150 * (1 + g.level * .085) : 15); touched(g, f); break; }
  if (!still) stepRays(g, late);
  if (!still) for (const l of g.lashes) { l.t += late; if (l.by?.gone && l.t < l.warn) { l.gone = true; continue; } if (!l.hit && l.t > l.warn) { l.hit = true; emit(g, l.len ? 'ray' : 'lash'); } if (l.t > l.warn && (p.x - l.x) * l.dir > 0 && (p.x - l.x) * l.dir < (l.len || 1e9) && Math.abs(p.y - l.y) < l.h + 4) hurt(g, (22 + grade(g) * 4) * (l.dmg || 1), 'lash'); if (l.t > l.life) l.gone = true; }
  // From level 6 the magnet also empties the whole screen from time to time.
  if (s.sweep && (g.sweep -= dt) <= 0) { g.sweep = s.sweep; let n = 0; for (const q of g.shards) if (!q.pulled && Math.abs(q.x - p.x) < g.view.w && Math.abs(q.y - p.y) < g.view.h) { q.pulled = true; n++; } if (n) emit(g, 'sweep', { x: p.x, y: p.y }); }
  for (const q of g.shards) {
    q.t += dt; const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy) || 1; if (d < s.reach || q.pulled) { q.pulled = true; q.v = Math.min(520, (q.v || 60) + 700 * dt); q.x += dx / d * q.v * dt; q.y += dy / d * q.v * dt; } else if (q.t < 1.2) { q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= .93; q.vy *= .93; } else if (q.t > 60 && d > 700) q.gone = true;
    if (d < 13) { q.gone = true; g.xp += q.value * s.learn * (g.fever > 0 ? 2 : 1); emit(g, 'xp'); for (let i = 0; i < (q.n || 1); i++) { gather(g); onCrystal(g, i < q.dark); } while (g.xp >= needFor(g.level)) { g.xp -= needFor(g.level); g.level++; g.pending.push('level'); mend(g, (g.ship === 'seraph' ? 20 : 6)); } }
  }
  for (const o of g.items) {
    o.t += dt; const dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy) || 1; if (missionItem(g, o, dt) || doorItem(g, o, dt)) continue; if (o.kind === 'hulk' && !o.heard && o.shown == null && d < 520 && g.stay > 5) { o.heard = true; emit(g, 'signal', { x: o.x, y: o.y }); }
    if (o.shown != null) { unveil(g, o, dt); continue; }
    if (!o.still && d < s.reach * 1.2) { o.x += dx / d * 190 * dt; o.y += dy / d * 190 * dt; } if (d > (o.kind === 'hulk' ? 34 : o.still ? 19 : 15)) continue; let gain = null; if (o.kind === 'hulk') { o.shown = 0; if (o.ship) g.found = [...g.found, o.ship]; else earn(g, CORES.wreck, o.x, o.y); } else o.gone = true;
    if (o.secret) g.secrets++; const had = [p.hull, g.hope]; let idle = false; if (o.kind === 'credit') { const n = g.ship === 'claw' ? 2 : 1; g.credits += n; did(g, 'credits', n); } if (o.kind === 'core') (o.paid ? bank : earn)(g, o.value, o.x, o.y); if (o.kind === 'token') mint(g, o.value, o.x, o.y); if (o.kind === 'hulk') emit(g, 'found', { ship: o.ship, x: o.x, y: o.y }); if (o.kind === 'repair') { mend(g, (g.ship === 'mercy' ? 50 : 30)); if (g.ship === 'biodome') g.hope = Math.min(HOPE_MAX, g.hope + 25); idle = p.hull <= had[0] && g.hope <= had[1]; } if (o.kind === 'pulse') { idle = true; for (const q of g.shards) if (Math.hypot(q.x - p.x, q.y - p.y) < 900) { q.pulled = true; idle = false; } } if (o.kind === 'overdrive') g.over = 9; if (o.kind === 'chest' || o.kind === 'relic' || o.kind === 'jewel') g.pending.unshift(o.kind); if (o.kind === 'chest') { did(g, 'chests'); if (g.ship === 'commerce') mend(g, 25); } if (o.kind === 'scale') g.scale = true; if (o.kind === 'log') g.credits += 12;
    if (o.kind === 'module') { const list = makeOffers(g, 30).filter(q => q.from > 0 || q.kind === 'evolution' || q.kind === 'fusion'), grand = q => q.kind === 'evolution' || q.kind === 'fusion' && !q.from; gain = list.find(grand) || list[Math.floor(g.rng() * list.length)] || null; if (gain) apply(g, gain); else g.credits += AID.credit[0]; } emit(g, 'item', { kind: o.kind, x: o.x, y: o.y, gain, idle, secret: o.secret, text: o.kind === 'log' ? LOGS[g.route[o.region]] : null });
  }
  for (const key of ['foes', 'shots', 'bullets', 'shards', 'items', 'lines', 'beams', 'lashes', 'zones']) if (g[key].some(o => o.gone)) g[key] = g[key].filter(o => !o.gone);
  stepGuide(g);
  if (g.pending.length && g.state === 'play') openShop(g); return g;
}
// The ships that come to help.
const escort = (g, dt) => stepAllies(g, dt, a => { const f = closest(g, a.x, a.y, 380), q = f ? Math.atan2(f.y - a.y, f.x - a.x) : a.dir > 0 ? 0 : Math.PI; g.shots.push({ id: 'cannon', kind: 'dot', x: a.x + Math.cos(q) * 16, y: a.y, vx: Math.cos(q) * 400, vy: Math.sin(q) * 400, r: 3.5, dmg: 15 * Math.sqrt(RISE.hp(clock(g))), pierce: 1, gold: true }); });
// One that goes for what the ship protects, and touches it.
function bite(g, f, dt) { const h = ward(g); if (!h || Math.abs(f.x - h.x) > 34 || Math.abs(f.y - h.y) > 20) return; f.bite = (f.bite || 0) - dt; if (f.bite > 0) return; f.bite = .8; const n = FOES[f.kind].dmg * .8 * BLOW; if (h === g.hauler) hitHauler(g, n); else hitMast(g, h, n); }
// Where to go next: the pending step of the mission, the boss, or the way out.
export function target(g) {
  if (g.tale && g.aim) return keyTo(g, g.aim) || g.aim;
  if (g.beacons[g.here] < BEACONS && g.bossOf[g.here] < 2) { const o = goalOf(g); if (o) return keyTo(g, o) || o; }
  if (g.bossOf[g.here] < 2) return boss(g) || { x: arena(g.here).x0 + 200, y: MID * TILE, kind: 'arena' }; const o = nextPortal(g); return o ? { x: o.x, y: o.y, kind: 'gate' } : { x: arena(g.here).x0 + 200, y: MID * TILE, kind: 'arena' };
}
export { usePower as nova, frozen, dock, rank, home, depth, grade };
export { PORTAL } from './routes.js';

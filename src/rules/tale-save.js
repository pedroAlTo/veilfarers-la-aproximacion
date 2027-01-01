// What the story mode keeps. `g.saved` goes to the disk as it is, plain data, and has up to three moments of the same region:
// itself, the way in; `check`, the last checkpoint that was touched; and `spot`, where the ship was the last time anybody looked.
// The way in has only the ship and the story. The other two have the place as well: what is open, what is broken and what is left to pick up.
import { STAGE, SHIPS } from '../data/index.js';
import { TILE, MAP_W, MAP_H, REGION_W, EMPTY, CRACKED, PANEL, unlock } from './world.js';
import { newGame, stats, emit } from './game.js';
import { uncover } from './secrets.js';
import { wake } from './tale.js';
import { chapter } from './tale-book.js';
import { threatOf } from './trial.js';
import { supply } from './bench.js';

export const SEED = 1427; // the map
// Going back to a checkpoint costs credits: twice as many each time. It starts again in each region.
export const TOLL = n => 2 ** n;
const ALL = Object.keys(SHIPS), AGAIN = 6; // seconds before what follows them is on them again
const GEAR = ['weapons', 'modules', 'evolved', 'fused', 'amps', 'power', 'spent', 'pending'], KEEP = ['level', 'xp', 'credits', 'cores', 'tier', 'time', 'away', 'kills', 'free', 'hope', 'secrets'];
const FLOWN = ['rerolls', 'extras', 'steps', 'healed', 'dust', 'grit', 'secretTotal', 'revived', 'doom', 'woken', 'slain', 'crateWait', 'eventWait', 'pass', 'stay', 'over', 'fever', 'auto'];
const TOLD = ['beacons', 'bossOf', 'missions', 'hold', 'want', 'still', 'sheathed'], OWN = new Set(['mast', 'clearance']); // what goes with the story, and not with the ship
export const copy = o => JSON.parse(JSON.stringify(o)), some = (g, list) => Object.fromEntries(list.map(k => [k, g[k]]));

// ── The way in ──
// In a side stage the arsenal of the ship is asleep (rules/lane.js), and that is the one that is kept.
export const pack = g => copy({ leg: g.here, tale: g.tale, gear: some({ ...g, ...g.lane?.kept }, GEAR), ...some(g, KEEP) });
const routeTo = (S, leg) => S.path.slice(0, (leg ?? (S.chapter === 1 ? 0 : 2)) + 1).map(id => STAGE[id.split(':')[0]]), themeOf = (S, leg) => S.path[leg]?.split(':')[1] || null;
// The region is made with the clock at zero, so what hunts them is counted from the time that they already have.
export function unpack(save, { perks = {}, reach = 0, bench } = {}) {
  const tale = wake(save.tale), g = newGame({ seed: SEED, route: routeTo(tale, save.leg), theme: themeOf(tale, save.leg), perks, found: ALL, known: { reach }, tale }), p = supply(g, { bench }).player; g.from = g.head = 0;
  if (save.gear) { Object.assign(g, copy(save.gear)); for (const k of KEEP) if (save[k] != null) g[k] = save[k]; if (!g.slain) g.doom += g.time; const s = stats(g); p.hull = s.hull; p.charges = s.charges; } if (tale.test) g.safe = !!tale.test.safe;
  g.threat = Math.max(g.threat, threatOf(g)); // in a side stage nobody counts it again, and its enemies would be those of the first minute
  if (save.place) rebuild(g, copy(save)); if (save.gear) turnLeaf(g, 1); return g;
}
export const keep = g => { g.saved = pack(g); emit(g, 'saved'); };

// ── Any other moment ──
// The ground as it is made, to tell later what has changed in it. The turrets and the like get a number.
const ground = (w, leg) => { const out = new Uint8Array(REGION_W * MAP_H); for (let y = 0; y < MAP_H; y++) out.set(w.tiles.subarray(y * MAP_W + leg * REGION_W, y * MAP_W + (leg + 1) * REGION_W), y * REGION_W); return out; };
export function firstLook(g) { g.ground = ground(g.world, g.here); g.leaf = null; g.foes.forEach((f, i) => { f.nth = i; }); }
// Nobody is saying anything that has to be heard to the end, and there is no fight with a boss.
const quiet = g => !g.ring && !g.lane && g.tale.at !== 'boss' && (!g.talk || g.talk.chat) && g.talks.every(t => t.scene.chat);
// Nothing starts right after a talk: first that it has ended is written down.
export const idle = g => !g.talk && !g.talks.length && !g.fold;
// `g.leaf`: the story as it was at the last quiet moment. Whoever leaves in the middle of a talk finds it from its beginning, with the ship where it was.
export function turnLeaf(g, dt) {
  if (g.lane) { g.fold = false; return; }
  g.leafWait = (g.leafWait || 0) - dt; const step = S => S && S.at + (S.part || ''), was = step(g.leaf?.tale), now = step(g.tale); if (!quiet(g) || was === now && g.leafWait > 0 && !g.fold) return; g.leafWait = .5; g.fold = false; const h = g.hauler;
  g.leaf = copy({ tale: g.tale, ...some(g, TOLD), places: g.places, portals: g.portals, hauler: h && { ...h, map: null, version: -1, wait: 0 }, items: g.items.filter(o => OWN.has(o.kind)) });
  // What has been heard or decided is not asked again: a step of the story goes with the last checkpoint, wherever that is.
  const c = was && was !== now && g.saved?.check; if (c && c.leg === g.here) { g.saved.check = { ...snap(g), at: c.at }; emit(g, 'saved'); }
}
// The whole moment, or null when there is nothing to keep yet.
export function snap(g) {
  const L = g.leaf, w = g.world, leg = g.here, p = g.player; if (!L || g.lane || g.saved?.leg !== leg || g.state !== 'play' && g.state !== 'talk') return null;
  const now = ground(w, leg), cover = new Set((g.cover?.list || []).flatMap(s => s.tiles)), cells = [], X0 = leg * REGION_W; for (let i = 0; i < now.length; i++) if (now[i] !== g.ground[i] && !cover.has(Math.floor(i / REGION_W) * MAP_W + X0 + i % REGION_W)) cells.push(i, now[i]);
  const own = o => OWN.has(o.kind), round = n => Math.round(n * 10) / 10;
  return copy({
    ...pack(g), tale: L.tale, credits: g.credits - ((g.tale.earned || 0) - (L.tale.earned || 0)), told: some(L, TOLD), flown: some(g, FLOWN), at: { x: round(p.x), y: round(p.y), dir: p.dir, hull: p.hull, charges: p.charges },
    scent: g.beast && !g.beast.gone ? { hp: g.beast.hp, t: g.beast.t, crack: g.beast.crack, wait: AGAIN } : g.scent,
    place: {
      cells, open: w.doors.filter(d => d.region === leg && (d.open || d.seal)).map(d => d.id), rooms: w.secrets.filter(s => s.region === leg).map(s => [s.rooms.filter(q => q.open).length, s.rooms.map(q => +!!q.sounded)]), whole: [...w.blind.keys()], foes: g.foes.filter(f => f.nth != null && !f.gone).map(f => f.nth),
      items: [...g.items.filter(o => !own(o) && !o.gone), ...L.items], shards: g.shards.map(q => [round(q.x), round(q.y), round(q.value), ...q.n > 1 || q.dark ? [q.n || 1, q.dark || 0] : []]), places: L.places, portals: L.portals, hauler: L.hauler,
    },
  });
}
// Over a region just made, all that had been done in it.
function rebuild(g, q) {
  const w = g.world, leg = g.here, P = q.place, p = g.player, X0 = leg * REGION_W; g.tale = wake(q.tale); g.tale.said = false; Object.assign(g, q.told, q.flown, { talks: [], talk: null, ring: null, places: P.places, portals: P.portals, hauler: P.hauler, scent: q.scent });
  w.secrets.filter(s => s.region === leg).forEach((s, i) => { const [n, sounded] = P.rooms[i] || [0, []]; for (let k = 0; k < n; k++) uncover(g, s, k); s.rooms.forEach((r, k) => { r.sounded = !!sounded[k]; }); });
  for (let k = 0; k < P.cells.length; k += 2) w.tiles[Math.floor(P.cells[k] / REGION_W) * MAP_W + X0 + P.cells[k] % REGION_W] = P.cells[k + 1];
  for (const d of w.doors) if (d.region === leg && P.open.includes(d.id)) { d.open = false; unlock(w, d); d.u = 1; }
  for (const i of w.hp.keys()) if (w.tiles[i] !== CRACKED && w.tiles[i] !== PANEL) w.hp.delete(i); const whole = new Set(P.whole); for (const i of w.blind.keys()) if (!whole.has(i)) w.blind.delete(i); w.version++;
  g.secretTotal = q.flown.secretTotal; g.foes = g.foes.filter(f => P.foes.includes(f.nth)); g.items = P.items; g.shards = P.shards.map(([x, y, value, n = 1, dark = 0]) => ({ x, y, value, n, dark, t: 2, vx: 0, vy: 0 }));
  Object.assign(p, { x: q.at.x, y: q.at.y, dir: q.at.dir, hull: Math.min(p.hull, q.at.hull ?? 1e9), charges: Math.min(p.charges, q.at.charges ?? 1e9), inv: 2 }); g.leaf = null;
}

// ── Killed ──
// What going back to the last checkpoint costs, and what there is to pay with. Credits are never lost: neither those that have been found since then, nor those of a purchase that is undone.
export function toll(g) { const c = g.saved?.check; if (!c || c.leg !== g.here) return null; const cost = TOLL(g.tale.paid || 0), purse = Math.max(g.credits, c.credits); return { cost, purse, can: purse >= cost }; }
// It is 14:27 again. Only those who are awake remember, and one of them says so.
export function again(save, how) { save.tale.deaths++; const g = unpack(save, how); if (g.here !== 1) chapter(g.tale).back(g, g.tale); return g; }
export function fallBack(g, how) {
  const q = g.saved, t = toll(g), S = g.tale, P = S.past, p = g.player; q.spot = null; let next; const over = { ...S.over, ...S.begun }; /* what has begun to be said is not said again */ if (P && S.flags.day !== 2) (P.falls ||= []).push([Math.round(p.x), Math.round(p.y)]); // the first of two equal days: somebody will remember it
  if (t?.can) { const c = q.check; c.credits = t.purse - t.cost; c.at.hull = c.at.charges = null; Object.assign(c.tale, { paid: (S.paid || 0) + 1, deaths: S.deaths + 1, visits: S.visits, past: P, over }); next = again(copy({ ...c, tale: { ...c.tale, deaths: S.deaths } }), how); }
  else { q.check = null; q.credits = Math.max(q.credits, g.credits); q.tale.deaths = S.deaths + 1; q.tale.visits = S.visits; q.tale.past = P; q.tale.over = over; next = again(copy({ ...q, tale: { ...q.tale, deaths: S.deaths } }), how); }
  q.leg ??= next.here; next.saved = q; return next;
}
// Whoever left comes back to the same point.
export function goOn(q, how) { const g = unpack(copy(q.spot || q.check || q), how); q.leg ??= g.here; g.saved = q; return g; } // up to 0.48.0 it was not written which region it was

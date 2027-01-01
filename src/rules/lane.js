// The Slipstream: the rules of a stage of the old school, where the ship brings its power and what its upgrades are worth.
// Everything in the air moves with the screen; what stands on the ground stays in the world. Its numbers and its script are in data/lane.js.
import { ARRIVE, LANE, MIRROR, MID as MID_, midsOf, CLASSIC, FAIR, SHIPS, FLIERS, SCRIPT, FOES, CORES, TONGUE, JAWS, WALL, QUEEN } from '../data/index.js';
import { tempo } from './tempo.js';
import { fall } from './wreck.js';
import { LANE_BOSS } from './lane-bosses.js';
import { settling } from './entrance.js';
import { bee, spill } from './lane-queen.js';
import { STARTS, lv, nextCapsule, inside, roam, swaps, take, lose, volley, paceOfGun, steady, launch, guideMissile, explode } from './lane-arsenal.js';
import { did } from './deeds.js';
import { ground, shapeOf, streetAt, openAt, seat as stand } from './lane-map.js';
import { stepTrains } from './lane-trains.js';
import { touchesIce, hitIce } from './lane-ice.js';
import { touchesTooth, hitTooth, tipOf } from './lane-teeth.js';
import { stepDrops } from './lane-drops.js';
import { grazes, sever } from './lane-stalks.js';
import { MACHINE, place, pressed, stepThings } from './lane-machines.js';
import { stepSea, drag, slowed, calm, prick, caughtBy } from './lane-sea.js';
import { clawed, crashed, dragged, magnetic } from './lane-claws.js';
import { sawn } from './lane-jets.js';
import { meetsRig, topple, undone } from './lane-mounts.js';
import { TILE, MID, MAP_W, LANE_X, CRACKED, slide, solidAt, boxHits, clearTile } from './world.js';
import { emit, clamp, stats, earn, trapState, openShop, rough, stepAboard, HOPE_MAX, SPEED, mend, sturdy } from './game.js';
import { depth, choices, stepPortals, cross } from './routes.js';
import { nova as usePower, frozen } from './game.js';
import { gain, downed, squad, thrifty, broken, holds, chief, swift, cleared, wayOn, unpack } from './classic.js';
import { midLane, meetsMid, felt } from './midboss.js';
import { engaged, bare, stepHeart, meetsHeart, hurtHeart } from './lane-heart.js';
import { stepScraps } from './lane-scraps.js';
import { NEW, gun, whom, crew, aloft } from './lane-ways.js';
import { steer, intercept, fizzle } from './shots.js';
import { release, guide, burst, stepCharged } from './lane-shots.js';
import { inMirror } from './mirrors.js';
import { sent, stings, strays, shattered } from './echoes.js';
export const CY = MID * TILE, HALF = LANE.half * TILE;
export const X0 = LANE_X * TILE, KEPT = ['weapons', 'evolved', 'turret', 'options', 'pearls'];
// Out of the Slipstream, what these obstacles have around: nothing is left behind, and they wake up on the screen (rules/snares.js).
export const left = g => g.lane ? g.lane.x - g.view.w : -1e9, right = g => g.lane ? g.lane.x + g.view.w : g.player.x + g.view.w;
const height = g => Math.min(HALF, g.view.h) - 14;
export const progress = g => clamp((g.lane.x - X0) / TILE / LANE.stop, 0, 1);
// What the hardest of its places adds (data/lane.js, DEEP); 1 in all the others.
export const deep = (g, what) => g.world.lane.theme.deep?.[what] ?? 1;
export function enterLane(g) {
  const p = g.player; g.world.lane.t = 0; g.lane = { x: X0 + g.view.w, t: 0, scroll: LANE.scroll, ...STARTS(), wait: {}, bag: 0, guard: 0, open: 0, back: 0, charge: 0, held: false, round: 0, queue: [], rays: [], was: p.hull, fire: .3, next: 0, theme: g.world.lane.theme, groups: {}, ids: 0, hard: (g.classic ? 1 : 1 + LANE.deeper * depth(g)) * sturdy(g) * deep(g, 'hold'), trail: [], boss: null, done: false, kept: null, downed: 0, lives: LANE.lives, fell: 0, down: 0 }; g.lane.guard = worth(g).hits; if (g.classic) Object.assign(g.lane, unpack(g));
  p.hull = stats(g).hull; p.kx = p.ky = 0; p.x = g.lane.x - g.view.w * .55; p.y = CY; p.dir = 1; p.vx = p.vy = 0; Object.assign(g, { special: null, decoy: null, pull: 0, dark: 0, past: [], allies: [] }); p.trail.length = 0;
}
// What the ship is worth here: damage, pace of fire, speed, the part of each blow that reaches the hull, hits of its shield and seconds until one comes back.
export function worth(g) {
  const s = stats(g), c = SHIPS[g.ship], A = LANE.aboard; return { damage: Math.min(A.top, s.damage ** A.soft), pace: Math.max(.6, Math.min(1.1, s.cooldown)), speed: clamp(s.speed / SPEED, ...A.pace), bears: Math.max(A.least, Math.min(1, Math.sqrt(c.hull / s.hull)) * (1 - A.plate * Math.max(0, s.armour - 1))),
    hits: clamp(1 + Math.floor((s.charges - 1) / A.cells + 1e-6), 1, A.most) + (g.lane?.arms.barrier || 0), mend: LANE.mend * clamp(s.recharge / 14, .3, 1) };
}
export const lucky = (g, s = stats(g)) => g.rng() < s.crit ? Math.min(3, s.critical) : 1;
// The whole arsenal goes to sleep, the main weapon too, and comes back when the stage ends in any way: here only what is picked up fires.
function sleep(g) { const L = g.lane; if (L.kept || L.done) return; L.kept = Object.fromEntries(KEPT.map(k => [k, g[k]])); Object.assign(g, { weapons: {}, evolved: {}, turret: null, options: [], pearls: [], shots: [], beams: [], lines: [] }); }
export function wake(g) { const L = g.lane; if (!L?.kept) return; Object.assign(g, L.kept, { special: null, decoy: null, allies: [] }); L.kept = null; }

// ── What the ship fires ────────────────────────────────────────────────────────────────────
const wingman = (g, i) => { const t = g.lane.trail, q = t[Math.min(t.length - 1, (i + 1) * LANE.option.gap)] || [-30, 0]; return { x: g.lane.x + q[0], y: q[1] }; };
function shoot(g, dt, ask) {
  const L = g.lane, p = g.player, mates = () => { for (const o of g.options) volley(g, o.x + 10, o.y, LANE.option.share); }; g.options = Array.from({ length: lv(g, 'option') }, (_, i) => wingman(g, i));
  // Each press is a burst; what is held is a charge.
  const press = ask.nova || ask.fire && !L.held; if (press) { L.round = Math.max(LANE.burst, Math.ceil(LANE.press / paceOfGun(g))); L.open = LANE.aboard.open; } L.open = Math.max(0, L.open - dt); L.held = !!ask.fire; L.fire = Math.max(0, L.fire - dt); const on = L.open > 0 || L.held; if (steady(g, dt, on)) { L.fire = .2; if (on && (L.beside = (L.beside || 0) - dt) <= 0) { L.beside = paceOfGun(g); mates(); } } const open = L.round > 0 && L.fire <= 0;
  if (open) { L.round--; L.fire = paceOfGun(g); volley(g, p.x + 24, p.y, 1, true); mates(); emit(g, 'shot'); }
  launch(g, dt, L.open > 0 || L.round > 0);
  if (L.held) { const was = L.charge; L.charge = Math.min(1, L.charge + dt / LANE.wave.fill * (1 + CLASSIC.coil * lv(g, 'coil'))); if (was < 1 && L.charge === 1) emit(g, 'charged'); } else if (L.charge > 0) { if (L.charge >= LANE.wave.least) release(g, L.charge); L.charge = 0; } stepCharged(g, dt);
}
function stepShots(g, dt) {
  const L = g.lane, drift = L.scroll * dt; for (const q of g.shots) {
    if (q.id !== 'lane') continue;
    if (q.way && !guideMissile(g, q, dt)) continue;
    if (q.kind === 'charge' && !guide(g, q, dt)) { q.gone = true; burst(g, q); continue; } if (q.kind === 'missile') { q.x += q.vx * dt + drift; q.y += q.vy * dt; } else if (sent(g, q, dt, drift) && !q.twice) { q.twice = true; q.dmg *= MIRROR.own; } if (stings(g, q) && !q.wide) { q.gone = true; continue; } if (q.x > right(g) + 40 || q.x < left(g) - 40 || Math.abs(q.y - CY) > HALF + 40) { q.gone = true; continue; }
    const wide = q.wide ? q.r : 0; let wall = false; for (let y = -wide; y <= wide; y += TILE / 2) if (solidAt(g.world, q.x, q.y + y)) { chip(g, q.x, q.y + y, q.dmg); if (!y) wall = solidAt(g.world, q.x, q.y); } const glass = wall && g.world.lane.mirrors && inMirror(g.world.lane, q.x, q.y); if (glass && q.kind !== 'missile') wall = false; else if (glass) { shattered(g, q, glass); if (!q.area) emit(g, 'blast', { x: q.x, y: q.y, r: 24, small: true }); }
    if (wall && L.heart && meetsHeart(g, L.heart, q)) wall = false; // the heart is ground that can be hurt
    if (wall && q.k?.bounce) { q.vy *= -1; q.vx *= -.6; q.x += q.vx * dt * 2; q.y += q.vy * dt * 2; continue; } if (wall) { q.gone = true; if (q.area) explode(g, q); burst(g, q); emit(g, 'spark', { x: q.x - 4, y: q.y, wall: true }); continue; }
    if (!wide && q.way !== 'ground' && (pressed(g, q.x, q.y) || g.world.claws.length && clawed(g, q.x, q.y) || g.world.magnets.length && magnetic(g, q.x, q.y) || g.world.wheels.length && sawn(g, q.x, q.y) || g.world.jaws.some(o => Math.abs(o.x - q.x) < 120 && pricks(g, o, q.x, q.y)))) { q.gone = true; emit(g, 'block', { x: q.x, y: q.y }); continue; }
    if (wide) for (const b of g.bullets) if (Math.abs(b.x - q.x) < wide + 14 && Math.abs(b.y - q.y) < wide + 8) b.gone = true;
    for (const f of g.foes) if (!f.gone && !q.hit?.has(f.id) && touches(g, f, q)) { if (q.area) { explode(g, q); q.gone = true; break; } (q.hit ||= new Set()).add(f.id); const got = wound(g, f, q.dmg, q); emit(g, got ? 'spark' : 'block', { x: q.x, y: q.y }); if (!got && !wide || q.pierce-- <= 0) { q.gone = true; burst(g, q); break; } }
  }
}
// A block has 2 × 2 tiles and falls whole.
export function chip(g, x, y, dmg) {
  const whole = g.world.tileOf?.get(Math.floor(y / TILE) * MAP_W + Math.floor(x / TILE)); if (whole) { if (!whole.up) return; whole.hp -= dmg; whole.hit = g.lane.t; if (whole.hp > 0) return; for (const n of whole.tiles) { clearTile(g.world, n); g.world.tileOf.delete(n); } topple(g, whole); return; }
  const tx = Math.floor(x / TILE) & ~1, ty = Math.floor((y - CY + HALF) / TILE / 2) * 2 + MID - LANE.half, i = ty * MAP_W + tx, hp = g.world.hp.get(i); if (hp == null) return; if (hp > dmg) { g.world.hp.set(i, hp - dmg); return; } const to = g.world.bales?.get(i), all = to == null ? [i] : [to, to + 2]; for (const n of all) for (const k of [0, 1, MAP_W, MAP_W + 1]) clearTile(g.world, n + k); if (to != null) { for (const n of all) g.world.bales.delete(n); emit(g, 'bale', { x: ((to % MAP_W) + 2) * TILE, y: (Math.floor(to / MAP_W) + 1) * TILE }); return; }
  x = (tx + .5) * TILE + 8; y = (ty + .5) * TILE + 8; emit(g, 'crumble', { x: (Math.floor(x / TILE) + .5) * TILE, y: (Math.floor(y / TILE) + .5) * TILE }); }

// ── Its enemies ────────────────────────────────────────────────────────────────────────────
const tough = f => FOES[f.kind].r + 3;
export function touches(g, f, q) {
  if (f === g.lane.boss) return LANE_BOSS[f.kind].meets(g, f, q); if (f.role === 'heart') return meetsHeart(g, f, q); if (f.role === 'bubble') return caughtBy(f, q); if (f.role === 'stalk') return !!f.bend && grazes(f, q.x, q.y, q.r, q.r); if (f.role === 'icicle') return !!f.s && touchesIce(f, q.x, q.y, q.r, q.r); if (f.role === 'tooth') return f.s === 'up' && touchesTooth(f, q.x, q.y, q.r, q.r); if (f.mount) return !!meetsRig(f, q.x, q.y, q.r, q.r); if (f.way === 'mid') return meetsMid(f, q.x, q.y, q.r); const d = FOES[f.kind], R = tough(f) + q.r; return d.parts ? Math.abs(f.y - q.y) < R && d.parts.some(p => Math.abs(f.x + p * f.dir - q.x) < R) : (f.x - q.x) ** 2 + (f.y - q.y) ** 2 < R * R;
}
// A blow of the ship power. What nobody aims, such as a burst or a spark, looks for the open spot of a boss, and does less.
export function struck(g, f, amount, id) {
  const A = LANE.aboard, L = g.lane, q = g.blow, dmg = amount * worth(g).damage * lucky(g) * A.power; if (f !== L.boss) { wound(g, f, dmg, q || f); return; }
  if (q) { wound(g, f, dmg, q); return; } const [x, y] = LANE_BOSS[f.kind].spot?.(f) || [f.x, f.y]; wound(g, f, dmg * A.bare, { x, y: id === 'laser' ? g.player.y : y, r: 6 });
}
// False when the blow does nothing.
export function wound(g, f, dmg, q) {
  if (f.gone) return false; if (f === g.lane.boss) return !!f.here && LANE_BOSS[f.kind].wound(g, f, dmg, q); if (f.role === 'heart') return hurtHeart(g, f, dmg); if (f.role === 'bubble') return prick(g, f, q); if (f.role === 'stalk') return sever(g, f, q); if (f.role === 'icicle') return hitIce(g, f, dmg, q); if (f.role === 'tooth') return hitTooth(g, f, dmg); if (f.x > right(g) + 6) return false; if (f.mount && q !== f && q.r != null && meetsRig(f, q.x, q.y, q.r, q.r) !== 'head') return false; const spot = FLIERS[f.role].spot; if (spot && q !== f && q.r != null && !q.echo && Math.abs(q.y - f.y) > spot + q.r) return false; f.hp -= f.way === 'mid' ? dmg * felt(f, q) : dmg; f.flash = .08; if (f.hp <= 0) fell(g, f); return true;
}
function fell(g, f) {
  if (f.mount) undone(g, f);
  f.gone = true; g.kills++; g.lane.downed++; g.hope = Math.min(HOPE_MAX, g.hope + (f.way === 'mid' ? 22 : LANE.aboard.hope) * stats(g).hope); emit(g, 'boom', { x: f.x, y: f.y, r: f.way === 'mid' ? 30 : FOES[f.kind].r, kind: f.kind, ...(f.way === 'mid' && { foe: f }) }); downed(g, f); const s = f.squad && g.lane.groups[f.squad]; if (s) { s.down++; if (s.gives && s.down === s.n) squad(g); if (s.down === Math.ceil(s.n * LANE.gives) && s.gives || f.red) leave(g, f, 'capsule'); else if (g.rng() < .16) leave(g, f, 'credit'); }
  if (f.role === 'bee') spill(g, f); if (FLIERS[f.role]?.splits) for (const q of [-1, 0, 1]) add(g, FLIERS[f.role].splits, f.x, f.y + q * 12, { vy: q * 46 }); if (f.way === 'mid') { leave(g, f, 'capsule'); leave(g, { x: f.x + 26, y: f.y }, 'capsule'); leave(g, { x: f.x - 26, y: f.y }, 'repair'); g.bullets.length = 0; }
}
const leave = (g, f, what) => { if (g.classic && what !== 'credit') what = thrifty(g) ? 'credit' : 'capsule'; g.items.push({ x: f.x, y: clamp(f.y, CY - HALF + 60, CY + HALF - 60), kind: what === 'capsule' ? 'power' : what, ...(what === 'capsule' ? nextCapsule(g) : {}), value: 1, t: 0, lane: true }); };
// Everything holds more the further it comes out.
export const toughness = g => g.classic ? holds(g, progress(g)) : LANE.tough[0] + (LANE.tough[1] - LANE.tough[0]) * progress(g);
export function add(g, role, x, y, more = {}) { const s = FLIERS[role], who = s.as || role, kind = s.way === 'mid' ? midsOf(g.lane.theme.art)[s.mid] : g.lane.theme.cast[who] || s.kind || who, hp = s.hp * g.lane.hard * toughness(g) * (s.way === 'mid' ? LANE.bulk : 1), f = { id: ++g.ids, kind, role, x, y, y0: y, hp, maxHp: hp, t: 0, dir: -1, wait: .8 + g.rng() * (s.fire || 1), flash: 0, seed: g.rng() * 6.28, slow: 0, way: s.way, region: g.here, ...(g.lane.theme.swarm?.[who] ? { breed: g.lane.theme.swarm[who] } : {}), ...more }; g.foes.push(f); return f; }
const STANDS = ['aimer', 'ground', 'hatch']; // what stands on the floor or hangs from the ceiling
function enter(g, w) {
  const id = ++g.lane.ids, who = whom(g, w.who), s = FLIERS[who]; let x = X0 + (w.at + .5) * TILE, side = w.y; if (side < 0 && (streetAt(g.world, x) || openAt(g.world, x))) { side = 1; x += OPEN.aside; } // In the open air there is no ceiling to hang from: it stands on the street, and never on another's place. A whole squadron leaves a capsule.
  if (STANDS.includes(s.way) && streetAt(g.world, x)) for (let k = 0; k < 20 && g.foes.some(f => STANDS.includes(f.way) && Math.abs(f.x - x) < OPEN.apart); k++) x += 20;
  const all = w.n > 2 ? Math.ceil(w.n * (g.lane.thin || 1) * (1 + (g.lane.theme.deep?.more || 0))) : w.n, n = crew(who, all); g.lane.groups[id] = { n, down: 0, gives: all > 3 };
  for (let i = 0; i < n; i++) { const more = { squad: id, red: w.red && i === n - 1, i }; if (STANDS.includes(s.way)) g.world.guests = g.foes.filter(f => !f.gone && STANDS.includes(f.way)); if (s.way === 'aimer') { place(g, who, x, side, more, [40, 220]); continue; } if (s.way === 'ground' || s.way === 'hatch') { const seat = FOES[g.lane.theme.cast[w.who] || w.who].seat || 10; const at = stand(g.world, x + i * 70, side, 40, 340, seat * 1.6); more.side = side; more.tilt = at.tilt; add(g, who, at.x + Math.sin(at.tilt) * seat, at.y - side * Math.cos(at.tilt) * seat, more); } else { const y = CY + w.y * (HALF - 60) + (s.way === 'drift' ? i * 90 * (w.y > 0 ? -1 : 1) : 0); add(g, who, right(g) + 30 + i * (s.way === 'hold' ? 60 : 34), y, more); } }
}
export const fire = (g, x, y, a, v = 150, r = 4) => { v *= LANE.pace.shot * swift(g) * deep(g, 'haste'); if (g.bullets.length >= 60) return null; const b = { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r, look: 'ember', t: 0, from: g.shooter, big: g.shooter === g.lane.boss?.kind || (FOES[g.shooter]?.r || 0) > 15 }; g.bullets.push(b); return b; };
export const to = (g, f) => Math.atan2(g.player.y - f.y, g.player.x - f.x); const seen = (g, f) => f.x < right(g) - 10 && f.x > left(g) + 10;
const WAYS = {
  bee,
  sine(g, f, dt, s) { f.x -= s.v * dt; f.y = f.y0 + Math.sin(f.t * 2.6) * 62; aloft(g, f, 9); gun(g, f, dt, s); },
  // Comes in along its row, goes round in a half circle and leaves the way it came.
  loop(g, f, dt, s) { const turn = f.y0 > CY ? -1 : 1; if (!f.arc && f.x > g.lane.x - g.view.w * .3) { f.x -= s.v * dt; return; } if ((f.arc ||= .001) < Math.PI) { f.arc += s.v / 70 * dt; f.x -= Math.cos(f.arc) * s.v * dt; f.y += turn * Math.sin(f.arc) * s.v * dt; f.dir = Math.cos(f.arc) > 0 ? -1 : 1; return; } f.dir = 1; f.x += s.v * dt; if (f.x > right(g) + 60) f.gone = true; },
  // Reaches the row of the ship, and then goes straight.
  dive(g, f, dt, s) { const near = f.x < right(g) - 70; if (near && !f.set) { const d = g.player.y - f.y; f.y += clamp(d, -170 * dt, 170 * dt); f.x -= 34 * dt; if (Math.abs(d) < 10 || f.t > 2.2) f.set = true; } else f.x -= s.v * (f.set ? 1.35 : 1) * dt; },
  chase(g, f, dt, s) { f.x -= s.v * dt; if (f.x > g.player.x + 40) f.y += clamp(g.player.y - f.y, -62 * dt, 62 * dt); },
  // Takes its place, fires for a while and leaves.
  hold(g, f, dt, s) { const place = g.lane.x + g.view.w * .52 + f.i * 50; if (f.t > 9) { f.x -= s.v * dt; return; } if (f.x > place) f.x -= s.v * dt; else { f.y += Math.sin(f.t * 1.3 + f.seed) * 34 * dt; aloft(g, f, dt); if (s.gun) gun(g, f, dt, s); else if ((f.wait -= dt) <= 0) { f.wait = s.fire; const n = s.fan || 1; for (let i = 0; i < n; i++) fire(g, f.x - 18, f.y, to(g, f) + (i - (n - 1) / 2) * .24); } } },
  drift(g, f, dt, s) { f.x -= s.v * dt; f.y += (f.vy || Math.sin(f.seed) * 16) * dt; },
  ground(g, f, dt, s) { f.dir = Math.sign(g.player.x - f.x) || -1; if (s.gun) gun(g, f, dt, s); else if ((f.wait -= dt) <= 0 && seen(g, f)) { f.wait = s.fire; fire(g, f.x + f.dir * 10, f.y - f.side * 5, to(g, f), 135); } },
  hatch(g, f, dt, s) { if (f.x < g.player.x + 60 || !seen(g, f) || (f.wait -= dt) > 0) return; f.wait = (f.n = (f.n || 0) + 1) % 4 ? .35 : s.fire * 2.6; const o = add(g, 'blade', f.x, f.y - f.side * 18); o.hp = o.maxHp = 9; },
  // The ships of the middle (midboss.js): one stops the current until it falls or gets tired.
  mid(g, f, dt) { midLane(g, f, dt, (strong, why) => strikeShip(g, strong ? LANE.hit.strong : LANE.hit.normal, why)); },
};
function bringBoss(g) { const L = g.lane, kind = L.theme.boss, more = g.classic ? chief(g) : L.hard, hp = FOES[kind].hp * more * LANE.boss, f = L.boss = { id: ++g.ids, kind, x: right(g) + 190, y: CY, hp, maxHp: hp, t: 0, dir: -1, wait: 2.6, flash: 0, seed: 0, slow: 0, region: g.here, phase: 1, beat: 0 }; LANE_BOSS[kind].make(f, more * LANE.boss); g.foes.push(f); g.bossOf[g.here] = 1; emit(g, 'boss', { kind }); }
// Without losing a ship: one of the lost ships of the hangar, whichever is still missing. With none left, cores.
function spoils(g) { const all = Object.keys(SHIPS).filter(id => SHIPS[id].found != null && !g.found.includes(id)), id = all[Math.floor(g.rng() * all.length)], p = g.player; if (!id) { earn(g, CORES.boss, p.x, p.y); return; } g.found = [...g.found, id]; emit(g, 'found', { ship: id, x: p.x, y: p.y }); emit(g, 'unveil', { ship: id, x: p.x, y: p.y }); }
export function finish(g, f) {
  const L = g.lane; f.gone = true; g.kills++; for (const o of g.foes) if (!o.gone && o !== f) { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 8, kind: o.kind }); } g.bullets.length = g.lashes.length = 0; fall(g, f); emit(g, 'boom', { x: f.x, y: f.y, r: 28, kind: 'plate' }); L.done = true; if (!bare(g, f)) wake(g); g.player.mire = 0; g.shots.length = 0; calm(L);
  g.bossOf[g.here] = 2; emit(g, 'beaten', { kind: f.kind }); mend(g, 1e6); const D = L.theme.deep; earn(g, CORES.boss * 1.5 * (D?.cores || 1), f.x, f.y); if (g.classic) cleared(g); else { g.credits += D?.credits || 60; g.pending.push(...D?.prize || ['elite', 'relic']); } if (!L.fell && !g.tale) spoils(g); if (g.tale) return; const all = g.classic ? [wayOn(g)] : choices(g), W = g.world.lane, x = Math.min(L.x + g.view.w * .5, W.heart ? W.x0 + W.heart.at - W.heart.wide / 2 - 62 : 1e9); /* never inside the heart, that is solid */ all.forEach((o, i) => g.portals.push({ ...o, x, y: CY + (all.length > 1 ? i ? 118 : -88 : 0), leg: g.here, t: 0 })); /* the upper one leaves room for its name under the board */ emit(g, 'gate', { region: g.here, kind: g.route[g.here] });
}

// ── The ship ───────────────────────────────────────────────────────────────────────────────
// The shield takes one blow, whatever it is, and is gone until it comes back. Then each blow takes its part of the hull, and with no hull left that ship is lost: the next one comes with half of its pieces.
export function strikeShip(g, share, why) {
  const p = g.player, L = g.lane; if (p.inv > 0 || L.down > 0 || L.done && why !== 'scrap') return false; const W = worth(g); if (L.guard > 0) { if (L.guard-- >= W.hits) L.back = W.mend; p.inv = LANE.pause; emit(g, 'shield', { x: p.x, y: p.y, out: !L.guard }); return true; }
  if (g.classic) share = 1; else if (share < 1) share *= W.bears * rough(g);
  p.hull -= stats(g).hull * share; if (g.safe && p.hull <= .5) p.hull = stats(g).hull; if (p.hull > .5) { p.inv = LANE.pause; emit(g, 'hull', { x: p.x, y: p.y, why, amount: stats(g).hull * share }); return true; }
  p.hull = 0; L.lives--; L.fell++; lose(g); broken(g); L.charge = 0; L.round = 0; L.queue.length = L.rays.length = 0; L.down = LANE.down; calm(L); p.inv = LANE.down + LANE.safe; p.vx = p.vy = 0; for (const b of g.bullets) b.gone = true;
  emit(g, 'boom', { x: p.x, y: p.y, r: 24, kind: 'player' }); emit(g, 'hull', { x: p.x, y: p.y, why, amount: 0 }); emit(g, 'life', { left: L.lives }); return true;
}
// Against the ground, a rock, a wall or what stands on them, as the author asked: the whole shield is gone, or the ship is lost if it has none. It is thrown back, so that it can leave.
export function smash(g, why = 'wall') { const p = g.player, L = g.lane; if (p.inv > 0 || L.down > 0 || L.done) return false; if (L.guard > 0) { if (L.guard >= worth(g).hits) L.back = worth(g).mend; L.guard = 1; } return strikeShip(g, 1, why); }
function scrape(g, back, side) { const p = g.player; if (!smash(g)) return; crashed(g); if (g.lane.down > 0) return; p.kx = -back * WALL.back; p.ky = -side * WALL.side; emit(g, 'crash', { x: p.x + back * 18, y: p.y + side * 8, soft: true }); }
// Between two ships. The next one comes in from the left, by the nearest free row; with none left, the stream lets the run go.
function reborn(g, dt) {
  const L = g.lane, p = g.player; p.x = left(g) + 60; if ((L.down -= dt) > 0) return; L.down = 0;
  if (L.lives <= 0 && (g.classic || g.tale)) { wake(g); g.state = 'over'; if (g.classic) g.classic.ships = 0; emit(g, 'over'); return; }
  if (L.lives <= 0) { wake(g); L.done = L.lost = true; p.inv = 2; p.hull = Math.max(1, Math.min(L.was, stats(g).hull * LANE.thrown)); g.bossOf[g.here] = 2; emit(g, 'thrown'); cross(g, choices(g)[0]); return; }
  p.hull = stats(g).hull; if (g.classic) { L.guard = Math.max(1, L.guard); L.back ||= worth(g).mend; } for (let d = 0; d < HALF * 2; d += 4) { const at = [CY - d, CY + d].find(q => Math.abs(q - CY) < HALF && !boxHits(g.world, p.x, q, 22, 12)); if (at != null) { p.y = at; break; } } p.inv = LANE.safe; L.trail.length = 0;
}
// What the ship runs into breaks, if it is one of those that shots break.
function plough(g, x, y) { let n = 0; for (const u of [-12, 0, 12]) for (const v of [-8, 0, 8]) if (g.world.tiles[Math.floor((y + v) / TILE) * MAP_W + Math.floor((x + u) / TILE)] === CRACKED) { chip(g, x + u, y + v, 1e9); n++; } return n; }
function fly(g, ask, dt) {
  const L = g.lane, p = g.player, W = worth(g); let x = ask.x || 0, y = ask.y || 0; const len = Math.hypot(x, y), v = (LANE.speed + LANE.faster * lv(g, 'speed')) * W.speed * ((p.mire = Math.max(0, (p.mire || 0) - dt)) > 0 ? QUEEN.honey.slow : 1) * drag(L), k = 1 - Math.exp(-18 * dt); if (len > 1) { x /= len; y /= len; } p.dir = 1; p.turn = 0; const held = L.caught ? dragged(g, x, y, dt) : null, z = held ? v * held.slow : v; p.vx += (x * z - p.vx) * k; p.vy += (y * z - p.vy) * k; const fade = Math.exp(-7 * dt); p.kx *= fade; p.ky *= fade; p.inv = Math.max(0, p.inv - dt); L.ward = Math.max(0, (L.ward || 0) - dt);
  // What hangs and sways came upon the ship: it is pushed aside, and it is a crash as well.
  if (g.world.lane.hung && boxHits(g.world, p.x, p.y, 17, 6)) { const by = [3, -3, 6, -6, 10, -10, 15, -15, 21, -21, 28, -28].find(d => !boxHits(g.world, p.x + d, p.y, 17, 6)); if (by != null) { p.x += by; scrape(g, -Math.sign(by), 0); } }
  // The ground has slopes: a graze pushes the ship aside, and it is a crash, like a wall in front.
  const dx = (p.vx + p.kx + L.scroll + (L.wind || 0) * LANE.pace.wind + (held?.x || 0)) * dt, dy = p.vy + p.ky + (held?.y || 0), hit = slide(g.world, p, dx, dy * dt, 17, 6); if (hit & 1 && dx > 0) { const by = [2, -2, 4, -4, 6, -6, 9, -9, 12, -12].find(d => !boxHits(g.world, p.x + dx, p.y + d, 17, 6)); if (by != null) { p.x += dx; p.y += by; scrape(g, 0, -Math.sign(by)); } else if (plough(g, p.x + 20, p.y)) smash(g); else scrape(g, 1, 0); } if (hit & 2) scrape(g, 0, Math.sign(dy) || 1); p.x = Math.min(p.x, right(g) - 40); p.y = clamp(p.y, CY - height(g), CY + height(g));
  // Caught between a wall and the edge of the screen: it goes to the nearest free place.
  if (p.x < left(g) + 34) { p.x = left(g) + 34; if (boxHits(g.world, p.x, p.y, 17, 6)) { plough(g, p.x, p.y); smash(g); for (let d = 0; d < HALF * 2; d += 4) { const at = [p.y - d, p.y + d].find(q => Math.abs(q - CY) < HALF && !boxHits(g.world, p.x, q, 19, 8)); if (at != null) { p.y = at; p.inv = Math.max(p.inv, 1.2); break; } } } }
  if (Math.hypot(p.vx, p.vy) > 20 || !L.trail.length) { L.trail.unshift([p.x - L.x, p.y]); L.trail.length = Math.min(L.trail.length, (LANE.option.most + 1) * LANE.option.gap + 2); }
  if (L.guard < W.hits && engaged(L) && (L.back -= dt) <= 0) { L.guard++; L.back = W.mend; emit(g, 'recharge'); }
  const s = stats(g); if (s.regen && !(L.down > 0)) mend(g, Math.min(LANE.aboard.mend, s.regen) * dt); p.trail.unshift([p.x, p.y]); if (p.trail.length > 90) p.trail.length = 90;
}
// Over the avenue nothing that flies goes into the ground: it follows it.
const OPEN = { aside: 96, over: 8, apart: 100 }, over = (g, o, r) => { const y = streetAt(g.world, o.x); if (y && o.y > y - r) o.y = y - r; };
export function stepLane(g, ask, dt) {
  const L = g.lane, p = g.player; if (g.pending.length) { openShop(g); return g; } sleep(g); const pace = tempo((LANE.speed + LANE.faster * lv(g, 'speed')) * worth(g).speed, FAIR.lane), beat = g.tempo = L.boss && !L.done ? pace : 1; L.t += dt * pace; g.world.lane.t = L.heart ? g.world.lane.t + dt * pace * (g.world.lane.life ?? 1) : L.t; g.away += dt; g.doom += dt; // What stands on the way always goes at the pace of the ship; who flies, only while there is a boss. The clocks of the run wait.
  if (L.down > 0) { reborn(g, dt); if (g.lane !== L || g.state === 'over') return g; }
  if (L.done) { const on = engaged(L), up = !(L.down > 0); if (on && up && ask.power) usePower(g); if (up) fly(g, ask, dt); else if (g.special) g.special = g.decoy = null; if (on) { if (up) { shoot(g, dt, ask); stepAboard(g, dt, L.open > 0 || L.round > 0); } stepShots(g, dt); stepHeart(g, dt); } stepScraps(g, dt, on); if (g.lane !== L) return g; if (g.classic) gather(g, dt); stepPortals(g, dt); tidy(g); return g; } // with the heart of the beast in front the ship can still fire
  const mid = g.foes.some(f => f.way === 'mid' && !f.mid?.leaves), stop = X0 + LANE.stop * TILE, goal = L.x >= stop || L.pause ? 0 : mid ? LANE.scroll * LANE.mid.slow : LANE.scroll; L.scroll += (goal - L.scroll) * Math.min(1, dt * 2.4); if (L.x >= stop) L.scroll = 0; L.x += L.scroll * dt;
  for (const [i, x] of g.world.growths.entries()) if (x + 190 < right(g)) { g.world.growths.splice(i, 1); g.items.push({ x: x + 190, y: (ground(g.world, x + 190, -1) + ground(g.world, x + 190, 1)) / 2, ...(g.classic ? { kind: 'power', ...nextCapsule(g) } : { kind: 'repair' }), value: 1, t: 0, lane: true }); break; }
  while (L.next < SCRIPT.length && X0 + SCRIPT[L.next].at * TILE < right(g) + 30) { const w = SCRIPT[L.next++]; if (!g.still) enter(g, w); } if (L.x >= stop && !L.boss) bringBoss(g);
  if (!(L.down > 0)) { const own = dt * slowed(L); if (ask.power && !L.stasis) usePower(g); fly(g, ask, dt); shoot(g, own, ask); stepAboard(g, own, L.open > 0 || L.round > 0); } else if (g.special) g.special = g.decoy = null; stepShots(g, dt); const hush = frozen(g) ? 0 : 1;
  for (const f of [...g.foes]) { if (f.gone || f.role === 'heart') continue; const s = FLIERS[f.role], still = f.way === 'ground' || f.way === 'hatch' || s?.still; const slow = dt * (MACHINE[f.way] || f.way === 'mid' ? f.pace = pace : beat) * (f === L.boss ? LANE.pace.boss : f.way === 'mid' ? MID_.pace * deep(g, 'haste') : WAYS[f.way] || NEW[f.way] ? LANE.pace.fly * deep(g, 'haste') : 1) * (f === L.boss ? hush || .4 : f.frozen > 0 || f.snag > 0 ? 0 : hush * (f.slow > 0 ? .5 : 1)); f.slow -= dt; f.frozen -= dt; f.snag -= dt; f.pearl = (f.pearl || 0) - dt; f.t += slow; f.flash -= dt; g.shooter = f.kind; if (!still) f.x += L.scroll * dt; if (f === L.boss) LANE_BOSS[f.kind].think(g, f, slow); else (WAYS[f.way] || NEW[f.way] || MACHINE[f.way].think)(g, f, slow, s); if (f.gone) continue; if (!still && f !== L.boss && !MACHINE[f.way] && f.way !== 'mid') over(g, f, FOES[f.kind].r + OPEN.over); if (f !== L.boss && MACHINE[f.way]) { if (f.x < left(g) - 260) f.gone = true; else if (MACHINE[f.way].bumps(f, p)) { if (f.role === 'tooth' || f.role === 'icicle') smash(g, f.kind); else strikeShip(g, LANE.hit.normal, f.kind); } } else if (f === L.boss) { const come = settling(g, f, dt, L.x), met = LANE_BOSS[f.kind].bumps(f, p); if (met && come) { const x = p.x - ARRIVE.push * dt; if (ground(g.world, x, -1) + 9 < p.y && ground(g.world, x, 1) - 9 > p.y) p.x = x; } else if (met) strikeShip(g, LANE.hit.strong, f.kind); } else if (f.way !== 'mid' && (f.x < left(g) - 70 || Math.abs(f.y - CY) > HALF + 60)) f.gone = true; else if (f.way !== 'mid' && touchesShip(f, p) && strikeShip(g, s.hp < 40 ? LANE.hit.minor : LANE.hit.normal, f.kind)) wound(g, f, 60, { x: f.x, y: f.y, r: 0 }); else if (f.way === 'mid' && meetsMid(f, p.x, p.y, 7)) strikeShip(g, LANE.hit.strong, f.kind); }
  intercept(g); for (const b of g.bullets) { if (b.gone) continue; b.t += dt; if (b.way) steer(g, b, p, dt * beat * hush); sent(g, b, dt, L.scroll * dt, beat * hush); if (b.x < left(g) - 20 || b.x > right(g) + 60 || solidAt(g.world, b.x, b.y) && !(g.world.lane.mirrors && inMirror(g.world.lane, b.x, b.y))) fizzle(g, b); else if (strays(g, b)) b.gone = true; else if (Math.abs(b.x - p.x) < b.r + 8 && Math.abs(b.y - p.y) < b.r + 3 && strikeShip(g, b.big ? LANE.hit.normal : LANE.hit.minor, 'bullet:' + (b.from || ''))) b.gone = true; }
  for (const l of g.lashes) { l.t += dt * beat; if (l.tied) { l.x = l.by.x - (l.by.tip || 60); l.y = l.by.y + (l.off || 0); } else l.x += L.scroll * dt; if (l.by?.gone) { l.gone = true; continue; } if (!l.hit && l.t > l.warn) { l.hit = true; emit(g, 'lash'); } if (l.t > l.warn && p.x < l.x && Math.abs(p.y - l.y) < l.h + 4 && strikeShip(g, LANE.hit.strong, 'lash')) p.inv = Math.max(p.inv, 1.8); if (l.t > l.life) l.gone = true; }
  for (const t of g.world.traps) if (Math.abs(p.x - t.x) < 15 && p.y > t.y0 - 4 && p.y < t.y1 + 4 && trapState(g, t)[0] === 2) strikeShip(g, LANE.hit.strong, 'trap');
  for (const v of g.world.tongues) if (Math.abs(v.x - p.x) < v.span + 40 && tongue(g, v)?.path.some(([x, y]) => (x - p.x) ** 2 + ((y - p.y) * 1.3) ** 2 < (TONGUE.r + 8) ** 2)) strikeShip(g, LANE.hit.normal, 'flare');
  for (const o of g.world.jaws) if (Math.abs(o.x - p.x) < 140 && pricks(g, o, p.x, p.y, 13, 5)) smash(g, 'jaws'); stepThings(g, dt, pace); if (g.world.trains.length) stepTrains(g, dt * pace); stepDrops(g, dt); if (L.theme.sea) stepSea(g, dt); if (g.world.jaws.some(o => o.from != null && L.t - o.from > 2.6)) g.world.jaws = g.world.jaws.filter(o => o.from == null || L.t - o.from < 2.6);
  gather(g, dt); if (g.state !== 'play') wake(g); tidy(g); return g;
}
// What is there to pick up.
function gather(g, dt) {
  const L = g.lane, p = g.player; if (L.down > 0) return; for (const o of g.items) { o.t += dt; if (!o.lane) continue; if (!o.still) { if (o.what) roam(g, o, dt); else o.x += (L.scroll * .72 - 6) * dt; over(g, o, 16); } const d = Math.hypot(p.x - o.x, p.y - o.y); if (o.what && d > 80) o.clock = (o.clock || 0) + dt; if (d < 70 && !(o.what && swaps(g, inside(o)))) { o.x += (p.x - o.x) / d * 150 * dt; o.y += (p.y - o.y) / d * 150 * dt; } if (d < 24) { o.gone = true; const had = [p.hull, L.charge]; if (o.kind === 'power') take(g, o); else if (o.kind === 'credit') { if (g.classic) gain(g, CLASSIC.points.credit, true); else { g.credits += 2; did(g, 'credits', 2); } } else if (o.kind === 'core') { L.charge = 1; mend(g, stats(g).hull * .12); } else mend(g, stats(g).hull * .25); emit(g, 'item', { kind: o.kind, x: o.x, y: o.y, lane: true, idle: (o.kind === 'core' || o.kind === 'repair') && p.hull <= had[0] && L.charge <= had[1] }); } else if (o.x < left(g) - 30) o.gone = true; }
}
const touchesShip = (f, p) => Math.abs(f.y - p.y) < FOES[f.kind].r + 3 && Math.abs(f.x - p.x) < FOES[f.kind].r + 11;
function tidy(g) { for (const key of ['foes', 'shots', 'bullets', 'items', 'lashes', 'lines', 'beams']) if (g[key].some(o => o.gone)) g[key] = g[key].filter(o => !o.gone); }
// A tongue of fire, now: null when there is nothing, `warn` from 0 to 1 while it only glows, and then the part of the arch that burns.
export const arch = (v, k) => { const a = Math.PI * k; return [v.x - v.dir * Math.cos(a) * v.span / 2, v.y - v.side * Math.sin(a) * v.high]; };
export function tongue(g, v) {
  const T = TONGUE, whole = T.warn + T.grow + T.hold + T.leave; let t = v.from != null ? g.lane.t - v.from : (g.lane.t + v.phase * T.period) % T.period - (T.period - whole); if (t < 0 || t > whole) return null; if (t < T.warn) return { warn: t / T.warn, path: [] };
  t -= T.warn; const head = Math.min(1, t / T.grow), tail = Math.max(0, (t - T.grow - T.hold) / T.leave) ** 1.3, n = Math.max(2, Math.ceil((head - tail) * 20)); return { head, tail, path: Array.from({ length: n + 1 }, (_, i) => arch(v, tail + (head - tail) * i / n)) };
}
// How far out a tusk is, from 0 to 1, and whether it touches something of this size.
export function biting(g, o) { if (o.from != null) { const t = g.lane.t - o.from; return t < 1 ? .1 * Math.min(1, t * 3) : .1 + .9 * Math.max(0, Math.sin(Math.min(1, (t - 1) / 1.5) * Math.PI)) ** .6; } if (o.still != null) return o.still; const u = .5 - .5 * Math.cos((g.lane.t / JAWS.period + o.phase) * 6.2832); return .16 + .84 * u * u * (3 - 2 * u); }
// A tooth of a boss, as it is now: it trembles before it comes out.
export function fangNow(g, o) { const t = o.from == null ? 9 : g.lane.t - o.from; o.up = biting(g, o); o.s = t < 1 ? 'warn' : 'snap'; o.wind = Math.max(0, Math.min(1, t)) * .8; o.y = tipOf(o) + o.side * o.high * o.up * .4; return o; }
export function pricks(g, o, x, y, w = 0, h = 0) {
  if (o.fang) return touchesTooth(fangNow(g, o), x, y, w, h);
  const top = o.y - o.side * o.high * biting(g, o), bits = shapeOf(o.art), hit = (x, y) => { const u = Math.floor(((x - o.x) * o.lean / o.wide + .5) * 48), v = Math.floor((y - top) * o.side / o.high * 48); return u >= 0 && u < 48 && v >= 0 && v < 48 && bits[v * 6 + (u >> 3)] >> (7 - (u & 7)) & 1; };
  return !!(hit(x, y) || w && (hit(x - w, y) || hit(x + w, y) || hit(x, y - h) || hit(x, y + h)));
}

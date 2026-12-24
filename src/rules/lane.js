// The Slipstream: the rules of a stage of the old school, with nothing of the rest of the game but the hull and the shields of the ship.
// Everything in the air moves with the screen; what stands on the ground stays in the world. Its numbers and its script are in data/lane.js.
import { LANE, LADDER, FLIERS, SCRIPT, HARVESTER, FOES, CORES } from '../data/index.js';
import { TILE, MID, MAP_W, LANE_X, slide, solidAt, boxHits, clearTile } from './world.js';
import { emit, clamp, stats, hurt, earn, trapState, openShop, turnTo } from './game.js';
import { depth, choices, stepPortals } from './routes.js';
const X0 = LANE_X * TILE, CY = MID * TILE, HALF = LANE.half * TILE, KEPT = ['weapons', 'evolved', 'turret', 'options', 'pearls'];
const left = g => g.lane.x - g.view.w, right = g => g.lane.x + g.view.w, height = g => Math.min(HALF, g.view.h) - 14;
export const progress = g => clamp((g.lane.x - X0) / TILE / LANE.stop, 0, 1);
export function enterLane(g) {
  const p = g.player; g.lane = { x: X0 + g.view.w, t: 0, scroll: LANE.scroll, got: [], guard: 0, charge: 0, fire: .3, missile: .5, next: 0, groups: {}, ids: 0, squads: 0, hard: 1 + LANE.deeper * depth(g), trail: [], boss: null, done: false, kept: null, downed: 0 };
  p.x = g.lane.x - g.view.w * .55; p.y = CY; p.dir = 1; p.vx = p.vy = 0; Object.assign(g, { special: null, decoy: null, pull: 0, dark: 0 });
}
// The arsenal goes to sleep, and comes back when the stage ends in any way.
function sleep(g) { const L = g.lane; if (L.kept || L.done) return; L.kept = Object.fromEntries(KEPT.map(k => [k, g[k]])); Object.assign(g, { weapons: {}, evolved: {}, turret: null, options: [], pearls: [] }); }
export function wake(g) { const L = g.lane; if (!L?.kept) return; Object.assign(g, L.kept); L.kept = null; }
export const has = (g, id) => g.lane.got.filter(k => k === id).length;

// ── What the ship fires ────────────────────────────────────────────────────────────────────
const shot = (g, x, y, vx, vy, o) => g.shots.push({ id: 'lane', kind: 'pulse', x, y, vx, vy, r: 4, pierce: 0, ...o });
function volley(g, x, y, share) { const beam = has(g, 'laser'), s = beam ? LANE.laser : LANE.gun, v = LANE.gun.v; shot(g, x, y, v * (beam ? 1.25 : 1), 0, { dmg: s.dmg * share, pierce: s.pierce || 0, gold: !!beam, r: beam ? 6 : 4 }); if (has(g, 'spread')) for (const q of [-1, 1]) shot(g, x, y + q * 4, v * .94, q * v * .3, { dmg: LANE.gun.dmg * .7 * share, kind: 'dot' }); }
const wingman = (g, i) => { const t = g.lane.trail, q = t[Math.min(t.length - 1, (i + 1) * LANE.option.gap)] || [-30, 0]; return { x: g.lane.x + q[0], y: q[1] }; };
function shoot(g, dt, ask) {
  const L = g.lane, p = g.player, n = has(g, 'option'); g.options = Array.from({ length: n }, (_, i) => wingman(g, i));
  if ((L.fire -= dt) <= 0) { L.fire = has(g, 'laser') ? LANE.laser.every : LANE.gun.every; volley(g, p.x + 24, p.y, 1); for (const o of g.options) volley(g, o.x + 10, o.y, LANE.option.share); emit(g, 'shot'); }
  if (has(g, 'missile') && (L.missile -= dt) <= 0) { L.missile = LANE.missile.every; for (const q of [-1, 1]) g.shots.push({ id: 'lane', kind: 'missile', x: p.x, y: p.y + q * 8, a: q * 1.1, speed: 130, vx: 0, vy: 0, r: 6, dmg: LANE.missile.dmg, life: 2.4, pierce: 0 }); emit(g, 'missile'); }
  const was = L.charge; L.charge = Math.min(1, L.charge + dt / LANE.wave.fill); if (was < 1 && L.charge === 1) emit(g, 'charged');
  if (ask.nova && L.charge >= LANE.wave.least) { const c = L.charge, mix = ([a, b]) => a + (b - a) * c * c; shot(g, p.x + 30, p.y, LANE.wave.v, 0, { kind: 'wave', full: c, r: mix(LANE.wave.r), dmg: mix(LANE.wave.dmg), pierce: 99 }); L.charge = 0; emit(g, 'rail'); }
}
function stepShots(g, dt) {
  const L = g.lane, drift = L.scroll * dt; for (const q of g.shots) {
    if (q.kind === 'missile') { if ((q.life -= dt) <= 0) { q.gone = true; continue; } q.speed = Math.min(430, q.speed + 420 * dt); if (!q.target || q.target.gone) { let most = 1e9; q.target = null; for (const f of g.foes) { const d = Math.hypot(f.x - q.x, f.y - q.y); if (!f.gone && f.x > q.x - 20 && f.x < right(g) && d < most) { most = d; q.target = f; } } } q.a = turnTo(q.a, q.target ? Math.atan2(q.target.y - q.y, q.target.x - q.x) : 0, 6 * dt); q.vx = Math.cos(q.a) * q.speed; q.vy = Math.sin(q.a) * q.speed; }
    q.x += q.vx * dt + drift; q.y += q.vy * dt; if (q.x > right(g) + 40 || q.x < left(g) - 40 || Math.abs(q.y - CY) > HALF + 40) { q.gone = true; continue; }
    const wide = q.kind === 'wave' ? q.r : 0; let wall = false; for (let y = -wide; y <= wide; y += TILE / 2) if (solidAt(g.world, q.x, q.y + y)) { chip(g, q.x, q.y + y, q.dmg); if (!y) wall = solidAt(g.world, q.x, q.y); }
    if (wall && q.kind !== 'wave' || wall && wide) { q.gone = true; emit(g, 'spark', { x: q.x - 4, y: q.y, wall: true }); continue; }
    if (wide) for (const b of g.bullets) if (Math.abs(b.x - q.x) < wide + 14 && Math.abs(b.y - q.y) < wide + 8) b.gone = true;
    for (const f of g.foes) if (!f.gone && !q.hit?.has(f.id) && touches(g, f, q)) { (q.hit ||= new Set()).add(f.id); const got = wound(g, f, q.dmg, q); emit(g, got ? 'spark' : 'block', { x: q.x, y: q.y }); if (!got && !wide || q.pierce-- <= 0) { q.gone = true; break; } }
  }
}
function chip(g, x, y, dmg) { const i = Math.floor(y / TILE) * MAP_W + Math.floor(x / TILE), hp = g.world.hp.get(i); if (hp == null) return; if (hp > dmg) { g.world.hp.set(i, hp - dmg); g.world.changed.push(i); return; } clearTile(g.world, i); emit(g, 'crumble', { x: (Math.floor(x / TILE) + .5) * TILE, y: (Math.floor(y / TILE) + .5) * TILE }); }

// ── Its enemies ────────────────────────────────────────────────────────────────────────────
const tough = f => FOES[f.kind].r + 3;
// The Harvester is hit only through the channel between its jaws; the rest of its hull stops the shots.
function touches(g, f, q) {
  if (f.kind !== 'harvester') { const d = FOES[f.kind], R = tough(f) + q.r; return d.parts ? Math.abs(f.y - q.y) < R && d.parts.some(p => Math.abs(f.x + p * f.dir - q.x) < R) : (f.x - q.x) ** 2 + (f.y - q.y) ** 2 < R * R; }
  const x = q.x - f.x, y = Math.abs(q.y - f.y), H = HARVESTER, inside = y < H.channel + q.r * .4; if (inside) { const at = f.shutters.length ? H.at[H.at.length - f.shutters.length] : -14; return x >= at && x < at + 40; } return x > -H.long * .92 && x < H.long && y < H.body * (x < -40 ? .8 : 1);
}
// False when the blow does nothing.
export function wound(g, f, dmg, q) {
  if (f.gone) return false; if (f.kind === 'harvester') return pierce(g, f, dmg, q); if (f.x > right(g) + 6) return false; f.hp -= dmg; f.flash = .08; if (f.hp <= 0) fell(g, f); return true;
}
function fell(g, f) {
  f.gone = true; g.kills++; g.lane.downed++; emit(g, 'boom', { x: f.x, y: f.y, r: f.kind === 'gunner' ? 30 : FOES[f.kind].r, kind: f.kind }); const s = f.squad && g.lane.groups[f.squad]; if (s) { s.down++; if (s.down === s.n && s.gives || f.red) leave(g, f, 'capsule'); else if (g.rng() < .16) leave(g, f, 'credit'); }
  if (FLIERS[f.kind]?.splits) for (const q of [-1, 0, 1]) add(g, FLIERS[f.kind].splits, f.x, f.y + q * 12, { vy: q * 46 }); if (f.kind === 'gunner') { leave(g, f, 'capsule'); leave(g, { x: f.x + 26, y: f.y }, 'capsule'); leave(g, { x: f.x - 26, y: f.y }, 'repair'); g.bullets.length = 0; }
}
const leave = (g, f, what) => g.items.push({ x: f.x, y: clamp(f.y, CY - HALF + 60, CY + HALF - 60), kind: what === 'capsule' ? 'power' : what, value: 1, t: 0, lane: true });
function add(g, kind, x, y, more = {}) { const s = FLIERS[kind], hp = s.hp * g.lane.hard, f = { id: ++g.ids, kind, x, y, y0: y, hp, maxHp: hp, t: 0, dir: -1, wait: .8 + g.rng() * (s.fire || 1), flash: 0, seed: g.rng() * 6.28, slow: 0, way: s.way, region: g.here, ...more }; g.foes.push(f); return f; }
// The ground right under (or over) a point.
function ground(g, x, side) { let y = CY; while (Math.abs(y - CY) < HALF && !solidAt(g.world, x, y)) y += side * 4; return y; }
function enter(g, w) {
  const id = ++g.lane.ids, x = X0 + (w.at + .5) * TILE, s = FLIERS[w.who]; // One squadron out of two carries a capsule.
  g.lane.groups[id] = { n: w.n, down: 0, gives: w.n > 3 && g.lane.squads++ % 2 === 0 };
  for (let i = 0; i < w.n; i++) { const more = { squad: id, red: w.red && i === w.n - 1, i }; if (s.way === 'ground' || s.way === 'hatch') { const seat = FOES[w.who].seat || 10; more.side = w.y; add(g, w.who, x, ground(g, x, w.y) - w.y * seat, more); } else { const y = CY + w.y * (HALF - 60) + (s.way === 'drift' ? i * 90 * (w.y > 0 ? -1 : 1) : 0); add(g, w.who, right(g) + 30 + i * (s.way === 'hold' ? 60 : 34), y, more); } }
}
const fire = (g, x, y, a, v = 150, r = 4) => { if (g.bullets.length < 60) g.bullets.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r, look: 'ember', t: 0, from: g.shooter }); };
const to = (g, f) => Math.atan2(g.player.y - f.y, g.player.x - f.x), seen = (g, f) => f.x < right(g) - 10 && f.x > left(g) + 10;
const WAYS = {
  sine(g, f, dt, s) { f.x -= s.v * dt; f.y = f.y0 + Math.sin(f.t * 2.6) * 62; if (s.fire && (f.wait -= dt) <= 0 && seen(g, f)) { f.wait = s.fire; fire(g, f.x - 12, f.y, to(g, f)); } },
  // Comes in along its row, goes round in a half circle and leaves the way it came.
  loop(g, f, dt, s) { const turn = f.y0 > CY ? -1 : 1; if (!f.arc && f.x > g.lane.x - g.view.w * .3) { f.x -= s.v * dt; return; } if ((f.arc ||= .001) < Math.PI) { f.arc += s.v / 70 * dt; f.x -= Math.cos(f.arc) * s.v * dt; f.y += turn * Math.sin(f.arc) * s.v * dt; f.dir = Math.cos(f.arc) > 0 ? -1 : 1; return; } f.dir = 1; f.x += s.v * dt; if (f.x > right(g) + 60) f.gone = true; },
  // Reaches the row of the ship, and then goes straight.
  dive(g, f, dt, s) { const near = f.x < right(g) - 70; if (near && !f.set) { const d = g.player.y - f.y; f.y += clamp(d, -170 * dt, 170 * dt); f.x -= 34 * dt; if (Math.abs(d) < 10 || f.t > 2.2) f.set = true; } else f.x -= s.v * (f.set ? 1.35 : 1) * dt; },
  chase(g, f, dt, s) { f.x -= s.v * dt; if (f.x > g.player.x + 40) f.y += clamp(g.player.y - f.y, -62 * dt, 62 * dt); },
  // Takes its place, fires for a while and leaves.
  hold(g, f, dt, s) { const place = g.lane.x + g.view.w * .52 + f.i * 50; if (f.t > 9) { f.x -= s.v * dt; return; } if (f.x > place) f.x -= s.v * dt; else { f.y += Math.sin(f.t * 1.3 + f.seed) * 34 * dt; if ((f.wait -= dt) <= 0) { f.wait = s.fire; const n = s.fan || 1; for (let i = 0; i < n; i++) fire(g, f.x - 18, f.y, to(g, f) + (i - (n - 1) / 2) * .24); } } },
  drift(g, f, dt, s) { f.x -= s.v * dt; f.y += (f.vy || Math.sin(f.seed) * 16) * dt; },
  ground(g, f, dt, s) { f.dir = Math.sign(g.player.x - f.x) || -1; if ((f.wait -= dt) <= 0 && seen(g, f)) { f.wait = s.fire; fire(g, f.x + f.dir * 10, f.y - f.side * 5, to(g, f), 135); } },
  hatch(g, f, dt, s) { if (f.x < g.player.x + 60 || !seen(g, f) || (f.wait -= dt) > 0) return; f.wait = (f.n = (f.n || 0) + 1) % 4 ? .35 : s.fire * 2.6; const o = add(g, 'blade', f.x, f.y - f.side * 18); o.hp = o.maxHp = 9; },
  // The gunship of the middle: it stops the current until it falls or gets tired.
  mid(g, f, dt, s) {
    const L = g.lane, place = L.x + g.view.w * .5; if (f.t > LANE.mid.most) { f.x += 160 * dt; f.dir = 1; if (f.x > right(g) + 120) f.gone = true; return; } if (f.x > place) f.x -= s.v * 1.6 * dt; f.y += clamp(g.player.y - f.y, -46 * dt, 46 * dt); if (f.x > place + 60 || (f.wait -= dt) > 0) return; const n = f.beat = (f.beat || 0) + 1;
    if (n % 5 === 0) { g.lashes.push({ y: f.y, h: 13, t: 0, warn: .9, life: 1.35, x: f.x - 60, dir: -1, look: 'gold', by: f, tied: true }); emit(g, 'warn'); f.wait = 2; } else if (n % 5 === 3) { for (const q of [-1, 0, 1]) add(g, 'wasp', f.x, f.y + q * 34, { set: true }); f.wait = 1.5; } else { for (const q of [-.3, -.1, .1, .3]) fire(g, f.x - 60, f.y - 14, to(g, f) + q, 165); f.wait = s.fire; }
  },
};
function bringBoss(g) { const L = g.lane, H = HARVESTER, hp = H.core * L.hard, f = L.boss = { id: ++g.ids, kind: 'harvester', x: right(g) + 190, y: CY, hp, maxHp: hp, t: 0, dir: -1, wait: 2.6, flash: 0, seed: 0, slow: 0, region: g.here, shutters: H.at.map(() => H.shutter * L.hard), phase: 1, open: 0, beat: 0 }; g.foes.push(f); g.bossOf[g.here] = 1; emit(g, 'boss', { kind: 'harvester' }); }
// Four shutters, and then the core, which opens and shuts. Halfway it starts to charge across the screen.
function pierce(g, f, dmg, q) {
  const x = q.x - f.x, inside = Math.abs(q.y - f.y) < HARVESTER.channel + q.r * .4; if (!inside || f.t < 2) return false; f.flash = .08;
  if (f.shutters.length) { f.shutters[0] -= dmg; if (f.shutters[0] <= 0) { f.shutters.shift(); emit(g, 'boom', { x: f.x + x, y: f.y, r: 13, kind: 'plate' }); if (!f.shutters.length) { f.phase = 2; f.open = HARVESTER.open; f.wait = 1.4; g.bullets.length = 0; emit(g, 'phase', { kind: f.kind, level: 2, x: f.x, y: f.y }); } } return true; }
  if (!(f.open > 0)) return false; const half = f.maxHp / 2; f.hp = f.phase < 3 ? Math.max(half, f.hp - dmg) : f.hp - dmg; if (q.kind === 'wave') emit(g, 'number', { x: f.x, y: f.y - 24, value: Math.round(dmg), crit: true }); if (f.phase < 3 && f.hp <= half) { f.phase = 3; f.wait = 1.4; g.bullets.length = 0; emit(g, 'phase', { kind: f.kind, level: 3, x: f.x, y: f.y }); } else if (f.hp <= 0) finish(g, f); return true;
}
WAYS.harvester = (g, f, dt) => {
  const H = HARVESTER, L = g.lane, place = L.x + g.view.w * H.hold, tip = f.x - H.long, follow = v => { f.y += clamp(g.player.y - f.y, -v * dt, v * dt); f.y = clamp(f.y, CY - HALF + 74, CY + HALF - 74); }, ray = (h, warn, life, sweep) => { g.lashes.push({ y: f.y, h, t: 0, warn, life: warn + life, x: tip, dir: -1, look: 'rose', by: f, tied: true }); f.sweep = warn + life; f.still = !sweep; emit(g, 'warn'); }; f.dir = -1;
  if (f.phase > 1) { f.open -= dt; if (f.open < -H.shut) { f.open = H.open; } } f.core = f.phase > 1 && f.open > 0; if (f.sweep > 0) f.sweep -= dt;
  if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) { f.dash = 1; emit(g, 'lash'); } return; } if (f.dash) { f.x -= H.ram * f.dash * dt; if (f.x < left(g) + 120) f.dash = -.45; if (f.dash < 0 && f.x >= place) { f.x = place; f.dash = 0; f.open = H.open; } return; }
  if (f.x > place) { f.x -= 150 * dt; return; } if (!(f.sweep > 0) || !f.still) follow(f.sweep > 0 ? 28 : 58); if ((f.wait -= dt) > 0) return; const n = f.beat++;
  if (f.phase > 2 && n % 5 === 4) { f.mark = 1; f.wait = 1.6; emit(g, 'warn'); return; }
  if (n % 4 === 3) { ray(15, 1.1, f.phase > 1 ? 1.5 : .6, f.phase > 1); f.wait = f.phase > 1 ? 3 : 2.2; return; }
  if (f.phase > 1 && n % 4 === 1) { for (const q of [-1, 1]) for (let i = 0; i < 2; i++) add(g, 'wasp', f.x + 60, f.y + q * (50 + i * 26)); f.wait = 1.6; return; }
  for (const y of [-56, -34, 34, 56]) fire(g, f.x - 90, f.y + y, Math.PI, 260, 4); if (f.phase > 2) for (const q of [-.5, .5]) fire(g, f.x - 60, f.y, to(g, f) + q, 150); f.wait = f.phase > 1 ? 1.05 : 1.35;
};
function finish(g, f) {
  const L = g.lane; f.gone = true; g.kills++; for (const o of g.foes) if (!o.gone && o !== f) { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 8, kind: o.kind }); } g.bullets.length = g.lashes.length = 0; emit(g, 'boom', { x: f.x, y: f.y, r: 44, kind: 'harvester' }); wake(g); L.done = true; g.shots.length = 0;
  g.bossOf[g.here] = 2; g.player.hull = stats(g).hull; earn(g, CORES.boss * 1.5, f.x, f.y); g.credits += 60; g.pending.push('relic', 'chest'); const all = choices(g); all.forEach((o, i) => g.portals.push({ ...o, x: L.x + g.view.w * .5, y: CY + (all.length > 1 ? i ? 118 : -118 : 0), leg: g.here, t: 0 })); emit(g, 'gate', { region: g.here, kind: g.route[g.here] });
}

// ── The ship ───────────────────────────────────────────────────────────────────────────────
// A blow takes a part of the hull, whatever the hull is, and the last piece of the ladder. The Force stops three.
function strikeShip(g, share, why) {
  const p = g.player, L = g.lane; if (p.inv > 0) return false; if (L.guard > 0 && why !== 'wall') { L.guard--; p.inv = .5; if (!L.guard) L.got.splice(L.got.lastIndexOf('guard'), 1); emit(g, 'shield', { x: p.x, y: p.y }); return true; }
  const s = stats(g), bare = !p.charges; if (!hurt(g, s.hull * share + s.armour, why)) return false; p.inv = Math.max(p.inv, 1.1); if (bare && g.state === 'play') { const id = L.got.pop(); if (id) emit(g, 'pieceoff', { id }); if (id === 'guard') L.guard = 0; } return true;
}
function gain(g) { const L = g.lane, id = LADDER[L.got.length]; if (!id) { g.player.hull = Math.min(stats(g).hull, g.player.hull + stats(g).hull * .1); L.guard ||= has(g, 'guard') ? LANE.guard : 0; emit(g, 'piece', { id: null }); return; } L.got.push(id); if (id === 'guard') L.guard = LANE.guard; emit(g, 'piece', { id }); }
function fly(g, ask, dt) {
  const L = g.lane, p = g.player; let x = ask.x || 0, y = ask.y || 0; const len = Math.hypot(x, y), v = LANE.speed + LANE.faster * has(g, 'speed'), k = 1 - Math.exp(-18 * dt); if (len > 1) { x /= len; y /= len; } p.dir = 1; p.turn = 0; p.vx += (x * v - p.vx) * k; p.vy += (y * v - p.vy) * k; p.inv = Math.max(0, p.inv - dt);
  const hit = slide(g.world, p, (p.vx + L.scroll) * dt, p.vy * dt, 17, 6); if (hit & 1 && p.vx + L.scroll > 0) strikeShip(g, LANE.crash, 'wall'); p.x = Math.min(p.x, right(g) - 40); p.y = clamp(p.y, CY - height(g), CY + height(g));
  // Caught between a wall and the edge of the screen: it goes to the nearest free place.
  if (p.x < left(g) + 34) { p.x = left(g) + 34; if (boxHits(g.world, p.x, p.y, 17, 6)) { strikeShip(g, LANE.crash * 1.5, 'wall'); for (let d = 0; d < HALF * 2; d += 4) { const at = [p.y - d, p.y + d].find(q => Math.abs(q - CY) < HALF && !boxHits(g.world, p.x, q, 19, 8)); if (at != null) { p.y = at; p.inv = Math.max(p.inv, 1.2); break; } } } }
  if (Math.hypot(p.vx, p.vy) > 20 || !L.trail.length) { L.trail.unshift([p.x - L.x, p.y]); L.trail.length = Math.min(L.trail.length, LANE.option.most * LANE.option.gap + 2); }
  const s = stats(g); if (p.charges < s.charges && (p.recharge -= dt) <= 0) { p.charges++; p.recharge = s.recharge; emit(g, 'recharge'); }
}
export function stepLane(g, ask, dt) {
  const L = g.lane, p = g.player; if (g.pending.length) { openShop(g); return g; } sleep(g); L.t += dt; g.head -= dt; g.doom += dt; // The clocks of the run wait.
  if (L.done) { fly(g, ask, dt); stepPortals(g, dt); tidy(g); return g; }
  const mid = g.foes.some(f => f.kind === 'gunner' && f.t < LANE.mid.most), stop = X0 + LANE.stop * TILE, goal = L.x >= stop ? 0 : mid ? LANE.scroll * LANE.mid.slow : LANE.scroll; L.scroll += (goal - L.scroll) * Math.min(1, dt * 2.4); if (L.x >= stop) L.scroll = 0; L.x += L.scroll * dt;
  while (L.next < SCRIPT.length && X0 + SCRIPT[L.next].at * TILE < right(g) + 30) enter(g, SCRIPT[L.next++]); if (L.x >= stop && !L.boss) bringBoss(g);
  fly(g, ask, dt); shoot(g, dt, ask); stepShots(g, dt);
  for (const f of [...g.foes]) { if (f.gone) continue; const s = FLIERS[f.kind], still = f.way === 'ground' || f.way === 'hatch'; f.t += dt; f.flash -= dt; g.shooter = f.kind; if (!still) f.x += L.scroll * dt; (WAYS[f.kind] || WAYS[f.way])(g, f, dt, s); if (f.x < left(g) - 70 || Math.abs(f.y - CY) > HALF + 60) f.gone = true; else if (f.way !== 'mid' && f.kind !== 'harvester' && touchesShip(f, p) && strikeShip(g, LANE.hit, f.kind)) wound(g, f, 60, { x: f.x, y: f.y, r: 0 }); else if ((f.way === 'mid' || f.kind === 'harvester') && bump(f, p)) strikeShip(g, LANE.hit * 1.4, f.kind); }
  for (const b of g.bullets) { b.t += dt; b.x += b.vx * dt + L.scroll * dt; b.y += b.vy * dt; if (b.x < left(g) - 20 || b.x > right(g) + 60 || solidAt(g.world, b.x, b.y)) b.gone = true; else if (Math.abs(b.x - p.x) < b.r + 8 && Math.abs(b.y - p.y) < b.r + 3 && strikeShip(g, LANE.hit, 'bullet:' + (b.from || ''))) b.gone = true; }
  for (const l of g.lashes) { l.t += dt; if (l.tied) { l.x = l.by.x - (l.by.kind === 'harvester' ? HARVESTER.long : 60); l.y = l.by.y; } else l.x += L.scroll * dt; if (l.by?.gone) { l.gone = true; continue; } if (!l.hit && l.t > l.warn) { l.hit = true; emit(g, 'lash'); } if (l.t > l.warn && p.x < l.x && Math.abs(p.y - l.y) < l.h + 4 && strikeShip(g, LANE.hit * 1.3, 'lash')) p.inv = Math.max(p.inv, 1.8); if (l.t > l.life) l.gone = true; }
  for (const t of g.world.traps) if (Math.abs(p.x - t.x) < 15 && p.y > t.y0 - 4 && p.y < t.y1 + 4 && trapState(g, t)[0] === 2) strikeShip(g, LANE.hit, 'trap');
  for (const o of g.items) { o.t += dt; if (!o.lane) continue; o.x += (L.scroll * .72 - 6) * dt; const d = Math.hypot(p.x - o.x, p.y - o.y); if (d < 70) { o.x += (p.x - o.x) / d * 150 * dt; o.y += (p.y - o.y) / d * 150 * dt; } if (d < 24) { o.gone = true; if (o.kind === 'power') gain(g); else if (o.kind === 'credit') g.credits += 2; else p.hull = Math.min(stats(g).hull, p.hull + stats(g).hull * .25); emit(g, 'item', { kind: o.kind, x: o.x, y: o.y }); } else if (o.x < left(g) - 30) o.gone = true; }
  if (g.state !== 'play') wake(g); tidy(g); return g;
}
const touchesShip = (f, p) => Math.abs(f.y - p.y) < FOES[f.kind].r + 3 && Math.abs(f.x - p.x) < FOES[f.kind].r + 11, bump = (f, p) => FOES[f.kind].parts.some(q => Math.abs(f.x + q * f.dir - p.x) < FOES[f.kind].r + 10) && Math.abs(f.y - p.y) < FOES[f.kind].r + 4;
function tidy(g) { for (const key of ['foes', 'shots', 'bullets', 'items', 'lashes']) if (g[key].some(o => o.gone)) g[key] = g[key].filter(o => !o.gone); }
// What the bar of the boss says.
export const laneTell = f => f.shutters.length ? 'Fly in front of its mouth: break the shutters' : f.open > 0 ? 'Core open' : 'Core shut';

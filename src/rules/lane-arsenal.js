// What the ship picks up and fires in the Slipstream: one gun, one kind of missile, and what helps it. Numbers in data/lane-arsenal.js.
import { LANE, MIRROR, CLASSIC, FOES, FLIERS, GUNS, MISSILES, HELP, LANE_ARMS, BAG, CAPSULE, ROAM, ARM_TOP, LOSS } from '../data/index.js';
import { LANE_BOSS } from './lane-bosses.js';
import { ground, sand } from './lane-map.js';
import { lightPath } from './mirrors.js';
import { ringing, sear } from './echoes.js';
import { worth, lucky, wound, touches, chip, right, CY, HALF } from './lane.js';
import { TILE, solidAt } from './world.js';
import { badge, another } from './classic.js';
import { emit, clamp, stats, turnTo, mend } from './game.js';
export const STARTS = () => ({ gun: 'focus', arms: { focus: 1 } });
export const lv = (g, id) => g.lane.arms[id] || 0;
export const at = ([a, b], n) => a + (b - a) * (n - 1) / (ARM_TOP - 1), count = (s, n) => Math.round(at(s.n, n));
// How many missiles leave at that level, and how many shots a spread has.
export const missilesOf = (id, n) => count(MISSILES[id], n), shotsOf = n => count(GUNS.spread, n);

// ── Capsules ───────────────────────────────────────────────────────────────────────────────
export const nextCapsule = g => { const bag = g.classic ? CLASSIC.bag : BAG, what = bag[g.lane.bag++ % bag.length]; return { what, turn: Math.floor(g.rng() * 3) }; };
// It goes slowly about the screen, turning, and bounces on its edges and on the walls, until its time is up.
export function roam(g, o, dt) {
  const L = g.lane, half = Math.min(HALF, g.view.h) - ROAM.edge, x0 = L.x - g.view.w + ROAM.edge, x1 = L.x + g.view.w - ROAM.edge, shut = (x, y) => solidAt(g.world, x, y - 12) || solidAt(g.world, x, y + 12);
  o.vx ??= -ROAM.v[0]; o.vy ??= ROAM.v[1] * (o.y > CY ? -1 : 1); if (o.t > ROAM.stay) o.vx = -ROAM.leave;
  const vx = o.vx, vy = o.vy;
  if (o.x > x1) o.vx = -Math.abs(o.vx); else if (o.x < x0 && o.t <= ROAM.stay) o.vx = Math.abs(o.vx); if (o.y > CY + half) o.vy = -Math.abs(o.vy); else if (o.y < CY - half) o.vy = Math.abs(o.vy);
  o.x += (L.scroll + o.vx) * dt; const y = o.y + o.vy * dt; if (!shut(o.x, y)) o.y = y; else if (!shut(o.x, o.y)) o.vy *= -1; else { o.vy = Math.abs(o.vy) * (o.y > CY ? -1 : 1); o.y += Math.sign(o.vy) * 120 * dt; }
  // Each bounce turns it the other way.
  o.spin ??= ROAM.spin; if (o.vx * vx < 0 || o.vy * vy < 0) o.spin *= -1; o.a = (o.a || 0) + o.spin * dt;
}
// What it gives now. `clock` stops while the ship is near (lane.js), so it never changes at the last moment.
export const inside = o => o.set || (CAPSULE[o.what] ? CAPSULE[o.what][(Math.floor((o.clock || 0) / CAPSULE.turn) + o.turn) % 3] : o.what);
// Whether it would take the place of another one, that would be lost.
const rivals = id => id in GUNS ? GUNS : id in MISSILES ? MISSILES : null;
export const swaps = (g, id) => { const all = rivals(id); return !!all && !g.lane.arms[id] && Object.keys(all).some(k => g.lane.arms[k]); };
export function take(g, o) {
  const L = g.lane, p = g.player, id = inside(o), s = LANE_ARMS[id], heal = part => { mend(g, stats(g).hull * part); }, had = p.hull;
  let full = false; if (id === 'life') { if (g.classic) full = !another(g); else heal(HELP.life.part); } else if (id === 'shield') { full = L.guard >= worth(g).hits; L.guard = worth(g).hits; L.back = 0; } else {
    const top = s.top || ARM_TOP, kept = g.classic?.aside, was = lv(g, id) || kept?.[id] || 0; if (!lv(g, id)) for (const k in rivals(id) || {}) { if (kept && L.arms[k]) kept[k] = L.arms[k]; delete L.arms[k]; } if (id in GUNS) L.gun = id; full = was >= top; if (full && !g.classic) heal(HELP.life.part / 2); L.arms[id] = Math.min(top, was + 1); if (id in MISSILES) L.wait[id] ??= .2; if (id === 'barrier' && !full) L.guard++; }
  if (g.classic) badge(g, full);
  // `full`: it was already complete, and it gives something else. `idle`: that is not needed either.
  emit(g, 'piece', { id, level: lv(g, id), full, idle: !g.classic && (id === 'life' || full) && p.hull <= had });
}
// Another ship takes the place of a lost one, with less of everything. In the Classic mode it keeps it all, and so does the gun that is changed for another: it comes back as it was (`aside`).
export function lose(g) { const L = g.lane; if (g.classic) return; for (const id in L.arms) L.arms[id] -= Math.floor(L.arms[id] * LOSS); }

// ── Guns ───────────────────────────────────────────────────────────────────────────────────
const shot = (g, x, y, vx, vy, o) => g.shots.push({ id: 'lane', kind: 'pulse', x, y, vx, vy, r: 4, pierce: 0, ...o });
export const paceOfGun = g => at(GUNS[g.lane.gun].every, lv(g, g.lane.gun)) * worth(g).pace;
export function volley(g, x, y, share, own) {
  const L = g.lane, id = L.gun, s = GUNS[id], n = lv(g, id), hit = at(s.dmg, n) * worth(g).damage * lucky(g) * share;
  if (id === 'spread') { const all = shotsOf(n), arc = at(s.arc, n); for (let i = 0; i < all; i++) { const a = (i / (all - 1) - .5) * arc; shot(g, x, y, Math.cos(a) * s.v, Math.sin(a) * s.v, { dmg: hit, kind: 'dot', r: at([2.75, 5], n), size: at(s.size, n) }); } return; }
  if (id === 'laser' && own) { lance(g, y, at(s.w, n), hit); L.rays.push({ n: 1, tone: s.tone, w: at(s.w, n), t: 0, life: .24, beat: 1e9, through: true }); emit(g, 'laser', {}); return; }
  const all = id === 'laser' ? 1 : count(s, n), v = GUNS.focus.v; for (let i = 0; i < all; i++) shot(g, x - Math.abs(i - (all - 1) / 2) * 9, y + (i - (all - 1) / 2) * 7, v, 0, { dmg: hit / all, gold: n > ARM_TOP * .6, r: at([2.8, 5.5], n), size: at(GUNS.focus.size, n) });
}
// The laser at the top: lit for as long as the ship fires, or loads.
export function steady(g, dt, on) {
  const L = g.lane, s = GUNS.laser; if (L.gun !== 'laser' || lv(g, 'laser') < ARM_TOP) return false; let o = L.rays.find(q => q.steady);
  if (on) { if (!o) { L.rays.push(o = { n: 1, tone: s.tone, w: s.w[1], t: 0, life: .5, beat: 1e9, through: true, steady: true }); L.beat = 0; emit(g, 'laser', {}); } o.t = Math.min(.2, o.t); if ((L.beat -= dt) <= 0) { L.beat += s.beat; lance(g, g.player.y, s.w[1], s.steady * worth(g).damage * lucky(g)); } }
  return true;
}
// Everything on that row, at once. What is broken with shots, breaks; ground does not stop it. In a boss it looks for a place that can be hurt.
function lance(g, y, w, dmg) {
  const x0 = g.player.x + 26, L = g.world.lane, light = L.mirrors && lightPath(g.world, x0, y, 0, right(g) - x0, true), x1 = light ? light.path[1][0] : right(g); if (light?.hits.length) { ringing(g, light.hits, true); sear(g, light.path, { w, dmg: dmg * MIRROR.own, share: LANE.hit.normal }); } // a crystal sends it back
  for (let x = x0; x < x1; x += TILE) for (const q of [-w * .6, w * .6]) if (solidAt(g.world, x, y + q)) chip(g, x, y + q, dmg);
  for (const f of [...g.foes]) { if (f.gone) continue; const d = FOES[f.kind];
    if (f === g.lane.boss) { for (let x = Math.max(x0, f.x - 260); x < Math.min(x1, f.x + 160); x += 8) { const q = { x, y, r: w }; if (touches(g, f, q) && wound(g, f, dmg, q)) { emit(g, 'spark', { x, y }); break; } } continue; }
    if (FLIERS[f.role]?.shaped) { for (let x = x0; x < x1; x += 10) { const q = { x, y, r: w }; if (touches(g, f, q)) { emit(g, wound(g, f, dmg, q) ? 'spark' : 'block', { x, y }); break; } } continue; }
    if (f.x < x0 - d.r || f.x > x1 || Math.abs(f.y - y) > d.r + 3 + w) continue; emit(g, wound(g, f, dmg, { x: f.x, y, r: w }) ? 'spark' : 'block', { x: f.x - d.r, y }); }
}

// ── Missiles ───────────────────────────────────────────────────────────────────────────────
export function launch(g, dt, open) {
  const L = g.lane, p = g.player; for (const id in MISSILES) {
    const n = lv(g, id), s = MISSILES[id]; if (!n) continue; L.wait[id] = (L.wait[id] ?? 0) - dt; if (!open || L.wait[id] > 0) continue; L.wait[id] = at(s.every, n) * worth(g).pace; const all = missilesOf(id, n), hit = at(s.dmg, n) * worth(g).damage * lucky(g);
    for (let i = 0; i < all; i++) { const q = { id: 'lane', kind: 'missile', way: id, x: p.x, y: p.y, vx: 0, vy: 0, a: 0, r: 6, dmg: hit, pierce: 0, life: 6, speed: 130 };
      if (id === 'ground') { q.side = i % 2 ? -1 : 1; q.x -= Math.floor(i / 2) * 30; q.y += q.side * 8; q.speed = s.v; q.area = at(s.r, n); } else if (id === 'homing') { q.a = (i % 2 ? -1 : 1) * (.7 + i * .2); q.y += Math.sin(q.a) * 8; q.top = at(s.v, n); q.life = 3; } else { q.x += 20; q.r = 11; q.speed = s.v; q.area = at(s.r, n); q.from = p.x - L.x; }
      g.shots.push(q); }
    emit(g, 'missile');
  }
}
// Moves one. True while it goes on.
export function guideMissile(g, q, dt) {
  const L = g.lane; if ((q.life -= dt) <= 0) { if (q.area) explode(g, q); q.gone = true; return false; }
  if (q.way === 'ground') {
    const old = q.y, x = q.x, floor = x => (g.world.lane.mirrors ? sand(g.world, x, q.side) : ground(g.world, x, q.side)) - q.side * 7; if (!q.on) { q.vx = q.speed * .5; q.vy = q.side * 230; if ((q.y + q.vy * dt - floor(q.x)) * q.side >= 0) q.on = true; }
    if (q.on) { q.vx = q.speed; q.vy = 0; q.y = floor(x + q.vx * dt); } q.a = turnTo(q.a, Math.atan2(q.on ? (q.y - old) / dt : q.vy, q.vx), 9 * dt); return true; }
  if (q.way === 'atomic') { q.vx = q.speed; q.vy = 0; if (q.x - L.x - q.from > MISSILES.atomic.far) { explode(g, q); q.gone = true; return false; } return true; }
  q.speed = Math.min(q.top, q.speed + 480 * dt); if (!q.target || q.target.gone) { let most = 1e9; q.target = null; for (const f of g.foes) { const d = Math.hypot(f.x - q.x, f.y - q.y); if (!f.gone && f.links !== 0 && f.x > q.x - 40 && f.x < right(g) && d < most) { most = d; q.target = f; } } }
  const [x, y] = q.target ? q.target === L.boss && LANE_BOSS[q.target.kind].spot?.(q.target) || [q.target.x, q.target.y] : [q.x + 99, q.y]; q.a = turnTo(q.a, Math.atan2(y - q.y, x - q.x), 7 * dt); q.vx = Math.cos(q.a) * q.speed; q.vy = Math.sin(q.a) * q.speed; return true;
}
// A blast reaches whatever is near, spots included. The great one also puts out the shots.
export function explode(g, q) {
  if (q.blown) return; q.blown = true; const big = q.way === 'atomic', R = q.area; emit(g, big ? 'atom' : 'blast', { x: q.x, y: q.y, r: R }); const boss = g.lane.boss;
  for (const f of [...g.foes]) { if (f.gone) continue; if (f === boss) { const [x, y] = LANE_BOSS[f.kind].spot?.(f) || [f.x, f.y]; if (touches(g, f, q) || Math.hypot(x - q.x, y - q.y) < R + 30) wound(g, f, q.dmg * (big ? LANE.aboard.bare : 1), { x, y, r: 6 }); continue; }
    if (Math.hypot(f.x - q.x, f.y - q.y) < R + FOES[f.kind].r || FLIERS[f.role]?.shaped && touches(g, f, { x: q.x, y: q.y, r: R })) wound(g, f, q.dmg, { x: f.x, y: f.y, r: 6 }); }
  for (let x = q.x - R * .8; x <= q.x + R * .8; x += TILE) for (let y = clamp(q.y - R * .8, CY - HALF, CY + HALF); y <= Math.min(CY + HALF, q.y + R * .8); y += TILE) if (solidAt(g.world, x, y)) chip(g, x, y, q.dmg);
  if (big) for (const b of g.bullets) if (Math.hypot(b.x - q.x, b.y - q.y) < R) b.gone = true;
}

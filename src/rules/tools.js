// What the weapons, modules and evolutions of the arsenal are made of: things that last (`g.fx`) and what may happen to an enemy.
// `k` says what a thing is: a shot, a zone that hurts whoever is inside, a wave that opens, a beam that is only light by now...
import { FOES, GEAR, LANE, MIRROR } from '../data/index.js';
import { emit, strike, near, seen, closest, hitTile, stats, blast, turnTo } from './game.js';
import { among, shifted } from './crowd.js';
import { several, rank, amp } from './fusions.js';
import { worth } from './lane.js';
import { inMirror, lightPath } from './mirrors.js';
import { sent, stings, shattered, sear, ringing } from './echoes.js';
import { solidAt, boxHits, MAP_W, TILE } from './world.js';
export const gear = (g, id) => GEAR[id].at[g.modules[id] || 0];
export const strength = g => 1 + g.level * .085;
export const lasting = g => (1 + gear(g, 'longburn')) * amp(g, 'duration');
export const quickly = g => 1 + gear(g, 'coil');
export const small = f => { const i = FOES[f.kind]; return !i.fixed && !i.boss && !i.elite && !i.lone; };
// Those that can be hurt and are not over. New ones that come while it runs wait for the next turn.
export function each(g, f) { for (let i = 0, n = g.foes.length; i < n; i++) if (!g.foes[i].gone) f(g.foes[i]); }
export const inside = (g, x, y, r, f) => { let n = 0; among(g, x, y, r, o => { if (!o.gone && near(o, x, y, r)) { n++; f(o); } }); return n; };
export const clear = (g, x, y, r) => { let n = 0; for (const b of g.bullets) if (!b.gone && (b.x - x) ** 2 + (b.y - y) ** 2 < r * r) { b.gone = true; n++; } return n; };
export const put = (g, k, o) => { const q = { k, t: 0, life: 1, ...o }; if (g.fx.length < 340) g.fx.push(q); return q; };

// ── What may happen to an enemy ────────────────────────────────────────────────────────────
export const ignite = (g, f, secs, dps) => { f.burn = Math.max(f.burn || 0, secs * lasting(g)); f.heat = Math.max(f.burn > 0 ? f.heat || 0 : 0, dps); };
export const poison = (g, f, n, secs, dps) => { f.venom = Math.min(14, (f.venom || 0) + n); f.sick = Math.max(f.sick || 0, secs * lasting(g)); f.toxin = Math.max(f.toxin || 0, dps); };
export const chill = (f, secs) => { if (!FOES[f.kind].lone) f.slow = Math.max(f.slow, secs); };
// Ice stops the small ones. Elites thaw sooner, and bosses are only slowed down.
export const freeze = (f, secs, brittle) => { const i = FOES[f.kind]; if (i.boss || i.lone) return chill(f, secs); f.frozen = Math.max(f.frozen || 0, i.elite ? secs * .4 : secs); f.brittle = brittle || f.brittle; };
export const stun = (f, secs) => { const i = FOES[f.kind]; if (i.boss || i.lone) chill(f, secs); else f.snag = Math.max(f.snag || 0, i.elite ? secs * .4 : secs); };
export const silence = (f, secs, bosses) => { const i = FOES[f.kind]; if (!i.lone && (!i.boss || bosses)) f.hush = Math.max(f.hush || 0, i.boss ? secs / 2 : secs); };
// Moves an enemy unless a wall is in the way. Returns false when there is one.
export function shove(g, f, dx, dy) { if (!small(f)) return true; if (boxHits(g.world, f.x + dx, f.y + dy, 5, 5)) return false; f.x += dx; f.y += dy; shifted(g, f); return true; }
export function drag(g, f, x, y, v) { const dx = x - f.x, dy = y - f.y, d = Math.hypot(dx, dy) || 1, k = Math.min(d, v); return shove(g, f, dx / d * k, dy / d * k); }
export const away = (g, f, x, y, v) => { const dx = f.x - x, dy = f.y - y, d = Math.hypot(dx, dy) || 1; shove(g, f, dx / d * v, dy / d * v); };

// ── Aiming ─────────────────────────────────────────────────────────────────────────────────
export const ahead = g => g.player.dir > 0 ? 0 : Math.PI;
export const toward = (g, x, y, reach = 420, skip) => { const f = closest(g, x, y, reach, skip); return f ? Math.atan2(f.y - y, f.x - x) : ahead(g); };
// Where most of them are: up to `n` enemies, each in a crowd of its own.
export function thick(g, n, gap = 70) {
  const all = g.foes.filter(f => !f.gone && f.kind !== 'keeper' && seen(g, f, -30)), out = [], tried = []; for (let i = 0; i < Math.min(14, all.length); i++) { const f = all[Math.floor(g.rng() * all.length)]; if (tried.some(t => t.f === f)) continue; tried.push({ f, n: all.reduce((s, o) => s + ((o.x - f.x) ** 2 + (o.y - f.y) ** 2 < gap * gap ? 1 + (FOES[o.kind].boss || FOES[o.kind].elite ? 6 : 0) : 0), 0) }); }
  tried.sort((a, b) => b.n - a.n); for (const { f } of tried) if (out.length < n && out.every(o => Math.hypot(o.x - f.x, o.y - f.y) > gap)) out.push(f); for (const { f } of tried) if (out.length < n && !out.includes(f)) out.push(f); return out;
}

// ── Beams ──────────────────────────────────────────────────────────────────────────────────
// How far something goes in a straight line. `breaks`: it opens the walls that can be broken.
export function cast(g, x, y, a, len, breaks = 0) { const c = Math.cos(a), s = Math.sin(a); for (let d = 0; d < len; d += 7) { const px = x + c * d, py = y + s * d; if (!solidAt(g.world, px, py)) continue; const i = Math.floor(py / TILE) * MAP_W + Math.floor(px / TILE); if (!breaks) { return d; } if (g.world.hp.get(i) == null) return d; hitTile(g, px, py, breaks); } return len; }
export function across(f, x, y, c, s, len, w) { const i = FOES[f.kind], r = i.r + w; for (const p of i.parts || [0]) { const dx = f.x + p * (f.head == null ? f.dir : Math.cos(f.head)) - x, dy = f.y + (f.head == null ? 0 : p * Math.sin(f.head)) - y, d = dx * c + dy * s; if (d > -r * .4 && d < len + r * .4 && Math.abs(dy * c - dx * s) < r) return true; } return false; }
// Hurts all it crosses and leaves its light for a moment. Returns whom it touched, from near to far.
export function ray(g, { x, y, a, len, w = 4, dmg, id, tone = 'rift', life = .16, breaks = 0, through = false, quiet = false, first = false, skip, then }) {
  const c = Math.cos(a), s = Math.sin(a), far = Math.min(through ? len : cast(g, x, y, a, len, breaks), rebound(g, x, y, a, len, w, dmg, tone, life)), hit = []; each(g, f => { if (!skip?.has(f) && across(f, x, y, c, s, far, w)) hit.push(f); }); hit.sort((p, q) => (p.x - q.x) * c + (p.y - q.y) * s); if (first) hit.length = Math.min(1, hit.length); const end = first && hit.length ? Math.max(0, (hit[0].x - x) * c + (hit[0].y - y) * s) : far;
  if (tone) put(g, 'beam', { x, y, a, len: end, w, tone, life }); for (const f of hit) { strike(g, f, dmg, id, quiet); then?.(f); } several(g, hit.length); return Object.assign(hit, { end });
}
// In the desert, where a crystal stops a ray of the ship power, or as far as it goes; from there on it burns whoever is in its way, the ship too, and leaves its light.
export function rebound(g, x, y, a, len, w, dmg, tone, life = .16) {
  if (!g.lane || !g.world.lane?.mirrors) return len; const { path, hits } = lightPath(g.world, x, y, a, len, true); if (!hits.length) return len; ringing(g, hits, true); sear(g, path, { w, dmg: dmg * worth(g).damage * LANE.aboard.power * MIRROR.own, share: LANE.hit.normal });
  if (tone) for (let i = 1; i < path.length - 1; i++) { const [p, q] = [path[i], path[i + 1]]; put(g, 'beam', { x: p[0], y: p[1], a: Math.atan2(q[1] - p[1], q[0] - p[0]), len: Math.hypot(q[0] - p[0], q[1] - p[1]), w, tone, life }); } return Math.hypot(path[1][0] - x, path[1][1] - y);
}
// Lightning that goes from one enemy to the next.
export function leap(g, x, y, n, reach, dmg, id, skip = new Set()) { const path = [[x, y]], hit = []; for (let i = 0; i < n; i++) { const f = closest(g, x, y, reach, skip); if (!f) break; skip.add(f); hit.push(f); ({ x, y } = f); path.push([x, y]); } for (const f of hit) strike(g, f, dmg, id, true); if (hit.length) g.lines.push({ path, t: 0, life: .2 }); return hit; }
// Lightning on everyone in sight.
export function storm(g, dmg, id, most = 40) { const p = g.player; let n = 0; each(g, f => { if (n >= most || !seen(g, f, -10) || f.kind === 'crate') return; n++; g.lines.push({ path: n % 3 ? [[f.x + (g.rng() - .5) * 60, f.y - 130], [f.x, f.y]] : [[p.x, p.y], [f.x, f.y]], t: 0, life: .22 }); strike(g, f, dmg, id, true); }); if (n) emit(g, 'arc'); several(g, n); return n; }

// ── Shots ──────────────────────────────────────────────────────────────────────────────────
// `then`: for each enemy it hits. `end`: when it is over. `bounce`: walls it may leave. `turn`: how much it steers. `ghost`: walls do not stop it.
export function shot(g, o) { const q = { r: 4, life: 2.4, pierce: 0, bounce: 0, ...o, k: 'shot', t: 0, hit: new Set() }, v = q.steady ? 1 : quickly(g); q.vx *= v; q.vy *= v; if (!q.blast) q.pierce += (g.modules.piercing ? gear(g, 'piercing') : 0) + (g.ship === 'railgun'); if (g.fx.length < 300) g.fx.push(q); return q; }
export const fan = (g, n, wide, f) => { for (let i = 0; i < n; i++) f((i - (n - 1) / 2) * wide, i); };
export const throwAt = (a, v) => ({ vx: Math.cos(a) * v, vy: Math.sin(a) * v });
export function finish(g, q) { if (q.gone) return; q.gone = true; if (q.blast) blast(g, q.x, q.y, q.blast * stats(g).area, q.dmg, q.id); q.end?.(q); }
function fly(g, q, dt) {
  const p = g.player; q.mind?.(q, dt); if (q.gone) return;
  if (q.turn) { if (!q.prey || q.prey.gone) q.prey = closest(g, q.x, q.y, q.sees || 420, q.skip); if (q.prey) { const v = Math.hypot(q.vx, q.vy), a = turnTo(Math.atan2(q.vy, q.vx), Math.atan2(q.prey.y - q.y, q.prey.x - q.x), q.turn * dt); q.vx = Math.cos(a) * v; q.vy = Math.sin(a) * v; } }
  // In the desert the crystals send it back, whatever it goes through; one that bursts does it there (rules/echoes.js).
  const x = q.x, y = q.y, L = g.lane && g.world.lane; if (L?.mirrors && !q.blast) { if (sent(g, q, dt, 0)) { q.turn = 0; q.mind = q.cage = null; q.hit = new Set(); } if (stings(g, q)) { finish(g, q); return; } } else { q.x += q.vx * dt; q.y += q.vy * dt; const m = L?.mirrors && inMirror(L, q.x, q.y); if (m) { shattered(g, q, m); finish(g, q); return; } }
  // `cage`: it never leaves the screen.
  if (q.cage) { const W = g.view.w - 8, H = g.view.h - 8, dx = q.x - p.x, dy = q.y - p.y; if (Math.abs(dx) > W && Math.sign(q.vx) === Math.sign(dx)) { q.vx *= -1; corner(q, x, y); } if (Math.abs(dy) > H && Math.sign(q.vy) === Math.sign(dy)) { q.vy *= -1; corner(q, x, y); } if (Math.abs(dx) > W + 60 || Math.abs(dy) > H + 60) { q.x = p.x + Math.max(-W, Math.min(W, dx)); q.y = p.y + Math.max(-H, Math.min(H, dy)); q.path = null; } } else if (Math.abs(q.x - p.x) > g.view.w + 60 || Math.abs(q.y - p.y) > g.view.h + (q.high || 60)) { q.gone = true; return; }
  if (!q.ghost && solidAt(g.world, q.x, q.y) && !(L?.mirrors && inMirror(L, q.x, q.y))) {
    if (q.wall) { q.wall(q); if (q.gone) return; }
    if (q.bounce-- > 0) { const side = solidAt(g.world, q.x, y), up = solidAt(g.world, x, q.y); if (side || !up) q.vx *= -1; if (up || !side) q.vy *= -1; q.x = x; q.y = y; corner(q, x, y); q.hit.clear(); q.turned?.(q, up && !side); emit(g, 'spark', { x, y, wall: true }); } else { hitTile(g, q.x, q.y, q.dmg); emit(g, 'spark', { x, y, wall: true }); q.x = x; q.y = y; finish(g, q); return; }
  }
  if (q.arm > 0) { q.arm -= dt; return; }
  among(g, q.x, q.y, q.r, f => { if (f.gone || !near(f, q.x, q.y, q.r) || q.hit.has(f) || q.skip?.has(f)) return false; q.hit.add(f); if (q.blast) { finish(g, q); q.then?.(f, q); return true; } strike(g, f, q.dmg, q.id, q.quiet); emit(g, 'spark', { x: q.x, y: q.y }); q.then?.(f, q); if (q.gone) return true; if (q.pierce-- <= 0) { finish(g, q); return true; } return false; });
}
const corner = (q, x, y) => { (q.path ||= []).push([x, y]); if (q.path.length > 5) q.path.shift(); };

// ── The rest of the things ─────────────────────────────────────────────────────────────────
const KIND = {
  shot: fly, beam() {}, mark() {},
  // Hurts whoever is inside every `gap` seconds. `pull`: drags them in. `eats`: bullets. `vx`, `vy`: it moves. `with`: it goes with something.
  zone(g, z, dt) {
    if (z.with) { z.x = z.with.x + (z.dx || 0); z.y = z.with.y + (z.dy || 0); } else if (z.vx || z.vy) { const x = z.x + z.vx * dt, y = z.y + z.vy * dt; if (solidAt(g.world, x, y)) z.vx = z.vy = 0; else { z.x = x; z.y = y; } }
    z.mind?.(z, dt); if (z.wait > 0) { z.wait -= dt; return; } if (z.eats) clear(g, z.x, z.y, z.r); if (z.pull) among(g, z.x, z.y, z.from, f => { if (!f.gone && Math.abs(f.x - z.x) < z.from && Math.abs(f.y - z.y) < z.from && Math.hypot(f.x - z.x, f.y - z.y) > 6) { drag(g, f, z.x, z.y, z.pull * dt); if (small(f)) f.slow = Math.max(f.slow, .2); } });
    if ((z.beat = (z.beat ?? .05) - dt) <= 0) { z.beat = z.gap || .3; several(g, inside(g, z.x, z.y, z.r, f => { if (z.dmg) strike(g, f, z.dmg, z.id, true); z.then?.(f, z); })); }
  },
  // Opens from its centre and touches each one once. `half`: only to one side. `clears`: bullets.
  wave(g, z) { const u = Math.min(1, z.t / z.life), r = z.r = z.reach * (1 - (1 - u) ** 1.7); if (z.with) { z.x = z.with.x; z.y = z.with.y; } z.done ||= new Set(); if (z.clears) clear(g, z.x, z.y, r); let n = 0; among(g, z.x, z.y, r, f => { if (f.gone || z.done.has(f) || !near(f, z.x, z.y, r)) return; z.done.add(f); n++; if (z.dmg) strike(g, f, z.dmg, z.id, z.quiet); z.then?.(f, z); }); several(g, n); },
};
export const kinds = KIND;
export function stepFx(g, dt) {
  for (let i = 0; i < g.fx.length; i++) { const q = g.fx[i]; if (q.gone) continue; q.t += dt; if (q.t >= q.life) { if (q.k === 'shot') finish(g, q); else { q.gone = true; q.end?.(q); } continue; } KIND[q.k]?.(g, q, dt); }
  g.fx = g.fx.filter(q => !q.gone);
}
export { rank };

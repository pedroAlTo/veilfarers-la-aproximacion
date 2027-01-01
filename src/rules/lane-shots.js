// What the ship fires in the Slipstream when it lets go of a charge: the parts of each one are in data/lane-shots.js.
import { CHARGED, LANE } from '../data/index.js';
import { worth } from './lane.js';
import { at, lv } from './lane-arsenal.js';
import { emit, stats, turnTo, mend } from './game.js';
import { lightPath } from './mirrors.js';
import { TILE, MID, solidAt } from './world.js';
export const chargedOf = g => CHARGED[g.ship];
const CY = MID * TILE, HALF = LANE.half * TILE, mix = ([a, b], c) => a + (b - a) * c * c;
// Lets go of a charge of `c`, from LANE.wave.least to 1. The gun on board says how strong it is.
export function release(g, c) {
  const L = g.lane, p = g.player, n = lv(g, L.gun), dmg = mix(LANE.wave.dmg, c) * at(LANE.wave.force, n) * worth(g).damage, size = at(LANE.wave.size, n); emit(g, 'rail');
  for (const k of chargedOf(g).parts) {
    if (k.heal) mend(g, stats(g).hull * k.heal * c); if (k.safe) p.inv = Math.max(p.inv, k.safe * c); if (k.mend && !L.guard) L.back = Math.max(0, L.back - k.mend * c); if (k.clear && c > .9) for (const b of g.bullets) b.gone = true;
    if (k.beam) { L.rays.push({ ...k, n: k.n || 1, t: 0, life: k.beam * (.4 + .6 * c), beat: 0, w: k.w * size, hit: dmg * k.dmg * BEAT / k.beam }); continue; } if (!k.n) continue;
    const many = k.n < 3 ? k.n : Math.max(2, Math.round(k.n * (.4 + .6 * c))); for (let i = 0; i < many; i++) L.queue.push({ wait: i * (k.beat || 0), k, i, n: many, c, size, dmg: dmg * k.dmg });
  }
}
const BEAT = .06, push = (g, k, o) => g.shots.push({ id: 'lane', kind: 'charge', wide: true, pierce: k.pierce ?? 99, k, look: k.look, tone: k.tone, life: k.life || 9, t: 0, full: 1, ...o });
function send(g, { k, i, n, c, size, dmg }) {
  const p = g.player, mid = i - (n - 1) / 2, u = n > 1 ? mid / (n - 1) : 0, r = k.r * (.45 + .55 * c) * size, W = g.view.w; let x = p.x + 26, y = p.y, a = (k.tilt || 0) + (k.fan || 0) * u;
  if (k.ring) a = i / n * 6.2832; if (k.scatter) a += (g.rng() - .5) * .3; if (k.rows) y += mid * k.rows; if (k.wedge) { x -= Math.abs(mid) * k.wedge; y += mid * k.wedge; }
  if (k.from) { const top = k.from === 'roof' || k.from === 'sides' && i % 2; x = p.x + 60 + (i + .5) / n * W * 1.1; y = CY + (top ? -1 : 1) * HALF * .72; a = (top ? 1 : -1) * 1.35 + (k.scatter ? (g.rng() - .5) * .5 : 0); }
  push(g, k, { x, y, y0: p.y, vx: Math.cos(a) * k.v, vy: Math.sin(a) * k.v, r, dmg, side: i % 2 ? -1 : 1 });
}
// How each one moves. False once it is over.
export function guide(g, q, dt) {
  const k = q.k; q.t += dt; if (k.grow) q.r += k.grow * dt; if (q.echo) return q.t < q.life; /* a crystal has sent it back: from then on, straight */ if (k.back) q.vx -= k.back * dt; if (k.rush) q.vx = Math.min(1100, q.vx + k.rush * dt); if (k.slow) { const f = Math.exp(-k.slow * dt); q.vx *= f; q.vy *= f; }
  if (k.sway) q.vy = Math.cos(q.t * 6.5) * k.sway * q.side; if (k.meet) q.y += (q.y0 - q.y) * Math.min(1, dt * 3.2); if (k.again && (q.beat = (q.beat ?? k.again) - dt) <= 0) { q.beat = k.again; q.hit?.clear(); }
  if (k.home) { const f = prey(g, q); if (f) { const v = Math.hypot(q.vx, q.vy), a = turnTo(Math.atan2(q.vy, q.vx), Math.atan2(f.y - q.y, f.x - q.x), k.home * dt); q.vx = Math.cos(a) * v; q.vy = Math.sin(a) * v; } }
  if (k.drag) for (const f of g.foes) { if (f.gone || f === g.lane.boss || f.way === 'mid' || f.still || ['ground', 'hatch', 'aimer', 'piston', 'saw', 'serpent', 'stalk', 'icicle', 'tooth', 'rig'].includes(f.way)) continue; const dx = q.x - f.x, dy = q.y - f.y, d = Math.hypot(dx, dy) || 1; if (d < 200) { f.x += dx / d * k.drag * dt; f.y += dy / d * k.drag * dt; if (f.y0 != null) f.y0 += dy / d * k.drag * dt; } }
  return q.t < q.life;
}
const prey = (g, q) => { if (q.prey && !q.prey.gone && !q.hit?.has(q.prey.id)) return q.prey; let best = null, d = 1e9; for (const f of g.foes) { const e = Math.hypot(f.x - q.x, f.y - q.y); if (!f.gone && f.links !== 0 && !q.hit?.has(f.id) && f.x < g.lane.x + g.view.w && e < d) { d = e; best = f; } } return q.prey = best; };
// What is left of one that ends.
export function burst(g, q) { const k = q.k?.pop; if (!k || q.popped) return; q.popped = true; emit(g, 'blast', { x: q.x, y: q.y, r: 34 }); const base = q.dmg / q.k.dmg; for (let i = 0; i < k.n; i++) { const a = k.ring ? i / k.n * 6.2832 : (i / (k.n - 1) - .5) * k.fan; push(g, k, { x: q.x, y: q.y, vx: Math.cos(a) * k.v, vy: Math.sin(a) * k.v, r: k.r * .8, dmg: base * k.dmg, side: 1, life: k.life || .9 }); } }
// Shots that wait for their turn, and rays that stay lit. The light of a ray hurts with rounds that nobody sees.
export function stepCharged(g, dt) {
  const L = g.lane, p = g.player; for (const o of L.queue) if ((o.wait -= dt) <= 0) { o.sent = true; send(g, o); } if (L.queue.some(o => o.sent)) L.queue = L.queue.filter(o => !o.sent);
  for (const o of L.rays) { o.t += dt; if ((o.beat -= dt) > 0) continue; o.beat += BEAT; for (const y of rowsOf(o)) g.shots.push({ id: 'lane', kind: 'charge', wide: true, look: 'none', k: {}, t: 0, life: 9, x: p.x + 26, y: p.y + y, vx: 1500, vy: 0, r: o.w, dmg: o.hit, pierce: 99 }); } if (L.rays.some(o => o.t > o.life)) L.rays = L.rays.filter(o => o.t <= o.life);
}
export const rowsOf = o => Array.from({ length: o.n }, (_, i) => (i - (o.n - 1) / 2) * (o.rows || 0) + (o.sweep ? Math.sin(o.t * 9) * o.sweep : 0));
// The way of one of those rays where there are crystals: a list of points, past each one that it meets.
export const rayWay = (g, y, through) => { const p = g.player, x = p.x + 26; return lightPath(g.world, x, y, 0, through ? g.lane.x + g.view.w - x : reach(g, y), through).path; };
export const reach = (g, y, through) => { if (through) return g.lane.x + g.view.w - g.player.x - 26; const p = g.player, end = g.lane.x + g.view.w; let x = p.x + 26; while (x < end && !solidAt(g.world, x, y)) x += 8; return x - p.x - 26; };

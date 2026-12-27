// The connector of the honeycomb stage: a tentacle rooted on the floor or on the ceiling that looks for the ship. Each blow takes one of its links, and they grow back one by one.
// `tilt`: how its root is turned, like its ground. All of it is worked out in its own frame: `x` towards where the ship comes from, `y` away from its ground, both in units from its first joint. Numbers in data/stalks.js.
import { STALK as S, STALK_PIECES as P } from '../data/index.js';
import { emit, clamp } from './game.js';
import { right, left } from './lane.js';
import { solidAt } from './world.js';
const LINK = [P.link.to[0] - P.link.at[0], P.link.to[1] - P.link.at[1]], STEP = Math.hypot(...LINK), TIP = Math.hypot(...S.body.spike.at(-1).slice(0, 2));
// Its joints, from the root to the spike: where each piece begins and how it is turned.
export function joints(f) {
  let x = 0, y = 0, a = f.tilt || 0; const out = []; for (let i = 0; i <= f.links; i++) { a += f.bend[i]; out.push([x, y, a]); if (i === f.links) break; const l = f.k * (i === f.links - 1 ? f.fresh : 1), c = Math.cos(a), s = Math.sin(a); x += (LINK[0] * c - LINK[1] * s) * l; y += (LINK[0] * s + LINK[1] * c) * l; } return out;
}
// What can be touched of it, in the world: x, y, radius and whether a blow there takes a link.
export function limbs(f) {
  if (f.limbs) return f.limbs; const out = [], put = (list, x, y, a, soft) => { const c = Math.cos(a), s = Math.sin(a); for (const [u, v, r] of list) out.push([f.x0 - x - (u * c - v * s) * f.k, f.y0 + (y + (u * s + v * c) * f.k) * f.side, r * f.k, soft]); };
  put(S.body.root, 0, 0, f.tilt || 0, false); joints(f).forEach(([x, y, a], i) => put(i === f.links ? S.body.spike : S.body.link, x, y, a, true)); return f.limbs = out;
}
export const grazes = (f, x, y, w = 0, h = 0) => limbs(f).some(([u, v, r]) => ((u - x) / (r + w)) ** 2 + ((v - y) / (r + h)) ** 2 < 1);
const rangeOf = (f, i) => i === f.links ? S.bend.spike : i ? S.bend.link : S.bend.root;
export function moveStalk(g, f, dt) {
  if (!f.bend) { f.links = f.most; f.fresh = 1; f.bend = Array.from({ length: f.links + 1 }, (_, i) => i === f.links ? S.pose.spike : i ? S.pose.link : S.pose.root); f.lack = f.sore = 0; }
  f.sore = Math.max(0, f.sore - dt); f.fresh = Math.min(1, f.fresh + dt / S.out);
  if (f.links < f.most && (f.lack += dt) >= S.grow) { f.lack = 0; const a = f.bend.pop(), [lo, hi] = f.links ? S.bend.link : S.bend.root, q = clamp(a * .5, lo, hi); f.bend.push(q, clamp(a - q, ...S.bend.spike)); f.links++; f.fresh = 0; }
  // It rests, and then it stretches after the ship: only towards where the ship comes from.
  const p = g.player, all = joints(f), tx = f.x0 - p.x, ty = (p.y - f.y0) * f.side, long = (f.links * STEP + TIP) * f.k, u = (f.t + f.phase) % (S.rest + S.reach), was = f.hunt; f.hunt = u > S.rest && tx > -70 && Math.hypot(tx, ty) < long + S.far && f.x0 < right(g) + 40 && !(g.lane.down > 0); if (f.hunt && !was && f.x0 < right(g)) emit(g, 'stalk', { x: f.x0, y: f.y0, side: f.side });
  const [ex, ey, ea] = all.at(-1), t = S.body.spike.at(-1), tip = [ex + (t[0] * Math.cos(ea) - t[1] * Math.sin(ea)) * f.k, ey + (t[0] * Math.sin(ea) + t[1] * Math.cos(ea)) * f.k], arms = all.map(([x, y]) => Math.hypot(tip[0] - x, tip[1] - y)), rate = S.v * dt / arms.reduce((a, b) => a + b, 0) * (f.hunt ? 1 : .6);
  // Its spike does not go into the ground: when it gets there, it opens up.
  const buried = solidAt(g.world, f.x0 - tip[0], f.y0 + tip[1] * f.side) && Math.hypot(...tip) > TIP * f.k * .5;
  all.forEach(([x, y], i) => { const sway = Math.sin(f.t * S.sway[1] + f.seed - i * .7) * S.sway[0], rest = (i === f.links ? S.pose.spike : i ? S.pose.link : S.pose.root) + sway; let d = buried ? -.2 - f.bend[i] : f.hunt ? Math.atan2(ty - y, tx - x) - Math.atan2(tip[1] - y, tip[0] - x) : rest - f.bend[i]; d = Math.atan2(Math.sin(d), Math.cos(d)); f.bend[i] = clamp(f.bend[i] + clamp(d, -rate, rate), ...rangeOf(f, i)); });
  f.limbs = null; const m = limbs(f).at(-4); f.x = m[0]; f.y = m[1]; if (f.x0 < left(g) - 330) f.gone = true;
}
// A blow. It takes the last link, whatever its strength; the root feels nothing, and the spike stays. False when it does nothing.
export function sever(g, f, q) {
  if (!f.bend || q !== f && q.r != null && !limbs(f).some(([x, y, r, soft]) => soft && Math.hypot(q.x - x, q.y - y) < r + q.r + 12)) return false; if (f.sore > 0) return true; f.flash = .1; if (!f.links) return false;
  const [x, y, a] = joints(f)[f.links - 1], at = [x + LINK[0] * .5 * f.k - LINK[1] * Math.sin(a) * .5 * f.k, y + LINK[1] * Math.cos(a) * .5 * f.k]; const spike = f.bend.pop(), last = f.bend.pop(); f.bend.push(clamp(last + spike, ...S.bend.spike)); f.links--; f.fresh = 1; f.sore = S.wait; f.lack = 0; f.limbs = null;
  emit(g, 'severed', { x: f.x0 - at[0], y: f.y0 + at[1] * f.side, k: f.k }); return true;
}

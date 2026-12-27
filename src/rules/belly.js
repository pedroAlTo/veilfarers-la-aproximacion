// The stomach of The Trench (what is common to every inside, in den.js). Acid rises and drips from the ceiling, and an organ hangs from it. The organ fires too, hides when it is hurt and lets go curtains of acid rays. Break it and the boss spits the ship out, knocked out, with its light in the open.
import { BELLY as B } from '../data/index.js';
import { emit, clamp, hurt, maul, caught, grade, bullet } from './game.js';
import { goIn, eject } from './den.js';
const K = B.k, { sin, cos, max, min, hypot, abs } = Math;
const line = (list, x) => { for (let i = 1; i < list.length; i++) if (x <= list[i][0]) { const [a, b] = list[i - 1], [u, v] = list[i]; return b + (v - b) * clamp((x - a) / (u - a || 1), 0, 1); } return list.at(-1)[1]; };
// Heights of the ceiling and of the floor, in units from the corner of the picture.
export const roofAt = x => line(B.roof, x / K) * K, floorAt = x => line(B.floor, x / K) * K;
const LEFT = B.roof[0][0] * K, RIGHT = B.roof.at(-1)[0] * K;
export const acidAt = (b, x) => b.level + 2.2 * sin(x * .043 + b.t * 2) + 1.3 * sin(x * .085 - b.t * 3);
// The mouth has shut on the ship: first the dark, then the inside.
// `free`: when it feasts nobody can stay out, so going in costs nothing.
export function swallow(g, f, free = false) { if (g.den || !free && !maul(g, B.gulp, f.kind)) return false; if (free) g.player.inv = Math.max(g.player.inv, 1); emit(g, 'swallow', { x: g.player.x, y: g.player.y }); if (g.state === 'play') goIn(g, f, 'belly', f.sink); return true; }
// How far a point of the stomach is from the middle of the nearest gap of a curtain, along its normal.
export const offGap = (r, x, y) => { const v = (x * r.nx + y * r.ny - r.c) / B.ray.gap; return (v - Math.round(v)) * B.ray.gap; };
// Parallel rays that cross the whole stomach. One of the gaps is always within reach of the ship.
function curtain(g, b) {
  const p = g.player, a = B.ray.angles[b.turn++ % B.ray.angles.length] * Math.PI / 180, x = clamp(p.x - b.x + (g.rng() - .5) * 130, LEFT + 60, RIGHT - 60), top = roofAt(x) + 30, low = min(floorAt(x), acidAt(b, x)) - 30, y = top > low ? (top + low) / 2 : clamp(p.y - b.y + (g.rng() - .5) * 110, top, low), nx = cos(a), ny = sin(a);
  b.rays = { a: a + Math.PI / 2, nx, ny, c: x * nx + y * ny, t: 0, u: 0, on: false }; emit(g, 'warn');
}
// Where it comes out: another place each time. Where the ceiling is low the acid reaches it sooner, so there it only hangs while there is time to break it; never in the last phase, when the acid does not stop.
function hang(g, b) { const list = B.anchors.filter(q => q !== b.at), free = list.filter(q => q[1] < 150 || b.phase < 3 && (q[1] + B.organ.len + 150) * K < (b.level ?? 1e9)); b.at = free[Math.floor(g.rng() * free.length)]; }
function organ(g, b, dt) {
  const p = g.player, R = B.ray, n = b.phase - 1, last = n > 1, o = b.foe;
  if (!last && !b.hide && b.life <= B.cuts[b.cut]) { b.cut++; b.hide = { left: B.rounds[n] }; b.rest = .1; emit(g, 'drip', { x: o.x, y: o.y, hit: true }); }
  b.up = clamp(b.up + (b.hide ? 1.5 : -1.3) * dt, 0, 1); b.still = !!b.hide; b.guard = b.up > .2 || !!b.hide; o.shy = b.guard; const r = b.rays;
  if (r) { r.t += dt; r.u = min(1, r.t / R.warn); if (r.t > R.warn && !r.on) { r.on = true; emit(g, 'ray'); } if (r.on && abs(offGap(r, p.x - b.x, p.y - b.y)) > R.gap / 2 - R.half - 5) hurt(g, 22 + grade(g) * 4, 'acid'); if (r.t > R.warn + R.burn) { b.rays = null; b.rest = R.rest[n]; if (b.hide && --b.hide.left <= 0) { b.hide = null; hang(g, b); } } }
  else if ((last || b.hide && b.up >= 1) && (b.rest -= dt) <= 0) curtain(g, b);
  if (g.state !== 'play') return;
  if (!b.guard && (b.gun -= dt) <= 0) { const G = B.gun, a = Math.atan2(p.y - o.y, p.x - o.x); b.gun = G.every[n]; b.kick = max(b.kick, .5); g.shooter = b.by.kind; for (let i = 0; i < G.n; i++) bullet(g, o.x, o.y, a + (i - (G.n - 1) / 2) * G.fan, G.v, 5); }
  for (const q of g.bullets) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.t > 7 || BELLY.wall(b, q.x - b.x, q.y - b.y) || q.y > b.y + acidAt(b, q.x - b.x) + 4) q.gone = true; else if (abs(q.x - p.x) < q.r + 9 && abs(q.y - p.y) < q.r + 4 && hurt(g, q.dmg, 'bullet:' + q.from)) q.gone = true; }
}
export const BELLY = {
  hold: B.hold, life: B.life, last: B.last, share: B.share, cost: b => max(B.share, b.by.m.fed || 0), exit: B.exit.map(v => v * K), out: [150, 26], wall: (b, x, y) => x < LEFT || x > RIGHT || y < roofAt(x) || y > floorAt(x),
  start(g, b) { hang(g, b); Object.assign(b, { size: 1, jerk: 0, up: 0, cut: 0, turn: 0, hide: null, rays: null, rest: 2.4, gun: 2, kick: 0, sear: 0, wait: 1.2, n: 0, drops: [], ripples: [], glands: B.glands.map(([x, w]) => ({ x: x * K, y: roofAt(x * K), w: w * K, charge: 0 })), level: B.level[0] * K }); Object.assign(b.foe, BELLY.place(b)); return [330 * K, 560 * K]; },
  keep(b, p) { p.x = clamp(p.x, b.x + LEFT + 17, b.x + RIGHT - 17); const x = p.x - b.x, top = max(roofAt(x - 14), roofAt(x + 14)) + 8, low = min(floorAt(x - 14), floorAt(x + 14)) - 8; p.y = clamp(p.y, b.y + top, b.y + max(top, low)); },
  place(b) { const O = B.organ; b.a = .33 * sin(b.t * 1.63) + .048 * sin(b.t * 3.2) + b.kick * .14; b.len = (O.len + O.sway * sin(b.t * 1.29 + .15) - b.kick * 19) * K * (1 - b.up) - 95 * b.up; return { x: b.x + b.at[0] * K + b.len * sin(b.a), y: b.y + b.at[1] * K + b.len * cos(b.a) }; },
  after(g, b, f) { f.m.fed = max(0, (f.m.fed || 0) - (b.paid || 0)); f.drag = null; f.m.full = B.again; f.m.spent = false; f.m.s = ''; if (b.won) f.m.choke = B.choke; },
  calm(g, b, dt) { b.rays = null; for (const q of b.ripples) q.t += dt; b.drops = []; },
  step(g, b, dt, s, struck) {
    const p = g.player, D = B.drop, u = b.u, x = p.x - b.x; for (const q of b.ripples) q.t += dt; b.ripples = b.ripples.filter(q => q.t < 2.2); b.level = (B.level[0] + (B.level[1] - B.level[0]) * u) * K; b.kick = max(0, b.kick - dt * 3); b.jerk -= dt; if (struck) { b.kick = max(b.kick, .6); if (b.jerk <= 0) { b.jerk = B.jerk; emit(g, 'squirm', { x: b.foe.x, y: b.foe.y }); } } b.size += (B.organ.least + (1 - B.organ.least) * max(0, b.life) - b.size) * min(1, dt * 6);
    organ(g, b, dt); if (g.state !== 'play') return;
    // Its glands swell before they let go, while the organ hangs. One of each three is over the ship.
    if (!b.guard && (b.wait -= dt) <= 0) { b.wait = D.every[0] + (D.every[1] - D.every[0]) * u; const free = b.glands.filter(q => !q.charge && q.y + 34 < b.level), one = b.n++ % 3 === 2 ? free.reduce((v, q) => !v || abs(q.x - x) < abs(v.x - x) ? q : v, null) : free[Math.floor(g.rng() * free.length)]; if (one) one.charge = .001; }
    for (const q of b.glands) if (q.charge && (q.charge += dt / D.swell) >= 1) { q.charge = 0; b.drops.push({ x: q.x, y: q.y + 32, r: 8.5 + (b.n % 4) * 1.2, v: D.v }); }
    for (const q of b.drops) {
      q.v += D.g * dt; q.y += q.v * dt; const low = min(floorAt(q.x), acidAt(b, q.x)); if (q.y + q.r > low) { q.gone = true; b.ripples.push({ x: q.x, y: low, t: 0, wet: low < floorAt(q.x) - 2 }); emit(g, 'drip', { x: b.x + q.x, y: b.y + low }); }
      else if (hypot(q.x - x, q.y - (p.y - b.y)) < q.r + 11 && p.inv <= 0) { q.gone = true; hurt(g, D.dmg + grade(g) * 3, 'acid'); emit(g, 'drip', { x: b.x + q.x, y: b.y + q.y, hit: true }); }
    }
    b.drops = b.drops.filter(q => !q.gone);
    // The acid burns whoever touches it, and throws the ship up.
    b.sear -= dt; b.wet = p.y + 6 > b.y + acidAt(b, x); if (b.wet && b.sear <= 0) { b.sear = B.sear; p.inv = min(p.inv, p.sore || 0); if (p.inv < .5) p.inv = 0; hurt(g, s.hull * B.burn, 'acid'); p.ky = -150; b.ripples.push({ x, y: b.level, t: 0, wet: true }); emit(g, 'drip', { x: p.x, y: b.y + b.level, hit: true }); }
    if (g.state === 'play' && u >= 1) { caught(g, 'acid'); if (g.state === 'play') eject(g, false); }
  },
};

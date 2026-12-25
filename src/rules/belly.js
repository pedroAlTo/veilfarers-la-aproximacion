// Inside The Trench. It swallows the ship, and the fight goes on in its stomach: acid rises and drips from the ceiling, and an organ hangs from it. Break the organ and it spits the ship out, coughing, with its light in the open.
// While the ship is inside, `g.belly` holds everything and the world outside waits. What is solid there is the line of its walls (`world.inside`), so shots and blasts meet it as they meet any wall.
import { BELLY } from '../data/index.js';
import { arena, slide, MID, TILE } from './world.js';
import { spawn, emit, clamp, stats, hurt, maul, crash, stepWeapons, grade } from './game.js';
import { habits, stepPower } from './powers.js';
import { stepFusions } from './fusions.js';
import { ail } from './arsenal.js';
const B = BELLY, K = B.k, { sin, cos, max, min, hypot, abs, sign } = Math, KEPT = ['foes', 'bullets', 'lashes', 'zones', 'rays', 'shards', 'items', 'allies', 'shots', 'lines', 'beams'];
const line = (list, x) => { for (let i = 1; i < list.length; i++) if (x <= list[i][0]) { const [a, b] = list[i - 1], [u, v] = list[i]; return b + (v - b) * clamp((x - a) / (u - a || 1), 0, 1); } return list.at(-1)[1]; };
// Heights of the ceiling and of the floor, in units from the corner of the picture.
export const roofAt = x => line(B.roof, x / K) * K, floorAt = x => line(B.floor, x / K) * K;
const LEFT = B.roof[0][0] * K, RIGHT = B.roof.at(-1)[0] * K, W = 960, H = B.size[1] * K;
export const acidAt = (b, x) => b.level + 2.2 * sin(x * .043 + b.t * 2) + 1.3 * sin(x * .085 - b.t * 3);
const organAt = b => { const O = B.organ, a = .33 * sin(b.t * 1.63) + .048 * sin(b.t * 3.2) + b.kick * .14, len = (O.len + O.sway * sin(b.t * 1.29 + .15) - b.kick * 19) * K; return { a, len, x: B.anchor[0] * K + len * sin(a), y: B.anchor[1] * K + len * cos(a) }; };

// The mouth has shut on the ship: first the dark, then the inside.
export function swallow(g, f) {
  if (g.belly || !maul(g, B.gulp, f.kind)) return false; emit(g, 'swallow', { x: g.player.x, y: g.player.y }); if (g.state !== 'play') return true; g.belly = { s: 'gulp', t: 0, by: f, phase: f.phase || 1 }; return true;
}
function enter(g) {
  const b = g.belly, a = arena(b.by.region), p = g.player; b.kept = Object.fromEntries(KEPT.map(k => [k, g[k]])); for (const k of KEPT) g[k] = []; g.pull = 0;
  Object.assign(b, { s: 'in', t: 0, x: (a.x0 + a.x1) / 2 - W / 2, y: MID * TILE - H / 2, life: 1, kick: 0, sear: 0, wait: 1.2, n: 0, drops: [], ripples: [], glands: B.glands.map(([x, w]) => ({ x: x * K, y: roofAt(x * K), w: w * K, charge: 0 })) }); b.level = B.level[0] * K;
  g.world.inside = (x, y) => { x -= b.x; y -= b.y; return x < LEFT || x > RIGHT || y < roofAt(x) || y > floorAt(x); };
  const o = b.organ = spawn(g, 'organ', 0, 0, { plain: true, region: b.by.region }); o.hp = o.maxHp = o.seen = 1e9; Object.assign(p, { x: b.x + 330 * K, y: b.y + 560 * K, vx: 0, vy: 0, kx: 0, ky: 0, dir: 1, turn: 0, inv: 1.2 }); p.trail.length = 0; g.options = []; g.decoy = null; emit(g, 'belly', { x: p.x, y: p.y });
}
// Out through the mouth. `won`: its organ is broken, and it coughs.
function leave(g) {
  const b = g.belly, f = b.by, p = g.player, a = arena(f.region); for (const k of KEPT) g[k] = b.kept[k]; g.bullets = []; g.world.inside = null; g.belly = null; g.decoy = null; g.options = []; p.trail.length = 0;
  Object.assign(p, { x: clamp(f.x + f.dir * 150, a.x0 + 60, a.x1 - 60), y: clamp(f.y + 26, a.y0 + 60, a.y1 - 60), dir: -f.dir, turn: 0, vx: f.dir * 120, vy: 0, kx: f.dir * 520, ky: -60, inv: 1.6 }); g.flowWait = 0;
  f.drag = null; f.m.full = B.again; f.m.spent = false; if (b.won) { f.hp = max(f.maxHp * 1e-5, f.hp - f.maxHp * B.share); f.flash = .3; f.m.choke = B.choke; emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y }); } emit(g, 'spat', { x: p.x, y: p.y, won: !!b.won });
}
// One step. The world outside does not move.
export function stepBelly(g, input, dt) {
  const b = g.belly, p = g.player; b.t += dt; p.inv = max(0, p.inv - dt); p.mauled = max(0, (p.mauled || 0) - dt); p.sore = max(0, (p.sore || 0) - dt); p.scraped = max(0, (p.scraped || 0) - dt);
  if (b.s === 'gulp') { const f = b.by, k = 1 - Math.exp(-9 * dt), m = f.sink; if (m) { p.x += (m.x - p.x) * k; p.y += (m.y - p.y) * k; } if (b.t > .75) enter(g); return; }
  const s = stats(g), o = b.organ, D = B.drop, u = b.s === 'in' ? min(1, b.t / B.hold[b.phase - 1]) : b.u; b.u = u; for (const q of b.ripples) q.t += dt; b.ripples = b.ripples.filter(q => q.t < 2.2);
  if (b.s === 'spit') {
    // Everything pushes towards the way out.
    b.out += dt; const v = min(1, b.out / 1.15), x = b.x + B.exit[0] * K, y = b.y + B.exit[1] * K; p.x = b.from[0] + (x - b.from[0]) * v * v; p.y = b.from[1] + (y - b.from[1]) * Math.sqrt(v) - sin(v * 3.1416) * 14; p.dir = -1; p.inv = 1; if (b.out > 1.5) leave(g); return;
  }
  b.level = (B.level[0] + (B.level[1] - B.level[0]) * u) * K; b.kick = max(0, b.kick - dt * 3);
  // The ship hovers: there is no room to cruise.
  let ix = input.x || 0, iy = input.y || 0; const l = hypot(ix, iy); if (l > 1) { ix /= l; iy /= l; } g.steer = [ix, iy]; if (abs(ix) > .3 && sign(ix) !== p.dir) { p.dir = sign(ix); emit(g, 'turn'); }
  const k = 1 - Math.exp(-13 * dt), fade = Math.exp(-7 * dt); p.vx += (ix * s.speed - p.vx) * k; p.vy += (iy * s.speed - p.vy) * k; p.kx *= fade; p.ky *= fade; const mx = p.vx + p.kx, my = p.vy + p.ky; p.hitWall = slide(g.world, p, mx * dt, my * dt, 15, 7); if (p.hitWall && (abs(p.vx) > 12 || abs(p.vy) > 12)) crash(g, p.hitWall, mx, my);
  p.x = clamp(p.x, b.x + LEFT + 17, b.x + RIGHT - 17); const lx = p.x - b.x, top = max(roofAt(lx - 14), roofAt(lx + 14)) + 8, low = min(floorAt(lx - 14), floorAt(lx + 14)) - 8; p.y = clamp(p.y, b.y + top, b.y + max(top, low));
  const at = organAt(b); Object.assign(b, { a: at.a, len: at.len }); o.x = b.x + at.x; o.y = b.y + at.y; o.t += dt; o.flash -= dt; o.pearl -= dt; o.frozen = o.snag = 0;
  stepWeapons(g, dt); habits(g, dt); stepPower(g, dt); stepFusions(g, dt); ail(g, dt); if (g.state !== 'play') return;
  // How hard it is hit matters between two bounds: nobody skips the stomach, and nobody is left in it for being weak.
  const raw = o.seen - o.hp; o.hp = o.seen = 1e9; o.gone = false; if (raw > 0) { b.hit = .35; b.kick = max(b.kick, .6); b.store = min(1 / B.life[0], (b.store || 0) + raw / (b.by.maxHp * B.share)); } if ((b.hit = (b.hit || 0) - dt) > 0) { const n = clamp((b.store || 0), dt / B.life[1], dt / B.life[0]); b.store = max(0, (b.store || 0) - n); b.life -= n; }
  if (b.life <= 0) { Object.assign(b, { s: 'spit', out: 0, won: true, from: [p.x, p.y], drops: [] }); o.gone = true; g.foes = []; g.shots = []; emit(g, 'retch', { x: o.x, y: o.y, won: true }); return; }
  // Its glands swell before they let go. One of each three is over the ship.
  if ((b.wait -= dt) <= 0) { b.wait = D.every[0] + (D.every[1] - D.every[0]) * u; const free = b.glands.filter(q => !q.charge && q.y + 34 < b.level), one = b.n++ % 3 === 2 ? free.reduce((v, q) => !v || abs(q.x - lx) < abs(v.x - lx) ? q : v, null) : free[Math.floor(g.rng() * free.length)]; if (one) one.charge = .001; }
  for (const q of b.glands) if (q.charge && (q.charge += dt / D.swell) >= 1) { q.charge = 0; b.drops.push({ x: q.x, y: q.y + 32, r: 8.5 + (b.n % 4) * 1.2, v: D.v }); }
  for (const q of b.drops) {
    q.v += D.g * dt; q.y += q.v * dt; const low = min(floorAt(q.x), acidAt(b, q.x)); if (q.y + q.r > low) { q.gone = true; b.ripples.push({ x: q.x, y: low, t: 0, wet: low < floorAt(q.x) - 2 }); emit(g, 'drip', { x: b.x + q.x, y: b.y + low }); }
    else if (hypot(q.x - lx, q.y - (p.y - b.y)) < q.r + 11 && p.inv <= 0) { q.gone = true; hurt(g, D.dmg + grade(g) * 3, 'acid'); emit(g, 'drip', { x: b.x + q.x, y: b.y + q.y, hit: true }); }
  }
  if (b.drops.some(q => q.gone)) b.drops = b.drops.filter(q => !q.gone);
  // The acid burns whoever touches it, and throws the ship up.
  b.sear -= dt; b.wet = p.y + 6 > b.y + acidAt(b, lx); if (b.wet && b.sear <= 0) { b.sear = B.sear; p.inv = min(p.inv, p.sore || 0); if (p.inv < .5) p.inv = 0; hurt(g, s.hull * B.burn, 'acid'); p.ky = -150; b.ripples.push({ x: lx, y: b.level, t: 0, wet: true }); emit(g, 'drip', { x: p.x, y: b.y + b.level, hit: true }); }
  if (g.state === 'play' && u >= 1) { p.inv = 0; p.mauled = 0; maul(g, B.melt, 'acid'); if (g.state === 'play') { Object.assign(b, { s: 'spit', out: 0, won: false, from: [p.x, p.y], drops: [] }); g.foes = []; g.shots = []; emit(g, 'retch', { x: p.x, y: p.y, won: false }); } }
  for (const key of ['shots', 'lines', 'beams', 'bullets', 'items', 'shards']) if (g[key].some(q => q.gone)) g[key] = g[key].filter(q => !q.gone);
}
export const bellyTell = b => b.s !== 'in' ? b.won ? 'It coughs you out' : 'It swallows you' : b.u > .72 ? 'The acid is almost at the top' : 'Break the organ that hangs before the acid fills it';

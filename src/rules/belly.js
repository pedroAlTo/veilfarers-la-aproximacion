// The stomach of The Trench (what is common to every inside, in den.js). Acid rises and drips from the ceiling, and an organ hangs from it. Break the organ and it spits the ship out, coughing, with its light in the open.
import { BELLY as B } from '../data/index.js';
import { emit, clamp, hurt, maul, caught, grade } from './game.js';
import { goIn, eject } from './den.js';
const K = B.k, { sin, cos, max, min, hypot, abs } = Math;
const line = (list, x) => { for (let i = 1; i < list.length; i++) if (x <= list[i][0]) { const [a, b] = list[i - 1], [u, v] = list[i]; return b + (v - b) * clamp((x - a) / (u - a || 1), 0, 1); } return list.at(-1)[1]; };
// Heights of the ceiling and of the floor, in units from the corner of the picture.
export const roofAt = x => line(B.roof, x / K) * K, floorAt = x => line(B.floor, x / K) * K;
const LEFT = B.roof[0][0] * K, RIGHT = B.roof.at(-1)[0] * K;
export const acidAt = (b, x) => b.level + 2.2 * sin(x * .043 + b.t * 2) + 1.3 * sin(x * .085 - b.t * 3);
// The mouth has shut on the ship: first the dark, then the inside.
export function swallow(g, f) { if (g.den || !maul(g, B.gulp, f.kind)) return false; emit(g, 'swallow', { x: g.player.x, y: g.player.y }); if (g.state === 'play') goIn(g, f, 'belly', f.sink); return true; }
export const BELLY = {
  hold: B.hold, life: B.life, share: B.share, exit: B.exit.map(v => v * K), out: [150, 26], wall: (b, x, y) => x < LEFT || x > RIGHT || y < roofAt(x) || y > floorAt(x),
  start(g, b) { Object.assign(b, { kick: 0, sear: 0, wait: 1.2, n: 0, drops: [], ripples: [], glands: B.glands.map(([x, w]) => ({ x: x * K, y: roofAt(x * K), w: w * K, charge: 0 })), level: B.level[0] * K }); Object.assign(b.foe, BELLY.place(b)); return [330 * K, 560 * K]; },
  keep(b, p) { p.x = clamp(p.x, b.x + LEFT + 17, b.x + RIGHT - 17); const x = p.x - b.x, top = max(roofAt(x - 14), roofAt(x + 14)) + 8, low = min(floorAt(x - 14), floorAt(x + 14)) - 8; p.y = clamp(p.y, b.y + top, b.y + max(top, low)); },
  place(b) { const O = B.organ; b.a = .33 * sin(b.t * 1.63) + .048 * sin(b.t * 3.2) + b.kick * .14; b.len = (O.len + O.sway * sin(b.t * 1.29 + .15) - b.kick * 19) * K; return { x: b.x + B.anchor[0] * K + b.len * sin(b.a), y: b.y + B.anchor[1] * K + b.len * cos(b.a) }; },
  after(g, b, f) { f.drag = null; f.m.full = B.again; f.m.spent = false; if (b.won) f.m.choke = B.choke; },
  calm(g, b, dt) { for (const q of b.ripples) q.t += dt; b.drops = []; },
  step(g, b, dt, s, struck) {
    const p = g.player, D = B.drop, u = b.u, x = p.x - b.x; for (const q of b.ripples) q.t += dt; b.ripples = b.ripples.filter(q => q.t < 2.2); b.level = (B.level[0] + (B.level[1] - B.level[0]) * u) * K; b.kick = max(0, b.kick - dt * 3); if (struck) b.kick = max(b.kick, .6);
    // Its glands swell before they let go. One of each three is over the ship.
    if ((b.wait -= dt) <= 0) { b.wait = D.every[0] + (D.every[1] - D.every[0]) * u; const free = b.glands.filter(q => !q.charge && q.y + 34 < b.level), one = b.n++ % 3 === 2 ? free.reduce((v, q) => !v || abs(q.x - x) < abs(v.x - x) ? q : v, null) : free[Math.floor(g.rng() * free.length)]; if (one) one.charge = .001; }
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
  tell: b => b.s === 'gulp' ? 'It swallows you' : b.s === 'spit' ? b.won ? 'It coughs you out' : 'It spits out what is left' : b.u > .72 ? 'The acid is almost at the top' : 'Break the organ that hangs before the acid fills it',
};

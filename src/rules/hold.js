// The hangar of the Iron Goliath (what is common to every inside, in den.js). The ship goes in while it launches its fighters; the reactor is at the far end, and the fighters come out head-on.
// Then the doors shut. Out before that, or with the reactor broken: whoever stays has it vented on top.
import { HANGAR as B, DEN, MODULE } from '../data/index.js';
import { masksOf } from './lane-map.js';
import { spawn, emit, clamp, hurt, caught, grade } from './game.js';
import { goIn, eject } from './den.js';
const { sin, max, min, hypot, abs } = Math, [W, H] = DEN.size;
// Whether a module of the author's is solid at a point: from the ceiling or from the floor.
const solid = (side, n, u, v) => { const m = masksOf(B.art)[side][n], i = Math.floor(u / 5), j = Math.floor(v / 5), k = j * 40 + i; return i >= 0 && i < 40 && j >= 0 && j < 42 && m[k >> 3] >> (7 - (k & 7)) & 1; };
const wall = (b, x, y) => { if (x < 6 || x > W - 6 || y < 4 || y > H - 4) return true; const n = min(B.tops.length - 1, Math.floor(x / MODULE.wide)), u = x - n * MODULE.wide; return !!(y < 210 && solid('top', B.tops[n], u, y) || y > H - 210 && solid('bottom', B.floors[n], u, y - H + 210)); };
// Where its mouth is, on its hull.
export const mouthOf = f => ({ x: f.x + f.dir * B.mouth[0], y: f.y + B.mouth[1] });
export function board(g, f) { if (g.den) return false; emit(g, 'board', { x: g.player.x, y: g.player.y }); goIn(g, f, 'hangar', mouthOf(f)); return true; }
export const HOLD = {
  hold: B.hold, life: B.life, share: B.share, exit: B.exit, out: [40, 95], wall,
  start(g, b) { Object.assign(b, { wait: .5, n: 0, shut: 0, vent: 0 }); Object.assign(b.foe, HOLD.place(b)); return [150, H / 2]; },
  keep(b, p) { p.x = clamp(p.x, b.x + 22, b.x + B.reactor[0] - 40); p.y = clamp(p.y, b.y + 40, b.y + H - 40); }, place: b => ({ x: b.x + B.reactor[0], y: b.y + B.reactor[1] }),
  after(g, b, f) { f.act = null; f.bay = 0; f.rest = 4; if (b.won) f.weary = B.tired; },
  step(g, b, dt) {
    const p = g.player, left = b.t - B.hold[b.phase - 1] + B.warn; b.shut = clamp(left / B.warn, 0, 1); if (left > 0 && left - dt <= 0) emit(g, 'warn');
    // Out by the way it came, while there is a way.
    if (p.x - b.x < 44 && b.t > 1 && b.shut < .8) { eject(g, false, true); return; }
    // Its fighters: a rank with one row free, each time another.
    if ((b.wait -= dt) <= 0 && b.shut < .5) { b.wait = B.every; const free = Math.floor(g.rng() * B.rows.length); B.rows.forEach((y, i) => { if (i === free || (i + b.n) % 5 === 4 && b.phase < 3) return; const o = spawn(g, B.who, b.x + W + 20 + (i % 2) * 34, b.y + y, { plain: true, region: b.by.region, dir: -1 }); o.row = y; o.seed = i; }); b.n++; emit(g, 'launch', { x: b.x + W - 40, y: b.y + H / 2 }); }
    for (const o of g.foes) { if (o === b.foe || o.gone) continue; o.t += dt; o.flash -= dt; o.pearl -= dt; o.frozen -= dt; o.dir = -1; if (!(o.frozen > 0)) { o.x -= (B.v + b.phase * 14) * dt * (o.slow > 0 ? .5 : 1); o.y = b.y + o.row + sin(o.t * 2.2 + o.seed) * 9; } o.slow -= dt; if (o.x < b.x - 20) o.gone = true; else if (hypot(o.x - p.x, o.y - p.y) < 25 && p.inv <= 0) { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 8, kind: B.who }); hurt(g, B.dmg + grade(g) * 3, B.who); if (g.state !== 'play') return; } }
    if (b.u >= 1) { b.vent = 1; emit(g, 'inferno', { x: b.foe.x, y: b.foe.y }); caught(g, 'reactor'); if (g.state === 'play') eject(g, false); }
  },
  tell: b => b.s === 'gulp' ? 'Into the hangar' : b.s === 'spit' ? b.won ? 'Its reactor is broken' : b.own ? 'Out in time' : 'It vents the reactor on you' : b.shut > 0 ? 'The doors are shutting: out, or break the reactor now' : 'Shoot the reactor. Its fighters come head-on',
};

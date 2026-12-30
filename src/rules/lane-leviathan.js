// The Leviathan, boss of Hydros Prime. Three phases, as its author asked:
//   1. It tries to bite the ship; whoever it bites goes slowly for a while. Now and then it lets go a bubble of time, that goes after the ship.
//   2. It crosses the screen to the left, and its shadow goes back to the right, very far behind. Meanwhile everything trembles, currents cross the hall and the ceiling falls to pieces.
//   3. The rubble, the currents and the Leviathan, that now and then lets out a huge breath: only inside a bubble of time does the ship come through: no shield stops it.
// Only its eye can be hurt, and the inside of its mouth while it is open, twice as much; while it crosses, all of its body. The sea is in lane-sea.js, its body in leviathan-pose.js and its numbers in data/leviathan.js.
import { LEVIATHAN as V, CURRENT, LANE } from '../data/index.js';
import { emit, clamp } from './game.js';
import { ground } from './lane-map.js';
import { CY, HALF, strikeShip } from './lane.js';
import { mood, poseOf, rounds, trunk, within, CREST, FACE } from './leviathan-pose.js';
import { current, rubble, bubble } from './lane-sea.js';
const { sin, hypot, abs, min, max } = Math, ease = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, ramp = (t, a, b) => ease((t - a) / (b - a)), pulse = (t, a, b, c, d) => ramp(t, a, b) * (1 - ramp(t, c, d));
const J = V.bite, W = V.breath, S = V.pass, at = (q, x, y, r) => hypot(q.x - x, q.y - y) < r, body = f => f.pose ||= poseOf(f), OUT = J.open + J.out, SHUT = OUT + J.hold, BACK = SHUT + J.back;
// The breath goes by the clock of the bubble that saves from it, whatever the speed of the ship.
const clock = g => LANE.pace.boss * (g.tempo || 1);
const next = (f, s) => Object.assign(f, { s, t0: 0, did: 0 });
export function createLeviathan({ bleed }) {
  return {
    spot: f => { const e = body(f).eye; return [e.x, e.y]; },
    make: f => Object.assign(f, { m: mood(), s: 'come', t0: 0, did: 0, turn: 0, was: 1, row: CY, tip: 130, mid: V.mid, size: V.size, y: CY - 10 }),
    // The eye, and the open mouth. Its scales stop the rest. While it crosses, everything counts.
    meets(g, f, q) {
      if (f.s === 'far' || f.s === 'warn') return false; const P = body(f), r = q.r * .5; if (f.s === 'cross') return within(rounds(P, [...FACE, ...CREST]), q.x, q.y, r) || within(trunk(P), q.x, q.y, r);
      return at(P.eye, q.x, q.y, V.eye + r) || f.m.gape > V.gape && at(f, q.x, q.y, V.hinge + r) || within(rounds(P, CREST), q.x, q.y, r) || within(trunk(P).slice(2), q.x, q.y, r);
    },
    wound(g, f, dmg, q) {
      const P = body(f), r = (q.r || 0) * .5, x = q.x ?? P.eye.x, y = q.y ?? P.eye.y, cross = f.s === 'cross', deep = !cross && f.m.gape > V.gape && at(f, x, y, V.hinge + r); if (f.s === 'far' || f.s === 'warn' || f.s === 'leave' || !cross && !deep && !at(P.eye, x, y, V.eye + r)) return false; f.lit = deep ? 'mouth' : cross ? 'body' : 'eye'; return bleed(g, f, dmg * (deep ? V.deep : 1), q, V.share);
    },
    think(g, f, dt) {
      const L = g.lane, p = g.player, m = f.m, home = L.x + V.hold, last = f.phase > 2; f.pose = null; f.t0 += f.s === 'breath' ? dt / clock(g) : dt; m.a += dt * .6545; L.quake = 0; f.dir = -1; f.tip = 130;
      if (f.was !== f.phase && f.s !== 'cross') { f.was = f.phase; if (f.phase === 2) { next(f, 'leave'); emit(g, 'roar', { x: f.x, y: f.y }); } }
      if (f.phase > 1) storm(g, f, dt); const t = f.t0, idle = .34 + .048 * sin(m.a * 3); let x = home + V.sway * sin(m.a - .36), y = null; m.swim += ((f.s === 'cross' || f.s === 'leave' ? 1 : 0) - m.swim) * min(1, dt * 3); if (f.s !== 'breath') m.charge = max(0, m.charge - dt * 1.4), m.aim = max(0, m.aim - dt * 1.4), m.wave = 0; m.strike = m.pull = 0; m.gape += (idle - m.gape) * min(1, dt * 5);
      // It looks for the row of the ship, with its mouth in front of it.
      const seek = v => { f.row = clamp(f.row + clamp(clamp(p.y - 14, CY - V.range, CY + V.range) - f.row, -v * dt, v * dt), CY - V.range, CY + V.range); };
      if (f.s === 'come') { const u = min(1, t / S.back); x = home + (1 - (1 - u) ** 2 - 1) * -(g.view.w + 260); if (u >= 1) { next(f, 'rest'); f.wait = .6; } }
      else if (f.s === 'rest') { seek(V.follow); if ((f.wait -= dt) <= 0) { const all = V.turns[last ? 2 : 0]; next(f, all[f.turn++ % all.length]); if (f.s === 'bite') emit(g, 'growl', { x: f.x, y: f.y }); } }
      else if (f.s === 'bite') {
        if (t < J.lock) seek(V.follow * 1.5); m.strike = ramp(t, J.open, OUT) * (1 - ramp(t, SHUT, BACK)); m.pull = .5 * pulse(t, .1, J.open * .9, J.open, J.open + .3); m.gape = .34 + .58 * pulse(t, .1, J.open, OUT - .06, OUT + .1) - .3 * pulse(t, OUT, OUT + .12, SHUT, BACK); x += V.sway * .4 * m.pull - J.reach * m.strike;
        if (!(f.did & 1) && t > J.open) { f.did |= 1; emit(g, 'lunge', { x: f.x, y: f.y }); } if (!(f.did & 2) && t > OUT) { f.did |= 2; emit(g, 'jaws', { x: f.x - 70, y: f.y + 14 }); } if (t > BACK) { next(f, 'rest'); f.wait = V.rest[last ? 1 : 0]; }
      } else if (f.s === 'bubble') { seek(V.follow * .6); m.gape = .34 + .4 * pulse(t, .1, V.bubble.load, V.bubble.load + .2, V.bubble.load + .8); m.pull = .4 * pulse(t, 0, V.bubble.load, V.bubble.load, V.bubble.load + .4); f.blow = t < V.bubble.load ? t / V.bubble.load : 0; if (!f.did && t > V.bubble.load) { f.did = 1; spit(g, f); } if (t > V.bubble.load + 1) { next(f, 'rest'); f.wait = V.rest[0]; } }
      else if (f.s === 'breath') {
        // First the bubble; then the light goes up from its throat to its horns, and then everything burns.
        if (t < W.load) seek(V.follow * .5); f.blow = t < W.bubble ? t / W.bubble : 0; if (!f.did && t > W.bubble) { f.did = 1; f.burnt = false; spit(g, f); } if (f.did === 1 && t > W.load) { f.did = 2; emit(g, 'seacharge', { x: f.x, y: f.y }); } if (f.did === 2 && t > W.fire) { f.did = 3; emit(g, 'seabreath', { x: f.x, y: f.y }); }
        m.charge = pulse(t, W.load, W.fire - .2, W.end, W.rest); m.wave = pulse(t, W.fire, W.fire + .22, W.end - .25, W.end); m.pull = pulse(t, W.load, W.fire - .3, W.fire - .1, W.fire + .25); m.gape = max(m.gape, .34 + .4 * pulse(t, .1, W.bubble, W.bubble + .2, W.bubble + .8), .34 + 1.5 * pulse(t, W.load + .8, W.fire - .1, W.end - .1, W.rest)); m.aim = pulse(t, W.load + .2, W.fire - .3, W.end, W.rest); x += 52 * m.pull + 21 * m.wave;
        if (m.wave > .1) { L.quake = V.quake.breath * m.wave; L.fall.forEach(o => { o.gone = true; }); for (const o of g.foes) if (o.role === 'bubble') o.hp = 0, o.gone = true; if (m.wave > .4 && !f.burnt && !L.stasis && !(L.down > 0) && !(p.inv > 0)) { f.burnt = true; L.guard = 0; strikeShip(g, 1, 'breath'); } } if (t > W.rest) { next(f, 'rest'); f.wait = V.rest[1]; }
      } else if (f.s === 'leave') { const u = min(1, t / S.leave); x = f.x; f.x0 ??= f.x; x = f.x0 + (g.view.w + 420) * u * u; m.gape = .34 + .5 * pulse(t, 0, .3, .8, 1.3); if (u >= 1) { f.x0 = null; warn(g, f); } }
      else if (f.s === 'warn') { x = L.x + g.view.w + 240; m.swim = 1; f.lane = { y: f.row, u: min(1, t / S.warn) }; if (t > S.warn) { f.lane = null; next(f, 'cross'); emit(g, 'roar', { x: L.x + g.view.w, y: f.row }); } }
      else if (f.s === 'cross') { x = f.x - S.v * dt; L.quake = V.quake.pass; m.gape = .55 + .3 * sin(t * 2.6); if (x < L.x - g.view.w - S.long) { if (f.phase > 2) { f.was = 3; f.row = CY; next(f, 'come'); f.turn = 0; x = home + g.view.w + 260; m.swim = 0; } else { next(f, 'far'); f.far = 0; } } }
      else if (f.s === 'far') { x = L.x - g.view.w - S.long; f.far = min(1, t / S.far); if (f.phase > 2 && f.far > .5) { f.far = null; f.was = 3; f.row = CY; next(f, 'come'); f.turn = 0; } else if (f.far >= 1) { f.far = null; warn(g, f); } }
      if (f.s !== 'far') f.far = null; f.x = x; f.y = y ?? f.row + 11 * sin(m.a * 2) * (1 - m.swim) + 7 * m.strike - 13 * m.wave; f.away = f.s === 'far' || f.s === 'warn';
      // Between its jaws.
      if (f.s === 'bite' && !(f.did & 4) && t > J.open + .12 && t < SHUT) { const b = body(f).bite; if (p.x > b.x - 40 && p.x < f.x + 40 && abs(p.y - b.y + 8) < J.half && strikeShip(g, LANE.hit.strong, 'bite')) { f.did |= 4; if (!(L.down > 0)) { L.numb = J.secs; if (!L.stasis) p.kx = -190; } emit(g, 'bitten', { x: p.x, y: p.y }); } }
    },
    bumps(f, p) { if (f.away || f.s === 'leave') return false; const P = body(f); return within(rounds(P, FACE), p.x, p.y, 3) || within(rounds(P, CREST), p.x, p.y, -6) || within(trunk(P), p.x, p.y, -8); },
  };
}
const spit = (g, f) => { const o = body(f).mouth; bubble(g, o.x - 10, o.y, V.bubble.v[f.phase > 2 ? 1 : 0]); };
// The row that it is going to take: the one nearer to the ship.
function warn(g, f) { next(f, 'warn'); f.row = S.rows.map(y => CY + y).sort((a, b) => abs(a - g.player.y) - abs(b - g.player.y))[0]; emit(g, 'warn'); }
// What happens all over the hall from its second phase on.
function storm(g, f, dt) {
  const L = g.lane, last = f.phase > 2 ? 1 : 0; L.quake = last ? V.quake.last : V.quake.far; if (f.m.wave > 0) return;
  if ((f.flow = (f.flow ?? 0) - dt) <= 0) { current(g); f.flow = CURRENT.every[last] + (g.lane.waves % CURRENT.lull[0] ? 0 : CURRENT.lull[1]); } if ((f.rock = (f.rock ?? .5) - dt) <= 0) { f.rock = V.rubble.every[last]; rubble(g, g.rng() < .35 ? g.player.x + (g.rng() - .5) * 130 : null); }
}

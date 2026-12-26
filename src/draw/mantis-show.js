// The Precursor Mantis: how its claws open, its two beams, its run, the turrets that hold its shield up and the thread of energy of each one, and the plasma that goes along a wall when it hits it. Rules in rules/mantis.js.
import { MANTIS as M } from '../data/index.js';
import { beamsOf, reachOf } from '../rules/mantis.js';
import { INK } from './pixel.js';
const TIP = 98, REAR = [[-184, -26], [-184, 12]], TURN = { bottom: 0, top: Math.PI, left: Math.PI / 2, right: -Math.PI / 2 }, IN = { top: [0, 1], bottom: [0, -1], left: [1, 0], right: [-1, 0] }, FAST = 950, GLOW = .55;
export function createMantisShow({ A, Nn, E, S, energy, line, block, lamp, sprite, puff, X, Y }) {
  let waves = []; const pic = { a: A, n: Nn, e: E }, all = [A, Nn, E];
  const pose = f => f.m ? { open: f.m.open, reach: f.m.reach } : 0, shake = f => f.m?.s === 'aim' ? 1 + f.m.t * 1.6 : f.m?.s === 'charge' ? 1 : f.m?.s === 'stun' && f.m.t < .5 ? 5 : 0;
  const body = (f, x, y, o = {}) => S.giants.draw(pic, f.kind, f.t, x, y, f.dir, { a: f.tilt || 0, pose: pose(f), ...o });
  return {
    hit(e) { waves.push({ ...e, t: 0 }); }, clear() { waves = []; },
    // Behind it: the threads, what its run leaves and its engines.
    under(g, f, time, moving) {
      const x = X(f.x), y = Y(f.y), m = f.m; E.save(); E.globalCompositeOperation = 'lighter';
      for (const o of g.foes) if (o.of === f.id && !o.gone) { const u = X(o.x), v = Y(o.y), far = Math.hypot(x - u, y - v) || 1, c = (x - u) / far, s = (y - v) / far; E.globalAlpha = .5; line(E, u, v, x, y, '#4dffb0', .6); E.globalAlpha = 1; for (let d = (time * 210 + o.seed * 30) % 74; d < far; d += 74) { line(E, u + c * d, v + s * d, u + c * Math.min(far, d + 13), v + s * Math.min(far, d + 13), '#eafff4', .6); energy.burst('green', u + c * (d + 13), v + s * (d + 13), 5, time, .7); } }
      E.restore(); if (!m) return; const dash = m.s === 'dash'; if (dash) for (let i = 1; i < 5; i++) body(f, x - Math.cos(f.head) * i * 44, y - Math.sin(f.head) * i * 44, { alpha: .24 - i * .045, only: 'a' });
      const push = dash ? 1 : m.s === 'aim' ? Math.min(1, m.t / M.aim) : m.s === 'stun' ? 0 : .16; if (push) { E.save(); E.translate(x, y); E.rotate(f.tilt); for (const [u, v] of REAR) energy.fire('green', u * f.dir, v, f.dir, 40 + push * 130 + Math.random() * 12, 9 + push * 9); E.restore(); lamp(f.x - Math.cos(f.head) * 200, f.y - Math.sin(f.head) * 200, 110 + push * 170, [.4, 1.7, .9]); if (moving && push > .5) puff({ look: 'smoke', x: f.x - Math.cos(f.head) * 210, y: f.y - Math.sin(f.head) * 210, vx: -Math.cos(f.head) * 90, vy: -Math.sin(f.head) * 90, r: 8 + Math.random() * 8, life: .7 }); }
    },
    body(f, x, y, o) { const k = shake(f); body(f, x + (Math.random() - .5) * k, y + (Math.random() - .5) * k, o); },
    over(g, f, time, moving) {
      const m = f.m; if (!m) return; const charge = m.s === 'charge' ? m.t / M.charge : 0;
      if (charge || m.on > 0) for (const b of beamsOf(f)) {
        const c = Math.cos(b.a), s = Math.sin(b.a), x = X(b.x), y = Y(b.y), tx = x + c * TIP, ty = y + s * TIP; energy.burst('green', tx, ty, 14 + (charge ? charge * 26 : 24) + Math.sin(time * 30) * 3, time * 7, .95); lamp(b.x + c * TIP, b.y + s * TIP, 150, [.4, 1.8, 1]); if (!(m.on > 0)) continue;
        const long = reachOf(f, b) - TIP; if (long > 0) { E.save(); E.translate(tx, ty); E.rotate(b.a); energy.beam('green', 0, 0, 1, long, M.half * 1.6 * m.on, time + b.q); E.restore(); for (let d = 80; d < long; d += 130) lamp(b.x + c * (TIP + d), b.y + s * (TIP + d), 110, [.4, 1.7, 1]); }
        const ex = b.x + c * (TIP + long), ey = b.y + s * (TIP + long); energy.burst('green', X(ex), Y(ey), 26 + Math.random() * 10, time * 9, .9 * m.on); if (moving) for (let i = 0; i < 2; i++) puff({ look: 'spark', x: ex, y: ey, vx: -c * 90 + (Math.random() - .5) * 220, vy: -s * 90 + (Math.random() - .5) * 220, life: .35, c: i ? '#4dffb0' : '#ffffff' });
      }
      if (m.s === 'stun' && moving) { if (Math.random() < .35) puff({ look: 'spark', x: f.x + (Math.random() - .5) * 260, y: f.y + (Math.random() - .5) * 120, vx: (Math.random() - .5) * 160, vy: -40 - Math.random() * 90, g: 260, life: .6, c: '#b8ffd8' }); if (Math.random() < .3) puff({ look: 'smoke', x: f.x + Math.cos(f.head) * 120 + (Math.random() - .5) * 90, y: f.y + Math.sin(f.head) * 120 + (Math.random() - .5) * 90, vy: -30, r: 8 + Math.random() * 9, life: 1.1 }); }
    },
    // Its plasma goes along the whole wall, both ways, from where it hit.
    plasma(dt, time, moving) {
      for (const w of waves) {
        w.t += dt; const flat = w.wall === 'top' || w.wall === 'bottom', [u, v] = IN[w.wall], from = flat ? w.x0 : w.y0, to = flat ? w.x1 : w.y1, mid = flat ? w.x : w.y, run = w.t * FAST; w.done = run > to - from + FAST * GLOW; let n = 0;
        for (const q of [-1, 1]) for (let d = q < 0 ? 34 : 0; d < run; d += 34) { const at = mid + q * d, age = (run - d) / FAST; if (at < from || at > to || age > GLOW) continue; const k = 1 - age / GLOW, x = flat ? at : w.x, y = flat ? w.y : at, up = 8 + (1 - k) * 34; energy.burst(d / 34 % 3 < 1 ? 'cyan' : 'green', X(x + u * up), Y(y + v * up), 26 + k * 58, d + time * 5, k); if (n++ % 3 === 0) lamp(x + u * 24, y + v * 24, 170, [.5, 2, 1.4], k); }
        if (moving) for (const q of [-1, 1]) { const at = mid + q * run; if (at < from || at > to) continue; const x = flat ? at : w.x, y = flat ? w.y : at; puff({ look: 'flash', c: 'green', x: x + u * 18, y: y + v * 18, r: 46 + Math.random() * 26, life: .22, a: Math.random() * 6 }); for (let i = 0; i < 6; i++) puff({ look: i % 3 ? 'spark' : 'fire', x: x + u * 10, y: y + v * 10, vx: u * (90 + Math.random() * 260) + (flat ? (Math.random() - .5) * 220 : 0), vy: v * (90 + Math.random() * 260) + (flat ? 0 : (Math.random() - .5) * 220), r: 7 + Math.random() * 8, life: .3 + Math.random() * .4, c: i % 2 ? '#4dffb0' : '#eafff4' }); }
      } waves = waves.filter(w => !w.done);
    },
    // A turret, on its wall and turned to it. It comes out of the wall.
    turret(g, f, time) {
      const a = TURN[f.wall], [u, v] = IN[f.wall], out = Math.max(0, 1 - f.t / .6) ** 2 * 44, x = X(f.x) - u * out, y = Y(f.y) - v * out, dir = (g.player.x - f.x) * Math.cos(a) + (g.player.y - f.y) * Math.sin(a) < 0 ? -1 : 1, z = 1.25; for (const c of all) { c.save(); c.translate(x, y); c.rotate(a); } sprite(S.flak, f.t * 6, 0, 0, dir, f.flash > 0 ? .5 : 0, z); for (const c of all) c.restore();
      if (f.shot != null && f.t - f.shot < .16) energy.burst('orange', x + u * 14, y + v * 14, 26, time * 9, 1); else if (f.wait < .45) energy.burst('orange', x + u * 14, y + v * 14, 6 + (1 - f.wait / .45) * 14, time * 6, .8);
      energy.burst('green', x - u * 8, y - v * 8, 15 + Math.sin(time * 5 + f.seed) * 2, time, .6); block(x + u * 34 - 17, y + v * 34 - 2, 34, 5, INK); block(x + u * 34 - 16, y + v * 34 - 1, 32 * Math.max(0, f.hp / f.maxHp), 3, '#4dffb0'); lamp(f.x + u * 14, f.y + v * 14, 120, [.6, 1.5, .9]);
    },
  };
}

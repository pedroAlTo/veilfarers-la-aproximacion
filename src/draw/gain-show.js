// What is seen when something is picked up: light that closes on the ship, of the colour of the thing, and a spark that flies to what it has improved. Only light, by code.
import { GLEAM, gleamOf } from '../data/index.js';
import { TONES } from './energy.js';
const LAMP = Object.fromEntries(Object.entries(TONES).map(([id, [, mid]]) => [id, [1, 3, 5].map(i => parseInt(mid.slice(i, i + 2), 16) / 255 * 1.7)])), ease = u => 1 - (1 - u) ** 3, DULL = '#93a5b5';
export function createGainShow({ E, energy, ring, line, lamp, puff }) {
  const now = [];
  const mote = (px, py, a, r, long, col, w) => line(E, px + Math.cos(a) * r, py + Math.sin(a) * r * .7, px + Math.cos(a) * (r + long), py + Math.sin(a) * (r + long) * .7, col, w);
  // `aim`: where something of the glass is, in units of the picture, or null.
  function spark(o, px, py, aim) {
    const v = (o.t - GLEAM.wait) / GLEAM.fly; if (v < 0 || v > 1) return; o.at ||= aim(o.to); if (!o.at) return; o.from ||= [px, py];
    const [x1, y1] = o.at, [x0, y0] = o.from, far = Math.hypot(x1 - x0, y1 - y0) || 1, spot = v => { const u = v * v * (1.6 - .6 * v), side = Math.sin(u * 3.1416) * Math.min(60, far * .16); return [x0 + (x1 - x0) * u + (y1 - y0) / far * side, y0 + (y1 - y0) * u - (x1 - x0) / far * side]; };
    const [x, y] = spot(v), [bx, by] = spot(Math.max(0, v - .03)), d = Math.hypot(x - bx, y - by) || 1; E.globalAlpha = Math.min(1, v * 8); energy.comet(o.tone, x, y, (x - bx) / d, (y - by) / d, 1.25); E.globalAlpha = 1;
  }
  return {
    clear() { now.length = 0; },
    react(e, g) { const o = gleamOf(e, g); if (!o) return; const twin = now.find(q => q.tone === o.tone && !q.fly && !o.fly && !q.dull === !o.dull && q.t < .15); if (twin) { twin.size = Math.max(twin.size, o.size); return; } now.push({ ...o, t: 0, turn: now.length * 1.3 + (g.time * 7) % 6.283 }); if (now.length > 6) now.shift(); },
    draw(g, { px, py, time, dt, moving, aim }) {
      const p = g.player;
      // While the weapons fire twice as fast the ship is warm, and in the last two seconds it flickers.
      if (g.over > 0) { const end = g.over < 2 ? .5 + .5 * Math.sin(time * 16) : 1; energy.burst('orange', px, py, 34 + Math.sin(time * 9) * 3, time * .7, (.16 + .05 * Math.sin(time * 7)) * end * Math.min(1, g.over * 2)); if (moving && Math.random() < .35) puff({ look: 'spark', x: p.x - p.dir * 20 + (Math.random() - .5) * 16, y: p.y + (Math.random() - .5) * 18, vx: -p.dir * (60 + Math.random() * 90), vy: (Math.random() - .5) * 50, life: .35, c: '#ffb347' }); }
      for (const o of now) {
        if (moving) o.t += dt; const life = o.dull ? GLEAM.dull : GLEAM.life, u = o.t / life, z = o.size;
        // Nothing gained: a few grey specks that go out as they fall.
        if (o.dull) { if (u < 1) { E.globalAlpha = .55 * (1 - u); for (let i = 0; i < 6; i++) { const x = px + Math.cos(o.turn + i * 1.05) * (20 + u * 9), y = py + Math.sin(o.turn + i * 1.05) * 13 + u * u * 22; line(E, x, y, x, y + 2.4, DULL, 1.3); } E.globalAlpha = 1; } continue; }
        if (u < 1) {
          const [, mid, hot] = TONES[o.tone], k = ease(u), fade = (1 - u) ** 1.5; energy.burst(o.tone, px, py, (24 + 16 * u) * z, o.turn, .5 * fade); lamp(p.x, p.y, 70 + 80 * z, LAMP[o.tone], fade);
          if (z > .7) ring(px, py, (56 - 32 * k) * z, mid, 1.5, 0, 1, .66, .55 * Math.min(1, u * 6) * (1 - u)); E.globalAlpha = Math.min(1, u * 8) * (1 - u * u); const n = Math.round(12 * z); for (let i = 0; i < n; i++) mote(px, py, o.turn + i / n * 6.283 + k * .9, (62 * (1 - k) + 9) * z * (.8 + (i * 7 % 5) * .1), 7 * (1 - u) + 1, i % 3 ? mid : hot, 1.4); E.globalAlpha = 1;
          if (o.wave) ring(px, py, 24 + (o.wave - 24) * u, mid, 2.2, 0, 1, 1, .4 * (1 - u));
        }
        if (o.fly) spark(o, px, py, aim);
      }
      for (let i = now.length - 1; i >= 0; i--) if (now[i].t > (now[i].fly ? GLEAM.wait + GLEAM.fly : now[i].dull ? GLEAM.dull : GLEAM.life)) now.splice(i, 1);
    },
  };
}

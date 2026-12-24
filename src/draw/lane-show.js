// What only exists in the Slipstream: capsules, the wave cannon, the Force and the core of the Harvester.
import { HARVESTER } from '../data/index.js';
import { INK } from './pixel.js';
export function createLaneShow({ A, E, S, energy, ring, line, box, block, lamp, X, Y, puff }) {
  const pill = (k, x, y, w, h) => { k.beginPath(); k.roundRect(x - w / 2, y - h / 2, w, h, h / 2); k.fill(); };
  return {
    capsule(o, time) { const x = X(o.x), y = Y(o.y) + Math.sin(o.t * 5) * 2; energy.burst('orange', x, y, 27 + Math.sin(time * 9) * 3, time, .8); for (const k of [A, E]) { k.fillStyle = INK; pill(k, x, y, 28, 17); k.fillStyle = '#c3cedb'; pill(k, x, y, 25, 14); k.fillStyle = Math.floor(time * 8) % 2 ? '#ff5a2c' : '#ffc24a'; pill(k, x, y, 14, 14); k.fillStyle = '#ffffff'; k.fillRect(x - 9, y - 5, 18, 2); } ring(x, y, 21, '#ffcf4a', 1.5, time % 1, time % 1 + .5); lamp(o.x, o.y, 100, [1.7, .9, .3]); },
    wave(q, time) { const x = X(q.x), y = Y(q.y), r = q.r; for (let i = 3; i--;) energy.comet(i ? 'cyan' : 'violet', x - i * r * .5, y, 1, 0, r / (5 + i * 2)); energy.burst('cyan', x, y, r * 2.1, time * 7, .95); for (const [w, c, a] of [[r * .5, '#39c8ff', .55], [r * .24, '#d8fbff', .9]]) { E.globalAlpha = a; E.strokeStyle = c; E.lineWidth = w; E.beginPath(); E.ellipse(x - r * .5, y, r * .8, r, 0, -1.35, 1.35); E.stroke(); } E.globalAlpha = 1; lamp(q.x, q.y, 90 + r * 5, [.4, 1.4, 2.2]); },
    // Round the ship: what it is loading, and the Force in front while it lasts.
    ship(g, time, moving) {
      const L = g.lane, p = g.player, x = X(p.x), y = Y(p.y); if (L.done) return; const c = L.charge; if (c > .3) { energy.burst(c === 1 ? 'cyan' : 'violet', x + 33, y, 6 + c * 15 + Math.sin(time * 26) * 2, time * 8, .5 + c * .5); lamp(p.x + 34, p.y, 40 + c * 70, [.3, 1, 1.6]); if (moving && Math.random() < c) { const a = Math.random() * 6.28; puff({ look: 'spark', x: p.x + 33 + Math.cos(a) * 30, y: p.y + Math.sin(a) * 30, vx: -Math.cos(a) * 110, vy: -Math.sin(a) * 110, life: .22, c: '#9fe8ff' }); } }
      if (L.guard) { const q = L.guard / 3; energy.burst('orange', x + 40, y, 14 + q * 9, time * 3, .85); for (const k of [A, E]) { const t = k.createRadialGradient(x + 38, y - 4, 1, x + 40, y, 6 + q * 6); t.addColorStop(0, '#fff6d8'); t.addColorStop(.5, '#ff8a2c'); t.addColorStop(1, '#6a1c08'); k.fillStyle = t; k.beginPath(); k.arc(x + 40, y, 5 + q * 6, 0, 6.2832); k.fill(); } for (let i = 0; i < L.guard; i++) ring(x + 40, y, 15 + i * 3, '#ffcf4a', 1.5, (time + i / 3) % 1, (time + i / 3) % 1 + .4); }
      for (const o of g.options) { energy.burst('orange', X(o.x), Y(o.y), 17 + Math.sin(time * 11) * 2, time * 2, .9); for (const k of [A, E]) { k.fillStyle = '#ffd98a'; k.beginPath(); k.ellipse(X(o.x), Y(o.y), 8, 5.5, 0, 0, 6.2832); k.fill(); } lamp(o.x, o.y, 60, [1.5, .8, .2]); }
    },
    // Over the hull of the boss: the shutters of its channel and the core behind them.
    boss(f, time) {
      const x = X(f.x), y = Y(f.y), H = HARVESTER, n = f.shutters.length; H.at.forEach((d, i) => { if (i < H.at.length - n) return; const front = i === H.at.length - n, c = front && f.flash > 0 ? '#ffffff' : front ? '#ff8ad8' : '#9a4ad0'; block(x + d - 4, y - 17, 9, 34, INK); block(x + d - 3, y - 16, 7, 32, c); box(E, x + d - 1, y - 14, 2, 28, '#ffffff'); }); if (n) lamp(f.x - 80, f.y, 120, [1.5, .5, 1.6]);
      const open = !n && f.open > 0; energy.burst(open ? 'cyan' : 'violet', x + 6, y, open ? 38 + Math.sin(time * 14) * 6 : 20, time * (open ? 5 : 1), open ? 1 : .6); if (!n && !open) { block(x - 22, y - 19, 11, 38, INK); block(x - 20, y - 17, 7, 34, '#8a93c8'); } if (f.mark > 0) for (const q of [-52, 52]) for (let i = 0; i < x - 140; i += 18) box(E, i, y + q, 9, 2, Math.floor(time * 12) % 2 ? '#ff4433' : '#ffa64d'); lamp(f.x, f.y, 230, open ? [.6, 1.8, 2.2] : [1.3, .5, 1.5]); if (f.sweep > 0) energy.burst('rose', x - H.long, y, 40 + Math.random() * 8, time * 9);
    },
    // The way, instead of the map: how far the boss is.
    map(target, u, boss) { const x = target.getContext('2d'); target.width = 108; target.height = 32; x.fillStyle = '#0b0911'; x.fillRect(0, 0, 108, 32); x.fillStyle = '#26304a'; x.fillRect(8, 14, 92, 4); x.fillStyle = '#5fdcff'; x.fillRect(8, 14, 92 * u, 4); for (const q of [.186, .404, .56, .645]) { x.fillStyle = u > q ? '#5fdcff' : '#5a6890'; x.fillRect(8 + 92 * q, 11, 1, 10); } x.fillStyle = boss ? '#ff4433' : '#ff8ad8'; x.fillRect(98, 9, 5, 14); x.fillStyle = '#ffffff'; x.fillRect(7 + 92 * u, 12, 4, 8); },
  };
}

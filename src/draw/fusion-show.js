// What the evolutions of two modules look like. The rules are in rules/fusions.js.
import { FAR } from '../data/index.js';
export function createFusionShow({ A, E, energy, ring, disc, lamp, X, Y, on }) {
  let pulses = [], shine = 0;
  // Lightning of gold that goes from one enemy to the next.
  const chain = (path, u) => { const pts = []; path.forEach(([x, y], i) => { if (i) { const [ax, ay] = path[i - 1], n = Math.max(2, Math.ceil(Math.hypot(x - ax, y - ay) / 16)); for (let q = 1; q < n; q++) pts.push([X(ax + (x - ax) * q / n) + (Math.random() - .5) * 13, Y(ay + (y - ay) * q / n) + (Math.random() - .5) * 13]); } pts.push([X(x), Y(y)]); }); E.globalAlpha = 1 - u; for (const [w, c] of [[7, '#a8560a'], [3.4, '#ffc23c'], [1.3, '#ffffff']]) { E.strokeStyle = c; E.lineWidth = w; E.lineJoin = 'round'; E.beginPath(); pts.forEach(([a, b]) => E.lineTo(a, b)); E.stroke(); } E.globalAlpha = 1; for (const [x, y] of path.slice(1)) ring(X(x), Y(y), 7 + u * 16, '#ffe08a', 2.5 * (1 - u) + .4); for (const [x, y] of path.slice(1, 5)) lamp(x, y, 80, [2 * (1 - u), 1.3 * (1 - u), .4]); };
  return {
    reset() { pulses = []; shine = 0; },
    react(e) { if (e.type === 'pulsing' && pulses.length < 6) pulses.push({ ...e, t: 0 }); if (e.type === 'reflect') shine = .5; },
    // Bursts of dark matter: under the ships.
    under(g, time) { for (const d of g.darks) { if (!on(d.x, d.y, d.r + 20)) continue; const x = X(d.x), y = Y(d.y), open = Math.min(1, d.t * 7, (d.life - d.t) * 4), hit = d.n ? Math.max(0, 1 - (d.t - d.last) * 4.5) : 0, r = d.r * open;
      energy.burst('violet', x, y, r * (1 + hit * .25), -time * 3 + d.x, .35 + hit * .65); for (let i = 0; i < 7; i++) { const u = (time * 1.3 + i / 7) % 1, a = i * 2.4 - u * 4, q = (1 - u) * r; E.globalAlpha = u; disc(E, x + Math.cos(a) * q, y + Math.sin(a) * q, 1.8, i % 2 ? '#ff7af0' : '#b08aff'); } E.globalAlpha = 1; disc(A, x, y, r * .34, '#04010a'); disc(E, x, y, r * .34, '#000000'); ring(x, y, r * .34 + 1, '#e6b8ff', 1.8, 0, 1, 1, open); if (hit) ring(x, y, r * (1.05 - hit * .5), '#d59aff', 3 * hit); lamp(d.x, d.y, d.r * 2.4, [.9 + hit, .4, 1.5 + hit]); } },
    over(g, dt, time) {
      const p = g.player, px = X(p.x), py = Y(p.y); for (const l of g.lines) if (l.gold) chain(l.path, l.t / l.life);
      pulses = pulses.filter(q => (q.t += dt) < .34); for (const q of pulses) { const u = q.t / .34, r = q.r * (1 - (1 - u) ** 2); ring(px, py, r, '#7dffd8', 4 * (1 - u) + .5, 0, 1, 1, 1 - u); ring(px, py, r * .86, '#5fb8ff', 2 * (1 - u) + .3, 0, 1, 1, (1 - u) * .7); lamp(p.x, p.y, r * 1.4, [.3 * (1 - u), 1.2 * (1 - u), 1.1 * (1 - u)]); }
      if ((shine -= dt) > 0) { ring(px, py, 30, '#ffd98a', 5 * shine + 1, 0, 1, .8, shine * 2); energy.burst('gold', px, py, 40, time * 5, shine * 1.6); }
      // Dynamic Shields: the trail closes round the ship as the distance grows.
      if (g.fused.dynamic) { const u = Math.min(1, g.run / FAR), a = time * (.4 + u) % 1; if (u > .05) { ring(px, py, 33, '#6fe0ff', 1.4 + u, a, a + u * .48, .72, .3 + u * .5); ring(px, py, 33, '#6fe0ff', 1.4 + u, a + .5, a + .5 + u * .48, .72, .3 + u * .5); } }
    },
  };
}

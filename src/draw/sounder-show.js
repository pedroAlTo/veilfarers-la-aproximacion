// What the Echo Sounder has marked: a light that sweeps the wall that breaks, and one around the loose things that the region hides. Only light, over what is already there.
import { TILE, MAP_W, CRACKED } from '../rules/world.js';
import { walls, wallOf } from '../rules/sounder.js';
export function createSounderShow({ E, ring, box, lamp, X, Y, on, energy }) {
  const COLD = '#6ff0d8';
  return {
    draw(g, time) {
      for (const q of walls(g)) {
        if (!q.sounded) continue; const m = wallOf(q); if (!on(m.x, m.y, 120)) continue; const u = time * .55 % 1, y0 = m.y - 70 + u * 140;
        for (const i of q.plug) { if (g.world.tiles[i] !== CRACKED) continue; const x = i % MAP_W * TILE, y = Math.floor(i / MAP_W) * TILE, k = Math.max(0, 1 - Math.abs(y + 8 - y0) / 26); E.globalAlpha = .08 + .05 * Math.sin(time * 3) + k * .42; box(E, X(x), Y(y), TILE, TILE, COLD); } E.globalAlpha = 1;
        for (let i = 0; i < 2; i++) { const v = (time * .4 + i / 2) % 1; ring(X(m.x), Y(m.y), 26 + v * 52, COLD, 1.4, 0, 1, 1, (1 - v) * .55); } lamp(m.x, m.y, 130, [.25, 1.1, .95], .8 + .2 * Math.sin(time * 3));
      }
      for (const o of g.items) if (o.sounded && !o.gone && on(o.x, o.y, 60)) { const v = time * .5 % 1; ring(X(o.x), Y(o.y), 20 + v * 34, COLD, 1.4, 0, 1, 1, (1 - v) * .7); energy.burst('cyan', X(o.x), Y(o.y), 26, time * .4, .35); }
    },
    // On the map, a dot for each one.
    map(g, region, plot, size) { if (region !== g.here) return; for (const q of walls(g)) if (q.sounded) { const m = wallOf(q); plot(m.x / TILE, m.y / TILE, COLD, size); } for (const o of g.items) if (o.sounded && !o.gone && o.region === region) plot(o.x / TILE, o.y / TILE, COLD, size); },
  };
}

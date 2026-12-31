// The trains of the sky city (data/zenith.js, TRAIN): when the right edge of the screen gets to where one is, its line lights up there, and a moment later it goes over the whole screen. To meet it is to run into the ground: the shield goes, or the ship. Its drawing is in draw/zenith-show.js.
import { TRAIN as T, WALL } from '../data/index.js';
import { emit, clamp } from './game.js';
import { right, smash } from './lane.js';
const { abs } = Math, nearest = (free, y) => free.map(([a, b]) => clamp(y, a, b)).reduce((p, q) => abs(q - y) < abs(p - y) ? q : p);
// Its lines: the nearest one to the ship, or its own one. The second goes to the other side when there is no room on its own.
function lines(o, y) {
  const [a, b] = [o.free[0][0], o.free.at(-1)[1]], first = nearest(o.free, o.own == null ? y : a + (b - a) * o.own); if (!o.mate) return [first]; for (const s of [o.side, -o.side]) { const y2 = nearest(o.free, first + s * o.by), d = abs(y2 - first); if (d >= T.apart[0] && d <= T.apart[1]) return [first, y2]; } return [first];
}
// One that was left behind, because the run began further on, does not come. Where its nose is, from the right edge of the screen; the rest comes behind.
export const nose = (g, o) => right(g) + 30 - Math.max(0, o.t - T.warn) * T.v;
export function stepTrains(g, dt) {
  const L = g.lane, p = g.player, w = g.world; for (const o of w.trains) {
    if (o.gone) continue; if (o.t == null) { if (L.boss || right(g) < o.x) continue; if (right(g) > o.x + 60) { o.gone = true; continue; } o.t = 0; o.at = lines(o, p.y); emit(g, 'trainwarn', { x: right(g), y: o.at[0], two: o.at.length > 1 }); continue; }
    const was = o.t; o.t += dt; if (o.t < T.warn) continue; if (was < T.warn) emit(g, 'train', { x: right(g), y: o.at[0] }); const x = nose(g, o); if (x + T.wide < L.x - g.view.w - 60) { o.gone = true; continue; }
    const y = o.at.find(y => abs(y - p.y) < T.hull + 6), back = x + T.v * dt; if (y == null || p.x + 17 < x || p.x - 17 > back + T.wide || !smash(g, 'train')) continue; if (L.down > 0) continue; p.kx = -WALL.back * 1.4; p.ky = (Math.sign(p.y - y) || 1) * WALL.side * 1.6; emit(g, 'crash', { x: p.x + 14, y: p.y, soft: true });
  }
}

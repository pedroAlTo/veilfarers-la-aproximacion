// What the beast loses each time that its heart is hit, as the author asked: the whole screen shakes hard, and bones and lumps of flesh come loose from the ceiling. The numbers are in data/gullet.js (HEART.scraps).
//   `L.scraps`: `kind` and `n`, which of the author's pieces it is (data/scrap-frames.js); `big`: it trembles for a while first, letting small bits go, and then it hurts, as the rocks of the Leviathan do. The small ones fall at once and harm nobody.
import { HEART, SCRAPS, LANE } from '../data/index.js';
import { emit, clamp } from './game.js';
import { ground } from './lane-map.js';
import { left, right, strikeShip } from './lane.js';
const S = HEART.scraps, KINDS = Object.keys(SCRAPS);
function drop(g, x, big, more = {}) {
  const L = g.lane, r = big ? S.r : S.bit; if (L.scraps.length >= S.most) return null; x = clamp(x, left(g) + 24, right(g) - 24); const kind = KINDS[(L.dropped = (L.dropped || 0) + 1) % KINDS.length], size = r[0] + (r[1] - r[0]) * g.rng(), o = { kind, n: Math.floor(g.rng() * SCRAPS[kind].length), big, x, y: ground(g.world, x, -1) - size, r: size, vx: (g.rng() - .5) * 24, v: 0, a: g.rng() * 6.28, va: (g.rng() - .5) * (big ? 4 : 9), flip: g.rng() < .5, t: 0, wait: big ? S.wait * (.8 + g.rng() * .5) : g.rng() * .16, ...more }; o.sink = o.wait > 0 ? size * .9 / o.wait : 0; L.scraps.push(o); return o;
}
// One blow. `k`, from 0 to 1: how much of what the heart holds it has taken. The large ones go from one side of the hall to the other, never two in a row at the same place, and they keep some distance in time, so that the ship can go between them.
export function loosen(g, x, y, k) {
  const L = g.lane; L.scraps ||= []; emit(g, 'throb', { x, y, k }); for (let i = 0, n = S.bits + Math.round(S.bits * k); i < n; i++) drop(g, L.x + (g.rng() * 2 - 1) * g.view.w, false);
  if (L.t < (L.loosened || 0)) return; L.loosened = L.t + S.every; L.along = ((L.along ?? g.rng()) + .618) % 1; drop(g, L.x + ((L.along + (g.rng() - .5) * .12) * 2 - 1) * g.view.w, true);
}
export function stepScraps(g, dt, hurts) {
  const L = g.lane, p = g.player; if (!L.scraps?.length) return;
  for (const o of [...L.scraps]) {
    o.t += dt; if ((o.wait -= dt) > 0) { o.y += o.sink * dt; continue; } o.v = Math.min(S.top, o.v + S.g * dt); o.y += o.v * dt; o.x += o.vx * dt; o.a += o.va * dt;
    const hit = o.big && hurts && !(L.down > 0) && Math.hypot(o.x - p.x, o.y - p.y) < o.r * .8 + 8; if (hit) strikeShip(g, LANE.hit.normal, 'scrap'); if (!hit && (o.v < 0 || o.y + o.r * .5 < ground(g.world, o.x, 1))) continue;
    o.gone = true; emit(g, 'scrapfall', { x: o.x, y: o.y, r: o.r, kind: o.kind, big: o.big }); if (o.big) for (const side of [-1, 1]) drop(g, o.x + side * 6, false, { kind: o.kind, y: o.y - 6, v: -90 - g.rng() * 90, vx: side * (30 + g.rng() * 60), wait: 0, r: S.bit[1] });
  }
  L.scraps = L.scraps.filter(o => !o.gone);
}

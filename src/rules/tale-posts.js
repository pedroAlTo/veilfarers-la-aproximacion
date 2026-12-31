// The checkpoints of the story: a pylon on the ground, dark until the ship goes to it. The last one that has been touched is where it comes back to (rules/tale-save.js).
import { STAGES } from '../data/index.js';
import { TILE, MID, MAP_W, MAP_H, REGION_W, SOLID, flow } from './world.js';
import { emit } from './game.js';
import { snap } from './tale-save.js';
// Where they stand, more or less, in tiles of the region: on the ways that everybody takes, and one before the hall of the boss.
const USUAL = [[80, 82], [92, 142], [126, 50], [156, 80]], POSTS = { threshold: [[50, 82], [112, 52], [86, 112], [154, 80]], hour: null };
export const POST = { half: 21, wide: 46, tall: 130, far: 190, clear: 100 };
// A flat piece of ground under a point, that the ship can reach, away from the turrets. The scenery makes room for it.
function seat(g, map, tx, ty) {
  const w = g.world, X0 = g.here * REGION_W, at = (x, y) => w.tiles[y * MAP_W + X0 + x], guns = w.marks.filter(m => m.region === g.here && !['credit', 'beacon'].includes(m.kind)), doors = w.doors.filter(d => d.region === g.here), stands = Object.values(g.places || {}).filter(o => o?.base);
  for (let i = 0; i < 50; i++) {
    const x = tx + (i % 2 ? 1 : -1) * Math.ceil(i / 2); let y = ty; if (at(x, y)) continue; while (y < MAP_H - 2 && !at(x, y)) y++; const px = (X0 + x + .5) * TILE, py = y * TILE; let good = y - ty < 26;
    for (let k = -1; k < 2 && good; k++) { good = at(x + k, y) === SOLID && at(x + k, y + 1) === SOLID; for (let j = 1; j < 6 && good; j++) good = !at(x + k, y - j); }
    good &&= map.dist[(y - 3 - map.y0) * map.W + X0 + x - map.x0] > 0 && !guns.some(m => Math.hypot(m.x - px, m.y - py) < POST.clear) && !doors.some(d => Math.hypot(d.x - px, d.y - py) < 76) && !stands.some(o => Math.abs(o.x - px) < 74 && Math.abs(o.base - py) < 90) && !w.traps.some(t => Math.abs(t.x - px) < 40 && t.y0 < py && t.y1 > py - 90); if (good) return { x: px, y: py - POST.half };
  } return null;
}
export function setPosts(g) {
  const { id, room } = STAGES[g.route[g.here]], list = id in POSTS ? POSTS[id] : room ? null : USUAL; if (!list) return; const p = g.player, map = flow(g.world, Math.floor(p.x / TILE), MID, REGION_W, MAP_H);
  for (const [x, y] of list) { const at = seat(g, map, x, y); if (!at) continue; g.items.push({ ...at, kind: 'post', region: g.here, t: 0, still: true }); g.world.decor[g.here] = g.world.decor[g.here].filter(d => d.far || !d.side || Math.abs(d.x - at.x) > 52 || Math.abs(d.y - at.y) > 90 || d.side < 0 && d.y < at.y - 70); }
}
// Touched on the way past, by the pylon or by the light over it. The same one counts again once the ship has been away.
export function stepPosts(g) {
  const p = g.player; if (g.saved?.leg !== g.here) return;
  for (const o of g.items) {
    if (o.kind !== 'post') continue; const dx = Math.abs(p.x - o.x), dy = p.y - o.y; if (dx > POST.far || Math.abs(dy) > POST.far) o.left = true; if (dx > POST.wide || dy > POST.half || dy < -POST.tall || o.on && !o.left) continue;
    const first = !o.lit; for (const q of g.items) if (q.kind === 'post') q.on = q === o; o.lit = true; o.left = false; const now = snap(g); if (!now) { o.on = false; o.lit = !first; continue; } g.saved.check = now; emit(g, 'post', { x: o.x, y: o.y, first }); emit(g, 'saved');
  }
}

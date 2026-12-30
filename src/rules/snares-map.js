// Where the obstacles of the Slipstream stand in a normal map: on real floors and ceilings, away from the doors, the turrets and the prizes. They have dice of their own, so that nothing else of the map moves.
// A mouth that begins shut is never the only way: the map must have another one between its two sides. The others open again by themselves. Numbers in data/snares.js.
import { SNARES, SNARE as Q, TOOTH, TEETH, ROOT, ROOTS, ROWS, STALK, STALK_PIECES as P, ICICLE, HANG, COLUMN, FLIERS, THROAT } from '../data/index.js';
import { TILE, MAP_W, MAP_H, REGION_W, ARENA, EMPTY, SOLID, ROOM, rng, shuffle } from './world.js';
import { middle } from './throat.js';
const STEP = Math.hypot(P.link.to[0] - P.link.at[0], P.link.to[1] - P.link.at[1]), TIP = Math.hypot(...STALK.body.spike.at(-1).slice(0, 2));
export function setSnares(w, region, home) {
  w.snares = w.snares.filter(s => s.region !== region); const has = SNARES[home.id]; if (!has) return;
  const r = rng(w.seed * 48271 + 17 + region * 31), X0 = region * REGION_W, at = (x, y) => x < 0 || y < 0 || x >= MAP_W || y >= MAP_H ? SOLID : w.tiles[y * MAP_W + x], x0 = home.room ? ROOM.x0 + 14 : 26, x1 = home.room ? ROOM.x1 - 12 : ARENA - 14, used = [], look = has.look, out = w.snares;
  const marks = w.marks.filter(m => m.region === region && !['credit', 'mine'].includes(m.kind)), doors = w.doors.filter(d => d.region === region), beams = w.traps.filter(t => t.region === region);
  const free = (x, y, half, tall, pad = Q.clear * TILE) => !used.some(u => Math.abs(u[0] - x) < u[2] + half && Math.abs(u[1] - y) < u[3] + tall) && !marks.some(m => Math.abs(m.x - x) < half + pad && Math.abs(m.y - y) < tall + 24) && !doors.some(d => Math.abs(d.x - x) < half + 5 * TILE && Math.abs(d.y - y) < tall + 5 * TILE) && !beams.some(t => Math.abs(t.x - x) < half + 24 && t.y0 < y + tall && t.y1 > y - tall);
  // The floor (1) or the ceiling (-1) seen from a point in the open, and whether there is ground behind it.
  const surface = (x, y, side) => { const tx = Math.floor(x / TILE); let ty = Math.floor(y / TILE); if (at(tx, ty)) return null; while (!at(tx, ty)) ty += side; for (let i = 0; i < 2; i++) if (at(tx, ty + i * side) !== SOLID) return null; return (side > 0 ? ty : ty + 1) * TILE; };
  // The ground under something `half` wide: how even it is. `y`: where all of it is on the ground.
  const foot = (x, y, side, half, most) => { const list = []; for (let u = -half; u <= half + .1; u += half / 4) { const v = surface(x + u, y, side); if (v == null) return null; list.push(v * side); } const high = Math.min(...list), low = Math.max(...list); return low - high > most ? null : { y: low * side, top: high * side, mid: list[4] * side }; };
  // A point in the open, with its floor, its ceiling and the room between them.
  const spot = () => { for (let i = 0; i < 40; i++) { const x = (X0 + x0 + r() * (x1 - x0)) * TILE, y = (4 + r() * (MAP_H - 8)) * TILE; if (at(Math.floor(x / TILE), Math.floor(y / TILE))) continue; const a = surface(x, y, -1), b = surface(x, y, 1); if (a == null || b == null) continue; return { x, y: (a + b) / 2, a, b, room: b - a }; } return null; };
  const put = (n, make, tries = 260) => { let made = 0; for (let i = 0; i < n * tries && made < n; i++) { const s = spot(); if (s && make(s, made)) made++; } return made; };
  const claim = (x, y, half, tall) => used.push([x, y, half, tall]), add = o => out.push({ region, look, flip: 1, flash: 0, t: 0, seed: r() * 6.28, clip: Q.clip, ...o, x0: o.x, y0: o.y });
  // Whether the ship can go from one side of a mouth to the other without going through it. Doors and walls that break do not count.
  const round = (from, to, y) => { const a = Math.floor(from / TILE), b = Math.floor(to / TILE), k = Math.floor(y / TILE), seen = new Set(), start = [a - 1, k], goal = (b + 1) * 1000 + k, list = [start]; if (at(...start) || at(b + 1, k)) return false; const shut = new Set(); for (let x = a; x <= b; x++) { for (let q = k; at(x, q) === EMPTY; q--) shut.add(x * 1000 + q); for (let q = k; at(x, q) === EMPTY; q++) shut.add(x * 1000 + q); }
    seen.add(start[0] * 1000 + k); while (list.length) { const [x, q] = list.pop(); for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = (x + u) * 1000 + q + v; if (seen.has(n) || shut.has(n) || at(x + u, q + v) !== EMPTY || x + u < X0) continue; if (n === goal) return true; seen.add(n); list.push([x + u, q + v]); } } return false; };
  const wood = ROWS[look] === 'root', step = wood ? Q.mouth.root : Q.mouth.tooth, body = wood ? ROOTS.root4.tall : TEETH.tooth0.long, count = Q.mouth.n[wood ? 1 : 0], half = (count - 1) / 2 * step;
  // A tooth, or a root, near a point, as long as the way is high there. Null where the ground is not good for it.
  const fang = (at, y, side, i, shape) => {
    let x, f = null; for (const d of [0, 10, -10, 18, -18]) { x = at + d; if ((f = foot(x, y, side, wood ? 30 : 16, 50))) break; } if (!f) return null; const room = Math.min(...[-24, 0, 24].map(u => { const v = surface(x + u, y, -side); return v == null ? 0 : Math.abs(v - f.mid); })); if (room < Q.mouth.room[0] || room > Q.mouth.room[1]) return null;
    let high = room - TOOTH.gap + (wood ? ROOT.sunk : 0); const long = wood ? body : TEETH['tooth' + shape].long, bury = wood ? 0 : Math.abs(f.y - f.mid) + 24, over = (high + bury) / long - (wood ? ROOT.k[1] : TOOTH.k); if (over > 0) high -= over * long + 1; const k = (high + bury) / long; if (k < (wood ? .28 : .13) || room - high > 110) return null;
    return { role: 'tooth', x, y: f.mid, side, out: wood ? f.y + side * ROOT.sunk : f.mid, skin: wood ? 'root' : null, shape, tilt: 0, high, k, hp: FLIERS.tooth.hp, maxHp: FLIERS.tooth.hp, flip: wood && (i >> 1) % 2 ? -1 : 1, edge: f.y };
  };
  if (has.row) for (let i = 0, x = (X0 + THROAT.from) * TILE; x < (X0 + THROAT.to) * TILE; i++, x += step) { const o = fang(x, middle(x / TILE - X0) * TILE, i % 2 ? -1 : 1, i, i % 3 ? 0 : 1); if (o) add({ ...o, mouth: 0, trap: true, firm: true }); }
  let shut = 0; put(has.teeth || 0, (s, n) => {
    if (s.room < Q.mouth.room[0] || s.room > Q.mouth.room[1] || !free(s.x, s.y, half + 24, s.room / 2 - 20, 0)) return false; const row = [];
    for (let i = 0; i < count; i++) {
      const o = fang(s.x - half + i * step, s.y, (i + n) % 2 ? -1 : 1, i, !wood && i % 3 === n % 3 ? 1 : 0); if (!o) return false; row.push(o);
    }
    const other = round(s.x - half - 40, s.x + half + 40, s.y); row.forEach(o => add({ ...o, mouth: n, trap: !(other && (n % 2 || !shut)), way: other })); if (other && (n % 2 || !shut)) shut++; claim(s.x, s.y, half + 60, s.room / 2 + 10); return true;
  }, 700);
  put(has.stalks || 0, (s, n) => {
    if (s.room < Q.stalkRoom) return false; const side = r() < .6 ? 1 : -1;
    for (let q = STALK.turn[n % STALK.turn.length]; q >= 0; q--) { const [k, most, least] = STALK.sizes[q], f = foot(s.x, s.y, side, 250 * k, TILE); if (!f || !free(s.x, f.y - side * 90, 250 * k, 110)) continue; const y = f.y - side * (STALK.sole - P.base.at[1]) * k, links = Math.min(most, Math.floor(((s.room - STALK.free) / k - TIP) / STEP)); if (links < least) continue; const all = STALK.habits[look]; add({ role: 'stalk', x: s.x, y, side, k, most: links, tilt: 0, habit: all[(n + (n >> 1)) % all.length], face: 1, hp: 1, maxHp: 1 }); claim(s.x, f.y - side * 90, 120, 120); return true; } return false;
  });
  const bag = []; put(has.icicles || 0, (s, n) => {
    if (s.room < Q.iceRoom) return false; const skin = ICICLE.skins[look], shape = n % 3, long = HANG[skin]['body' + shape].long, k = Math.min(ICICLE.k[1], Math.max(ICICLE.k[0], s.room * (.3 + r() * .3) / long)), f = foot(s.x, s.y, -1, 74 * k, TILE); if (!f || !free(s.x, f.y + 60, 60, 80) || long * k > s.room - ICICLE.free) return false; if (!bag.length) bag.push(...shuffle([...ICICLE.fates], r)); const fate = bag.pop(), hp = FLIERS.icicle.hp;
    add({ role: 'icicle', x: s.x, y: f.y - long * k * ICICLE.bury, out: f.mid, k, shape, skin, hp, maxHp: hp, near: ICICLE.near[0] + r() * (ICICLE.near[1] - ICICLE.near[0]), fate, stay: fate === 'stay', flip: r() < .5 ? -1 : 1 }); claim(s.x, f.y + 60, 50, 70); return true;
  });
  put(has.columns || 0, (s, n) => {
    if (s.room < Q.columnRoom || !free(s.x, s.y, COLUMN.gap + 20, s.room / 2 - 20, 10)) return false; const way = r() < .5 ? 1 : -1, all = []; for (let i = -1; i <= 1; i++) { const x = s.x + i * COLUMN.gap, a = surface(x, s.y, -1), b = surface(x, s.y, 1), side = (i + n) % 2 ? -1 : 1; if (a == null || b == null || b - a < Q.columnRoom || b - a > 460) return false; all.push({ role: 'column', x, y: side > 0 ? b : a, side, high: Math.min((b - a) * (COLUMN.share[0] + r() * (COLUMN.share[1] - COLUMN.share[0])), b - a - COLUMN.free), turn: n * .37 + (i * way + 1) * .3, phase: (n * .37 + (i * way + 1) * .3) % 1, spot: n }); }
    all.forEach(add); claim(s.x, s.y, COLUMN.gap + 60, s.room / 2 + 10); return true;
  });
  // Nothing is drawn where they stand.
  if (w.decor[region]) w.decor[region] = w.decor[region].filter(d => !d.side || !out.some(o => o.region === region && Math.abs(o.x - d.x) < (o.role === 'stalk' ? 90 : 56) && o.side !== -d.side && Math.abs((o.edge ?? o.out ?? o.y) - d.y) < 60));
}

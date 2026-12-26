// Plans the secret rooms of a region in the solid ground over and under its arena, and puts the wall that breaks. Nothing is dug until it is broken (rules/secrets.js).
import { SECRET } from '../data/secrets.js';
import { TILE, MAP_W, REGION_W, SOLID, EMPTY, CRACKED } from './world.js';
export const LEFT = 171; const RIGHT = 234, THICK = 3, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), roll = r => { let n = r(); for (const [id, p] of Object.entries(SECRET.holds)) if ((n -= p) <= 0) return id; return 'chest'; };
// `w.secrets`: { region, side, holds, rooms: [{ x, y, w, h, plug, tiles, open }], lair }. Tiles as indices of the map.
export function hide(w, region, home, r) {
  const X0 = region * REGION_W, at = (x, y) => y * MAP_W + X0 + x, free = (x, y) => w.tiles[at(x, y)] === EMPTY, rock = (x, y) => w.tiles[at(x, y)] === SOLID, built = home.built, phase = r() * 6, wave = u => built ? 0 : Math.sin(u * .33 + phase) * .9 + Math.sin(u * .81 + phase * 2) * .6;
  [-1, 1].forEach((side, n) => {
    const luck = r(), [top, low] = side < 0 ? [3, 46] : [113, 156]; let holds = roll(r); if (holds === 'boss' && region < SECRET.boss) holds = 'chest'; if (w.want ? w.want !== holds && !(holds = w.want) : luck > SECRET.sides[n]) return;
    const lair = holds === 'boss', edge = lair ? 11 : 9, rows = Array.from({ length: low - top + 1 - edge * 2 }, (_, i) => top + edge + i); for (let i = rows.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [rows[i], rows[j]] = [rows[j], rows[i]]; }
    // The way in: a wall of the last column of cells with nothing but rock behind it. Returns where that wall starts in each row, or null.
    const wall = c => { const from = []; for (let k = -3; k <= 3; k++) { let x = LEFT; while (x > 140 && rock(x, c + k)) x--; if (!free(x, c + k) || x < 146 || x > 165) return null; from.push(x + 1); } if (Math.max(...from) - Math.min(...from) > 5) return null; for (let k = -edge; k <= edge; k++) for (let x = Math.max(...from) + 2; x <= LEFT + 2; x++) if (Math.abs(k) < 6 || x > 165) if (!rock(x, c + k)) return null; return from; };
    let c, from = null; for (c of rows) if ((from = wall(c))) break; if (!from) return;
    const rooms = [], blob = (cx, cy, W, H, power) => { const set = new Set(); for (let y = Math.max(top, Math.floor(cy - H / 2)); y <= Math.min(low, cy + H / 2); y++) for (let x = Math.max(LEFT, Math.floor(cx - W / 2)); x <= Math.min(RIGHT, cx + W / 2); x++) { const u = Math.abs(x - cx) / (W / 2), v = Math.abs(y - cy) / (H / 2); if (built ? u <= 1 && v <= 1 && u * W + v * H < (W + H) - 6 : u ** power + (Math.abs(y - cy) + 1 + wave(x)) ** power / (H / 2) ** power < 1 && u + wave(y) / W * 2 < .97) set.add(at(x, y)); } return set; };
    const room = (cx, cy, W, H, plug, way, power = 4) => { const tiles = blob(cx, cy, W, H, power); for (const i of way) tiles.add(i); rooms.push({ x: cx, y: cy, w: W, h: H, plug, tiles, open: false }); return rooms.at(-1); };
    const plug = [], way = []; from.forEach((s, k) => { for (let x = s; x <= LEFT + 8; x++) (x < s + THICK ? plug : way).push(at(x, c + k - 3)); });
    if (lair) {
      for (let x = 166; x <= LEFT + 7; x++) { const h = Math.min(8, 4 + (x - 166)); for (let y = c - h; y < c + h; y++) if (!plug.includes(at(x, y))) way.push(at(x, y)); }
      const gate = []; for (let x = LEFT; x < LEFT + 2; x++) for (let y = c - 8; y < c + 8; y++) gate.push(at(x, y)); const q = room((LEFT + 3 + RIGHT) / 2, (top + low) / 2, RIGHT - LEFT - 2, low - top + 1, plug, way, 7); for (const i of [...q.tiles]) { const x = i % MAP_W - X0; if (x < LEFT + 3 && !way.includes(i)) q.tiles.delete(i); }
      w.secrets.push({ region, side, holds, rooms, gate: { id: `lair${region}${side}`, kind: 'lair', cell: -1, region, lair: region + (side < 0 ? .25 : .75), x: (X0 + LEFT + 1) * TILE, y: c * TILE, long: 16 * TILE, flat: true, way: [1, 0], tiles: gate, open: true, u: 1 } }); }
    else {
      const a = room(LEFT + 12 + r() * 2, c, 23 + r() * 3, 16 + r() * 2, plug, way);
      if (r() < SECRET.rooms[0]) {
        // To the side, and from there over or under the first one. The first tiles of the way out of a room are the wall that breaks.
        const past = (q, list) => { const a = [], b = []; for (const line of list) { let n = 0; for (const i of line) if (!q.tiles.has(i)) (n++ < 2 ? a : b).push(i); } return [a, b]; }, line = (n, f) => Array.from({ length: n }, (_, i) => f(i));
        const by = clamp(Math.round(c + (r() - .5) * 8), top + 9, low - 9), bx = 218, y = Math.round((c + by) / 2), b = room(bx, by, 24, 16 + r() * 2, ...past(a, line(6, k => line(bx - Math.round(a.x), i => at(Math.round(a.x) + i, y + k - 3)))));
        const cy = by - top > low - by ? by - 24 : by + 24; if (r() < SECRET.rooms[1] && cy >= top + 8 && cy <= low - 8) { const cx = 208, x = 213, d = Math.sign(cy - by); room(cx, cy, 30, 15, ...past(b, line(6, k => line(24, i => at(x + k - 3, by + i * d))))); }
      }
      w.secrets.push({ region, side, holds, rooms });
    }
    for (const i of rooms[0].plug) { w.tiles[i] = CRACKED; w.back[i] = 1; w.hp.set(i, 45); }
  });
}

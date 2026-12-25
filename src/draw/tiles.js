// Paints pieces of the map pixel by pixel, in world coordinates, so rock, metal and crystal run on from tile
// to tile without repeating. Gives colour, surface direction and glow, like the sprites.
import { Z, sheet, drawn } from './pixel.js';
import { at, soft, rough } from './noise.js';
import { tune } from './dye.js';
import { drift, ornaments, SURFACES } from './walls.js';
import { TILE, SOLID, CRACKED, PANEL } from '../rules/world.js';
const T = TILE * Z, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), ramp = list => { const c = list.map(hex); return Array.from({ length: 12 }, (_, i) => { const u = i / 11 * (c.length - 1), k = Math.min(c.length - 2, Math.floor(u)); return mix(c[k], c[k + 1], u - k); }); };
// Materials, by number. `art`: its set of drawings in art/entornos. `back`: colours of the walls behind. `light`: its windows. `map`: on the map.
// `made`: it was built, so the walls behind have ribs and windows. In the rest they are the same ground in the shade.
export const MATERIALS = [
  { art: '01', made: true, back: ramp(['#0b1020', '#141d35', '#1f2c4a', '#31456a']), light: hex('#ffd27a'), map: '#7f8ea6' }, // steel
  { art: '02', light: hex('#ffb35a'), map: '#8a6248' }, // rock
  { art: '12', made: true, back: ramp(['#120c12', '#22161a', '#352021', '#4e302a']), light: hex('#ff8a3c'), map: '#a83640' }, // wreck
  { art: '04', light: hex('#62f5dd'), map: '#8658cf' }, // Veil crystal
  { art: '03', light: hex('#ff8a6a'), map: '#b04a55' }, // living flesh
  { art: '05', light: hex('#9feaff'), map: '#3f9ad0' }, // ice
  { art: '06', made: true, back: ramp(['#0d0a0c', '#1c1414', '#33201a', '#523020']), light: hex('#ff9a3c'), map: '#6a5a58' }, // lava rock
  { art: '07', light: hex('#8dffb0'), map: '#5f8a2c' }, // moss
  { art: '08', light: hex('#ffe17c'), map: '#cfc4ae' }, // marble
  { art: '09', light: hex('#ffb347'), map: '#b8691f' }, // hive
  { art: '10', made: true, back: ramp(['#0a0a18', '#15142a', '#221e40', '#38306a']), light: hex('#ff5ad8'), map: '#3a4f9a' }, // data
  { art: '11', light: hex('#7dffe8'), map: '#2f9488' }, // reef
];
// The ground is painted in blocks: the sum of the neighbours that are solid (up 1, right 2, down 4, left 8, and the corners
// between them 16, 32, 64, 128) says which of the 64 blocks fits. Some have more than one.
const BLOCKS = [0, 1, 2, 3, 19, 4, 5, 6, 38, 7, 23, 39, 55, 8, 9, 137, 10, 11, 27, 139, 155, 12, 76, 13, 77, 141, 205, 14, 46, 78, 110, 15, 31, 47, 63, 79, 95, 111, 127, 143, 159, 175, 191, 207, 223, 239, 255, 110, 110, 110, 110, 155, 155, 155, 155, 255, 255, 255, 255, 255, 255, 10, 10, 0], FITS = new Map();
BLOCKS.forEach((v, i) => FITS.set(v, [...(FITS.get(v) || []), i]));
const AROUND = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0], [1, -1, 3], [1, 1, 6], [-1, 1, 12], [-1, -1, 9]];
const blockOf = (n, seed) => { let bits = 0; AROUND.forEach(([x, y, need], i) => { if ((bits & need) === need && n(x, y) > 0) bits |= 1 << i; }); const list = FITS.get(bits); return list[seed % list.length]; };
const TEX = {}, STEEL = ramp(['#0f1521', '#273241', '#4a5a69', '#7d8f9b', '#cfdde0']);
export function setTextures(raw) { for (const [id, r] of Object.entries(raw)) if (id.startsWith('t_')) { const read = c => c.getContext('2d').getImageData(0, 0, c.width, c.height).data; TEX[id.slice(2)] = { a: read(r.a), e: read(r.e), w: r.a.width, h: r.a.height }; } }
const hash = (x, y) => { let n = x * 374761393 + y * 668265263; n = (n ^ n >>> 13) * 1274126177; return (n ^ n >>> 16) >>> 0; };
const CRACK = [[8, 0, 7, 4], [7, 4, 9, 7], [9, 7, 6, 11], [6, 11, 7, 16], [9, 7, 13, 5], [13, 5, 16, 6], [6, 11, 2, 9], [2, 9, 0, 10], [9, 7, 12, 12], [12, 12, 11, 16]];
const toLine = (x, y, [ax, ay, bx, by]) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - ax - dx * t, y - ay - dy * t); };

// `w` answers code(x,y), back(x,y), mat(x,y), worn(x,y) for tiles. Paints `cols` × `rows` tiles from (tx0, ty0).
// `tone`: { c: colour, k: how much of it }, to paint a material in another colour.
export function paint(w, tx0, ty0, cols, rows, tone, light = 1, colour = 1) {
  const W = cols * T, H = rows * T, out = sheet(W, H), height = new Float32Array(W * H), metal = new Uint8Array(W * H);
  for (let ty = 0; ty < rows; ty++) for (let tx = 0; tx < cols; tx++) {
    const gx = tx0 + tx, gy = ty0 + ty, code = w.code(gx, gy), back = w.back(gx, gy); if (!code && !back) continue; const m = w.mat(gx, gy), M = MATERIALS[m], hard = M.made, ground = TEX['g' + M.art], surface = code === SOLID && SURFACES[M.art], stone = surface || TEX['m' + M.art], moved = code === SOLID && drift(gx, gy, T, hard || M.art === '08'), [ox, oy] = surface ? surface.shift : [0, 0], seed = hash(gx, gy), n = (x, y) => w.code(gx + x, gy + y), solid = code > 0, open = (x, y) => solid ? !n(x, y) : n(x, y) > 0;
    const u = open(0, -1), d = open(0, 1), l = open(-1, 0), r = open(1, 0), ul = open(-1, -1), ur = open(1, -1), dl = open(-1, 1), dr = open(1, 1), plate = hash(gx >> 1, gy) % 5, worn = solid && w.worn?.(gx, gy), block = solid && code !== PANEL ? blockOf(n, seed) : 0;
    for (let fy = 0; fy < T; fy++) for (let fx = 0; fx < T; fx++) {
      const px = tx * T + fx, py = ty * T + fy, wx = gx * T + fx, wy = gy * T + fy, i = py * W + px, p = i * 4, ax = l ? fx + .5 : r ? T - fx - .5 : 99, bx = r && l ? Math.min(fx + .5, T - fx - .5) : ax, ay = u ? fy + .5 : d ? T - fy - .5 : 99, by = u && d ? Math.min(fy + .5, T - fy - .5) : ay; let e = Math.min(bx, by); // distance to the open side
      if (ul) e = Math.min(e, Math.hypot(fx, fy)); if (ur) e = Math.min(e, Math.hypot(T - fx, fy)); if (dl) e = Math.min(e, Math.hypot(fx, T - fy)); if (dr) e = Math.min(e, Math.hypot(T - fx, T - fy));
      let v = 5, h = 0, glow = null, col = null, shiny = 0; const s = at(soft, wx, wy), g = at(rough, wx, wy);
      if (solid && code !== PANEL) {
        // The rim of the ground comes from its block, and the inside from the material, which runs on without repeating so often.
        const k = (((block >> 3) * T + fy) * ground.w + (block & 7) * T + fx) * 4; if (ground.a[k + 3] < 120) { if (back || code === CRACKED) backdrop(); continue; }
        let mx = wx + ox, my = wy + oy, tint = 1; if (moved) { const [dx, dy, dt] = moved, xy = fx * fy; mx += Math.round(dx[0] + dx[1] * fx + dx[2] * fy + dx[3] * xy); my += Math.round(dy[0] + dy[1] * fx + dy[2] * fy + dy[3] * xy); tint += dt[0] + dt[1] * fx + dt[2] * fy + dt[3] * xy; }
        const q = ((my + stone.h) % stone.h * stone.w + (mx + stone.w) % stone.w) * 4, z = surface ? Math.max(0, Math.min(1, (e - 4) / 8)) : Math.max(0, Math.min(1, (e - 7) / 6)), deep = 1.3 - .42 * Math.min(1, e / 40), pick = c => mix([ground[c][k], ground[c][k + 1], ground[c][k + 2]], [stone[c][q], stone[c][q + 1], stone[c][q + 2]], z); col = pick('a').map(c => c * deep * (1 + z * (tint - 1))); const lit = pick('e'); if (lit[0] + lit[1] + lit[2] > 40) glow = lit.map(c => c * .8);
        h = Math.min(e, 10) * .8 + (col[0] + col[1] + col[2]) / 70; shiny = hard || m === 3 || m === 5 ? 1 : 0;
        if (code === CRACKED) { let c = 9; for (const line of CRACK) c = Math.min(c, toLine(fx / Z, fy / Z, line)); c += (g - .5) * .5; col = col.map(q => q * 1.25 + 10); if (c < .6) { col = [14, 8, 12]; h -= 6; glow = worn ? [255, 140, 60] : [150, 78, 30]; } else if (c < 1.2) col = col.map(q => Math.min(255, q * 1.5 + 30)); if (worn && s > .52) col = col.map(q => q * .6); }
      } else if (code === PANEL) {
        shiny = 1; const c = fx % 11, y = fy % 11; h = 4; const sheen = ((wx + wy * .6) % 90) / 90; col = mix([22, 34, 96], [70, 128, 236], sheen * sheen * .9 + (fy < 4 ? .2 : 0)); if (c === 0 || y === 0) { col = [12, 16, 44]; h = 2; } else if (c === 1 || y === 1) col = mix(col, [150, 200, 255], .4); if (e < 4) { col = null; v = e < 1.2 ? 0 : fy < 4 && u ? 10 : 6; h = 7; } if (worn) { const q = toLine(fx / Z, fy / Z, CRACK[(seed % 5) * 2]); if (q < .8) { col = [8, 8, 18]; h = 0; } if (s > .57) glow = [255, 150, 60]; }
      } else { backdrop(); continue; }
      put(col || STEEL[Math.max(0, Math.min(11, Math.round(v)))]);
      function put(c, dark = 1) { out.a[p] = c[0] * dark; out.a[p + 1] = c[1] * dark; out.a[p + 2] = c[2] * dark; out.a[p + 3] = 255; height[i] = h; metal[i] = shiny ? 255 : 90; if (glow) { out.e[p] = glow[0]; out.e[p + 1] = glow[1]; out.e[p + 2] = glow[2]; } out.e[p + 3] = 255; }
      // The wall behind: recessed, darker, with windows, and in the shade of the walls around it.
      function backdrop() {
        h = -14; v = 5 + (g - .5) * 1.6; glow = null; let shade = 1; if (!solid) { const near = (a, b) => n(a, b) > 0; if (near(0, -1)) shade = Math.min(shade, .32 + fy / 34); if (near(-1, 0)) shade = Math.min(shade, .5 + fx / 34); if (near(1, 0)) shade = Math.min(shade, .5 + (T - fx) / 34); if (near(0, 1)) shade = Math.min(shade, .6 + (T - fy) / 40); if (near(-1, -1)) shade = Math.min(shade, .34 + Math.hypot(fx, fy) / 34); if (near(1, -1)) shade = Math.min(shade, .34 + Math.hypot(T - fx, fy) / 34); shade = Math.min(1, shade); } else shade = .4;
        if (!hard) {
          // Ground in the shade, with a broken edge where it ends in the open.
          if (!solid) { const bare = (a, b) => !n(a, b) && !w.back(gx + a, gy + b), k = Math.min(bare(-1, 0) ? fx : 99, bare(1, 0) ? T - 1 - fx : 99, bare(0, -1) ? fy : 99, bare(0, 1) ? T - 1 - fy : 99); if (k < 99 && k < 3 + at(rough, wx, wy) * 22 - 4) return; }
          const p = (((wy + 77) % stone.h) * stone.w + (wx + 45) % stone.w) * 4; h += (stone.a[p] + stone.a[p + 1] + stone.a[p + 2]) / 60; put([stone.a[p] * .4 + 6, stone.a[p + 1] * .4 + 6, stone.a[p + 2] * .42 + 10], shade); return;
        }
        const rib = wx % 96; if (rib < 10) { v = rib < 2 ? 9.5 : rib > 7 ? 2 : 6.5; h += 6; } else if (fy < 2) { v = 2; h -= 2; } else if (fy < 3) v = 8; if ((fy === 20 || fy === 25) && rib >= 10) { v = 8; h += 2; } if (fy === 22 || fy === 27) v = 2; if (plate === 3 && fx > 8 && fx < 24 && fy > 6 && fy < 17) v = fy % 4 < 2 ? 1 : 7; if (back === 2 && fy > 6 && fy < 25 && fx > 3 && fx < 29) { v = 1; h -= 3; if (fy > 8 && fy < 23 && fx > 5 && fx < 27) { const on = hash(gx, gy * 3) % 3 !== 0; const c = on ? mix(M.light, [255, 244, 214], fy < 13 ? .5 : 0) : [26, 42, 80]; col = c; if (Math.abs(fx - 16) < 1.5) col = [10, 10, 20]; else if (on) glow = c.map(q => q * .62); else if (fx - fy < 3 && fx - fy > -2) col = [60, 92, 150]; put(col, 1); return; } }
        put(M.back[Math.max(0, Math.min(11, Math.round(v)))], shade);
      }
    }
  }
  ornaments(w, tx0, ty0, out, height, MATERIALS, T, SOLID);
  if (tone) for (const map of [out.a, out.e]) for (let p = 0; p < map.length; p += 4) { if (!map[p + 3]) continue; const l = (map[p] * .34 + map[p + 1] * .42 + map[p + 2] * .24) * 1.34; for (let q = 0; q < 3; q++) map[p + q] = Math.min(255, map[p + q] * (1 - tone.k) + l * tone.c[q] * tone.k); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, p = i * 4; if (!out.a[p + 3]) continue; const c = height[i], f = (a, b) => a >= 0 && b >= 0 && a < W && b < H && out.a[(b * W + a) * 4 + 3] ? height[b * W + a] : c, nx = x === 0 ? 2 * (c - f(1, y)) : x === W - 1 ? 2 * (f(x - 1, y) - c) : f(x - 1, y) - f(x + 1, y), ny = y === 0 ? 2 * (c - f(x, 1)) : y === H - 1 ? 2 * (f(x, y - 1) - c) : f(x, y - 1) - f(x, y + 1), // at the border of the piece, twice one side: no seam
    l = Math.hypot(nx, ny, 3.2); out.n[p] = 128 - nx / l * 127; out.n[p + 1] = 128 - ny / l * 127; out.n[p + 2] = metal[i]; out.n[p + 3] = 255; }
  tune(out.a, light, colour); tune(out.e, light, colour); return drawn(out);
}
export { SOLID };

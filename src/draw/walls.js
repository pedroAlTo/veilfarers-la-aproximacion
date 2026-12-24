// What breaks the monotony of the big masses of ground: ornaments set into the wall (roots, fossils, pipes, geodes) and,
// in three places, a whole surface instead of a small tile. By the author of the game (art/terreno, packed by
// scripts/walls.py). They are part of the picture of the ground: they never collide, and all is chosen by world position.
const CELL = 160, ACROSS = 8, SHEET = CELL * ACROSS;
// Which ornaments go with each material (by its `art`), and which of them give off light.
export const MOTIFS = { '02': [4, 5, 30], '03': [8, 9], '04': [6, 7], '06': [20, 21], '07': [0, 1, 2, 3, 31], '09': [12, 13], '10': [24, 25, 26], '11': [14, 15], '12': [27, 28, 29] };
const LIT = new Set([4, 6, 7, 20, 21, 24, 25, 26]), SKULL = 31, SHIFT = { '01': [300, 446], '05': [307, 616], '08': [276, 382] };
let pixels = null; export const SURFACES = {};

const read = i => { const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; const k = c.getContext('2d'); k.drawImage(i, 0, 0); return { a: k.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height }; };
export async function loadWalls(load) {
  const [sheet, ...whole] = await Promise.all(['walls', ...Object.keys(SHIFT).map(id => 'wall-' + id)].map(n => load('sheets/' + n)));
  setWalls(read(sheet).a, Object.fromEntries(Object.keys(SHIFT).map((id, i) => [id, read(whole[i])])));
}
export function setWalls(a, whole) { pixels = a; for (const [id, t] of Object.entries(whole)) SURFACES[id] = { ...t, e: cyan(id, t.a), shift: SHIFT[id] }; }
// The light of the conduits and of the ice comes from their cyan pixels. Marble has none.
function cyan(id, a) {
  const e = new Uint8ClampedArray(a.length); if (id !== '08') for (let i = 0; i < a.length; i += 4) { const r = a[i], g = a[i + 1], b = a[i + 2]; if (g < 153 || b < 170 || g - r < 78 || b - g > 45) continue; const k = Math.min(1, (g - 153) / 70, (g - r - 78) / 90) * (id === '01' ? .72 : .46); e[i] = r * k; e[i + 1] = g * k; e[i + 2] = b * k; e[i + 3] = 255; }
  return e;
}
const key = (x, y, seed) => { let n = Math.imul(x, 0x9e3779b1) ^ Math.imul(y, 0x85ebca77) ^ seed; n = Math.imul(n ^ n >>> 16, 0x7feb352d); n = Math.imul(n ^ n >>> 15, 0x846ca68b); return (n ^ n >>> 16) >>> 0; };
// A slow drift over the world: moves where the material is read and changes its tone, so its repetition does not show.
// Four numbers per tile (start, slope across, slope down, twist), continuous from one tile to the next.
function slow(x, y, seed) { const i = x >> 2, j = y >> 2, u = (x & 3) / 4, v = (y & 3) / 4, n = (a, b) => (key(a, b, seed) & 65535) / 32768 - 1; return ((1 - u) * n(i, j) + u * n(i + 1, j)) * (1 - v) + ((1 - u) * n(i, j + 1) + u * n(i + 1, j + 1)) * v; }
export function drift(x, y, T, straight) {
  const field = (seed, k) => { const a = slow(x, y, seed) * k, b = slow(x + 1, y, seed) * k, c = slow(x, y + 1, seed) * k, d = slow(x + 1, y + 1, seed) * k; return [a, (b - a) / T, (c - a) / T, (d - c - b + a) / (T * T)]; };
  return [field(493, straight ? 0 : 34), field(555, straight ? 0 : 26), field(701, straight ? .14 : .29)];
}
// Sets the ornaments into a painted piece of map. One place every six tiles, moved a little; only where all it touches,
// and a margin around, is whole ground of one material. `out`: { W, H, a, e }, `height`: the relief for the lights.
export function ornaments(w, tx, ty, out, height, materials, T, solid) {
  if (!pixels) return; const { W, H, a, e } = out, left = tx * T, top = ty * T, step = T * 6, pad = T * .41, cell = u => Math.floor(u / T);
  for (let row = Math.floor(top / step) - 1; row <= Math.floor((top + H) / step) + 1; row++) for (let col = Math.floor(left / step) - 2; col <= Math.floor((left + W) / step) + 1; col++) {
    const n = key(col, row, 3173); if (n % 11 === 0) continue; const x = Math.round((col + .5 + (row & 1) * .5) * step + ((n & 255) / 255 - .5) * 2.4 * T), y = Math.round((row + .5) * step + ((n >>> 8 & 255) / 255 - .5) * 2.4 * T);
    if (x + 3 * T <= left || y + 3 * T <= top || x - 3 * T >= left + W || y - 3 * T >= top + H || x < 0 || y < 0 || w.code(cell(x), cell(y)) !== solid) continue;
    const m = w.mat(cell(x), cell(y)), bank = MOTIFS[materials[m]?.art]; if (!bank) continue; const s = key(col, row, 791 + m);
    let id = bank[(col + row * (bank.length > 2 ? 2 : 1) + 65520) % bank.length]; if (id === SKULL && n % 3) id = 1;
    const fits = size => { for (let j = cell(y - size / 2 - pad); j <= cell(y + size / 2 + pad); j++) for (let i = cell(x - size / 2 - pad); i <= cell(x + size / 2 + pad); i++) if (i < 0 || j < 0 || w.code(i, j) !== solid || w.mat(i, j) !== m) return false; return true; };
    // Never larger than its drawing.
    const size = [3.15 + (s >>> 8 & 255) / 255 * 1.85, 2.35].map(k => Math.min(CELL, Math.round(T * k))).find(fits); if (!size) continue;
    const flip = !!(n & 65536), u0 = id % ACROSS * CELL, v0 = Math.floor(id / ACROSS) * CELL, x0 = x - (size >> 1) - left, y0 = y - (size >> 1) - top, strength = (.9 + (s >>> 16 & 255) * .00038) * (size < T * 3 ? .85 : 1), scale = (CELL - 1) / size, lit = LIT.has(id);
    // Written long on purpose: it runs for every pixel while the ship flies, so it makes no functions nor lists.
    const under = SHEET * 4, end = Math.min(size, W - x0), low = Math.min(size, H - y0);
    for (let j = Math.max(0, -y0); j < low; j++) {
      const v = (j + .5) * scale, vy = v | 0, fy = v - vy, line = (v0 + vy) * SHEET + u0, border = Math.min(vy, CELL - 1 - vy);
      for (let i = Math.max(0, -x0); i < end; i++) {
        const u = ((flip ? size - 1 - i : i) + .5) * scale, ux = u | 0, o = (line + ux) * 4, o2 = o + under; if (pixels[o + 3] + pixels[o + 7] + pixels[o2 + 3] + pixels[o2 + 7] < 10) continue;
        const p = (y0 + j) * W + x0 + i, q = p * 4; if (!a[q + 3]) continue; const fx = u - ux, A = (1 - fx) * (1 - fy), B = fx * (1 - fy), C = (1 - fx) * fy, D = fx * fy, alpha = (pixels[o + 3] * A + pixels[o + 7] * B + pixels[o2 + 3] * C + pixels[o2 + 7] * D) / 255; if (alpha < .04) continue;
        const r = pixels[o] * A + pixels[o + 4] * B + pixels[o2] * C + pixels[o2 + 4] * D, g = pixels[o + 1] * A + pixels[o + 5] * B + pixels[o2 + 1] * C + pixels[o2 + 5] * D, b = pixels[o + 2] * A + pixels[o + 6] * B + pixels[o2 + 2] * C + pixels[o2 + 6] * D, k = strength * alpha * Math.min(1, border / 26, ux / 26, (CELL - 1 - ux) / 26);
        let glow = 0; if (lit) { const most = Math.max(r, g, b); glow = Math.max(0, Math.min(1, (most - 150) / 80, (most - Math.min(r, g, b) - 90) / 90)) * .6; }
        a[q] += (r * .91 - a[q]) * k; a[q + 1] += (g * .91 - a[q + 1]) * k; a[q + 2] += (b * .91 - a[q + 2]) * k; e[q] += (r * glow - e[q]) * k; e[q + 1] += (g * glow - e[q + 1]) * k; e[q + 2] += (b * glow - e[q + 2]) * k; height[p] += k * ((r + g + b) / 235 - .85);
      }
    }
  }
}

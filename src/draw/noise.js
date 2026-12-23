// Tileable noise, computed once: smooth clouds, and cells (nearest and second nearest point) for rock and crystal.
export const N = 256;
const rnd = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export function clouds(size, seed, first = 4, octaves = 5) {
  const out = new Float32Array(size * size); let amp = 1, sum = 0;
  for (let o = 0, cells = first; o < octaves; o++, cells *= 2, amp *= .5) { const r = rnd(seed + o * 101), g = Float32Array.from({ length: cells * cells }, r), s = cells / size; sum += amp; for (let y = 0; y < size; y++) { const v = y * s, j = Math.floor(v), fy = v - j, wy = fy * fy * (3 - 2 * fy), a = j % cells * cells, b = (j + 1) % cells * cells; for (let x = 0; x < size; x++) { const u = x * s, i = Math.floor(u), fx = u - i, wx = fx * fx * (3 - 2 * fx), i1 = (i + 1) % cells, i0 = i % cells; out[y * size + x] += amp * ((g[a + i0] * (1 - wx) + g[a + i1] * wx) * (1 - wy) + (g[b + i0] * (1 - wx) + g[b + i1] * wx) * wy); } } }
  for (let i = 0; i < out.length; i++) out[i] /= sum; return out;
}
export function cells(size, seed, n) {
  const r = rnd(seed), px = [], py = [], tone = [], edge = new Float32Array(size * size), id = new Float32Array(size * size), slope = new Float32Array(size * size), s = size / n; for (let i = 0; i < n * n; i++) { px.push((i % n + r()) * s); py.push((Math.floor(i / n) + r()) * s); tone.push(r()); }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { let d1 = 1e9, d2 = 1e9, best = 0, bx = 0, by = 0; const cx = Math.floor(x / s), cy = Math.floor(y / s); for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const k = (cy + b + n) % n * n + (cx + a + n) % n; let dx = px[k] - x, dy = py[k] - y; if (dx > size / 2) dx -= size; if (dx < -size / 2) dx += size; if (dy > size / 2) dy -= size; if (dy < -size / 2) dy += size; const d = dx * dx + dy * dy; if (d < d1) { d2 = d1; d1 = d; best = k; bx = dx; by = dy; } else if (d < d2) d2 = d; } const i = y * size + x; edge[i] = Math.sqrt(d2) - Math.sqrt(d1); id[i] = tone[best]; slope[i] = (Math.cos(tone[best] * 40) * bx + Math.sin(tone[best] * 40) * by) / s; }
  return { edge, id, slope };
}
export const soft = clouds(N, 11, 4, 5), rough = clouds(N, 29, 16, 3), rock = cells(N, 5, 9), shard = cells(N, 8, 6);
export const at = (field, x, y) => field[(y & N - 1) * N + (x & N - 1)];

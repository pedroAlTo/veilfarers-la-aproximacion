// Tileable noise, computed once: smooth clouds.
export const N = 256;
const rnd = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export function clouds(size, seed, first = 4, octaves = 5) {
  const out = new Float32Array(size * size); let amp = 1, sum = 0;
  for (let o = 0, cells = first; o < octaves; o++, cells *= 2, amp *= .5) { const r = rnd(seed + o * 101), g = Float32Array.from({ length: cells * cells }, r), s = cells / size; sum += amp; for (let y = 0; y < size; y++) { const v = y * s, j = Math.floor(v), fy = v - j, wy = fy * fy * (3 - 2 * fy), a = j % cells * cells, b = (j + 1) % cells * cells; for (let x = 0; x < size; x++) { const u = x * s, i = Math.floor(u), fx = u - i, wx = fx * fx * (3 - 2 * fx), i1 = (i + 1) % cells, i0 = i % cells; out[y * size + x] += amp * ((g[a + i0] * (1 - wx) + g[a + i1] * wx) * (1 - wy) + (g[b + i0] * (1 - wx) + g[b + i1] * wx) * wy); } } }
  for (let i = 0; i < out.length; i++) out[i] /= sum; return out;
}
export const soft = clouds(N, 11, 4, 5), rough = clouds(N, 29, 16, 3);
export const at = (field, x, y) => field[(y & N - 1) * N + (x & N - 1)];

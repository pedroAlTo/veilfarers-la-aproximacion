// The ornaments of the walls (draw/walls.js): they never leave the solid ground and match from one piece of map to the next.
import test from 'node:test'; import assert from 'node:assert/strict';
import { drift, MOTIFS, ornaments, setWalls, SURFACES } from '../src/draw/walls.js';

const T = 8, N = 48, materials = Object.keys(MOTIFS).map(art => ({ art }));
// Air at column 9, breakable ground at column 14, panels at row 18.
const world = m => ({ code: (x, y) => x === 9 ? 0 : x === 14 ? 2 : y === 18 ? 3 : 1, mat: () => m });
const draw = (m, x, y, n) => { const W = n * T, out = { W, H: W, a: new Uint8ClampedArray(W * W * 4).fill(17), e: new Uint8ClampedArray(W * W * 4) }; ornaments(world(m), x, y, out, new Float32Array(W * W), materials, T, 1); return out.a; };
setWalls(new Uint8ClampedArray(1280 * 640 * 4).fill(255), Object.fromEntries(['01', '05', '08'].map(id => [id, { a: new Uint8ClampedArray([10, 222, 238, 255, 190, 190, 190, 255]), w: 2, h: 1 }])));

test('los adornos solo entran en muro entero, nunca sobre aire, roca rompible ni paneles', () => {
  materials.forEach((M, m) => { const a = draw(m, 0, 0, N), W = N * T; let painted = 0; for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { if (a[(y * W + x) * 4] === 17) continue; painted++; assert.equal(world(m).code(Math.floor(x / T), Math.floor(y / T)), 1, `${M.art}: adorno en ${x},${y}`); } assert.ok(painted > 500, `${M.art} no lleva adornos`); });
});
test('un adorno partido entre dos trozos de mapa coincide', () => {
  materials.forEach((M, m) => { const all = draw(m, 0, 0, N), W = N * T; for (let cy = 0; cy < N; cy += 16) for (let cx = 0; cx < N; cx += 16) { const part = draw(m, cx, cy, 16), w = 16 * T; for (let y = 0; y < w; y++) { const from = ((cy * T + y) * W + cx * T) * 4; assert.deepEqual(part.subarray(y * w * 4, (y + 1) * w * 4), all.subarray(from, from + w * 4), M.art); } } });
});
test('la deriva de la textura es continua, y solo el hielo y la estación dan luz', () => {
  for (let x = 0; x < 12; x++) for (let y = 0; y < 12; y++) { const a = drift(x, y, 32, false), b = drift(x + 1, y, 32, false), c = drift(x, y + 1, 32, false); for (let j = 0; j < 3; j++) { assert.ok(Math.abs(a[j][0] + 32 * a[j][1] - b[j][0]) < 1e-8); assert.ok(Math.abs(a[j][0] + 32 * a[j][2] - c[j][0]) < 1e-8); } }
  for (const id of ['01', '05', '08']) { assert.equal(SURFACES[id].e[1] > 0, id !== '08'); assert.equal(SURFACES[id].e[5], 0); }
});

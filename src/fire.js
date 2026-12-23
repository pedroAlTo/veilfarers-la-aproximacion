// Fire and smoke, computed as noise that eats a ball from the inside out. Each frame has the three pictures.
import { sheet, toCanvases } from './pixel.js';
import { at, soft, rough } from './noise.js';
const HOT = { fire: [[255, 252, 224], [255, 226, 122], [255, 150, 46], [214, 66, 30], [120, 34, 40]], veil: [[255, 240, 255], [255, 160, 226], [198, 84, 226], [112, 48, 184], [58, 28, 110]] }, SMOKE = { fire: [92, 84, 100], veil: [80, 56, 128] };
export const FRAMES = 12;
export function createFire() {
  const out = {};
  for (const look of ['fire', 'veil']) out[look] = [12, 22, 40].map((R, big) => [0, 1].map(v => Array.from({ length: FRAMES }, (_, f) => {
    const u = f / (FRAMES - 1), S = R * 2 + 4, s = sheet(S, S), grow = .5 + .5 * Math.sqrt(u); const heat = (x, y) => { const d = Math.hypot(x - S / 2, y - S / 2) / (R * grow), k = 96 / R; const n = at(soft, x * k * .5 + v * 90, y * k * .5 + v * 50 - f * 3) * .75 + at(rough, x * k * .4 + v * 31, y * k * .4 - f * 2) * .35; return 1.25 - d * .85 + (n - .55) * 1.7 - u * .75; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const h = heat(x, y), p = (y * S + x) * 4; if (h < .28 || Math.hypot(x - S / 2, y - S / 2) > R) continue; const temp = h * 1.25 - u * 1.15, i = temp > .92 ? 0 : temp > .7 ? 1 : temp > .47 ? 2 : temp > .3 ? 3 : temp > .2 ? 4 : -1, nx = heat(x - 2, y) - heat(x + 2, y), ny = heat(x, y - 2) - heat(x, y + 2), l = Math.hypot(nx, ny, .35), q = SMOKE[look], g = .55 + h * .5 * (1 - u * .4); for (let k = 0; k < 3; k++) { s.a[p + k] = i < 0 ? q[k] * g : HOT[look][i][k] * .5; if (i >= 0) s.e[p + k] = HOT[look][i][k]; } s.a[p + 3] = s.e[p + 3] = s.n[p + 3] = 255; s.n[p] = 128 + nx / l * -127; s.n[p + 1] = 128 + ny / l * -127; }
    return toCanvases(s);
  }))); return out;
}

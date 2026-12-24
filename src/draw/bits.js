// Drawings of the icon sheet used as pieces of the game: a mine, a drone, a torpedo. Each one is made the first time it is asked for.
import { canvas } from './pictures.js';
const SIDE = 256, ROW = 10, DENSE = 2.6; // pixels for each unit of the world
export function createBits(sheet) {
  const made = {}; return (n, w) => made[n + ':' + w] ||= make(n - 1, w);
  function make(i, w) {
    const px = Math.min(SIDE, Math.round(w * DENSE)); let c = canvas(SIDE, SIDE), side = SIDE; c.getContext('2d').drawImage(sheet, i % ROW * SIDE, Math.floor(i / ROW) * SIDE, SIDE, SIDE, 0, 0, SIDE, SIDE);
    while (side !== px) { const to = side / 2 >= px ? side / 2 : px, q = canvas(to, to), k = q.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(c, 0, 0, to, to); c = q; side = to; }
    // What shines is what is bright and has colour. The glow is opaque under the drawing, so it hides the light behind it.
    const e = canvas(px, px), k = e.getContext('2d'), d = c.getContext('2d').getImageData(0, 0, px, px), o = d.data; for (let p = 0; p < o.length; p += 4) { const top = Math.max(o[p], o[p + 1], o[p + 2]), low = Math.min(o[p], o[p + 1], o[p + 2]), z = Math.min(1, Math.max(0, (top - 130) / 90)) * Math.min(1, Math.max(0, (top - low - 50) / 60)) * .8; o[p] *= z; o[p + 1] *= z; o[p + 2] *= z; } k.putImageData(d, 0, 0);
    const n = canvas(px, px), m = n.getContext('2d'); m.drawImage(c, 0, 0); m.globalCompositeOperation = 'source-in'; m.fillStyle = '#8080ff'; m.fillRect(0, 0, px, px); return { w, a: c, n, e };
  }
}

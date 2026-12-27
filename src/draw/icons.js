// The icons of the equipment, 256 × 256, all in one sheet, ten in a row. art/icons.json says which one each piece of the game has, from 1.
import where from '../art/icons.json';
import { canvas } from './pictures.js';
const SIDE = 256, ROW = 10;
// Each icon is drawn at the exact size of its place on the screen: one that the browser shrinks by itself comes out blurred.
export function equipment(sheet) {
  const made = {}, names = Object.keys(where), at = new Map(names.map(id => [id, where[id] - 1]));
  // Half and half again, so that no line is lost on the way, and then the edges a little firmer.
  function draw(id, px) {
    const i = at.get(id); let c = canvas(SIDE, SIDE), side = SIDE; c.getContext('2d').drawImage(sheet, i % ROW * SIDE, Math.floor(i / ROW) * SIDE, SIDE, SIDE, 0, 0, SIDE, SIDE); if (px >= SIDE) return c;
    while (side !== px) { const to = side / 2 >= px ? side / 2 : px, n = canvas(to, to), k = n.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(c, 0, 0, to, to); c = n; side = to; }
    const k = c.getContext('2d'), p = k.getImageData(0, 0, px, px), d = p.data, s = d.slice(), w = px * 4, much = .22; for (let y = 1; y < px - 1; y++) for (let x = 1; x < px - 1; x++) { const o = y * w + x * 4; if (s[o + 3] < 200 || s[o - 1] < 200 || s[o + 7] < 200 || s[o - w + 3] < 200 || s[o + w + 3] < 200) continue; for (let q = o; q < o + 3; q++) d[q] = s[q] + (s[q] * 4 - s[q - 4] - s[q + 4] - s[q - w] - s[q + w]) * much; } k.putImageData(p, 0, 0); return c;
  }
  return { names, canvas: (id, px) => made['#' + id + px] ||= draw(id, px), name: (id, set = '') => (id = id.replace('evo_', 'evo-').replace(/^rise_/, set = id.startsWith('rise_') ? '' : set), at.has(set + id)) ? set + id : at.has(id) ? id : id.replace('evo-', ''), picture(id, px) { px = Math.max(16, Math.min(SIDE, Math.round(px))); return made[id + px] ||= draw(id, px).toDataURL(); } };
}

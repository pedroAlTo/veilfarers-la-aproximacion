// The badges of what is picked up in the Slipstream: blue for guns, red for missiles, gold for what helps; the last three are of the Classic mode. The drawings are the author's (scripts/badges.py), 384 × 320, three in a row.
import { canvas } from './pictures.js';
const W = 384, H = 320, ORDER = ['laser', 'focus', 'spread', 'ground', 'homing', 'atomic', 'shield', 'life', 'speed', 'option', 'barrier', 'coil'], LIGHT = [[70, 170, 255], [255, 80, 60], [255, 205, 90], [255, 205, 90]];
export const SHAPE = H / W;
export function createBadges(sheet) {
  const made = {}, at = id => ORDER.indexOf(id);
  const draw = (id, px) => { const i = at(id); let c = canvas(W, H), w = W; c.getContext('2d').drawImage(sheet, i % 3 * W, Math.floor(i / 3) * H, W, H, 0, 0, W, H); while (w > px) { const to = Math.max(px, w / 2), n = canvas(to, to * SHAPE), k = n.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(c, 0, 0, n.width, n.height); c = n; w = to; } return c; };
  const still = (id, px) => made[id + px] ||= draw(id, Math.min(W, Math.round(px))), over = canvas(4, 4);
  return {
    canvas: still, tone: id => LIGHT[Math.floor(at(id) / 3)], picture: (id, px) => made['#' + id + Math.round(px)] ||= still(id, px).toDataURL(),
    // What shines on it, cut to its shape: a reflection that crosses the metal, and its display, that breathes. Good until the next call.
    shine(id, px, time) {
      const c = still(id, px), w = c.width, h = c.height; if (over.width !== w || over.height !== h) { over.width = w; over.height = h; } const k = over.getContext('2d'), [r, g, b] = LIGHT[Math.floor(at(id) / 3)]; k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, w, h);
      const glow = k.createRadialGradient(w / 2, h * .42, 0, w / 2, h * .42, w * .36), a = .2 + .14 * Math.sin(time * 4.2); glow.addColorStop(0, `rgba(${r},${g},${b},${a})`); glow.addColorStop(1, `rgba(${r},${g},${b},0)`); k.fillStyle = glow; k.fillRect(0, 0, w, h);
      const u = time * .62 % 1.5; if (u < 1) { const x = (u * 1.9 - .45) * w, band = k.createLinearGradient(x - w * .16, 0, x + w * .16, h * .16); for (const [q, v] of [[0, 0], [.32, .12], [.46, .85], [.52, .95], [.6, .3], [.72, .45], [.8, .08], [1, 0]]) band.addColorStop(q, `rgba(235,246,255,${v})`); k.globalCompositeOperation = 'lighter'; k.fillStyle = band; k.fillRect(0, 0, w, h); }
      k.globalCompositeOperation = 'destination-in'; k.drawImage(c, 0, 0); return over;
    },
  };
}

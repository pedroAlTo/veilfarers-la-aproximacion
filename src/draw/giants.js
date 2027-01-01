// The final bosses. Their pictures are large, so each one is brought when the ship reaches the region where it waits, and only the last three stay in memory (shelf.js).
// They are shown at the size of the author's sheets, never enlarged: `w` is their width in units, the same as in scripts/cut.py.
import { bring, canvas } from './pictures.js';
import { carve, perform } from './puppet.js';
import { free, rack } from './shelf.js';
import { GIANTS, LIMBS } from './limbs.js';
export function createGiants(raw) {
  const held = rack(3, s => free(s.doll));
  // Whole pieces of the author's over one another, each with its own movement: [piece, x, y, how it moves, how dark, upside down, mirrored], from the middle, in pixels.
  const join = (w, h, list) => ({ w, h, ids: new Map(), trunk: null, parts: list.map(([id, x, y, go, dark = 1, over = false, flip = false]) => { const pic = { w: raw[id].a.width, h: raw[id].a.height }; for (const q of ['a', 'n', 'e']) { const c = pic[q] = canvas(pic.w, pic.h), k = c.getContext('2d'); k.translate(pic.w / 2, pic.h / 2); k.scale(flip ? -1 : 1, over ? -1 : 1); if (dark < 1 && q !== 'n') k.filter = `brightness(${dark})`; k.drawImage(raw[id][q], -pic.w / 2, -pic.h / 2); } pic.x = Math.round(w / 2 + x - pic.w / 2); pic.y = Math.round(h / 2 + y - pic.h / 2); return { at: [w / 2 + x, h / 2 + y], go, pic }; }) });
  // Three hulls of the same fleet, moored side by side: the author's sheet has it 428 pixels long, and one alone would be small.
  const fleet = id => join(660, 330, [[id, 96, -82, ['float', 1.1, .02, 4.2], .52], [id, 96, 88, ['float', 1.1, .02, 3.7, .4], .52, true], [id, -108, 2, ['float', .5, .008, 5]]]);
  const MADE = { goliath: () => fleet('goliath'), goliath2: () => fleet('goliath2'), heart: () => join(594, 480, [['vessel', -205, 10, ['slide', 1.2, 0, 1.1], .8], ['vessel', 205, 10, ['slide', -1.2, 0, 1.1], .8, false, true], ['clutch', 0, 105, null, .8], ['ribheart', 0, 0, ['pulse', .07, 1.1]]]) };
  function get(kind) {
    const G = GIANTS[kind]; if (!G) return null; let s = held.get(kind);
    if (!s) { s = held.set(kind, { ...G, ready: false }); (G.made ? Promise.resolve(MADE[G.made]()) : bring('giants/' + G.art).then(r => { const doll = carve(r, LIMBS[G.art]); free(r, doll); return doll; })).then(p => { if (s.gone) { free(p); return; } s.doll = p; s.k = G.w / p.w; s.h = p.h * s.k; s.ready = true; }, e => { console.error(e); held.delete(kind); }); }
    return s.ready ? s : null;
  }
  return {
    get, has: kind => !!GIANTS[kind],
    // Brings it and cuts it beforehand, while the ship is still far.
    warm(kind) { get(kind); },
    // Draws it in the three pictures. `dir`: where it looks. `only`: a single layer. `z`: smaller than it is, never larger. `aim`: what its guns follow, from its middle. `pose`: how open it is. `turn`: how far it has turned round `pivot`.
    draw(ctx, kind, time, x, y, dir, { a = 0, z = 1, alpha = 1, only = null, glow = 1, over = false, aim = null, pose = 0, turn = 0, pivot = [0, 0] } = {}) {
      const s = get(kind); if (!s) return null; const k = s.k * z, back = (dir < 0) !== !!s.left, keys = ['a', 'n', 'e'].filter(q => !only || only.includes(q));
      for (const q of keys) { const c = ctx[q]; c.save(); c.globalAlpha = alpha * (q === 'e' ? glow : 1); c.translate(x, y); if (a) c.rotate(a); if (turn) { c.translate(...pivot); c.rotate(turn); c.translate(-pivot[0], -pivot[1]); } if (back) c.scale(-1, 1); if (over) c.scale(1, -1); c.imageSmoothingQuality = 'high'; }
      perform(ctx, s.doll, time, k, keys, aim && [aim[0] / k * (back ? -1 : 1), aim[1] / k], pose); for (const q of keys) ctx[q].restore(); return s;
    },
  };
}

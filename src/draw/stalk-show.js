// The connector of the honeycomb stage (and, in other colours, of the flesh and the lava ones), with the author's pieces and in the order of the author's layers, from back to front:
// the dark back of the spike, the dome, the balls, the first link, the root, each further link over the one before, and the spike. Rules in rules/lane-stalks.js.
import { STALK, STALK_PIECES as P } from '../data/index.js';
import { bringAll } from './pictures.js';
import { joints, limbs } from '../rules/lane-stalks.js';
const SKINS = { amber: { file: 'giants/stalk', lamp: [1.7, 1, .3], c: ['#ff8a1c', '#ffc04a', '#a85a1e', '#5b3a52'] }, flesh: { file: 'giants/stalk-flesh', lamp: [1.5, .5, .4], c: ['#c81e2e', '#ff7a6a', '#8a1420', '#e8c89a'] }, lava: { file: 'giants/stalk-lava', lamp: [2, .8, .2], c: ['#ff5a0a', '#ffd060', '#3a2a28', '#6a4a40'] } };
export function createStalkShow({ A, Nn, E, energy, lamp, puff, X, Y }) {
  let pics = null, asked = '', skin = SKINS.amber; const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']]; const fetch = file => { asked = file; pics = null; bringAll(file).then(p => { if (asked === file) pics = p; }, e => { asked = ''; console.error(e); }); };
  // One piece, on the point it turns on. `lit`: how much it shines when something hits it.
  const piece = (id, x, y, a, lit, z = 1) => { const q = P[id]; for (const [c, l] of LAYERS) { c.save(); c.translate(x, y); if (a) c.rotate(a); if (z !== 1) c.scale(z, z); c.drawImage(pics[id][l], -q.at[0], -q.at[1]); if (lit > 0 && l === 'e') { c.globalAlpha = lit; c.globalCompositeOperation = 'lighter'; c.drawImage(pics[id].a, -q.at[0], -q.at[1]); } c.restore(); } };
  return {
    // Brought when the stage begins, so that it is ready before the first one comes.
    ready(art) { skin = SKINS[STALK.skins[art]] || SKINS.amber; if (asked !== skin.file) fetch(skin.file); return !!pics; },
    draw(f, time) {
      if (!pics || !f.bend) return; const all = joints(f), n = f.links, k = f.k, lit = f.flash > 0 ? .6 : 0, at = i => [all[i][0] / k, all[i][1] / k, all[i][2]], grown = i => i === n - 1 ? .35 + .65 * f.fresh : 1, [sx, sy, sa] = at(n);
      for (const [c] of LAYERS) { c.save(); c.imageSmoothingQuality = 'high'; c.translate(X(f.x0), Y(f.y0)); c.scale(-k * (f.face || 1), k * f.side); }
      piece('back', sx, sy, sa, 0); piece('dome', 0, 0, f.tilt || 0, 0); for (let i = 1; i <= n; i++) { const [x, y] = at(i); piece('ball', x, y, all[i - 1][2], lit, i === n ? grown(n - 1) : 1); }
      if (n) piece('link', ...at(0), lit, grown(0)); else piece('spike', sx, sy, sa, lit); piece('base', 0, 0, f.tilt || 0, 0); for (let i = 1; i < n; i++) piece('link', ...at(i), lit, grown(i)); if (n) piece('spike', sx, sy, sa, lit);
      for (const [c] of LAYERS) c.restore(); const soft = limbs(f).at(-4), end = limbs(f).at(-1), wound = f.s === 'coil' ? Math.min(1, f.wind / STALK.sting.coil) : 0; if (wound) { energy.burst('orange', X(end[0]), Y(end[1]), 5 + wound * 17 + Math.random() * 4, time * 6, .4 + wound * .6); lamp(end[0], end[1], 60 + wound * 90, skin.lamp, wound); } lamp(soft[0], soft[1], 130 * k * 4, f.hunt ? skin.lamp : skin.lamp.map(v => v * .65), f.flash > 0 ? 1.2 : .7); lamp(f.x0, f.y0, 300 * k, skin.lamp.map(v => v * .6), .6);
    },
    // A link comes off: amber and bits of shell, and a burst of light.
    severed(e) { const r = e.k * 150; puff({ look: 'fire', x: e.x, y: e.y, r: r * .5, life: .35 }); for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, v = 50 + Math.random() * 150; puff(i % 3 ? { look: 'spark', x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .3 + Math.random() * .3, c: skin.c[i % 2] } : { look: 'chip', x: e.x + Math.cos(a) * r * .4, y: e.y + Math.sin(a) * r * .4, vx: Math.cos(a) * v * .7, vy: Math.sin(a) * v * .7 - 20, life: .8, r: 1.5 + Math.random() * 2.2, c: skin.c[2 + i % 2] }); } },
  };
}

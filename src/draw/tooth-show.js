// The teeth of the flesh stage, with the author's pieces, drawn behind the ground, and the dust of their moves. Rules in rules/lane-teeth.js.
import { toothOf, tipOf } from '../rules/lane-teeth.js';
import { bringAll } from './pictures.js';
export function createToothShow({ A, Nn, E, lamp, puff, X, Y }) {
  let pics = null, asked = false; const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']];
  const spray = (e, n, v) => { for (let i = 0; i < n; i++) puff({ look: i % 3 ? 'chip' : 'spark', x: e.x + (Math.random() - .5) * 180 * e.k, y: e.y - e.side * 4, vx: (Math.random() - .5) * v, vy: -e.side * Math.random() * v, life: .4 + Math.random() * .4, r: 1 + Math.random() * 2, c: ['#e8d6a8', '#b8323e', '#7a1626'][i % 3] }); };
  return {
    ready() { if (!asked) { asked = true; bringAll('giants/tooth').then(p => { pics = p; }, e => { asked = false; console.error(e); }); } return !!pics; },
    draw(f, time) {
      if (!pics || !f.s) return; const B = toothOf(f), shake = f.s === 'warn' ? Math.sin(time * 66) * (.8 + f.wind * 2.2) : f.flash > 0 ? Math.sin(time * 90) * 1.4 : 0, id = 'tooth' + f.shape;
      for (const [c, l] of LAYERS) { c.save(); c.imageSmoothingQuality = 'high'; c.translate(X(f.x0) + shake, Y(tipOf(f)) + (f.s === 'warn' ? Math.cos(time * 51) * f.wind * 1.6 : 0)); c.scale(f.k * f.flip, f.k * f.side); c.drawImage(pics[id][l], -B.at[0], 0); if (f.flash > 0 && l === 'e') { c.globalAlpha = .35; c.globalCompositeOperation = 'lighter'; c.drawImage(pics[id].a, -B.at[0], 0); } c.restore(); }
      lamp(f.x, f.y, 90 + f.high * .3, [1, .72, .6], .6);
    },
    event(e) { if (e.type === 'toothdown') spray(e, 14, 130); if (e.type === 'toothwarn') spray(e, 10, 90); if (e.type === 'toothsnap') spray({ ...e, y: e.y + e.side * 10 }, 12, 170); },
  };
}

// The teeth of the flesh stage, with the author's pieces, drawn behind the ground; the roots of the forest one, that nearly always go behind it too; and the dust of their moves. Rules in rules/lane-teeth.js.
import { toothOf, tipOf, poseOf } from '../rules/lane-teeth.js';
import { bringAll } from './pictures.js';
export function createToothShow({ A, Nn, E, lamp, puff, X, Y }) {
  let pics = null, asked = ''; const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']];
  const spray = (e, n, v) => { for (let i = 0; i < n; i++) puff({ look: i % 3 ? 'chip' : 'spark', x: e.x + (Math.random() - .5) * 180 * e.k, y: e.y - e.side * 4, vx: (Math.random() - .5) * v, vy: -e.side * Math.random() * v, life: .4 + Math.random() * .4, r: 1 + Math.random() * 2, c: (e.skin ? ['#c9a06a', '#6a4a30', '#6f8a34'] : ['#e8d6a8', '#b8323e', '#7a1626'])[i % 3] }); };
  return {
    ready(kind) { if (asked !== kind) { asked = kind; pics = null; bringAll('giants/' + kind).then(p => { if (asked === kind) pics = p; }, e => { asked = ''; console.error(e); }); } return !!pics; },
    draw(f, time) {
      if (!pics || !f.s || !!f.skin !== (asked === 'root')) return; const B = toothOf(f), shake = f.s === 'warn' ? Math.sin(time * 66) * (.8 + f.wind * 2.2) : f.flash > 0 ? Math.sin(time * 90) * 1.4 : 0, id = f.skin ? 'root' + poseOf(f) : 'tooth' + f.shape;
      for (const [c, l] of LAYERS) { c.save(); c.imageSmoothingQuality = 'high'; c.translate(X(f.x0) + shake * (f.skin ? .4 : 1), Y(f.skin ? f.out : tipOf(f)) + (f.s === 'warn' && !f.skin ? Math.cos(time * 51) * f.wind * 1.6 : 0)); c.scale(f.k, f.k * f.side); if (f.skin) c.rotate(f.tilt + shake * .008); c.scale(f.flip, 1); const top = f.skin ? -B.at[1] : 0; c.drawImage(pics[id][l], -B.at[0], top); if (f.flash > 0 && l === 'e') { c.globalAlpha = .35; c.globalCompositeOperation = 'lighter'; c.drawImage(pics[id].a, -B.at[0], top); } c.restore(); }
      lamp(f.x, f.y, 90 + f.high * .3, f.skin ? [.75, .8, .6] : [1, .72, .6], .6);
    },
    event(e) { if (e.type === 'toothdown') spray(e, 14, 130); if (e.type === 'toothwarn') spray(e, 10, 90); if (e.type === 'toothsnap') spray({ ...e, y: e.y + e.side * 10 }, 12, 170); },
  };
}

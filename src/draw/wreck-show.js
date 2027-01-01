// What is left of a boss while it falls (rules/wreck.js): its own pieces, or its whole drawing, turned as they fall, with fire and smoke coming out.
import { WRECK } from '../data/index.js';
export function createWreckShow({ A, Nn, E, S, rigs, leviathan, casket, sprite, lamp, puff, X, Y }) {
  const pic = { a: A, n: Nn, e: E }, all = [A, Nn, E];
  return (g, moving) => {
    const w = g.wreck; if (!w) return; const f = w.f, u = w.t / WRECK.life;
    for (const q of w.parts) {
      const x = X(q.x) + (q.jolt || 0), y = Y(q.y); if (q.key) rigs.piece(f.kind, q, x, y);
      else { for (const c of all) { c.save(); c.translate(x, y); c.rotate(q.a); } const kind = f.kind === 'goliath' && f.form === 2 ? 'goliath2' : f.kind; if (f.m && f.mid) leviathan.remains(f, 0, 0); else if (f.faces) casket.remains(f); else if (S.giants.has(kind)) S.giants.draw(pic, kind, f.t, 0, 0, w.lane ? -1 : f.dir, { pose: f.ribs || 0 }); else sprite(S[f.kind], 0, 0, 0, f.dir, 0, 1); for (const c of all) c.restore(); }
      if (w.still) { lamp(q.x, q.y, 260, [.35, .5, .8], Math.max(.12, .8 - w.t * .3)); continue; } lamp(q.x, q.y - 20, 110 + q.wide * .4, [1, .8, .62], q.key ? .5 : .9);
      if (moving && Math.random() < (q.key ? .3 : .8)) puff({ look: Math.random() < .55 + u * .25 ? 'fire' : 'smoke', x: q.x + (Math.random() - .5) * q.wide * .7, y: q.y + (Math.random() - .5) * q.low, r: 5 + Math.random() * 8, life: .9, vy: -26 - Math.random() * 20 });
    }
  };
}

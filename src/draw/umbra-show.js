// Umbra, the ship of the Leviathan: the light of its nine spines, over its own picture and in its same pose, and its breath, which is the one of the Leviathan (breath.js) at the size of a ship.
// The light is the author's drawing (scripts/wings.py). Each spine is a slice of it, from the tail to the crown.
import { SPINES } from '../data/index.js';
import { rayLength } from '../rules/world.js';
import { bringSheet } from './pictures.js';
// Where each slice starts, out of 320, and when its light comes in the power, in seconds. `STRONG`: how many times it is laid, because on a ship it is so small.
const FROM = [0, 56, 80, 100, 122, 144, 166, 188, 216, 320], WHEN = [0, .115, .23, .345, .46, .575, .69, .83, .965], { min, max, sin } = Math, STRONG = 3.2, ramp = (t, a, b) => { const u = min(1, max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
export function createUmbraShow({ E, energy, lamp, puff, X, Y, snap, window: window_ }) {
  let art = null, sought = false; const lit = new Float32Array(SPINES.n), B = SPINES.breath, warm = () => { if (sought) return; sought = true; bringSheet('giants/umbra-glow').then(q => { art = q; }, () => { sought = false; }); };
  // How much each one shines: in the power, one after another; before, those that its kills have lit.
  const want = (g, i, time) => { const s = g.special, L = g.lane; if (s?.id === 'umbra') return ramp(s.t, WHEN[i], WHEN[i] + .124) * (1 - ramp(s.t, B.to - .1 + .016 * i, B.to + .1 + .016 * i)); if (g.sigh) return 1; if (L) return L.rays.some(o => o.breath) ? 1 : L.charge > 0 ? ramp(L.charge, i / 9, (i + 1) / 9) * (.75 + .25 * L.charge) : 0; return i < (g.spines || 0) ? .5 + .08 * sin(time * 3 + i) : 0; };
  // Its breath, now: how strong it is, how wide, and how far it goes: in a side stage, as far as what is solid. Null when there is none.
  function now(g) { const s = g.special; if (s?.id === 'umbra' && s.t > B.from) return { k: ramp(s.t, B.from, B.from + .16) * (1 - ramp(s.t, B.to - .1, B.to + .16)), wide: B.wide, age: s.t - B.from }; const q = g.sigh, S = SPINES.sigh, ray = g.lane?.rays.find(o => o.breath); return q ? { k: ramp(q.t, 0, .08) * (1 - ramp(q.t, S.life - .16, S.life)), wide: S.wide, age: q.t } : ray ? { k: ramp(ray.t, 0, .12) * (1 - ramp(ray.t, ray.life - .18, ray.life)), wide: ray.w, age: ray.t, far: rayLength(g.world, g.player.x + SPINES.mouth, g.player.y, 1, 1200) } : null; }
  return {
    // Over the ship, that has just been drawn. `look`: its pictures; `frame`: which one of the seven.
    spines(g, look, frame, px, py, dt, time) {
      warm(); const p = g.player; let all = 0; for (let i = 0; i < lit.length; i++) { const u = want(g, i, time); lit[i] += (u - lit[i]) * (g.special ? 1 : 1 - Math.exp(-dt * 9)); all += lit[i]; } if (!art || all < .02) return;
      const [x, y, w, h] = art.at['l' + min(6, max(0, frame))], z = look.w / w, at = FROM.map(u => Math.round(u * w / 320)), left = snap(px - look.w / 2), top = snap(py - look.h / 2);
      E.save(); E.globalCompositeOperation = 'lighter'; if (p.dir < 0) { E.translate(left * 2 + look.w, 0); E.scale(-1, 1); }
      lit.forEach((u, i) => { if (u < .02) return; const v = u * (.92 + .08 * sin(time * 27 + i * 2)) * STRONG; for (let n = v; n > .01; n--) { E.globalAlpha = min(1, n); E.drawImage(art.sheet, x + at[i], y, at[i + 1] - at[i], h, left + at[i] * z, top, (at[i + 1] - at[i]) * z, h * z); } }); E.restore();
      lamp(p.x - p.dir * 18, p.y, 60 + all * 9, [.5, .55, 1.9], all / 9); if (g.special?.t < B.from) { const u = g.special.t / B.from, r = 5 + u * 13; energy.burst('violet', px + p.dir * SPINES.mouth, py, r, -time * 6, u); energy.burst('cyan', px + p.dir * SPINES.mouth, py, r * .5, time * 8, u); lamp(p.x + p.dir * SPINES.mouth, p.y, 40 + 90 * u, [1.6, .6, 2.2], u); }
    },
    // `taken`: that pass is busy with another breath, or there is no place for it here: then it is a plain ray.
    breath(g, time, taken, moving) {
      const q = now(g); if (!q || q.k < .01) return null; const p = g.player, x = p.x + p.dir * SPINES.mouth, { X0, Y0, W, H } = window_(); for (let i = 0; i < 5; i++) lamp(x + p.dir * (20 + i * W * .16), p.y, 90 + q.wide * 3, i % 2 ? [.7, 1.2, 2.1] : [1.7, .6, 2.2], q.k * (.85 + .15 * sin(time * 37 + i)));
      if (moving && Math.random() < .7) puff({ look: 'spark', x: x + p.dir * Math.random() * W * .6, y: p.y + (Math.random() - .5) * q.wide * 2, vx: p.dir * (120 + Math.random() * 260), vy: (Math.random() - .5) * 90, life: .4, c: Math.random() < .5 ? '#c98aff' : '#7fe4ff' });
      if (taken) { energy.beam('rift', X(x), Y(p.y), p.dir, min(W, q.far || W), q.wide * q.k, time); return null; } return { view: [X0, Y0, W, H], mouth: [x - p.dir * 7, p.y, q.k], way: [p.dir, 0, 9, q.wide * .012], hall: q.wide * .92, shelter: [0, 0, 0], t: time, age: q.age, far: q.far };
    },
  };
}

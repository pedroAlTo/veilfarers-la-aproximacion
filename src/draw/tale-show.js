// What the story mode puts in its places, with the drawings that there already are: the ships that went still, those who sleep, the light with no keeper and the launch.
import { WAKING, BEACON } from '../rules/tale-two.js';
import { POST } from '../rules/tale-posts.js';
import { createTalePlaces } from './tale-places.js';
const COLD = '#7fc8ff', GREEN = '#7dffb0';
export function createTaleShow({ A, Nn, E, S, energy, ring, line, disc, lamp, sprite, puff, X, Y, on, rigs, window: window_ }) {
  const faint = (k, draw) => { for (const c of [A, Nn, E]) c.globalAlpha = k; draw(); for (const c of [A, Nn, E]) c.globalAlpha = 1; };
  // A still ship: whole, with nobody at the controls, and one small blue light.
  function still(q, time, { alpha = .82, z = 1, lit = 1, dir = q.seed % 2 < 1 ? 1 : -1 } = {}) {
    if (!on(q.x, q.y, 90)) return; const s = (q.ship === 'nine' ? S.shuttle : S.ships[q.ship].whole), x = X(q.x), y = Y(q.y) + Math.sin(time * .35 + q.seed * 3) * 3; faint(alpha, () => sprite(s, s.living || q.ship === 'nine' ? 0 : 3, x, y, dir, 0, z)); if (lit <= 0) return;
    const u = (.7 + .3 * Math.sin(time * .9 + q.seed * 5)) * lit; energy.burst('cyan', x + dir * 6 * z, y - 6 * z, 8 * z, time * .2, u); lamp(q.x + dir * 6, q.y - 6, 78 * z, [.16, .5, 1.05], u);
  }
  // Two capsules asleep. `open`: how much of the work is done.
  const pods = (x, y, o, time, gap, k = 1) => { for (const i of [0, 1]) { const px = x + (i ? gap : -gap), py = y + Math.sin(time * .8 + i) * 1.5; faint(o.open ? .5 : 1, () => sprite(S.capsule, 0, px, py, i ? -1 : 1, 0, k)); if (!o.open) energy.burst(o.near ? 'green' : 'cyan', px, py, 9 + (o.charge || 0) * 9 + Math.sin(time * 2 + i) * 1.5, time * .4, .6); } };
  function sleepers(o, S_, time) {
    if (!on(o.x, o.y, 170)) return; const x = X(o.x), y = Y(o.y);
    if (S_.route === 'belt') { // half a freighter, cut clean
      const s = S.ships.commerce.whole, cut = x + 10; for (const c of [A, Nn, E]) { c.save(); c.beginPath(); c.rect(x - s.w, y - s.h, cut - x + s.w, s.h * 2); c.clip(); } sprite(s, 3, x, y - 26, -1); for (const c of [A, Nn, E]) c.restore();
      if (Math.random() < .06) puff({ look: 'spark', x: o.x + 10, y: o.y - 26 + (Math.random() - .5) * 26, vx: 30 + Math.random() * 60, vy: (Math.random() - .5) * 60, life: .5, c: '#ffd08a' }); pods(x - 6, y + 14, o, time, 24);
    } else { // tied together, with rope
      sprite(S.beacon, 0, x, y - 30, 1); energy.burst('gold', x, y - 40, 8 + Math.max(0, Math.sin(time * 2.4)) * 9, time, .8); pods(x, y + 10, o, time, 22);
      for (const [w, c] of [[3.4, '#2a2118'], [1.8, '#c9a468']]) for (const k of [-4, 3]) for (let i = 0; i < 8; i++) { const a = i / 8, b = (i + 1) / 8, dip = u => Math.sin(u * Math.PI) * 6; line(A, x - 24 + a * 48, y + 10 + k + dip(a), x - 24 + b * 48, y + 10 + k + dip(b), c, w); }
    }
    lamp(o.x, o.y, 130, o.near ? [.5, 1.4, .8] : [.35, .8, 1.1]); if (o.open || !o.near && !o.charge) { if (!o.open) for (let i = 0; i < 2; i++) { const u = (time * .4 + i / 2) % 1; ring(x, y, 24 + u * 80, COLD, 1.6, 0, 1, .9, (1 - u) * .6); } return; }
    const R = WAKING.reach, c = o.near ? GREEN : '#ffcf6a'; ring(x, y, R, c, 1.4, 0, 1, 1, .4); for (let i = 0; i < 12; i++) { const a = i / 12 + time * .03; ring(x, y, R, c, 2.6, a % 1, a % 1 + .03); } if (o.charge > .005) ring(x, y, R - 6, c, 4, 0, o.charge);
  }
  // Hulls piled up around a light that says that all is well.
  function light(o, time, moving) {
    for (const q of o.crowd) { const far = Math.max(.3, 1 - q.gone / 14); still(q, time, { alpha: .78 * far, dir: Math.sign(o.x - q.x) || 1, lit: o.on ? 1 : Math.max(0, 1 - q.gone / 5) }); }
    if (!on(o.x, o.y, 420)) return; const x = X(o.x), y = Y(o.y), hit = o.sore > 0, shake = hit ? Math.sin(time * 70) * 1.6 : 0; for (const [ship, dx, dy, dir] of [['ark', 0, 52, 1], ['bulwark', 10, 30, -1], ['ironbore', -9, 10, 1], ['scrap', 5, -10, -1]]) sprite(S.ships[ship].whole, 3, x + dx + shake, y + dy, dir, hit ? .4 : 0);
    if (!o.on) { if (moving && Math.random() < .3) puff({ look: 'smoke', x: o.x + (Math.random() - .5) * 40, y: o.y - 20, r: 6, life: 1.1, vy: -26 }); return; }
    const ly = y - 34, weak = Math.min(1, o.hurt / BEACON.need), flick = weak > .05 && Math.random() < weak * .55 ? .25 : 1, beat = (.72 + .28 * Math.sin(time * 1.6)) * flick; energy.burst('gold', x, ly, 34 + beat * 16, time * .5, .95 * flick); energy.burst('gold', x, ly, 15, -time, 1);
    for (const half of [0, Math.PI]) { const a = Math.sin(time * .35) * .5 + half, r = 330; const g = E.createRadialGradient(x, ly, 10, x, ly, r); g.addColorStop(0, '#ffe7a83a'); g.addColorStop(1, '#ffd98a00'); E.globalAlpha = beat; E.fillStyle = g; E.beginPath(); E.moveTo(x, ly); E.arc(x, ly, r, a - .17, a + .17); E.closePath(); E.fill(); } E.globalAlpha = 1;
    lamp(o.x, o.y - 34, 330, [1.5, 1.15, .55], beat); lamp(o.x, o.y + 20, 150, [.8, .62, .4], beat);
  }
  function launch(o, ship, time) { if (!on(o.x, o.y, 90)) return; const x = X(o.x), y = Y(o.y) + Math.sin(time * 1.3) * 3, dir = o.leaving ? -o.dir : o.dir; const s = S.ships[ship]; for (const [dy, m, far = s.back] of s.exhaust) energy.fire(s.tone, x - dir * far, y + dy * .3, dir, 18 + Math.sin(time * 11 + dy) * 4, 6 * m); sprite(s.whole, 3, x, y, dir); if (o.pod) { line(A, x - dir * 22, y + 8, x - dir * 58, y + 16, '#8a93a8', 1.6); sprite(S.capsule, 0, x - dir * 66, y + 16, dir, 0, .9); energy.burst('cyan', x - dir * 66, y + 16, 9, time * .4, .6); } const w = Math.max(0, Math.sin(time * 5)); energy.burst('cyan', x + dir * 30, y - 12, 6 + w * 10, time, .5 + w * .5); disc(E, x + dir * 30, y - 12, 2 + w * 2, '#ffffff'); lamp(o.x, o.y, 150, [1.1, 1.15, 1.2], .6 + w * .5); }
  // A checkpoint: the pylon of the stations. It waits with a golden light that comes and goes, and it turns blue once somebody has gone to it; the one that counts has the high one.
  function post(o, time) {
    if (!on(o.x, o.y, 170)) return; const x = X(o.x), y = Y(o.y), beat = .5 + .5 * Math.sin(time * 2.1 + o.x); sprite(S.beacon, 0, x, y, 1);
    const beam = (c, wide, tall, k) => { const t = E.createLinearGradient(0, y - tall, 0, y - 12); t.addColorStop(0, c + '00'); t.addColorStop(1, c + 'a0'); E.globalAlpha = k; E.fillStyle = t; E.fillRect(x - wide / 2, y - tall, wide, tall - 12); E.fillRect(x - wide / 7, y - tall, wide / 3.5, tall - 12); E.globalAlpha = 1; };
    if (!o.lit) { beam('#ffd070', 5, 84, .25 + beat * .6); energy.burst('gold', x, y - 9, 8 + beat * 7, time * .4, .5 + beat * .5); lamp(o.x, o.y - 12, 120, [1.2, .9, .4], .35 + beat * .65); return; }
    if (o.on) { beam('#5fdcff', 11, POST.tall, 1); for (let i = 0; i < 3; i++) { const u = (time * .45 + i / 3) % 1; ring(x, y - 10 - u * 70, 9 + u * 7, '#8be6ff', 1.4, 0, 1, .3, (1 - u) * .8); } }
    energy.burst('cyan', x, y - 9, o.on ? 16 + beat * 3 : 10, time, o.on ? 1 : .7); lamp(o.x, o.y - 12, o.on ? 190 : 100, [.35, 1.1, 1.5], o.on ? 1 : .6);
  }
  const places = createTalePlaces({ A, Nn, E, S, energy, ring, line, disc, lamp, sprite, puff, X, Y, on, rigs, window: window_ }, { still, faint, pods });
  return {
    // What goes behind the ground of a side stage.
    behind: places.behind,
    draw(g, time, moving) {
      for (const o of g.items) if (o.kind === 'post') post(o, time);
      const q = g.places, T = g.tale; if (!q) return; if (T.at !== undefined) places(g, time, moving);
      if (q.dark != null) for (const o of q.stills) { const u = Math.min(q.dark, o.stop), k = Math.max(0, 1 - (q.dark - o.stop) * 1.6), x = o.x + o.v * u, here = { ...o, x }, s = S.ships[o.ship]; if (on(x, o.y, 90) && k > 0) for (const [dy, m, far = s.back] of s.exhaust) energy.fire(s.tone, X(x) - far, Y(o.y) + dy, 1, 30 * k + 4, 6 * k * m); still(here, time, { alpha: .9, dir: 1, lit: q.dark < o.stop ? 0 : Math.min(1, (q.dark - o.stop) * 1.4) }); if (q.dark > o.stop && q.dark < o.stop + .8) { const v = (q.dark - o.stop) / .8; ring(X(x), Y(o.y), 16 + v * 60, COLD, 2, 0, 1, .7, 1 - v); } }
      if (q.hulls) for (const o of q.hulls) still(o, time, o.back ? { alpha: .42, z: .72, lit: .6 } : {}); if (q.sleepers) sleepers(q.sleepers, T, time); if (q.lamp) light(q.lamp, time, moving); if (q.launch) launch(q.launch, T.route === 'belt' ? 'grappler' : 'corsair', time);
    },
    // On the map, where they have to go, and the checkpoints they have touched.
    map(g, region, plot, size) { for (const o of g.items) if (o.lit && o.kind === 'post' && o.region === region) { plot(o.x / 16, o.y / 16, '#0b2a3a', size + 2); plot(o.x / 16, o.y / 16, o.on ? '#8be6ff' : '#2f6f86', size); } if (region === g.here) for (const o of [g.aim, g.aim?.other]) if (o) plot(o.x / 16, o.y / 16, '#ffe08a', size); },
  };
}

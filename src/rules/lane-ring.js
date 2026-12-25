// The Ouroboros: a ring that turns, with a single gap. The gap is its mouth: it opens, turns with the ring, and then the serpent bites its tail.
// Its sun is in the middle, and only from there can it be hurt. The ring stops everything that comes from outside, and arcs of light turn with it inside, so the ship has to go round with the gap. Whoever is inside when it bites loses half of its hull.
import { RING as R, LANE } from '../data/index.js';
import { emit, clamp } from './game.js';
import { CY, HALF, fire, to, add, strikeShip } from './lane.js';
import { boxHits } from './world.js';
const { PI, sin, cos, atan2, hypot, abs, min, max, floor } = Math, wrap = a => atan2(sin(a), cos(a));
export const eyeOf = f => [f.x + R.core[0], f.y + R.core[1]];
// Where the gap looks. At rest, to the left.
export const gapOf = f => wrap(PI + (f.spin || 0));
export const createRing = ({ bleed, strike }) => {
  const shut = (f, again) => { f.gate = 'shut'; f.left = again; f.in = false; f.arc = 0; f.open = 0; f.did = false; };
  // Out by its gap, to the left if there is a wall.
  const out = (g, f) => { const p = g.player, [x, y] = eyeOf(f); p.x = x - R.outer - 44; p.y = y; for (let d = 0; d < HALF; d += 4) { const q = [y - d, y + d].find(v => abs(v - CY) < HALF && !boxHits(g.world, p.x, v, 19, 8)); if (q != null) { p.y = q; break; } } p.kx = -300; p.ky = 0; };
  return {
    spot: eyeOf, make: f => { Object.assign(f, { own: R, sunk: 1, pose: 0, spin: 0, way: 1, tip: 0, wall: [] }); shut(f, R.shut); },
    meets(g, f, q) { if (f.sunk > .5) return false; const [x, y] = eyeOf(f), d = hypot(q.x - x, q.y - y), r = q.r || 4; if (d < R.orb + r) return true; return !f.in && d < R.outer + r && d > R.inner && !(f.pose > .6 && abs(wrap(atan2(q.y - y, q.x - x) - gapOf(f))) < R.gap); },
    wound(g, f, dmg, q) { if (!f.in || f.sunk > .1) return false; const was = f.phase; bleed(g, f, dmg * R.hurt, q, [.66, .33]); if (f.phase !== was && !f.gone) { out(g, f); g.player.inv = max(g.player.inv, 1); shut(f, R.shut + .8); } return true; },
    think(g, f, dt) {
      const L = g.lane, p = g.player, n = f.phase - 1; f.dir = -1; f.sunk = max(0, f.sunk - dt / 1.6); f.x = L.x + g.view.w * R.hold + f.sunk * f.sunk * (g.view.w * .5 + R.size[0]); f.y += (CY + sin(f.t * .9) * 7 - f.y) * min(1, dt * 2); const [x, y] = eyeOf(f);
      f.pose += ((f.gate === 'open' ? f.left < R.warn ? .8 + .12 * sin(f.t * 55) : 1 : 0) - f.pose) * min(1, dt * (f.gate === 'open' ? 6 : 24)); if (f.sunk > 0) return;
      if (f.gate === 'shut') {
        // It winds up: it turns fast to where it opens, and throws its saws.
        const goal = f.from ??= (f.way *= -1) * -R.start; f.spin += clamp(wrap(goal - f.spin), -2.4 * dt, 2.4 * dt); f.left -= dt; if (!f.did && f.left < R.shut - .5) { f.did = true; const k = f.beat++ % 3; if (k === 1) strike(g, f); else for (let i = 0; i < 2 + (n > 1); i++) add(g, 'disc', x - R.outer - 20, CY + [-82, 82, 0][i] * f.way, { wide: 60, phase: i * 2 }); emit(g, k === 1 ? 'warn' : 'slash'); }
        if (f.left <= 0) { f.gate = 'open'; f.left = R.open[n]; f.from = null; f.wait = 1.4; emit(g, 'gap', { x: x + cos(gapOf(f)) * R.outer, y: y + sin(gapOf(f)) * R.outer }); }
      } else {
        f.spin = wrap(f.spin + f.way * R.turn[n] * dt); const was = f.left; f.left -= dt; if (was > R.warn && f.left <= R.warn) emit(g, 'warn');
        if (f.left <= 0) { const got = f.in; shut(f, R.shut); emit(g, 'snap', { x: x + cos(gapOf(f)) * R.outer, y: y + sin(gapOf(f)) * R.outer }); if (got && !(L.down > 0)) { L.guard = 0; L.back = max(L.back || 0, LANE.mend || 20); p.inv = 0; strikeShip(g, LANE.hit.strong, 'ring'); if (!(L.down > 0)) out(g, f); } return; }
        // Out of the ring, its sun fires. Inside, its arcs load and turn with the gap.
        if (!f.in && (f.wait -= dt) <= 0) { f.wait = 1.9 - n * .3; const a = to(g, f); for (const q of n ? [-.2, 0, .2] : [-.12, .12]) fire(g, x, y, a + q, 150, 4); }
      }
      f.arc = f.in ? min(1, (f.arc || 0) + dt / R.load) : 0; f.open = f.in ? 1 : 0; if (L.down > 0) { f.in = false; return; }
      // The ring is a wall, except at its gap.
      let dx = p.x - x, dy = p.y - y, d = hypot(dx, dy) || 1, a = atan2(dy, dx); const turn = gapOf(f), off = wrap(a - turn), free = f.gate === 'open' && abs(off) < R.gap; f.in = d < (f.in ? R.mid + 8 : R.mid - 8) && f.gate === 'open';
      const lay = (r, q = a) => { p.x = x + cos(q) * r; p.y = y + sin(q) * r; };
      if (d < R.orb + 13) lay(R.orb + 13); else if (d < R.outer + 12 && d > R.inner - 15 && !free) { if (f.in) lay(R.inner - 15); else { strikeShip(g, LANE.hit.normal, 'ring'); if (!(L.down > 0)) { lay(R.outer + 13); p.kx = cos(a) * 170; p.ky = sin(a) * 170; } } }
      if (!f.in) return; p.dir = p.x > x ? -1 : 1;
      if (f.arc >= 1) { a = atan2(p.y - y, p.x - x); for (const q of R.arcs) if (abs(wrap(a - turn - q)) < R.thick && strikeShip(g, LANE.hit.minor, 'arc')) break; }
      // Its sun draws in everything the ship fires.
      for (const q of g.shots) { if (q.gone) continue; const u = x - q.x, v = y - q.y, l = hypot(u, v) || 1, V = hypot(q.vx || 0, q.vy || 0) || 300; if (!q.drawn) { q.drawn = true; const e = hypot(x - p.x, y - p.y) || 1; q.x = p.x + (x - p.x) / e * 16; q.y = p.y + (y - p.y) / e * 16; q.vx = (x - p.x) / e * V; q.vy = (y - p.y) / e * V; } else if (l < R.orb * .6) q.gone = true; else if (l < R.outer) { q.vx = u / l * V; q.vy = v / l * V; } if (q.a != null) q.a = atan2(q.vy, q.vx); }
    },
    bumps: () => false,
    tell: f => f.sunk > 0 ? 'It is coming' : f.gate === 'shut' ? 'The ring is shut: wait for its gap' : f.left < R.warn ? f.in ? 'It is going to bite: out through the gap' : 'It is going to bite its tail' : f.in ? 'Turn with the gap, and shoot its sun' : 'Cross the gap: it can only be hurt from the centre',
  };
};

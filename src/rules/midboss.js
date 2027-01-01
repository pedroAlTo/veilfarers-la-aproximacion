// The ships of the middle in the game. Their dance and what they throw are the author's (mid-pose.js, mid-acts.js); here they get a place, walls, a ship to hurt and a hull.
// The author's stage, of 1200 × 560, is laid over what is seen (`air`). In a side-scrolling stage it is the whole screen, with its height fitted between the floor and the ceiling. In a region it is laid again for each attack: the ship of the middle comes to its height, looks at it from either side, and from its warning on that attack does not follow the ship any more.
// `f.mid`: its state. `clock`: where it is in its turn, from 0 to 6. `pose`: its pieces now. `acts`: what there is of its attack, already in the units of the game. `spent`: what has hit a wall or the ship in this turn. `lit`: its weak point has just been hit.
import { MID, MIDS, MIRROR, LANE, FOES, FAIR, RISE } from '../data/index.js';
import { rig, point, onHull, TURN, WARN, GO } from './mid-pose.js';
import { events } from './mid-acts.js';
import { solidAt, boxHits, rayLength } from './world.js';
import { ground } from './lane-map.js';
import { inMirror, lightPath } from './mirrors.js';
import { ringing, sear, burns } from './echoes.js';
import { tempo } from './tempo.js';
import { veil } from './shots.js';
import { emit, hurt, chase, heading, walk } from './game.js';
const { min, max, abs, hypot, sign, cos, sin, exp } = Math, clamp = (v, a, b) => max(a, min(b, v)), SETTLED = 5.8; // from then on, and until `rest`, it is only on its way
export const isMid = f => !!FOES[f.kind].mid;
const make = f => { const n = FOES[f.kind].mid; return { n, clock: SETTLED, turns: 0, spent: new Set(), acts: [], pose: rig(MIDS[n], SETTLED, MID.size), air: null, side: 1, lit: 0, heard: new Set(), judged: new Set(), quiet: 0, off: 0 }; };
// A place of the stage in the game, and how the ship is at an instant of its turn, kept off the walls that stand round it.
const place = (A, x, y) => [A.x + A.side * (x - 600) * A.kx, A.y + (y - 280) * A.ky];
function pose(m, t) { const A = m.air, b = rig(MIDS[m.n], t, MID.size, A.kx, A.ky); b.big = MID.size / A.ky; b.floor = A.floor; if (A.room) { b.x = clamp(b.x, A.least, A.most); const [a, c] = between(A.room, A.x + A.side * (b.x - 600) * A.kx); b.y = clamp(b.y, 280 + (a - A.y) / A.ky, 280 + (c - A.y) / A.ky); } return b; }
// Where a point of its hull is, in its own measures.
export const spotOf = (f, [x, y] = MIDS[f.mid.n].weak) => { const m = f.mid, b = m.pose, [u, v] = point({ scale: b.scale, rot: b.rot, x: 0, y: 0, kx: 1, ky: 1 }, x, y); return [f.x + m.side * u, f.y + v]; };
// Whether something round touches its hull.
export const meetsMid = (f, x, y, r) => !!f.mid && onHull(MIDS[f.mid.n], f.mid.pose, x - f.x, y - f.y, r, f.mid.side);
// How much of a blow it feels. Its weak point is open only when it has just attacked, and then it lights up when it is hit; the hull feels little.
export function felt(f, q) {
  const m = f.mid; if (!m) return 1; if (q?.echo) { m.lit = .14; return 1; } if (!(m.pose.U > .4)) return MID.skin; if (!q || q === f || q.r == null && q.x == null) return 1; const [x, y] = spotOf(f); if (abs(q.y - y) > MID.reach && hypot(q.x - x, q.y - y) > MID.reach + 8) return MID.skin; m.lit = .14; return MID.core;
}

// Whether something of its attack hurts a ship that is there: -1 when it does not, 0 what flies and what grows, 1 rays, blades and pulses.
const STRONG = { beam: 1, edge: 1, pulse: 1 };
export function harm(o, x, y) { if (!(o.hit > .5)) return -1; let X = o.x, Y = o.y; if (o.x2 != null) { const u = o.x2 - X, v = o.y2 - Y, k = clamp(((x - X) * u + (y - Y) * v) / (u * u + v * v || 1), 0, 1); X += u * k; Y += v * k; } return ((x - X) / (o.hit + 9)) ** 2 + ((y - Y) / (o.hit + 4)) ** 2 < 1 ? STRONG[o.kind] || 0 : -1; }

// ── Its turn ───────────────────────────────────────────────────────────────────────────────
function act(g, f, dt, hit) {
  const m = f.mid, A = m.air, was = m.clock, w = g.world, p = g.player, s = MIDS[m.n]; m.clock += dt; if (m.clock >= TURN) { m.clock -= TURN; m.turns++; m.spent.clear(); m.heard.clear(); m.judged.clear(); } const t = m.clock, b = m.pose = pose(m, t), at = (x, y) => place(A, x, y); [f.x, f.y] = at(b.x, b.y); f.x += A.side * m.off; f.dir = -A.side; m.side = A.side;
  if (was < WARN && t >= WARN) emit(g, 'warn'); if (was < GO && t >= GO && s.call === 'lunge') emit(g, 'lunge', { x: f.x, y: f.y }); m.quiet -= dt; m.acts = [];
  const glass = g.lane && w.lane?.mirrors ? w.lane : null, k = min(A.kx, A.ky), wall = (x, y) => solidAt(w, x, y), ship = !(g.lane?.down > 0) && g.state === 'play';
  // How far a line goes before a wall.
  const cut = (x, y, u, v) => { const n = max(1, Math.ceil(hypot(u - x, v - y) / 8)); let free = wall(x, y) ? -1 : 0; for (let i = 1; i <= n; i++) { const X = x + (u - x) * i / n, Y = y + (v - y) * i / n; if (wall(X, Y)) { if (free < 0) continue; return [X, Y, glass && inMirror(glass, X, Y) ? 'glass' : true]; } free = i; } return [u, v, false]; };
  const veiled = dt > 0 && veil(g), out = (id, x, y) => { if (!veiled || m.judged.has(id)) return false; const q = { x, y }, gone = veiled(q); if (q.seen) m.judged.add(id); return gone; };
  let ray = false; if (glass && (m.sear = (m.sear || 0) - dt) <= -MIRROR.beat) m.sear = 0; for (const e of events(s, b, t => pose(m, t))) {
    if (e.id && m.spent.has(e.id) || e.of && m.spent.has(e.of)) continue; const [x, y] = at(e.x, e.y), o = { ...e, x, y, side: A.side }; if (e.id && !m.heard.has(e.id) && t >= GO) { m.heard.add(e.id); if (m.quiet <= 0 && s.call !== 'lunge' && s.call !== 'lash') { m.quiet = .3; emit(g, s.call, { x, y }); } }
    if (e.x2 != null) { [o.x2, o.y2] = at(e.x2, e.y2); if (e.kind === 'guide' || e.kind === 'beam' && !e.thin) [o.x2, o.y2, o.wall] = cut(x, y, o.x2, o.y2); if (e.kind === 'beam' && !e.thin) ray = true; if (e.kind === 'vine' && wall((x + o.x2) / 2, (y + o.y2) / 2)) continue; o.hit *= MID.shot; if (o.wall === 'glass') mirror(g, f, o, e, dt); }
    else if (e.fly && e.hit > 0 && wall(x, y)) { m.spent.add(e.id); if (glass && s.call !== 'lunge' && inMirror(glass, x, y)) { back(g, f, x, y); continue; } emit(g, 'burst', { x, y, r: 12, look: 'bolt' }); continue; }
    else if (e.fly && e.hit > 0 && e.id && out(e.id, x, y)) { m.spent.add(e.id); continue; }
    else if (e.r != null && e.w == null) { o.r *= k; o.hit = o.hit > 0 ? o.r : 0; const d = hypot(p.x - x, p.y - y); if (e.kind === 'honey' && ship && dt > 0 && d < o.r + 5) { p.mire = max(p.mire || 0, .12); p.mired = p.mire; }
      // The author's pull: towards the anchor, the more the further it is, up to a point.
      if (e.kind === 'gravity' && ship && dt > 0 && d > 1 && d < o.r * 1.3) { const L = d / k, G = min(145, 2 * L) * (1 - L / (1.3 * e.r)) * MID.pull; p.kx += (x - p.x) / d * G * 7 * dt; p.ky += (y - p.y) / d * G * 7 * dt; } }
    else { o.w *= MID.shot; o.hit *= e.kind === 'edge' ? MID.size : MID.shot; }
    m.acts.push(o); if (dt > 0 && ship) { const n = harm(o, p.x, p.y); if (n >= 0) hit(n, o.fly ? 'shot:' + f.kind : f.kind); }
  }
  if (ray && !m.ray) emit(g, 'lash'); m.ray = ray;
}
// In the desert. A ray of it that meets a crystal goes on from there, and burns anybody, itself too; what flies comes back as one more shot.
function mirror(g, f, o, e, dt) {
  const a = Math.atan2(o.y2 - o.y, o.x2 - o.x), { path, hits } = lightPath(g.world, o.x, o.y, a, hypot(o.x2 - o.x, o.y2 - o.y) + 40); if (!hits.length) return; [o.x2, o.y2] = path[1]; const hot = e.kind === 'beam' && o.hit > .5; if (hot && dt > 0) { ringing(g, hits, true); sear(g, path, { w: o.hit, dmg: f.mid.sear === 0 ? burns(g, MIRROR.ray) : 0, share: LANE.hit.strong, why: f.kind }); }
  for (let i = 1; i < path.length - 1; i++) f.mid.acts.push({ ...o, id: undefined, hit: hot ? o.hit : 0, echo: true, x: path[i][0], y: path[i][1], x2: path[i + 1][0], y2: path[i + 1][1], wall: i < path.length - 2 });
}
function back(g, f, x, y) { const d = hypot(x - f.x, y - f.y) || 1, u = (x - f.x) / d, v = (y - f.y) / d, V = 210; if (g.bullets.length < 60) g.bullets.push({ x: x - u * 16, y: y - v * 16, vx: u * V, vy: v * V, r: 6, look: 'ember', t: 0, from: f.kind, big: true }); }
// Its hull as circles, for all that looks for it in a region.
function shell(f) { const m = f.mid, b = m.pose, [w, h] = MIDS[m.n].parts[0], ry = 39 * h / w, far = 42 - ry * .8, out = []; for (const u of far > 4 ? [-far, 0, far] : [0]) { const [x, y] = spotOf(f, [u, 0]); out.push({ x, y, r: ry * b.scale }); } for (const [x, y, r] of b.marks) { const [u, v] = spotOf(f, [x, y]); out.push({ x: u, y: v, r: r * b.scale }); } return out; }

// ── In a side-scrolling stage ──────────────────────────────────────────────────────────────
// It comes in from the right and stops the current until it falls, or until it has had its turns.
export function midLane(g, f, dt, hit) {
  const L = g.lane, W = g.view.w, w = g.world, m = f.mid ||= { ...make(f), off: 330, air: { x: L.x, y: null, side: 1, kx: W / 600, ky: .85 } }, A = m.air, t = m.clock; A.x = L.x; m.lit -= dt;
  // The height of the stage is fitted between the floor and the ceiling only while it waits.
  if (t < WARN || t >= SETTLED || A.y == null) { let up = [], down = []; for (let x = L.x - W * .75; x < L.x + W * .95; x += 24) { const a = ground(w, x, -1), b = ground(w, x, 1); if (b - a < 90) continue; up.push(a); down.push(b); } up.sort((a, b) => b - a); down.sort((a, b) => a - b); const a = up[up.length >> 2], b = down[down.length >> 2]; if (up.length) { const y = (a + b) / 2, ky = clamp((b - a) / 440, .72, .95), k = A.y == null ? 1 : 1 - exp(-3 * dt); A.y = (A.y ?? y) + (y - (A.y ?? y)) * k; A.ky += (ky - A.ky) * k; A.floor = clamp(280 + (b - y - 14) / A.ky, 380, 470); } }
  if (m.turns >= MID.turns && t < WARN) m.leaves = true; if (m.leaves) { m.off += 190 * dt; act(g, f, 0, hit); m.acts = []; if (m.off > 460) f.gone = true; return; }
  // Its clock waits until it is in its place.
  if (m.off > 0) { m.off = max(0, m.off - (70 + m.off * 1.1) * dt); if (t < SETTLED && t >= MID.rest) dt = 0; } act(g, f, dt, hit);
}

// ── In a region ────────────────────────────────────────────────────────────────────────────
// It looks for a place at the height of the ship, on the side where it already is, with nothing between them; then it lays its stage there and has its turn.
export function midMind(g, f, dt, v) {
  const m = f.mid ||= make(f), q = g.mark || g.player, p = g.player, w = g.world; m.lit -= dt; dt *= g.tempo < 1 ? 1 : tempo(v, FAIR.map); const own = dt * MID.pace, hit = (strong, why) => hurt(g, FOES[f.kind].dmg * RISE.blow(g.threat) * MID.share[strong], why);
  if (m.air) { act(g, f, own, hit); f.hull = shell(f); if (m.clock >= SETTLED || m.clock < .2) { m.air = null; m.acts = []; free(w, f); } return; }
  // It only waits here: its clock goes round to the moment before its warning.
  m.clock += own; if (m.clock >= TURN) { m.clock -= TURN; m.turns++; m.spent.clear(); m.heard.clear(); m.judged.clear(); } if (m.clock < 4 && m.clock > MID.rest) m.clock = MID.rest;
  const dx = f.x - q.x, side = m.side = sign(dx) || 1, goal = q.x + side * MID.gap, inside = solidAt(w, f.x, f.y), level = inside ? q.y : clamp(q.y, ...band(w, f.x, f.y)), dy = level - f.y;
  heading(g, f); if (!f.clear) chase(g, f, MID.v * 1.1, dt); else walk(g, f, clamp(goal - f.x, -1, 1) * MID.v * dt * (abs(goal - f.x) > 8 ? 1 : 0), clamp(dy / 12, -1, 1) * MID.v * dt); f.dir = -side;
  m.pose = rig(MIDS[m.n], m.clock, MID.size); f.hull = shell(f); const far = abs(f.x - q.x); if (m.clock !== MID.rest || inside || !f.clear || far < MID.near || far > MID.far || abs(dy) > 10 || abs(q.y - f.y) > MID.level + BODY || q !== p) return;
  // The way in front of it and behind it, and the room over and under all of it, stop it as the walls would.
  const b = m.pose, kx = clamp(far / 610, .36, .68), ky = .8, way = (d, most) => min(...[-12, 0, 12].map(y => rayLength(w, f.x, f.y + y, d, most))) - 40, ahead = way(-side, 900 * kx), back = max(0, way(side, 300)), high = tall(w, f.x - side * min(max(0, ahead), 443 * kx), f.y, 1), l = f.x - (side > 0 ? max(0, ahead) : back), u = f.x + (side > 0 ? back : max(0, ahead));
  m.air = { side, kx, ky, x: f.x - side * (b.x - 600) * kx, y: f.y - (b.y - 280) * ky, least: b.x - max(0, ahead) / kx, most: b.x + back / kx, room: rooms(w, l, u, f.y), floor: clamp(280 + (f.y + high - 14 - (f.y - (b.y - 280) * ky)) / ky, 320, 445) };
}
// From where to where its middle can be, column by column, along a row that is free: `BODY` away from the floor and from the ceiling, or halfway when they are too close.
const BODY = 34, COL = 16;
const band = (w, x, y) => { const a = y - tall(w, x, y, -1) + BODY, b = y + tall(w, x, y, 1) - BODY; return a < b ? [a, b] : [(a + b) / 2, (a + b) / 2]; };
function rooms(w, x0, x1, y) { const raw = []; for (let x = x0; x < x1 + COL; x += COL) raw.push(band(w, x, y)); const near = i => raw.slice(max(0, i - 2), i + 3); return { x0, cols: raw.map((_, i) => { const a = max(...near(i).map(q => q[0])), b = min(...near(i).map(q => q[1])); return a < b ? [a, b] : [(a + b) / 2, (a + b) / 2]; }) }; }
function between({ x0, cols }, x) { const u = clamp((x - x0) / COL, 0, cols.length - 1), i = min(cols.length - 1, u | 0), j = min(cols.length - 1, i + 1), k = u - i; return [0, 1].map(n => cols[i][n] + (cols[j][n] - cols[i][n]) * k); }
const tall = (w, x, y, way, most = 190) => { for (let d = 0; d < most; d += 6) if (solidAt(w, x, y + way * d)) return d; return most; };
// Out of the wall that its dance has left it in.
function free(w, f) { if (!boxHits(w, f.x, f.y, 14, 12)) return; for (let r = 12; r < 260; r += 12) for (let i = 0; i < 16; i++) { const a = i * .3927, x = f.x + cos(a) * r, y = f.y + sin(a) * r; if (!boxHits(w, x, y, 14, 12)) { f.x = x; f.y = y; return; } } }

// The bosses in pieces. Their bodies stop every shot: each one can only be hurt where, and when, its own rule says.
//   Bastion IX: its reactor, from between its two gates while they are open. Quebranta: a rock that splits; its last pieces join again. Systole: the crystal of its brow, by surviving its bite and, inside a shelter, its ray.
//   Vespera: the real one of three. Boreal: only the ice of the ceiling hurts it. Caldera: its burning vertebra, from the tail to the head. Dionaea: three flowers asleep at once.
//   Meridian: the seals of both arms, and then the core. The Red Admiral: it makes arms; clear one whole and hit the place it grew from. The Wasp Queen: whoever feeds her. The Trench: its lure, against the current; later, only from its stomach.
// Poses and joints come from the author's kit. They are written looking to the left, in units from the middle of the body, and mirrored when it looks to the right.
import { MODULAR } from '../data/rigs.js';
import { RIG } from '../data/rig-frames.js';
import { FOES, RISE } from '../data/index.js';
import { arena, boxHits, slide, MID, TILE } from './world.js';
import { swallow } from './belly.js';
import { arriving } from './entrance.js';
import { go, call, shelter, debris, openGates, covered, dropCover } from './acts.js';
import { spawn, emit, aim, bullet, clamp, phase, hurt, maul, caught, fell } from './game.js';
const { sin, cos, PI, atan2, hypot, min, max, abs, sign, floor } = Math, TAU = PI * 2, ease = v => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); }, polar = (p, l, a) => ({ x: p.x + l * cos(a), y: p.y + l * sin(a) });
export const isRig = f => !!FOES[f.kind].rig;
export const nodesOf = f => Object.values(f.nodes || {}).filter(n => !n.gone);

// ── The bench where each pose is put together ──────────────────────────────────────────────
// `local` to the body: x grows towards its tail. World: mirrored by where it looks.
// One that leans has all of it turned `f.roll` around `f.hub`, a point of its body.
const lean = (p, c, a) => { const x = p.x - c.x, y = p.y - c.y, s = sin(a), k = cos(a); return { x: c.x + x * k - y * s, y: c.y + x * s + y * k }; };
const out = (f, p) => { const q = f.roll ? lean(p, f.hub, f.roll) : p; return { x: f.x - f.dir * q.x, y: f.y + q.y }; }, into = (f, p) => { const q = { x: (f.x - p.x) * f.dir, y: p.y - f.y }; return f.roll ? lean(q, f.hub, -f.roll) : q; }, angle = (f, a) => f.dir > 0 ? PI - a : a;
function bench(g, f, dt) {
  const P = RIG[f.kind].pieces, d = MODULAR[f.kind], m = f.m, shapes = f.shapes = [], hull = f.hull = [], walls = f.walls = []; f.marks = [];
  const k = (key, size) => size ? size / max(P[key].w, P[key].h) : P[key].k;
  const b = {
    P, d, m, dt, me: into(f, g.player), out: p => out(f, p), P0: g.player, fury: 1 + .16 * ((f.phase || 1) - 1),
    // A piece: where its pivot is, how long its longest side is (or as large as it can be), its angle.
    put(key, p, size, a = 0, alpha = 1, o) { shapes.push({ key, x: p.x, y: p.y, k: k(key, size), a, alpha, ...o }); }, raw(key, p, scale, a = 0, alpha = 1, o) { shapes.push({ key, x: p.x, y: p.y, k: scale, a, alpha, ...o }); },
    // A link from one point to another, by its two joints.
    link(key, p, q, end = P[key].end || P[key].tip, o) { const [x, y] = P[key].at, u = end[0] - x, v = end[1] - y; shapes.push({ key, x: p.x, y: p.y, k: hypot(q.x - p.x, q.y - p.y) / hypot(u, v), a: atan2(q.y - p.y, q.x - p.x) - atan2(v, u), alpha: 1, ...o }); },
    // A point of a picture, once it is placed.
    spot(key, p, s, a, [x, y]) { const dx = (x - P[key].at[0]) * s, dy = (y - P[key].at[1]) * s; return { x: p.x + dx * cos(a) - dy * sin(a), y: p.y + dx * sin(a) + dy * cos(a) }; },
    // A mouth: skull and jaw share their hinge. Gives the tip, and its scale and turn.
    maw(p, s, open, tilt = 0) { const M = RIG[f.kind].mouth, z = clamp(open, 0, 1), a = M.closed.map((v, i) => tilt + v + z * (M.open[i] - v)); b.raw('jaw', p, s * M.scale[1], a[1]); b.raw('skull', p, s, a[0]); const w = s * P.skull.w; return { tip: polar(p, w * .73, PI + tilt), w, a: a[0] }; },
    body(p, r, bite = 0) { hull.push({ ...out(f, p), r, bite }); }, wall(p, r) { walls.push({ ...out(f, p), r }); },
    fire(p, n, step, v, look = 'ember', r = 4, a0) { const w = out(f, p), a = a0 ?? atan2(g.player.y - w.y, g.player.x - w.x); for (let i = 0; i < n; i++) bullet(g, w.x, w.y, a + (i - (n - 1) / 2) * step, v * b.fury, r, look); f.lit = { ...w, t: f.t }; },
    burst(p, n, v, look = 'ember', gap = 0) { const w = out(f, p), hole = floor(g.rng() * n), t = g.rng(); for (let i = 0; i < n; i++) if (!gap || (i - hole + n) % n >= gap) bullet(g, w.x, w.y, t + i / n * TAU, v, 4, look); },
    // A place that can be hit. `feeds`: what it loses, the boss loses. Gives true in the step in which it breaks.
    node(id, p, r, share, o = {}) { const w = o.world ? p : out(f, p); let n = f.nodes[id]; if (n?.gone) { bleed(f, n); delete f.nodes[id]; return true; } if (!n) { n = f.nodes[id] = spawn(g, 'node', w.x, w.y, { plain: true, of: f.id, region: f.region }); n.hp = n.maxHp = n.seen = f.maxHp * share; } n.x = w.x; n.y = w.y; n.r = r; n.feeds = !!o.feeds; n.shy = !!o.shy; n.closed = !!o.closed; n.dull = o.dull || 0; n.look = o.look || ''; bleed(f, n); return false; },
    drop(id) { const n = f.nodes[id]; if (n) { bleed(f, n); n.gone = true; delete f.nodes[id]; } }, has: id => !!f.nodes[id] && !f.nodes[id].gone,
    // A clock with a name: true every so many seconds.
    every(id, s) { if ((m[id] = (m[id] ?? s * .6) - dt * b.fury) > 0) return false; m[id] = s; return true; },
    bite: (share = d.maul) => maul(g, share, f.kind),
  };
  return b;
}
// What a weak point has lost since the last time goes to the boss.
function bleed(f, n) { const now = max(0, n.hp), d = n.seen - now; n.seen = now; if (n.feeds && d > 0) f.hp -= d; }
const heal = (f, n) => { f.hp = min(f.maxHp, f.hp + f.maxHp * n); }, exposed = (g, f) => emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y });
// Its hall. While it is on its way in, the walls do not stop it.
const room = f => { const a = arena(f.region); return f.enter > 0 ? { ...a, x0: a.x0 - 999, x1: a.x1 + 999 } : a; };
// It keeps in front of the ship, inside its arena, and turns at once when the ship has passed it.
function stalk(g, f, b, y = 0, w = 190) {
  const p = g.player, a = room(f), d = b.d, ahead = (p.x - f.x) * f.dir; if (ahead < -70 && (f.turning = (f.turning || 0) + b.dt) > .45) { f.dir *= -1; f.turning = 0; emit(g, 'jump', { x: f.x, y: f.y }); } else if (ahead > 0) f.turning = 0;
  go(f, clamp(p.x - f.dir * d.far, a.x0 + w, a.x1 - w), clamp((d.level ? a.y0 + (a.y1 - a.y0) * d.level : f.y + sign(p.y - f.y - y) * max(0, abs(p.y - f.y - y) - d.loose)) + sin(f.t * 1.3) * 22, a.y0 + 150, a.y1 - 150), d.v * 2, b.dt); f.x = clamp(f.x, a.x0 + w, a.x1 - w);
}

// ── Each one ───────────────────────────────────────────────────────────────────────────────
// `m` is its memory.
// Where the Admiral makes its arms, by layers: `under` come out from behind the hull, the others in front of it. Mount in its picture, and to which side each one curls.
const DECK = [{ at: [900, 880], side: 1 }, { at: [260, 500], side: -1, under: true }, { at: [440, 850], side: 1 }, { at: [950, 400], side: -1, under: true }, { at: [1230, 890], side: 1, under: true }];
// How much each link has to turn for `n` links of length `l` to span a distance.
const bow = (n, l, D) => { if (n < 2 || D >= n * l * .999) return 0; let a = 0, z = min(6 / n, 2.4); for (let i = 0; i < 18; i++) { const t = (a + z) / 2; if (l * abs(sin(n * t / 2)) / sin(t / 2) > D) a = t; else z = t; } return (a + z) / 2; };
// How two gates shut, `v` seconds after their time: first they rise a little, then they fall at once, and on meeting they bounce. Gives what is left of the opening and what is added to it.
function shutting(d, v) {
  const [up, high] = d.lift, [long, hop] = d.bounce; if (v <= 0) return [1, 0]; if (v < up) return [1, high * sin(PI / 2 * v / up)]; const u = (v - up) / d.slam; if (u < 1) return [1 - u * u, high * (1 - u * u)]; const w = (v - up - d.slam) / long; if (w >= 1) return [0, 0]; return [0, w < .62 ? hop * sin(PI * w / .62) : hop / 2 * sin(PI * (w - .62) / .38)];
}
const THINK = {
  // Two armoured gates in front of a reactor. What is fired from outside them barely hurts it, and whoever is there when they shut is crushed.
  bastion(g, f, m, b) {
    const { P, d } = b, s = P.body.k, Z = d.laser, extra = m.long && !m.feint ? Z.on : 0, t0 = d.open[0], t1 = d.open[1] + extra; m.t = (m.t ?? 0) + b.dt; if (m.t >= d.cycle + extra) { m.t -= d.cycle + extra; m.feint = f.phase > 1 && (m.odd = !m.odd); m.long = f.phase > 2 && m.mid > .4; m.spent = m.caught = false; m.dip = 0; }
    // From just before they open until they are shut it stays where it is, and so does the gap: it has to be possible to get in.
    m.still = m.t > t0 - d.brace && m.t < t1 + d.lift[0] + d.slam + d.bounce[0]; if (!m.still) { stalk(g, f, b, 52, 235); m.sway = (m.sway || 0) + b.dt; }
    // From its second phase on, every other time it only half shuts, and opens again: whoever stays has more time.
    if (m.feint && m.t > t1) { m.feint = false; m.dip = d.dip; m.t = t1 - d.more; } m.dip = max(0, (m.dip || 0) - b.dt); const u = m.t, [shut, more] = shutting(d, u - t1), k = ease((u - t0 + .6) / .6) * shut * (1 - .52 * sin(PI * m.dip / d.dip)), o = b.spot('body', { x: 0, y: 0 }, s, 0, P.body.socket), x = -196, half = d.travel * k + more;
    // In its last phase, before they shut for good, a laser as wide as the gap comes out of the reactor and crosses the whole screen. All of it turns with the laser, slowly, to one side, any of the two, and comes back; then they shut.
    // So the light is always right between the gates: they are put with the reactor in their middle beforehand, while they are shut (`m.mid`).
    const near = t1 - u, last = extra && u > t0 && shut > 0 && near < Z.on + Z.warn, v = clamp(1 - near / Z.on, 0, 1), swing = min(1, 2.08 * min(v, 1 - v)); if (last && !m.lase) { emit(g, 'warn'); m.side = g.rng() < .5 ? -1 : 1; } if (last && near < Z.on && m.lase !== 2) emit(g, 'ray'); m.lase = last ? near < Z.on ? 2 : 1 : 0;
    if (!m.still) m.mid = f.phase > 2 ? min(1, (m.mid || 0) + b.dt) : 0; const gap = o.y + 34 * sin(m.sway * 1.1) * (1 - ease(m.mid)); f.hub = o; f.roll = last ? m.side * Z.turn * PI / 180 * (swing - .05 * sin(TAU * swing)) : 0; b.me = into(f, g.player); const me = b.me;
    const guns = [{ x, y: gap - half - 118 }, { x, y: gap + half + 118 }]; for (const q of guns) b.put('truss', { x: x / 2 - 4, y: q.y });
    b.raw('body', { x: 0, y: 0 }, s); m.eye = clamp((m.eye || 0) + (k > .4 && u < t1 && !m.spent ? 4 : -7) * b.dt, 0, 1); f.eye = ease(m.eye); b.put('core', o, 0, f.t * .44, 1, { split: 13 * f.eye }); b.put('port', o, 0, 0, 1, { split: 5 * f.eye }); b.body({ x: 20, y: -20 }, 118); b.body({ x: 40, y: 70 }, 80);
    // Between the gates and the reactor: where it can really be hurt, and where they crush.
    const left = t1 - u, within = me.x > x - 34 && me.x < o.x + 30 && abs(me.y - gap) < d.travel + 12, open = k > .4 && !m.spent; m.gate = { x, gap, half, u, left, open, within, hot: open && !m.dip ? clamp(1 - left / (t1 - t0), 0, 1) : 0 }; f.gate = m.gate;
    [-1, 1].forEach((q, i) => { b.put('door', { x, y: gap + q * half }, 0, q < 0 ? 0 : PI); for (let n = 0; n < 4; n++) b.wall({ x, y: gap + q * (half + 28 + n * 50) }, 34); const gun = guns[i], a = atan2(gun.y - me.y, gun.x - me.x); b.put('weapon', gun, 0, a); b.put('port', gun, 58); m['tip' + i] = b.spot('weapon', gun, P.weapon.k, a, P.weapon.muzzles[floor(m.t * 2) % 2]); });
    if (open) { if (b.node('core', o, 40, d.share, { feeds: true, look: 'hot', dull: within ? 0 : d.outside })) { m.spent = true; m.t = max(m.t, t1 - (extra ? Z.on + Z.warn : d.grace)); m.feint = false; b.burst(o, 16, 110, 'ember', 4); } } else b.drop('core');
    // The reactor beats faster and faster until they shut.
    if (open && (m.beat = (m.beat || 0) - b.dt) <= 0) { m.beat = .85 - .68 * m.gate.hot; const w = b.out(o); emit(g, 'beat', { x: w.x, y: w.y, k: m.gate.hot }); f.thump = f.t; }
    // `ray.a`: its turn, seen from the reactor.
    m.gate.ray = last ? { on: left < Z.on, u: clamp((Z.on + Z.warn - left) / Z.warn, 0, 1), x: o.x, y: o.y, a: -f.roll, h: half + 14, long: Z.long } : null;
    if (m.gate.ray?.on) { const along = o.x - me.x, off = me.y - o.y; if (along > -20 && along < Z.long && abs(off) < half + 10 && maul(g, d.maul, f.kind)) { if (me.x > x - 60) Object.assign(g.player, b.out({ x: x - 70, y: gap })); g.player.kx = f.dir * 160; g.player.ky = (off < 0 ? -1 : 1) * 520; } }
    if (f.roll) for (const q of f.shapes) { Object.assign(q, lean(q, o, f.roll)); q.a += f.roll; }
    if (u > t1 && shut <= 0 && !m.slam) { m.slam = true; const w = b.out({ x, y: gap }); emit(g, 'clank', { x: w.x, y: w.y }); } if (u < t1) m.slam = false;
    if (u > t1 && k < .3 && !m.caught && within) { m.caught = true; const w = b.out({ x: x - 70, y: gap }); if (caught(g, f.kind)) { g.player.x = w.x; g.player.kx = f.dir * 620; g.player.ky = 0; } }
    if (b.every('gun', k > .3 ? 2.1 : 1.35)) b.fire(m['tip' + (m.n = (m.n || 0) + 1) % 2], 1 + (f.phase > 1), .16, 150); if (f.phase > 1 && k > .9 && !m.shot) { m.shot = true; b.fire(o, 3 + f.phase * 2, .15, 118, 'veil'); } if (u < .3) m.shot = false;
  },
  // A refinery inside a rock. It splits in two, and each half in two; the last pieces look for each other and join again.
  quebranta(g, f, m, b) {
    const { d } = b, a = room(f), R = [80, 62, 40]; m.rocks ??= [{ id: 'r1', k: 0, x: f.x, y: f.y, vx: f.dir * d.speed[0], vy: d.speed[0] * .7, spin: 0 }]; m.turn = (m.turn || 0) + b.dt * .7;
    const born = []; for (const o of m.rocks) {
      const r = R[o.k]; o.x += o.vx * b.fury * b.dt; o.y += o.vy * b.fury * b.dt; o.spin += b.dt * (.2 + .4 * o.k) * sign(o.vx); if (o.x < a.x0 + r) o.vx = abs(o.vx); if (o.x > a.x1 - r) o.vx = -abs(o.vx); if (o.y < a.y0 + r) o.vy = abs(o.vy); if (o.y > a.y1 - r) o.vy = -abs(o.vy);
      if (abs(o.x - g.player.x) > 560) o.vx = abs(o.vx) * sign(g.player.x - o.x); if (abs(o.y - g.player.y) > 330) o.vy = abs(o.vy) * sign(g.player.y - o.y); // it does not go away from the ship
      f.shapes.push({ key: ['factory', 'rock', 'chunk'][o.k], x: o.x, y: o.y, k: [.5, .5, .32][o.k], a: o.spin * (o.k ? 1 : .25), alpha: 1, free: true }, { key: o.k > 1 ? 'ore' : 'core', x: o.x, y: o.y, k: [.3, .26, .2][o.k], a: -o.spin, alpha: 1, free: true }); f.hull.push({ x: o.x, y: o.y, r: r - 8, bite: d.maul * [1, .85, .6][o.k] });
      if (!o.k) for (let i = 0; i < 6; i++) { const q = polar(o, 128, m.turn + i / 6 * TAU); f.shapes.push({ key: 'chunk', ...q, k: .2, a: i + m.turn * 2, alpha: 1, free: true }); f.walls.push({ ...q, r: 25 }); }
      if (b.node(o.id, o, r, d.share[o.k], { feeds: true, world: true, look: 'rock' })) { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 30 - o.k * 9, kind: f.kind }); if (o.k < 2) for (const q of [-1, 1]) { const v = d.speed[o.k + 1]; born.push({ id: o.id + (q > 0 ? 'b' : 'a'), mum: o.id, k: o.k + 1, x: clamp(o.x + q * 42, a.x0 + 60, a.x1 - 60), y: clamp(o.y + q * 46, a.y0 + 60, a.y1 - 60), vx: q * v * .75, vy: q * v * .66, spin: q, age: 0 }); } if (!o.k) for (let i = 0; i < 12; i++) bullet(g, o.x, o.y, i / 12 * TAU, 105, 5); }
    }
    m.rocks = m.rocks.filter(o => !o.gone).concat(born);
    // Two small pieces of the same rock that live too long are a rock again.
    for (const o of m.rocks) if (o.k === 2 && (o.age += b.dt) > d.mend) { const q = m.rocks.find(n => n !== o && n.mum === o.mum && n.age > d.mend - 1); if (!q) { continue; } const D = hypot(q.x - o.x, q.y - o.y) || 1; for (const [i, n] of [[1, o], [-1, q]]) { n.vx = i * (q.x - o.x) / D * 190; n.vy = i * (q.y - o.y) / D * 190; } if (D < 60) { b.drop(o.id); b.drop(q.id); o.gone = q.gone = true; m.again = (m.again || 0) + 1; heal(f, d.share[1]); m.rocks.push({ id: o.mum + '*' + m.again, k: 1, x: o.x, y: o.y, vx: d.speed[1] * .7, vy: d.speed[1] * .6, spin: 0 }); emit(g, 'mended', { x: o.x, y: o.y }); } break; }
    m.rocks = m.rocks.filter(o => !o.gone); if (m.rocks.length) { const o = m.rocks[0]; f.x = o.x; f.y = o.y; f.dir = sign(g.player.x - f.x) || f.dir; if (b.every('fire', 1.7)) { const q = m.rocks[floor(g.rng() * m.rocks.length)], w = atan2(g.player.y - q.y, g.player.x - q.x); for (let i = -1; i < 2; i++) bullet(g, q.x, q.y, w + i * .4, 100, 5); } }
  },
  // A skull that follows the ship. It opens its jaws, marks its way and lunges. After each bite that fails it is tired.
  // It hangs from chains that cross the floor, the ceiling and the flesh behind it. It bites; and by turns it drinks from the chains and sweeps everything with a ray, from the floor to the ceiling.
  sistole(g, f, m, b) {
    const { P, d } = b, s = P.skull.k, a = arena(f.region), p = g.player, W = f.wall ??= -f.dir || 1, back = W > 0 ? a.x1 : a.x0, home = back - W * d.home; f.dir = -W; m.s ??= 'prowl'; m.t = (m.t || 0) + b.dt * (m.s === 'tired' || m.s === 'sweep' ? 1 : b.fury); f.band = f.sweep = null; let open = .3 + .25 * sin(f.t * 2.4), tilt = .1 * sin(f.t * 1.7), charge = 0;
    const next = s_ => { m.s = s_; m.t = 0; }, rest = () => { m.spent = false; exposed(g, f); next('tired'); };
    if (m.s === 'prowl') { go(f, W > 0 ? clamp(p.x + d.far, back - d.reach, home) : clamp(p.x - d.far, home, back + d.reach), clamp(p.y - 10, MID * TILE - 190, MID * TILE + 190) + 18 * sin(f.t * 1.3), d.v * 2.6, b.dt); if (b.every('fire', 1.5)) b.fire({ x: -150, y: 30 }, 5, .24, 122, 'veil', 5); if (m.t > d.prowl) { if (m.ray = !m.ray) { next('gape'); emit(g, 'warn'); } else { next('charge'); m.twice = false; m.spots = null; b.drop('gem'); emit(g, 'breath', { x: f.x, y: f.y }); } } }
    else if (m.s === 'gape') { open = 1; tilt = 0; f.y += clamp(p.y - 20 - f.y, -80 * b.dt, 80 * b.dt); f.x += W * 26 * b.dt; f.band = { dir: f.dir, u: min(1, m.t / .85), y: f.y, len: 760 }; if (m.t > .85) { next('lunge'); emit(g, 'lash'); } }
    else if (m.s === 'lunge') { open = m.t < .42 ? 1 : 0; tilt = 0; f.x = clamp(f.x + f.dir * 900 * b.dt, a.x0 + 150, a.x1 - 150); if (m.t > .62) { if (f.phase > 2 && !m.twice) { m.twice = true; next('gape'); } else { m.twice = false; rest(); } } }
    else if (m.s === 'tired') { open = .12; tilt = .2; f.y += 14 * sin(f.t * 5) * b.dt; if (m.t > 2.8) next('prowl'); }
    else {
      // Drinking: the light runs along the chains to its mouth while debris falls and makes shelters. Then the ray, and in its last phase also the way back.
      go(f, home, MID * TILE, 330, b.dt, 4); const T = d.ray; if (m.s === 'charge') { f.busy = true; charge = clamp(m.t / (T.fall + T.load), 0, 1); open = .2 + .8 * charge; tilt = (.05 + .1 * charge) * sin(f.t * 40) * charge - .97 * ease((charge - .6) / .3); if (m.t > .3 && !m.spots) m.spots = debris(g, f, back - W * (d.home + 190), T); if (m.t > T.fall && m.spots?.length && !g.cover) g.cover = { t: 0, list: m.spots.map(([x, y]) => shelter(g, f, x, y, f.dir)) }; if (m.t >= T.fall + T.load) { next('sweep'); m.up = true; m.hit = false; g.bullets.length = 0; emit(g, 'inferno', { x: f.x, y: f.y }); } }
      else { charge = 1; open = 1; }
      if (g.cover) { g.cover.t += b.dt; openGates(g, b.dt); } g.bullets.length = min(g.bullets.length, 24);
      const u = m.s === 'sweep' ? clamp(m.t / T.burn, 0, 1) : 0, k = m.up === false ? 1 - u : u, local = -PI / 2 + PI * k; if (m.s === 'sweep') tilt = local * .62; const throat = polar({ x: 40, y: 0 }, 14, PI + tilt), w = b.out(throat), A = f.dir > 0 ? -local : PI + local, c = cos(A), n = sin(A);
      // It ends where it meets the rock.
      const len = min(c > .001 ? (a.x1 + 14 - w.x) / c : c < -.001 ? (a.x0 - 14 - w.x) / c : 1e9, n > .001 ? (a.y1 + 14 - w.y) / n : n < -.001 ? (a.y0 - 14 - w.y) / n : 1e9); f.sweep = { ...w, a: A, len, on: m.s === 'sweep', u: charge, up: m.up !== false, dir: f.dir };
      if (m.s === 'sweep') { const dx = p.x - w.x, dy = p.y - w.y, along = dx * c + dy * n; if (!m.hit && along > -10 && along < len + 20 && abs(dy * c - dx * n) < T.half && !covered(g)) m.hit = b.bite(T.share); if (u >= 1) { if (f.phase > 2 && m.up) { m.up = false; m.t = 0; m.hit = false; emit(g, 'inferno', { x: f.x, y: f.y }); } else { m.up = true; f.busy = false; dropCover(g); rest(); } } }
    }
    // Nobody goes behind it: what it hangs from pushes the ship out.
    const line = m.s === 'lunge' || m.s === 'tired' || m.s === 'gape' ? home : f.x + f.dir * (f.sweep ? 80 : 0), past = (p.x - line) * W; if (past > 0 && !(f.enter > 0)) { const x = p.x - W * min(past, 320 * b.dt); if (!boxHits(g.world, x, p.y, 15, 7)) p.x = x; }
    // The chains. First the ones behind, smaller and in the dark, which sink into the flesh; then the two that cross the arena.
    const L = P.upper.k * 195, chain = (from, to, size, o) => { const A0 = b.out(from), dx = to.x - A0.x, dy = to.y - A0.y, D = hypot(dx, dy), N = max(1, Math.ceil(D / (L * size))), path = [A0]; let q = from; for (let i = 1; i <= N; i++) { const v = i / N, h = 13 * sin(f.t * 1.8 + i * .9 + to.y) * sin(v * PI) + (o.sag || 0) * sin(v * PI), z = { x: A0.x + dx * v - dy / D * h, y: A0.y + dy * v + dx / D * h }, e = into(f, z); b.link('upper', q, e, undefined, o); q = e; path.push(z); } f.lines.push({ path, size }); }; f.lines = []; f.charge = charge;
    const lean = clamp((p.x - f.x) * .03, -16, 16); for (const [y, end, size, sag] of [[-52, -.86, .72, 30], [44, .8, .72, -26], [-34, -.42, .82, -20], [30, .36, .82, 24]]) chain({ x: 58 + lean * f.dir, y }, { x: back + W * 190, y: MID * TILE + end * (a.y1 - a.y0) / 2 }, size, { dim: true, sag });
    for (const q of [-1, 1]) chain({ x: 26, y: q * 24 }, { x: f.x + (home + W * 60 - f.x) * .8, y: MID * TILE + q * 860 }, 1, { sag: 22 * q });
    const { tip, a: turn } = b.maw({ x: 40, y: 0 }, s, open, tilt), o = b.spot('skull', { x: 40, y: 0 }, s, turn, P.skull.crystal); f.bone = { ...o, a: turn + P.skull.axis }; b.body({ x: 0, y: -6 }, 66); b.body({ x: -62, y: 8 }, 48); b.body(tip, 40, m.s === 'lunge' ? d.maul : 0);
    // The crystal can always be reached, but between two attacks it only gives so much.
    if (m.s === 'charge' || m.s === 'sweep') b.drop('gem'); else if (!m.spent) { if (b.node('gem', o, 27, d.share, { feeds: true, look: 'red' })) { m.spent = true; b.fire(o, 7, .3, 130, 'veil', 5); } } else b.drop('gem');
  },
  // Three moths and only one of flesh: the one with the round pink crystal. Shots on a reflection come back.
  vespera(g, f, m, b) {
    const { d } = b; stalk(g, f, b, 0, 230); m.t = (m.t ?? 0) + b.dt * b.fury; const n = floor(m.t / d.round); if (n !== m.n) { if (m.n != null && !m.hurt) { m.wrath = .5; } m.n = n; m.hurt = m.spent = false; let r; do r = floor(g.rng() * 3); while (r === m.real); m.real = r; m.swap = .45; b.drop('real'); emit(g, 'jump', { x: f.x, y: f.y }); } m.swap = max(0, (m.swap || 0) - b.dt); m.glare = max(0, (m.glare || 0) - b.dt);
    for (let j = 0; j < 3; j++) {
      const p = { x: 70 * sin(j * 2.094 + f.t * .84) - (j === 1 ? 60 : -40), y: (j - 1) * 172 + 24 * sin(f.t * 2.3 + j) }, a = .27 + .24 * sin(f.t * 5 + j), real = j === m.real, alpha = (real ? 1 : .8) * (1 - m.swap * 1.6); b.put('wingL', { x: p.x - 14, y: p.y }, 0, -a, alpha); b.put('wingR', { x: p.x + 14, y: p.y }, 0, a, alpha); b.put('thorax', p, 0, 0, alpha); const o = { x: p.x, y: p.y - 26 }; b.put(real ? 'core' : 'prism', o, 0, 0, alpha); b.body(p, 32);
      if (m.swap > 0) { b.drop('m' + j); continue; }
      if (real) { b.drop('m' + j); if (!m.spent && b.node('real', o, 28, d.share, { feeds: true, look: 'pink' })) { m.spent = true; b.burst(o, 14, 115, 'veil', 4); } if (f.nodes.real && f.nodes.real.hp < f.nodes.real.maxHp) m.hurt = true; if (b.every('fire', 1.4)) b.fire(o, 3, .26, 138, 'veil'); }
      else { b.node('m' + j, o, 30, 1, { shy: true, look: 'glass' }); const q = f.nodes['m' + j]; if (q?.struck && m.glare <= 0) { m.glare = .8; b.fire(o, 3 + f.phase, .17, 190, 'veil', 5); emit(g, 'block', { x: q.x, y: q.y }); } if (q) q.struck = false; if (m.wrath > 0) b.burst(o, 10, 105, 'veil', 3); }
    }
    m.wrath = 0;
  },
  // A serpent of ice with no wound to open. What hurts it hangs over its back: three icicles, held by a crystal each.
  boreal(g, f, m, b) {
    const { d } = b, S = RIG.boreal.spine, Z = .9, a = room(f); m.ice ??= [0, 1, 2].map(() => ({ fall: 0, v: 0, cool: 1.2, spent: false })); m.hit = (m.hit ?? 9) + b.dt; m.rush = max(0, (m.rush || 0) - b.dt); f.band = null;
    if (m.lunge == null) stalk(g, f, b, 40, 300); const t = f.t * b.fury, w = TAU * t / S.period, fore = m.lunge > .75 && m.lunge < 1.35 ? ease((m.lunge - .75) / .22) * (1 - ease((m.lunge - 1.05) / .3)) : 0;
    // The curve of the back, and the plates shared out along its length.
    const at = u => { const late = m.hit - abs((m.at ?? .5) - u) * .74, recoil = late < 0 ? 0 : Math.exp(-late * 4) * sin(late * 11) * 44, x0 = -286 + 40 * cos(w) - 230 * fore; return { x: x0 + (258 + 16 * sin(w) - x0) * u, y: S.amplitude * Z * sin(w - u * S.wave) * (.85 + .15 * u) * (1 - fore * (1 - u)) + 13 * cos(w + u * 5) + recoil + (m.aim || 0) * fore * (1 - u), u }; };
    const line = [{ ...at(0), d: 0 }]; for (let k = 1; k <= 60; k++) { const p = at(k / 60), q = line[k - 1]; p.d = q.d + hypot(p.x - q.x, p.y - q.y); line.push(p); } const whole = S.widths.reduce((x, y) => x + y, 0), parts = []; let used = 0, n = 1;
    for (let j = 0; j <= S.pieces.length; j++) { const at_ = line[60].d * used / whole; while (n < 60 && line[n].d < at_) n++; const p = line[n - 1], q = line[n], c = at((n - 1 + clamp((at_ - p.d) / (q.d - p.d || 1), 0, 1)) / 60), y = at(c.u - .032), z = at(c.u + .032), size = (S.widths[j] || S.tip) * Z; parts.push({ ...c, a: atan2(z.y - y.y, z.x - y.x), size, key: S.pieces[j] || 'spear', r: j === S.pieces.length ? 22 : size * (S.pieces[j] === 'ring' ? .26 : .34) }); used += S.widths[j] || 0; }
    for (let j = parts.length - 1; j >= 0; j--) { const p = parts[j]; b.put(p.key, p, p.size, p.a * (p.key === 'spear' ? .69 : .86)); b.body(p, p.r); }
    // The head bites when it has been hurt, or when it gets tired of waiting.
    const h = parts[0]; if (m.lunge == null && (m.wait = (m.wait ?? 6) - b.dt * b.fury) <= 0) { m.lunge = 0; emit(g, 'warn'); } if (m.lunge != null) { m.lunge += b.dt * b.fury; if (m.lunge < .7) { m.aim = clamp(b.me.y - h.y, -190, 190); f.marks.push({ line: true, ...b.out(h), a: angle(f, atan2(m.aim, -260)), len: 330 }); } if (m.lunge > .75 && !m.roar) { m.roar = true; emit(g, 'lash'); } if (m.lunge > 1.5) { m.lunge = null; m.roar = false; m.wait = 5.5; } }
    const { tip } = b.maw({ x: h.x - 12, y: h.y + 2 }, .46, m.lunge != null ? 1 : .2 + .5 * (.5 + .5 * sin(f.t * 3)), h.a * .28); b.body(tip, 42, m.lunge > .75 && m.lunge < 1.3 ? d.maul : 0); if (m.lunge == null && m.hit > .8 && b.every('fire', 1.7)) { if (b.me.x < h.x + 40) b.fire(tip, 5, .22, 132, 'veil', 4); else { const q = parts.reduce((x, y) => abs(y.x - b.me.x) < abs(x.x - b.me.x) ? y : x); b.fire(q, 5, .26, 128, 'veil', 4); } } // over its back, its plates fire
    const top = [-262, -234, -280], X = [-150, 10, 170]; m.ice.forEach((c, j) => {
      c.cool -= b.dt; if (c.spent || c.cool > 0) return; const p = { x: X[j], y: top[j] + c.fall }; b.put('ice', p, 0, .018 * cos(f.t * 4 + j)); if (!c.v) { b.put('core', p); if (b.node('ice' + j, p, 30, d.hook, { look: 'ice' })) { c.v = 150; emit(g, 'crumble', b.out(p)); } return; }
      c.v += 760 * b.dt; c.fall += c.v * b.dt; const low = { x: p.x, y: p.y + 84 }, w_ = b.out(low), back = parts.find(q => hypot(q.x - low.x, q.y - low.y) < q.r + 14); if (hypot(w_.x - g.player.x, w_.y - g.player.y) < 24) b.bite(.25);
      if (back) { c.spent = true; f.hp -= f.maxHp * d.share; f.flash = .3; m.hit = 0; m.at = back.u; m.wait = min(m.wait ?? 9, 1.4); emit(g, 'crack', { ...w_ }); emit(g, 'boom', { ...w_, r: 26, kind: f.kind }); for (const o of m.ice) o.cool = max(o.cool, 2.8); for (let q = 0; q < 3; q++) b.drop('ice' + q); } else if (p.y > 300) { c.v = c.fall = 0; c.cool = 2.3; }
    }); if (m.ice.every(c => c.spent)) m.ice.forEach((c, j) => Object.assign(c, { spent: false, fall: 0, v: 0, cool: 2.4 + j * .4 }));
    f.head = b.out(tip); void a;
  },
  // A serpent of slag that hunts the ship round the arena. One vertebra burns; the next one lights when it breaks. It stops to breathe fire.
  caldera(g, f, m, b) {
    const { d } = b, a = room(f), p = g.player, N = 9, GAP = 58; m.a ??= f.dir > 0 ? 0 : PI; m.left ??= 6; m.trail ??= Array.from({ length: 140 }, (_, i) => ({ x: f.x - cos(m.a) * i * 5, y: f.y - sin(m.a) * i * 5 })); m.wait = (m.wait ?? 4) - b.dt * b.fury; f.band = null;
    const want = atan2(p.y - f.y + 120 * sin(f.t * .8), p.x - f.x), turn = v => { const q = atan2(sin(want - m.a), cos(want - m.a)); m.a += clamp(q, -v * b.dt, v * b.dt); }; let v = d.v * (1 + (6 - m.left) * .07), jaw = .35 + .3 * sin(f.t * 4.2);
    if (m.wait <= 0 && m.fire == null && hypot(p.x - f.x, p.y - f.y) < 430) { m.fire = 0; emit(g, 'warn'); }
    if (m.fire != null) { m.fire += b.dt; jaw = 1; v *= .22; if (m.fire < 1) turn(2.4); else turn(.55); f.flame = { t: m.fire, a: m.a, len: 330, half: .27, on: m.fire > 1.05 }; if (m.fire > 1.05) { const q = atan2(sin(atan2(p.y - f.y, p.x - f.x) - m.a), cos(atan2(p.y - f.y, p.x - f.x) - m.a)), D = hypot(p.x - f.x, p.y - f.y); if (D < 345 && D > 40 && abs(q) < .25) b.bite(); if (!m.roar) { m.roar = true; emit(g, 'ray'); } } if (m.fire > 2.6) { m.fire = null; m.roar = false; f.flame = null; m.wait = d.every; } } else turn(1.5);
    f.x = clamp(f.x + cos(m.a) * v * b.fury * b.dt, a.x0 + 60, a.x1 - 60); f.y = clamp(f.y + sin(m.a) * v * b.fury * b.dt, a.y0 + 60, a.y1 - 60); f.dir = cos(m.a) >= 0 ? 1 : -1; const l = m.trail[0]; if (hypot(f.x - l.x, f.y - l.y) >= 5) { m.trail.unshift({ x: f.x, y: f.y }); m.trail.length = 140; }
    const spot = i => m.trail[min(139, floor(26 / 5 + i * GAP / 5))], over = f.dir > 0; let hot = null; m.hush = max(0, (m.hush || 0) - b.dt);
    for (let i = N - 1; i >= 0; i--) { const q = spot(i), r = m.trail[min(139, floor(26 / 5 + i * GAP / 5) + 4)], back = atan2(r.y - q.y, r.x - q.x); f.shapes.push({ key: 'scale', x: q.x, y: q.y, k: (138 - i * 6) / 324, a: back + sin(f.t + i) * .25, alpha: 1, free: true }); f.hull.push({ x: q.x, y: q.y, r: 42 - i * 2, bite: 0 }); if (i === m.left + 1) hot = q; }
    f.shapes.push({ key: 'jaw', ...jawOf(f, jaw)[1] }, { key: 'skull', ...jawOf(f, jaw)[0] }); f.hull.push({ x: f.x + cos(m.a) * 62, y: f.y + sin(m.a) * 62, r: 40, bite: 0 }); void over;
    if (hot && m.hush <= 0) { f.shapes.push({ key: 'core', ...hot, k: .32, a: f.t * 2, alpha: 1, free: true }); if (b.node('v' + m.left, hot, 40, d.share, { feeds: true, world: true, look: 'hot' })) { m.left--; m.hush = 1.3; f.hp = min(f.hp, f.maxHp * m.left * d.share); emit(g, 'boom', { ...hot, r: 26, kind: f.kind }); for (let i = 0; i < 12; i++) bullet(g, hot.x, hot.y, i / 12 * TAU, 105, 5); } }
    if (m.fire == null && b.every('spit', 1.1)) bullet(g, f.x + cos(m.a) * 80, f.y + sin(m.a) * 80, aim(g, f) + .2 * sin(f.t), 140, 5);
  },
  // A bud with three mouths. Each flower that shuts sleeps for a while: with the three asleep the bud opens.
  dionea(g, f, m, b) {
    const { P, d, me } = b; stalk(g, f, b, 0, 110); m.sleep ??= [0, 0, 0]; m.open = max(0, (m.open || 0) - b.dt);
    for (let j = 0; j < 3; j++) {
      const was = m.sleep[j]; if (was > 0 && m.open <= 0) { m.sleep[j] = max(0, was - b.dt); if (!m.sleep[j]) emit(g, 'mended', { x: f.x, y: f.y }); } const asleep = m.sleep[j] > 0; m['snap' + j] = max(0, (m['snap' + j] || 0) - b.dt);
      const reach = (m['snap' + j] > 0 && m['snap' + j] < .55 ? 1 : 0), long = 232 + 34 * cos(f.t * 1.3 + j * 2) + 90 * reach, to = { x: -long, y: (j - 1) * 150 + 30 * sin(f.t * 1.6 + j) }; if (!asleep) to.y += clamp(me.y - to.y, -70, 70) * (m['snap' + j] > 0 ? 1 : .5); const e = m['e' + j] ||= { ...to }; e.x += (to.x - e.x) * min(1, b.dt * 7); e.y += (to.y - e.y) * min(1, b.dt * 4);
      let q = { x: 0, y: 0 }; for (let n = 1; n <= 4; n++) { const u = n / 4, p = { x: e.x * u, y: e.y * u + 16 * sin(f.t * 1.6 + j + n) * sin(u * PI) }; b.link('upper', q, p); q = p; }
      if (asleep) { const late = m.sleep[j] < 2.4 && m.open <= 0; b.put('bud', q, 96 + (late ? 8 * abs(sin(f.t * 9)) : 0), late ? .16 * sin(f.t * 34) : 0); // it trembles when it is about to wake up
        b.body(q, 24); continue; }
      const { tip } = b.maw(q, .4, m['snap' + j] > 0 ? (reach ? .1 : 1) : .5 + .5 * sin(f.t * 3 + j), .11 * sin(f.t + j)); b.put('core', q); b.body(tip, 30, reach ? d.maul : 0); b.body(q, 26, reach ? d.maul : 0); if (b.node('h' + j, q, 32, d.head, { look: 'green' })) { m.sleep[j] = d.sleep; if (m.sleep.every(v => v > 0)) { m.open = d.open; m.spent = false; exposed(g, f); } } if (m['snap' + j] <= 0 && hypot(me.x - tip.x, me.y - tip.y) < 135 && b.every('snap', 1.2)) { m['snap' + j] = 1.15; emit(g, 'warn'); }
    }
    const wide = m.open > 0 && !m.spent; b.put('bud', { x: 0, y: 0 }, 0, wide ? .05 * sin(f.t * 30) : 0); b.body({ x: 6, y: 6 }, 58); if (wide) { b.put('core', { x: 0, y: 0 }, 88, f.t); if (b.node('root', { x: 0, y: 0 }, 50, d.share, { feeds: true, look: 'green' })) m.open = 0; if (m.open <= .02) { b.drop('root'); m.spent = true; m.open = 0; m.sleep = [1.6, 1.6, 1.6]; b.burst({ x: 0, y: 0 }, 22, 108, 'ember', 5); } } else { b.drop('root'); }
    const awake = [0, 1, 2].filter(j => !(m.sleep[j] > 0)); if (awake.length && b.every('seed', 1.6)) b.fire(m['e' + awake[floor(g.rng() * awake.length)]], 3, .4, 100, 'ember', 5); void P;
  },
  // A mask with two long arms. One marks the ship, launches and drags it in; the seals of both keep the core shut.
  meridiano(g, f, m, b) {
    const { P, d, me } = b, s = P.body.k * .98; stalk(g, f, b, 0, 190); m.t = (m.t ?? 0) + b.dt * b.fury; m.arms ??= [1, 1]; const u = m.t % d.cycle, turn = floor(m.t / d.cycle), o = b.spot('body', { x: 0, y: 0 }, s, 0, P.body.socket); b.raw('body', { x: 0, y: 0 }, s); b.body({ x: 0, y: 0 }, 118);
    if (u < 1.55 || !m.lock) m.lock = { x: g.player.x, y: g.player.y }; const lock = into(f, m.lock), charge = ease((u - .78) / .78), launch = ease((u - 1.7) / .6), back = ease((u - 3.4) / 1.4); let active = turn % 2; if (!m.arms[active]) active = 1 - active; if (m.arms[active] && u > .7 && u < 2.4) f.marks.push({ lock: true, ...m.lock, u: min(1, (u - .7) / 1), hot: u > 1.55 });
    for (let j = 0; j < 2; j++) {
      const q = j ? 1 : -1, root = polar(o, 86, q * (1.59 + .42 * sin(m.t * .52))); b.put('port', root, 58); if (!m.arms[j]) continue; let ext = (.18 * charge + .82 * launch) * (1 - back); if (j !== active) ext *= .3; const base = { x: -215 + 24 * cos(m.t * 1.7 + j), y: q * 128 + 36 * sin(m.t * 1.42 + j) }, end = { x: base.x + (lock.x + 14 - base.x) * ext, y: base.y + (lock.y - base.y) * ext }; if (f.grip?.arm === j) { end.x = me.x + 10; end.y = me.y; }
      const wrist = { x: end.x + 84, y: end.y }; let was = root, seal; for (let n = 1; n <= 6; n++) { const w = n / 6, bow = sin(PI * w), to = { x: (1 - w) * root.x + w * wrist.x, y: root.y + (wrist.y - root.y) * w + bow * (q * (74 - 58 * ext) + 22 * cos(m.t * 2 + w * 4 + j)) }; b.link(n % 2 ? 'upper' : 'forearm', was, to); was = to; if (n === 3) seal = to; } b.link('weapon', wrist, end); b.put('joint', seal);
      if (!(m.rest > 0) && b.node('seal' + j, seal, 30, d.seal, { look: 'gold' })) { m.arms[j] = 0; if (f.grip?.arm === j) f.grip = null; if (!m.arms[1 - j]) { m.open = d.open; m.spent = false; m.lid = 0; exposed(g, f); } }
      if (j === active && u > 1.95 && u < 2.9 && !f.grip && m.held !== turn && hypot(end.x - me.x, end.y - me.y) < 40 && g.player.inv <= .3) { m.held = turn; f.grip = { arm: j, t: 0, free: 0 }; emit(g, 'warn'); }
    }
    hold(g, f, b, o); core(g, f, m, b, o, 36, () => { m.arms = [1, 1]; }); if (b.every('sun', m.open > 0 ? 1.7 : 2.2)) b.burst(o, 12, 104, 'ember', 3);
  },
  // Her workers bring her food from both ends of the arena. Each one that arrives mends her; each one that falls starves her.
  vespa(g, f, m, b) {
    const { P, d } = b, Z = .78, s = P.thorax.k * .82, a = room(f); m.bees ??= []; m.t = (m.t || 0) + b.dt; f.band = null; m.wait = (m.wait ?? 6) - b.dt * b.fury;
    if (m.dash == null) { stalk(g, f, b, 90 * sin(f.t * 1.1), 190); if (m.wait <= 0) { m.dash = 0; emit(g, 'warn'); } } else { m.dash += b.dt * b.fury; if (m.dash < .85) { f.y += clamp(g.player.y - f.y, -90 * b.dt, 90 * b.dt); if (sign(g.player.x - f.x) !== f.dir) f.dir *= -1; f.band = { dir: f.dir, u: min(1, m.dash / .85), y: f.y }; } else { if (!m.roar) { m.roar = true; emit(g, 'lash'); } f.x += f.dir * 600 * b.dt; if (m.dash > 1.65 || f.x < a.x0 + 150 || f.x > a.x1 - 150) { m.dash = null; m.roar = false; m.wait = 6.2; f.x = clamp(f.x, a.x0 + 150, a.x1 - 150); } } }
    const rush = m.dash > .85, tilt = .09 * sin(f.t * 2.6), at = q => b.spot('thorax', { x: 0, y: 0 }, s, tilt, P.thorax[q]), hinge = at('wingHinge'), waist = at('waist'), neck = at('neck'); neck.x -= 12;
    b.put('wing', hinge, 188 * Z, -.48 + .38 * sin(f.t * 19), .7); b.put('abdomen', waist, 0, (rush ? -.1 : .32) + .1 * sin(f.t * 2)); b.raw('thorax', { x: 0, y: 0 }, s, tilt); b.put('wing', hinge, 0, .12 + .38 * sin(f.t * 19 + .65)); const { tip } = b.maw(neck, .32, .5 + .5 * sin(5 * f.t), .1); b.body({ x: 0, y: 6 }, 52); b.body({ x: 96, y: 36 }, 52); b.body(tip, 34, rush ? d.maul : 0);
    if (b.every('hive', d.every) && m.bees.length < 7) { const q = m.bees.length % 2 ? 1 : -1, x = g.player.x + (g.rng() < .5 ? -1 : 1) * (g.view.w + 30); m.bees.push({ id: 'bee' + (m.n = (m.n || 0) + 1), x: clamp(x, a.x0 + 20, a.x1 - 20), y: clamp(f.y + q * (110 + g.rng() * 150), a.y0 + 40, a.y1 - 40), s: g.rng() * 6 }); }
    for (const o of m.bees) { const k = atan2(f.y - o.y, f.x - o.x); o.x += cos(k) * 92 * b.fury * b.dt; o.y += (sin(k) * 92 + 46 * cos(f.t * 2.4 + o.s)) * b.dt; f.shapes.push({ key: 'bee', x: o.x, y: o.y, k: .2, a: 0, alpha: 1, free: true, face: cos(k) > 0 ? 1 : -1 });
      if (b.node(o.id, o, 27, d.bee, { world: true, look: 'amber' })) { o.gone = true; f.hp -= f.maxHp * d.share; f.flash = .15; } else if (hypot(f.x - o.x, f.y - o.y) < 56) { o.gone = true; b.drop(o.id); heal(f, d.share); emit(g, 'fed', { x: f.x, y: f.y }); b.burst({ x: 0, y: 0 }, 10, 110, 'ember', 3); } }
    m.bees = m.bees.filter(o => !o.gone); if (m.dash == null && b.every('fire', 1.5)) b.fire(tip, 2 + f.phase, .3, 136);
  },
  // A fish of the deep. In its first phase its lure opens and everything is dragged into its mouth, shots too.
  // From the second on it lets jellyfish out. The dead ones stay afloat, and when none is left alive it opens its mouth and swallows them to mend. The ship goes with them, whatever it does, and that costs it nothing: the fight goes on inside, since nothing hurts it from outside. Only when its stomach has thrown the ship out is it knocked out, with its light in the open; when it wakes up, all of it again.
  fosa(g, f, m, b) {
    const { P, d } = b, s = P.skull.k, late = f.phase > 1, was = m.choke || 0, out = (m.choke = max(0, was - b.dt)) > 0, full = (m.full = max(0, (m.full || 0) - b.dt)) > 0, p = g.player, a0 = room(f); m.t = out ? 0 : (m.t ?? 0) + b.dt * b.fury; const u = m.t % d.cycle; m.gasp = max(0, (m.gasp || 0) - b.dt);
    if (!out && !late && u < .5) m.spent = false; if (out) { f.y = clamp(f.y + (14 + 26 * sin(f.t * 1.4)) * b.dt, a0.y0 + 120, a0.y1 - 120); f.x += 5 * sin(f.t * 23) * b.dt * 6; } else stalk(g, f, b, 0, 215);
    const feast = late && !out && m.s === 'feast', want = out ? .5 + .05 * sin(f.t * 3) : feast ? 1 : m.gasp > 0 ? .5 : 0; m.z = (m.z || 0) + clamp(want - (m.z || 0), -2.4 * b.dt, 2.4 * b.dt); const z = late || out ? m.z : m.z = ease((u - .92) / .7) * (1 - ease((u - 3.96) / .68)) * (full ? 0 : 1); m.lid = clamp((m.lid || 0) + (out ? 3 : -3) * b.dt, 0, 1); const lid = late || out ? m.lid : z, tilt = (m.sag = (m.sag || 0) + ((out ? .2 : 0) - (m.sag || 0)) * min(1, b.dt * 4)); f.out = out;
    b.put('tail', { x: 118, y: 0 }, 0, .1 * sin(f.t * 2) * (out ? .4 : 1) - tilt); const { tip, a } = b.maw({ x: 48, y: 0 }, s, z, -tilt), o = b.spot('skull', { x: 48, y: 0 }, s, a, P.skull.bulb), eye = b.spot('skull', { x: 48, y: 0 }, s, a, P.skull.eye); for (const q of [-1, 1]) b.put(q > 0 ? 'shellR' : 'shellL', { x: o.x + q * (24 * sin(lid * 1.14) - .4), y: o.y - 24 * (1 - cos(lid * 1.14)) }, 0, -q * lid * 1.14); b.body({ x: 20, y: 0 }, 72); b.body({ x: 110, y: 0 }, 56);
    const mouth = { x: -62, y: 26 }, w = b.out(mouth), k = out || !late && full || late && !feast ? 0 : clamp((z - .5) / .4, 0, 1), dx = w.x - p.x, dy = w.y - p.y, D = hypot(dx, dy) || 1; f.sink = { ...w, k }; f.lure = { ...b.out(o), z: lid }; f.eye = b.out(eye);
    // Its jellyfish. The ones that get lost far away come out again.
    f.dead ??= []; for (const q of f.dead) { q.t += b.dt; q.vx *= 1 - b.dt; q.vy *= 1 - b.dt; q.x = clamp(q.x + q.vx * b.dt, a0.x0 + 30, a0.x1 - 30); q.y = clamp(q.y + (q.vy + 5 * sin(q.t * 1.3 + q.seed)) * b.dt, a0.y0 + 30, a0.y1 - 30); }
    if (late && !out) {
      f.call = 7; if (m.s !== 'brood' && m.s !== 'feast') { m.s = 'brood'; m.left = d.brood.n[f.phase - 1]; m.next = d.brood.first; m.brood = []; }
      for (const o of m.brood) if (o.gone) { if (abs(o.x - p.x) > g.view.w * 1.7 || abs(o.y - p.y) > g.view.h * 1.7) m.left++; else f.dead.push({ x: o.x, y: o.y, vx: (o.x - p.x) * .15, vy: (o.y - p.y) * .15, t: 0, seed: o.id, dir: o.dir }); } m.brood = m.brood.filter(o => !o.gone);
      if (m.s === 'brood') { if (m.left > 0 && (m.next -= b.dt) <= 0) { m.left--; m.next = d.brood.every; m.gasp = .35; m.brood.push(spawn(g, 'krill', w.x + f.dir * 10, w.y + (g.rng() - .5) * 30, { plain: true, called: f.id, wait: 1.6 })); emit(g, 'burst', { x: w.x, y: w.y, r: 14, look: 'violet' }); } if (!m.left && !m.brood.length) { m.s = 'feast'; m.at = 0; } }
      else { m.at += b.dt; for (const q of f.dead) if (z > .6) { const e = hypot(w.x - q.x, w.y - q.y) || 1, v = 90 + m.at * 150; q.vx += ((w.x - q.x) / e * v - q.vx) * min(1, b.dt * 3); q.vy += ((w.y - q.y) / e * v - q.vy) * min(1, b.dt * 3); if (e < 34 || m.at > d.feast + 2) { q.gone = true; const had = f.hp; heal(f, d.heal); m.fed = (m.fed || 0) + (f.hp - had) / f.maxHp; emit(g, 'fed', { x: w.x, y: w.y }); } } f.dead = f.dead.filter(q => !q.gone); }
    }
    if (k > 0) { const v = d.pull * k * (1 + .3 * Math.exp(-D / 150)), spin = .2; f.drag = [(dx - dy * spin) / D * v, (dy + dx * spin) / D * v]; for (const q of g.bullets) { const e = hypot(w.x - q.x, w.y - q.y) || 1; q.vx += (w.x - q.x) / e * 60 * k * b.dt; q.vy += (w.y - q.y) / e * 60 * k * b.dt; } if (feast) devour(g, f, w, m.at, b.dt); else if (D < 52) swallow(g, f); } else f.drag = null;
    if (k > .3 && !m.told) { m.told = true; emit(g, 'gravity'); } if (k <= 0) m.told = false; const open = lid > .6 && !m.spent && (out || !late); if (open) { if (b.node('lure', o, 26, d.share, { feeds: true, look: 'amber' })) { m.spent = true; m.choke = min(m.choke, .9); } } else b.drop('lure'); if (z < .3 && !out && b.every('fire', 1)) b.fire(tip, 3 + f.phase, .28, 118, 'veil', 5);
  },
  // A shipyard at war: it makes arms and lengthens them, link by link, until they reach the ship. Each one is cut from its claw backwards; once it is gone, the place it grew from lies open.
  almirante(g, f, m, b) {
    const { P, d } = b, s = P.body.k, loc = q => b.spot('body', { x: 0, y: 0 }, s, 0, q), o = loc(P.body.socket), Y = d.yard; stalk(g, f, b, 30, 250); m.t = (m.t ?? 0) + b.dt * b.fury; m.arms ??= DECK.map((_, j) => ({ s: j < 2 ? 'grow' : 'shut', n: j < 2 ? 3 : 0, t: 0, wait: 0 }));
    const busy = m.arms.filter(a => a.s !== 'shut').length, slide = clamp((-b.me.x - d.far) * .05, -13, 13); let reach = false, open = 0;
    // A new one, wherever there is room.
    if (busy < Y.arms[(f.phase || 1) - 1] && (m.next = (m.next ?? Y.next) - b.dt * b.fury) <= 0) { const free = m.arms.filter(a => a.s === 'shut' && a.wait <= 0); if (free.length) { m.next = Y.next; Object.assign(free[floor(g.rng() * free.length)], { s: 'grow', n: 1, t: 0, tip: null, born: 0 }); } }
    const arm = j => {
      const D = DECK[j], a = m.arms[j], at = loc(D.at), q0 = { x: at.x + slide * (D.under ? 1 : -.5), y: at.y }, look = n => D.under && n < a.n * .55 ? { dim: true } : undefined; a.wait = max(0, a.wait - b.dt); a.at = q0; b.put('port', q0, 62, 0, 1, D.under ? { dim: true } : undefined); if (a.s !== 'grow') return;
      const k = f.nodes['link' + j]; if (k && k.hp < (a.hp ?? 1e9)) a.stall = .9; a.hp = k?.hp; a.stall = max(0, (a.stall || 0) - b.dt); // while it is being hit, it does not grow
      if (!(a.stall > 0) && (a.t += b.dt * b.fury) > Y.link && a.n < Y.most) { a.t = 0; a.n++; a.born = 0; } a.born = min(1, (a.born ?? 1) + b.dt / .7);
      // Its claw goes after the ship as far as it can, slowly; the links fold to fit.
      const l = Y.size, long = l * (a.n - 1 + a.born), dx = b.me.x - q0.x, dy = b.me.y - q0.y + (j - 2) * 14 * sin(f.t * .9 + j), away = hypot(dx, dy) || 1, near = long + 70 > away, want = min(long * .985, max(60, away - 66)), to = { x: q0.x + dx / away * want, y: q0.y + dy / away * want + 12 * sin(f.t * 1.5 + j * 2) }; a.tip ??= { x: q0.x - 40, y: q0.y }; const ex = to.x - a.tip.x, ey = to.y - a.tip.y, e = hypot(ex, ey) || 1, v = min(e, Y.v * b.fury * b.dt); a.tip.x += ex / e * v; a.tip.y += ey / e * v;
      const cx = a.tip.x - q0.x, cy = a.tip.y - q0.y, D0 = clamp(hypot(cx, cy), 20, long), ln = long / a.n, th = bow(a.n, ln, D0) * D.side; let q = q0, w = atan2(cy, cx) + (a.n - 1) * th / 2; for (let n = 0; n < a.n; n++) { const z = polar(q, ln, w); b.link(n % 2 ? 'forearm' : 'upper', q, z, undefined, look(n)); if (n) b.put('joint', q, 46, w, 1, look(n)); q = z; w -= th; }
      const claw = polar(q, 96, atan2(b.me.y - q.y, b.me.x - q.x)); b.link('weapon', q, claw); b.put('joint', q); b.body(claw, 28, d.maul); b.body(q, 20, d.maul); if (near) { reach = true; if (!a.told) { a.told = true; emit(g, 'warn'); } } else a.told = false;
      if (b.node('link' + j, q, 34, d.link, { look: 'red' })) { const w0 = b.out(q); emit(g, 'boom', { x: w0.x, y: w0.y, r: 14, kind: f.kind }); a.n--; a.t = -.4; a.born = 1; a.tip = { x: q0.x + (a.tip.x - q0.x) * .8, y: q0.y + (a.tip.y - q0.y) * .8 }; if (a.n < 1) { a.s = 'open'; a.t = 0; exposed(g, f); } }
    };
    m.arms.forEach((a, j) => { if (DECK[j].under) arm(j); }); b.raw('body', { x: 0, y: 0 }, s); b.body({ x: -150, y: 30 }, 82); b.body({ x: 0, y: 40 }, 100); b.body({ x: 140, y: 20 }, 95); b.put('core', o, 0, m.t * .4); b.put('port', o); for (const q of [-1, 1]) b.put(q < 0 ? 'lockL' : 'lockR', o); m.arms.forEach((a, j) => { if (!DECK[j].under) arm(j); });
    // An arm fully cleared: where it was made is open, for a while.
    m.arms.forEach((a, j) => { if (a.s !== 'open') return; open++; a.t += b.dt; b.put('core', a.at, 58, f.t * 2); b.put('port', a.at, 70); const done = b.node('yard' + j, a.at, 36, d.share, { feeds: true, look: 'hot' }); if (done) { a.s = 'shut'; a.wait = Y.rest; const w = b.out(a.at); emit(g, 'boom', { x: w.x, y: w.y, r: 26, kind: f.kind }); b.burst(a.at, 14, 108, 'ember', 4); } else if (a.t > d.open) { b.drop('yard' + j); Object.assign(a, { s: 'grow', n: 1, t: 0, born: 0, tip: null }); } });
    // The guns, one after another; and every so often the whole deck at once, along four marked lines.
    if ((m.side = (m.side ?? 7) - b.dt * b.fury) <= 0) { m.side = 7.5; const y = g.player.y; for (const q of [-84, -28, 28, 84]) g.lashes.push({ y: y + q, h: 9, t: 0, warn: 1.1, life: 1.6, x: f.x + f.dir * 200, dir: f.dir, look: 'gold' }); emit(g, 'warn'); } if (b.every('gun', .7)) { const q = loc(P.body.muzzles[m.n = ((m.n ?? 0) + 1) % 4]); m.n === 3 ? b.fire(q, 3, .19, 128, 'ember', 5) : b.fire(q, 1, 0, 150, 'ember', 5); }
    if (b.me.y > 125 && abs(b.me.x) < 230 && b.every('keel', .9)) b.fire({ x: b.me.x, y: 118 }, 3, .34, 112, 'ember', 5); // nobody rests under its keel
  },
};
// The feast of The Trench. Its breath grows until no engine is enough, nothing hurts the ship on the way, and no wall keeps it out.
const FEAST = { v: 110, more: 150, sure: 3.2 };
function devour(g, f, w, at, dt) {
  const p = g.player, dx = w.x - p.x, dy = w.y - p.y, D = hypot(dx, dy) || 1, go = min(D, (FEAST.v + FEAST.more * at + hypot(p.vx, p.vy) * min(1, at)) * dt), x = dx / D * go, y = dy / D * go; p.inv = max(p.inv, .25); if (at > FEAST.sure) { p.x += x; p.y += y; } else slide(g.world, p, x, y, 15, 7); if (!f.dead.length && hypot(w.x - p.x, w.y - p.y) < 52) swallow(g, f, true); // the last one in
}
// The skull and the jaw of a serpent that turns every way: upside down when it goes to the right, so that its brow is always up.
function jawOf(f, z) { const M = RIG[f.kind].mouth, P = RIG[f.kind].pieces, s = P.skull.k * .92, right = f.dir > 0, a0 = right ? f.m.a : f.m.a - PI, turn = M.closed.map((v, i) => v + z * (M.open[i] - v)), o = i => ({ x: f.x, y: f.y, k: s * M.scale[i], a: a0 + (right ? -turn[i] : turn[i]), alpha: 1, free: true, face: right ? 1 : -1 }); return [o(0), o(1)]; }
// The core behind two locks: it opens when both arms are gone, gives so much and shuts again with new arms.
function core(g, f, m, b, o, r, again) {
  m.rest = max(0, (m.rest || 0) - b.dt); // the new arms take a while to have their seals
  m.open = max(0, (m.open || 0) - b.dt); m.lid = clamp((m.lid || 0) + (m.open > 0 ? b.dt : -b.dt) / .5, 0, 1); b.put('core', o, 0, f.t * .6); b.put('port', o); for (const q of [-1, 1]) b.put(q < 0 ? 'lockL' : 'lockR', { x: o.x + q * m.lid * r * 1.5, y: o.y }, 0, 0);
  if (m.open > 0 && m.lid > .8) { if (b.node('core', o, r + 6, b.d.share, { feeds: true, look: 'hot' })) m.open = 0; } if (m.open <= 0 && m.arms.every(v => !v)) { b.drop('core'); m.rest = 2.6; again(); b.burst(o, 20, 112, 'ember', 5); }
}
// Caught by a claw: it drags the ship to its body. Steering the other way frees it; if not, it crushes.
function hold(g, f, b, o) {
  const h = f.grip; if (!h) return; const p = g.player, to = b.out(o), dx = p.x - to.x, dy = p.y - to.y, D = hypot(dx, dy) || 1, [ix, iy] = g.steer || [0, 0]; h.t += b.dt; f.drag = [-dx / D * 118, -dy / D * 118]; if ((ix * dx + iy * dy) / D > .4) h.free += b.dt; if (h.free > .6) { f.grip = f.drag = null; emit(g, 'freed', { x: p.x, y: p.y }); } else if (h.t > 1.7) { f.grip = f.drag = null; b.bite(); }
}

// ── One step ───────────────────────────────────────────────────────────────────────────────
export function stepRig(g, f, dt) {
  f.nodes ||= {}; f.m ||= {}; const d = MODULAR[f.kind]; phase(g, f); const come = arriving(g, f, dt), whole = f.hp; if (come) { for (const o of f.m.rocks || []) { o.x = f.x; o.y = f.y; } f.m.swap = 0; }
  const b = bench(g, f, come ? 0 : dt); // on its way its pose is put together, but its clocks do not run
  f.drag = null; THINK[f.kind](g, f, f.m, b); for (const n of Object.values(f.nodes)) if (!n.gone && come) { n.hp = n.maxHp; n.seen = n.hp; } if (come) f.hp = whole;
  if (f.hp <= f.maxHp * 1e-6) { for (const id of Object.keys(f.nodes)) b.drop(id); f.hp = 0; g.pull = 0; dropCover(g); fell(g, f); return; }
  if (come) return; for (const h of f.hull) if (h.bite && hypot(h.x - g.player.x, h.y - g.player.y) < h.r + 6) maul(g, h.bite, f.kind);
  for (const w of f.walls) if (hypot(w.x - g.player.x, w.y - g.player.y) < w.r + 4) { hurt(g, FOES[f.kind].dmg * RISE.blow(g.threat), f.kind); break; }
  if (d.wave && !f.busy && g.spawnWait < 1e6 && (f.call = (f.call ?? 7) - dt) <= 0) { f.call = d.wave.every * (g.foes.some(o => o.called === f.id && !o.gone) ? .6 : 1); call(g, f); }
}
// A shot against the body: it goes on only if it flies towards something that can be hit.
export const heads = (f, q) => { const v = hypot(q.vx, q.vy) || 1, x = q.vx / v, y = q.vy / v; return q.target?.of === f.id || nodesOf(f).some(n => { if (n.shy) return false; const dx = n.x - q.x, dy = n.y - q.y; return dx * x + dy * y > -n.r && abs(dx * y - dy * x) < n.r + (q.r || 0); }); };
export const walled = (f, q) => f.walls?.some(w => (w.x - q.x) ** 2 + (w.y - q.y) ** 2 < (w.r + (q.r || 0)) ** 2);
// Where to aim: the nearest place that can be hurt.
export const rigAim = (g, f) => { const list = nodesOf(f).filter(n => !n.shy), p = g.player; return list.length ? list.reduce((a, o) => hypot(o.x - p.x, o.y - p.y) < hypot(a.x - p.x, a.y - p.y) ? o : a) : f; };

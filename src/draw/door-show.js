// The doors of a region: two columns that come out of the walls and a barrier between them, and what opens them. The rules are in rules/doors.js.
import { DOORS, DOOR } from '../data/index.js';
import { TILE, solidAt } from '../rules/world.js';
import { bring } from './pictures.js';
const LAMP = { gold: [1.8, 1.2, .35], green: [.5, 1.6, .8], rose: [1.9, .5, .4], cyan: [.4, 1.3, 1.8] };
export function createDoorShow({ A, Nn, E, S, energy, ring, line, lamp, sprite, puff, X, Y, on, turned }) {
  const W = 46, H = W * 186 / 92; // the column at its own size
  // The room of a boss: the gates of Bastion IX, one from above and one from below. They shut with a blow and slide back into the wall.
  // They go under the ground, as the author asked: `ground` paints it again over them, without the walls behind.
  let gate = null; const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], LEAF = 142;
  // Where the wall ends on the side of the room, by the gap, above and below it: the ground is not the same in each region, and nothing of the gates may stick out.
  const face = (w, d) => Math.min(...[-1, 1].flatMap(s => [.5, 1.5, 2.5].map(n => { const y = d.y + s * (d.long / 2 + n * TILE); let x = d.x - TILE / 2; while (x < d.x + TILE && solidAt(w, x, y)) x += TILE; return x - TILE / 2; }))) - 5;
  function gates(w_, d, time, moving, ground) {
    if (!gate) { gate = {}; bring('giants/gate').then(p => { gate = p; }, e => console.error(e)); }
    if (!(d.seal || d.gone > 0) || !gate.a || !on(d.x, d.y, d.long)) return; const u = d.seal ? d.shut ** 3 : d.gone ** 2, half = d.long / 2, k = LEAF / gate.a.height, w = gate.a.width * k, cx = face(w_, d) - w / 2, x = X(cx), y = Y(d.y), more = TILE * 3;
    for (const [c, l] of LAYERS) for (const s of [-1, 1]) { c.save(); c.beginPath(); c.rect(x - w / 2 - 4, y - half - more, w + 8, half * 2 + more * 2); c.clip(); c.translate(x, y + s * (1 - u) * (half + TILE)); c.scale(k, -s * k); c.imageSmoothingQuality = 'high'; c.drawImage(gate[l], -gate.a.width / 2, -gate.a.height); c.restore(); }
    ground(Math.floor((cx - w / 2) / TILE) - 1, Math.round((d.y - half - more) / TILE) - 1, Math.ceil(w / TILE) + 3, Math.round((half + more) * 2 / TILE) + 2);
    lamp(d.x, d.y, 210, [.75, .85, .95], .55); if (u === 1) lamp(d.x, d.y, 150, LAMP.cyan, .5 + .2 * Math.sin(time * 3)); else if (moving) for (const s of [-1, 1]) puff({ look: 'smoke', x: cx + (Math.random() - .5) * w, y: d.y + s * (1 - u) * half, r: 5 + Math.random() * 5, life: .5 });
  }
  function door(d, time, moving) {
    if (d.seal || d.gone > 0 || d.lair) return;
    if (!on(d.x, d.y, d.long)) return; const { tone, c } = DOORS[d.kind], a = d.flat ? 0 : -Math.PI / 2, ends = d.long / 2, back = d.u * d.u * (3 - 2 * d.u) * (H + 20), [ux, uy] = d.flat ? [0, 1] : [1, 0], at = s => [X(d.x) + ux * s, Y(d.y) + uy * s];
    if (d.u < 1) { const tip = ends - H * .8 + 10; for (const [side, art] of [[-1, 'column'], [1, 'column2']]) { const [x, y] = at(side * (ends - H * .3 + back)); turned(S.piece(art), x, y, W, H, a, false, side > 0); }
      if (!d.open) { const b = time * 3, long = Math.max(tip, 16); for (let k = 0; k < 3; k++) { let [px, py] = at(-long); E.globalAlpha = .55 + .35 * Math.sin(b * 2 + k * 2); for (let s = -long; s <= long; s += 9) { const q = Math.sin(s * .13 + b * (k + 2)) * 5 + Math.sin(s * .31 - b * 4 + k) * 2.4, [x, y] = at(s), nx = x + uy * q, ny = y + ux * q; line(E, px, py, nx, ny, k ? c : '#ffffff', k ? 2.2 : 1.1); px = nx; py = ny; } } E.globalAlpha = 1; for (const s of [-long, long]) { const [x, y] = at(s); energy.burst(tone, x, y, 15 + Math.sin(time * 7) * 3, time * 3, .9); } energy.burst(tone, X(d.x), Y(d.y), 20 + Math.sin(time * 5) * 4, -time * 2, .7); }
      else if (moving) for (let i = 0; i < 2; i++) puff({ look: 'spark', c, x: d.x + ux * (Math.random() - .5) * d.long, y: d.y + uy * (Math.random() - .5) * d.long, vx: (Math.random() - .5) * 160, vy: (Math.random() - .5) * 160, life: .4 }); }
    lamp(d.x, d.y, 170, LAMP[tone], d.open ? .35 * (1 - d.u) + .1 : .9);
  }
  return { under(g, time, moving, ground) { for (const d of g.world.doors) if ((d.kind === 'arena' || d.lair) && d.region === g.here) gates(g.world, d, time, moving, ground); }, over(g, time, moving) {
    for (const d of g.world.doors) if (d.region === g.here) door(d, time, moving);
    for (const o of g.items) {
      if ((o.kind === 'pass' || o.kind === 'clearance') && on(o.x, o.y)) { const x = X(o.x), y = Y(o.y) + Math.sin(time * 3) * 3; energy.burst('gold', x, y, 26 + Math.sin(time * 5) * 4, time, .6); sprite(S.pass, 0, x, y, 1); const u = time * .7 % 1; ring(x, y, 18 + u * 30, '#ffc24a', 1.8, 0, 1, 1, 1 - u); lamp(o.x, o.y, 130, LAMP.gold); }
      if (o.kind === 'console' && on(o.x, o.y, 130)) { const x = X(o.x), y = Y(o.y), c = o.lit ? '#5fdcff' : '#7dffb0'; sprite(S.console, 0, x, y, 1); energy.burst(o.lit ? 'cyan' : 'green', x, y + 2, 13 + Math.sin(time * 6) * 2, time * 2, .8); if (!o.lit) { ring(x, y, DOOR.reach, c, 1.4, 0, 1, 1, o.near ? .8 : .35); if (o.charge) ring(x, y, DOOR.reach - 6, c, 4, 0, o.charge); } lamp(o.x, o.y, 110, o.lit ? LAMP.cyan : LAMP.green); }
    }
    // The pass on board.
    if (g.pass === g.here && g.world.doors.some(d => d.kind === 'pass' && !d.open && d.region === g.here)) { const p = g.player, x = X(p.x) - p.dir * 30, y = Y(p.y) - 22 + Math.sin(time * 4) * 2; sprite(S.pass, 0, x, y, 1, 0, .7); energy.burst('gold', x, y, 11, time, .5); }
  } };
}

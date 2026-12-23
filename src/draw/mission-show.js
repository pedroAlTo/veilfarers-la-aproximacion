// The pieces of the missions, the lost ships and what is carried. The rules are in rules/missions.js.
import { RELAY, MAST, PROBE } from '../rules/missions.js';
import { INK } from './pixel.js';
const OWN = ['relay', 'capsule', 'shuttle', 'mast', 'probe', 'bomb', 'hulk', 'cache', 'core'];
export const isPiece = o => OWN.includes(o.kind);
export function createMissionShow({ A, Nn, E, S, energy, ring, line, disc, box, block, lamp, sprite, puff, X, Y, on }) {
  // A circle on the ground: how far it reaches and how much is done.
  const area = (x, y, R, c, done, time) => { ring(x, y, R, c, 1.5, 0, 1, 1, .55); for (let i = 0; i < 12; i++) { const a = i / 12 + time * .03; ring(x, y, R, c, 3, a % 1, a % 1 + .03); } if (done > .005) { ring(x, y, R - 5, c, 4, 0, done); E.globalAlpha = .07; disc(E, x, y, R, c); E.globalAlpha = 1; } };
  const waves = (x, y, c, time, r = 60) => { for (let i = 0; i < 3; i++) { const u = (time * .7 + i / 3) % 1; ring(x, y, u * r, c, 1.5, 0, 1, 1, .7 - u * .7); } }, life = (x, y, u, c) => { block(x - 27, y, 54, 6, INK); block(x - 26, y + 1, 52 * Math.max(0, u), 4, c); };
  const SHOW = {
    relay(o, x, y, { time }) { const c = o.lit ? '#5fdcff' : o.near ? '#7dffb0' : '#ffcf6a'; sprite(S.beacon, 0, x, y, 1); block(x - 3, y - 15, 6, 6, c); if (!o.lit) area(x, y, RELAY.reach, c, o.charge, time); if (o.near && !o.lit) waves(x, y - 12, c, time); lamp(o.x, o.y - 10, 140, o.lit ? [.35, 1.1, 1.5] : o.near ? [.5, 1.5, .8] : [1.4, 1, .4]); },
    capsule(o, x, y, { time }) { sprite(S.capsule, 0, x, y + Math.sin(time * 3) * 2, 1); const u = time * .8 % 1; ring(x, y, 12 + u * 26, '#7dffb0', 1.5, 0, 1, 1, 1 - u); lamp(o.x, o.y, 100, [.5, 1.5, .9]); },
    shuttle(o, x, y, { g, time }) { sprite(S.shuttle, 0, x, y + Math.sin(time) * 3, -1); ring(x, y, 60, '#7dffb0', 1.5, 0, 1, 1, g.cargo || g.load ? .5 + Math.sin(time * 7) * .4 : .3); lamp(o.x, o.y, 130, [.5, 1.3, .9]); },
    // The mast that is being defended, with its life.
    mast(o, x, y, { time }) { const down = o.lost > 0, c = o.lit ? '#5fdcff' : down ? '#7a1a2c' : o.near ? '#7dffb0' : '#ffcf6a'; if (down) A.globalAlpha = Nn.globalAlpha = .45; sprite(S.mast, 0, x, y, 1, o.flash > 0 ? .6 : 0); A.globalAlpha = Nn.globalAlpha = 1; if (!o.lit && !down) area(x, y, MAST.reach, c, o.charge, time); if (o.near && !o.lit && !down) waves(x, y, c, time); if (!o.lit) life(x, y - 38, o.hp / o.maxHp, '#7dffb0'); if (down && Math.random() < .3) puff({ look: 'smoke', x: o.x + (Math.random() - .5) * 30, y: o.y, r: 6, life: .8, vy: -24 }); lamp(o.x, o.y, 150, o.lit ? [.35, 1.1, 1.5] : down ? [1.2, .3, .2] : [.7, 1.4, .9]); },
    // The probe drinks from whoever dies in its circle.
    probe(o, x, y, { time }) { const c = o.lit ? '#5fdcff' : o.near ? '#d58aff' : '#ffcf6a'; if (!o.lit) area(x, y, PROBE.reach, c, o.charge, time); sprite(S.probe, time * (o.lit ? 3 : 10), x, y + Math.sin(time * 2) * 3, 1); energy.burst(o.lit ? 'cyan' : 'violet', x, y, 14 + Math.min(1, o.charge) * 22 + Math.sin(time * 6) * 2, time * 2, .7); lamp(o.x, o.y, 150, o.lit ? [.35, 1.1, 1.5] : [1.1, .6, 1.6]); },
    bomb(o, x, y, { time }) { const u = time * 1.2 % 1; sprite(S.bomb, time * 6, x, y, 1); ring(x, y, 12 + u * 26, '#ff9a3c', 1.8, 0, 1, 1, 1 - u); energy.burst('orange', x, y, 17 + Math.sin(time * 9) * 3, time * 3, .6); lamp(o.x, o.y, 110, [1.7, .9, .3]); },
    // A ship adrift, almost dark, that calls for help.
    hulk(o, x, y, { time }) { const s = S.ships[o.ship]; sprite(s.whole, s.living ? time * 3 : 3, x, y + Math.sin(time) * 3, 1); for (let i = 0; i < 2; i++) { const u = (time * .45 + i / 2) % 1; ring(x, y, 20 + u * 90, '#ffe08a', 2, 0, 1, .8, (1 - u) * .8); } for (let i = 0; i < 5; i++) { const a = time * .7 + i * 1.257; energy.burst('gold', x + Math.cos(a) * 46, y + Math.sin(a) * 34, 5 + Math.sin(time * 5 + i * 2) * 3, time * 2, .9); } lamp(o.x, o.y, 190, [1.7, 1.4, .7]); },
    cache(o, x, y, { time }) { shine(x, y, time, 24); sprite(S.cache, 0, x, y + Math.sin(time * 3) * 2, 1); lamp(o.x, o.y, 120, [.9, 1.5, 1.7]); },
    core(o, x, y, { time }) { sprite(S.core, o.t * 7, x, y + Math.sin(o.t * 4) * 2, 1); ring(x, y, 11, '#7dfff0', 1.4, time % 1, time % 1 + .55, 1, .9); lamp(o.x, o.y, 60, [.4, 1.5, 1.4]); },
  };
  function shine(x, y, time, r) { for (let i = 0; i < 8; i++) { const a = time * .6 + i * .785; line(E, x + Math.cos(a) * r * .5, y + Math.sin(a) * r * .5, x + Math.cos(a) * r * (i % 2 ? 1 : 1.35), y + Math.sin(a) * r * (i % 2 ? 1 : 1.35), ['#ff9ac8', '#ffe08a', '#9affc8', '#8fe6ff'][i % 4], 2.2); } }
  return (g, { px, py, time }) => {
    const p = g.player; for (const o of g.items) if (SHOW[o.kind] && on(o.x, o.y, 210)) SHOW[o.kind](o, X(o.x), Y(o.y), { g, time });
    for (let i = 0; i < g.cargo; i++) { const q = p.trail[Math.min(p.trail.length - 1, 14 + i * 9)]; if (q) { sprite(S.capsule, 0, X(q[0]) - p.dir * 22, Y(q[1]), p.dir, 0, .85); lamp(q[0], q[1], 60, [.4, 1.2, .7]); } }
    // The charge on board beats faster as its time runs out.
    if (g.load) { const u = 1 - g.load.t / g.load.life, x = px - p.dir * 40, y = py + 14, c = u < .3 ? '#ff4433' : '#ffb23c'; line(E, px - p.dir * 16, py + 4, x, y, '#8a93a8', 1.5); sprite(S.bomb, time * 6, x, y, 1); ring(x, y, 17, c, 3, 0, u); energy.burst('orange', x, y, 13 + Math.abs(Math.sin(time * (3 + (1 - u) * 14))) * 12, time * 4, .8); lamp(p.x - p.dir * 40, p.y + 14, 100, u < .3 ? [2, .4, .3] : [1.6, 1, .3]); }
    const h = g.hauler; if (h && !(h.lost > 0) && on(h.x, h.y, 90)) { const x = X(h.x), y = Y(h.y); energy.fire('cyan', x - h.dir * 42, y + 2, h.dir, h.moving ? 34 : 12, 7); sprite(S.hauler, 0, x, y, h.dir, h.flash > 0 ? .5 : 0); block(x - 31, y - 36, 62, 6, INK); block(x - 30, y - 35, 60 * Math.max(0, h.hp / h.maxHp), 4, '#7dffb0'); if (!h.moving) ring(x, y, 270, '#7dffb0', 1.5, 0, 1, 1, .35); lamp(h.x, h.y - 10, 120, [.8, .95, .9]); }
  };
}

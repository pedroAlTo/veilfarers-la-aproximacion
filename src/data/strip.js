// The eight side stages that are one single drawing from end to end, as in the viewers of the author, in their last version: «Desguace orbital» (place 01), with its «Gancho articulado», «Falla Glacial» (05), «Forja solar» (06),
// «Jardín orbital» (07), «Colmena de ámbar» (09), «Archivo criogénico» (10), «Arrecife abisal» (11) and «Pecio partido» (12). Their stretches, their pieces and how far each one comes out are in strip-map.js (scripts/yards.py).
import { STRIPS } from './strip-map.js';
import { SHAPES } from './lane-solid.js';
const { sin, cos, round } = Math, along = (n, every, wide, from, seen, turns) => [0, 1].map(floor => q => [n, wide(q), q * every + from, seen(q), turns && q % 2 !== 0, !floor]);
// Measured as in those viewers, in pixels: the way is `high` of them, that is, `k` units for each. A stretch is `step` long. Every picture has one scale for its two axes: a piece that comes out less is only deeper in the ground.
export const STRIP = {
  // `wall`: how large the floor and the ceiling are, in parts of that (the author asked for them 40 % smaller). What stands on them, the backdrop and the air keep `k`.
  step: 1024, high: 1152, k: 544 / 1152, wall: .6, neck: 274, room: 360, quiet: [1, 25], // `room`: least height left between floor and ceiling. The first stretch and those of the hall of the boss are low
  // `shift`: how much further its ceiling and its floor begin; `lean`: the same for one piece, towards where it looks. `rank`: which pieces of the floor go under the others (less than 0) and over them.
  // `step`, `quiet`: those of a place whose stretches are shorter. `bridge`: what hides each joint, behind the two pieces: how wide it is and how much of it is seen (strip-map.js says which one).
  // `tight`: in how many stretches, one far from another, the ceiling and the floor have a large outcrop, until what is left is `neck` units: those that an icicle shuts, for it is never drawn larger than it is. The pieces are never larger than they are either (1 / `wall`).
  // `hall`: what is seen there of the ceiling and of the floor. `fill`: the rock of the very edge. `every`, `base`: what goes behind the joints of the ceiling and of the floor, all along: [picture, wide, from, how much is seen, mirrored, upside down].
  '05': { tight: 5, shift: [0, 32], hall: [215, 215], fill: ['#13344c', 30], every: [205, 205], base: [q => ['boveda', 560 + 150 * Math.cos(q * 2.1), q * 205 - 162, 122 + 24 * Math.cos(q * 1.9), q % 2 !== 0], q => ['enlace2', 492, q * 205 - 162, 94 - 5 * Math.cos(q * 2.7)]] },
  '06': { tight: 4, rank: { colada: -1, cuchilla: 1 }, lean: { cuchilla: 58 }, hall: [215, 215], fill: ['#191321', 8], every: [637, 637], base: [0, 1].map(floor => q => { const w = 960 + Math.round(63 * Math.cos(q * 2.37)); return ['fallas', w, q * 637 - 155, w / 2 - 18 + 13 * Math.sin(q * 2.24), q % 2 !== 0, floor === 1]; }) },
  '09': { hall: [215, 215], fill: ['#341328', 23], every: [318, 318], base: ['celdas', 'cascada'].map(n => q => [n, 544, q * 318 - 50, 116 + 9 * Math.cos(q * 2.35)]) },
  '01': { rank: { destructor: 1, trituradora: -1 }, hall: [215, 215], calm: 'propulsor', fill: ['#2c1c22', 35], every: [1024, 887], base: [q => ['viga', 1024, q * 1024, 54], q => ['muelle', 887, q * 887, 48]] },
  '07': { rank: { biodomo: 1, helecho: 2, reloj: 1, estanque: 3, torre: 1 }, hall: [215, 215], fill: ['#132526', 5], every: [843, 843], base: along('raices', 843, q => 1048 + round(72 * sin(2.7 * q)), -426, q => (1048 + round(72 * sin(2.7 * q))) * 103 / 1048 - 19 - round(14 * cos(2.3 * q)), true) },
  '10': { rank: { camara: 4, camaraa: 4, camarab: 4, fractura: 3, columnas: 2, santuario: 3, esclusa: 3, rele: 1 }, hall: [215, 215], fill: ['#111129', 107], every: [804, 804], base: along('conducto', 804, () => 804, -113, () => 184), bridge: (i, s) => [round(567 + 102 * sin(1.42 * i + 3 * s)), round(133 + 55 * cos(i * 3.78 + s * 2.7) + i % 3 * 28), 6] },
  '11': { rank: { costilla: 4, venera: 3, terrazas: 1, nautilo: 4, chimeneas: 2, gorgonia: 3 }, hall: [215, 215], fill: ['#06132a', 39], every: [1616, 1616], base: along('lecho', 1616, () => 1616, -113, () => 138), bridge: (i, s) => [round(512 + 100 * sin(1.35 * i + 3 * s)), round(116 + 49 * cos(i * 3.78 + s * 2.7) + i % 3 * 26), 8] },
  '12': { step: 960, quiet: [1, 27], rank: { quilla: 3, turbina: 3, puente: 4, cuadernas: 4, reactor: 3, esclusa: 1 }, hall: [215, 215], fill: ['#160f17', 36], every: [1032, 1032], base: along('conducto', 1032, () => 1066, -147, () => 147, true), bridge: (i, s) => [round(619 + 93 * sin(1.37 * i + 3 * s)), round(142 + 34 * cos(i * 3.65 + s * 2.7) + i % 3 * 26), 8] },
};
// The Undermine, The Gullet and The Hollow Choir are three of them in other colours (scripts/dress.py): the forge gone cold, the honeycomb made flesh and the ice turned to crystal. `of`: whose pieces they are, and `back`: they begin from the other end, as in a mirror.
for (const [art, of, fill] of [['02', '06', '#1d1713'], ['03', '09', '#2c0c14'], ['04', '05', '#2a1450']]) { STRIP[art] = { ...STRIP[of], of, back: true, fill: [fill, STRIP[of].fill[1]] }; STRIPS[art] = STRIPS[of]; const tusk = SHAPES[of + '/colmillo-jefe']; if (tusk) SHAPES[art + '/colmillo-jefe'] = tusk; }
// Whose drawing a stage is.
export const drawnBy = art => STRIP[art]?.of || art;
export const stepOf = art => STRIP[art].step || STRIP.step;
// The nozzles of the forge (rules/lane-jets.js), with the seconds of each part of their cycle, as their author left them: nothing, a pilot flame that grows, it lights, it burns, it goes out and its mouth cools down.
// In pixels of the viewer. `wide`: least and most, `part` of the room over `less`; `free`: always left before its tip; `most`: its longest flame. `half`: half of what burns, and how much more for each pixel of flame. `lag`: seconds between one and the next.
export const JET = { cycle: { wait: 1.35, warn: 1.05, light: .28, burn: 1.47, out: .46, cool: .79 }, period: 5.4, wide: [72, 142], part: .239, less: 100, free: 135, most: 623, half: [9, .048], lag: 1.41, room: 250 };
// The saws of the ice (rules/lane-jets.js), on their support, half in the ground. `r`: their radius; `base`: the width of the support for each pixel of it; `sunk`: how much over the ground their middle is; `turn`: how fast they turn. `least`: units left over them.
export const SAW = { r: 104, base: 2.64, sunk: 46, turn: 1.64, least: 165, hurt: .9 };
// The hook of the scrapyard, in the pixels of its author (gancho.js), drawn at `k` units for each. It aims, locks, is shot in a straight line and, if it catches the ship, takes it to the wall it came from.
// The blow does nothing. While it holds, the ship goes at `slow` of its speed and is dragged at `pull` units a second, more with each second (`more`, up to `most`); pushing against it leaves only `grip`, and after `free` seconds of that it lets go.
export const CLAW = {
  k: .31, base: 92, link: 39, head: 211, palm: 150, rest: [1, 0], // links that hang from it while it waits: from the ceiling, and from the floor
  near: [-50, 215], turn: .95, aim: .85, lock: .3, v: 470, reach: 350, wait: 2.3, back: 230, r: [25, 19],
  slow: .34, pull: 58, more: 46, most: 175, grip: 56, free: 1.3, tired: .45, spare: 1.4,
};
// The magnet: `cycle` seconds; it waits, comes down, holds and goes up, as in the viewer. `free`: units always left under it. Half its width, its height and half that of its cable, in units.
export const MAGNET = { cycle: 6, down: [1.6, 2.8], up: [3.6, 5.4], low: 235, free: 118, half: 43, high: 50, cable: 6, light: [.55, 3.8] };

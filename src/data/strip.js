// The two side stages that are one single drawing from end to end, as in the viewers of the author: «Colmena de ámbar» (VeilFarers-Colmena), place 09, and «Desguace orbital»
// (VeilFarers-Scrap-V5) with its «Gancho articulado» (VeilFarers-Gancho), place 12. Their stretches and the outline of their pieces are in strip-map.js (scripts/yards.py).
// Measured as in those viewers: pixels, two for each unit. A stretch is `step` long, and its pieces, `wide`, go over those of its neighbours.
export const STRIP = {
  step: 1024, high: 1088, band: 430, room: 340, quiet: [1, 24], // `room`: least height left between floor and ceiling. The first stretch and those of the hall of the boss are low
  // `at`: where a piece begins; `shift`: how much further its floor does. `sizes`: what is seen of it, by its size, and in the `hall`. `out`: how much of it stays beyond the edge. `cut`: how its two ends are cut, to fit in the next ones. `lip`: the rim that is always there.
  '09': { wide: 1420, tall: 399, whole: false, at: -198, shift: 205, out: 25, sizes: [280, 343, 399], hall: [225, 215], cut: [34, 201], lip: 0 },
  '12': { wide: 1296, tall: 432, whole: true, at: -136, shift: 120, out: 0, sizes: [368, 398, 430], hall: [290, 270], cut: [12, 122], lip: 38, sunk: [0, 40, 0], ship: 0, crusher: 1, calm: 2 },
};
// The hook of the scrapyard, in the pixels of its author (gancho.js), drawn at `k` units for each. It aims, locks, is shot in a straight line and, if it catches the ship, takes it to the wall it came from.
// The blow does nothing. While it holds, the ship goes at `slow` of its speed and is dragged at `pull` units a second, more with each second (`more`, up to `most`); pushing against it leaves only `grip`, and after `free` seconds of that it lets go.
export const CLAW = {
  k: .31, base: 92, link: 39, head: 211, palm: 150, rest: [1, 0], // links that hang from it while it waits: from the ceiling, and from the floor
  near: [-50, 215], turn: .95, aim: .85, lock: .3, v: 470, reach: 350, wait: 2.3, back: 230, r: [25, 19],
  slow: .34, pull: 58, more: 46, most: 175, grip: 56, free: 1.3, tired: .45, spare: 1.4,
};
// The magnet: `cycle` seconds; it waits, comes down, holds and goes up, as in the viewer. `free`: units always left under it. Half its width, its height and half that of its cable, in units.
export const MAGNET = { cycle: 6, down: [1.6, 2.8], up: [3.6, 5.4], low: 235, free: 118, half: 43, high: 50, cable: 6, light: [.55, 3.8] };

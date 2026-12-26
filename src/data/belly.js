// What is common to every inside of a boss (rules/den.js): its size in units, how long the dark lasts, and the way out.
export const DEN = { size: [960, 941 * 960 / 1672], dark: .75, out: 1.5 };
// The inside of The Trench. Its line, the glands of its ceiling, where the organ hangs from and the way out are the author's (art/fosa/fosa.json), in pixels of the picture.
//   `k`: units for each pixel: at the usual distance the picture is never enlarged. `hold`: seconds that the acid takes from the first to the second `level`; less in each phase.
//   `life`: seconds of hits that the organ holds: at least the first, however hard the ship hits, and at most the second (`last`, in the last phase). `share`: part of the life of the boss that goes with it.
//   `gulp`: what being swallowed takes of the hull. `burn`: what each touch of the acid takes, every `sear` seconds. `choke`: seconds that the boss coughs, with its light in the open.
export const BELLY = {
  size: [1672, 941], k: 960 / 1672, hold: [27, 27, 23], level: [800, 300], life: [7, 13], last: [11, 17], share: .16, gulp: .1, burn: .09, sear: .5, choke: 6, again: 9,
  // The organ, besides: it fires at the ship (`gun`: seconds between shots in each phase, how many, how open and how fast). In the first two phases, each time its life goes down to one of `cuts` it hides in the ceiling, the acid stops and it answers with `rounds` curtains of rays; in the last one it does not hide, and they come one after another.
  // `ray`: seconds that a curtain is announced and that it burns, the rest between two, how far apart its rays are and half of their width. `angles`: upright, level and both ways across, by turns.
  gun: { every: [1.7, 1.4, 2.2], n: 3, fan: .24, v: 105 }, cuts: [.66, .33], rounds: [3, 4], ray: { warn: 1.15, burn: .6, rest: [.35, .35, 1], gap: 84, half: 13, angles: [0, 90, 45, 90, 0, 135] },
  roof: [[78, 560], [118, 486], [128, 412], [158, 384], [224, 341], [275, 326], [350, 332], [438, 364], [490, 367], [550, 346], [592, 316], [643, 270], [685, 242], [715, 215], [778, 188], [828, 182], [900, 207], [943, 205], [995, 182], [1068, 126], [1116, 98], [1200, 84], [1290, 51], [1350, 45], [1410, 58], [1470, 85], [1522, 130], [1555, 187], [1579, 254], [1582, 312]],
  floor: [[78, 585], [91, 642], [126, 693], [200, 745], [300, 801], [406, 852], [501, 875], [622, 881], [679, 874], [805, 829], [884, 794], [968, 747], [1061, 695], [1130, 646], [1220, 605], [1282, 577], [1380, 540], [1454, 506], [1513, 470], [1562, 418], [1579, 364], [1582, 312]],
  // The glands: how far from the left, and how wide each one is.
  glands: [[314, 112], [507, 133], [672, 98], [887, 118], [1082, 109], [1408, 96], [1510, 87]], exit: [104, 486],
  // The organ hangs from one of these places of the ceiling, another one each time that it comes out. Hurt, it deflates down to `least` of its size, but it is as easy to hit as before.
  anchors: [[770, 193], [915, 208], [1055, 140], [1163, 96], [1300, 54]], organ: { len: 296, sway: 61, r: 48, least: .6 }, jerk: .11,
  drop: { every: [.78, .5], swell: .85, v: 30, g: 400, dmg: 15 },
};
// The hangar of the Iron Goliath: modules of the author's shipyard (art/stages/01), his doors (Bastion IX) and his orange reactor (art/stages/02), put together by scripts/hangar.py.
//   `mouth`: where it is on its hull, forwards and down, and `near`, how near the ship has to be to go in. `open`: seconds that it stays open. `hold`: seconds until the reactor is vented, and `warn`, the last ones, with the doors shutting.
//   `who`: its fighters, `rows`: their heights. `every`, `v`: seconds between ranks, and their speed. `tired`: seconds that it is left with its reactor broken.
export const HANGAR = {
  art: '01', tops: [3, 1, 7, 3, 1], floors: [1, 9, 1, 3, 1], mouth: [27, 15], near: 34, open: 6.5, hold: [15, 14, 13], warn: 3, life: [5, 9], share: .15, tired: 3.4,
  reactor: [806, 270], exit: [10, 270], who: 'strike', rows: [160, 270, 380], every: 1.9, v: 165, dmg: 15,
};

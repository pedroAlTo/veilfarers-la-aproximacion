// The inside of The Trench. Its line, the glands of its ceiling, where the organ hangs from and the way out are the author's (art/fosa/fosa.json), in pixels of the picture.
//   `k`: units for each pixel: at the usual distance the picture is never enlarged. `hold`: seconds that the acid takes from the first to the second `level`; less in each phase.
//   `life`: seconds of hits that the organ holds: at least the first, however hard the ship hits, and at most the second. `share`: part of the life of the boss that goes with it.
//   `gulp`: what being swallowed takes of the hull. `melt`: what being there when it fills takes. `burn`: what each touch of the acid takes, every `sear` seconds. `choke`: seconds that the boss coughs, with its light in the open.
export const BELLY = {
  size: [1672, 941], k: 960 / 1672, hold: [27, 25, 23], level: [800, 300], life: [7, 13], share: .16, gulp: .15, melt: .5, burn: .09, sear: .5, choke: 5, again: 9,
  roof: [[78, 560], [118, 486], [128, 412], [158, 384], [224, 341], [275, 326], [350, 332], [438, 364], [490, 367], [550, 346], [592, 316], [643, 270], [685, 242], [715, 215], [778, 188], [828, 182], [900, 207], [943, 205], [995, 182], [1068, 126], [1116, 98], [1200, 84], [1290, 51], [1350, 45], [1410, 58], [1470, 85], [1522, 130], [1555, 187], [1579, 254], [1582, 312]],
  floor: [[78, 585], [91, 642], [126, 693], [200, 745], [300, 801], [406, 852], [501, 875], [622, 881], [679, 874], [805, 829], [884, 794], [968, 747], [1061, 695], [1130, 646], [1220, 605], [1282, 577], [1380, 540], [1454, 506], [1513, 470], [1562, 418], [1579, 364], [1582, 312]],
  // The glands: how far from the left, and how wide each one is.
  glands: [[314, 112], [507, 133], [672, 98], [887, 118], [1082, 109], [1408, 96], [1510, 87]], anchor: [1163, 96], exit: [104, 486], organ: { len: 296, sway: 61, r: 48 },
  drop: { every: [.78, .5], swell: .85, v: 30, g: 400, dmg: 15 },
};

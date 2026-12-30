// What stands on the ground and moves in the last four side stages of the author: «Jardín orbital», «Archivo criogénico», «Arrecife abisal» and «Pecio partido» (rules/lane-mounts.js, draw/strip-rigs.js).
// All in the pixels of his viewers (STRIP.k units each) and in seconds, with his cycles. Only its head can be broken, and it holds what FLIERS says; its foot stays there.
// `foot`: half of the ground that has to be even; `room`: how far to each side its way is measured; `least`: the shortest one that is worth it, and `most`, the longest; `whole`: with this much height it has its full size; `free`: what it always leaves, as a part of the height and at most.
export const MOUNT = {
  // The arm of the wreck and the moray of the reef: they look out, come out along a wave and go back. `out`: when it starts, how long it takes, when it goes back, how long. `sway`: how wide its two waves are. `link`: size of each of its links, `head`: that of its head.
  arm: { period: 6, foot: 80, room: 160, whole: 468, free: [.53, 196], least: 250, most: 507, small: [.3, 182], head: 127, link: 65, from: 21, tip: .812, sway: [58, 23], out: [1, 1.34, 3.78, 1.57] },
  moray: { period: 6, foot: 90, room: 170, whole: 409, free: [.51, 196], least: 250, most: 499, small: [.35, 197], head: 119, link: 77, from: 18, tip: .79, sway: [64, 30], out: [1, 1.46, 3.85, 1.58] },
  // The star turns at the end of its stem; the saw of the wreck, round the middle of the way, with nothing that holds it.
  star: { period: 4.8, foot: 90, room: 198, whole: 409, free: [.51, 196], least: 190, most: 303, small: [.35, 197], disk: 213, link: 52 },
  orbit: { period: 4.189, room: 160, r: [92, .157], wide: 55, edge: 19 },
  // The ram of the wreck: it shines, hits and goes back.
  ram: { period: 4.4, warn: .9, foot: 84, room: 160, whole: 468, free: [.53, 196], least: 220, most: 506, part: [.62, 60], small: [.3, 182], rest: 103, head: 104, wide: 85 },
  // Those of the archive share one clock: they load, come out, act and go back.
  rod: { foot: 76, least: 260, saw: 97, rest: 110 }, cell: { foot: 76, least: 260, rest: 122, head: 161, wide: 57 }, grip: { foot: 76, least: 280, rest: 66, head: 151, apart: 48 },
  archive: { period: 5.4, room: 160, whole: 445, tall: 243, free: [.45, 191], most: 512, part: .7, charge: [1.05, 2.38, 3.55, 3.98], extend: [2.26, 2.93, 3.76, 4.87], trap: [2.9, 3.17, 3.66, 4.13], power: [2.45, 2.57, 3.58, 3.8] },
  // The mouth and the wheel of thorns of the garden. Their own clock: they wait, warn, jump, bite, hold and go back.
  snap: { foot: 90, rest: .38, neck: .93 }, thorn: { foot: 90, rest: .72, neck: .78 }, plant: { period: 5.9, steps: [1.48, 1.08, .54, .18, .55, 1.25, .82], reach: [515, .68, 145], least: 190, size: [151, .49] },
  // Two that press from both sides: the double saw of the wreck and the plates of the archive.
  mill: { foot: 70, room: 150, least: 330, gap: [137, .335], swing: [69, .49, 50], saw: 84, half: 74 }, clap: { foot: 80, room: 160, least: 330, gap: [111, .244], slide: 14, rest: 109, half: 92 },
  // The two ends of a beam: how far each one comes out of the wall.
  beam: { foot: 60, room: 110, whole: 468, lip: 45, lens: [74, .138] },
  // The blades of the wreck and the spines of the reef: three from each side, `gap` from one to the next; those of the floor and of the ceiling go by turns.
  comb: { gap: 104, off: 8, free: [.53, 196], most: 373, lag: .16, lip: 16 },
  // What floats among the wreck: its size, as part of the height of the way, and how far from its edge.
  wreck: { share: .37, most: 350, edge: [109, .165] },
  // A wall of blocks of 3 × 3 tiles, and how many times more than one of GROWTH each one holds; `gaps`: how much of its outer column is missing.
  block: { tiles: 3, hold: 1.6, gaps: .45 },
  // A bramble that grows from the floor to the ceiling when it comes into sight. `steps`: the longest a stretch may be, by how many there are; `each`: seconds for each one; `sway`: how far aside it goes, in stretches.
  vine: { steps: { 3: 158, 4: 151, 5: 146, 6: 140 }, each: .47, sway: .34, hold: 1.9, over: 1.13, tip: 1.08, foot: 90, branch: .075, fall: 30 },
};

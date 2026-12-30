// Hydros Prime, the side stage of the sea, and the Leviathan that waits at its end (rules/lane-sea.js, rules/lane-leviathan.js), both as their author asked. How its pieces hang together is in leviathan-rig.js.
// The currents. `band`: how near the middle of one the ship has to be, in units; `rush`: what crossing it makes of its speed, one of these at random, never the same twice; `again`: seconds until it changes inside; `ease`: how fast it takes hold.
// `long`, `amp`, `lean`: of those of the way. `v`: how fast they cross the hall of the boss, up or down, and `every`: seconds between two of them, in its second phase and in its third.
export const CURRENT = { band: 40, rush: [.16, .28, 2.3, 3], again: 1.3, ease: 9, long: [700, 1040], amp: [34, 58], lean: .05, v: 58, every: [2.5, 4.4],
  // As the author asked, now and then there is a way without them. `gap`: half of the opening that some have, and how much of its edges only looks like current; `side`: how near the ceiling or the floor go those that leave the other side free, in parts of the room.
  // In the hall: where the opening of each one is, from the middle of the screen, least and most, how much further than that of the last one, at most (`step`), and after how many of them there is a rest, and how long (`lull`).
  gap: [125, 60], side: [.2, .3], open: [-350, 60], step: 135, lull: [3, 5] };
// `z`: units for each pixel of its sheet. `lift`: how far it raises its head to breathe, in radians. `mid`, `size`: the middle of what is seen of it, from that hinge, and its width and height. `hold`: where the hinge of its jaw is, from the middle of the screen, and `sway`, how much it rocks. `follow`: how fast it looks for the row of the ship. `range`: how far from the middle it goes.
// `rest`: seconds between two of its moves, in its first phase and in its last one. `share`: life left when it changes phase. `eye`, `hinge`: radius of what can be hurt; the hinge, only with its mouth open more than `gape`, and there each blow counts `deep` times.
export const LEVIATHAN = {
  z: .6233, lift: .56, mid: [150, 30], size: [680, 330], hold: 30, sway: 34, follow: 84, range: 118, rest: [1.15, .8], share: [.58, .36], eye: 29, hinge: 31, gape: .61, deep: 2,
  turns: [['bite', 'bite', 'bubble'], [], ['bite', 'breath', 'bite']],
  // Its bite: how far it lunges, seconds in which it opens its mouth, stops looking for the ship (`lock`), gets there, holds and goes back. `half`: half the height of its mouth. What it leaves of the speed of the ship, and for how long.
  bite: { reach: 306, open: 1, lock: .74, out: .66, hold: .28, back: 1.43, half: 56, slow: .35, secs: 2 },
  // The bubble of time: its radius, how fast it goes after the ship, blows that it takes, seconds that it takes to come out and that it lives. Whoever it catches stays `secs` inside, with `crawl` of its speed and of its fire.
  bubble: { r: 40, v: [36, 46], hits: 10, load: 1.1, life: 20, secs: 4, crawl: .01 },
  // It leaves, crosses the screen to the left and comes back far behind, to the right: seconds in which it goes, that its row is announced and that its shadow takes; how fast it crosses, how long its body is, and in which rows: along the ceiling or along the floor, always with room for the ship on the other side.
  pass: { leave: 1.5, warn: 1.2, v: 560, far: 6.6, back: 1.7, long: 1330, rows: [-168, 160] },
  // Its breath: when the bubble that can save the ship comes out, when the light starts to go up its throat, when it lets go and when it ends. In real seconds: whoever goes in when the light starts is still inside at the end.
  breath: { bubble: 1, load: 4, fire: 6.4, end: 7.9, rest: 9 },
  // What falls from the ceiling, in its second phase and in its third.
  rubble: { every: [.44, .95], wait: .75, r: [17, 31], g: 560 },
  // How much the screen trembles: in its second phase, while it crosses, in its last phase and with its breath.
  quake: { far: 2.6, pass: 4.2, last: .9, breath: 5.5 },
};

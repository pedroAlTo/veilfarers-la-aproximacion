// The bosses in pieces, one for each region: the author's kit. How they move and what has to be done to each is in rules/rigs.js; their pieces, in rig-frames.js.
//   `maul`: part of the hull that its punishment takes. It goes through the shields. `far`: how far it stays from the ship. `v`: speed. `loose`: how far over or under it the ship can go before it follows. `level`: its height in the arena, when it does not follow.
//   `share`: part of its life that each opening, piece or round can take, so that its rule has to be played again and again, however hard the ship hits.
//   The Trench: its `brood`, how many jellyfish in each phase and the seconds between two; `feast`, seconds that its mouth stays open to swallow the dead ones, and what each one mends (`heal`).
//   `wave`: who answers when it calls, as in bosses.js.
export const MODULAR = {
  bastion: { loose: 110, name: 'Bastion IX', maul: .3, far: 330, v: 60, share: .17, cycle: 7.6, open: [1.5, 5.6], more: 2, dip: 1.1, grace: 1.9, brace: .9, outside: .05, lift: [.3, 13], slam: .1, bounce: [.24, 2], travel: 66, laser: { warn: 1.4, on: 6, turn: 30, long: 1100 }, wave: { who: ['scout', 'wasp'], how: 'pincer', n: 2, every: 17 } },
  quebranta: { name: 'Quebranta', maul: .3, far: 0, v: 0, share: [.34, .17, .08], speed: [62, 118, 178], mend: 12, wave: { who: ['dart', 'disk'], how: 'stream', n: 3, every: 18 } },
  sistole: { loose: 30, name: 'Systole', maul: .45, far: 330, home: 255, reach: 480, v: 95, share: .2, prowl: 3.4, ray: { fall: 1.5, load: 4.6, burn: 2.8, share: .55, half: 66, spots: 2 }, wave: { who: ['parasite', 'swarmer'], how: 'ring', n: 5, every: 16 } },
  vespera: { loose: 190, name: 'Vespera', maul: .3, far: 300, v: 80, share: .13, round: 3.8, wave: { who: ['brood', 'hunter'], how: 'ring', n: 4, every: 17 } },
  boreal: { level: .56, name: 'Boreal', maul: .45, far: 330, v: 70, share: 1 / 6, hook: .02, wave: { who: ['finned', 'swarmer'], how: 'stream', n: 4, every: 17 } },
  caldera: { name: 'Caldera', maul: .4, far: 0, v: 118, share: 1 / 6, every: 6.5, wave: { who: ['wasp', 'mechabug'], how: 'pincer', n: 3, every: 17 } },
  dionea: { loose: 160, name: 'Dionaea', maul: .35, far: 360, v: 45, share: .26, head: .05, sleep: 8, open: 5, wave: { who: ['beetle', 'mosquito'], how: 'ring', n: 3, every: 18 } },
  meridiano: { loose: 130, name: 'Meridian', maul: .45, far: 350, v: 45, share: .34, seal: .05, open: 5.5, cycle: 5.6, wave: { who: ['brood', 'disk'], how: 'wall', n: 3, every: 18 } },
  vespa: { loose: 120, name: 'The Wasp Queen', maul: .4, far: 330, v: 90, share: 1 / 14, bee: .022, every: 1.25, wave: null },
  fosa: { loose: 90, name: 'The Trench', maul: .5, far: 350, v: 60, share: .17, cycle: 5.4, pull: 76, brood: { n: [0, 6, 8], every: .75, first: 1.4 }, feast: 4.6, heal: .012, wave: { who: ['finned', 'krill'], how: 'ring', n: 4, every: 18 } },
  almirante: { loose: 140, name: 'The Red Admiral', maul: .35, far: 345, v: 45, share: .15, link: .02, open: 6, yard: { arms: [2, 3, 4], next: 4, link: 2.3, most: 6, size: 84, v: 92, rest: 4 }, wave: { who: ['blade', 'wasp'], how: 'stream', n: 4, every: 17 } },
};

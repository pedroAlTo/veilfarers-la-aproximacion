// The obstacles of the Slipstream in the normal maps (rules/snares.js): how many of each has a region, by its name, and the stage whose look and habits they take (`look`, art of THEMES).
// `teeth`: mouths of teeth or of roots; `stalks`: tentacles; `icicles`: of ice or of lava rock; `columns`: places with three columns of energy.
export const SNARES = {
  eater: { look: '03', teeth: 5, stalks: 7 }, maw: { look: '03', teeth: 6, stalks: 9 }, garden: { look: '07', teeth: 6 }, hive: { look: '09', stalks: 10 }, cradle: { look: '09', stalks: 4 },
  forge: { look: '06', icicles: 12, stalks: 6 }, hollow: { look: '05', icicles: 20 }, temple: { look: '08', columns: 8 },
};
// `mouth`: teeth and roots in each one, how far apart, and the least and the most room between the floor and the ceiling, in units. `clip`: how deep in the ground they are still drawn, so that they do not come out on the other side of a thin wall.
// `reopen`: seconds that a mouth that shut on the ship stays so, and `away`, how far the ship has to be for it to open again: nobody is left inside. `far`: from where they move. `heal`: seconds until what fell hangs again, out of sight.
// `grab`: the part of the hull that goes when one of them catches the ship (the shield stops some of it): a heavy blow, as those of the bosses. `rest`: seconds until one can catch it again, time to get out. `shut`: for how long after it closes a tooth still counts as closing. `dmg`: touching one that is still, as a beam. `clear`: tiles left free round the start, the doors, the turrets and the prizes. `turn`: how far past its root the ship goes before a tentacle turns round.
export const SNARE = { mouth: { n: [6, 4], tooth: 62, root: 88, room: [165, 420] }, clip: 30, reopen: 4, away: 150, far: 260, heal: 30, grab: .25, rest: 2.5, shut: .3, dmg: [15, 4], clear: 7, turn: 34, stalkRoom: 190, iceRoom: 170, columnRoom: 190 };

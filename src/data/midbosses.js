// The ships of the middle, by the author («Midboss»): two for each place, that wait on the way of its side-scrolling stage and roam its region.
// Their pieces are in midboss-frames.js; how they move, in rules/mid-pose.js; what they do, in rules/mid-acts.js; how both get into the game, in rules/midboss.js.
import { MID_FRAMES } from './midboss-frames.js';
// `size`: how large they are, over the author's own measures, and `shot`, the same for what they throw. `pace`: how fast their clock runs with a ship that is fast enough (rules/tempo.js): the ships of the author's own trial fly almost three times faster than these.
// `rest`: until when they only look for their place. `skin`, `core`: how much of a blow they feel on their hull, and on their weak point while it is open, 5.6 times as much, as the author has it. `reach`: how far from that point a blow still counts.
// `turns`: how many of them before one leaves, in a side-scrolling stage. `share`: part of what an enemy of its kind does that each blow takes, in a region: what flies, and the rest. `pull`: speed with which an anchor drags the ship, over the author's.
// `gap`: in a region, how far from the ship it looks for its place, and from where to where it is good enough; `v`: how fast it goes there.
export const MID = { size: 1.25, shot: 1, pace: .72, rest: .95, skin: .5, core: 2.8, reach: 20, turns: 6, share: [.8, 1.25], pull: .3, gap: 340, near: 200, far: 430, level: 34, v: 118 };
// `name`, `place`: its place among the stages and the regions. `tone`: the colour of its light (draw/energy.js); `ray`: of its rays. `call`: what is heard when it attacks.
const S = (name, tone, ray, call, light) => ({ name, tone, ray, call, light });
const ALL = [
  S('Kestrel', 'red', 'red', 'lunge', [1.8, .5, .3]), S('Castellan', 'cyan', 'rift', 'shot', [.4, 1.2, 1.8]), S('Sawset', 'orange', 'red', 'lunge', [1.7, .9, .3]), S('Hawser', 'orange', 'gold', 'clawshot', [1.7, .9, .3]),
  S('Marrowsplitter', 'orange', 'red', 'lunge', [1.7, .7, .4]), S('Vesicle', 'green', 'acid', 'spit', [.9, 1.6, .3]), S('Silicate', 'rose', 'rose', 'lash', [1.5, .6, 1.7]), S('Diapason', 'violet', 'rose', 'spit', [1.1, .7, 1.8]),
  S('Moraine', 'cyan', 'rift', 'shatter', [.5, 1.3, 1.7]), S('Rime', 'cyan', 'rift', 'spit', [.7, 1.2, 1.7]), S('Firebrand', 'orange', 'gold', 'ember', [1.9, .8, .3]), S('Inductor', 'gold', 'gold', 'arc', [1.7, 1.1, .4]),
  S('Bramblemaw', 'rose', 'rose', 'sprout', [1.6, .7, 1.1]), S('Sepal', 'gold', 'gold', 'spit', [1.6, 1.2, .5]), S('Golden Ibis', 'gold', 'gold', 'slash', [1.7, 1.3, .6]), S('Antumbra', 'gold', 'gold', 'lash', [1.7, 1.2, .5]),
  S('Prefect', 'gold', 'gold', 'lunge', [1.7, 1, .3]), S('Mellifera', 'gold', 'gold', 'spit', [1.7, 1.1, .3]), S('Custodian K', 'cyan', 'rift', 'spit', [.5, 1.3, 1.7]), S('Hexcode', 'rose', 'rose', 'lash', [1.6, .6, 1.3]),
  S('Undertow', 'cyan', 'rift', 'slash', [.6, 1.1, 1.7]), S('Nacreon', 'green', 'green', 'spit', [.7, 1.6, 1.4]), S('Redoubt', 'red', 'red', 'missile', [1.8, .7, .4]), S('Claimant', 'green', 'green', 'gravity', [.4, 1.6, 1.3]),
];
export const MIDS = Object.fromEntries(ALL.map((s, i) => { const n = i + 1; return [n, { n, id: 'mid' + String(n).padStart(2, '0'), art: String((i >> 1) + 1).padStart(2, '0'), ...MID_FRAMES[n], ...s }]; }));
// Who they are among the enemies: heavy ones, like the gunships (data/enemies.js). In a region they hold more the further it is, as everybody.
export const MID_FOES = Object.fromEntries(Object.values(MIDS).map(s => [s.id, { name: s.name, hp: 760, r: 22, dmg: 18, speed: 60, xp: 40, elite: true, mid: s.n, veil: [3, 4, 5, 7, 8, 9, 11].includes(+s.art) }]));
// The two of a place, by the art of its stage (data/lane.js).
// The sky city has none of its own yet: two are lent to it, those that look most like its guards. The crystal desert took the place of the stage of the other two, and they stay.
const LENT = { '13': [2, 19], '14': [7, 8] };
export const midsOf = art => (LENT[art]?.map(n => MIDS[n]) || Object.values(MIDS).filter(s => s.art === art)).map(s => s.id);

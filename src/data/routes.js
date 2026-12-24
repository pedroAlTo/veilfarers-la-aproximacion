// The way of a run. After each boss two portals open and the player takes one of them.
export const OPTIONS = 2;
// The first regions of a run: whoever crosses this many may leave for the Prosperity, or go deeper for as long as they last.
export const WAY = 4;
// What a step asks for: enemies alive around the ship on arrival and after LENGTH seconds, and the life of its boss.
export const CROWDS = [[5, 33], [16, 90], [34, 145], [54, 230]], LENGTH = 320, BOSS_HP = [1700, 20000, 74000, 300000];
export const crowdAt = d => d < WAY ? CROWDS[d] : [54 + (d - 3) * 6, Math.min(290, 230 + (d - 3) * 6)];
export const bossAt = d => d < WAY ? BOSS_HP[d] : BOSS_HP[3] * (1 + (d - 3) * .4);
// How hard shots, lasers and the like hit: one more for each step at first, a third of that afterwards.
export const gradeAt = d => d < WAY ? d : 3 + (d - 3) * .3;
// The Slipstream (lane.js) opens as a third portal after the first region, and again every so many. It is an extra: it takes no step of the run.
export const DRIFT = { first: 1, every: 3 };
// Secret ways: whoever takes these regions one after another finds that one of the two portals leads somewhere else.
// `path`: the last regions of the run. `to`: the secret room. After it, the two portals that were due open again.
export const SECRETS = [
  { path: ['graveyard', 'hollow'], to: 'vault' },
  { path: ['belt', 'hollow', 'forge'], to: 'hour' },
  { path: ['graveyard', 'eater', 'storm'], to: 'cradle' },
  { path: ['storm', 'graveyard'], to: 'hour' },
  { path: ['forge', 'eater'], to: 'cradle' },
  { path: ['garden', 'hive'], to: 'cradle' },
  { path: ['hollow', 'reef'], to: 'vault' },
  { path: ['hive', 'reef'], to: 'hour' },
  { path: ['temple', 'datavault'], to: 'vault' },
  { path: ['garden', 'temple'], to: 'hour' },
];
// The Devourer: seconds of the run when it arrives (`at`), what each region left behind adds to them (`extra`, and `perk` more for
// each level of Cold Trail in the workshop), and how its hide works. Closed, it takes `closed` of the damage and heals.
// Critical hits (`crit`), Black Matter (`dark`) and the Energy Reflector (`bite`) crack it; left alone, it mends by `mend` a second.
// Full of cracks, it stays open for `open` seconds. The others keep away from it: only `crowd` of them come.
export const DEVOURER = { at: 1800, extra: 600, perk: 60, warn: 60, closed: .06, heal: .0022, crit: .011, dark: .035, bite: .05, mend: .055, open: 7, scale: 1.6, crowd: .4 };

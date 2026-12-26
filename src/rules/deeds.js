// The special things that open some ships (data/houses.js). A run notes them here, and the hangar adds them up (rules/hangar.js).
// `TOTALS` are added from one run to the next. Of `BESTS`, only the best run counts.
export const TOTALS = ['elites', 'chests', 'evolved', 'fused', 'credits', 'clean', 'falls', 'regions'];
export const BESTS = { spree: g => g.streak || 0, level: g => g.level, minutes: g => Math.floor(g.time / 60) };
export const did = (g, what, n = 1) => { (g.deeds ||= {})[what] = (g.deeds[what] || 0) + n; };
// The shield has broken, or something has reached the hull: a boss beaten in this fight is not a clean one any more.
export const scar = g => { g.scarred = g.time; };
export const clean = (g, f) => { if (f.since != null && !(g.scarred >= f.since)) did(g, 'clean'); };

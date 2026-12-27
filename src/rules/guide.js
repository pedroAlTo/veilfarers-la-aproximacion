// The arrows at the edge of the screen: they help whoever is lost, without leading by the hand.
// `lost`: seconds without completing anything of what has to be done before the way is shown. `beyond`: how far past the edge a treasure is noticed.
// `story`: the same in the story mode, where what comes next is always one place.
export const GUIDE = { lost: 300, story: 35, beyond: [420, 260] };
const TREASURE = new Set(['chest', 'relic', 'jewel', 'scale', 'hulk']);
// How much of the region is done. Only going up counts: a pod that falls is no progress.
const done = g => g.bossOf[g.here] * 1e4 + g.round[g.here] * 1e3 + g.beacons[g.here] * 100 + (g.cargo || 0) * 10 + (g.load ? 1 : 0);
export function stepGuide(g) { const w = g.way ||= { here: -1, done: 0, since: 0 }, now = done(g); if (g.here !== w.here || now > w.done) w.since = g.time; w.here = g.here; w.done = now; }
export const lost = g => !!g.way && g.time - g.way.since >= (g.tale ? GUIDE.story : GUIDE.lost);
// The nearest treasure that is just outside the picture, or null.
export function treasure(g, inSight = () => false) {
  const p = g.player, [w, h] = GUIDE.beyond; let best = null, far = Infinity;
  for (const o of g.items) { if (!TREASURE.has(o.kind) && !o.pod || o.gone || o.shown != null || inSight(o)) continue; const x = Math.abs(o.x - p.x), y = Math.abs(o.y - p.y), d = Math.hypot(x, y); if (x < g.view.w + w && y < g.view.h + h && d < far && (o.region ?? g.here) === g.here) { best = o; far = d; } }
  return best;
}

// For the author: the story from any of its regions, with what was decided before it, how everybody gets on and how hard it is. It is played like the story itself, and nothing of it is written down.
// The plan goes with the run (`g.tale.test`), so that whoever falls goes back to the same test. `threat` multiplies the clock of the enemies (`clock`, in game.js) here and nowhere else.
import { STAGE } from '../data/index.js';
import { other } from '../story/cast.js';
import { chapters, choices } from '../story/paths.js';
import { HEARTS } from '../story/after.js';
import { depthsOf } from './routes.js';
import { threatOf } from './trial.js';
import { story, newTale, past, from, USUAL } from './tale.js';
import { PARTS, forks } from './tale-book.js';
// `twin`, `rest`: how you get on with the other one of the two, and with everybody else; null is what the story itself would bring. `picks`: what was decided, by its name in story/paths.js.
export const TEST = () => ({ n: 1, way: 'A', zone: '', me: 'hero', threat: .5, safe: 0, twin: null, rest: null, picks: {} });
export const THREATS = [.25, .5, .75, 1, 1.25, 1.5], BONDS = [-5, -3, -1, null, 0, 2, 4, 5];
// Where it can start: each chapter, by each of its ways, and each of the regions that come after the first.
export const spots = () => chapters().flatMap(n => [...(n > 1 && forks(n) ? ['A', 'B'] : ['A']).map(way => ({ n, way, zone: '' })), ...Object.keys(PARTS[n] || {}).map(zone => ({ n, way: 'A', zone }))]);
// The choice of a portal is the way of the chapter behind it. The one that leads to where the test starts is not asked: it is chosen with the region.
const FORK = { route: 2, next: 3, fifth: 5, sixth: 6 }, KEY = { signed: 'signature' };
export function before(plan, name) {
  const { n, me, zone, twin, rest, picks } = plan, way = { [n]: plan.way }, more = {}; for (const [id, v] of Object.entries(picks)) if (FORK[id]) { if (FORK[id] < n) way[FORK[id]] = id === 'route' ? v === 'graveyard' ? 'B' : 'A' : v; } else more[KEY[id] || id] = v;
  const S = n > 1 ? past(n, way, me, name, more, zone) : newTale(me, name), twice = other(me); for (const w of Object.keys(S.ties)) { const to = w === twice ? twin : rest; if (to != null) S.ties[w] = Math.min(to, HEARTS.some(q => q.who === w) ? 5 : 4); } PARTS[n]?.[zone]?.was?.(S); S.test = plan; return S;
}
// What can be decided otherwise before that region.
export const decided = (plan, name) => plan.n > 1 ? choices(before(plan, name)).filter(q => FORK[q.id] !== plan.n) : [];
// One branch more, or the first one again.
export function decide(plan, id, name) { const q = decided(plan, name).find(q => q.id === id); if (!q) return; const i = q.ways.findIndex(([v]) => v === q.took); plan.picks[id] = q.ways[(i + 1) % q.ways.length][0]; }
export function startTest(plan, name, how) { const S = before(JSON.parse(JSON.stringify(plan)), name); if (plan.n > 1) return from(S, how); const g = story(plan.me, name, how); g.tale.test = S.test; g.safe = !!plan.safe; return g; }
// The threat that it starts with, to show it before.
export const threatThen = (plan, name) => { const S = before(plan, name), here = S.path.length - 1; return plan.n > 1 ? threatOf({ time: USUAL(S).time, away: 0, head: 0, dare: 0, here, depths: depthsOf(S.path.map(id => STAGE[id.split(':')[0]])), tale: S }) : 1; };

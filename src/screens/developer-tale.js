// For the author: the story, from any of its regions, with other decisions behind it. The rules are in rules/tale-trial.js.
import { DEFAULT_NAME, other } from '../story/cast.js';
import { headOf } from '../story/paths.js';
import { forks, siteOf, placeOf } from '../rules/tale-book.js';
import { TEST, THREATS, BONDS, spots, decided, decide, threatThen } from '../rules/tale-trial.js';
import { bust } from '../draw/comms.js';
import { read, save } from './common.js';
// What the regions that are not the first of their chapter are for, in the order of the chapter.
const PART = { B: 'The wreck', R: "Corvane's ship", C: 'The Craw', N: 'The night', H: 'Ending: Home', O: "Ending: The Captain's Order", X: 'Ending: One Box' }, step = (list, now, d) => list[Math.min(list.length - 1, Math.max(0, list.indexOf(now) + d))];
export function createTaleTest(ui, { tile, knob }) {
  let plan = TEST(); try { plan = { ...plan, ...JSON.parse(read('trial-tale') || '{}') }; } catch { /* a broken plan starts again */ }
  const all = spots(), name = w => read('name-' + w) || DEFAULT_NAME[w], is = q => q.n === plan.n && q.way === plan.way && q.zone === plan.zone; if (!all.some(is)) plan = { ...plan, n: 1, way: 'A', zone: '' };
  const shot = q => `<img class="shot" src="${ui.preview(siteOf(q.n, q.way, q.zone).replace(/^slipstream:/, 'lane-').replace(/^(?!lane-)/, 'region-'))}" loading="lazy" alt="">`, head = n => `<h3>${headOf(n).join(' / ')}</h3>`, part = q => q.zone ? PART[q.zone] || 'Further on' : q.n > 1 && forks(q.n) ? `The way ${q.way}` : 'The whole chapter', bond = n => n == null ? 'As it goes' : n > 0 ? '+' + n : n;
  const list = () => decided(plan, name(plan.me)), group = (items, of, one) => items.map((q, i) => (i && of(items[i - 1]) === of(q) ? '' : head(of(q))) + one(q)).join('');
  return {
    get plan() { return plan; },
    grid: () => group(all, q => q.n, q => tile(`spot:${q.n}/${q.way}/${q.zone}`, is(q), shot(q), placeOf(q.n, q.way, q.zone), `<small>${part(q)}</small>`)),
    // Each press, the next branch.
    steps() { const items = list(); return items.length ? group(items, q => q.chapter, q => { const i = q.ways.findIndex(([v]) => v === q.took); return tile(`pick:${q.id}`, q.id in plan.picks, `<i class="icon face" style="${bust(q.asked)}"></i>`, q.title, `<small>${q.ways[i]?.[1] ?? ''}</small>`, `${i + 1}/${q.ways.length}`); }) : '<h3>Nothing has been decided yet at the beginning</h3>'; },
    sheet() {
      const items = list(), twice = other(plan.me);
      return `<small>Story / ${headOf(plan.n)[0]}</small><h2>${placeOf(plan.n, plan.way, plan.zone)}</h2><div class="facts"><p>${part(plan)} · Threat <b>${threatThen(plan, name(plan.me))}</b></p><ul class="knobs">${knob('me', 'You are', name(plan.me))}${knob('threat', 'Threat', Math.round(plan.threat * 100) + ' %')}${knob('twin', `With ${name(twice)}`, bond(plan.twin))}${knob('rest', 'With the rest', bond(plan.rest))}${knob('mortal', 'Ship can die', plan.safe ? 'No' : 'Yes')}</ul><p>${items.length} decisions behind it, ${items.filter(q => q.id in plan.picks).length} changed by you. In the story itself the threat is always whole.</p></div><div class="go"><button data-dev="unpick:0" class="plain slim">Decisions as they were</button><button data-go="taletest">Start test</button></div>`;
    },
    turn: {
      spot: v => { const [n, way, zone] = v.split('/'); Object.assign(plan, { n: +n, way, zone }); }, pick: v => decide(plan, v, name(plan.me)), unpick: () => { plan.picks = {}; },
      me: () => { plan.me = other(plan.me); }, threat: v => { plan.threat = step(THREATS, plan.threat, +v); }, twin: v => { plan.twin = step(BONDS, plan.twin, +v); }, rest: v => { plan.rest = step(BONDS, plan.rest, +v); }, mortal: () => { plan.safe = +!plan.safe; },
    },
    keep: () => save('trial-tale', JSON.stringify(plan)),
  };
}

// The workshop: cores in exchange for improvements that stay for ever.
import { PERKS, ROMAN, perkGrade } from '../data/index.js';
import { cores, bar, ticks, scope } from './common.js';
const ALL = Object.keys(PERKS);
export function createWorkshop(ui) {
  const { log } = ui; let shown = ALL[0], sure = false;
  const tile = id => { const p = PERKS[id], n = log.level(id), c = log.cost(id); return `<button data-tier="${perkGrade(id)}" data-pick="${id}" class="tile unit${c ? c > log.totals.cores ? ' far' : '' : ' full'}" aria-pressed="${id === shown}" aria-label="${p.name}, level ${n} of ${p.max}. ${p.say}. ${c ? `Costs ${cores(c)}` : 'Complete'}">${ui.icon(id, 'perk-')}<span><b>${p.name}</b>${ticks(n, p.max)}</span><em>${c ? `${c}<i class="gem"></i>` : 'Max'}</em></button>`; };
  function sheet(id) {
    const p = PERKS[id], n = log.level(id), c = log.cost(id), short = c - log.totals.cores;
    return `<small>Workshop / ${String(ALL.indexOf(id) + 1).padStart(2, '0')}<b class="rung">Tier ${ROMAN[perkGrade(id)]}</b></small>${scope(ui.icon(id, 'perk-'))}<h2>${p.name}</h2><div class="facts"><p>${p.say}${p.max > 1 ? ' per level' : ''}</p>${ticks(n, p.max)}<small>Level ${n} / ${p.max}</small></div><div class="go">${!c ? '<button disabled>Complete</button>' : short > 0 ? `<button disabled>Need ${cores(short)} more</button>` : `<button data-perk="${id}">Buy level ${n + 1}: ${cores(c)}</button>`}</div>`;
  }
  const refund = () => `<div class="shade"><div class="card"><h1>Refund everything?</h1><p>You get ${cores(log.spent)} back and all the workshop levels go to zero.</p><div class="go"><button data-go="workshop" class="plain">Cancel</button><button data-go="refund">Refund</button></div></div></div>`;
  return {
    get shown() { return shown; }, set shown(id) { shown = id; }, get sure() { return sure; }, set sure(v) { sure = v; },
    html: () => `<div class="deck"${sure ? ' inert' : ''}>${bar('Workshop', 'Permanent upgrades', 'workback', log.totals.cores, log.spent ? `<button data-go="review" class="plain slim warm">Refund: ${log.spent}</button>` : '')}<div class="split"><div class="grid units" data-scroll>${ALL.map(tile).join('')}</div><aside class="glass" data-tier="${perkGrade(shown)}">${sheet(shown)}</aside></div></div>${sure ? refund() : ''}`,
    buy(id) { if (log.buy(id)) { ui.audio.play({ type: 'perk' }); return true; } ui.toast(log.cost(id) ? `You need ${cores(log.cost(id) - log.totals.cores)} more` : 'Already complete'); ui.audio.play({ type: 'locked' }); return false; },
  };
}

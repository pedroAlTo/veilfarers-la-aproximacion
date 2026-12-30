// The workshop: cores in exchange for improvements that stay for ever.
import { PERKS, ROMAN, perkGrade } from '../data/index.js';
import { cores, bar, label, ticks, scope } from './common.js';
import { tr } from '../lang/index.js';
const ALL = Object.keys(PERKS);
export function createWorkshop(ui) {
  const { log } = ui; let shown = ALL[0], sure = false;
  const tile = id => { const p = PERKS[id], n = log.level(id), c = log.cost(id); return `<button data-tier="${perkGrade(id)}" data-pick="${id}" class="tile unit${c ? c > log.totals.cores ? ' far' : '' : ' full'}" aria-pressed="${id === shown}" aria-label="${tr('{name}, level {n} of {max}. {text}.', { name: p.name, n, max: p.max, text: p.say })} ${c ? tr('Costs {price}', { price: cores(c) }) : tr('Complete')}">${ui.icon(id, 'perk-')}<span>${label(p.name)}${ticks(n, p.max)}</span><em>${c ? `${c}<i class="gem"></i>` : tr('Max')}</em></button>`; };
  function sheet(id) {
    const p = PERKS[id], n = log.level(id), c = log.cost(id), short = c - log.totals.cores;
    return `<small>${tr('Workshop')} / ${String(ALL.indexOf(id) + 1).padStart(2, '0')}<b class="rung">${tr('Tier {n}', { n: ROMAN[perkGrade(id)] })}</b></small>${scope(ui.icon(id, 'perk-'))}<h2>${p.name}</h2><div class="facts"><p>${p.max > 1 ? tr('{what} per level', { what: p.say }) : p.say}</p>${ticks(n, p.max)}<small>${tr('Level {n} / {max}', { n, max: p.max })}</small></div><div class="go">${!c ? `<button disabled>${tr('Complete')}</button>` : short > 0 ? `<button disabled>${tr('Need {price} more', { price: cores(short) })}</button>` : `<button data-perk="${id}">${tr('Buy level {n}: {price}', { n: n + 1, price: cores(c) })}</button>`}</div>`;
  }
  const refund = () => `<div class="shade"><div class="card"><h1>${tr('Refund everything?')}</h1><p>${tr('You get {price} back and all the workshop levels go to zero.', { price: cores(log.spent) })}</p><div class="go"><button data-go="workshop" class="plain">${tr('Cancel')}</button><button data-go="refund">${tr('Refund')}</button></div></div></div>`;
  return {
    get shown() { return shown; }, set shown(id) { shown = id; }, get sure() { return sure; }, set sure(v) { sure = v; },
    html: () => `<div class="deck"${sure ? ' inert' : ''}>${bar(tr('Workshop'), tr('Permanent upgrades'), 'workback', log.totals.cores, log.spent ? `<button data-go="review" class="plain slim warm">${tr('Refund: {n}', { n: log.spent })}</button>` : '')}<div class="split"><div class="grid units" data-scroll>${ALL.map(tile).join('')}</div><aside class="glass" data-tier="${perkGrade(shown)}">${sheet(shown)}</aside></div></div>${sure ? refund() : ''}`,
    buy(id) { if (log.buy(id)) { ui.audio.play({ type: 'perk' }); return true; } ui.toast(log.cost(id) ? tr('You need {price} more', { price: cores(log.cost(id) - log.totals.cores) }) : tr('Already complete')); ui.audio.play({ type: 'locked' }); return false; },
  };
}

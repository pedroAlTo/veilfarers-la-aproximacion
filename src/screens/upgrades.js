// What is offered at each level and chest, and the list of what the ship carries.
import { WEAPONS, MODULES, FUSIONS, TIERS, POWER, MAX_LEVEL } from '../data/index.js';
import { rerollCost, extraCost } from '../rules/game.js';
import { mates, levelOf } from '../rules/fusions.js';
import { CAT } from './common.js';
const pips = (n, evolved) => evolved ? '<span class="evo">Evolved</span>' : `<span class="pips">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(MAX_LEVEL - n)}</span>`;
// «+10% damage» three times reads better as «+30% damage».
function sum(o) { const c = MODULES[o.id], list = c.say.slice(o.from, o.to), n = list.length; if (o.id === 'magnet') return [list.at(-1)]; return o.id === 'shield' ? [list.at(-1), ...(n > 1 ? list.slice(0, -1).filter(t => t.startsWith('Faster') && !list.at(-1).startsWith('Faster')).slice(-1) : [])] : [list[0].replace(/\d+(\.\d+)?/, d => +(d * n).toFixed(1))]; }
function offerText(o) { if (o.kind === 'evolution') return WEAPONS[o.id].evolution.text; const c = CAT(o.id); if (o.kind === 'fusion') return `${o.from ? '' : c.text + '<br>'}${c.say[o.to - 1]}`; const lines = o.kind === 'module' ? sum(o) : c.say.slice(Math.max(1, o.from), o.to).filter(Boolean); if (!o.from) lines.unshift(c.text); if (o.power) lines.push(`+${Math.round(o.power * POWER * 100)}% damage`); return lines.join('<br>'); }
export function createUpgrades(ui) {
  const { icon } = ui, waiting = id => Object.keys(ui.g.weapons).find(k => WEAPONS[k].needs === id && !ui.g.evolved[k]);
  // Evolutions of two upgrades are told only when the other half is on board or the evolution is already known.
  const pair = id => mates(id).find(([f, m]) => !ui.g.fused[f] && (levelOf(ui.g, m) || ui.log.totals['fusion_' + f]));
  function hint(o) {
    if (o.kind !== 'module' && o.kind !== 'weapon') return '';
    const q = pair(o.id), w = o.kind === 'module' && waiting(o.id), own = o.kind === 'weapon' && !ui.g.evolved[o.id] && WEAPONS[o.id].needs; return (own ? `<small>Evolves with ${MODULES[own].name}</small>` : '') + (w ? `<small class="good">Evolves your ${WEAPONS[w].name}</small>` : '') + (q ? `<small class="good">Max it with ${CAT(q[1]).name} to evolve</small>` : '');
  }
  function card(o, i) {
    const c = CAT(o.id), tier = TIERS[o.tier], evo = o.kind === 'evolution', first = o.kind === 'fusion' && !o.from, mate = o.kind === 'weapon' ? !ui.g.evolved[o.id] && c.needs || pair(o.id)?.[1] : o.kind === 'module' ? pair(o.id)?.[1] || waiting(o.id) : '', slots = first ? c.of.map(m => `<span class="slot">${icon(m)}</span>`).join('') + '<span class="slot">★</span>' : `<span class="slot">${evo ? '★' : `<i>Lv</i>${o.to}`}</span><span class="slot up">${evo ? 'Evo' : `+${tier.gain}`}</span><span class="slot">${mate ? icon(mate) : ''}</span>`;
    return `<button data-buy="${i}" class="offer ${tier.id}${evo || first ? ' evolve' : ''}" ${o.sold ? 'disabled' : ''}><span class="frame"><strong>${evo ? c.evolution.name : c.name}</strong><span class="big">${icon(o.id, evo ? 'evo-' : '')}</span>${slots}<em>${o.sold ? 'Installed' : `<kbd>${i + 1}</kbd> ${evo || first ? 'Evolution' : tier.name}`}</em></span><span class="step">${evo ? c.name : first ? c.of.map(m => CAT(m).name).join(' + ') : !o.from ? 'New' : o.from === o.to ? 'More power' : `${o.kind === 'fusion' ? 'Rank' : 'Level'} ${o.from} → ${o.to}`}</span><span class="text">${offerText(o)}</span>${hint(o)}</button>`;
  }
  return {
    html() {
      const g = ui.g, kind = g.shop, paid = g.taken, title = g.rich ? 'Diamond Chest' : kind === 'chest' ? 'Chest' : kind === 'relic' ? 'Precursor Relic' : g.level === 1 ? 'Fit out your ship' : `Level ${g.level}`, cost = rerollCost(g);
      return `<div class="store${g.rich ? ' rich' : ''}"><h1>${title}</h1><p>${paid ? `You can buy another for ${extraCost(g)} credits` : g.rich ? 'Five options and twice the luck. Choose one' : 'Choose an upgrade'}</p><div class="offers" data-n="${g.offers.length}">${g.offers.map(card).join('')}</div><div class="go">${paid ? '<button data-go="leave">Continue</button>' : `<button data-go="reroll" class="plain" ${g.credits < cost ? 'disabled' : ''}>Reroll: ${cost ? `${cost} credits` : `free, ${g.free} left`}</button>`}<span class="purse">You have ${g.credits}</span></div></div>`;
    },
    build() { const g = ui.g, all = { ...g.weapons, ...g.modules, ...g.fused }; return `<div class="build">${Object.entries(all).map(([id, n]) => { const w = WEAPONS[id], q = !FUSIONS[id] && pair(id); return `<div>${icon(id, g.evolved[id] ? 'evo-' : '')}<p><b>${g.evolved[id] ? w.evolution.name : CAT(id).name}</b>${pips(n, g.evolved[id])}${w?.needs && !g.evolved[id] ? `<small>Evolves with ${MODULES[w.needs].name}</small>` : ''}${q ? `<small>Evolves with ${CAT(q[1]).name}</small>` : FUSIONS[id] ? `<small>${FUSIONS[id].say[n - 1]}</small>` : ''}</p></div>`; }).join('')}</div>`; },
  };
}

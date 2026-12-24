// What is offered at each level and chest, and the list of what the ship carries.
import { WEAPONS, MODULES, FUSIONS, TIERS, POWER, MAX_LEVEL, TOP_RANK } from '../data/index.js';
import { rerollCost, extraCost, stats, AID } from '../rules/game.js';
import { mates, levelOf } from '../rules/fusions.js';
import { CAT } from './common.js';
const pips = (n, max) => `<span class="pips${max > MAX_LEVEL ? ' ten' : ''}">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(max - n)}</span>`;
// «+10% damage» three times reads better as «+30% damage».
function sum(o) { const c = MODULES[o.id], list = c.say.slice(o.from, o.to), n = list.length; if (o.id === 'magnet' || c.tier) return [list.at(-1)]; return o.id === 'shield' ? [list.at(-1), ...(n > 1 ? list.slice(0, -1).filter(t => t.startsWith('Faster') && !list.at(-1).startsWith('Faster')).slice(-1) : [])] : [list[0].replace(/\d+(\.\d+)?/, d => +(d * n).toFixed(1))]; }
function offerText(o, ui) { if (o.kind === 'evolution') return WEAPONS[o.id].evolution.text; const c = CAT(o.id); if (o.kind === 'fusion') return `${o.from ? '' : c.text + '<br>'}${c.say[o.to - 1]}`; const lines = o.kind === 'module' ? sum(o) : ui.g.evolved[o.id] ? [] : c.say.slice(Math.max(1, o.from), o.to).filter(Boolean); if (!o.from) lines.unshift(c.text); if (o.power) lines.push(`+${Math.round(o.power * POWER * 100)}% damage`); return lines.join('<br>'); }
export function createUpgrades(ui) {
  const { icon } = ui, waiting = id => Object.keys(ui.g.weapons).find(k => WEAPONS[k].needs === id && !ui.g.evolved[k]);
  // Evolutions of two upgrades are told only when the other half is on board or the evolution is already known.
  const pair = id => mates(ui.g.evolved[id] ? 'evo_' + id : id).find(([f, m]) => !ui.g.fused[f] && (levelOf(ui.g, m) || ui.log.totals['fusion_' + f]));
  function hint(o) {
    if (o.kind === 'evolution') return ''; const q = pair(o.id), w = o.kind === 'module' && waiting(o.id), own = o.kind === 'weapon' && !ui.g.evolved[o.id] && WEAPONS[o.id].needs; return (own ? `<small>Evolves with ${MODULES[own].name}</small>` : '') + (w ? `<small class="good">Evolves your ${WEAPONS[w].name}</small>` : '') + (q ? `<small class="good">Level 5 with ${CAT(q[1]).name} evolves</small>` : '');
  }
  // Hull or credits, when there is nothing left to improve.
  function aid(o, i) { const n = AID[o.id][o.tier], fix = o.id === 'repair', tier = TIERS[o.tier]; return `<button data-buy="${i}" class="offer ${tier.id}" ${o.sold || ui.g.taken ? 'disabled' : ''}><span class="frame"><strong>${fix ? 'Repairs' : 'Credits'}</strong><span class="big">${icon(o.id)}</span><span class="slot"></span><span class="slot up">+${fix ? Math.round(n * 100) + '%' : n}</span><span class="slot"></span><em>${o.sold ? 'Taken' : `<kbd>${i + 1}</kbd> ${tier.name}`}</em></span><span class="step">Supplies</span><span class="text">${fix ? `Restores ${Math.round(stats(ui.g).hull * n)} hull` : `${n} credits`}</span></button>`; }
  function card(o, i) {
    if (o.kind === 'aid') return aid(o, i);
    const c = CAT(o.id), fresh = !o.from && c.tier && o.kind !== 'fusion' ? ` <i class="mk">Mk ${c.tier}</i>` : '', tier = TIERS[o.tier], evo = o.kind === 'evolution', high = o.kind === 'weapon' && !!ui.g.evolved[o.id], first = o.kind === 'fusion' && !o.from, mate = o.kind === 'weapon' ? !ui.g.evolved[o.id] && c.needs || pair(o.id)?.[1] : o.kind === 'module' ? pair(o.id)?.[1] || waiting(o.id) : '', slots = first ? c.of.map(m => `<span class="slot">${icon(m)}</span>`).join('') + '<span class="slot">★</span>' : `<span class="slot">${evo ? '★' : `<i>Lv</i>${o.to}`}</span><span class="slot up">${evo ? 'Evo' : `+${tier.gain}`}</span><span class="slot">${mate ? icon(mate) : ''}</span>`;
    return `<button data-buy="${i}" class="offer ${tier.id}${evo || first ? ' evolve' : ''}" ${o.sold ? 'disabled' : ''}><span class="frame"><strong>${evo || high ? c.evolution.name : c.name}</strong><span class="big">${icon(o.id, evo || high ? 'evo-' : '')}</span>${slots}<em>${o.sold ? 'Installed' : `<kbd>${i + 1}</kbd> ${evo || first ? 'Evolution' : tier.name}`}</em></span><span class="step">${evo ? c.name : first ? c.of.map(m => CAT(m).name).join(' + ') : !o.from ? 'New' + fresh : o.from === o.to ? 'More power' : `Level ${o.from} → ${o.to}`}</span><span class="text">${offerText(o, ui)}</span>${hint(o)}</button>`;
  }
  return {
    html() {
      const g = ui.g, kind = g.shop, paid = g.taken, title = g.rich ? 'Diamond Chest' : kind === 'chest' ? 'Chest' : kind === 'relic' ? 'Precursor Relic' : g.level === 1 ? 'Fit out your ship' : `Level ${g.level}`, cost = rerollCost(g);
      return `<div class="store${g.rich ? ' rich' : ''}"><h1>${title}</h1><p>${paid ? `You can buy another for ${extraCost(g)} credits` : g.rich ? 'Five options and twice the luck. Choose one' : g.offers.every(o => o.kind === 'aid') ? 'Everything on board is at its best. Take supplies' : 'Choose an upgrade'}</p><div class="offers" data-n="${g.offers.length}">${g.offers.map(card).join('')}</div><div class="go">${paid ? '<button data-go="leave">Continue</button>' : `<button data-go="reroll" class="plain" ${g.credits < cost || g.offers.every(o => o.kind === 'aid') ? 'disabled' : ''}>Reroll: ${cost ? `${cost} credits` : `free, ${g.free} left`}</button>`}<span class="purse">You have ${g.credits}</span></div></div>`;
    },
    build() { const g = ui.g, all = { ...g.weapons, ...g.modules, ...g.fused }; return `<div class="build">${Object.entries(all).map(([id, n]) => { const w = WEAPONS[id], q = pair(id); return `<div>${icon(id, g.evolved[id] ? 'evo-' : '')}<p><b>${g.evolved[id] ? w.evolution.name : CAT(id).name}</b>${pips(w && g.evolved[id] ? levelOf(g, 'evo_' + id) : n, FUSIONS[id] || g.evolved[id] ? TOP_RANK : MAX_LEVEL)}${w?.needs && !g.evolved[id] ? `<small>Evolves with ${MODULES[w.needs].name}</small>` : ''}${FUSIONS[id] ? `<small>${FUSIONS[id].say[n - 1]}</small>` : ''}${q ? `<small>Evolves with ${CAT(q[1]).name}</small>` : ''}</p></div>`; }).join('')}</div>`; },
  };
}

// The workshop: cores in exchange for improvements that stay for ever.
import { PERKS } from '../data/index.js';
import { cores } from './common.js';
export function createWorkshop(ui) {
  const { log } = ui;
  // The hangar behind it, with the chosen ship floating over the platform. The delay keeps it going when the page is written again.
  const dock = () => { const src = ui.picture(ui.view.S.portrait(ui.view.ship)), late = `style="animation-delay:-${(performance.now() / 1000 % 60).toFixed(2)}s"`; return `<div class="dock" aria-hidden="true"><div><i ${late}></i><img class="mirror" ${late} src="${src}" alt=""><img ${late} src="${src}" alt=""></div></div>`; };
  return {
    html: () => `${dock()}<div class="card wide workshop"><h1>Workshop</h1><p class="purse2">You have <b>${cores(log.totals.cores)}</b><i class="gem"></i></p><p>Cores drop from elites, bosses and missions, and you keep them even if you lose the ship. These upgrades last forever.</p><div class="perks">${Object.entries(PERKS).map(([id, p]) => {
      const n = log.level(id), c = log.cost(id); return `<button data-perk="${id}" class="plain perk${c ? '' : ' full'}${c && c <= log.totals.cores ? '' : ' far'}" aria-label="${p.name}, level ${n} of ${p.max}. ${p.say}. ${c ? `Costs ${cores(c)}` : 'Complete'}">${ui.icon(id, 'perk-')}<span><b>${p.name}</b><small>${p.say}</small><span class="pips">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(p.max - n)}</span></span><em>${c ? `${c}<i class="gem"></i>` : 'Complete'}</em></button>`;
    }).join('')}</div><div class="go"><button data-go="workback">Back</button>${log.spent ? `<button data-go="refund" class="plain">Refund everything: ${cores(log.spent)}</button>` : ''}</div></div>`,
    buy(id) { if (log.buy(id)) { ui.audio.play({ type: 'perk' }); return true; } ui.toast(log.cost(id) ? `You need ${cores(log.cost(id) - log.totals.cores)} more` : 'Already complete'); ui.audio.play({ type: 'locked' }); return false; },
  };
}

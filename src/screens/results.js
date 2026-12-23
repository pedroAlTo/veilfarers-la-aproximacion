// Pause, lost ship and arrival.
import { STAGES, SHIPS, MISSIONS } from '../data/index.js';
import { BEACONS } from '../rules/game.js';
import { ZOOMS } from '../draw/view.js';
import { time } from './common.js';
export function createResults(ui) {
  const mission = () => MISSIONS[ui.g.missions[ui.g.here]], totals = () => { const g = ui.g; return `<ul class="stats"><li><b>${time(g.time)}</b>time</li><li><b>${g.level}</b>level</li><li><b>${g.kills}</b>destroyed</li><li><b>${g.secrets}/${g.secretTotal}</b>secrets</li><li class="core"><b>+${g.cores}</b>cores</li></ul>${ui.won.length ? `<div class="prize">${ui.won.map(id => `<p><img src="${ui.view.S.poster[id]}" alt=""><b>${SHIPS[id].name}</b> is now in the hangar</p>`).join('')}</div>` : ''}`; };
  const work = () => `<button data-go="workshop" class="plain">Workshop: ${ui.log.totals.cores}<i class="gem"></i></button>`;
  return {
    pause: () => { const g = ui.g; return `<div class="card wide"><h1>Paused</h1><canvas id="bigmap" aria-label="Map of the region"></canvas><p>${STAGES[g.here].name}. Mission ${g.round[g.here] + 1} of 2, ${mission().name}: ${Math.min(BEACONS, g.beacons[g.here])} of ${BEACONS}. ${mission().text} Secrets ${g.secrets} of ${g.secretTotal}. Cores ${g.cores}.</p>${ui.upgrades.build()}<div class="go"><button data-go="resume">Resume</button><button data-go="start" class="plain">Start over</button><button data-go="hangar" class="plain">Change ship</button><button data-go="zoom" class="plain">Camera: <span id="zoomname">${ZOOMS[ui.view.zoom][1]}</span></button>${ui.extras()}</div></div>`; },
    over: () => `<div class="card"><h1>Ship lost</h1><p>${STAGES[ui.g.stage].name}</p>${totals()}<div class="go">${ui.g.stage ? '<button data-go="retry">Retry this region</button><button data-go="start" class="plain">Start over</button>' : '<button data-go="start">New run</button>'}${work()}<button data-go="hangar" class="plain">Change ship</button></div></div>`,
    win: () => `<div class="card"><h1>Prosperity in Sight</h1><p>The freighter is intact. The lights are still on and nobody answers. The hatch opens by itself.</p>${totals()}${ui.upgrades.build()}<div class="go"><button data-go="start">New run</button>${work()}<button data-go="hangar" class="plain">Change ship</button></div></div>`,
  };
}

// Pause, lost ship and arrival.
import { STAGES, SHIPS, MISSIONS } from '../data/index.js';
import { BEACONS, home } from '../rules/game.js';
import { rimOf, nameOf } from '../draw/portals.js';
import { PLACES } from '../draw/places.js';
import { ZOOMS } from '../draw/view.js';
import { scene } from './arrival.js';
import { frame as picture } from '../draw/pictures.js';
import { time } from './common.js';
export function createResults(ui) {
  const mission = () => MISSIONS[ui.g.missions[ui.g.here]], totals = () => { const g = ui.g; return `<ul class="stats"><li><b>${time(g.time)}</b>time</li><li><b>${g.level}</b>level</li><li><b>${g.kills}</b>destroyed</li><li><b>${g.secrets}/${g.secretTotal}</b>secrets</li><li class="core"><b>+${g.cores}</b>cores</li></ul>${ui.won.length ? `<div class="prize">${ui.won.map(id => `<p><img src="${ui.view.S.poster[id]}" alt=""><b>${SHIPS[id].name}</b> is now in the hangar</p>`).join('')}</div>` : ''}`; };
  // The regions of the run so far, and the portals that are open.
  const way = () => { const g = ui.g; return `<ol class="way" aria-label="Route">${g.route.map((k, i) => `<li${i === g.here ? ' aria-current="step"' : ''} style="--rim:${PLACES[k].rim}">${STAGES[k].name}</li>`).join('')}${g.portals.length ? `<li class="next">${g.portals.map(o => `<span style="--rim:${rimOf(o)}">${nameOf(o)}</span>`).join('<i>or</i>')}</li>` : ''}</ol>`; };
  const hunt = () => { const g = ui.g, n = Math.max(0, Math.ceil(g.doom - g.time)); return g.slain ? '' : `<p class="hunt">${g.beast || g.scent ? 'The Devourer is after you' : `The Devourer arrives in <b>${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}</b>. Each region you pass puts it further away.`}</p>`; };
  const work = () => `<button data-go="workshop" class="plain">Workshop: ${ui.log.totals.cores}<i class="gem"></i></button>`;
  // In a test of the author: the same again, another one, or the Devourer at once.
  const again = first => ui.trial ? `<button data-go="trial"${first ? '' : ' class="plain"'}>Repeat test</button><button data-go="dev" class="plain">Change test</button>` : '', call = () => ui.trial && !ui.g.beast && !home(ui.g).lane ? '<button data-go="summon" class="plain">Devourer: now</button>' : '';
  return {
    pause: () => { const g = ui.g; return `<div class="card wide paused"><div class="top"><h1>Paused</h1><p class="note">Tactical map / ${home(g).name}</p></div><canvas id="bigmap" aria-label="Map of the region"></canvas>${way()}<div class="top"><p class="note">${home(g).room ? 'Secret room' : home(g).lane ? 'Extra stage' : `Mission ${g.round[g.here] + 1} of 2 · ${mission().name} ${Math.min(BEACONS, g.beacons[g.here])}/${BEACONS}`}</p><p class="sums">Secrets ${g.secrets}/${g.secretTotal}<span>Cores ${g.cores}</span></p></div><p>${home(g).room || home(g).lane ? home(g).text : mission().text}</p>${hunt()}${ui.upgrades.build()}<div class="go"><button data-go="resume">Resume</button>${again()}${call()}<button data-go="start" class="plain">Start over</button><button data-go="hangar" class="plain">Change ship</button><button data-go="abortask" class="plain">Abort mission</button><button data-go="zoom" class="plain">Camera: <span id="zoomname">${ZOOMS[ui.view.zoom][1]}</span></button>${g.auto == null ? '' : `<button data-go="auto" class="plain">Supplies: ${{ repair: 'always repairs', credit: 'always credits' }[g.auto] || 'ask me'}</button>`}${ui.extras()}</div></div>`; },
    abort: () => `<div class="shade"><div class="card"><h1>Abort mission?</h1><p>This run ends here and you go back to the main screen. The cores, ships and records you have earned are kept.</p><div class="go"><button data-go="resume">Keep playing</button><button data-go="abort" class="plain">Abort mission</button></div></div></div>`,
    over: () => `${scene(ui.g.route[ui.g.here])}<div class="card"><h1>Ship lost</h1>${way()}${totals()}<div class="go">${ui.trial ? again(true) : ui.g.stage ? '<button data-go="retry">Retry this region</button><button data-go="start" class="plain">Start over</button>' : '<button data-go="start">New run</button>'}${work()}<button data-go="hangar" class="plain">Change ship</button></div></div>`,
    win: () => `<div class="scene"><img src="${picture('paint-galaxy.webp')}" alt=""></div><div class="card"><h1>Prosperity in Sight</h1><p>The freighter is intact. The lights are still on and nobody answers. The hatch opens by itself.</p>${way()}${totals()}${ui.upgrades.build()}<div class="go">${again(true)}<button data-go="start"${ui.trial ? ' class="plain"' : ''}>New run</button>${work()}<button data-go="hangar" class="plain">Change ship</button></div></div>`,
  };
}

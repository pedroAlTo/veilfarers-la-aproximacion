// The first screen, over the hangar, and how to play.
import { SHIPS } from '../data/index.js';
import { desktop, load, time, bank, scope } from './common.js';
import { meters, guns } from './fleet.js';
import { version } from '../../package.json';
export function createTitle(ui) {
  const { log, view, pad } = ui, kbd = i => `<kbd>${pad.name(i)}</kbd>`;
  const padControls = all => `<dl><dt>Move</dt><dd>Stick or D-pad. The ship never stops; pull back to turn around</dd><dt>Fire</dt><dd>Automatic</dd><dt>Power</dt><dd>${kbd(0)}, ${kbd(2)} or ${kbd(7)}. Hope charges it as you destroy enemies</dd><dt>Slipstream</dt><dd>${kbd(0)} fires; hold it to charge, let go to shoot. ${kbd(2)} or ${kbd(7)}: ship power</dd><dt>Zoom</dt><dd>${kbd(4)} · ${kbd(5)}</dd><dt>Pause and map</dt><dd>${kbd(9)}</dd>${all ? `<dt>In menus</dt><dd>${kbd(0)} accepts · ${kbd(1)} goes back</dd>` : ''}</dl>`;
  const controls = () => ui.usingPad ? padControls() : ui.input.touched || matchMedia('(pointer:coarse)').matches
    ? '<dl><dt>Move</dt><dd>Slide your finger: the further, the faster. The ship never stops; pull well back to turn around</dd><dt>Fire</dt><dd>Automatic</dd><dt>Power</dt><dd>Button. Hope charges it as you destroy enemies</dd><dt>Slipstream</dt><dd>The same button fires; hold it to charge, let go to shoot. The small one is the ship power</dd></dl>'
    : `<dl><dt>Move</dt><dd>Arrows or WASD. The ship never stops; press back to turn around</dd><dt>Fire</dt><dd>Automatic</dd><dt>Power</dt><dd>Space or Enter. Hope charges it as you destroy enemies</dd><dt>Slipstream</dt><dd>Space or Enter fires; hold it to charge, let go to shoot. X or Shift: ship power</dd><dt>Camera</dt><dd>Mouse wheel, + or −</dd><dt>Pause and map</dt><dd>P or Esc</dd><dt>Gamepad</dt><dd>${pad.live ? 'Connected' : 'Plug it in and press a button. If nothing happens, open Gamepad'}</dd></dl>`;
  // The ship over the platform. The delay keeps it going when the page is written again.
  const dock = () => { const front = view.ship === 'vanguard', src = ui.picture(front ? 'hangar-vanguard.webp' : view.S.portrait(view.ship)), late = `style="animation-delay:-${(performance.now() / 1000 % 60).toFixed(2)}s"`; return `<div class="dock${front ? ' front' : ''}" aria-hidden="true"><div><i ${late}></i><img class="mirror" ${late} src="${src}" alt=""><img ${late} src="${src}" alt=""></div></div>`; };
  const KEYS = [['start', 'Launch'], ['fleet', 'Select ship'], ['workshop', 'Workshop'], ['collection', 'Upgrades']];
  return {
    padControls,
    html() {
      const s = SHIPS[view.ship], t = log.totals, best = [load('best') && `Best time ${time(load('best'))}`, t.deepest > 1 && `Furthest: region ${t.deepest}`, t.rooms && `Secret rooms ${t.rooms}`].filter(Boolean).join(' · ');
      return `${dock()}<div class="deck home"><div class="tools">${bank(t.cores)}<button data-go="controls" class="plain slim">Controls</button><button data-go="hard" class="plain slim" title="Hard: walls take a tenth of your hull">${load('hard') ? 'Hard: walls hurt' : 'Difficulty: Normal'}</button><button data-go="wipeask" class="plain slim" title="For testing: ships, workshop and records go back to nothing">Reset progress</button><button data-go="dev" class="plain slim" title="For testing: any boss, with any ship and equipment">Developer</button>${ui.extras('slim')}${desktop ? '<button data-go="quit" class="plain slim">Quit</button>' : ''}</div>
        <section class="lobby"><img class="logo" src="${ui.picture('logo.png')}" alt="VeilFarers"><h1>The Approach</h1><p>The <b>Prosperity</b> vanished six months ago. Its signal is back, on the far side of the storm. Reach the freighter.</p><nav>${KEYS.map(([go, name], i) => `<button data-go="${go}" class="key${i ? ' plain' : ''}"><small>0${i + 1}</small>${name}</button>`).join('')}</nav></section>
        <div class="readout panel">${scope(`<img src="${view.S.poster[view.ship]}" alt="">`)}<div><small>Active ship / ${s.role}</small><strong>${s.name}</strong></div>${meters(s)}<div><small>Starting ${Object.keys(s.start).length > 1 ? 'weapons' : 'weapon'}</small>${guns(ui, s)}</div><div><small>Special power</small><strong class="power">${s.power.name}</strong></div></div><p class="version">${best ? best + ' · ' : ''}Version ${version.replace(/\.0$/, '')}</p></div>`;
    },
    wipe: () => `<div class="shade"><div class="card"><h1>Reset progress?</h1><p>Every ship you have unlocked, the workshop, your ${log.totals.cores} cores, missions, secrets and records go back to nothing. It cannot be undone.</p><div class="go"><button data-go="home" class="plain">Cancel</button><button data-go="wipe">Reset everything</button></div></div></div>`,
    controls: () => `<div class="card"><h1>Flight controls</h1>${controls()}<div class="go"><button data-go="home">Close</button><button data-go="pads" class="plain">Gamepad</button></div></div>`,
  };
}

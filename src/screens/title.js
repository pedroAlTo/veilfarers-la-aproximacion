// The first screen: the hangar with all the ships and how to play.
import { SHIPS, WEAPONS } from '../data/index.js';
import { load, time } from './common.js';
import { version } from '../../package.json';
const FLEET = Object.keys(SHIPS), meter = (name, n) => `<li>${name}<i>${'<b class="on"></b>'.repeat(n)}${'<b></b>'.repeat(6 - n)}</i></li>`;
export function createTitle(ui) {
  const { log, view, icon, pad } = ui, kbd = i => `<kbd>${pad.name(i)}</kbd>`;
  function sheet(id) {
    const s = SHIPS[id], open = log.open(id); if (!open && s.secret) return `<div class="sheet shut"><div><h2>Unknown ship</h2><small>Secret</small><img class="model unknown" src="${view.S.poster[id]}" alt=""></div><div><p class="lock">${s.secret}</p></div></div>`; const [n, need] = log.progress(id), power = `<p><b>${s.power.name}.</b> ${s.power.text}</p>`;
    const known = `<ul class="bars">${meter('Speed', s.bars[0])}${meter('Hull', s.bars[1])}${meter('Attack', s.bars[2])}</ul><p class="guns">${Object.keys(s.start).map(w => `${icon(w)}<span>${WEAPONS[w].name}</span>`).join('')}</p><p>${s.passive}</p>${power}`;
    const shut = `<p class="lock">${s.unlock?.text}</p>${need > 1 ? `<i class="count"><b style="width:${n / need * 100}%"></b></i><p>${n} of ${need}</p>` : ''}${power}`;
    return `<div class="sheet${open ? '' : ' shut'}"><div><h2>${s.name}</h2><small>${s.role}</small><img class="model" src="${view.S.poster[id]}" alt=""></div><div>${open ? known : shut}</div></div>`;
  }
  const hangar = () => `<p class="tally2">Hangar: ${FLEET.filter(log.open).length} of ${FLEET.length} ships</p><div class="hangar" role="group" aria-label="Ship">${FLEET.map(id => `<button class="plain${log.open(id) ? '' : SHIPS[id].secret ? ' shut secret' : ' shut'}" data-ship="${id}" aria-pressed="${ui.shown === id}" aria-label="${log.open(id) ? SHIPS[id].name : SHIPS[id].secret ? 'Secret ship, locked' : SHIPS[id].name + ', locked'}"><img src="${view.S.poster[id]}" alt=""></button>`).join('')}</div>`;
  const padControls = all => `<dl><dt>Move</dt><dd>Stick or D-pad. The ship never stops; pull back to turn around</dd><dt>Fire</dt><dd>Automatic</dd><dt>Power</dt><dd>${kbd(0)}, ${kbd(2)} or ${kbd(7)}. Hope charges it as you destroy enemies</dd><dt>Zoom</dt><dd>${kbd(4)} · ${kbd(5)}</dd><dt>Pause and map</dt><dd>${kbd(9)}</dd>${all ? `<dt>In menus</dt><dd>${kbd(0)} accepts · ${kbd(1)} goes back</dd>` : ''}</dl>`;
  const controls = () => ui.usingPad ? padControls() : ui.input.touched || matchMedia('(pointer:coarse)').matches
    ? '<dl><dt>Move</dt><dd>Slide your finger: the further, the faster. The ship never stops; pull well back to turn around</dd><dt>Fire</dt><dd>Automatic</dd><dt>Power</dt><dd>Button. Hope charges it as you destroy enemies</dd></dl>'
    : `<dl><dt>Move</dt><dd>Arrows or WASD. The ship never stops; press back to turn around</dd><dt>Fire</dt><dd>Automatic</dd><dt>Power</dt><dd>Space. Hope charges it as you destroy enemies</dd><dt>Camera</dt><dd>Mouse wheel, + or −</dd><dt>Pause and map</dt><dd>P or Esc</dd><dt>Gamepad</dt><dd>${pad.live ? 'Connected' : 'Plug it in and press a button. If nothing happens, open Gamepad'}</dd></dl>`;
  return {
    padControls,
    html: () => `<div class="card"><img class="logo" src="${ui.picture('logo.png')}" alt="VeilFarers"><h1>The Approach</h1><p>The freighter Prosperity vanished six months ago. It is back, adrift on the far side of a storm. Reach it.</p><div class="go"><button data-go="start" ${log.open(ui.shown) ? '' : 'disabled'}>Launch</button><button data-go="workshop" class="plain">Workshop: ${log.totals.cores}<i class="gem"></i></button><button data-go="collection" class="plain">Upgrades</button>${ui.extras()}</div>${sheet(ui.shown)}${controls()}${load('best') || log.totals.deepest > 1 ? `<p class="best">${load('best') ? `Best time: ${time(load('best'))}. ` : ''}${log.totals.deepest > 1 ? `Furthest: region ${log.totals.deepest}.` : ''}${log.totals.rooms ? ` Secret rooms: ${log.totals.rooms}.` : ''}</p>` : ''}</div><div class="side">${hangar()}</div><p class="version">Version ${version.replace(/\.0$/, '')}</p>`,
  };
}

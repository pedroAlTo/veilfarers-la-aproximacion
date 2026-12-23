// The hangar: all the ships, and beside them what the chosen one does.
import { SHIPS, WEAPONS } from '../data/index.js';
import { bar, ticks, scope } from './common.js';
const FLEET = Object.keys(SHIPS), ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];
export const meters = s => `<ul class="meters">${['Speed', 'Hull', 'Attack'].map((name, i) => `<li>${name}${ticks(s.bars[i], 6)}</li>`).join('')}</ul>`;
export const guns = (ui, s) => `<p class="guns">${Object.entries(s.start).map(([w, n]) => `<span>${ui.icon(w)}${WEAPONS[w].name} <b>${ROMAN[n]}</b></span>`).join('')}</p>`;
export function createFleet(ui) {
  const { log, view } = ui;
  const tile = (id, i) => { const open = log.open(id), secret = !open && SHIPS[id].secret, name = open ? SHIPS[id].name : secret ? 'Secret ship, locked' : SHIPS[id].name + ', locked'; return `<button class="tile bay${open ? '' : ' shut'}${secret ? ' secret' : ''}" data-ship="${id}" aria-pressed="${ui.shown === id}" aria-label="${name}"><img src="${view.S.poster[id]}" alt=""><small>${String(i + 1).padStart(2, '0')}</small>${open ? '' : `<em>${secret ? '?' : '×'}</em>`}</button>`; };
  function sheet(id) {
    const s = SHIPS[id], open = log.open(id), secret = !open && s.secret, [n, need] = log.progress(id), power = `<p><b>${s.power.name}</b> · ${s.power.text}</p>`;
    return `<small>${open ? `Selected / ${s.role}` : secret ? 'Secret' : `Locked / ${s.role}`}</small><h2>${secret ? 'Unknown ship' : s.name}</h2><div class="model${open ? '' : ' shut'}">${scope('')}<img src="${ui.picture(view.S.portrait(id))}" alt=""></div><div class="facts">${open ? `${meters(s)}${guns(ui, s)}<p>${s.passive}</p>${power}`
      : secret ? `<p class="lock">${s.secret}</p>` : `<p class="lock">${s.unlock?.text}</p>${need > 1 ? `<i class="count"><b style="width:${n / need * 100}%"></b></i><p>${n} of ${need}</p>` : ''}${power}`}</div><div class="go">${open ? '<button data-go="start">Launch</button>' : '<button disabled>Locked</button>'}</div>`;
  }
  return { html: () => `<div class="deck">${bar('Hangar', `${FLEET.filter(log.open).length} / ${FLEET.length} ships available`, 'home', log.totals.cores)}<div class="split"><div class="grid bays" data-scroll role="group" aria-label="Ship">${FLEET.map(tile).join('')}</div><aside class="glass dossier">${sheet(ui.shown)}</aside></div></div>` };
}

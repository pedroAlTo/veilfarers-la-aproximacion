// The hangar: all the ships, and beside them what the chosen one does.
import { SHIPS, WEAPONS, CHARGED, MAX_LEVEL, ROMAN, ownOf, ownName, ownText } from '../data/index.js';
import { bar, ticks, scope } from './common.js';
const FLEET = Object.keys(SHIPS);
// Its tier, in words: the border of its picture says it with a colour (styles/tiers.css).
export const rank = s => `<b class="rung">Tier ${ROMAN[s.tier]}</b>`;
export const meters = s => `<ul class="meters">${['Speed', 'Hull', 'Shield', 'Attack'].map((name, i) => `<li>${name}${ticks(s.bars[i], 6)}</li>`).join('')}</ul>`;
// What sets it apart from the others, from data/traits.js.
export const traits = s => { const list = [s.armour >= 2 && `Armor: −${s.armour} per hit`, s.screen && `Bullet screen: −${s.screen * 100}%`, s.mend > 1 && `Shield back ${Math.round((s.mend - 1) * 100)}% faster`, s.evolved && 'Evolved from the start', s.speed >= 1.2 && 'Fast', s.speed <= .8 && 'Very slow'].filter(Boolean); return list.length ? `<p class="traits">${list.map(t => `<span>${t}</span>`).join('')}</p>` : ''; };
export const guns = (ui, s) => `<p class="guns">${s.evolved ? `<span class="born">${ui.icon(s.evolved, 'evo-')}${WEAPONS[s.evolved].evolution.name}</span>` : ''}${Object.entries(s.start).map(([w, n]) => `<span>${ui.icon(w)}${WEAPONS[w].name} <b>${ROMAN[n]}</b></span>`).join('')}</p>`;
export const signature = id => `<p>${WEAPONS[ownOf(id)].name}, from level ${MAX_LEVEL}: <b>${ownName(id)}</b> · ${ownText(id)}</p>`;
export function createFleet(ui) {
  const { log, view } = ui;
  const tile = (id, i) => { const open = log.open(id), secret = !open && SHIPS[id].secret, name = open ? SHIPS[id].name : secret ? 'Secret ship, locked' : SHIPS[id].name + ', locked'; return `<button class="tile bay${open ? '' : ' shut'}${secret ? ' secret' : ''}"${secret ? '' : ` data-tier="${SHIPS[id].tier}"`} data-ship="${id}" aria-pressed="${ui.shown === id}" aria-label="${name}"><img src="${view.S.poster[id]}" alt=""><small>${String(i + 1).padStart(2, '0')}</small>${open ? '' : `<em>${secret ? '?' : '×'}</em>`}</button>`; };
  function sheet(id) {
    const s = SHIPS[id], open = log.open(id), secret = !open && s.secret, [n, need] = log.progress(id), power = `<p><b>${s.power.name}</b> · ${s.power.text}</p>`;
    return `<small>${open ? `Selected / ${s.role}` : secret ? 'Secret' : `Locked / ${s.role}`}${secret ? '' : rank(s)}</small><h2>${secret ? 'Unknown ship' : s.name}</h2><div class="model${open ? '' : ' shut'}">${scope('')}<img src="${ui.picture(view.S.portrait(id))}" alt=""></div><div class="facts">${open ? `${meters(s)}${traits(s)}${guns(ui, s)}${signature(id)}<p>${s.passive}</p>${power}<p>Slipstream: <b>${CHARGED[id].name}</b> · ${CHARGED[id].text}</p>`
      : secret ? `<p class="lock">${s.secret}</p>` : `<p class="lock">${s.unlock?.text}</p>${need > 1 ? `<i class="count"><b style="width:${n / need * 100}%"></b></i><p>${Math.floor(n).toLocaleString("en-US")} of ${need.toLocaleString("en-US")}</p>` : ''}${power}`}</div><div class="go">${open ? `<button data-go="${ui.classic ? 'ranking' : 'stages'}">${ui.classic ? 'Continue' : 'Choose region'}</button>` : '<button disabled>Locked</button>'}</div>`;
  }
  return { html: () => `<div class="deck">${bar('Hangar', `${FLEET.filter(log.open).length} / ${FLEET.length} ships available`, 'home', log.totals.cores)}<div class="split"><div class="grid bays" data-scroll role="group" aria-label="Ship">${FLEET.map(tile).join('')}</div><aside class="glass dossier"${!log.open(ui.shown) && SHIPS[ui.shown].secret ? '' : ` data-tier="${SHIPS[ui.shown].tier}"`}>${sheet(ui.shown)}</aside></div></div>` };
}

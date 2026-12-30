// The Classic mode outside the action: its page, with the ten best runs of this computer, and what is seen when a run ends.
import { SHIPS, STAGE, CLASSIC } from '../data/index.js';
import { stagesOf, LAST } from '../rules/classic.js';
import { scene } from './arrival.js';
import { frame as picture } from '../draw/pictures.js';
import { bar, read, save, time } from './common.js';
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', number = n => Math.round(n).toLocaleString('en-US');
export function createRanking(ui) {
  let list = []; try { list = JSON.parse(read('ranking') || '[]').filter(r => r.score > 0 && SHIPS[r.ship]).slice(0, CLASSIC.places); } catch { /* a broken ranking starts again */ }
  let run = null, name = null, mine = -1; const where = score => { const i = list.findIndex(r => score > r.score); return i < 0 ? list.length : i; };
  // `all`: gone through to the end. The runs from when there were twelve stages do not say it.
  const row = (r, i) => `<tr${i === mine ? ' class="mine"' : ''}><td>${i + 1}</td>${r ? `<th>${r.name}</th><td>${number(r.score)}</td><td>${r.all ?? r.stage > 12 ? 'All clear' : 'Stage ' + r.stage}</td><td><img src="${ui.view.S.poster[r.ship]}" alt="${SHIPS[r.ship].name}"></td>` : '<th>---</th><td></td><td></td><td></td>'}</tr>`;
  const table = () => `<table class="ranks"><tbody>${Array.from({ length: CLASSIC.places }, (_, i) => row(list[i], i)).join('')}</tbody></table>`;
  return {
    best: () => list[0]?.score || 0, get typing() { return !!name; }, wipe() { list = []; run = name = null; mine = -1; save('ranking', '[]'); },
    // The page before a run.
    page() { mine = -1; const s = SHIPS[ui.view.ship]; return `<div class="deck">${bar('Classic mode', `${LAST} side stages`, 'fleet', ui.log.totals.cores)}<div class="split"><div class="glass board"><h2>Best runs</h2>${table()}</div><aside class="glass dossier"><small>Active ship / ${s.role}</small><h2>${s.name}</h2><div class="model"><img src="${ui.picture(ui.view.S.portrait(ui.view.ship))}" alt=""></div><div class="facts"><p>${LAST} side stages in a row, and ${CLASSIC.ships} ships.</p><p>A hit without a shield <b>destroys the ship</b>.</p><p>What you pick up is yours <b>to the end</b>: guns, missiles, options, extra ships.</p><p>Whole squadrons raise the multiplier. Losing a ship ends it.</p><p>The workshop does not count here.</p></div><div class="go"><button data-go="start">Launch</button></div></aside></div></div>`; },
    // A run has ended: if it goes into the ranking, it asks for three letters first.
    end() {
      const g = ui.g, c = g.classic, won = g.state === 'win'; if (run !== g) { run = g; mine = -1; const i = where(c.score); name = c.score > 0 && i < CLASSIC.places ? [...(read('initials') || 'AAA')] : null; }
      const seen = won ? LAST : c.stage + 1, place = where(c.score) + 1, facts = `<ul class="stats"><li class="score"><b>${number(c.score)}</b>points</li><li><b>${won ? 'All' : seen}</b>${won ? 'stages' : 'stage'}</li><li><b>${time(g.time)}</b>time</li><li><b>${g.kills}</b>destroyed</li><li class="core"><b>+${g.cores}</b>cores</li></ul>`;
      const ask = () => `<p class="rank">Number <b>${place}</b> in the ranking</p><div class="slots" role="group" aria-label="Your initials">${name.map((l, i) => `<div><i data-turn="${i}:-1" aria-hidden="true">▲</i><button class="tile" data-slot="${i}" aria-label="Letter ${i + 1}: ${l}">${l}</button><i data-turn="${i}:1" aria-hidden="true">▼</i></div>`).join('')}</div><div class="go"><button data-go="sign">Save</button></div>`;
      return `${won ? `<div class="scene"><img src="${picture('paint-galaxy.webp')}" alt=""></div>` : scene(STAGE[g.lane?.theme.place] ?? 0)}<div class="card wide classic"><h1>${won ? 'Prosperity in Sight' : 'Game over'}</h1><ol class="way" aria-label="Route">${stagesOf(seen).map((n, i) => `<li${i === seen - 1 ? ' aria-current="step"' : ''} style="--rim:var(--cyan)">${n}</li>`).join('')}</ol>${facts}${name ? ask() : `${table()}<div class="go"><button data-go="start">Play again</button><button data-go="hangar" class="plain">Change ship</button><button data-go="home" class="plain">Main screen</button></div>`}</div>`;
    },
    // The letters: turned with up and down, or typed.
    turn(i, d) { const n = LETTERS.length; name[i] = LETTERS[(LETTERS.indexOf(name[i]) + d + n) % n]; }, type(i, key) { const l = key.toUpperCase(); if (!LETTERS.includes(l)) return false; name[i] = l; return true; },
    sign() { if (!name) return; const c = run.classic, r = { name: name.join(''), score: c.score, stage: run.state === 'win' ? LAST + 1 : c.stage + 1, ship: run.ship, all: run.state === 'win' }; mine = where(c.score); list.splice(mine, 0, r); list.length = Math.min(list.length, CLASSIC.places); save('ranking', JSON.stringify(list)); save('initials', r.name); name = null; },
  };
}

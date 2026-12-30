// The story so far, from the pause: everything that has been said, to be read again, and the tree of what has been decided. It tells what happened and nothing else.
import { CAST } from '../story/cast.js';
import { CHAPTERS, paths } from '../story/paths.js';
import { bust, faceOf, nameOf } from '../draw/comms.js';
import { $ } from './common.js';
const HOLO = 1, MINE = 2, safe = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), clock = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
export function createRecap(ui) {
  let tab = 0; const act = n => `<h2>Chapter ${CHAPTERS[n - 1][0]} <small>${CHAPTERS[n - 1][1]}</small></h2>`;
  // A line that was the answer of the player has a mark of its own. A call without words is one that nobody picked up.
  const line = S => ([who, mood, text, k]) => { const l = { who, holo: !!(k & HOLO) }; return `<li class="${k & MINE ? 'mine' : ''}${text ? '' : ' lost'}"><i style="${bust(text ? faceOf(l) : 'static', mood || 'neutral')}"></i><b style="color:${CAST[who]?.c || '#cfe6ee'}">${safe(nameOf(l, S))}</b><span>${text ? safe(text) : 'Missed call'}</span></li>`; };
  const talks = S => { let n = 0; return (S.log || []).map(q => { const head = q.c === n ? '' : act(n = q.c); return `${head}<h3>${clock(q.m)}</h3><ul>${q.l.map(line(S)).join('')}</ul>`; }).join(''); };
  // The steps go from left to right. The heights are shares of the column, so the lines need no measuring.
  function tree(S) {
    let from = .5, n = 0; return paths(S).map(q => {
      const y = i => (i + .5) / q.ways.length, on = q.ways.findIndex(w => w.on), link = (to, c) => `<path class="${c}" d="M0 ${from * 100}C50 ${from * 100} 50 ${to * 100} 100 ${to * 100}"/>`;
      const out = `<section>${q.chapter === n ? '<h2></h2>' : act(n = q.chapter)}<header><i style="${bust(q.asked)}"></i><p><small>${q.hour}</small><b>${q.title}</b></p></header><div class="fork"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${q.ways.map((w, i) => w.on ? '' : link(y(i), 'off')).join('')}${link(y(on), 'on')}</svg><ul>${q.ways.map(w => `<li class="${w.on ? 'on' : w.say ? '' : 'unknown'}"${w.on ? ' aria-current="true"' : ''}${w.say ? '' : ' aria-label="Not found yet"'}><span>${safe(w.say || '?')}</span></li>`).join('')}</ul></div></section>`; from = y(on); return out;
    }).join('');
  }
  return {
    get tab() { return tab; }, set tab(i) { tab = i; },
    html() {
      const S = ui.g.tale, body = tab ? tree(S) : talks(S), note = `Chapter ${CHAPTERS[S.chapter - 1][0]} / ${CHAPTERS[S.chapter - 1][1]}`;
      return `<div class="deck"><header class="bar-top"><button data-go="recapback" class="plain slim"><span aria-hidden="true">‹</span> Back</button><h1>Story so far</h1><p class="note">${note}</p><i class="ribs"></i></header><div class="tabs">${['Conversations', 'Decisions'].map((t, i) => `<button class="tile" data-told="${i}" aria-pressed="${i === tab}">${t}</button>`).join('')}</div><div class="glass past"><div id="past" class="${tab ? 'tree' : 'talks'}" data-roll tabindex="0" role="region" aria-label="${tab ? 'Decisions' : 'Conversations'}">${body || `<p class="none">${tab ? 'Nothing decided yet.' : 'Nobody has said anything yet.'}</p>`}</div></div></div>`;
    },
    // It opens at the latest, and a wheel moves the tree sideways.
    settle() { const e = $('past'); if (!e) return; e.scrollTop = e.scrollHeight; e.scrollLeft = e.scrollWidth; if (tab) e.addEventListener('wheel', w => { if (!w.deltaX) { e.scrollLeft += w.deltaY; w.preventDefault(); } }, { passive: false }); },
  };
}

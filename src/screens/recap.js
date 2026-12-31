// The story so far, from the pause: everything that has been said, to be read again, and the tree of what has been decided. It tells what happened and nothing else.
import { CAST } from '../story/cast.js';
import { headOf, paths } from '../story/paths.js';
import { bust, faceOf, nameOf } from '../draw/comms.js';
import { words } from '../rules/tale.js';
import { $ } from './common.js';
import { tr } from '../lang/index.js';
import { slant } from './slant.js';
const HOLO = 1, MINE = 2, safe = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
export const clock = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
export function createRecap(ui) {
  let tab = 0, last = null; const act = (n, more = '') => `<h2>${more}${headOf(n)[0]} <small>${headOf(n)[1]}</small></h2>`;
  // The button that plays one conversation, or a whole chapter: replay.js.
  const again = (key, what) => `<button class="tile again" data-go="replay" data-scene="${key}" aria-label="${tr('Play {what}', { what })}"></button>`;
  // A line that was the answer of the player has a mark of its own. A call without words is one that nobody picked up.
  const line = S => ([who, mood, text, k]) => { const l = { who, holo: !!(k & HOLO) }; if (who === 'note') return `<li class="aside"><span>${slant(safe(words(S, text)))}</span></li>`; return `<li class="${k & MINE ? 'mine' : ''}${text ? '' : ' lost'}"><i style="${bust(text ? faceOf(l) : 'static', mood || 'neutral')}"></i><b style="color:${CAST[who]?.c || '#cfe6ee'}">${safe(nameOf(l, S))}</b><span>${text ? slant(safe(words(S, text))) : tr('Missed call')}</span></li>`; };
  const talks = S => { let n = 0; return (S.log || []).map((q, i) => { const head = q.c === n ? '' : act(n = q.c, again('c' + q.c, tr('the whole chapter'))), said = q.l.filter(l => l[0]); return said.length ? `${head}<section><h3>${again(i, clock(q.m))}${clock(q.m)}</h3><ul>${said.map(line(S)).join('')}</ul></section>` : head; }).join(''); };
  // The conversations are walked one by one, and what does not fit of one is moved first. True when it has done something.
  function walk(way) {
    const box = $('past'), b = document.activeElement; if (tab || !box?.contains(b) || way !== 'up' && way !== 'down') return false; const all = [...box.querySelectorAll('[data-scene]')], down = way === 'down', of = e => (e.closest('section') || e.parentNode).getBoundingClientRect(), { top, bottom } = box.getBoundingClientRect(), lid = top + (box.querySelector('h2')?.offsetHeight || 0), r = of(b), left = down ? r.bottom - bottom : lid - r.top;
    if (left > 6 && b.closest('section')) { box.scrollTop += (down ? 1 : -1) * Math.min(left + 4, box.clientHeight * .6); return true; }
    const to = all[all.indexOf(b) + (down ? 1 : -1)]; if (!to) return false; to.focus({ preventScroll: true }); const q = of(to); box.scrollTop += down || q.height > bottom - lid ? down ? q.top - lid : q.bottom - bottom + 4 : Math.min(0, q.top - lid); return true;
  }
  // The steps go from left to right. The heights are shares of the column, so the lines need no measuring.
  function tree(S) {
    let from = .5, n = 0; return paths(S).map(q => {
      const y = i => (i + .5) / q.ways.length, on = q.ways.findIndex(w => w.on), link = (to, c) => `<path class="${c}" d="M0 ${from * 100}C50 ${from * 100} 50 ${to * 100} 100 ${to * 100}"/>`;
      const out = `<section>${q.chapter === n ? '<h2></h2>' : act(n = q.chapter)}<header><i style="${bust(q.asked)}"></i><p><small>${q.hour}</small><b>${q.title}</b></p></header><div class="fork"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${q.ways.map((w, i) => w.on ? '' : link(y(i), 'off')).join('')}${link(y(on), 'on')}</svg><ul>${q.ways.map(w => `<li class="${w.on ? 'on' : w.say ? '' : 'unknown'}"${w.on ? ' aria-current="true"' : ''}${w.say ? '' : ` aria-label="${tr('Not found yet')}"`}><span>${safe(w.say || '?')}</span></li>`).join('')}</ul></div></section>`; from = y(on); return out;
    }).join('');
  }
  return {
    get tab() { return tab; }, set tab(i) { tab = i; last = null; }, set last(key) { last = key; }, walk,
    html() {
      const S = ui.g.tale, body = tab ? tree(S) : talks(S), note = headOf(S.chapter).join(' / ');
      return `<div class="deck"><header class="bar-top"><button data-go="recapback" class="plain slim"><span aria-hidden="true">‹</span> ${tr('Back')}</button><h1>${tr('Story so far')}</h1><p class="note">${note}</p><i class="ribs"></i></header><div class="tabs">${[tr('Conversations'), tr('Decisions')].map((t, i) => `<button class="tile" data-told="${i}" aria-pressed="${i === tab}">${t}</button>`).join('')}</div><div class="glass past"><div id="past" class="${tab ? 'tree" data-roll tabindex="0' : 'talks'}" role="region" aria-label="${tab ? tr('Decisions') : tr('Conversations')}">${body || `<p class="none">${tab ? tr('Nothing decided yet.') : tr('Nobody has said anything yet.')}</p>`}</div></div></div>`;
    },
    // It opens at the latest, or at the one that has just been played, and a wheel moves the tree sideways.
    settle() { const e = $('past'); if (!e) return; const all = e.querySelectorAll('[data-scene]'), b = last == null ? all[all.length - 1] : e.querySelector(`[data-scene="${last}"]`); e.scrollTop = e.scrollHeight; if (last != null && b) e.scrollTop = b.closest('section')?.offsetTop - 60 || 0; (b || e).focus({ preventScroll: true }); e.scrollLeft = e.scrollWidth; if (tab) e.addEventListener('wheel', w => { if (!w.deltaX) { e.scrollLeft += w.deltaY; w.preventDefault(); } }, { passive: false }); },
  };
}

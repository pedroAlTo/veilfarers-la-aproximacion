// What comes after any of the three endings: the years, a page for each thing that was decided; whoever got to the hearts; the credits, with the author's song; and two travellers, when nothing else is expected.
// It also shows the notebook of whoever went home, in the middle of *One Box*. The words are in story/after.js and story/chapter-ends.js.
import { STAGE } from '../data/index.js';
import { ENDS } from '../story/chapter-ends.js';
import { JOURNAL, pagesOf } from '../story/after.js';
import { CAST, TWINS, other } from '../story/cast.js';
import { AUTHOR, MUSIC, SOURCES } from '../story/credits.js';
import { reel, words } from '../rules/tale.js';
import { warm, faceOf, nameOf, bust } from '../draw/comms.js';
import { scene } from './arrival.js';
import { panel, createConsole, PACE as LETTERS } from './console.js';
import { spell, plain } from './slant.js';
import { verse, sing } from './verse.js';
import { tr } from '../lang/index.js';
// Seconds: how long the credits take (as long as the song of each one of the two), and how long a page stays for each letter, once it is written.
export const AFTER_PACE = { credits: { hero: 214, heroine: 246 }, hurry: 9, page: 34, base: 2.1, letter: .034, wait: 5, fade: .9 };
const HUSH = { gap: 1.5, cut: 1.3, thud: 1 }, strike = t => t.replace(/~([^~]+)~/g, '$1');
// The author's posts, as the trade names them. The first three are the ones they asked for; the rest, because their name goes in everything.
const ROLES = () => [tr('Creative Director'), tr('Game Design Director'), tr('Narrative Director'), tr('Art Director'), tr('Programming'), tr('Sound Design')];
export function createAfter(ui) {
  const con = createConsole(ui); let list = [], at = -1, done = null, t = 0, typed = 0, lines = [], hold = 0, y = 0, rush = 0; const now = () => list[at] || {}, $ = q => document.querySelector('.after ' + q), S = () => ui.g.tale;
  // Whoever has been met in this run, with the two of the ship first.
  const met = () => [...TWINS, 'synthetic', ...Object.keys(CAST).filter(w => !TWINS.includes(w) && !['synthetic', 'devourer'].includes(w) && (S().has(w) || w in S().ties))];
  const block = (head, inside) => `<section><h2>${head}</h2>${inside}</section>`, roll = () => `<div class="roll"><img src="${ui.picture('logo.png')}" alt="VeilFarers"><h1>${tr('The Approach')}</h1>${ROLES().map(r => block(r, `<p>${AUTHOR}</p>`)).join('')}${block(tr('Aboard'), `<ul>${met().map(w => `<li><i style="${bust(w, 'complicity')}"></i><b>${nameOf({ who: w }, S())}${TWINS.includes(w) ? ' Marrow' : ''}</b></li>`).join('')}</ul>`)}${block(tr('Music'), MUSIC.map(([who, themes]) => `<div class="themes">${themes.map(n => `<p>${n}</p><p>${who}</p>`).join('')}</div>`).join(''))}<small>${tr('With recordings and typefaces by {list}', { list: SOURCES.join(' · ') })}</small>${block(tr('Thank you for playing'), '')}</div>`;
  function set() {
    const q = now(), shots = $('.shots'), leaf = $('.leaf'); if (!shots) return; t = 0; typed = 0; y = 0; rush = 0; $('.console').classList.add('hush'); con.clear();
    if (q.kind === 'page') { const p = q.page; if (!shots.lastChild || shots.dataset.of !== p.place) { shots.dataset.of = p.place; shots.insertAdjacentHTML('beforeend', `<div class="shot">${p.place ? scene(STAGE[p.place]) : ''}</div>`); while (shots.children.length > 2) shots.firstChild.remove(); } leaf.className = `leaf${p.who ? ' heart' : ''}${p.eyes ? ' eyes' : ''}`; leaf.innerHTML = `${p.eyes ? `<div class="gaze${p.text === '"Fine?"' ? ' near' : ''}"><i></i><i></i></div>` : ''}<div>${p.who ? `<i class="bust" style="${bust(p.who, p.mood)}"></i>` : ''}<small>${p.year ? tr('Year {n}', { n: p.year }) : '&nbsp;'}</small><p></p></div>`; leaf.text = strike(words(S(), p.text)); spell(leaf.querySelector('p'), leaf.text, 0); return; }
    shots.innerHTML = ''; delete shots.dataset.of; leaf.className = 'leaf'; leaf.innerHTML = '';
    if (q.kind === 'credits') { leaf.classList.add('credits'); leaf.innerHTML = roll(); return; }
    if (q.place) shots.innerHTML = `<div class="shot">${scene(STAGE[q.place])}</div>`; lines = reel(S(), q.scene); warm(new Set(lines.filter(l => l[2]).map(l => faceOf({ who: l[0], holo: l[3] })))); hold = q.kind === 'far' ? AFTER_PACE.wait : AFTER_PACE.fade;
  }
  function next() { if (at + 1 < list.length) { at++; set(); return; } const f = done; list = []; at = -1; done = null; f?.(); }
  function line() {
    if (!lines.length) { next(); return; } const [who, mood, text, holo] = lines.shift(), off = !who; $('.console').classList.toggle('hush', off && mood !== 'cut'); if (off) { if (mood !== 'gap') ui.audio.play({ type: mood }); if (mood === 'cut') con.say({ who: '', mood: 'neutral', text: '', lost: true }); else con.clear(); hold = HUSH[mood]; return; }
    con.say({ who, mood, text, holo, name: nameOf({ who }, S()) }); hold = 1.4 + text.length * .045;
  }
  return {
    get sound() { return now().kind === 'credits' ? 'credits' : 'hush'; }, get kind() { return now().kind; },
    // Everything after an ending. `all`: everybody has been woken, in this run or in another one.
    plan(S_, all) { const pages = pagesOf(S_).map(page => ({ kind: 'page', page })); return [...pages, ...S_.done === 'order' && all ? [{ kind: 'scene', scene: ENDS.extra, place: 'threshold' }] : [], { kind: 'credits' }, { kind: 'far', scene: S_.flags.beacon === 'left' ? ENDS.callin : ENDS.passby }]; },
    journal: S_ => JOURNAL[other(S_.flags.stays)].map(page => ({ kind: 'page', page })),
    open(cards, then) { list = cards; at = -1; done = then; },
    html: () => `<div class="after replay"><div class="shots"></div><div class="leaf" role="status"></div><button data-go="afternext" class="tile hear" aria-label="${tr('Go on')}"></button>${panel().replace('class="console"', 'class="console hush"')}${verse()}</div>`,
    settle() { if (at < 0) next(); else set(); },
    // The letters that were left first, and then what comes after it. In the credits it only makes them go faster for a while.
    next() { const q = now(); if (q.kind === 'credits') { rush = rush > 0 ? 0 : 2.6; return; } if (q.kind === 'page') { const all = plain($('.leaf').text).length; if (typed < all) typed = all; else next(); return; } if (con.line?.text && !con.full) con.finish(); else if (t > .4) line(); }, skip: () => next(),
    frame(dt) {
      const q = now(); if (!q.kind || !$('.leaf')) return; t += dt; sing($('.verse'), ui.audio.music);
      if (q.kind === 'page') { const leaf = $('.leaf'), all = plain(leaf.text).length, was = typed | 0; if (t > .5) typed += dt * LETTERS * .62; if ((typed | 0) !== was) spell(leaf.querySelector('p'), leaf.text, typed | 0); if (typed > all + LETTERS * .62 * (AFTER_PACE.base + all * AFTER_PACE.letter + (q.page.eyes && q.page.text === '…' ? 2.5 : 0))) next(); return; }
      if (q.kind === 'credits') { const box = $('.roll'), far = box.offsetHeight + innerHeight; rush = Math.max(0, rush - dt); y += dt * far / AFTER_PACE.credits[S().me] * (rush ? AFTER_PACE.hurry : 1); box.style.transform = `translate(-50%,${innerHeight - y}px)`; if (y > far) next(); return; }
      con.frame($('.console').parentNode, dt, true); if ((hold -= con.full ? dt : 0) <= 0) line();
    },
  };
}

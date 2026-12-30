// The ship's log, on black, letter by letter. The first page is signed by the player, and the other one of the two crosses the name out.
import { NAME_MOST, DEFAULT_NAME, other } from '../story/cast.js';
import { CHAPTERS } from '../story/paths.js';
import { read, save } from './common.js';
import { tr } from '../lang/index.js';
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export function createDiary() {
  let me = 'hero', page = 1, stage = 'sign', names = { ...DEFAULT_NAME }, wrong = '';
  // Each letter comes a little after the one before. A page is whole sentences, with what is crossed out between `~`, what the other one of the two writes between `*`, and Fourteen's between `#`.
  function type(rows) {
    let n = 0; const step = .032;
    const run = (t, tag = 'span', c = 'run') => { const from = n, words = t.split(' ').map(w => `<span class="word">${[...w].map(ch => `<i style="animation-delay:${(n++ * step).toFixed(2)}s">${ch}</i>`).join('')}</span>`).join(' '); if (tag === 's') { n += 14; return `<s style="--at:${((from + t.length + 9) * step).toFixed(2)}s">${words}</s>`; } return tag === 'b' ? `<b class="${c}">${words}</b>` : words; };
    return rows.map(row => { const out = `<p>${row.split(/([~*#][^~*#]+[~*#])/).map(q => !q.trim() ? q : q[0] === '~' ? run(q.slice(1, -1), 's') : q[0] === '*' ? run(q.slice(1, -1), 'b', mate()) : q[0] === '#' ? run(q.slice(1, -1), 'b', 'synthetic') : q.replace(/^(\s*)(.*?)(\s*)$/, (_, a, t, b) => a + run(t) + b)).join('')}</p>`; n += 8; return out; }).join('');
  }
  const mate = () => other(me);
  const pair = () => ({ me: names[me], mate: names[mate()], who: me }), PAGES = {
    1: () => [tr("SHIP'S LOG. Captain ~{me}~ *{mate}* Marrow.", pair()), tr('Cargo: one box. Sender: blank. Recipient: blank.'), tr(me === 'hero' ? 'Paid up front, which ~is great~ *worries me.*' : 'Paid up front, which ~worries me~ *is great.*')],
    2: () => [tr("SHIP'S LOG. Captain ~{me}~ *{mate}* Marrow.", pair()), tr('Time: 14:27. ~Still.~ *Again.*'), tr('Crew: two. Cargo: one box, ~one robot.~'), tr('#CREW: THREE. I COUNTED.#')],
  };
  return {
    open(who, n, list) { me = who; page = n; names = { ...DEFAULT_NAME, ...list }; stage = n === 1 ? 'sign' : 'read'; wrong = ''; if (n === 1) names[me] = (read('name-' + me) || DEFAULT_NAME[me]).slice(0, NAME_MOST); },
    get signing() { return stage === 'sign'; }, get name() { return names[me]; }, get page() { return page; },
    html: () => `<div class="diary"><small>${`${tr('Chapter {n}', { n: CHAPTERS[page - 1][0] })} / ${CHAPTERS[page - 1][1]}`}</small>${stage === 'sign' ? `<p class="line"><span>${tr("SHIP'S LOG. Captain", { who: me })}</span> <input id="signed" value="${names[me].replace(/[^\p{L}' -]/gu, '')}" maxlength="${NAME_MOST}" autocomplete="off" spellcheck="false" aria-label="${tr('Your name')}"></p><p class="wrong" role="status">${wrong ? `<s>${wrong[0]}</s> ${wrong[1]}` : '&nbsp;'}</p><div class="go"><button data-go="sign" class="plain">${tr('Sign')}</button></div>` : `${type(PAGES[page]())}<div class="go"><button data-go="turn" class="plain">${tr('Continue')}</button></div>`}</div>`,
    // True when the name is good. The one of the other is taken, and nobody signs as «Captain».
    sign(text) {
      const t = text.replace(/\s+/g, ' ').trim().slice(0, NAME_MOST) || DEFAULT_NAME[me], low = t.toLowerCase(); wrong = low === names[mate()].toLowerCase() ? [t, tr("That one's taken.")] : /^(captain|capt\.?|cap)$/.test(low) ? [t, tr('Nice try.')] : '';
      if (wrong) { names[me] = DEFAULT_NAME[me]; return false; } names[me] = t; save('name-' + me, t); stage = 'read'; return true;
    },
    // With the pad: up and down turn the last letter, right adds one and left takes one away.
    wheel(way, input) { let t = input.value; if (way === 'left') t = t.slice(0, -1); else if (way === 'right') { if (t.length < NAME_MOST) t += t ? 'a' : 'A'; } else { const c = t.at(-1) || 'A', i = LETTERS.indexOf(c.toUpperCase()), q = LETTERS[(Math.max(0, i) + (way === 'up' ? 1 : 25)) % 26]; t = t.slice(0, -1) + (t.length > 1 ? q.toLowerCase() : q); } input.value = t; },
  };
}

// The bench of Tikka, in the story: her shelves, and under them the console of the visor, where she is heard. What it sells is in rules/bench.js, and what is said, in story/bench.js.
import { PERKS, WEAPONS, BENCH, ROMAN, gradeOf, perkGrade } from '../data/index.js';
import { DREAM, AWAKE, FITTED, SHORT, OF } from '../story/bench.js';
import { ownTalk } from '../story/bench-chapters.js';
import { CAST } from '../story/cast.js';
import { warm } from '../draw/comms.js';
import { panel, createConsole } from './console.js';
import { label, ticks, scope } from './common.js';
import { tr } from '../lang/index.js';
const grade = id => id in BENCH ? perkGrade(id) : gradeOf(id);
export function createBenchScreen(ui) {
  const W = ui.log.bench; let S = null, how = 'lost', then = null, shelf = 0, shown = 'hull', left = [], turn = 0, quiet = 0; const con = createConsole(ui);
  const awake = () => S.has('kryllian'), what = id => PERKS[id] && id in BENCH ? { ...PERKS[id], icon: ui.icon(id, 'perk-') } : { ...WEAPONS[id], icon: ui.icon(id) }, ware = () => W.ware(ui.log.totals.reach), words = t => tr(t, { K: S.names.hero, J: S.names.heroine, W: what(shown).name, me: S.me });
  const coins = n => tr('{n} {n:gate token|gate tokens}', { n }), price = n => `${n}${ui.icon('token')}`;
  // One after another; the last one stays there while the player looks at the shelves.
  function next() { if (!con.full) { con.finish(); return; } if (!left.length) return; const [who, mood, text] = left.shift(), holo = who === 'kryllian' && !awake(); if (who === 'note') { con.say({ who, text: words(text) }); return; } con.say({ who, mood, text: words(text), holo, name: S.names[who] || (holo ? tr('Unknown mechanic') : CAST[who].name), tie: who !== S.me && !holo ? S.ties[who] : null }); }
  const speak = list => { left = [...list]; con.finish(); next(); }, one = (list, n) => { const l = list[n % list.length]; speak(Array.isArray(l[0]) ? l : [['kryllian', ...l]]); };
  // The first talk of each kind comes once in a story, and the others take turns.
  function talk() { const mine = ownTalk(S, how), say = l => Array.isArray(l) ? [l] : !l.when || l.when(S) ? l.lines.flatMap(say) : []; if (mine) { (S.visits ||= {})[mine.key] = 1; speak(mine.lines.flatMap(say)); return; } const book = (awake() ? AWAKE : DREAM)[how], key = (awake() ? 'awake-' : 'dream-') + how, n = (S.visits ||= {})[key] || 0, c = { bought: W.bought }; S.visits[key] = n + 1; const flat = l => Array.isArray(l) ? [l] : !l.when || l.when(c) ? l.lines.flatMap(flat) : []; speak(book[n && book.length > 1 ? 1 + (n - 1) % (book.length - 1) : 0].flatMap(flat)); }
  function tile(id) {
    const p = what(id), c = W.cost(id), up = id in BENCH, n = up ? W.level(id) : 0, max = up ? BENCH[id][0] : 1;
    return `<button data-tier="${grade(id)}" data-ware="${id}" class="tile unit${c ? c > W.tokens ? ' far' : '' : ' full'}" aria-pressed="${id === shown}" aria-label="${p.name}. ${c ? tr('Costs {price}', { price: coins(c) }) : tr('Yours')}">${p.icon}<span>${label(p.name)}${up ? ticks(n, max) : `<small>${tr('Tier {n}', { n: ROMAN[p.tier] })}</small>`}</span><em>${c ? price(c) : tr(up ? 'Max' : 'Yours')}</em></button>`;
  }
  function sheet(id) {
    const p = what(id), c = W.cost(id), up = id in BENCH, n = up ? W.level(id) : 0, short = c - W.tokens, also = up ? ui.log.level(id) : 0;
    return `<small>${tr(up ? 'Upgrade' : 'Weapon')}<b class="rung">${tr('Tier {n}', { n: ROMAN[grade(id)] })}</b></small>${scope(p.icon)}<h2>${p.name}</h2><div class="facts"><p>${!up ? p.text : BENCH[id][0] > 1 ? tr('{what} per level', { what: p.say }) : p.say}</p>${up ? `${ticks(n, BENCH[id][0])}<small>${tr('Level {n} / {max}', { n, max: BENCH[id][0] })}</small>${also ? `<p>${tr('+ level {n} of the main workshop', { n: also })}</p>` : ''}` : ''}</div><div class="go stack">${!c ? `<button disabled>${up ? tr('Complete') : tr('Yours')}</button>` : `<button data-get="${id}"${short > 0 ? ' class="plain"' : ''}>${short > 0 ? tr('Need {price} more', { price: short }) : up ? tr('Level {n}: {price}', { n: n + 1, price: price(c) }) : tr('Buy: {price}', { price: price(c) })}</button>`}<button data-go="benchout" class="plain">${how === 'lost' ? tr('Back to 14:27') : tr('Fly on')}</button></div>`;
  }
  const $ = c => document.querySelector('.bench .' + c);
  return {
    // `how`: 'lost', when the ship has been lost, or 'across', between two regions. `then`: what comes after it.
    open(why, after) { S = ui.g.tale; how = why; then = after; shelf = 0; shown = 'hull'; con.clear(); turn = 0; warm(['kryllian', 'kryllian-holo', 'hero', 'heroine', 'kryx', 'synthetic', ...['lisa-park', 'ethereal', 'volkov', 'nyx'].filter(w => S.has(w)), 'console']); talk(); },
    leave() { const f = then; then = null; f?.(); }, next, get how() { return how; }, get talking() { return !!left.length; }, get shelf() { return shelf; }, set shelf(n) { shelf = n; shown = ware()[n][0]; }, get shown() { return shown; }, set shown(id) { shown = id; },
    // They come in order, by how many of that kind there are already.
    buy(id) { const ok = W.buy(id), kind = OF[id] || 'arm'; if (ok) one(FITTED[kind], (kind === 'arm' ? W.opened.length : Object.keys(OF).filter(k => OF[k] === kind).reduce((n, k) => n + W.level(k), 0)) - 1); else one(SHORT, turn++); ui.audio.play({ type: ok ? 'perk' : 'locked' }); return ok; },
    html() {
      const all = ware();
      return `<div class="deck bench${awake() ? '' : ' dream'}"><header class="bar-top"><h1>${tr('Workshop')}</h1><p class="note">${awake() ? tr('The hold') : tr('Between one 14:27 and the next')}</p><i class="ribs"></i><p class="bank coins">${ui.icon('token')}${tr('<b>{n}</b> {n:gate token|gate tokens}', { n: W.tokens })}</p></header><div class="split"><div class="stall">${all[1].length ? `<div class="tabs">${[tr('Upgrades'), tr('Weapons')].map((name, i) => `<button data-shelf="${i}" class="tile" aria-pressed="${i === shelf}">${name}</button>`).join('')}</div>` : ''}<div class="grid units" data-scroll>${all[shelf].map(tile).join('')}</div>
      ${panel(`<button data-go="benchnext" class="tile hear" aria-label="${tr('Go on')}"></button>`)}</div><aside class="glass" data-tier="${grade(shown)}">${sheet(shown)}</aside></div></div>`;
    },
    frame(dt) {
      // While something else has the light, what she says goes on by itself, once there has been time to read it.
      quiet = left.length && con.full && document.activeElement !== $('hear') ? quiet + dt : 0; if (quiet > 1.1 + (con.line?.text.length || 0) * .045) { quiet = 0; next(); }
      const more = !!left.length, hear = $('hear'); con.frame($('console')?.parentNode, dt, more); if (!hear) return;
      if (hear.hidden === more) { const had = document.activeElement === hear; hear.hidden = !more; if (had) document.querySelector('.bench .units [aria-pressed=true]')?.focus({ preventScroll: true }); }
    },
  };
}

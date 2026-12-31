// The crew list of the last chapter: a face for each one aboard, at the foot of the screen, small and half transparent. Each one lights up on answering, and again when they do something in the fight. Whoever has not answered stays dark.
import { bust } from '../draw/comms.js';
import { CAST } from '../story/cast.js';
import { ANSWERS } from '../story/chapter-eight.js';
const SHOWN = new Set(['roll', 'bridge', 'boss']);
export function createRoll() {
  const root = document.createElement('div'); root.id = 'roll'; root.hidden = true; root.setAttribute('aria-hidden', 'true'); document.body.append(root); let was = '', heard = new Set(), of = null;
  return {
    clear() { root.hidden = true; was = ''; heard = new Set(); of = null; },
    frame(g) {
      const S = g?.tale, on = !!(S?.crew && SHOWN.has(S.at) && g.state !== 'over'); if (!on) { if (!root.hidden) this.clear(); return; } root.hidden = false; if (of !== S.crew) { of = S.crew; heard = new Set(); }
      const l = g.talk?.line; if (S.at !== 'roll') for (const w in S.crew) heard.add(w); else if (l && l.who in S.crew) heard.add(l.who); const acts = g.help?.who || [];
      const list = ANSWERS.filter(w => w in S.crew), look = list.map(w => w + (S.crew[w] && heard.has(w) ? acts.includes(w) ? 2 : 1 : 0)).join(' '); if (look === was) return;
      if (!was || root.childElementCount !== list.length) root.innerHTML = list.map(w => `<i style="${bust(w)};--c:${CAST[w]?.c || '#cfe6ee'}"></i>`).join(''); was = look; list.forEach((w, i) => { const c = root.children[i].classList, on = !!S.crew[w] && heard.has(w); c.toggle('on', on); c.toggle('now', on && acts.includes(w)); });
    },
  };
}

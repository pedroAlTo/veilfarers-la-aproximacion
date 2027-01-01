// What lights up on the glass when something is picked up: the icon that has gone up, a bar, or a counter. The light on the ship is in draw/gain-show.js.
import { GLEAM, gleamOf } from '../data/index.js';
import { $ } from './common.js';
const HUE = { gold: '#ffcf4a', rose: '#ff7fdb', green: '#4dff9a', orange: '#ff9a2e', cyan: '#5fdcff', violet: '#c65cff', red: '#ff5040' };
// How bright, from 0 to 1: it comes at once and dies slowly.
export const glow = t => t < 0 || t > GLEAM.lit ? 0 : t < .07 ? t / .07 : (1 - (t - .07) / (GLEAM.lit - .07)) ** 1.6;
export function createGleam(ui) {
  const lit = new Map(); let run = null, had = null;
  const PLACE = { hull: () => [$('ships').hidden ? $('hull').parentNode : $('ships')], shield: () => [$('shield')], place: () => [$('place')], money: () => [$('money')], cores: () => ui.g.tale ? [...$('purse').children] : [$('corenum'), $('coin')], tokens: () => [$('corenum'), $('coin')], guns: () => [...$('kit').querySelectorAll('.guns span')] };
  const find = id => id.startsWith('kit:') ? [...$('kit').querySelectorAll('[data-kit]')].filter(e => e.dataset.kit === id.slice(4)) : PLACE[id](), light = (id, tone, late = 0) => { const o = lit.get(id); lit.set(id, { tone, t: o && o.t > 0 && !late ? Math.min(o.t, .07) : -late }); };
  const dark = id => { for (const e of find(id)) { e.classList.remove('lit'); e.style.removeProperty('--lit'); e.style.removeProperty('--hue'); } };
  return {
    clear() { for (const id of lit.keys()) dark(id); lit.clear(); had = null; },
    react(e) { const o = gleamOf(e, ui.g); if (o?.to) light(o.to, o.tone, o.fly ? GLEAM.wait + GLEAM.fly * .9 : 0); },
    // Where something is, in pixels of the window.
    spot(id) { const r = find(id)[0]?.getBoundingClientRect(); return r?.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; },
    frame(dt) {
      const g = ui.g; if (run !== g) { run = g; had = null; } if (had) { if (g.credits > had[0]) light('money', 'gold'); if (g.cores > had[1]) light('cores', 'cyan'); if (g.tokens > had[2]) light('tokens', 'gold'); } had = [g.credits, g.cores, g.tokens];
      // The bar of icons is written again when something changes, so each one is looked for every time.
      for (const [id, o] of lit) { o.t += dt; if (o.t > GLEAM.lit) { dark(id); lit.delete(id); continue; } if (o.t <= 0) continue; for (const e of find(id)) { e.classList.add('lit'); e.style.setProperty('--lit', glow(o.t).toFixed(3)); e.style.setProperty('--hue', HUE[o.tone]); } }
    },
  };
}

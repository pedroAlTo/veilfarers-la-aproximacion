// Everything that has been carried at least once, over all the runs. What has never been carried stays hidden.
import { WEAPONS, MODULES, FUSIONS, PERKS, MAX_LEVEL } from '../data/index.js';
import { CAT } from './common.js';
export function createCollection(ui) {
  const { log, icon } = ui, pips = (n, max) => `<span class="pips">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(Math.max(0, max - n))}</span>`;
  const known = (id, name, text, n, max, set) => `<li>${icon(id, set)}<p><b>${name}</b><small>${text}</small>${max > 1 ? pips(n, max) : ''}</p></li>`, hidden = '<li class="hidden" aria-label="Not found yet"><i>?</i><p><b>Not found yet</b></p></li>';
  function part(title, note, list) { const have = list.filter(q => q.n); return [have.length, list.length, `<section><h2>${title} <em>${have.length}/${list.length}</em></h2><p>${note}</p><ul>${list.map(q => q.n ? known(q.id, q.name, q.text, q.n, q.max, q.set) : hidden).join('')}</ul></section>`]; }
  return {
    html() {
      const t = log.totals, parts = [
        part('Evolutions', 'Two upgrades at the top level become something new.', Object.entries(FUSIONS).map(([id, f]) => ({ id, name: f.name, text: `${f.of.map(m => CAT(m).name).join(' + ')}. ${f.text}`, n: t['fusion_' + id], max: MAX_LEVEL }))),
        part('Evolved weapons', 'A weapon at the top level and the module it needs.', Object.entries(WEAPONS).filter(([, w]) => w.evolution).map(([id, w]) => ({ id, name: w.evolution.name, text: `${w.name} + ${MODULES[w.needs].name}. ${w.evolution.text}`, n: t['evolution_' + id], max: 1, set: 'evo-' }))),
        part('Weapons', 'The best level you have reached with each one.', Object.entries(WEAPONS).map(([id, w]) => ({ id, name: w.name, text: w.text, n: t['weapon_' + id], max: MAX_LEVEL }))),
        part('Modules', 'The best level you have reached with each one.', Object.entries(MODULES).map(([id, m]) => ({ id, name: m.name, text: m.text, n: t['module_' + id], max: MAX_LEVEL }))),
        part('Workshop', 'Permanent upgrades you have bought.', Object.entries(PERKS).map(([id, p]) => ({ id, name: p.name, text: p.say, n: log.level(id), max: p.max, set: 'perk-' }))),
      ], sum = i => parts.reduce((n, q) => n + q[i], 0);
      return `<div class="card wide collection"><h1>Upgrades</h1><p class="purse2">Found <b>${sum(0)}</b> of ${sum(1)}</p><div class="shelves" tabindex="0">${parts.map(q => q[2]).join('')}</div><div class="go"><button data-go="collectback">Back</button></div></div>`;
    },
  };
}

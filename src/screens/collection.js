// Everything that has been carried at least once, over all the runs. What has never been carried stays hidden.
import { WEAPONS, MODULES, FUSIONS, PERKS, AMPS, AMP_TOP, MAX_LEVEL, OWN_TOP, TOP_RANK, OPENS, ROMAN, tierOf, gradeOf, perkGrade } from '../data/index.js';
import { CAT, bar, ticks, scope } from './common.js';
export function createCollection(ui) {
  const { log, icon } = ui; let tab = 0, item = 0;
  function shelves() {
    // New equipment opens with the regions crossed in one life.
    const t = log.totals, shut = (o, how) => (o.tier || 1) > tierOf(t.reach) ? `Reach region ${OPENS[o.tier]} without dying to open this one for good.` : how; return [
      ['Evolutions', 'Evolution', Object.entries(FUSIONS).map(([id, f]) => ({ id, name: f.name, text: f.text, of: f.of, n: t['fusion_' + id], max: TOP_RANK, how: `Two upgrades at level ${MAX_LEVEL} become something new. Find this one in a run.` }))],
      ['Evolved weapons', 'Evolved weapon', Object.entries(WEAPONS).filter(([, w]) => w.evolution).map(([id, w]) => ({ id, name: w.evolution.name, text: w.evolution.text, of: [id, w.needs], n: t['evolution_' + id], max: TOP_RANK, set: 'evo-', how: `A weapon at level ${MAX_LEVEL} and the module it needs. Find this one in a run.` }))],
      ['Weapons', 'Weapon', Object.entries(WEAPONS).map(([id, w]) => ({ id, name: w.name, text: w.text, n: t['weapon_' + id], max: t['weapon_' + id] > MAX_LEVEL ? OWN_TOP : MAX_LEVEL, how: shut(w, 'Carry this weapon in a run to see it here.') }))],
      ['Modules', 'Module', Object.entries(MODULES).map(([id, m]) => ({ id, name: m.name, text: m.text, n: t['module_' + id], max: MAX_LEVEL, how: shut(m, 'Carry this module in a run to see it here.') }))],
      ['Amplifiers', 'Amplifier', Object.entries(AMPS).map(([id, a]) => ({ id, name: a.name, text: a.text + (a.echo ? ' Each level reaches farther.' : ' It takes about two levels to double.'), n: t[id], max: AMP_TOP, how: 'Carry this amplifier in a run to see it here.' }))],
      ['Workshop', 'Permanent upgrade', Object.entries(PERKS).map(([id, p]) => ({ id, name: p.name, text: p.say, n: log.level(id), max: p.max, set: 'perk-', own: true, how: 'Buy this upgrade in the workshop.' }))]];
  }
  const grade = q => q.set === 'perk-' ? perkGrade(q.id) : gradeOf(q.set === 'evo-' ? 'evo_' + q.id : q.id);
  const tile = (q, i) => q.n ? `<button class="tile find" data-tier="${grade(q)}" data-item="${i}" aria-pressed="${i === item}">${icon(q.id, q.set)}<b>${q.name}</b></button>` : `<button class="tile find hidden" data-item="${i}" aria-pressed="${i === item}" aria-label="Not found yet"><i>?</i><b>Not found yet</b></button>`;
  const sheet = (q, kind) => `<small>${kind} / ${String(item + 1).padStart(2, '0')}${q.n ? `<b class="rung">Tier ${ROMAN[grade(q)]}</b>` : ''}</small>${scope(q.n ? icon(q.id, q.set) : '<b>?</b>')}<h2>${q.n ? q.name : 'Not found yet'}</h2><div class="facts"><p>${q.n ? q.text : q.how}</p>${q.n && q.of ? `<p class="recipe">${q.of.map(id => `<span>${icon(id)}${CAT(id).name}</span>`).join('<b>+</b>')}</p>` : ''}${q.n && q.max > 1 ? `${ticks(q.n, q.max)}<small>${q.own ? 'Level' : 'Best level'} ${q.n} / ${q.max}</small>` : ''}</div>`;
  return {
    get tab() { return tab; }, set tab(i) { tab = i; item = 0; }, get item() { return item; }, set item(i) { item = i; },
    html() {
      const all = shelves(), have = list => list.filter(q => q.n).length, [, kind, list] = all[tab], sum = f => all.reduce((n, s) => n + f(s[2]), 0);
      return `<div class="deck">${bar('Upgrades', `${sum(have)} / ${sum(l => l.length)} found`, 'collectback', log.totals.cores)}<div class="tabs">${all.map(([name,, l], i) => `<button class="tile" data-tab="${i}" aria-pressed="${i === tab}">${name} <small>${have(l)}/${l.length}</small></button>`).join('')}</div><div class="split"><div class="grid finds" data-scroll>${list.map(tile).join('')}</div><aside class="glass"${list[item].n ? ` data-tier="${grade(list[item])}"` : ''}>${sheet(list[item], kind)}</aside></div></div>`;
    },
  };
}

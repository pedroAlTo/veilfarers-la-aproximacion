// After the ship: where the run starts, and how hard it is. Only what has been beaten can be chosen (rules/hangar.js).
import { STAGES, DARES } from '../data/index.js';
import { bar, load, save, ticks } from './common.js';
const REGIONS = STAGES.map((_, i) => i).filter(i => !STAGES[i].room && !STAGES[i].lane);
export function createStages(ui) {
  const { log } = ui; let stage = load('stage'), wish = load('dare'); const fits = (i, n) => log.beaten(i) >= n, open = i => log.starts(i, 0);
  // The one that was asked for, or the hardest that this region allows.
  const dare = () => { let n = Math.min(wish, DARES.length - 1); while (n && !log.starts(stage, n)) n--; return n; }, shot = i => `<img class="shot" src="${ui.preview('region-' + STAGES[i].id)}" alt="">`, unknown = i => STAGES[i].needs && !open(i);
  const tile = i => `<button data-stage="${i}" class="tile unit${open(i) ? '' : ' shut'}" aria-pressed="${i === stage}">${shot(i)}<span><b>${unknown(i) ? 'Unknown region' : STAGES[i].name}</b>${open(i) ? ticks(log.beaten(i), DARES.length) : '<small>Locked</small>'}</span></button>`;
  const level = (d, n) => { const on = log.starts(stage, n); return `<button data-dare="${n}" class="tile" aria-pressed="${on && n === dare()}"${on ? '' : ' disabled'}>${d.name}${fits(stage, n + 1) ? '<em>Beaten</em>' : on ? '' : '<em>Locked</em>'}</button>`; };
  function sheet() {
    const s = STAGES[stage], on = open(stage), next = DARES.findIndex((_, n) => n && !log.starts(stage, n));
    return `<small>${on ? 'Starting region' : 'Locked'}</small><h2>${unknown(stage) ? 'Unknown region' : s.name}</h2><div class="${on ? '' : 'shut'}">${shot(stage)}</div><div class="facts"><p>${unknown(stage) ? 'Nobody has come back from it.' : s.text}</p>${on ? `<div class="dares" role="group" aria-label="Difficulty">${DARES.map(level).join('')}</div><p class="told">${DARES[dare()].text}</p>${next > 0 ? `<p class="need">${DARES[next].name} opens when you beat this region on ${DARES[next - 1].name}.</p>` : ''}` : '<p class="lock">Beat it in a run to start from here.</p>'}</div><div class="go">${on ? '<button data-go="start">Launch</button>' : '<button disabled>Locked</button>'}</div>`;
  }
  return {
    get stage() { return open(stage) ? stage : 0; }, get shown() { return stage; }, get dare() { return open(stage) ? dare() : 0; }, reset() { stage = wish = 0; },
    choose(d) { if (d.stage) { stage = +d.stage; if (open(stage)) save('stage', stage); } else { wish = +d.dare; save('dare', wish); } },
    html() { if (!REGIONS.includes(stage)) stage = 0; return `<div class="deck">${bar('Starting region', `${REGIONS.filter(open).length} / ${REGIONS.length} open`, 'fleet', log.totals.cores)}<div class="split"><div class="grid scenes regions" data-scroll role="group" aria-label="Region">${REGIONS.map(tile).join('')}</div><aside class="glass launch">${sheet()}</aside></div></div>`; },
  };
}

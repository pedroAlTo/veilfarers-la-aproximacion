// After the ship: first where the run starts, and then, on a screen of its own, how hard it is. Only what has been beaten can be chosen (rules/hangar.js).
import { STAGES, DARES, SHIPS } from '../data/index.js';
import { bar, load, save, ticks } from './common.js';
const REGIONS = STAGES.map((_, i) => i).filter(i => !STAGES[i].room && !STAGES[i].lane);
export function createStages(ui) {
  const { log } = ui; let stage = load('stage'), wish = load('dare'), level = 0; const fits = (i, n) => log.beaten(i) >= n, open = i => log.starts(i, 0);
  // The one that was asked for, or the hardest that this region allows. `level`: the one that is shown, which may be locked.
  const dare = () => { let n = Math.min(wish, DARES.length - 1); while (n && !log.starts(stage, n)) n--; return n; }, shot = i => `<img class="shot" src="${ui.preview('region-' + STAGES[i].id)}" alt="">`, unknown = i => STAGES[i].needs && !open(i);
  const tile = i => `<button data-stage="${i}" class="tile unit${open(i) ? '' : ' shut'}" aria-pressed="${i === stage}">${shot(i)}<span><b>${unknown(i) ? 'Unknown region' : STAGES[i].name}</b>${open(i) ? ticks(log.beaten(i), DARES.length) : '<small>Locked</small>'}</span></button>`;
  function sheet() {
    const s = STAGES[stage], on = open(stage);
    return `<small>${on ? 'Starting region' : 'Locked'}</small><h2>${unknown(stage) ? 'Unknown region' : s.name}</h2><div class="${on ? '' : 'shut'}">${shot(stage)}</div><div class="facts"><p>${unknown(stage) ? 'Nobody has come back from it.' : s.text}</p>${on ? `${ticks(log.beaten(stage), DARES.length)}<p class="need">${log.beaten(stage) ? `Beaten on ${DARES[log.beaten(stage) - 1].name}` : 'Not beaten yet'}</p>` : '<p class="lock">Beat it in a run to start from here.</p>'}</div><div class="go">${on ? '<button data-go="dares">Choose difficulty</button>' : '<button disabled>Locked</button>'}</div>`;
  }
  // How much of each thing a difficulty has, as rows of lights.
  const gauge = (name, v) => `<li>${name}${ticks(Math.round((v - .4) * 3.6), 6)}</li>`, step = (d, n) => `<button data-dare="${n}" class="tile unit${log.starts(stage, n) ? '' : ' shut'}" aria-pressed="${n === level}">${shot(stage)}<span><b>${d.name}</b><em>${fits(stage, n + 1) ? 'Beaten' : log.starts(stage, n) ? 'Open' : 'Locked'}</em></span><ul class="meters">${gauge('Enemy fire', d.foes)}${gauge('Enemy hull', d.hold)}${gauge('Threat', d.threat)}<li>Walls <em>${d.walls ? 'They hurt' : 'They push back'}</em></li></ul></button>`;
  function orders() {
    const d = DARES[level], on = log.starts(stage, level), ship = ui.view.ship;
    return `<small>${on ? 'Difficulty' : 'Locked'}</small><h2>${d.name}</h2><div class="model"><img src="${ui.picture(ui.view.S.portrait(ship))}" alt=""></div><div class="facts"><p><b>${SHIPS[ship].name}</b> · ${STAGES[stage].name}</p><p class="told">${d.text}</p>${on ? '' : `<p class="lock">Beat this region on ${DARES[level - 1].name} first.</p>`}</div><div class="go">${on ? '<button data-go="start">Launch</button>' : '<button disabled>Locked</button>'}</div>`;
  }
  return {
    get stage() { return open(stage) ? stage : 0; }, get shown() { return stage; }, get level() { return level; }, get dare() { return open(stage) ? dare() : 0; }, reset() { stage = wish = level = 0; }, aim() { level = dare(); },
    choose(d) { if (d.stage) { stage = +d.stage; if (open(stage)) save('stage', stage); } else { level = +d.dare; if (log.starts(stage, level)) { wish = level; save('dare', wish); } } },
    html() { if (!REGIONS.includes(stage)) stage = 0; return `<div class="deck">${bar('Starting region', `${REGIONS.filter(open).length} / ${REGIONS.length} open`, 'fleet', log.totals.cores)}<div class="split"><div class="grid scenes regions" data-scroll role="group" aria-label="Region">${REGIONS.map(tile).join('')}</div><aside class="glass launch">${sheet()}</aside></div></div>`; },
    levels: () => `<div class="deck">${bar('Difficulty', STAGES[stage].name, 'stages', log.totals.cores)}<div class="split"><div class="grid levels" role="group" aria-label="Difficulty">${DARES.map(step).join('')}</div><aside class="glass launch dossier">${orders()}</aside></div></div>`,
  };
}

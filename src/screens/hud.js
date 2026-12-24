// What is on the glass while playing.
import { MISSIONS, EVENTS, SHIPS, FOES, LATE, DEVOURER } from '../data/index.js';
import { target, stats, needFor, boss, home, BEACONS } from '../rules/game.js';
import { levelOf, armed, fitted } from '../rules/fusions.js';
import { tell } from '../rules/weakness.js';
import { laneTell } from '../rules/lane-bosses.js';
import { LADDER, PIECES } from '../data/index.js';
import { $, time } from './common.js';
export function createHud(ui) {
  let mapWait = 0, lastKit = ''; const put = (id, text) => { const e = $(id); if (e.textContent !== text) e.textContent = text; };
  // One line with what is being done now, and what opens the door in the way.
  const SHUT = { pass: 'Find the access pass', console: 'Hold at the console to open its door', guard: 'Take down the guard of the door', door: 'The pass opens the amber door' };
  function goal(g, b) {
    if (g.lane && !g.lane.done) return b ? '' : 'Survive to the end of the current';
    if (g.portals.length && !b) return home(g).room ? 'Secret room' : 'Choose a portal'; const m = MISSIONS[g.missions[g.here]]; if (!m) return ''; const n = g.beacons[g.here], near = g.items.find(o => o.near && !o.lit && o.region === g.here), pct = near && Math.min(99, Math.floor(near.charge * 100)), score = `${m.goal} ${Math.min(n, BEACONS)}/${BEACONS}`;
    if (b) return ''; if (n >= BEACONS) return 'Go to the end of the region';
    const now = g.load ? `The charge blows in ${Math.ceil(g.load.life - g.load.t)} s` : near ? `${{ relay: 'Transmitting', mast: 'Repeater', probe: 'Probe', console: 'Unlocking' }[near.kind]} ${pct}%` : g.cargo ? `Aboard ${g.cargo}. ${score}` : SHUT[target(g)?.kind] ? `${SHUT[target(g).kind]}. ${score}` : score; return `Mission ${g.round[g.here] + 1} of 2. ${now}`;
  }
  return {
    reset() { lastKit = ''; },
    frame(dt) {
      const g = ui.g, p = g.player, s = stats(g), b = boss(g), full = i => i < p.charges ? 100 : i === p.charges ? Math.max(0, 1 - p.recharge / s.recharge) * 100 : 0;
      $('xp').firstChild.style.width = g.xp / needFor(g.level) * 100 + '%'; put('level', `Lv ${g.level}`); $('hull').style.width = p.hull / s.hull * 100 + '%'; put('hulltext', `${Math.ceil(p.hull)}/${s.hull}`); $('fear').style.width = g.fear + '%'; put('money', g.credits === 1 ? '1 credit' : `${g.credits} credits`); put('corenum', String(g.cores)); put('clock', time(g.time)); put('threat', String(g.threat)); $('hud').classList.toggle('drift', !!g.lane); $('hud').classList.toggle('fight', !!b); put('place', g.lane ? g.lane.theme.name : home(g).name);
      $('shield').innerHTML = g.lane && !g.lane.done ? `<em>${g.lane.lives === 1 ? 'Last ship' : g.lane.lives + ' ships left'}</em>` : !s.charges ? '<em>No shield</em>' : Array.from({ length: s.charges }, (_, i) => `<i><b style="width:${full(i)}%" class="${i < p.charges ? 'full' : ''}"></b></i>`).join('');
      const limit = home(g).room ? 80 : LATE, hunt = g.woken && !g.beast && !g.slain && g.time < g.doom, ev = hunt ? null : g.event, late = !hunt && !b && !g.beast && (home(g).room || g.bossOf[g.here] < 2) && g.stay > limit - 30 && g.time > 5; if (hunt) { $('event').hidden = false; put('eventname', `The Devourer arrives in ${Math.ceil(g.doom - g.time)} s`); $('event').className = 'beast'; $('eventtime').style.width = (1 - (g.doom - g.time) / DEVOURER.warn) * 100 + '%'; } else { $('event').hidden = !ev && !late; } if (ev || late) { put('eventname', ev ? EVENTS[ev.id].name : g.stay < limit ? `The Reaper arrives in ${Math.ceil(limit - g.stay)} s` : 'The Reaper is after you'); $('event').className = ev && EVENTS[ev.id].good ? 'good' : ''; $('eventtime').style.width = (ev ? 1 - ev.t / ev.life : g.stay < limit ? (limit - g.stay) / 30 : 1) * 100 + '%'; }
      put('goal', goal(g, b)); $('goal').className = g.load && g.load.life - g.load.t < 8 ? 'hot' : ''; const q = g.beast; $('beastbar').hidden = !q; if (q) { $('beasthp').style.width = Math.max(0, q.hp / q.maxHp * 100) + '%'; $('beastbar').className = q.open > 0 ? 'open' : ''; $('beastcrack').style.width = (q.open > 0 ? q.open / DEVOURER.open : q.crack) * 100 + '%'; put('beaststate', q.open > 0 ? 'Open' : 'Hide'); } $('bossbar').hidden = !b; if (b) { put('bossname', FOES[b.kind].boss); $('bosshp').style.width = Math.max(0, b.hp / b.maxHp * 100) + '%'; put('bosscue', FOES[b.kind].lane ? laneTell(b) : tell(g, b)); }
      const L = g.lane && !g.lane.done ? g.lane : null; put('novaname', L ? 'Wave cannon' : SHIPS[g.ship].power.name); $('nova').className = (L ? L.charge === 1 : g.hope >= 100) ? 'ready' : ''; $('nova').firstChild.style.width = (L ? L.charge * 100 : g.special ? (1 - g.special.t / g.special.life) * 100 : g.hope) * .9 + '%';
      const kit = L ? 'lane' + L.got.length : JSON.stringify([g.weapons, g.modules, g.evolved, g.fused, g.amps]); if (kit !== lastKit) { lastKit = kit; if (L) { $('kit').className = 'ladder'; $('kit').innerHTML = `<div>${LADDER.map((id, i) => `<span class="${i < L.got.length ? 'got' : i === L.got.length ? 'next' : ''}">${ui.icon(PIECES[id][1])}<em>${PIECES[id][0]}</em></span>`).join('')}</div>`; } else { const some = (list, from) => Object.fromEntries(list.map(id => [id, from[id]])), born = { ...some(Object.keys(g.evolved).filter(id => !g.spent['evo_' + id]), g.weapons), ...some(Object.keys(g.fused).filter(id => !g.spent[id]), g.fused) }, rows = [g.amps, born, some(armed(g), g.weapons), some(fitted(g), g.modules)]; $('kit').className = rows.slice(1).some(o => Object.keys(o).length > 6) ? 'many' : ''; $('kit').innerHTML = rows.filter(o => Object.keys(o).length).map(group => `<div${group === g.amps ? ' class="amps"' : ''}>${Object.entries(group).map(([id, n]) => `<span class="${g.evolved[id] || g.fused[id] ? 'evolved' : ''}">${ui.icon(id, g.evolved[id] ? 'evo-' : '')}<b>${g.evolved[id] ? levelOf(g, 'evo_' + id) : n}</b></span>`).join('')}</div>`).join(''); } }
      if ((mapWait -= dt) <= 0) { mapWait = .2; ui.view.map($('minimap'), g, g.here); } const t = ui.input.stick, k = $('stick'); k.hidden = !t; if (t) { k.style.left = t.x + 'px'; k.style.top = t.y + 'px'; k.style.setProperty('--r', t.reach + 'px'); k.firstChild.style.transform = `translate(${t.dx}px,${t.dy}px)`; }
    },
  };
}

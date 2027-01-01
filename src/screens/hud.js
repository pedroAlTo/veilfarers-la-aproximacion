// What is on the glass while playing.
import { MISSIONS, EVENTS, SHIPS, FOES, LATE, DREAD, DEVOURER } from '../data/index.js';
import { target, stats, needFor, boss, home, cell, BEACONS } from '../rules/game.js';
import { levelOf, armed, fitted } from '../rules/fusions.js';
import { dread } from '../rules/score.js';
import { worth } from '../rules/lane.js';
import { engaged } from '../rules/lane-heart.js';
import { gradeOf } from '../data/index.js';
import { LANE_ARMS, GUNS, MISSILES, CHARGED } from '../data/index.js';
import { $, time } from './common.js';
import { route } from '../rules/guide.js';
import { hour } from './story.js';
import { createGleam } from './gleam.js';
import { barsOf } from './bars.js';
import { tr, num } from '../lang/index.js';
export function createHud(ui) {
  const gleam = createGleam(ui); let mapWait = 0, lastKit = ''; const put = (id, text) => { const e = $(id); if (e.textContent !== text || e.firstElementChild) e.textContent = text; };
  // The shield. In the side-scrolling stages (`whole`) one that is not full stops nothing yet, and it is dimmer.
  const cells = { all: 0, on: [] }; function shields(all, on, whole, label) {
    const root = $('shield'), bars = barsOf(all, on), n = bars.length; if (cells.all !== all || root.children.length !== n) { cells.all = all; cells.on = []; root.innerHTML = bars.map(q => `<i style="--size:${Math.max(.3, q.size).toFixed(2)}"><b></b></i>`).join(''); root.classList.toggle('many', n > 8); }
    for (let k = 0; k < n; k++) { const u = bars[k].full, full = u > .995, e = root.children[k].firstChild, was = cells.on[k]; e.style.width = u * 100 + '%'; const look = full ? 'full' : whole ? 'wait' : ''; if (look !== was) { e.className = look + (full && was != null ? ' new' : ''); cells.on[k] = look; } } if (root.ariaLabel !== label) root.ariaLabel = label;
  }
  // One ship for each life left, drawn as the one that flies. The one that is lost goes out before our eyes.
  const fleet = new WeakMap(); function ships(root, n, rest = '') {
    const g = ui.g, src = ui.view.S.poster[g.ship], was = fleet.get(root), key = src + n + '|' + rest; if (was?.key === key && root.firstChild?.className === 'lives') return; const lost = was?.g === g && was.n === n + 1, one = c => `<img src="${src}" alt=""${c}>`;
    root.innerHTML = `<span class="lives" role="img" aria-label="${fleetOf(n)}">${one('').repeat(Math.max(0, n))}${lost ? one(' class="lost"') : ''}</span>${rest ? `<span>${rest}</span>` : ''}`; fleet.set(root, { key, n, g });
  }
  // One line with what is being done now, and what opens the door in the way.
  const shut = g => tr({ pass: 'Find the access pass', console: 'Hold at the console to open its door', guard: 'Take down the guard of the door', door: 'The pass opens the amber door' }[target(g)?.kind] || '');
  const fleetOf = n => n === 1 ? tr('Last ship') : tr('{n} ships', { n });
  function goal(g, b) {
    if (g.lane && !g.lane.done) return b ? '' : tr('Survive to the end of the current'); if (g.classic) return tr('Go on to the next stage');
    if (g.portals.length && !b) return tr(home(g).room ? 'Secret room' : 'Choose a portal'); const m = MISSIONS[g.missions[g.here]]; if (!m) return ''; const n = g.beacons[g.here], near = g.items.find(o => o.near && !o.lit && o.region === g.here), pct = near && Math.min(99, Math.floor(near.charge * 100)), score = `${m.goal} ${Math.min(n, BEACONS)}/${BEACONS}`;
    if (b) return ''; if (n >= BEACONS) return tr('Go to the end of the region');
    const way = shut(g), now = g.load ? tr('The charge blows in {n} s', { n: Math.ceil(g.load.life - g.load.t) }) : near ? tr({ relay: 'Transmitting {n}%', mast: 'Repeater {n}%', probe: 'Probe {n}%', console: 'Unlocking {n}%' }[near.kind], { n: pct }) : g.cargo ? tr('Aboard {n}. {score}', { n: g.cargo, score }) : way ? `${way}. ${score}` : score; return tr('Mission {n} of 2. {now}', { n: g.round[g.here] + 1, now });
  }
  // The story says what has to be done, which way it is and how far, and counts whatever takes a while.
  let turn = null; const WEST = ['arena', 'gate'];
  function quest(g, b, dt) {
    const text = b || g.beast || g.state !== 'play' ? '' : !g.lane && shut(g) || g.goal, root = $('quest'); root.hidden = !text; if (text) {
      put('questtext', text); const o = !g.lane && !g.aim?.other && target(g), r = o && route(g, o), on = !!r && r.far > 40 && !(WEST.includes(o.kind) && r.far < 300); root.classList.toggle('two', !on); if (on) { const a = Math.atan2(r.y - g.player.y, r.x - g.player.x); turn = turn == null ? a : turn + Math.atan2(Math.sin(a - turn), Math.cos(a - turn)) * Math.min(1, dt * 6); $('questway').style.rotate = turn + 'rad'; put('questfar', `${Math.max(5, Math.round(r.far / 10) * 5)} m`); } }
    const c = b ? null : g.count, box = $('count'); box.hidden = !c; if (c) { const n = Math.ceil(c.left); put('countname', c.label); put('countleft', n < 60 ? String(n) : time(n)); box.classList.toggle('on', !!c.runs); box.classList.toggle('near', !!c.runs && n <= 5); }
  }
  // The glass shakes with the rest of the screen when the heart of the beast is hit.
  const tremble = k => { const most = 5 + 5 * k, n = 7; $('hud').animate?.(Array.from({ length: n + 1 }, (_, i) => ({ translate: i < n ? `${((Math.random() * 2 - 1) * most * (1 - i / n)).toFixed(1)}px ${((Math.random() * 2 - 1) * most * (1 - i / n)).toFixed(1)}px` : '0 0' })), { duration: 280 }); };
  return {
    reset() { lastKit = ''; gleam.clear(); $('coin').innerHTML = ui.g.tale ? ui.icon('token') : `<i class="gem" title="${tr('Cores')}"></i>`; $('purse').hidden = !ui.g.tale; $('purse').title = tr('Cores'); }, react(e) { gleam.react(e); if (e.type === 'throb') tremble(e.k); }, spot: gleam.spot,
    frame(dt) {
      const g = ui.g, p = g.player, C = g.classic, s = stats(g), I = g.den, b = I ? I.by : boss(g);
      $('xp').firstChild.style.width = (C ? 0 : g.xp / needFor(g.level) * 100) + '%'; put('level', C ? tr('Stage {n}', { n: C.stage + 1 }) : tr('Lv {n}', { n: g.level })); $('hull').parentNode.hidden = !!C; $('ships').hidden = !C; if (C) ships($('ships'), g.lane?.lives ?? C.ships); else { $('hull').style.width = p.hull / s.hull * 100 + '%'; put('hulltext', `${Math.ceil(p.hull)}/${s.hull}`); } $('fear').style.width = g.fear + '%'; $('hud').classList.toggle('classic', !!C); put('money', C ? tr('Best {n}', { n: Math.max(ui.ranking.best(), C.score) }) : tr('{n} {n:credit|credits}', { n: g.credits })); put('corenum', String(g.tale ? g.tokens : g.cores)); if (g.tale) put('gems', String(g.cores)); put('clock', g.tale ? hour(g.tale) : time(g.time)); put('threat', String(g.threat)); $('hud').classList.toggle('drift', !!g.lane); $('hud').classList.toggle('fight', !!b); if (C) put('place', `${num(C.score)} · ×${C.chain}`); else if (!engaged(g.lane)) put('place', g.lane ? tr('Slipstream: {name}', { name: g.lane.theme.name }) : g.tale && g.here === 1 ? tr('No signal') : home(g).name);
      const Q = engaged(g.lane) ? g.lane : null, W = Q && worth(g), back = Q && Q.guard < W.hits ? Math.max(0, Math.min(.99, 1 - Q.back / W.mend)) : 0, points = n => Math.round(n * cell(g));
      if (Q) shields(Math.max(W.hits, Q.guard), Q.guard + back, true, tr('Takes {n} {n:hit|hits}', { n: Q.guard })); else shields(s.charges, p.charges, false, `${points(p.charges)}/${points(s.charges)}`);
      if (Q && !C) ships($('place'), Q.lives, g.tale?.flags.meter && g.tale.fuel != null ? tr('{n} {n:shower|showers}', { n: g.tale.fuel }) : Q.theme.name);
      const limit = home(g).room ? home(g).late || 80 : LATE, hunt = g.woken && !g.beast && !g.slain && g.time < g.doom, ev = hunt ? null : g.event, late = !hunt && !b && !g.beast && (home(g).room || g.bossOf[g.here] < 2) && g.stay > limit - 30 && g.time > 5; $('event').hidden = !ev && !late; if (ev || late) { put('eventname', ev ? EVENTS[ev.id].name : g.stay < limit ? tr('The Reaper arrives in {n} s', { n: Math.ceil(limit - g.stay) }) : tr('The Reaper is after you')); $('event').className = ev && EVENTS[ev.id].good ? 'good' : ''; $('eventtime').style.width = (ev ? 1 - ev.t / ev.life : g.stay < limit ? (limit - g.stay) / 30 : 1) * 100 + '%'; }
      const left = dread(g); $('doom').hidden = left == null; if (left != null) { put('doomleft', String(Math.ceil(left))); $('doom').className = left <= DREAD.theme ? 'now' : left <= DREAD.clock ? 'near' : ''; $('doomleft').style.transform = left <= DREAD.clock ? `scale(${1 + .28 * Math.max(0, left % 1 - .6) / .4})` : ''; }
      const tale = !!g.tale; $('goal').hidden = tale; if (tale) quest(g, b, dt); else { $('quest').hidden = $('count').hidden = true; put('goal', goal(g, b)); } $('goal').className = g.load && g.load.life - g.load.t < 8 ? 'hot' : ''; const q = g.beast; $('beastbar').hidden = !q; if (q) { $('beasthp').style.width = Math.max(0, q.hp / q.maxHp * 100) + '%'; $('beastbar').className = q.open > 0 ? 'open' : ''; $('beastcrack').style.width = (q.open > 0 ? q.open / DEVOURER.open : q.crack) * 100 + '%'; put('beaststate', tr(q.open > 0 ? 'Open' : 'Hide')); } $('bossbar').hidden = !b; if (b) { put('bossname', I && I.s !== 'gulp' ? tr('Inside {boss}', { boss: FOES[b.kind].boss }) : FOES[b.kind].boss); $('bosshp').style.width = Math.max(0, I && I.s !== 'gulp' ? I.life : b.hp / b.maxHp) * 100 + '%'; }
      const L = engaged(g.lane) ? g.lane : null; put('novaname', L ? CHARGED[g.ship].name : SHIPS[g.ship].power.name); $('nova').className = (L ? L.charge === 1 : g.hope >= 100) ? 'ready' : ''; $('nova').firstChild.style.width = (L ? L.charge * 100 : g.special ? (1 - g.special.t / g.special.life) * 100 : g.hope) * .9 + '%';
      if (L) { put('powername', SHIPS[g.ship].power.name); $('power').className = g.hope >= 100 ? 'ready' : ''; $('power').firstChild.style.width = (g.special ? (1 - g.special.t / g.special.life) * 100 : g.hope) * .9 + '%'; }
      const kit = L ? 'lane' + L.gun + JSON.stringify(L.arms) : JSON.stringify([g.weapons, g.modules, g.evolved, g.fused, g.amps]); if (kit !== lastKit) { lastKit = kit; if (L) { $('kit').className = 'ladder'; const px = 78 * (devicePixelRatio || 1), all = ui.view.S.badges; $('kit').innerHTML = `<div>${[...Object.keys(GUNS), ...Object.keys(MISSILES), 'speed', 'option', 'barrier', 'coil'].filter(id => L.arms[id]).map(id => { const src = all.picture(id, px); return `<span class="badge" data-kit="${id}"><img src="${src}" alt=""><i style="-webkit-mask-image:url(${src});mask-image:url(${src})"></i><b>${L.arms[id]}</b><em>${LANE_ARMS[id].tag}</em></span>`; }).join('')}</div>`; } else { const some = (list, from) => Object.fromEntries(list.map(id => [id, from[id]])), born = { ...some(Object.keys(g.evolved).filter(id => !g.spent['evo_' + id]), g.weapons), ...some(Object.keys(g.fused).filter(id => !g.spent[id]), g.fused) }, rows = [g.amps, born, some(armed(g), g.weapons), some(fitted(g), g.modules)]; $('kit').className = rows.slice(1).some(o => Object.keys(o).length > 6) ? 'many' : ''; $('kit').innerHTML = rows.filter(o => Object.keys(o).length).map(group => `<div class="${group === g.amps ? 'amps' : group === rows[3] ? '' : 'guns'}">${Object.entries(group).map(([id, n]) => `<span data-kit="${id}" data-tier="${gradeOf(g.evolved[id] ? 'evo_' + id : id)}" class="${g.evolved[id] || g.fused[id] ? 'evolved' : ''}">${ui.icon(id, g.evolved[id] ? 'evo-' : '')}<b>${g.evolved[id] ? levelOf(g, 'evo_' + id) : n}</b></span>`).join('')}</div>`).join(''); } }
      gleam.frame(dt); if ((mapWait -= dt) <= 0) { mapWait = .2; ui.view.map($('minimap'), g, g.here); } const t = ui.input.stick, k = $('stick'); k.hidden = !t; if (t) { k.style.left = t.x + 'px'; k.style.top = t.y + 'px'; k.style.setProperty('--r', t.reach + 'px'); k.firstChild.style.transform = `translate(${t.dx}px,${t.dy}px)`; }
    },
  };
}

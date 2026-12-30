// A ship has just joined the hangar: the run stops and shows it, with what it does. Any button goes on.
import { SHIPS, CHARGED } from '../data/index.js';
import { scope } from './common.js';
import { meters, traits, guns, signature, rank } from './fleet.js';
import { tr, first } from '../lang/index.js';
const LEAST = .6; // nobody closes it with the button that was already firing
export function createUnlock(ui) {
  const wait = []; let run = null;
  function next() {
    const id = run.list.shift(); if (!id) { const { done } = run; run = null; done(); return; } const s = SHIPS[id]; run.t = 0;
    run.root.innerHTML = `<div class="joined" role="status"><p class="kicker">${tr('New ship unlocked')}</p><div class="glass dossier wide" data-tier="${s.tier}"><div class="model">${scope('')}<img src="${ui.picture(ui.view.S.portrait(id))}" alt=""></div><div class="told"><small>${s.role}${rank(s)}</small><h2>${s.name}</h2><p class="why">${first(s.unlock.text)}</p><div class="facts">${meters(s)}${traits(s)}${guns(ui, s)}${signature(id)}<p>${s.passive}</p><p><b>${s.power.name}</b> · ${s.power.text}</p><p>${tr('Slipstream: {name}', { name: `<b>${CHARGED[id].name}</b>` })} · ${CHARGED[id].text}</p></div></div></div><p class="any">${tr('Press any button to go on')}</p></div>`;
    ui.audio.play({ type: 'unveil', ship: id });
  }
  return {
    // `secs`: what is left to see before it, like the end of a boss or a lost ship that leaves.
    add(id, secs) { if (!wait.some(q => q.id === id)) wait.push({ id, left: secs }); }, clear() { wait.length = 0; },
    // The ones whose time has come, all together.
    due(dt) { for (const q of wait) q.left -= dt; if (!wait.length || wait.some(q => q.left > 0)) return null; return wait.splice(0).map(q => q.id); },
    start(root, list, done) { run = { root, list: [...list], done, t: 0 }; next(); }, stop() { run = null; }, skip() { if (run && run.t > LEAST) next(); },
    frame(dt) { if (!run) return; run.t += dt; run.root.firstChild?.classList.toggle('ready', run.t > LEAST); },
  };
}

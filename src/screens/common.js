// Small things that all the screens use.
import { WEAPONS, MODULES, FUSIONS, AMPS } from '../data/index.js';
import { tr } from '../lang/index.js';
// `evo_x` is the weapon x once it has evolved.
export const $ = id => document.getElementById(id), CAT = id => WEAPONS[id] || MODULES[id] || FUSIONS[id] || AMPS[id] || { ...WEAPONS[id.slice(4)], name: WEAPONS[id.slice(4)].evolution.name };
export const read = key => { try { return localStorage.getItem('vf-aprox-' + key); } catch { return null; } }, load = key => Number(read(key)) || 0, save = (key, value) => { try { localStorage.setItem('vf-aprox-' + key, value); } catch { /* storage can be blocked */ } };
// The game inside its own window (desktop/main.cjs), not in a browser.
export const desktop = / Electron\//.test(globalThis.navigator?.userAgent || '');
export const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const cores = n => tr('{n} {n:core|cores}', { n });
// The pieces of the kit that several screens share: a row of lights, the scope with something in it, and the bar on top.
// The name on a tile: a long one takes two lines, in a smaller letter, and leaves room for what goes below.
export const label = name => `<b${name.length > 17 ? ' class="long"' : ''}>${name}</b>`;
export const ticks = (n, max) => `<span class="ticks">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(Math.max(0, max - n))}</span>`;
export const scope = inside => `<div class="scope"><i></i>${inside}</div>`;
export const bank = n => `<p class="bank"><i class="gem"></i>${tr('<b>{n}</b> {n:core|cores}', { n })}</p>`;
export const bar = (title, note, back, total, extra = '') => `<header class="bar-top"><button data-go="${back}" class="plain slim"><span aria-hidden="true">‹</span> ${tr('Back')}</button><h1>${title}</h1><p class="note">${note}</p><i class="ribs"></i>${extra}${bank(total)}</header>`;

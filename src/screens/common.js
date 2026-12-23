// Small things that all the screens use.
import { WEAPONS, MODULES, FUSIONS } from '../data/index.js';
export const $ = id => document.getElementById(id), CAT = id => WEAPONS[id] || MODULES[id] || FUSIONS[id];
export const read = key => { try { return localStorage.getItem('vf-aprox-' + key); } catch { return null; } }, load = key => Number(read(key)) || 0, save = (key, value) => { try { localStorage.setItem('vf-aprox-' + key, value); } catch { /* storage can be blocked */ } };
export const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const cores = n => n === 1 ? '1 core' : `${n} cores`;

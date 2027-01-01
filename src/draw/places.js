// How each region looks: its set of art, its light, and the rim of the portals that lead to it.
// To add one, write its line here with the `id` it has in src/data/regions.js.
//   `art`: its folder in art/entornos: the backdrop (NN.webp) and what stands closer, in the haze (NN-near.webp).
//   `fog`: colour of the air. `neb`: clouds, from dark to bright. `amb` and `key`: the light everywhere and the light from above.
//   `deep`: light of the backdrop. `near`: how much of the closer layer is lost in the air. `tone`: colour of its walls and how much of it.
import { STAGES } from '../data/index.js';
import { shelf } from './shelf.js';
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const SETS = {
  threshold: { art: '01', rim: '#5fdcff', fog: '#1c3157', neb: ['#070b1e', '#16294f', '#1d5a86'], amb: [.50, .56, .74], key: [.86, .84, .80] },
  belt: { art: '02', rim: '#ffb35a', fog: '#33233f', neb: ['#0c0812', '#33203a', '#7a3f3a'], amb: [.56, .50, .62], key: [.98, .84, .66] },
  eater: { art: '03', rim: '#ff6a5a', fog: '#3a141c', neb: ['#12050a', '#2c0c14', '#6a1f2a'], amb: [.62, .50, .54], key: [.98, .80, .72] },
  storm: { art: '04', rim: '#c88cff', fog: '#2a1758', neb: ['#0b0520', '#2d1261', '#8e2f9a'], amb: [.54, .46, .80], key: [.78, .70, 1] },
  graveyard: { art: '12', rim: '#ff9a4a', fog: '#2c2638', neb: ['#08090d', '#26211f', '#7a3a36'], amb: [.54, .51, .60], key: [1, .84, .72] },
  hollow: { art: '05', rim: '#4dffe0', fog: '#0f4668', neb: ['#03121a', '#0b3950', '#1d80a8'], amb: [.42, .52, .70], key: [.66, .86, 1] },
  forge: { art: '06', rim: '#ffd05a', fog: '#4a2610', neb: ['#0e0705', '#3c1c0c', '#b2561a'], amb: [.66, .58, .58], key: [1, .82, .58] },
  garden: { art: '07', rim: '#8dff9a', fog: '#16443a', neb: ['#04120e', '#0f3a30', '#2f8a5a'], amb: [.54, .62, .56], key: [1, .96, .72] },
  hive: { art: '09', rim: '#ffc24a', fog: '#3c2212', neb: ['#0e0805', '#2e1a10', '#8a5018'], amb: [.60, .52, .50], key: [1, .84, .60] },
  reef: { art: '11', rim: '#5affea', fog: '#0c4a5c', neb: ['#021018', '#083a4c', '#1a8a90'], amb: [.46, .60, .70], key: [.72, 1, .96] },
  temple: { art: '08', rim: '#ffd98a', fog: '#4a3a50', neb: ['#0c0a18', '#30264a', '#c08a3a'], amb: [.56, .52, .62], key: [1, .88, .68] },
  datavault: { art: '10', rim: '#5affc8', fog: '#2a1f4c', neb: ['#070614', '#1c1636', '#7a2a7a'], amb: [.56, .56, .78], key: [.84, .90, 1] },
  throat: { art: '03', rim: '#ff4a5a', fog: '#2a0c14', neb: ['#0c0306', '#22080f', '#5a1620'], amb: [.60, .46, .50], key: [1, .74, .66] },
  maw: { art: '03', rim: '#8dff5a', fog: '#1f4014', neb: ['#040b04', '#112a0e', '#44821c'], amb: [.50, .60, .50], key: [.86, 1, .72], tone: ['#a8d070', .62], wash: ['#4c8a20', .8] },
  slipstream: { art: '02', rim: '#ff8a3c', fog: '#1a2348', neb: ['#05060f', '#141c44', '#8a3a4a'], amb: [.52, .52, .70], key: [1, .88, .76], wash: ['#3a4a9a', .55] },
  vault: { art: '10', rim: '#ffe17c', fog: '#2a1f4c', neb: ['#070614', '#1c1636', '#7a2a7a'], amb: [.60, .56, .76], key: [1, .84, .96] },
  hour: { art: '08', rim: '#e4ecff', fog: '#4a3a50', neb: ['#0c0a18', '#30264a', '#c08a3a'], amb: [.50, .48, .62], key: [.92, .84, .70] },
  cradle: { art: '09', rim: '#c65cff', fog: '#30143a', neb: ['#0c0410', '#280e34', '#4e8a22'], amb: [.58, .52, .62], key: [.92, .88, .80], tone: ['#c080f0', .5], wash: ['#7a34a0', .7] },
};
export const PLACES = STAGES.map(s => { const { art, rim, fog, neb, amb, key, deep = [1.55, 1.55, 1.6, .95], near = .5, tone, wash } = SETS[s.id] || SETS.threshold; return { art, rim, wash, look: { fog: rgb(fog), neb1: rgb(neb[0]), neb2: rgb(neb[1]), neb3: rgb(neb[2]), amb, keyc: key, deep, near }, tone: tone && { c: rgb(tone[0]), k: tone[1] } }; });
// The two pictures behind each region, painted in its colour when it borrows them from another one: those are painted when they are needed, and not before.
export function backdrops(load) {
  return Promise.all(PLACES.map(async p => { const list = await Promise.all([load('backdrops/' + p.art), load(`backdrops/${p.art}-near`)]), [deep, near] = list.map(i => p.wash ? shelf(() => dye(i, p.wash)) : () => i); return { get deep() { return deep(); }, get near() { return near(); } }; }));
}
function dye(i, [c, k]) { const o = document.createElement('canvas'), x = o.getContext('2d'); o.width = i.width; o.height = i.height; x.drawImage(i, 0, 0); x.globalCompositeOperation = 'color'; x.globalAlpha = k; x.fillStyle = c; x.fillRect(0, 0, o.width, o.height); x.globalCompositeOperation = 'destination-in'; x.globalAlpha = 1; x.drawImage(i, 0, 0); return o; }

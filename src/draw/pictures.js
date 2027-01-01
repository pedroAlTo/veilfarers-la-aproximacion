// Where the pictures are. In development they are read from src/art. The finished game brings them in art/*.js,
// because a page opened with a double click cannot read the pixels of a loose picture.
import where from '../art/pieces.json';
import { STRIPS } from '../data/strip-map.js';
import { GULLET } from '../data/gullet-map.js';
import { ZENITH } from '../data/zenith-map.js';
import { GLASS_MAP } from '../data/glass-map.js';
import { brought, free, keep } from './shelf.js';
const loose = globalThis.ART; export const load = async name => { const i = new Image(); i.src = loose ? loose[name] : `/src/art/${name}.webp`; await i.decode(); return i; };
// One that may not be needed: it comes, but it is not opened until it is drawn. There are ninety-two ships.
const closed = name => new Promise((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = fail; i.src = loose ? loose[name] : `/src/art/${name}.webp`; });
export const frame = file => (loose ? 'art/interface/' : '/src/art/interface/') + file;
// The picture of a stage, for the Developer screen (scripts/previews.mjs).
export const preview = kind => (loose ? 'art/previews/' : '/src/art/previews/') + kind + '.webp';
// The painted backdrop of a region, for a screen outside the action.
export const backdrop = n => loose ? loose['backdrops/' + n] : `/src/art/backdrops/${n}.webp`;
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
// The seven pictures of each ship that rolls, from its belly to its back. They are cut when the ship is chosen: there are many.
export const rolls = {};
// Every drawing as three canvases: `a` colour, `n` direction of the surface, `e` glow.
export async function loadPieces() {
  const raw = {}, files = Object.keys(where).filter(f => !f.startsWith('giants/')), sheets = await Promise.all(files.map(f => f.startsWith('wings/') ? closed(f) : load(f)));
  files.forEach((file, i) => { if (file.startsWith('wings/')) rolls[file.slice(6)] = () => Object.values(split(sheets[i], where[file])); else Object.assign(raw, split(sheets[i], where[file])); }); return keep(raw);
}
function split(sheet, list) {
    const raw = {}, H = sheet.height / 3;
    for (const [id, [x, y, w, h]] of Object.entries(list)) {
      const cut = (panel, mask) => { const c = canvas(w, h), k = c.getContext('2d', { willReadFrequently: panel !== 1 }); k.drawImage(sheet, x, y + panel * H, w, h, 0, 0, w, h); if (mask) { k.globalCompositeOperation = 'destination-in'; k.drawImage(sheet, x, y, w, h, 0, 0, w, h); } return c; };
      raw[id] = { a: cut(0), n: cut(1, true), e: solid(cut(2), cut(0)) };
    }
  return raw;
}
// A file that is only read when it is needed: in the finished game, a script that leaves its pictures in ART.
const script = file => new Promise((done, fail) => { const s = document.createElement('script'); s.src = `art/${file}.js`; s.onload = done; s.onerror = fail; document.head.append(s); });
// One of the giants (draw/giants.js).
export const bring = async file => Object.values(await bringAll(file))[0];
// All the pieces of a file, by name (draw/rig-show.js).
// A sheet of only colour, as it is, with where each piece is in it (draw/leviathan-show.js).
export const bringSheet = async file => { if (loose && !loose[file]) await script(file); const i = await load(file); if (loose) delete loose[file]; return { sheet: i, at: where[file] }; };
export const bringAll = async file => { if (loose && !loose[file]) await script(file); const i = await load(file); if (loose) delete loose[file]; return split(i, where[file]); };
// The same, for something that is only in some places: it gives a function that gives its pieces, or null until they are here (shelf.js).
export const lent = (file, cut) => brought(() => bringAll(file), cut);
// The glow picture is opaque where the drawing is solid, so a drawing hides the light behind it.
function solid(e, a) { const k = e.getContext('2d'), d = k.getImageData(0, 0, e.width, e.height), m = a.getContext('2d').getImageData(0, 0, e.width, e.height).data; for (let i = 0; i < m.length; i += 4) d.data[i + 3] = Math.max(m[i + 3], Math.min(255, Math.max(d.data[i], d.data[i + 1], d.data[i + 2]) * 1.4)); k.putImageData(d, 0, 0); return e; }
// The pieces of a side-scrolling stage weigh a lot, so they come when they are needed and only one place stays. Null until they are ready.
const NAMES = [...['top', 'bottom'].flatMap(s => Array.from({ length: 12 }, (_, i) => s + i)), ...Array.from({ length: 7 }, (_, i) => 'prop' + i), 'base', 'barrel', 'core', 'rotor', 'gate', 'tiles'], EYE = ['iris', 'pupil', 'lid'];
// The avenue of the temple (avenue.js): only its colour is used.
const CITY = ['sky', 'inner', 'portal', ...[4, 'torre', 4, 'templo', 3, 'hito', 4, 'ruina', 3, 'distrito'].flatMap((n, i, all) => typeof n === 'number' ? Array.from({ length: n }, (_, k) => all[i + 1] + k) : []), 'transito', 'muro', 'vano', 'inicio', 'fin', 'escalera', 'cornisa', 'base0', 'base2'];
// The stages that are one drawing (strip.js): their floor and their ceiling are not modules. Of the walls and the backdrop only the colour is used. `OWN`: what moves in each one, by the same author; `BARE`: the same, only its colour.
const FEW = ['base', 'barrel', 'core', 'rotor', 'gate'], YARD = ['iman', 'cuchilla', 'bala', 'recurso', 'eslabon', 'rodillo', ...['soporte', 'cabezal', 'izquierda', 'derecha', 'eslabon', 'canto', 'frontal'].map(n => 'gancho-' + n)], OWN = {
  '02': ['boca', 'colmillo-jefe'], '04': ['colmillo-jefe'], // two that are others in new colours (data/strip.js)
  '01': YARD, '05': ['sierra', 'soporte', 'colmillo-jefe'], '06': ['boca', 'colmillo-jefe'], '09': [], '07': ['rotor', 'roseta', 'nudo', 'mandibula', 'zarza0', 'zarza1', 'garfio', 'cepa', 'corte', 'rama0', 'rama1', 'rama2'], '10': ['rotor', 'dedo', 'zocalo', 'vastago', 'emisor', 'prensa', 'cartucho', 'colmillo-jefe'],
  '11': ['rotor', 'sifon', 'morena', 'vertebra', 'bloque', 'espina'], '12': ['rotor', 'soporte', 'vastago', 'piston', 'pinza', 'eslabon', 'emisor', 'bloque', 'mandibula', 'esquirla', 'fragmento'] }, BARE = { '02': ['ciudad', 'aspas', 'plasma0', 'plasma1', 'plasma2', 'plasma3'], '06': ['ciudad', 'aspas', 'plasma0', 'plasma1', 'plasma2', 'plasma3'], '07': ['glicinia', 'hoja', 'arboleda'], '10': ['arca', 'reliquia', 'bateria'], '11': ['algas'] };
// The flesh (gullet-show.js): its pieces, its backdrops, what holds its heart and its eyes, all only in colour; and its cannon, with its own eye.
const FLESH = [...Object.keys(GULLET.pieces), ...GULLET.far, ...new Set(GULLET.arena.links.map(l => l.n)), 'escombros', 'ojo', 'ojo-iris', ...Object.keys(GULLET.skins).map(n => 'parpado-' + n)];
// The sky city (zenith-show.js): its buildings, its towers and what flies between them, only in colour.
const SKY = [...Object.keys(ZENITH.pieces), ...ZENITH.far];
// The crystal desert (glass-show.js): its sand, its crystals, its colossi, its two skies and the pieces of its boss, only in colour.
const SANDS = [...Object.keys(GLASS_MAP.pieces), ...Object.keys(GLASS_MAP.bands), 'mar', 'noche'];
let held = null; export const forget = () => { const was = held; held = null; free(was?.list); }; const PALE = '#c4c2ca';
export function stages(art) {
  if (held?.art === art) return held.list; forget(); if (!art) return null; const now = held = { art, list: null }, names = art === '03' ? [...FEW, ...EYE] : art === '13' || art === '14' ? FEW : STRIPS[art] ? [...new Set([...FEW, ...OWN[art]])] : NAMES, bare = art === '03' ? FLESH : art === '13' ? SKY : art === '14' ? SANDS : art === '08' ? CITY : STRIPS[art] ? ['cielo', ...Object.keys(STRIPS[art].parts), ...BARE[art] || []] : [], path = n => `stages/${art}/${n}`;
  const bring = !loose || loose[path('core')] ? Promise.resolve() : script('stages/' + art);
  bring.then(() => Promise.all([...names, ...bare].map(n => load(path(n))))).then(list => { if (loose) for (const n of [...names, ...bare]) delete loose[path(n)]; if (held !== now) return; now.list = Object.fromEntries(names.map((n, i) => [n, threefold(list[i], art === '08' && /^(top|bottom|prop|tiles)/.test(n), art, !!STRIPS[art] && !OWN[art].includes(n))])); now.list.bare = Object.fromEntries(bare.map((n, i) => [n, list[names.length + i]])); }, () => { if (held === now) held = null; }); return null;
}
// A flat surface, because the drawing already has its light, and the glow of what is brightest in it. Of `pale` marble, only its lamps shine, and it is a little darker, so that it keeps its detail.
// How much what is brightest shines in the stages of strip.js: with more, their amber would turn red.
// What is left there of the old set has the tint of the new pieces (TINT, in scripts/yards.py).
const TINT = { '01': [.94, .92, .9], '09': [.84, 1, 1], '12': [.98, .92, .92] }, calm = art => k => { const d = k.getImageData(0, 0, k.canvas.width, k.canvas.height), q = d.data; for (let n = 0; n < q.length; n += 4) for (let c = 0; c < 3; c++) q[n + c] *= TINT[art][c]; k.putImageData(d, 0, 0); };
export const GLOWS = { '02': '#3a3634', '03': '#3a3434', '04': '#343034', '05': '#303234', '06': '#3a3634', '09': '#363636', '01': '#3c4040', '07': '#363a36', '10': '#363638', '11': '#363a3a', '12': '#3c3a3a', '13': '#3a3c40', '14': '#3c3638' };
function threefold(i, pale, art, old) { const make = paint => { const c = canvas(i.width, i.height), k = c.getContext('2d'); k.drawImage(i, 0, 0); paint?.(k); return c; }; return { a: make(pale ? k => { k.globalCompositeOperation = 'multiply'; k.fillStyle = PALE; k.fillRect(0, 0, i.width, i.height); k.globalCompositeOperation = 'destination-in'; k.drawImage(i, 0, 0); } : TINT[art] && old ? calm(art) : null), n: make(k => { k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, i.width, i.height); }), e: make(pale ? k => { const d = k.getImageData(0, 0, i.width, i.height), q = d.data; for (let n = 0; n < q.length; n += 4) { const u = Math.max(0, (q[n] * .3 + q[n + 1] * .59 + q[n + 2] * .11 - 228) / 27) * .6; q[n] *= u; q[n + 1] *= u; q[n + 2] *= u; } k.putImageData(d, 0, 0); } : k => { k.globalCompositeOperation = 'multiply'; for (let n = 0; n < 3; n++) k.drawImage(i, 0, 0); k.fillStyle = GLOWS[art] || '#a0a0a0'; k.fillRect(0, 0, i.width, i.height); k.globalCompositeOperation = 'destination-in'; k.drawImage(i, 0, 0); }) }; }

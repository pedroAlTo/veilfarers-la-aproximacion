// Where the pictures are. In development they are read from src/art. The finished game brings them in art/*.js,
// because a page opened with a double click cannot read the pixels of a loose picture.
import where from '../art/pieces.json';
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
  files.forEach((file, i) => { if (file.startsWith('wings/')) rolls[file.slice(6)] = () => Object.values(split(sheets[i], where[file])); else Object.assign(raw, split(sheets[i], where[file])); }); return raw;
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
export const bringAll = async file => { if (loose && !loose[file]) await script(file); const i = await load(file); if (loose) delete loose[file]; return split(i, where[file]); };
// The glow picture is opaque where the drawing is solid, so a drawing hides the light behind it.
function solid(e, a) { const k = e.getContext('2d'), d = k.getImageData(0, 0, e.width, e.height), m = a.getContext('2d').getImageData(0, 0, e.width, e.height).data; for (let i = 0; i < m.length; i += 4) d.data[i + 3] = Math.max(m[i + 3], Math.min(255, Math.max(d.data[i], d.data[i + 1], d.data[i + 2]) * 1.4)); k.putImageData(d, 0, 0); return e; }
// The pieces of a side-scrolling stage weigh a lot, so they come when they are needed and only one place stays. Null until they are ready.
const NAMES = [...['top', 'bottom'].flatMap(s => Array.from({ length: 12 }, (_, i) => s + i)), ...Array.from({ length: 7 }, (_, i) => 'prop' + i), 'base', 'barrel', 'core', 'rotor', 'gate', 'tiles'], EYE = ['iris', 'pupil', 'lid'];
let held = null;
export function stages(art) {
  if (held?.art === art) return held.list; const now = held = { art, list: null }, names = art === '03' ? [...NAMES, ...EYE] : NAMES, path = n => `stages/${art}/${n}`;
  const bring = !loose || loose[path('core')] ? Promise.resolve() : script('stages/' + art);
  bring.then(() => Promise.all(names.map(n => load(path(n))))).then(list => { if (loose) for (const n of names) delete loose[path(n)]; now.list = Object.fromEntries(names.map((n, i) => [n, threefold(list[i])])); }, () => { if (held === now) held = null; }); return null;
}
// A flat surface, because the drawing already has its light, and the glow of what is brightest in it.
function threefold(i) { const make = paint => { const c = canvas(i.width, i.height), k = c.getContext('2d'); k.drawImage(i, 0, 0); paint?.(k); return c; }; return { a: make(), n: make(k => { k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, i.width, i.height); }), e: make(k => { k.globalCompositeOperation = 'multiply'; for (let n = 0; n < 3; n++) k.drawImage(i, 0, 0); k.fillStyle = '#a0a0a0'; k.fillRect(0, 0, i.width, i.height); k.globalCompositeOperation = 'destination-in'; k.drawImage(i, 0, 0); }) }; }

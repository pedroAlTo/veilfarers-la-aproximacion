// Where the pictures are. In development they are read from src/art. The finished game brings them in art/*.js,
// because a page opened with a double click cannot read the pixels of a loose picture.
import where from '../art/pieces.json';
const loose = globalThis.ART, load = async name => { const i = new Image(); i.src = loose ? loose[name] : `/src/art/${name}.webp`; await i.decode(); return i; };
export const frame = file => (loose ? 'art/interface/' : '/src/art/interface/') + file;
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
// Every drawing as three canvases: `a` colour, `n` direction of the surface, `e` glow.
export async function loadPieces() {
  const raw = {}, files = Object.keys(where), sheets = await Promise.all(files.map(load));
  files.forEach((file, i) => {
    const sheet = sheets[i], H = sheet.height / 3;
    for (const [id, [x, y, w, h]] of Object.entries(where[file])) {
      const cut = (panel, mask) => { const c = canvas(w, h), k = c.getContext('2d', { willReadFrequently: panel !== 1 }); k.drawImage(sheet, x, y + panel * H, w, h, 0, 0, w, h); if (mask) { k.globalCompositeOperation = 'destination-in'; k.drawImage(sheet, x, y, w, h, 0, 0, w, h); } return c; };
      raw[id] = { a: cut(0), n: cut(1, true), e: solid(cut(2), cut(0)) };
    }
  }); return raw;
}
export const loadDeep = () => Promise.all([0, 2, 3, 1].map(i => load('backdrops/backdrop' + i)));
// The glow picture is opaque where the drawing is solid, so a drawing hides the light behind it.
function solid(e, a) { const k = e.getContext('2d'), d = k.getImageData(0, 0, e.width, e.height), m = a.getContext('2d').getImageData(0, 0, e.width, e.height).data; for (let i = 0; i < m.length; i += 4) d.data[i + 3] = Math.max(m[i + 3], Math.min(255, Math.max(d.data[i], d.data[i + 1], d.data[i + 2]) * 1.4)); k.putImageData(d, 0, 0); return e; }

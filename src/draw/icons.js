// The icons of the equipment, 96 × 96, all in one sheet, ten in a row. scripts/cut.py says which drawing each one has.
import names from '../art/icons.json';
import { canvas } from './pictures.js';
const SIDE = 96, ROW = 10;
export const equipment = sheet => Object.fromEntries(names.map((id, i) => { const c = canvas(SIDE, SIDE); c.getContext('2d').drawImage(sheet, i % ROW * SIDE, Math.floor(i / ROW) * SIDE, SIDE, SIDE, 0, 0, SIDE, SIDE); return [id, c]; }));

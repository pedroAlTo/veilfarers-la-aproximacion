// Every sound of the game, by its name. The ones that may be handed out loose are in art/sonidos. The rest (docs/licencias/sonidos-sueltos.txt) may only travel inside the game:
// their files go in art/sonidos-privados, that git does not keep, and whoever does not have them takes them out of the last game built.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const at = (...p) => resolve(import.meta.dirname, '..', ...p);
export const OPEN = at('art/sonidos'), CLOSED = at('art/sonidos-privados'), BUILT = at('game/art/sounds.js');
export function shelf() {
  const all = new Map(); if (existsSync(BUILT)) for (const [, name, data] of readFileSync(BUILT, 'utf8').matchAll(/^SOUNDS\['([\w-]+)'\] = '([^']+)';$/gm)) all.set(name, Buffer.from(data, 'base64'));
  for (const folder of [CLOSED, OPEN]) if (existsSync(folder)) for (const f of readdirSync(folder)) if (f.endsWith('.ogg')) all.set(f.slice(0, -4), readFileSync(resolve(folder, f))); return all;
}

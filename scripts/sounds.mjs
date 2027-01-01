// Prepares docs/sonidos, the page where the author hears and chooses the sounds: node scripts/sounds.mjs [the list copied from that page]
// The list can also be the config.js that the page saves, with its sounds inside. With a list, it first puts it in the game: src/data/sounds.json for the effects and src/data/music.js for the themes.
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { shelf, OPEN, CLOSED } from './shelf.mjs';
const at = (...p) => resolve(import.meta.dirname, '..', ...p), LIST = at('src/data/sounds.json'), MUSIC = at('src/data/music.js'), list = JSON.parse(readFileSync(LIST, 'utf8')), files = [...shelf().keys()].sort();
const { STAGES, FOES, REGIONS } = await import(at('src/data/index.js')); let M = await import(MUSIC);
if (process.argv[2]) {
  const text = readFileSync(process.argv[2], 'utf8'), q = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)), sonidos = q.list || q.sonidos || {}, musica = q.music || q.musica || {}, used = new Set(Object.values(sonidos).flatMap(l => l.flatMap(t => t[0])));
  // What is brought from outside stays in the folder that git does not keep: its licence is not known here.
  mkdirSync(CLOSED, { recursive: true }); for (const [f, data] of Object.entries(q.files || {})) if (used.has(f) && !files.includes(f)) { if (!/^[\w-]+$/.test(f)) throw new Error('odd name: ' + f); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', '-', '-map', '0:a', '-map_metadata', '-1', '-ac', '1', '-ar', '44100', '-c:a', 'libvorbis', '-q:a', '4', resolve(CLOSED, f + '.ogg')], { input: Buffer.from(data, 'base64') }); files.push(f); } files.sort();
  for (const [k, layers] of Object.entries(sonidos)) { for (const f of layers.flatMap(l => l[0])) if (!files.includes(f)) throw new Error(`${k}: there is no sound ${f}`); list[k] = layers; }
  writeFileSync(LIST, '{\n' + Object.entries(list).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
  let tunes = readFileSync(MUSIC, 'utf8'); const put = (from, to) => { if (!from.test(tunes)) throw new Error('music.js has no ' + from); tunes = tunes.replace(from, to); };
  for (const [k, v] of Object.entries(musica)) { const [g, id] = k.split('/'); if (!id) put(new RegExp(`(\\b${g} = ')[^']+`), `$1${v}`); else put(new RegExp(`(export const ${g.toUpperCase()} = \\{[^}]*?\\b${id}: ')[^']+`), `$1${v}`); }
  writeFileSync(MUSIC, tunes); M = await import(MUSIC + '?new');
}
const { MENU, CREDITS_KAI, CREDITS_JUNO, INTERLUDE, HUNT, CLOCK, PLACES, CURRENTS, DUELS } = M, flat = (g, o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [`${g}/${k}`, v])), stage = Object.fromEntries((STAGES || REGIONS).map(s => [s.id, s.name])), foe = o => Object.fromEntries(Object.keys(o).map(k => [k, FOES[k].name]));
const titles = { main: { MENU: 'Inicio del juego y menús', CREDITS_KAI: 'Créditos finales, con el hermano', CREDITS_JUNO: 'Créditos finales, con la hermana', INTERLUDE: 'Taller, en mitad de una partida', HUNT: 'El Devorador', CLOCK: 'Reloj, antes del Devorador' }, places: Object.fromEntries(Object.keys(PLACES).map(k => [k, stage[k] || k])), currents: foe(CURRENTS), duels: foe(DUELS) };
const all = shelf(), desk = mkdtempSync(join(tmpdir(), 'sounds-')), loose = new Set(readdirSync(OPEN).filter(f => f.endsWith('.ogg')).map(f => f.slice(0, -4)));
const carried = new Set(Object.values(list).flatMap(l => l.flatMap(t => t[0]))), lengths = Object.fromEntries(files.filter(f => loose.has(f) || carried.has(f)).map(f => { const to = join(desk, f + '.ogg'); writeFileSync(to, all.get(f)); return [f, +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', to], { encoding: 'utf8' })]; })); rmSync(desk, { recursive: true });
writeFileSync(at('docs/sonidos/biblioteca.js'), '// Los sonidos que se pueden repartir sueltos; los demás los toma la mesa del propio juego. Lo escribe scripts/sounds.mjs.\nwindow.LIBRARY = {\n' + files.filter(f => loose.has(f)).map(f => `${f}: '${all.get(f).toString('base64')}'`).join(',\n') + '\n};\n');
writeFileSync(at('docs/sonidos/datos.js'), '// Lo que suena hoy en el juego. Lo escribe scripts/sounds.mjs.\nwindow.SONIDOS = ' + JSON.stringify({ list, music: { MENU, CREDITS_KAI, CREDITS_JUNO, INTERLUDE, HUNT, CLOCK, ...flat('places', PLACES), ...flat('currents', CURRENTS), ...flat('duels', DUELS) }, songs: readdirSync(at('src/sound/music')).map(f => f.replace('.mp3', '')).sort(), titles, lengths }) + ';\n');
console.log(`docs/sonidos: ${files.length} sounds (${loose.size} loose), ${Object.keys(list).length} events`);

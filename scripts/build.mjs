// Writes the finished game in game/: a page, and folders for the code, the styles and the art.
// It opens with a double click, without a server. Browsers do not let a page opened that way load modules or read the
// pixels of a loose picture, so the code goes as plain scripts, one for each folder of src, and the drawings travel inside .js files.
import { rollup } from 'rollup';
import { readFile, writeFile, mkdir, rm, readdir, copyFile } from 'node:fs/promises';
import { dirname, relative, resolve, sep } from 'node:path';
import { shelf } from './shelf.mjs';
const ROOT = resolve(import.meta.dirname, '..'), OUT = resolve(ROOT, 'game'), at = (...p) => resolve(ROOT, ...p), put = async (file, text) => { const to = resolve(OUT, file); await mkdir(dirname(to), { recursive: true }); await writeFile(to, text); };
const { version } = JSON.parse(await readFile(at('package.json'), 'utf8')); const sounds = shelf(); await rm(OUT, { recursive: true, force: true }); // some sounds are only in the game of before

// ── Code ──
const json = { name: 'json', transform: (code, id) => id.endsWith('.json') ? { code: id.endsWith('package.json') ? `export const version = ${JSON.stringify(version)};` : `export default ${code};`, map: null } : null };
const home = id => { const p = relative(at('src'), id).split(sep); return id.endsWith('package.json') ? 'screens' : p[0] === 'art' ? 'draw' : p.length > 1 ? p[0] : 'main'; };
const bundle = await rollup({ input: { main: at('src/main.js') }, plugins: [json], onwarn: w => { if (w.code !== 'CIRCULAR_DEPENDENCY' || new Set(w.ids.map(home)).size > 1) throw new Error(w.message); } }); // files of one folder may call each other
const { output } = await bundle.generate({ format: 'amd', manualChunks: id => home(id) === 'main' ? undefined : home(id), entryFileNames: '[name].js', chunkFileNames: '[name].js', generatedCode: 'es2015' });
const order = [], add = c => { for (const d of c.imports) add(output.find(o => o.fileName === d)); if (!order.includes(c)) order.push(c); }; add(output.find(o => o.name === 'intro')); const first = order.length; add(output.find(o => o.isEntry)); // the opening runs before the drawings are read
for (const c of order) await put(`code/${c.fileName}`, c.code);
await put('code/loader.js', `window.ART ??= {}; // the finished game: its files are loose
// Joins the scripts of this folder: each one leaves here what the next ones need.
{ const done = {}; window.define = (needs, make) => { const out = {}, name = document.currentScript.src.split('/').pop().replace(/\\.js.*$/, ''); done[name] = out; make(...needs.map(n => n === 'exports' ? out : done[n.replace('./', '')])); }; }
`);

// ── Styles, with the letters inside ──
const imports = async file => [...(await readFile(at(file), 'utf8')).matchAll(/@import '(.+?)'/g)].map(m => m[1]), sheets = (await imports('src/styles/index.css')).map(f => f.replace('./', ''));
for (const name of sheets) {
  if (name !== 'font.css') { await put('styles/' + name, await readFile(at('src/styles', name), 'utf8')); continue; }
  let css = ''; for (const f of await imports('src/styles/font.css')) { const from = at('node_modules', f), text = await readFile(from, 'utf8'), [, file] = text.match(/url\(\.\/(.+?\.woff2)\)/), weight = text.match(/font-weight: (\d+)/)[1], family = text.match(/font-family: '(.+?)'/)[1], range = (await readFile(resolve(dirname(from), weight + '.css'), 'utf8')).split('@font-face').find(b => b.includes(file))?.match(/unicode-range: (.+?);/)[1]; css += `@font-face{font-family:"${family}";font-weight:${weight};font-display:block;unicode-range:${range};src:url(data:font/woff2;base64,${(await readFile(resolve(dirname(from), 'files', file.split('/').pop()))).toString('base64')}) format("woff2")}\n`; }
  await put('styles/font.css', css);
}

// ── Art ──
const art = []; for (const folder of ['backdrops', 'sheets', 'wings']) for (const f of (await readdir(at('src/art', folder))).sort()) { const name = `${folder}/${f.replace('.webp', '')}`; art.push(`art/${name}.js`); await put(`art/${name}.js`, `(window.ART ??= {})['${name}'] = 'data:image/webp;base64,${(await readFile(at('src/art', folder, f))).toString('base64')}';\n`); }
for (const n of ['icons', 'badges']) { art.push(`art/${n}.js`); await put(`art/${n}.js`, `(window.ART ??= {}).${n} = 'data:image/webp;base64,${(await readFile(at(`src/art/${n}.webp`))).toString('base64')}';\n`); }
// The final bosses: a file for each one, that the game asks for on the way.
for (const f of await readdir(at('src/art/giants'))) { const name = 'giants/' + f.replace('.webp', ''); await put(`art/${name}.js`, `(window.ART ??= {})['${name}'] = 'data:image/webp;base64,${(await readFile(at('src/art/giants', f))).toString('base64')}';\n`); }
// The sections of the side-scrolling stages: one file for each place, that the game asks for when it goes there.
for (const n of await readdir(at('src/art/stages'))) { let text = 'window.ART ??= {};\n'; for (const f of (await readdir(at('src/art/stages', n))).sort()) text += `ART['stages/${n}/${f.replace('.webp', '')}'] = 'data:image/webp;base64,${(await readFile(at('src/art/stages', n, f))).toString('base64')}';\n`; await put(`art/stages/${n}.js`, text); }
await mkdir(resolve(OUT, 'art/interface'), { recursive: true }); for (const f of await readdir(at('src/art/interface'))) await copyFile(at('src/art/interface', f), resolve(OUT, 'art/interface', f));
await mkdir(resolve(OUT, 'art/previews'), { recursive: true }); for (const f of await readdir(at('src/art/previews'))) await copyFile(at('src/art/previews', f), resolve(OUT, 'art/previews', f)); // of the Developer screen
await mkdir(resolve(OUT, 'art/comms'), { recursive: true }); for (const f of await readdir(at('src/art/comms'))) await copyFile(at('src/art/comms', f), resolve(OUT, 'art/comms', f)); // the portraits of the story, asked for when somebody is about to speak

// ── Sound: the effects inside a script, as the drawings; the music as loose files, which a page opened with a double click can play ──
{ let text = 'window.SOUNDS = {};\n'; const list = JSON.parse(await readFile(at('src/data/sounds.json'), 'utf8')); for (const f of [...new Set(Object.values(list).flatMap(l => l.flatMap(q => q[0])))].sort()) { if (!sounds.has(f)) throw new Error(`There is no sound ${f}: bring back game/art/sounds.js with git`); text += `SOUNDS['${f}'] = '${sounds.get(f).toString('base64')}';\n`; } await put('art/sounds.js', text); art.push('art/sounds.js'); }
await mkdir(resolve(OUT, 'music'), { recursive: true }); for (const f of await readdir(at('src/sound/music'))) await copyFile(at('src/sound/music', f), resolve(OUT, 'music', f));

// ── The page of the sounds, and what the author has chosen in it. It goes away once the sounds are decided: these lines, the folder and `MY_SOUNDS` in src/sound ──
await mkdir(resolve(OUT, 'sonidos'), { recursive: true }); for (const f of await readdir(at('docs/sonidos'))) if (f !== 'config.js') await copyFile(at('docs/sonidos', f), resolve(OUT, 'sonidos', f));

// ── Page ──
const swap = (text, from, to) => { if (!text.includes(from)) throw new Error('index.html has no ' + from); return text.replace(from, () => to); }, script = f => `<script defer src="${f}"></script>`;
let page = await readFile(at('index.html'), 'utf8'); page = swap(page, '<link rel="stylesheet" href="/src/styles/index.css">\n', ''); page = swap(page, '</head>', sheets.map(f => `<link rel="stylesheet" href="styles/${f}">`).join('\n') + '\n</head>'); page = swap(page, '/src/art/interface/logo.png', 'art/interface/logo.png'); const scripts = order.map(c => `code/${c.fileName}`);
page = swap(page, '<script type="module" src="/src/main.js"></script>', ['sonidos/config.js', 'code/loader.js', ...scripts.slice(0, first), ...art, ...scripts.slice(first)].map(script).join('\n')); await put('index.html', page);
await put('README.txt', `VeilFarers: The Approach. Version ${version}

To play, open index.html with Chrome, Edge or Firefox. No internet or installation needed.
If you got it in a zip, extract the whole folder first: it does not work from inside the zip.

index.html   the page
code/        rules, data, drawing, screens, story, gamepad and sound
styles/      colors, sizes and font
art/         ships, enemies, scenery, backdrops and interface, and the effects
music/       the themes
sonidos/     the page to change the sounds: open index.html there and save; the game reads config.js
`);
let total = 0; for (const f of await readdir(OUT, { recursive: true, withFileTypes: true })) if (f.isFile()) total += (await readFile(resolve(f.parentPath, f.name))).length;
console.log(`game/ ${version}: ${order.map(c => c.fileName).join(', ')}; ${sheets.length} styles, ${art.length} pieces of art, ${(total / 1e6).toFixed(1)} MB`);

// The game as a program for Windows, in dist/. First `npm run build`. The first time it downloads Electron (about 160 MB).
// `node scripts/windows.mjs linux` makes the same for Linux, to test it.
import { packager } from '@electron/packager';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
const ROOT = resolve(import.meta.dirname, '..'), at = (...p) => join(ROOT, ...p), platform = process.argv[2] || 'win32', name = 'Veilfarers Survivors', ELECTRON = '45.8.2';
const { version } = JSON.parse(await readFile(at('package.json'), 'utf8')), from = await mkdtemp(join(tmpdir(), 'veilfarers-'));
await cp(at('game'), join(from, 'game'), { recursive: true }); for (const f of ['main.cjs', 'icon.png']) await cp(at('desktop', f), join(from, f));
await writeFile(join(from, 'package.json'), JSON.stringify({ name: 'veilfarers-survivors', productName: name, version, main: 'main.cjs' })); await mkdir(at('dist'), { recursive: true });
const [out] = await packager({ dir: from, out: at('dist'), name, platform, arch: 'x64', electronVersion: ELECTRON, electronZipDir: process.env.ELECTRON_ZIPS, overwrite: true, prune: false, asar: false, icon: at('desktop/icon.ico'), appVersion: version, appCopyright: 'VeilFarers', win32metadata: { CompanyName: 'VeilFarers', FileDescription: name, ProductName: name } });
for (const f of await readdir(join(out, 'locales'))) if (!/^(en-US|es)\.pak$/.test(f)) await rm(join(out, 'locales', f)); // its own menus, which are never seen
await cp(at('desktop/LEEME.txt'), join(out, 'LEEME.txt')); await rm(from, { recursive: true, force: true }); console.log(out);

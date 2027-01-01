"""Brings the author's package for the stage of the crystal desert, «Mar de Vidrio» (place 14), already extracted. Nothing is painted here: the pictures are only copied, and its three ships put together in one sheet.
Writes the pictures in src/art/stages/14, the sheet src/art/sheets/glass.webp with its place in src/art/pieces.json, and src/data/glass-map.js: the stretches as the author left them, the outline of the sand, and the edges of each crystal and of the shell of the boss.
python3 -I scripts/vidrio.py <folder of the package>"""
import base64, json, shutil, sys
from pathlib import Path
import numpy as np
from PIL import Image
sys.path.insert(0, str(Path(__file__).resolve().parent))
import cut
ROOT = Path(__file__).resolve().parent.parent; BOX = Path(sys.argv[1]) / 'kit'; ART = ROOT / 'src/art/stages/14'; D = json.loads((BOX / 'fase.json').read_text(encoding='utf-8')); P = D['pieces']; ART.mkdir(parents=True, exist_ok=True)
SKIES, STANDS, MIRRORS = ('mar', 'noche'), ('soberana', 'mano', 'orante', 'caido', 'velo', 'yelmo', 'obeliscos', 'arboles', 'arco', 'agujas'), ('ambar', 'corona', 'rubi', 'ascua', 'jade', 'bisel')
BANDS, BOSS, SHIPS = ('suelo', 'cresta', 'orilla'), ('coraza', 'frente', 'puerta', 'vivo'), {'avispa': 200, 'lanza': 250, 'custodio': 290} # of its ships, how wide their picture is left: what the finest screen asks for
num = lambda v: float(f'{v:.5g}') if v % 1 else int(v); js = lambda v: json.dumps(v, ensure_ascii=False, separators=(',', ':'))
for n in SKIES + STANDS + MIRRORS + BANDS + BOSS: assert P[n]['file'].endswith('.webp'); shutil.copyfile(BOX / 'arte' / f'{n}.webp', ART / f'{n}.webp')
for n in ('base', 'barrel', 'core', 'rotor', 'gate'): shutil.copyfile(ROOT / f'src/art/stages/08/{n}.webp', ART / f'{n}.webp') # its cannons, lent by the way of the eclipse: the package brings none
def ship(n, wide):
    im = Image.open(BOX / 'arte' / f'{n}.webp').convert('RGBA'); im = im.crop(im.getchannel('A').point(lambda v: 255 * (v > 8)).getbbox()); a = np.asarray(im.convert('RGBa').resize((wide, round(im.height * wide / im.width)), Image.LANCZOS).convert('RGBA'), 'float32').copy(); c, al = a[..., :3], a[..., 3:] / 255; lum = (c @ np.array([.3, .59, .11], 'float32'))[..., None] / 255; vivid = (c.max(2) - c.min(2))[..., None] / 255; red = np.clip((c[..., :1] - np.maximum(c[..., 1:2], c[..., 2:3]) * 1.5) / 90, 0, 1); hot = np.clip((lum - .5) / .4, 0, 1) * np.clip((vivid - .25) / .3, 0, 1) * .6 + red * .8
    return np.dstack([a, c * (.05 + .8 * np.clip(hot, 0, 1)) * al]).astype('float32')
art = {f'foe_glass-{n}': ship(n, w) for n, w in SHIPS.items()}; where = json.load(open(ROOT / 'src/art/pieces.json')); where['sheets/glass'] = cut.pack('sheets/glass', list(art), art); json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
W, H = D['width'], D['height']; assert len(D['ground']) * D['pitch'] == W and max(H - v for v in D['ground']) < 256
ground = base64.b64encode(bytes(H - int(round(v)) for v in D['ground'])).decode(); edge = lambda n: [[int(round(v)) for v in q] for q in P[n]['poly']]
stand = lambda o: {'n': o['asset'], 'x': num(o['x']), 'h': num(o['h']), 'base': num(o['base'])}
lines = ["// The stage of the crystal desert as its author left it (scripts/vidrio.py): do not edit. In the pixels of his viewer, 1920 × 960 for each stretch.",
  "//   `pieces`: size of each picture. `edges`: the outline of each crystal and of the shell of the boss, in the pixels of its own picture. `ground`: how high the sand is, every 4 pixels, and it begins again with each stretch.",
  "//   `sections`: `far` and `middle`, what stands behind (`x`, its middle; `h`, its height; `base`, where its foot is), and `mirrors` (`x`, its left side). `bands`: the strips of the sand, and at what height each one goes.",
  "export const GLASS_MAP = {", "  pieces: {"] + [f"    {n}: {js({'w': P[n]['w'], 'h': P[n]['h']})}," for n in STANDS + MIRRORS + BOSS] + ["  },", "  edges: {"] + [f"    {n}: {js(edge(n))}," for n in MIRRORS + ('coraza',)] + ["  },",
  f"  bands: {js({n: {'w': P[n]['w'], 'h': P[n]['h'], 'y': P[n]['y']} for n in BANDS})},", f"  ground: '{ground}',", f"  route: {js([k[:2] for k in D['route']])},", "  sections: {"]
for k in D['route']: s = D['sections'][k]; lines += [f"    '{k[:2]}': {{ far: {js([stand(o) for o in s['far']])}, middle: {js([stand(o) for o in s['middle']])},", f"      mirrors: {js([stand(o) for o in s['mirrors']])} }},"]
lines += ["  },", "};", ""]; (ROOT / 'src/data/glass-map.js').write_text('\n'.join(lines), encoding='utf-8'); print(where['sheets/glass'], sum(f.stat().st_size for f in ART.iterdir()) // 1024, 'KB')

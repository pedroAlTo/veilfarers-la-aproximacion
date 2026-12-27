"""Brings the author's two packages for the side-scrolling stage of the temple: «La vía del eclipse» (VeilFarers-Avenida-Vuelo) and
«Templo del Eclipse» (VeilFarers-Templo-Modular), both already extracted. Nothing is painted here: pictures are only cut and reduced.
Writes src/art/stages/08, the districts of the avenue in src/data/avenue-map.js and, in src/data, what is solid at place 08.
python3 -I scripts/avenue.py <folder of the avenue> <folder of the temple>"""
import base64, json, re, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent; way, temple = Path(sys.argv[1]), Path(sys.argv[2]); OUT = ROOT / 'src/art/stages/08'; N = 48
bits = lambda m: base64.b64encode(np.packbits(m)).decode()
def save(im, name, q=88): im.save(OUT / f'{name}.webp', quality=q, alpha_quality=92, method=6)
read = lambda f: Image.open(f).convert('RGBA')
# The loose pieces of the temple that stand on the avenue as monuments; the fourth is the one that comes out of the ground.
PROPS = [0, 1, 5, 11, 6, 10, 4]
jobs = [(f'{s}{i}', lambda s=s, i=i: save(read(temple / f'modulos/{s}{i}.png'), f'{s}{i}')) for s in ('top', 'bottom') for i in range(12)]
jobs += [(f'prop{k}', lambda k=k, i=i: save(read(temple / f'piezas/bottom{i}.png'), f'prop{k}')) for k, i in enumerate(PROPS)]
jobs += [('inner', lambda: save(Image.open(temple / 'fondo/eclipse.png').convert('RGB'), 'inner', 84))]
# The viewer of the author shows 1363 × 724 pixels of the sky in 2048 × 1088, and it goes by at 3 %: only what is ever seen of it, once enlarged with care.
def sky(): im = Image.open(way / 'png/cielo.png').convert('RGB'); k = 2048 / 1363; save(im.resize((round(im.width * k), 1088), Image.LANCZOS), 'sky', 80)
jobs += [('sky', sky)]
# Whatever is always drawn much smaller is kept at the size it needs on a screen of twice the detail.
SIZE = {'distrito0': (1680, 724), 'distrito1': (1680, 724), 'distrito2': (1680, 724), 'transito': (2172, 603), 'muro': (1398, 684), 'vano': (339, 396), 'inicio': (33, 396), 'fin': (33, 396), 'escalera': (1000, 416), 'base0': (1360, 260), 'base2': (1360, 260), 'ruina0': (300, 144), 'ruina1': (300, 144)}
CITY = [*(f'torre{i}' for i in range(4)), *(f'templo{i}' for i in range(4)), *(f'hito{i}' for i in range(3)), *(f'ruina{i}' for i in range(4)), *(f'distrito{i}' for i in range(3)), 'transito', 'muro', 'vano', 'inicio', 'fin', 'escalera', 'base0', 'base2']
def city(n):
    im = read(way / f'png/{n}.png')
    if n in SIZE: im = im.resize(SIZE[n], Image.LANCZOS)
    save(im, n, 86)
jobs += [(n, lambda n=n: city(n)) for n in CITY]
def rest(): v = read(way / 'png/vano.png'); save(v.crop((0, 3, 1088, 75)).resize((843, 54), Image.LANCZOS), 'cornisa'); save(v, 'portal')
jobs += [('portal', rest)]
with ThreadPoolExecutor(4) as pool: list(pool.map(lambda j: j[1](), jobs))
# What is solid: the masks of the author for the modules, and the shape of each loose piece.
DATA = ROOT / 'src/data'; m = json.loads((temple / 'mascaras.json').read_text()); f = DATA / 'lane-masks.js'; text = f.read_text(encoding='utf-8')
for s in ('top', 'bottom'): assert len(m[s]) == 12 and all(re.fullmatch(r'[A-Za-z0-9+/=]+', b) and len(base64.b64decode(b)) == 210 for b in m[s])
mine = "  '08': {\n" + ''.join(f"    {s}: [\n" + ''.join(f"      '{b}',\n" for b in m[s]) + '    ],\n' for s in ('top', 'bottom')) + '  },\n'
text, n = re.subn(r"  '08': \{\n.*?\n  \},\n", lambda _: mine, text, flags=re.S); assert n == 1; f.write_text(text, encoding='utf-8')
f = DATA / 'lane-solid.js'; text = f.read_text(encoding='utf-8')
for k, i in enumerate(PROPS):
    a = read(temple / f'piezas/bottom{i}.png').getchannel('A'); line = f"  '08/prop{k}': {{ w: {a.width}, h: {a.height}, bits: '{bits(np.asarray(a.resize((N, N), Image.BOX)) > 120)}' }},\n"
    text, n = re.subn(rf"  '08/prop{k}': .*\n", lambda _: line, text); assert n == 1
f.write_text(text, encoding='utf-8')
zones = json.loads((way / 'Avenida.json').read_text())['zones']; assert all(isinstance(z['n'], int) and z['level'] in (0, 1, 2) and len(z['parts']) == 4 for z in zones)
row = lambda z: f"  {{ n: {z['n']}, level: {z['level']}, parts: {json.dumps([int(p) for p in z['parts']])}, sizes: {json.dumps([float(s) if s % 1 else int(s) for s in z['sizes']])} }},\n"
(DATA / 'avenue-map.js').write_text("// The districts of «La vía del eclipse», as the author left them in Avenida.json. Written by scripts/avenue.py.\nexport const DISTRICTS = [\n" + ''.join(map(row, zones)) + '];\n', encoding='utf-8')

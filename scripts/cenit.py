"""Brings the author's package for the stage of the sky city, «Cénit» (place 13), already extracted. Nothing is painted here: the pictures are only copied.
Writes the pictures in src/art/stages/13 and src/data/zenith-map.js: the twelve stretches as the author left them, the size of each piece and how far the floor and the ceiling come out.
python3 -I scripts/cenit.py <folder of the package>"""
import base64, json, shutil, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent; BOX = Path(sys.argv[1]) / 'kit'; ART = ROOT / 'src/art/stages/13'; D = json.loads((BOX / 'fase.json').read_text(encoding='utf-8')); P = D['pieces']; ART.mkdir(parents=True, exist_ok=True)
BUILT = ('terminal', 'turbina', 'gemelas', 'hangar', 'hexagono', 'terrazas', 'fusion', 'escalinata', 'bobina', 'mirador', 'estacion', 'pasarela', 'rampa', 'voladizo', 'paseo')
FAR, TOWERS, LINKS, CARS = ('bahia', 'transbordo', 'centro'), ('vector', 'jardines', 'plasma', 'faro'), ('nervio', 'autovia', 'calzada', 'pilon'), ('tren', 'taxi', 'coche', 'carga', 'bus')
WALLS = ('anden', 'esclusa', 'torreon', 'ascensor'); SIDE = {'techo': 0, 'suelo': 1, 'isla': 2}; W, H, COLS = D['width'], D['height'], D['width'] // D['pitch']
code = lambda a: base64.b64encode(bytes(bytearray(int(v) for v in a))).decode(); num = lambda v: float(f'{v:.5g}') if v % 1 else int(v); js = lambda v: json.dumps(v, ensure_ascii=False, separators=(',', ':'))
for n in BUILT + FAR + TOWERS + LINKS + CARS + WALLS: assert P[n]['file'].endswith('.webp'); shutil.copyfile(BOX / 'arte' / f'{n}.webp', ART / f'{n}.webp')
for n in ('base', 'barrel', 'core', 'rotor', 'gate'): shutil.copyfile(ROOT / f'src/art/stages/01/{n}.webp', ART / f'{n}.webp') # its cannons, lent by the docks: the package brings none
# The landings with more windows, as he left them; at half the size of his viewer two thirds of their pixels are more than enough.
lands = sorted({(o['landing']['wide'], o['landing']['slim']) for s in D['sections'].values() for o in s['items'] if 'landing' in o}); size = {}
def land(v):
    im = Image.open(BOX / 'rellanos' / 'escalinata-{}-{}.png'.format(*v)).convert('RGBA'); assert im.size == (P['escalinata']['w'] + v[0] * 320 + v[1] * 194, P['escalinata']['h']); small = im.convert('RGBa').resize((round(im.width * .7), round(im.height * .7)), Image.LANCZOS).convert('RGBA'); small.save(ART / 'escalinata-{}-{}.webp'.format(*v), quality=90, method=6); return im.size
with ThreadPoolExecutor(4) as pool: size = dict(zip(lands, pool.map(land, lands)))
def bits(n): a = np.asarray(Image.open(BOX / 'arte' / f'{n}.webp').convert('RGBA').getchannel('A').resize((48, 48), Image.BOX)) > 107; return code(np.packbits(a))
pieces = {n: {'w': P[n]['w'], 'h': P[n]['h']} for n in BUILT + TOWERS + LINKS + CARS + WALLS} | {'escalinata-{}-{}'.format(*v): {'w': w, 'h': h} for v, (w, h) in size.items()}; pieces['estacion']['bits'] = bits('estacion')
# The outline of the floor and of the ceiling, by the author; and how far down from that edge there is something drawn, without a hole: with less, nothing can stand there.
def profile(key, s):
    cut = np.asarray(Image.open(BOX / 'capas' / f'{key}.webp').convert('RGBA').getchannel('A')) > 150; res = []
    for side, name in ((0, 'techo'), (1, 'suelo')):
        p = s['profile'][name]; assert len(p) == COLS; out = [v if side == 0 else H - v for v in p]; whole = []
        for c, v in enumerate(p):
            col = cut[:, min(W - 1, round((c + .5) * W / COLS))]; run = 0; y = round(v) + (4 if side else -5)
            while 0 <= y < H and col[y] and run < 80: run += 1; y += 1 if side else -1
            whole.append(run if 0 <= y < H else 80)
        res.append((code([min(255, round(v / 4)) for v in out]), code(whole)))
    return res
def item(o):
    n = 'escalinata-{wide}-{slim}'.format(**o['landing']) if 'landing' in o else o['asset']; assert n in pieces and o['side'] in SIDE; return {'n': n, 's': SIDE[o['side']], 'x': num(o['x']), 'y': num(o['y']), 'w': num(o['width']), 'layer': o['layer']}
lines = ["// The stage of the sky city as its author left it (scripts/cenit.py): do not edit. In the pixels of his viewer, 1920 × 960 for each stretch.",
  "//   `pieces`: size; `bits`, 48 × 48, of what floats. `sections`: `n` piece, `s` 0 ceiling, 1 floor, 2 in the middle, `x`, `y`, `w`, `layer`. `out`: how far the ceiling and the floor come out at each of 480 columns, in fours of a pixel; `whole`: pixels from there on without a hole, up to 80.",
  "//   `skyline`: the towers behind, name, middle and height, that begin again every `every` pixels. `deck`: the walkway in front of all.",
  "export const ZENITH = {", f"  far: {js(FAR)}, order: {js([k[:2] for k in D['sequence']])}, deck: {js({'n': D['foreground']['asset'], 'y': D['foreground']['y'], 'w': D['foreground']['width'], 'pace': D['foreground']['parallax']})},",
  f"  skyline: {js({'every': 11080, 'towers': D['skyline']})},", "  pieces: {"] + [f"    '{n}': {js(q)}," for n, q in pieces.items()] + ["  },", "  sections: {"]
for k, s in D['sections'].items(): pr = profile(k, s); lines += [f"    '{k[:2]}': {{ mood: '{s['mood']}', out: ['{pr[0][0]}', '{pr[1][0]}'],", f"      whole: ['{pr[0][1]}', '{pr[1][1]}'], items: ["] + [f"      {js(item(o))}," for o in s['items']] + ["    ] },"]
lines += ["  },", "};", ""]; (ROOT / 'src/data/zenith-map.js').write_text('\n'.join(lines), encoding='utf-8'); print(len(pieces), 'pieces,', len(D['sections']), 'stretches,', sum(f.stat().st_size for f in ART.iterdir()) // 1024, 'KB')

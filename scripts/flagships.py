"""The ships that were bosses: python3 scripts/flagships.py <shapes.json>  [only these ships]
Each one is the boss itself, whole and at rest, made smaller: nothing is drawn here. The bosses in pieces are put together as the game places them;
`shapes.json` comes from `node scripts/shapes.mjs <file>`. Writes src/art/ships, the portraits of the hangar and src/art/pieces.json.
Bosses that look like a ship that already existed have no picture of their own: that ship is their prize."""
import importlib.util, json, sys
from pathlib import Path
import numpy as np
from PIL import Image
ROOT = Path(__file__).parent.parent; spec = importlib.util.spec_from_file_location('cut', ROOT / 'scripts/cut.py'); C = importlib.util.module_from_spec(spec); spec.loader.exec_module(C)
WHERE, RIGS = json.load(open(ROOT / 'src/art/pieces.json')), json.load(open(sys.argv[1])); Z = 2 # pixels for each unit while it is put together
# Width in units of each ship, and the pieces that are left out: arms that need the whole screen, and what is loose.
WIDE = {'ninth': 64, 'breaker': 62, 'systole': 74, 'vespera': 34, 'boreal': 96, 'caldera': 72, 'dionaea': 72, 'meridian': 70, 'wasp': 82, 'trench': 84, 'admiral': 104, 'goliath': 104, 'titan': 100, 'sentinel': 98, 'heart': 86}
RIG = {'ninth': 'bastion', 'breaker': 'quebranta', 'systole': 'sistole', 'vespera': 'vespera', 'boreal': 'boreal', 'caldera': 'caldera', 'dionaea': 'dionea', 'meridian': 'meridiano', 'wasp': 'vespa', 'trench': 'fosa', 'admiral': 'almirante'}
def panels(file, name):
    im = Image.open(ROOT / f'src/art/{file}.webp').convert('RGBA'); x, y, w, h = WHERE[file][name]; H = im.height // 3; a, e = (np.asarray(im.crop((x, y + p * H, x + w, y + p * H + h)), 'float32') for p in (0, 2)); return np.dstack([a, e[..., :3] * e[..., 3:] / 255])
def join(list_):
    """[picture, middle, size, turn, brightness] one over another. Colours are multiplied by their alpha on the way."""
    R = 1500; big = np.zeros((R, R, 7), 'float32')
    for p, (ax, ay), (w, h), (x, y), turn, dim in list_:
        q = p.copy(); q[..., :3] *= q[..., 3:4] / 255; W, H = max(1, round(w * Z)), max(1, round(h * Z)); D = int(np.hypot(max(ax, w - ax), max(ay, h - ay)) * Z) + 3; layers = []
        for c in range(7):
            im = Image.fromarray(q[..., c]).resize((W, H), Image.LANCZOS); full = Image.new('F', (D * 2, D * 2)); full.paste(im, (round(D - ax * Z), round(D - ay * Z))); layers.append(np.asarray(full.rotate(-np.degrees(turn), Image.BICUBIC) if turn else full))
        X, Y = round(R / 2 + x * Z) - D, round(R / 2 + y * Z) - D; x0, y0, x1, y1 = max(0, X), max(0, Y), min(R, X + D * 2), min(R, Y + D * 2); q = np.dstack(layers).clip(0, 255)[y0 - Y:max(y0, y1) - Y, x0 - X:max(x0, x1) - X]; at = big[y0:y1, x0:x1]
        if x1 <= x0 or y1 <= y0: continue # out of the picture
        k = 1 - q[..., 3:4] / 255; at[..., :4] = q[..., :4] * ([dim] * 3 + [1]) + at[..., :4] * k; at[..., 4:] = q[..., 4:] * dim + at[..., 4:] * k
    al = big[..., 3:4]; big[..., :3] = np.where(al > 0, big[..., :3] * 255 / np.maximum(al, 1), 0); m = np.maximum(al[..., 0], big[..., 4:].max(2)) > 12; ys, xs = np.where(m); return big[ys.min():ys.max() + 1, xs.min():xs.max() + 1].clip(0, 255)
def rig(ship):
    kind = RIG[ship]; q = RIGS[kind]; shapes = q['shapes']
    if kind == 'sistole': shapes = [s for s in shapes if s['key'] == 'upper' and not s.get('dim')][-9:] + shapes[-2:]
    if kind == 'vespera': shapes = [{**s, 'alpha': 1} for s in shapes[-4:]]
    out = []
    for s in shapes:
        P = q['pieces'][s['key']]; k = s['k']; x, y = (s['x'] - q['x'], s['y'] - q['y']) if s.get('free') else (s['x'], s['y'])
        if s.get('alpha', 1) > .3: out.append((panels('giants/rig-' + kind, s['key']), (P['at'][0] * k, P['at'][1] * k), (P['w'] * k, P['h'] * k), (x, y), s['a'], .55 if s.get('dim') else 1))
    return np.rot90(join(out), -1) if kind == 'vespera' else join(out)[:, ::-1] # the moth is seen from above
def whole(ship):
    if ship == 'goliath': return panels('sheets/bosses', 'goliath')[:, ::-1]
    if ship == 'heart':
        at = lambda n, x, y, dim=1, flip=False: (panels('sheets/places', n)[:, ::-1] if flip else panels('sheets/places', n), (WHERE['sheets/places'][n][2] / 2, WHERE['sheets/places'][n][3] / 2), WHERE['sheets/places'][n][2:], (x, y), 0, dim)
        return join([at('vessel', -205, 10, .8), at('vessel', 205, 10, .8, True), at('clutch', 0, 105, .8), at('ribheart', 0, 0)])
    return panels('giants/' + ship, 'big_' + ship)[:, ::-1]
def portrait(ship, p):
    k = min(1, 480 / p.shape[1]); p = C.resize(p, k) if k < 1 else p; al = np.maximum(p[..., 3:4] / 255, p[..., 4:].max(2, keepdims=True) / 255 * .7).clip(0, 1); c = (p[..., :3] * p[..., 3:4] / 255 + p[..., 4:] * .7) / np.maximum(al, .01)
    im = Image.fromarray(np.dstack([c, al * 255]).clip(0, 255).astype('uint8')); im.crop(im.getchannel('A').point(lambda v: 255 * (v > 20)).getbbox()).save(ROOT / f'src/art/interface/ship-flag_{ship}.webp', quality=90, alpha_quality=100, method=6)
for ship, wide in WIDE.items():
    if sys.argv[2:] and ship not in sys.argv[2:]: continue
    p = (rig if ship in RIG else whole)(ship); portrait(ship, p); small = C.resize(p, wide * 2.5 / p.shape[1]); WHERE['ships/' + ship] = C.pack('ships/' + ship, ['flag_' + ship], {'flag_' + ship: small}); print(ship, p.shape[:2], small.shape[:2])
json.dump(WHERE, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))

"""The ships that roll, from the author's package (VeilFarers-Flota-Alabeo): python3 -I scripts/wings.py <folder of the package>  [only these ids of the package]
Each ship brings seven pictures, from -90 to +90 degrees, all with the same pivot, and one illustration. Nothing is drawn here: they are made smaller.
Writes src/art/wings/<id>.webp (pieces r0 to r6), the illustration of the hangar, its small copy, and src/art/pieces.json.
To replace an old ship: add it to IDS with the id that it has in the game, run this, and give its line in src/draw/ships.js `roll: true`."""
import importlib.util, json, sys
from pathlib import Path
import numpy as np
from PIL import Image
ROOT, SRC = Path(__file__).resolve().parent.parent, Path(sys.argv[1]); spec = importlib.util.spec_from_file_location('cut', ROOT / 'scripts/cut.py'); C = importlib.util.module_from_spec(spec); spec.loader.exec_module(C)
# The package, the game. `WIDE`: units that the whole picture takes, the same for all, so each one keeps its size next to the others.
IDS = {'rift-spinner': 'riftspinner', 'free-fleet': 'freefleet', 'explorers-guild': 'explorers', 'solara-compact': 'solara', 'stellar-commerce-guild': 'commerce'}; WIDE = 78
# What gives light in each one: hues in degrees, from and to.
LIGHT = {'cyan': (165, 222), 'red': (348, 372), 'green': (85, 145), 'violet': (255, 300), 'orange': (12, 42)}
LAMP = {'kurogane': 'red', 'volkov': 'red', 'ailuran': 'green', 'bloomstrider': 'green', 'ethereal': 'violet', 'rift-spinner': 'violet', 'kryllian': 'orange', 'kryx': 'orange', 'solara-compact': 'orange'}
def lights(rgb, al, lamp):
    v = rgb.max(2); s = (v - rgb.min(2)) / np.maximum(v, 1); hsv = np.asarray(Image.fromarray(rgb.clip(0, 255).astype('uint8')).convert('HSV'), 'float32')[..., 0] * 360 / 255; a, b = LIGHT[lamp]
    on = ((hsv >= a) & (hsv <= b)) | (hsv + 360 <= b); return (rgb * (on * ((s - .5) / .25).clip(0, 1) * ((v - 135) / 80).clip(0, 1) * (al > 200))[..., None])
where = json.load(open(ROOT / 'src/art/pieces.json')); fleet = json.load(open(SRC / 'flota.json'))
for ship in fleet['ships']:
    name = ship['id']
    if sys.argv[2:] and name not in sys.argv[2:]: continue
    if not name.replace('-', '').isalnum(): raise SystemExit('odd name: ' + name)
    id_, art = IDS.get(name, name), {}
    for i, turn in enumerate(['baja-90', 'baja-60', 'baja-30', 'lateral', 'sube-30', 'sube-60', 'sube-90']):
        im = np.asarray(Image.open(SRC / 'vuelo' / name / f'{turn}.png').convert('RGBA'), 'float32'); art[f'r{i}'] = C.resize(np.dstack([im, *[C.blur(g, .7) for g in lights(im[..., :3], im[..., 3], LAMP.get(name, 'cyan')).transpose(2, 0, 1)]]), WIDE * 2.5 / im.shape[1])
    where['wings/' + id_] = C.pack('wings/' + id_, list(art), art)
    big = Image.open(SRC / 'menu' / f'{name}.png').convert('RGBA'); big = big.crop(big.getbbox()); big.thumbnail((900, 900), Image.LANCZOS); big.save(ROOT / f'src/art/interface/ship-{id_}.webp', quality=90, alpha_quality=100, method=6)
    big.thumbnail((260, 200), Image.LANCZOS); big.save(ROOT / f'src/art/interface/small-{id_}.webp', quality=88, alpha_quality=100, method=6); print(id_, art['r3'].shape)
json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))

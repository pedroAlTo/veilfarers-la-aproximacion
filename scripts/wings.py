"""The ships that roll, from the author's packages (VeilFarers-Flota-Alabeo, VeilFarers-Flota-72 with the ones that were remade, VeilFarers-Historia with those of the three endings, and VeilFarers-VF76-Umbra): python3 -I scripts/wings.py <folder of the package>  [only these ids of the package]
Each ship brings seven pictures, from -90 to +90 degrees, all with the same pivot, and one illustration. Nothing is drawn here: they are made smaller.
One that lights up brings its lights apart, in the same seven poses (fx/espinas.png): they go to src/art/giants/<id>-glow.webp.
Writes src/art/wings/<id>.webp (pieces r0 to r6), the illustration of the hangar, its small copy, and src/art/pieces.json.
To change the drawings of some ships: run this with the new package and their ids. If a name is not the one of the game, add it to IDS. Then look at its engines in src/draw/ships.js."""
import fcntl, importlib.util, json, sys
from pathlib import Path
import numpy as np
from PIL import Image
ROOT, SRC = Path(__file__).resolve().parent.parent, Path(sys.argv[1]); spec = importlib.util.spec_from_file_location('cut', ROOT / 'scripts/cut.py'); C = importlib.util.module_from_spec(spec); spec.loader.exec_module(C)
# The package, the game. `WIDE`: units that the whole picture takes, the same for all, so each one keeps its size next to the others.
IDS = {'rift-spinner': 'riftspinner', 'free-fleet': 'freefleet', 'explorers-guild': 'explorers', 'solara-compact': 'solara', 'stellar-commerce-guild': 'commerce', 'brother': 'goshawk', 'sister': 'swift', 'precursor': 'aeon'}; WIDE = 78
# What gives light in each one: hues in degrees, from and to.
LIGHT = {'cyan': (165, 222), 'red': (348, 372), 'green': (85, 145), 'violet': (255, 300), 'orange': (12, 42), 'gold': (36, 58), 'rose': (290, 348)}
LAMP = {'kurogane': 'red', 'volkov': 'red', 'ailuran': 'green', 'bloomstrider': 'green', 'ethereal': 'violet', 'rift-spinner': 'violet', 'kryllian': 'orange', 'kryx': 'orange', 'solara-compact': 'orange',
  'phantom': 'green', 'solaris': 'orange', 'weaver': 'violet', 'prism': 'cyan violet', 'ironbore': 'cyan orange', 'bloom': 'gold', 'ouroboros': 'violet rose', 'bulwark': 'orange', 'devourer': 'green', 'scrap': 'cyan orange', 'magma': 'orange', 'hive': 'orange', 'singularity': 'rose', 'mantis': 'cyan',
  'chronos': 'cyan orange', 'helios': 'orange', 'ark': 'green', 'claw': 'cyan orange', 'nautilus': 'rose', 'loco': 'orange', 'crane': 'cyan', 'legion': 'violet', 'diamond': 'rose cyan', 'bathy': 'orange cyan', 'nacre': 'violet', 'arsenal': 'orange cyan', 'corsair': 'orange', 'biodome': 'green', 'dynamo': 'cyan violet', 'obsidian': 'orange', 'ribbon': 'violet', 'lancer': 'rose violet cyan',
  'bastion': 'cyan orange', 'eagle': 'cyan', 'bubble': 'cyan', 'breaker': 'orange', 'systole': 'red', 'vespera': 'violet rose cyan', 'caldera': 'orange', 'dionaea': 'rose', 'meridian': 'gold cyan', 'wasp': 'red', 'trench': 'cyan orange', 'admiral': 'orange', 'goliath': 'orange', 'titan': 'violet rose', 'sentinel': 'violet cyan', 'heart': 'cyan', 'skarrh': 'cyan',
  'brother': 'orange gold', 'sister': 'cyan', 'precursor': 'violet rose', 'umbra': 'cyan'}
def lights(rgb, al, lamp):
    v = rgb.max(2); s = (v - rgb.min(2)) / np.maximum(v, 1); hsv = np.asarray(Image.fromarray(rgb.clip(0, 255).astype('uint8')).convert('HSV'), 'float32')[..., 0] * 360 / 255; on = np.zeros(hsv.shape, bool)
    for a, b in (LIGHT[q] for q in lamp.split()): on |= ((hsv >= a) & (hsv <= b)) | (hsv + 360 <= b)
    return (rgb * (on * ((s - .5) / .25).clip(0, 1) * ((v - 135) / 80).clip(0, 1) * (al > 200))[..., None])
where = json.load(open(ROOT / 'src/art/pieces.json')); fleet, done = json.load(open(next(p for p in (SRC / 'flota.json', SRC / 'recompensas.json') if p.exists()))), []
for ship in fleet['ships']:
    name = ship['id']
    if sys.argv[2:] and name not in sys.argv[2:]: continue
    if not name.replace('-', '').isalnum(): raise SystemExit('odd name: ' + name)
    id_, art = IDS.get(name, name), {}
    for i, turn in enumerate(['baja-90', 'baja-60', 'baja-30', 'lateral', 'sube-30', 'sube-60', 'sube-90']):
        im = np.asarray(Image.open(SRC / 'vuelo' / name / f'{turn}.png').convert('RGBA'), 'float32'); art[f'r{i}'] = C.resize(np.dstack([im, *[C.blur(g, .7) for g in lights(im[..., :3], im[..., 3], LAMP.get(name, 'cyan')).transpose(2, 0, 1)]]), WIDE * 2.5 / im.shape[1])
    done.append('wings/' + id_); where['wings/' + id_] = C.pack('wings/' + id_, list(art), art)
    if (SRC / 'fx/espinas.png').exists():
        im = Image.open(SRC / 'fx/espinas.png').convert('RGBA'); a = np.asarray(im, 'float32').copy(); al = a[..., 3:] / 255; a[..., :3] *= al; w, h = round(WIDE * 2.5) * 7, round(im.height * WIDE * 2.5 * 7 / im.width); q = np.dstack([np.asarray(Image.fromarray(a[..., i]).resize((w, h), Image.LANCZOS)) for i in range(4)]); top = q[..., :3].max(2, keepdims=True).clip(1); Image.fromarray(np.dstack([q[..., :3] / top * 255, np.minimum(top, 255)]).clip(0, 255).astype('uint8')).save(ROOT / f'src/art/giants/{id_}-glow.webp', quality=92, alpha_quality=100, method=6)
        done.append(f'giants/{id_}-glow'); where[done[-1]] = {f'l{i}': [w // 7 * i, 0, w // 7, h] for i in range(7)}
    big = Image.open(SRC / 'menu' / f'{name}.png').convert('RGBA'); big = big.crop(big.getbbox()); big.thumbnail((900, 900), Image.LANCZOS); big.save(ROOT / f'src/art/interface/ship-{id_}.webp', quality=90, alpha_quality=100, method=6)
    big.thumbnail((260, 200), Image.LANCZOS); big.save(ROOT / f'src/art/interface/small-{id_}.webp', quality=88, alpha_quality=100, method=6); print(id_, art['r3'].shape)
# Only its own ships are changed in the list, one run at a time: so several can work side by side, each with some ids.
with open(ROOT / 'src/art/pieces.json', 'r+') as f:
    fcntl.flock(f, fcntl.LOCK_EX); now = json.load(f); now.update({k: where[k] for k in done}); f.seek(0); f.truncate(); json.dump(now, f, indent=0, separators=(',', ':'))

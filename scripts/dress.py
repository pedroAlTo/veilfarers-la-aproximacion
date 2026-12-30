"""The three side stages that had no drawing of their own in the last version of the author's: they take one of his and change its colours. Nothing is drawn here.

    python3 scripts/dress.py [02 03 04]

02, The Undermine: the Solar Forge (06), gone cold, in the ochre of a mine. 03, The Gullet: the Amber Combs (09), in flesh. 04, The Hollow Choir: the Glacier Throat (05), in violet crystal.
Each picture keeps its name, its size and its light; only its hues move, along `hue` (from, to, in degrees, without going back to 0 at 360), and how strong they are. Its cannons, saws, cores and gates are the ones it always had."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
STAGES = Path(__file__).resolve().parent.parent / 'src/art/stages'
# `cold`: hues between those two are the ones of the rock: how much of their colour is left, and how much is added. `warm`: the same for all the others. `light`: how much brighter.
LOOKS = {
  '02': {'of': '06', 'hue': [(0, 20), (12, 27), (30, 37), (60, 46), (180, 30), (230, 26), (300, 22), (345, 18), (360, 20)], 'cold': (180, 338, .5, .10), 'warm': (.88, 0), 'light': 1.06,
         'sky': {'hue': [(0, 262), (60, 262), (180, 236), (300, 254), (360, 262)], 'cold': (0, 360, .8, .06), 'warm': (.8, .04), 'light': .92}},
  '03': {'of': '09', 'hue': [(0, 354), (8, 366), (18, 404), (30, 417), (45, 422), (60, 426), (200, 346), (250, 349), (290, 352), (330, 354), (360, 354)], 'cold': (200, 345, 1.2, .14), 'warm': (.92, 0), 'light': 1},
  '04': {'of': '05', 'hue': [(0, 318), (30, 316), (60, 306), (110, 262), (160, 232), (190, 262), (215, 270), (240, 284), (290, 300), (330, 314), (360, 318)], 'cold': (120, 330, 1.12, .03), 'warm': (1.05, .06), 'light': .97},
}
SKIES = ('cielo', 'ciudad') # with `sky`, what is behind has other colours, so that the rock stands out
OWN = ('barrel', 'base', 'core', 'gate', 'rotor')

def recolour(a, look):
    rgb = a[..., :3].astype(np.float32) / 255; hi, lo = rgb.max(-1), rgb.min(-1); d = hi - lo; safe = np.maximum(d, 1e-6); r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    h = np.where(hi == r, ((g - b) / safe) % 6, np.where(hi == g, (b - r) / safe + 2, (r - g) / safe + 4)) * 60; s = d / np.maximum(hi, 1e-6)
    # A hue that jumps from one end of the wheel to the other would leave an edge: the two halves are mixed by how near each one is.
    xs, ys = zip(*look['hue']); turn = np.interp(h, xs, ys) % 360; c0, c1, ck, cp = look['cold']; soft = 1 / (1 + np.exp(-(h - c0) / 6)) * 1 / (1 + np.exp((h - c1) / 6)); wk, wp = look['warm']
    s = np.clip(s * (ck * soft + wk * (1 - soft)) + (cp * soft + wp * (1 - soft)) * np.minimum(1, s * 6), 0, 1); v = np.clip(hi * look['light'], 0, 1); q = turn / 60; i = np.floor(q).astype(int) % 6; f = q - np.floor(q); p, t1, t2 = v * (1 - s), v * (1 - s * f), v * (1 - s * (1 - f))
    out = np.stack([np.choose(i, [v, t1, p, p, t2, v]), np.choose(i, [t2, v, v, t1, p, p]), np.choose(i, [p, p, t2, v, v, t1])], -1); res = a.copy(); res[..., :3] = np.round(out * 255); return res

def main():
    for art in sys.argv[1:] or LOOKS:
        look = LOOKS[art]; to = STAGES / art; done = 0
        for old in to.glob('*.webp'):
            if old.stem not in OWN and old.stem not in KEEP.get(art, ()): old.unlink()
        for f in sorted((STAGES / look['of']).glob('*.webp')):
            if f.stem in OWN: continue
            im = Image.open(f); flat = im.mode != 'RGBA'; a = recolour(np.asarray(im.convert('RGBA')), look.get('sky', look) if f.stem in SKIES else look); im = Image.fromarray(a); im = im.convert('RGB') if flat else im; im.save(to / f.name, quality=90, method=6, alpha_quality=100); done += f.stat().st_size and (to / f.name).stat().st_size
        if art in SHEETS: sheet(art)
        print(art, 'of', look['of'], f'{done / 1e6:.1f} MB')
# What hangs from the ceiling there: the icicles in violet and the spines of rock in ochre. Their sheets have three panels, one on another: colour, relief, that stays as it is, and glow.
SHEETS = {'04': ('icicle', 'icicle-crystal'), '02': ('spine', 'spine-rock')}
def sheet(art):
    of, name = SHEETS[art]; art_ = STAGES.parent; im = Image.open(art_ / f'giants/{of}.webp'); a = np.asarray(im.convert('RGBA')).copy(); h = a.shape[0] // 3
    for n in (0, 2): a[n * h:(n + 1) * h] = recolour(a[n * h:(n + 1) * h], LOOKS[art])
    Image.fromarray(a).save(art_ / f'giants/{name}.webp', quality=92, method=6, alpha_quality=100, exact=True)
    where = json.loads((art_ / 'pieces.json').read_text()); where[f'giants/{name}'] = where[f'giants/{of}']; (art_ / 'pieces.json').write_text(json.dumps(where, indent=0, separators=(',', ':')))
KEEP = {'03': ('iris', 'lid', 'pupil')} # the eye of its cannon
if __name__ == '__main__': main()

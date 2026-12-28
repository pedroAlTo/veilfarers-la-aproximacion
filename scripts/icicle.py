"""The icicles of the ice stage, from the second version of the author's package («Falla Glacial», already extracted): the needle, the block and the one with two tips. Nothing is painted here: they are only reduced, and cut in pieces for when they break.
Writes src/art/giants/icicle.webp, its place in src/art/pieces.json and src/data/icicle-frames.js. `bodyS`: whole. `bitS_N`: the pieces in which it breaks, that fit in one another; `off`: from the point it hangs from to the middle of the piece. `chunk`, `shard`: crumbs of the block.
Every body hangs from the same point, `at`: the middle of its top. `rows`: from where to where it is solid, in 24 strips from `at` to its tip. `cuts`: the lines along which it breaks, that shine as it cracks. Needs scipy.
python3 scripts/icicle.py <folder of the ice>"""
import json, random, sys
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
from scipy import ndimage as nd
import cut
ROOT = cut.ROOT; LONG = 650; BOX = Path(sys.argv[1]) / 'png'; r = random.Random(7)
# Where each one breaks, in parts of its length, and what comes off on its own: [x from, y from] of the second tip.
BREAKS = [('aguja', [.17, .37, .6], None), ('bloque', [.27, .5, .74], None), ('punta-doble', [.27, .5, .74], (.55, .45))]
def body(name): im = Image.open(BOX / f'carambano-{name}.png').convert('RGBA'); k = LONG / im.height; return np.asarray(im.resize((round(im.width * k), LONG), Image.LANCZOS), 'float32')
def glow(a): c, al = a[..., :3], a[..., 3:]; lum = (c @ np.array([.3, .59, .11], 'float32'))[..., None] / 255; hot = np.clip((lum - .55) / .4, 0, 1); return np.dstack([a, c * np.array([.35, .7, 1.], 'float32') * (.08 + .3 * hot) * al / 255]).astype('float32')
def rows(a, at):
    s = a[..., 3] > 120; end = np.where(s.any(1))[0].max(); out = []
    for i in range(24):
        y0, y1 = [int(at[1] + (end - at[1]) * q / 24) for q in (i, i + 1)]; line = s[y0:max(y1, y0 + 1)].mean(0) > .5; lab, n = nd.label(line); best = max(range(1, n + 1), key=lambda k: (lab == k).sum(), default=0); xs = np.where(lab == best)[0] if best else np.array([at[0]]); out.append([int(xs.min()) - at[0], int(xs.max()) + 1 - at[0]])
    return out, int(end - at[1])
# A broken line from side to side, at a height.
def line(a, v): w = a.shape[1]; y = v * LONG; xs = np.where(a[int(y), :, 3] > 90)[0]; x0, x1 = xs.min(), xs.max(); high = max(5, (x1 - x0) * .2); n = 6; pts = [(-9, y)] + [(x0 + (x1 - x0) * i / n, y + (r.random() - .5) * 2 * high * (1 if i % 2 else -.4)) for i in range(n + 1)] + [(w + 9, y)]; return np.interp(np.arange(w), *zip(*pts)), [[round(p) for p in q] for q in pts[1:-1]]
def main():
    art, frames = {}, {}
    def put(id, a, at, more={}):
        ys, xs = np.where(a[..., 3] > 8); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1; art[id] = glow(a[y0:y1, x0:x1].copy()); frames[id] = {'w': int(x1 - x0), 'h': int(y1 - y0), 'at': [int(round(at[0] - x0)), int(round(at[1] - y0))], **more}
    for i, (name, cuts, second) in enumerate(BREAKS):
        a = body(name); h, w = a.shape[:2]; at = [w // 2, 4]; solid, long = rows(a, at); lines = [line(a, v) for v in cuts]; put(f'body{i}', a, at, {'long': long, 'rows': solid, 'cuts': [[[x - at[0], y - at[1]] for x, y in q[1]] for q in lines]}); Y, X = np.mgrid[:h, :w]; edges = [np.full(w, -9.), *(q[0] for q in lines), np.full(w, h + 9.)]; tip = np.zeros((h, w), bool)
        if second: lab, _ = nd.label((a[..., 3] > 60) & (Y > h * second[1])); here = lab[:, int(w * second[0]):]; tip = nd.binary_dilation(np.isin(lab, np.setdiff1d(np.unique(here), [0])), iterations=4) & (Y > h * second[1] + 5 * np.sin(X * .5))
        for j in range(len(cuts) + 1 + bool(second)):
            m = tip if j > len(cuts) else (Y >= edges[j]) & (Y < edges[j + 1]) & ~tip; m = nd.gaussian_filter(m.astype('float32'), .6); b = a.copy(); b[..., 3] *= m; ys, xs = np.where(b[..., 3] > 90); mid = [(xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2]; put(f'bit{i}_{j}', b, mid, {'off': [round(mid[0] - at[0]), round(mid[1] - at[1])]})
    a = body('bloque'); h, w = a.shape[:2]
    for kind, n, size in (('chunk', 4, 25), ('shard', 9, 11)):
        for i in range(n):
            x, y = w * (.36 + .28 * r.random()), h * (.12 + .3 * r.random()); m = Image.new('L', (w, h), 0); k = 5 if kind == 'chunk' else 3 + i % 2; turn = r.random() * 6.28; ImageDraw.Draw(m).polygon([(x + np.cos(turn + q * 6.28 / k) * size * (.7 + .5 * r.random()) * .7, y + np.sin(turn + q * 6.28 / k) * size * (.7 + .5 * r.random())) for q in range(k)], fill=255); b = a.copy(); b[..., 3] *= np.asarray(m, 'float32') / 255; put(f'{kind}{i}', b, [x, y])
    where = json.load(open(ROOT / 'src/art/pieces.json')); where['giants/icicle'] = cut.pack('giants/icicle', list(art), art); json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
    open(ROOT / 'src/data/icicle-frames.js', 'w').write("// Written by scripts/icicle.py from the author's icicles, in pixels: size, the point each one hangs from, how far down it comes and its solid strips from there to the tip.\nexport const ICE = {\n" + ''.join(f"  {k}: {json.dumps(v, separators=(',', ':'))},\n" for k, v in frames.items()) + '};\n')
if __name__ == '__main__': main()

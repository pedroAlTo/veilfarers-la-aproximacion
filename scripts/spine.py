"""The spines of lava rock of the lava stage, from the author's three pictures (art/espina-lava): `enteras`, the three whole; `trozos`, the same three in pieces, at the same place and size; `estados`, how they look as they break, which is small and only serves as a guide: the states are made with the other two, so that nothing is enlarged.
Writes src/art/giants/spine.webp, its place in src/art/pieces.json and src/data/spine-frames.js, with the same names as the icicles (scripts/icicle.py). Needs scipy.
`body`: its veins nearly out. `crack_1`: half lit; `_2`: as the author drew it; `_3`: his pieces with what joins them red hot. `bit`: each piece on its own. `chunk` and `shard`: the loose stones."""
import json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
import cut, icicle
ROOT = cut.ROOT; COLS = [(200, 440), (570, 770), (920, 1140)]; AT = [(318, 66), (676, 78), (1030, 70)]
load = lambda n: np.asarray(Image.open(ROOT / 'art/espina-lava' / n).convert('RGB'), 'float32')
def solid(a):
    """What is painted, without the paper, the smoke or the names over each one."""
    d = 255 - a.min(2); m = nd.binary_fill_holes(d > 95); m[:50] = False; return m
def soft(a, m):
    """A soft edge with the colour of what is just inside: no white is left round it."""
    inner = nd.binary_erosion(m, iterations=1); inner = inner if inner.any() else m; near = nd.distance_transform_edt(~inner, return_distances=False, return_indices=True); al = np.clip(nd.gaussian_filter(m.astype('float32'), .7) * 1.5 - .25, 0, 1); al[al < .03] = 0; return a[tuple(near)], al * 255
heat = lambda c: np.clip((c[..., 0] - c[..., 2] - 45) / 130, 0, 1)
def lit(c, al, k, top, end):
    """The veins with a part `k` of their light; the tip keeps it, as in the sheet of the states."""
    h = nd.gaussian_filter(heat(c), .6)[..., None]; y = np.arange(c.shape[0])[:, None, None]; tip = np.clip((y - (top + (end - top) * .8)) / ((end - top) * .2), 0, 1); k = np.maximum(k, tip * .85); lum = (c @ np.array([.3, .59, .11], 'float32'))[..., None]
    rock = lum * np.array([.36, .26, .28], 'float32') + np.array([16, 8, 12], 'float32'); ember = np.dstack([c[..., 0] * .72, c[..., 1] * .5, c[..., 2] * .6]); cold = rock * (1 - .35 * h) + ember * .35 * h ** 2; return np.where(h > 0, c * (1 - h * (1 - k)) + cold * h * (1 - k), c)
def main():
    whole, broken = load('enteras.png'), load('trozos.png'); art, frames = {}, {}
    def put(id, c, al, at, more={}):
        ys, xs = np.where(al > 8); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1; c, al = c[y0:y1, x0:x1].clip(0, 255), al[y0:y1, x0:x1]; h = heat(c)[..., None]; glow = c * h ** 1.4 * .62 * al[..., None] / 255
        art[id] = np.dstack([c, al, glow]).astype('float32'); frames[id] = {'w': int(x1 - x0), 'h': int(y1 - y0), 'at': [int(round(at[0] - x0)), int(round(at[1] - y0))], **more}
    m1, m2 = solid(whole), solid(broken); loose = []
    for i, ((a, b), at) in enumerate(zip(COLS, AT)):
        col = np.zeros_like(m1); col[:, a:b] = True; lab, n = nd.label(m1 & col); size = nd.sum(np.ones(lab.shape), lab, range(1, n + 1)); m = lab == 1 + np.argmax(size); c, al = soft(whole, m); ys = np.where(m.any(1))[0]; top, end = ys.min(), ys.max()
        r, long = icicle.rows(np.dstack([c, al]), at); put(f'body{i}', lit(c, al, .1, top, end), al, at, {'long': long, 'rows': r}); put(f'crack{i}_1', lit(c, al, .55, top, end), al, at); put(f'crack{i}_2', c, al, at)
        lab, n = nd.label(m2 & col); size = nd.sum(np.ones(lab.shape), lab, range(1, n + 1)); big = sorted((k + 1 for k in range(n) if size[k] > 900), key=lambda k: np.where(lab == k)[0].min()); loose += [(lab == k + 1, size[k]) for k in range(n) if 40 < size[k] <= 900]
        # What still joins them: a neck of lava thinner than the rock, brighter towards its middle.
        deep = nd.distance_transform_edt(m); u = (np.clip((deep - 7) / 20, 0, 1) * (.8 + .3 * heat(c)))[..., None]; every = (np.array([120, 16, 6], 'float32') + u * np.array([150, 60, 8], 'float32') + u ** 3 * np.array([0, 110, 50], 'float32')).clip(0, 255); all_ = np.clip((deep - 6) / 2, 0, 1) * 255
        for j, k in enumerate(big):
            q, qa = soft(broken, lab == k); u = qa[..., None] / 255; every = q * u + every * (1 - u); all_ = np.maximum(all_, qa); ys, xs = np.where(lab == k); mid = [(xs.min() + xs.max() + 1) / 2, (ys.min() + ys.max() + 1) / 2]; put(f'bit{i}_{j}', q, qa, mid, {'off': [int(round(mid[z] - at[z])) for z in (0, 1)]})
        put(f'crack{i}_3', every, all_, at)
    loose.sort(key=lambda q: -q[1]); names = [f'chunk{i}' for i in range(4)] + [f'shard{i}' for i in range(9)]
    for id, (m, _) in zip(names, loose): c, al = soft(broken, m); ys, xs = np.where(m); put(id, c, al, [xs.mean(), ys.mean()])
    where = json.load(open(ROOT / 'src/art/pieces.json')); where['giants/spine'] = cut.pack('giants/spine', list(art), art); json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
    open(ROOT / 'src/data/spine-frames.js', 'w').write("// Written by scripts/spine.py from the author's spines of lava rock: the same as icicle-frames.js.\nexport const SPINE = {\n" + ''.join(f"  {k}: {json.dumps(v, separators=(',', ':'))},\n" for k, v in frames.items()) + '};\n')
if __name__ == '__main__': main()

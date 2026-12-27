"""The root of the forest stage and the column of energy of the temple, from the author's two animations (art/raiz, art/columna), that have the squares of transparency painted behind.
Writes src/art/giants/{root,column}.webp, their places in src/art/pieces.json and src/data/bloom-frames.js. Needs scipy. At the size they were made.
ROOT: `at`, its middle at the level of the ground; `tall`, from there to the tip; `rows`, from where to where it is solid, in 24 strips from the tip down to the ground, without the vines."""
import json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
import cut
from spine import soft
ROOT = cut.ROOT; PICKED = [0, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 16, 18, 21, 25, 29]; SOLE = 578; GROUND = 322; LUM = np.array([.3, .59, .11], 'float32')
def frames(path):
    i = Image.open(ROOT / path)
    for q in range(i.n_frames): i.seek(q); yield np.asarray(i.convert('RGB'), 'float32')
def roots(art, out):
    whole = list(frames('art/raiz/raiz.gif'))
    for n, q in enumerate(PICKED):
        a = whole[q]; paper = (a.min(2) > 196) & (a.max(2) - a.min(2) < 22); m = nd.binary_opening(~paper, iterations=1); lab, k = nd.label(nd.binary_dilation(m, iterations=2)); big = 1 + np.argmax(nd.sum(m, lab, range(1, k + 1))); m &= lab == big
        # A rim of paper stays round thin things: the edge takes the colour of what is inside.
        m = nd.binary_erosion(m, iterations=3 if q in (4, 5, 6) else 1) | nd.binary_opening(m & (a.max(2) < (90 if q in (4, 5, 6) else 150))); c, al = soft(a, m); ys, xs = np.where(al > 8); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
        c, al = c[y0:y1, x0:x1], al[y0:y1, x0:x1]; green = np.clip((c[..., 1] - c[..., 0]) / 30, 0, 1)[..., None]; art[f'root{n}'] = np.dstack([c, al, c * (.1 + .35 * green) * al[..., None] / 255]).astype('float32')
        mid = 180 - x0; trunk = nd.binary_opening(al > 128, np.ones((3, 13))); tall = SOLE - y0; rows = []
        for i in range(24): s = trunk[int(tall * i / 24):max(int(tall * (i + 1) / 24), int(tall * i / 24) + 1)]; at = np.where(s.any(0))[0]; at = at if len(at) else np.where((al[int(tall * i / 24):int(tall * (i + 1) / 24) + 1] > 90).any(0))[0]; rows.append([max(-45, int(at.min()) - int(mid)), min(45, int(at.max()) + 1 - int(mid))])
        out[f'root{n}'] = {'w': int(x1 - x0), 'h': int(y1 - y0), 'at': [int(mid), int(tall)], 'tall': int(tall), 'rows': rows}
def columns(art, out):
    for q, a in enumerate(frames('art/columna/columna.gif')):
        if not q: continue
        # The squares are grey, so what is warm is light; the pure white in the middle has no colour left and is found by what is round it.
        a = nd.gaussian_filter(a, (.6, .6, 0)); warm = a[..., 0] - a[..., 2]; pale = a[..., 0] - a[..., 1]; hot = np.clip((warm - 16) / 18, 0, 1) * np.clip((16 - pale) / 9, 0, 1); full = nd.binary_fill_holes(nd.binary_closing(nd.binary_opening(warm > 60), iterations=3)); hot = np.maximum(hot, full & (a.min(2) > 218)); hot = nd.grey_closing(hot.astype('float32'), size=(3, 3)) * nd.binary_dilation(full, iterations=2)
        k = np.maximum(np.clip((warm - 34) / 92, 0, 1), hot); k = nd.gaussian_filter(k, .7); k *= np.clip(nd.gaussian_filter(k, 5) * 6, 0, 1); k = np.where(full, np.maximum(k, nd.grey_closing(k, size=(5, 5))), k); w = nd.gaussian_filter(hot * np.clip((a[..., 2] - 120) / 80, 0, 1), 1.1)[..., None]
        k3 = k[..., None]; c = np.array([255, 140, 36], 'float32') * (1 - k3) + np.array([255, 196, 88], 'float32') * k3; c = c * (1 - w) + np.array([255, 250, 222], 'float32') * w
        y, x = np.mgrid[0:360, 0:640]; k = k ** 1.25 * np.clip(y / 46, 0, 1) * np.clip((130 - abs(x - 320)) / 34, 0, 1); k[k < .02] = 0
        ys, xs = np.where(k > 0); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1; glow = (c * k[..., None])[y0:y1, x0:x1]; art[f'col{q}'] = np.dstack([glow * 0, np.zeros(glow.shape[:2]), glow]).astype('float32'); out[f'col{q}'] = {'at': [int(320 - x0), int(GROUND - y0)]}
def main():
    where = json.load(open(ROOT / 'src/art/pieces.json')); made = {}
    for file, make in (('root', roots), ('column', columns)): art, made[file] = {}, {}; make(art, made[file]); where['giants/' + file] = cut.pack('giants/' + file, list(art), art)
    json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':')); text = "// Written by scripts/bloom.py from the author's animations, in pixels.\n"
    for file, name in (('root', 'ROOTS'), ('column', 'COLUMNS')): text += f'export const {name} = {{\n' + ''.join(f"  {k}: {json.dumps(v, separators=(',', ':'))},\n" for k, v in made[file].items()) + '};\n'
    open(ROOT / 'src/data/bloom-frames.js', 'w').write(text)
if __name__ == '__main__': main()

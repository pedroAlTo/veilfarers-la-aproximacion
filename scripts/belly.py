"""The inside of The Trench: the author's kit «Interior de Fosa». Reads art/fosa and writes src/art/giants/belly.webp and its place in src/art/pieces.json.
The picture of the stomach becomes two layers: `cavity`, what is behind everything, and `walls`, the same picture without its hollow, which goes in front.
Nothing is made larger than its picture."""
import json
from collections import deque
import numpy as np
from PIL import Image, ImageDraw
import cut
ROOT = cut.ROOT; ART = ROOT / 'art/fosa'
# What shines in each piece, and how large it is seen, in units, at most.
SMALL = {'anclaje': (150, ''), 'tendon': (None, ''), 'organo': (None, 'oy'), 'glandula': (92, 'gy'), 'gota': (30, 'gy'), 'salpicadura': (100, 'gy')}
def shine(c, al, tones, k=.8):
    top = c.max(2); sat = top - c.min(2); hot = np.clip((top - 150) / 70, 0, 1) * np.clip((sat - 70) / 60, 0, 1) * (cut.lit(c, top, sat, tones) if tones else 0)
    return np.dstack([c, al, c * hot[..., None] * al[..., None] / 255 * k]).astype('float32')
def hollow(c):
    """The hollow: what is dark and joined to its middle. Its veins and folds are part of it."""
    wall = cut.blur(c.max(2), 1.6) > 62; shape = Image.new('L', wall.shape[::-1]); ImageDraw.Draw(shape).polygon([tuple(p) for p in json.load(open(ART / 'fosa.json'))['contour']], fill=255); wall |= ~cut.grow(np.asarray(shape) > 0, 22) # near the line of the author
    h, w = wall.shape; out = np.zeros_like(wall); q = deque([(480, 830)])
    while q:
        y, x = q.popleft()
        if 0 <= y < h and 0 <= x < w and not wall[y, x] and not out[y, x]: out[y, x] = True; q.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
    # The way in is a crack a few pixels wide in some folds: those are not the hollow.
    core = cut.shrink(out, 9); out &= cut.grow(core, 11); out[455:515, :128] = False; return cut.blur(cut.grow(cut.shrink(cut.grow(out, 8), 8), 3).astype('float32'), 9) > .5 # and its edge runs smoothly
def main():
    c = np.asarray(Image.open(ART / 'estomago.webp').convert('RGB'), 'float32'); m = hollow(c); al = (1 - cut.blur(m.astype('float32'), 1.1)) * 255; al = np.clip((al - 60) * 1.5, 0, 255)
    ys, xs = np.nonzero(m); x0, x1, y0, y1 = max(0, xs.min() - 6), min(c.shape[1], xs.max() + 7), max(0, ys.min() - 6), min(c.shape[0], ys.max() + 7)
    art = {'walls': shine(c, al, 'oy', .7)}; back = np.minimum(c, 70) * (1 - al[..., None] / 255); art['cavity'] = shine(back[y0:y1, x0:x1], np.full((y1 - y0, x1 - x0), 255.), '')
    for n, (size, tones) in SMALL.items():
        a = np.asarray(Image.open(ART / f'{n}.webp').convert('RGBA'), 'float32').copy(); a[..., 3][a[..., 3] < 6] = 0; p = shine(a[..., :3], a[..., 3], tones); k = 1 if size is None else min(1, size * 2.5 / max(p.shape[:2])); art[n] = cut.resize(p, k) if k < 1 else p
    where = json.load(open(ROOT / 'src/art/pieces.json')); where['giants/belly'] = cut.pack('giants/belly', list(art), art); json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
    print({n: a.shape[:2][::-1] for n, a in art.items()}, 'cavity at', (int(x0), int(y0)))
if __name__ == '__main__': main()

"""The author's badges (art/insignias) for what is picked up in the side stages, and the iris of the curtain (art/diafragma).
Writes src/art/badges.webp: nine of 384 × 320, three in a row, at their own size. Those of the missiles come green and leave red: he asked for missiles in red and guns in blue."""
import colorsys
from pathlib import Path
import numpy as np
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent; W, H = 384, 320
def red(a):
    """Turns the green of a drawing into red. The metal has no colour, so it stays."""
    a = a.astype('float32'); r, g, b = a[..., 0], a[..., 1], a[..., 2]; much = np.clip((g - np.maximum(r, b)) / 12, 0, 1)[..., None]
    low = np.minimum(r, b); new = np.stack([g, r * .55 + low * .1, b * .45 + low * .2], -1); a[..., :3] = a[..., :3] * (1 - much) + new * much; return np.clip(a, 0, 255).astype('uint8')
def main():
    s = np.asarray(Image.open(ROOT / 'art/insignias/insignias.webp').convert('RGBA')); out = Image.new('RGBA', (W * 3, H * 3))
    for j in range(3):
        for i, (x0, x1) in enumerate(((0, 427), (427, 826), (826, 1254))):
            y0, y1 = ((0, 410), (410, 800), (800, 1254))[j]; c = s[y0:y1, x0:x1].copy(); c[c[..., 3] < 10] = 0; solid = np.argwhere(c[..., 3] > 60); (t, l), (b, r) = solid.min(0), solid.max(0) + 1; c = c[t:b, l:r]; c = red(c) if j == 1 else c
            im = Image.fromarray(c); out.paste(im, (W * i + (W - im.width) // 2, H * j + (H - im.height) // 2)); print(i, j, im.size)
    out.save(ROOT / 'src/art/badges.webp', quality=92, method=6)
    for n, to in (('panel', 'panel'), ('hoja', 'blade'), ('buje', 'hub')): Image.open(ROOT / f'art/diafragma/{n}.png').save(ROOT / f'src/art/interface/iris-{to}.webp', quality=93, method=6)
main()

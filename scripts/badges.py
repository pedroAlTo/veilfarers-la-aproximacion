"""The author's badges (art/insignias) for what is picked up in the side stages, and the iris of the curtain (art/diafragma).
Writes src/art/badges.webp: twelve of 384 × 320, three in a row, at their own size. The last three, of the Classic mode, are his gold badge with one of his icons (art/icons.webp) in its display. Those of the missiles come green and leave red: he asked for missiles in red and guns in blue."""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ROOT = Path(__file__).resolve().parent.parent; W, H = 384, 320
def red(a):
    """Turns the green of a drawing into red. The metal has no colour, so it stays."""
    a = a.astype('float32'); r, g, b = a[..., 0], a[..., 1], a[..., 2]; much = np.clip((g - np.maximum(r, b)) / 12, 0, 1)[..., None]
    low = np.minimum(r, b); new = np.stack([g, r * .55 + low * .1, b * .45 + low * .2], -1); a[..., :3] = a[..., :3] * (1 - much) + new * much; return np.clip(a, 0, 255).astype('uint8')
def fitted(badge, icon):
    """The badge with its display empty, and an icon in it."""
    big = 4; mask = Image.new('L', (W * big, H * big)); ImageDraw.Draw(mask).polygon([(x * big, y * big) for x, y in SCREEN], fill=255); mask = mask.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.6))
    y, x = np.mgrid[0:H, 0:W]; near = np.clip(1 - np.hypot((x - W / 2) / 130, (y - 120) / 130), 0, 1)[..., None]; dark = np.concatenate([np.array([10, 8, 4]) + near * np.array([34, 27, 12]), np.full((H, W, 1), 255.)], -1)
    out = badge.copy(); out.paste(Image.fromarray(dark.astype('uint8')), (0, 0), mask); side = 158; out.alpha_composite(icon.resize((side, side), Image.LANCZOS), ((W - side) // 2, 122 - side // 2)); return out
SCREEN = [(84, 57), (110, 40), (274, 40), (300, 57), (299, 82), (216, 258), (168, 258), (85, 82)]  # what is seen through the frame
def main():
    s = np.asarray(Image.open(ROOT / 'art/insignias/insignias.webp').convert('RGBA')); out = Image.new('RGBA', (W * 3, H * 4))
    for j in range(3):
        for i, (x0, x1) in enumerate(((0, 427), (427, 826), (826, 1254))):
            y0, y1 = ((0, 410), (410, 800), (800, 1254))[j]; c = s[y0:y1, x0:x1].copy(); c[c[..., 3] < 10] = 0; solid = np.argwhere(c[..., 3] > 60); (t, l), (b, r) = solid.min(0), solid.max(0) + 1; c = c[t:b, l:r]; c = red(c) if j == 1 else c
            im = Image.fromarray(c); out.paste(im, (W * i + (W - im.width) // 2, H * j + (H - im.height) // 2)); print(i, j, im.size)
    gold = out.crop((0, H * 2, W, H * 3)); icons = Image.open(ROOT / 'src/art/icons.webp').convert('RGBA'); at = json.loads((ROOT / 'src/art/icons.json').read_text())
    for i, name in enumerate(('suns', 'field', 'perk-hope')): n = at[name] - 1; out.paste(fitted(gold, icons.crop((n % 10 * 256, n // 10 * 256, n % 10 * 256 + 256, n // 10 * 256 + 256))), (W * i, H * 3))
    out.save(ROOT / 'src/art/badges.webp', quality=92, method=6)
    for n, to in (('panel', 'panel'), ('hoja', 'blade'), ('buje', 'hub')): Image.open(ROOT / f'art/diafragma/{n}.png').save(ROOT / f'src/art/interface/iris-{to}.webp', quality=93, method=6)
main()

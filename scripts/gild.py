"""The yellow of the interface kit, turned into the old gold of veilfarers.com. Only that hue changes: the drawing, its light and the rest of its colours stay.

    python3 scripts/gild.py <folder with the pieces as they were cut> <folder to write>

Run on the pieces of 0.21.0 (commit 6a744af). Running it on its own result would age them twice."""
import sys, os
import numpy as np
from PIL import Image
PIECES = ['kit-display', 'kit-panel-selected', 'kit-hud', 'kit-dial', 'kit-slot', 'kit-bezel']
def gild(im):
    a = np.asarray(im.convert('RGBA')).astype(np.float32) / 255; rgb = a[..., :3]
    top, low = rgb.max(-1), rgb.min(-1); span = top - low; sat = span / np.maximum(top, 1e-4); r, g, b = np.moveaxis(rgb, -1, 0)
    hue = np.where(top == r, 60 * (g - b) / np.maximum(span, 1e-4), 999)
    much = np.clip((hue - 18) / 10, 0, 1) * np.clip((62 - hue) / 8, 0, 1) * np.clip((sat - .3) / .25, 0, 1)
    light = rgb @ np.array([.3, .59, .11], np.float32); gold = np.array([.882, .741, .427], np.float32); gold = gold / (gold @ np.array([.3, .59, .11], np.float32))
    aged = np.clip(light[..., None] * gold, 0, 1); a[..., :3] = rgb + (aged - rgb) * much[..., None]
    return Image.fromarray((a * 255 + .5).astype(np.uint8))
for name in PIECES: gild(Image.open(os.path.join(sys.argv[1], name + '.webp'))).save(os.path.join(sys.argv[2], name + '.webp'), quality=94, method=6)

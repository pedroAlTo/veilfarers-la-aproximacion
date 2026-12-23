"""Draws the metal of the menus outside the run: python3 scripts/metal.py. Everything is painted here, at twice its size on screen.
Plates of worn graphite with a machined rim, bolts and scratches, and copper for what matters."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
OUT = Path(__file__).resolve().parent.parent / 'src/art/interface'; rnd = np.random.default_rng(12)
mix = lambda a, b, t: a + (b - a) * t
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def blur(a, sx, sy=None):
    """A soft picture that repeats on its four sides."""
    f = np.fft.fft2(a); y = np.fft.fftfreq(a.shape[0])[:, None]; x = np.fft.fftfreq(a.shape[1])[None]; return np.real(np.fft.ifft2(f * np.exp(-2 * np.pi ** 2 * ((x * sx) ** 2 + (y * (sy or sx)) ** 2))))
def noise(w, h, sx, sy=None): a = blur(rnd.random((h, w)), sx, sy); return (a - a.mean()) / a.std()
def brushed(w, h, scratches):
    """Tone of brushed metal around 0: long fine lines, grain, stains, and scratches that go their own way."""
    t = noise(w, h, 26, .5) * .5 + noise(w, h, 5, .5) * .28 + noise(w, h, .6) * .16 + noise(w, h, 40) * .45
    for _ in range(scratches):
        x, y, a, l = rnd.random() * w, rnd.random() * h, rnd.normal(0, .5) + (rnd.random() < .3) * 1.2, rnd.integers(12, 90); k = np.arange(l); px = (x + np.cos(a) * k).astype(int) % w; py = (y + np.sin(a) * k).astype(int) % h; v = rnd.uniform(.8, 2.4) * np.sin(np.pi * k / l); t[py, px] += v; t[(py + 1) % h, px] -= v * .7
    return t
def shade(tone, dark, mid, light, power=.5): t = np.clip(.42 + tone * .11 * power * 2, 0, 1)[..., None]; dark, mid, light = (np.array(c, float) for c in (dark, mid, light)); return np.where(t < .5, mix(dark, mid, t * 2), mix(mid, light, t * 2 - 1))
GRAPHITE = ((26, 27, 31), (47, 48, 54), (92, 92, 98)); STEEL = ((52, 50, 48), (128, 123, 114), (222, 214, 198)); COPPER = ((112, 38, 14), (196, 82, 40), (255, 172, 116))
def edges(w, h, cut):
    """Distance to the nearest side of a plate with two corners cut, and where that side faces."""
    y, x = np.mgrid[0:h, 0:w] + .5; q = .7071; sides = [(x, -1, 0), (w - x, 1, 0), (y, 0, -1), (h - y, 0, 1), ((x + y - cut) * q, -q, -q), ((w - x + h - y - cut) * q, q, q)]; small = cut * .35; sides += [((w - x + y - small) * q, q, -q), ((x + h - y - small) * q, -q, q)]
    d = np.stack([s[0] for s in sides]); k = d.argmin(0); return d.min(0), np.array([s[1] for s in sides])[k], np.array([s[2] for s in sides])[k], x, y
def plate(name, w, h, cut, rim, face, frame, bolts=(), bolt=7, glow=None, dome=0, hollow=False):
    d, nx, ny, x, y = edges(w, h, cut); lit = -(nx * .45 + ny * .9); tone = brushed(w, h, w * h // 2200); worn = noise(w, h, 2.2) + noise(w, h, 9) * .8
    c = shade(tone, *face); c *= (1.18 - .36 * y / h)[..., None]
    if dome: c *= (1 + dome * np.cos(y / h * np.pi))[..., None]; c = mix(c, 255, (step(h * .5, h * .12, y) * step(2, h * .16, y - rim) * .13)[..., None])
    c = mix(c, c * .45, (np.exp(-np.maximum(0, d - rim) / 5) * .8)[..., None]) # the shade of the rim on the plate
    f = shade(tone * .35 + lit * 2.2 * np.where(d < rim * .5, 1, -.55) + worn * .5, *frame, 1.1); c = np.where((d < rim)[..., None], f, c)
    line = lambda at, wide, v, k: mix(c, np.array(v, float), (k * np.exp(-((d - at) / wide) ** 2))[..., None])
    c = line(rim, 1.3, (6, 6, 8), .95); c = line(rim + 2.4, .9, (255, 246, 230), .1 + .12 * (lit < 0).mean()); c = line(rim * .5, .7, (0, 0, 0), .35)
    chip = (worn > 2.1) & (d < rim + 5) & (d > rim - 3); c = np.where(chip[..., None], shade(tone + 1.2, *(((58, 30, 18), (128, 66, 40), (190, 116, 78)) if frame is STEEL else STEEL)), c) # the paint is gone at the edge
    for bx, by in bolts:
        r = np.hypot(x - bx, y - by); a = np.arctan2(y - by, x - bx); inside = r < bolt; k = np.clip(-((x - bx) * .5 + (y - by) * .8) / bolt, -1, 1); c = mix(c, c * .2, (np.exp(-((r - bolt) / 2.2) ** 2) * .95)[..., None]); b = shade(tone * .4 + k * 3.4 * step(0, bolt, r) + .4, *STEEL, 1); slot = (np.abs((x - bx) * .8 + (y - by) * .6) < 1.1) & (r < bolt * .72); b[slot] *= .22; c = np.where(inside[..., None], b, c)
    if glow: c = mix(c, np.array(glow, float), (np.exp(-((d - rim - 1) / 1.6) ** 2) * .95 + np.exp(-np.maximum(0, d - rim) / 11) * .38)[..., None])
    c = line(0, 1.6, (4, 4, 6), 1); a = np.clip(d + .5, 0, 1)
    if hollow: a = a * np.clip(1 - step(rim + 1, rim + 16, d) * 1, 0, 1); [a.__setitem__(np.hypot(x - bx, y - by) < bolt + 3, 1) for bx, by in bolts]
    Image.fromarray(np.dstack([c, a * 255]).clip(0, 255).astype('uint8')).save(OUT / f'{name}.webp', quality=88, alpha_quality=100, method=6)
def corners(w, h, m, *skip): return [p for i, p in enumerate(((m, m), (w - m, m), (w - m, h - m), (m, h - m))) if i not in skip]
if __name__ == '__main__':
    plate('steel-panel', 320, 320, 56, 13, GRAPHITE, STEEL, corners(320, 320, 40, 0, 2) + [(64, 40), (256, 280)], 8, hollow=True)
    plate('steel-tile', 240, 160, 24, 5, GRAPHITE, STEEL, corners(240, 160, 17, 0, 2), 4)
    plate('steel-tile-on', 240, 160, 24, 5, ((20, 22, 27), (38, 42, 50), (80, 88, 100)), COPPER, corners(240, 160, 17, 0, 2), 4, glow=(255, 150, 90))
    plate('steel-tile-gold', 240, 160, 24, 5, GRAPHITE, ((92, 58, 14), (206, 146, 52), (255, 232, 160)), corners(240, 160, 17, 0, 2), 4)
    plate('steel-well', 240, 160, 24, 3, ((12, 12, 14), (22, 23, 26), (44, 44, 48)), ((18, 18, 20), (46, 45, 44), (92, 90, 86)))
    plate('steel-button', 240, 104, 26, 7, ((34, 35, 40), (62, 63, 70), (112, 112, 118)), STEEL, dome=.16)
    plate('steel-button-hot', 240, 104, 26, 7, COPPER, STEEL, dome=.18)
    t = brushed(512, 512, 90); s = shade(t, (21, 22, 25), (36, 37, 41), (70, 70, 74), .62); stain = step(1.1, 2.4, noise(512, 512, 16) + noise(512, 512, 3) * .35); s = mix(s, s * .72 + np.array([16, 7, 2]), stain[..., None] * .6)
    Image.fromarray(s.clip(0, 255).astype('uint8')).save(OUT / 'steel-plate.webp', quality=84, method=6)

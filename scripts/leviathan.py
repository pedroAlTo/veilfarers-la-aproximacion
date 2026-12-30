"""The Leviathan of Hydros Prime, its bubble of time and the currents of that sea, from the author's package («Hydros Espinas», already extracted; the one before it was «Hydros Umbra»). Nothing is painted here: the pieces are only reduced and put on one sheet.
Writes src/art/giants/leviathan.webp (one picture, only colour: draw/leviathan-show.js makes the rest), its place in src/art/pieces.json and src/data/leviathan-rig.js: where the pin of each piece is and how they hang from one another.
python3 -I scripts/leviathan.py <folder of the package>"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ROOT = Path(__file__).resolve().parent.parent; BOX = Path(sys.argv[1]); R = json.load(open(BOX / 'rig.json')); WIDE = 2300
# How much of each piece is kept: two pixels or more for each unit of the game, and never more than there are.
def keep(n):
    if n.endswith('-luz'): return keep(n[:-4]) if n.startswith('cabeza') else .8
    if n in ('cabeza', 'mandibula'): return .75
    if n.endswith('-fondo'): return .42
    return .6 if n in ('hombro', 'antebrazo', 'garra') else 1
read = lambda n: Image.open(BOX / 'png' / f'{n}.png').convert('RGBA')
def small(im, k):  # with its transparency counted in, so that its edges do not get dark
    if k == 1: return im
    a = np.asarray(im, 'float32'); a = np.dstack([a[..., :3] * a[..., 3:] / 255, a[..., 3]]); w, h = round(im.width * k), round(im.height * k); q = np.dstack([np.asarray(Image.fromarray(a[..., i]).resize((w, h), Image.LANCZOS)) for i in range(4)]); al = np.maximum(q[..., 3:], 1e-3); return Image.fromarray(np.dstack([q[..., :3] * 255 / al, q[..., 3]]).clip(0, 255).astype('uint8'))
# Something that is only light: over black, as bright as it is opaque.
def light(a): top = a.max(2, keepdims=True); return Image.fromarray(np.dstack([np.where(top > 1, a / np.maximum(top, 1) * 255, 0), top]).clip(0, 255).astype('uint8'))
# The bubble: what is dark in its glass lets see through.
def bubble():
    a = np.asarray(small(read('negra'), 250 / 1254), 'float32'); lum = a[..., :3].max(2) / 255; h, w = lum.shape; y, x = np.mgrid[:h, :w]; r = np.hypot(x - w / 2, y - h / 2) / (w * .478); rim = np.clip((r - .8) / .2, 0, 1) ** 2; a[..., 3] *= np.clip(lum * 1.25 + rim * .4, .1, 1); return Image.fromarray(a.clip(0, 255).astype('uint8'))
# The current, laid straight: each column goes to the middle by its own weight, and then its ends fade.
def flow():
    a = np.asarray(read('corriente'), 'float32'); c = a[..., :3] * a[..., 3:] / 255; c[a[..., 3] < 40] = 0; c = np.maximum(c - 46, 0) * 1.3; h, w = c.shape[:2]; lum = c.sum(2) ** 1.5; ys = np.arange(h)[:, None]; mid = (lum * ys).sum(0) / np.maximum(lum.sum(0), 1); n = 121; mid = np.convolve(np.pad(mid, n // 2, 'edge'), np.ones(n) / n, 'valid'); half = 150; out = np.zeros((half * 2, w, 3), 'float32')
    for x in range(w): y0 = int(round(mid[x])) - half; s = slice(max(0, y0), min(h, y0 + half * 2)); out[s.start - y0:s.stop - y0, x] = c[s, x]
    v = np.abs(np.arange(half * 2) - half) / half; u = np.minimum(np.arange(w), np.arange(w)[::-1]) / (w * .16); out *= (np.clip((1 - v) * 2.6, 0, 1)[:, None] * np.clip(u, 0, 1) ** 1.5)[..., None]; return light(np.asarray(Image.fromarray(out.clip(0, 255).astype('uint8')).resize((w, half * 2), Image.LANCZOS), 'float32'))
# What falls from its ceiling: tips of the author's own reef, broken off. Where each one is in its piece, and its outline, in parts of that box.
ROCKS = [('ostiones', (330, 380, 610, 760), [(.05, .1), (.2, .0), (.42, .09), (.6, .0), (.86, .08), (1, .22), (.8, .5), (.7, 1), (.4, 1), (.2, .6)]), ('colgante', (870, 250, 1210, 610), [(.0, .24), (.2, .12), (.42, .2), (.62, .05), (.86, .1), (.9, .4), (.7, .62), (.68, 1), (.42, 1), (.2, .6)]), ('ostiones', (1370, 90, 1640, 340), [(.0, .3), (.18, .06), (.4, .16), (.62, .0), (.9, .12), (1, .45), (.7, 1), (.4, 1), (.16, .66)]),
         ('gorgonia', (440, 200, 800, 520), [(.0, .55), (.2, .3), (.44, .22), (.7, .0), (1, .0), (.86, .4), (.96, .72), (.7, .96), (.4, .84), (.18, .98)]), ('cirripedos', (560, 60, 860, 340), [(.05, .3), (.3, .1), (.5, .2), (.8, .0), (1, .3), (.88, .6), (.62, .74), (.4, 1), (.2, .8)])]
def rocks():
    out = {}
    for i, (n, box, line) in enumerate(ROCKS):
        im = Image.open(ROOT / f'src/art/stages/11/{n}.webp').convert('RGBA').crop(box); w, h = im.size; m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).polygon([(x * w, y * h) for x, y in line], fill=255); deep = np.asarray(m.filter(ImageFilter.GaussianBlur(9)), 'float32') / 255; a = np.asarray(im, 'float32').copy(); a[..., :3] *= np.clip((deep - .5) * 2.4 + .25, .25, 1)[..., None]; a[..., 3] *= np.asarray(m.filter(ImageFilter.GaussianBlur(.8)), 'float32') / 255
        im = Image.fromarray(a.clip(0, 255).astype('uint8')); im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 30 else 0).getbbox()); out[f'roca{i}'] = small(im, min(1, 180 / max(im.size)))
    return out
def main():
    names = R['groups']['leviathan']; art = {n: small(read(n), keep(n)) for n in names}; pins = {n: [round(v * keep(n), 1) for v in R['art'][n]['pivot']] + [round(1 / keep(n), 4)] for n in names}
    # The lit spines: only the part of the picture that has something, with its pin where it was.
    for n in names:
        if n.endswith('-luz'): x, y, u, v = art[n].getchannel('A').point(lambda v: 255 if v > 5 else 0).getbbox(); art[n] = art[n].crop((x, y, u, v)); pins[n][:2] = [round(pins[n][0] - x, 1), round(pins[n][1] - y, 1)]
    art['burbuja'] = bubble(); art['corriente'] = flow(); art.update(rocks())
    x = y = row = 0; where = {}
    for n in sorted(art, key=lambda n: -art[n].height):
        w, h = art[n].size
        if x + w > WIDE: x = 0; y += row + 4; row = 0
        where[n] = [x, y, w, h]; x += w + 4; row = max(row, h)
    big = Image.new('RGBA', (WIDE, y + row))
    for n, (px, py, _, _) in where.items(): big.paste(art[n], (px, py))
    big.save(ROOT / 'src/art/giants/leviathan.webp', quality=90, alpha_quality=96, method=5); at = ROOT / 'src/art/pieces.json'; all = json.load(open(at)); all['giants/leviathan'] = where; json.dump(all, open(at, 'w'), indent=0, separators=(',', ':'))
    first = min(v['delay'] for v in R['emission'].values()); span = max(v['delay'] for v in R['emission'].values()) - first
    chain = lambda k: [[p['id'], *p['at']] for p in R['chains'][k]]; J = lambda v: json.dumps(v, separators=(',', ':'))
    open(ROOT / 'src/data/leviathan-rig.js', 'w', encoding='utf-8').write(f"""// Written by scripts/leviathan.py from the author's package: how the Leviathan is put together, in the pixels of its sheet.
// `pins`: of each piece, where its pin is, in its own picture, and how much that picture was reduced. `body`, `near`, `far`: the pieces in their order, each with the place of its pin. `local`: where the head and the two arms are pinned, and their scale. `eye`: in the picture of the head before it was reduced, as `skull`, its pin. `opening`, `rest`: how much the skull and the jaw turn when it opens its mouth. `spines`: of each piece that lights up, when, from 0 (the tail) to 1 (the crown), and where it shines the most: x and y from its pin, and how far.
export const LEVIATHAN_RIG = {{
  pins: {J(pins)},
  body: {J(chain('body'))}, near: {J(chain('near'))}, far: {J(chain('far'))},
  local: {J({k: R['local'][k] for k in ('head', 'near', 'far')})}, eye: {J(R['eye'][:2])}, skull: {J(R['art']['cabeza']['pivot'])}, opening: {J(R['opening'])}, rest: {R['rest']},
  spines: {J({k: [round((v['delay'] - first) / span, 3), *[[round(x - R['art'][k]['pivot'][0]), round(y - R['art'][k]['pivot'][1]), r] for x, y, r in v['peak']]] for k, v in R['emission'].items()})},
}};
"""); print(big.size, (ROOT / 'src/art/giants/leviathan.webp').stat().st_size)
if __name__ == '__main__': main()

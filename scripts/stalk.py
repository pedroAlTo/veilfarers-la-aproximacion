"""The connector of the honeycomb stage, from the author's «conector.psd» (art/conector): one picture for each piece, that the game turns.
Writes src/art/giants/stalk.webp, and the same in the colours of the flesh and of the lava stages (SKINS: stalk-flesh, stalk-lava), their place in src/art/pieces.json and src/data/stalk-frames.js, with the point each piece turns on, in pixels of its picture.
Those points are measured in the author's own mounted example: `to` is where the next piece begins. Nothing is made larger or smaller here."""
import json
import numpy as np
from PIL import Image
import cut
ROOT = cut.ROOT
PIECES = {'base': ('base', [319, 81]), 'link': ('eslabon', [175, 175], [172, 55]), 'ball': ('bola', [96, 94]), 'dome': ('cupula', [133, 104]), 'spike': ('punta', [161, 490]), 'back': ('reverso', [62, -10])}
def ramp(v, stops): return np.dstack([np.interp(v, [s[0] for s in stops], [s[1][k] for s in stops]) for k in range(3)])
# For each skin, the colours of the shell and of the bright spike, from dark to light, and how much it shines.
SKINS = {'': None,
  '-flesh': ([(0, (14, 2, 6)), (.2, (74, 10, 20)), (.42, (150, 26, 34)), (.65, (206, 72, 62)), (1, (255, 196, 160))], [(0, (52, 16, 14)), (.3, (138, 78, 48)), (.6, (214, 170, 112)), (1, (255, 246, 218))], .16),
  '-lava': ([(0, (6, 4, 5)), (.2, (34, 25, 26)), (.42, (74, 54, 50)), (.6, (128, 84, 66)), (1, (255, 180, 110))], [(0, (70, 8, 0)), (.3, (200, 40, 4)), (.6, (255, 118, 14)), (1, (255, 236, 150))], .8)}
def main():
    for skin, look in SKINS.items(): make(skin, look)
def make(skin, look):
    art, frames = {}, {}
    for id, (file, at, *to) in PIECES.items():
        a = np.asarray(Image.open(ROOT / f'art/conector/{file}.png').convert('RGBA'), 'float32').copy(); al = a[..., 3]; al[al < 6] = 0; c = a[..., :3]
        top = c.max(2); sat = top - c.min(2); hot = np.clip((top - 165) / 80, 0, 1) * np.clip((sat - 100) / 80, 0, 1)
        shine = .5
        if look: lum = (c @ np.array([.3, .59, .11], 'float32')) / 255; warm = np.clip((c[..., 0] - c[..., 2] - 70) / 70, 0, 1) * np.clip((top - 110) / 70, 0, 1); warm = warm[..., None]; c = ramp(np.clip(lum * 1.15, 0, 1), look[0]) * (1 - warm) + ramp(lum, look[1]) * warm; hot = np.maximum(hot, warm[..., 0] * .5); shine = look[2]
        art[id] = np.dstack([c, al, c * hot[..., None] * al[..., None] / 255 * shine]).astype('float32'); frames[id] = {'w': a.shape[1], 'h': a.shape[0], 'at': at, **({'to': to[0]} if to else {})}
    where = json.load(open(ROOT / 'src/art/pieces.json')); where['giants/stalk' + skin] = cut.pack('giants/stalk' + skin, list(art), art); json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
    if not skin: open(ROOT / 'src/data/stalk-frames.js', 'w').write("// Written by scripts/stalk.py from the author's connector: size of each piece, the point it turns on and, in the link, where the next piece begins, in pixels.\nexport const STALK_PIECES = {\n" + ''.join(f"  {k}: {json.dumps(v, separators=(',', ':'))},\n" for k, v in frames.items()) + '};\n')
if __name__ == '__main__': main()

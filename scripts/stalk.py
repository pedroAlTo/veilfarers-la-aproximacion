"""The connector of the honeycomb stage, from the author's «conector.psd» (art/conector): one picture for each piece, that the game turns.
Writes src/art/giants/stalk.webp, its place in src/art/pieces.json and src/data/stalk-frames.js, with the point each piece turns on, in pixels of its picture.
Those points are measured in the author's own mounted example: `to` is where the next piece begins. Nothing is made larger or smaller here."""
import json
import numpy as np
from PIL import Image
import cut
ROOT = cut.ROOT
PIECES = {'base': ('base', [319, 81]), 'link': ('eslabon', [175, 175], [172, 55]), 'ball': ('bola', [96, 94]), 'dome': ('cupula', [133, 104]), 'spike': ('punta', [161, 490]), 'back': ('reverso', [62, -10])}
def main():
    art, frames = {}, {}
    for id, (file, at, *to) in PIECES.items():
        a = np.asarray(Image.open(ROOT / f'art/conector/{file}.png').convert('RGBA'), 'float32').copy(); al = a[..., 3]; al[al < 6] = 0; c = a[..., :3]
        top = c.max(2); sat = top - c.min(2); hot = np.clip((top - 165) / 80, 0, 1) * np.clip((sat - 100) / 80, 0, 1)
        art[id] = np.dstack([c, al, c * hot[..., None] * al[..., None] / 255 * .5]).astype('float32'); frames[id] = {'w': a.shape[1], 'h': a.shape[0], 'at': at, **({'to': to[0]} if to else {})}
    where = json.load(open(ROOT / 'src/art/pieces.json')); where['giants/stalk'] = cut.pack('giants/stalk', list(art), art); json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
    open(ROOT / 'src/data/stalk-frames.js', 'w').write("// Written by scripts/stalk.py from the author's connector: size of each piece, the point it turns on and, in the link, where the next piece begins, in pixels.\nexport const STALK_PIECES = {\n" + ''.join(f"  {k}: {json.dumps(v, separators=(',', ':'))},\n" for k, v in frames.items()) + '};\n')
if __name__ == '__main__': main()

"""The laser cannons of the normal maps: those of the side-scrolling stages (src/art/stages), of the same drawings, only reduced to the size they have there. Nothing is painted here.
Writes src/art/giants/cannons.webp and its place in src/art/pieces.json. python3 scripts/cannons.py"""
import json
import numpy as np
from PIL import Image
import cut
ROOT = cut.ROOT; K = .4 # of the drawings of the stages: three pixels for each one of the screen, at most
# What is left there of the old sets has the tint of the new pieces, as in src/draw/pictures.js (TINT).
TINT = {'01': (.94, .92, .9), '09': (.84, 1, 1), '12': (.98, .92, .92)}
def piece(art, name, k=K):
    im = Image.open(ROOT / f'src/art/stages/{art}/{name}.webp').convert('RGBA'); a = np.asarray(im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS), 'float32').copy(); a[..., :3] *= TINT.get(art, (1, 1, 1))
    c, al = a[..., :3], a[..., 3:] / 255; lum = (c @ np.array([.3, .59, .11], 'float32'))[..., None] / 255; vivid = (c.max(2) - c.min(2))[..., None] / 255; hot = np.clip((lum - .5) / .4, 0, 1) * np.clip((vivid - .25) / .3, 0, 1)
    return np.dstack([a, c * (.05 + .75 * hot) * al]).astype('float32')
def main():
    art = {f'{name}{n:02d}': piece(f'{n:02d}', name) for n in range(1, 13) for name in ('base', 'barrel')}
    art.update({f'{name}03': piece('03', name, .08) for name in ('iris', 'pupil', 'lid')})
    where = json.load(open(ROOT / 'src/art/pieces.json')); where['giants/cannons'] = cut.pack('giants/cannons', list(art), art); json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
if __name__ == '__main__': main()

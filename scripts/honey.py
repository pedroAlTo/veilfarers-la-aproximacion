"""What the Hive Queen brings: the author's kits «Lluvia de miel» and «Abejas» (four bees, four pictures of flight each). Reads art/miel and art/abejas and writes src/art/giants/honey.webp, its place in src/art/pieces.json
and src/data/honey-frames.js, with the pivot of each piece and the radius of its bulb, in pixels of its picture. Only the empty border is taken away."""
import json
import numpy as np
from PIL import Image
import cut
ROOT = cut.ROOT
def main():
    art, frames = {}, {}
    for f in json.load(open(ROOT / 'art/miel/miel.json'))['frames']:
        im = Image.open(ROOT / 'art/miel' / f['file'].split('/')[-1]).convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').point(lambda v: 255 if v > 5 else 0).getbbox(); a = np.asarray(im.crop((x0, y0, x1, y1)), 'float32').copy()
        al = a[..., 3]; al[al < 6] = 0; c = a[..., :3]; top = c.max(2); sat = top - c.min(2); hot = np.clip((top - 150) / 80, 0, 1) * np.clip((sat - 90) / 80, 0, 1)
        art[f['id']] = np.dstack([c, al, c * hot[..., None] * al[..., None] / 255 * .55]).astype('float32'); frames[f['id']] = {'w': x1 - x0, 'h': y1 - y0, 'at': [f['pivot'][0] - x0, f['pivot'][1] - y0], 'r': f['radius']}
    sheet = Image.open(ROOT / 'art/abejas/abejas-128.png').convert('RGBA'); book = next(a for a in json.load(open(ROOT / 'art/abejas/abejas.json'))['atlases'] if a['size'] == 128)
    for f in book['frames']:
        for n, (x, y, w, h) in enumerate(f['rects']):
            im = sheet.crop((x, y, x + w, y + h)); x0, y0, x1, y1 = im.getbbox(); a = np.asarray(im.crop((x0, y0, x1, y1)), 'float32'); id = f"{f['id']}{n}"
            art[id] = np.dstack([a, a[..., :3] * a[..., 3:] / 255 * .04]).astype('float32'); frames[id] = {'w': x1 - x0, 'h': y1 - y0, 'at': [book['anchor'][0] - x0, book['anchor'][1] - y0], 'r': 30}
    where = json.load(open(ROOT / 'src/art/pieces.json')); where['giants/honey'] = cut.pack('giants/honey', list(art), art); json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
    open(ROOT / 'src/data/honey-frames.js', 'w').write("// Written by scripts/honey.py from the author's kit: size, pivot and radius of the bulb of each piece, in pixels of its picture.\nexport const HONEY = {\n" + ''.join(f"  {k}: {json.dumps(v, separators=(',', ':'))},\n" for k, v in frames.items()) + '};\n')
if __name__ == '__main__': main()

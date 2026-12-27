"""The teeth of the flesh stage, from the author's two pictures (art/diente): a long one and a short one. Only the bone is used: the ground hides where it begins, as the author asked.
Writes src/art/giants/tooth.webp, its place in src/art/pieces.json and src/data/tooth-frames.js. Needs scipy. `at`: the tip, and the middle of its lower end. `rows`: from where to where it is solid, in 24 strips from the tip down."""
import json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
import cut
from spine import soft
ROOT = cut.ROOT; SCALE = .5; CUTS = [('largo.jpg', 1690), ('corto.jpg', 1400)]
def main():
    art, frames = {}, {}
    for i, (name, end) in enumerate(CUTS):
        a = np.asarray(Image.open(ROOT / 'art/diente' / name).convert('RGB'), 'float32').copy(); line = nd.binary_closing(255 - a.min(2) > 60, iterations=2); line[end - 1:end + 1] |= nd.binary_fill_holes(line)[end - 1:end + 1]; m = line.copy(); m[end:] = False
        ys = np.arange(end); row = m[end - 1]; xs = np.where(row)[0]; m[end - 1, xs.min():xs.max() + 1] = True; m = nd.binary_fill_holes(m); lab, n = nd.label(m); m = lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1))); c, al = soft(a, m)
        ys, xs = np.where(m); x0, y0, x1, y1 = xs.min() - 1, ys.min() - 1, xs.max() + 2, ys.max() + 1; pre = np.dstack([c * al[..., None] / 255, al])[y0:y1, x0:x1]; w, h = round((x1 - x0) * SCALE), round((y1 - y0) * SCALE)
        out = np.dstack([np.asarray(Image.fromarray(pre[..., q]).resize((w, h), Image.LANCZOS), 'float32') for q in range(4)]).clip(0, 255); al = out[..., 3:]; c = np.where(al > 0, out[..., :3] * 255 / np.maximum(al, 1), 0).clip(0, 255); al = np.where(al < 6, 0, al)
        # Its glow is only a hint of its own light tone, so that it is seen against the dark flesh.
        lum = (c @ np.array([.3, .59, .11], 'float32'))[..., None] / 255; art[f'tooth{i}'] = np.dstack([c, al, c * np.clip(lum - .5, 0, 1) * .16 * al / 255]).astype('float32')
        foot = np.where(al[-3, :, 0] > 120)[0]; mid = int((foot.min() + foot.max()) / 2); rows = []
        for q in range(24): s = (al[int(h * q / 24):max(int(h * q / 24) + 1, int(h * (q + 1) / 24)), :, 0] > 120).mean(0) > .5; at = np.where(s)[0]; at = at if len(at) else np.where(al[int(h * q / 24):int(h * (q + 1) / 24) + 1, :, 0].max(0) > 60)[0]; rows.append([int(at.min()) - mid, int(at.max()) + 1 - mid])
        frames[f'tooth{i}'] = {'w': w, 'h': h, 'at': [mid, 0], 'long': h, 'rows': rows}
    where = json.load(open(ROOT / 'src/art/pieces.json')); where['giants/tooth'] = cut.pack('giants/tooth', list(art), art); json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
    open(ROOT / 'src/data/tooth-frames.js', 'w').write("// Written by scripts/tooth.py from the author's teeth, in pixels: size, tip, length and solid strips from the tip down.\nexport const TEETH = {\n" + ''.join(f"  {k}: {json.dumps(v, separators=(',', ':'))},\n" for k, v in frames.items()) + '};\n')
if __name__ == '__main__': main()

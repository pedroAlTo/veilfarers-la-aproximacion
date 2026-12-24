"""Cuts out of the author's sheet with the phases of the Titan the two arms it whips with. Nothing is painted here.
Three pictures in one, as in the other sheets: the drawing, the direction of its surface and what shines in it.
python3 scripts/titan_arms.py"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
ROOT = Path(__file__).resolve().parent.parent
def lift(box):  # out of the author's sheet with the phases of the Titan: what joins the edge with the colour of the page is not drawing
    p = np.asarray(Image.open(ROOT / 'art/sheets/titan-fases.webp').convert('RGB').crop(box)).astype(float); h, w = p.shape[:2]; page = np.median(np.concatenate([p[0], p[-1], p[:, 0], p[:, -1]]), 0); far = np.abs(p - page).max(-1); out = np.zeros((h, w), bool); todo = [(y, x) for y in range(h) for x in (0, w - 1)] + [(y, x) for x in range(w) for y in (0, h - 1)]
    while todo:
        y, x = todo.pop()
        if 0 <= y < h and 0 <= x < w and not out[y, x] and far[y, x] < 20: out[y, x] = True; todo += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
    al = np.asarray(Image.fromarray((~out * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.6))).astype(float)[..., None]; flat = np.zeros((h, w, 3)) + [128, 128, 255]; return [np.dstack([p, al]), np.dstack([flat, al]), np.dstack([p * 0, al])]
made = {'whip': lift((418, 452, 606, 502)), 'whipcurl': lift((596, 452, 736, 562))}; where = {}; x = 0
for k, p in made.items(): h, w = p[0].shape[:2]; where[k] = [x, 0, w, h]; x += w + 4
H = max(v[3] for v in where.values()); sheet = Image.new('RGBA', (x, H * 3))
for k, p in made.items():
    for i in range(3): sheet.paste(Image.fromarray(p[i].astype(np.uint8), 'RGBA'), (where[k][0], H * i))
sheet.save(ROOT / 'src/art/sheets/titan-arms.webp', quality=92, method=5, exact=True); f = ROOT / 'src/art/pieces.json'; text = json.loads(f.read_text()); text.pop('sheets/lane-pieces', None); text['sheets/titan-arms'] = where; f.write_text(json.dumps(text, indent=0, separators=(',', ':')) + '\n')

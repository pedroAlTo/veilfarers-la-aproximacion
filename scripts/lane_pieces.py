"""Cuts out of the author's pack (VeilFarers-Fases) the constructs that move in the side-scrolling stages: the bodies of four
bosses and what comes out of the floor and the ceiling. Nothing is painted here. Three pictures in one, as in the other sheets:
the drawing, the direction of its surface and what shines in it; and in src/data/lane-solid.js, the shape of what moves.
python3 -I scripts/lane_pieces.py <folder of the pack>"""
import base64, json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
ROOT = Path(__file__).resolve().parent.parent; pack = Path(sys.argv[1]); N = 48
BODIES = {'gorger': ('03', 4), 'mandible': ('09', 4), 'shellback': ('11', 2), 'crucible': ('06', 3)}; MOVING = {'fangs': ('03', 1), 'thorn': ('03', 3), 'scythe': ('09', 2), 'spear': ('06', 4), 'coral': ('11', 4)}
def cut(n, k, flip):
    i = Image.open(next(pack.glob(n + '-*')) / 'piezas' / f'extra-{k}.png').convert('RGBA'); i = i.crop(i.getchannel('A').point(lambda v: 255 * (v > 20)).getbbox()); i = i.transpose(Image.FLIP_LEFT_RIGHT) if flip else i
    p = np.asarray(i).astype(float); c, al = p[..., :3], p[..., 3:]; hi, lo = c.max(-1), c.min(-1); g = np.clip((hi - 185) / 50, 0, 1) * np.clip((hi - lo - 90) / 60, 0, 1)
    z = np.asarray(Image.fromarray((hi * al[..., 0] / 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2))).astype(float) * .06; gy, gx = np.gradient(z); v = np.stack([-gx, -gy, np.ones_like(z)], -1); v /= np.linalg.norm(v, axis=-1, keepdims=True)
    return [np.dstack([c, al]), np.dstack([(v * .5 + .5) * 255, al]), np.dstack([c * g[..., None], al])]
def lift(box):  # out of the author's sheet with the phases of the Titan: what joins the edge with the colour of the page is not drawing
    p = np.asarray(Image.open(ROOT / 'art/sheets/titan-fases.webp').convert('RGB').crop(box)).astype(float); h, w = p.shape[:2]; page = np.median(np.concatenate([p[0], p[-1], p[:, 0], p[:, -1]]), 0); far = np.abs(p - page).max(-1); out = np.zeros((h, w), bool); todo = [(y, x) for y in range(h) for x in (0, w - 1)] + [(y, x) for x in range(w) for y in (0, h - 1)]
    while todo:
        y, x = todo.pop()
        if 0 <= y < h and 0 <= x < w and not out[y, x] and far[y, x] < 20: out[y, x] = True; todo += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
    al = np.asarray(Image.fromarray((~out * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.6))).astype(float)[..., None]; flat = np.zeros((h, w, 3)) + [128, 128, 255]; return [np.dstack([p, al]), np.dstack([flat, al]), np.dstack([p * 0, al])]
made = {k: cut(*v, True) for k, v in BODIES.items()} | {k: cut(*v, False) for k, v in MOVING.items()} | {'whip': lift((418, 452, 606, 502)), 'whipcurl': lift((596, 452, 736, 562))}; W = 1240; x = y = row = 0; where = {}
for k, p in made.items():
    h, w = p[0].shape[:2]
    if x + w > W: x, y, row = 0, y + row + 4, 0
    where[k] = [x, y, w, h]; x += w + 4; row = max(row, h)
H = y + row; sheet = Image.new('RGBA', (W, H * 3))
for k, p in made.items():
    for i in range(3): sheet.paste(Image.fromarray(p[i].astype(np.uint8), 'RGBA'), (where[k][0], where[k][1] + H * i))
sheet.save(ROOT / 'src/art/sheets/lane-pieces.webp', quality=92, method=5, exact=True)
f = ROOT / 'src/art/pieces.json'; text = json.loads(f.read_text()); text.pop('sheets/lane-bosses', None); text['sheets/lane-pieces'] = where
column = next((n, o['column']) for n, o in text.items() if 'column' in o); s = Image.open(ROOT / f'src/art/{column[0]}.webp').convert('RGBA'); a, b, w, h = column[1]; piston = s.crop((a, b, a + w, b + h)).transpose(Image.FLIP_TOP_BOTTOM) # it hangs from the ceiling in the drawing
f.write_text(json.dumps(text, indent=0, separators=(',', ':')) + '\n'); out = '// The shape of what comes out of the ground in the side-scrolling stages, standing on the floor: width and height of the drawing, and 48 × 48 bits. Written by scripts/lane_pieces.py.\nexport const SHAPES = {\n'
for k, al in [(k, Image.fromarray(made[k][0][..., 3].astype(np.uint8))) for k in MOVING] + [('column', piston.getchannel('A'))]: out += f"  {k}: {{ w: {al.size[0]}, h: {al.size[1]}, bits: '{base64.b64encode(np.packbits(np.asarray(al.resize((N, N), Image.BOX)) > 120)).decode()}' }},\n"
(ROOT / 'src/data/lane-solid.js').write_text(out + '};\n'); print(where)

"""Brings the author's packages for two side-scrolling stages: «Colmena de ámbar» (VeilFarers-Colmena), place 09, and «Desguace orbital»
(VeilFarers-Scrap-V5) with its «Gancho articulado» (VeilFarers-Gancho), place 12. All of them already extracted, and the two SVG of the scrapyard
(eslabon, rodillo) as PNG of 160 × 160 beside them. Nothing is painted here: pictures are only cut, reduced and, the far ones, put in the shade that their viewers give them.
Writes src/art/stages/09 and 12 (what is left there of the old set is not touched) and src/data/strip-map.js: the stretches as the author left them and how far each piece comes out.
python3 -I scripts/yards.py <folder of the hive> <folder of the scrapyard>"""
import base64, json, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
ROOT = Path(__file__).resolve().parent.parent; hive, scrap = Path(sys.argv[1]), Path(sys.argv[2]); ART = ROOT / 'src/art/stages'
read = lambda f: Image.open(f).convert('RGBA')
# How much is left of their red, green and blue: under the light of the game, that is warm, they come out as they are in the viewers.
TINT = {'09': (.84, 1, 1), '12': (.93, .94, .98)}
def save(im, art, name, q=86):
    if im.mode == 'RGBA': *rgb, al = im.split(); im = Image.merge('RGBA', (*(c.point(lambda v, k=k: round(v * k)) for c, k in zip(rgb, TINT[art])), al))
    im.save(ART / art / f'{name}.webp', quality=q, alpha_quality=92, method=6)
# saturate() of CSS.
def saturate(a, s): m = np.array([[.213 + .787 * s, .715 - .715 * s, .072 - .072 * s], [.213 - .213 * s, .715 + .285 * s, .072 - .072 * s], [.213 - .213 * s, .715 - .715 * s, .072 + .928 * s]]); return np.clip(a @ m.T, 0, 255)
def veil(a, c, k): return a * (1 - k) + np.array(c, float) * k
def far(im, blur, s): return saturate(np.asarray(im.convert('RGB').filter(ImageFilter.GaussianBlur(blur)), float), s)
picture = lambda a: Image.fromarray(np.uint8(np.clip(a + .5, 0, 255)))
# The backdrops, as they are seen in the viewers: only the part that is ever shown.
def cave(): save(picture(veil(far(Image.open(hive / 'png/fondo.png'), 4, .47)[160:690, 110:], (10, 12, 32), .79)), '09', 'cielo', 90)
def docks():
    im = Image.open(scrap / 'png/0-muelles.png').convert('RGB'); a = far(im, .8, .79); k = 1261 / (1080 / 1086 * im.height); top = round(184 / k); a = a[top:top + round(1088 / k)]
    y = (np.arange(len(a)) + .5) * k; u = np.clip((y - 565) / 490, 0, 1); fade = np.where(u < .8, u / .8 * 192 / 255, 192 / 255 + (u - .8) / .2 * 63 / 255)[:, None, None]; tone = np.array([5, 19, 36], float); save(picture(veil(a * (1 - fade) + tone * fade, (4, 16, 30), .40)), '12', 'cielo', 90)
HIVE = {'techo0': 'reservas', 'techo1': 'celdas', 'techo2': 'incubadora', 'suelo0': 'abierto', 'suelo1': 'sellado', 'suelo2': 'balsa'}
YARD = {'techo0': '1-cizalla', 'techo1': '2-quilla', 'techo2': '5-carga', 'suelo0': '3-destructor', 'suelo1': '4-trituradora', 'suelo2': '6-motor'}
# Each piece is cut on both sides to fit in the next ones (STRIP and `taper`, in src/data and src/rules/strip.js). A tip that the cut would leave loose in the air is taken away.
BAND, FIT = 430, {'09': (1420, 399, 25, (34, 201), (280, 343, 399, 225, 215)), '12': (1296, 432, 0, (12, 122), (368, 398, 430, 290, 270))}
def whole(im, art, name):
    w, tall, out, (a, b), sizes = FIT[art]; gone = np.zeros((im.height, im.width), bool); side, sunk = name[0] == 's', 40 if (art, name) == ('12', 'techo1') else 0
    if (art, name) == ('12', 'suelo0'): return im # the great wreck is not cut
    for h in sizes:
        rows = h if art == '09' else tall; m = np.asarray(im.getchannel('A').resize((w, rows), Image.LANCZOS)) > 60; r = np.arange(rows); d = (h - out - r if side else r - out) if art == '09' else (h - r if side else h - tall - sunk + r); v = d / BAND
        t = (a + b * v + 12 * np.sin(13 * v) + 5 * np.sin(53 * v))[:, None]; x = np.arange(w)[None]; keep = m & (d >= 0)[:, None] & (x >= t) & (x <= w - t); held = lambda q: (lambda l: np.isin(l, np.setdiff1d(np.unique(l[(d >= 0) & (d < 6)]), [0])))(ndimage.label(q, np.ones((3, 3)))[0])
        loose = keep & ~held(keep) & held(m & (d >= 0)[:, None])
        if loose.any(): gone |= np.asarray(Image.fromarray(np.uint8(ndimage.binary_dilation(loose, iterations=3)) * 255).resize(im.size, Image.BILINEAR)) > 40
    if gone.any(): *rgb, al = im.split(); im = Image.merge('RGBA', (*rgb, Image.fromarray(np.where(gone, 0, np.asarray(al)).astype(np.uint8)))); print(art, name, 'loose pixels', int(gone.sum()))
    return im
jobs = [cave, docks]
for art, box, all_ in (('09', hive, HIVE), ('12', scrap, YARD)):
    for name, file in all_.items(): jobs.append(lambda art=art, box=box, name=name, file=file: save(whole(read(box / f'png/{file}.png'), art, name), art, name))
# Whatever is always seen much smaller is kept at the size that a screen of twice the detail needs.
SMALL = {'iman': ('7-iman', (480, 320)), 'cuchilla': ('cuchilla', (320, 320)), 'bala': ('bala', (320, 214)), 'recurso': ('recurso', (360, 180)), 'eslabon': ('eslabon', (76, 70)), 'rodillo': ('rodillo', (128, 128))}
for name, (file, size) in SMALL.items(): jobs.append(lambda name=name, file=file, size=size: save(read(scrap / f'png/{file}.png').resize(size, Image.LANCZOS), '12', name, 90))
# The hook. Its pieces are drawn between .05 and .25 of their size: here, at half (or less), with their pins moved as much.
CUT = {'soporte': .5, 'cabezal': .5, 'izquierda': .5, 'derecha': .5, 'eslabon': .3, 'canto': .2, 'frontal': .3}
for name, k in CUT.items():
    def claw(name=name, k=k): im = read(scrap / f'gancho/{name}.png'); save(im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS), '12', 'gancho-' + name, 90)
    jobs.append(claw)
with ThreadPoolExecutor(4) as pool: list(pool.map(lambda j: j(), jobs))

# How far each piece comes out of its edge, every 4 pixels of the viewer, in steps of 2: the outermost point of what is thick. Cables, masts and the ends of the spikes do not count.
def outline(file, side, w, h, thick=15):
    a = read(file).resize((w, h), Image.LANCZOS).getchannel('A').point(lambda v: 255 * (v > 138))
    m = np.pad(np.asarray(a) > 0, 30, mode='edge') # the edge of the screen and the neighbours hold it
    im = Image.fromarray(np.uint8(m) * 255).filter(ImageFilter.MinFilter(thick)).filter(ImageFilter.MaxFilter(thick)); m = np.asarray(im)[30:-30, 30:-30] > 0
    if side: m = m[::-1]
    far = np.where(m.any(0), h - np.argmax(m[::-1], axis=0), 0); cols = [int(far[i:i + 4].max()) for i in range(0, w, 4)]; return base64.b64encode(bytes(min(255, round(c / 2)) for c in cols)).decode()
def checked(rows, tops, floors):
    out = []
    for o in rows: assert o['ids'][0] in tops and o['ids'][1] in floors and all(isinstance(v, bool) for v in o['rev']) and all(v in (0, 1, 2) for v in o['size']); out.append([tops.index(o['ids'][0]), floors.index(o['ids'][1]), int(o['rev'][0]), int(o['rev'][1]), *o['size']])
    return out
places = [('09', hive, HIVE, 1420, 399, checked(json.loads((hive / 'Colmena.json').read_text())['tramos'], [1, 2, 5], [3, 4, 6])), ('12', scrap, YARD, 1296, 432, checked(json.loads((scrap / 'Scrap.json').read_text())['tramos'], [1, 2, 5], [3, 4, 6]))]
text = "// The stretches of «Colmena de ámbar» (09) and «Desguace orbital» (12), as the author left them: [ceiling, floor, mirrored, mirrored, size, size],\n// and how far each piece comes out of its edge: a byte every 4 pixels of the viewer, in steps of 2. Written by scripts/yards.py.\nexport const STRIPS = {\n"
for art, box, names, w, h, rows in places:
    text += f"  '{art}': {{\n    rows: {json.dumps(rows)},\n"
    for side, key in enumerate(('techo', 'suelo')): text += f"    {key}: [\n" + ''.join(f"      '{outline(box / f'png/{names[key + str(i)]}.png', side, w, h)}',\n" for i in range(3)) + "    ],\n"
    text += "  },\n"
(ROOT / 'src/data/strip-map.js').write_text(text + "};\n", encoding='utf-8')

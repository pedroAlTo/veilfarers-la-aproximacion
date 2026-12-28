"""Brings the author's packages for the four side-scrolling stages that are one drawing from end to end, in their second version: «Falla Glacial» (place 05),
«Forja solar» (06), «Colmena de ámbar» (09) and «Desguace orbital» (12), all of them already extracted. Nothing is painted here: pictures are only cut, reduced and faded
at both ends as their viewers do, so that each one goes into the next. Every piece keeps its proportion.
Writes the pictures in src/art/stages (what is left there of the old sets is not touched), src/data/strip-map.js (the stretches as the author left them, the size of each piece and
how far it comes out) and, in src/data/lane-solid.js, what comes out of the ground in the fight with the bosses of 05 and 06.
python3 -I scripts/yards.py <folder of the ice> <folder of the forge> <folder of the hive> <folder of the scrapyard>"""
import base64, json, re, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ROOT = Path(__file__).resolve().parent.parent; ice, forge, hive, scrap = map(Path, sys.argv[1:5]); ART = ROOT / 'src/art/stages'; DATA = ROOT / 'src/data'; BAND = 548
read = lambda f: Image.open(f).convert('RGBA')
# How much is left of the red, green and blue of the backdrops: under the light of the game they come out as they are in the viewers.
SKY = {'05': (1.2, 1.2, 1.16), '06': (1.08, 1.1, 1.08), '09': (1.22, 1.12, 1.1), '12': (1.24, 1.08, 1.04)}
def save(im, art, name, q=86):
    *rgb, al = im.convert('RGBA').split(); rgb = [c.point(lambda v, k=k: min(255, round(v * k))) for c, k in zip(rgb, SKY[art] if name == 'cielo' else (1, 1, 1))]; im = Image.merge('RGB', rgb) if al.getextrema()[0] == 255 else Image.merge('RGBA', (*rgb, al)); im.save(ART / art / f'{name}.webp', quality=q, alpha_quality=92, method=6)
def shade(im, keep): # what is left of its alpha
    *rgb, al = im.split(); return Image.merge('RGBA', (*rgb, Image.fromarray(np.uint8(np.clip(np.asarray(al, float) * keep + .5, 0, 255)))))
def ends(im, wide, blend, below=0): # the fade of both ends, over `blend` pixels of the viewer; `below`: only from that height of the piece on
    k = wide / im.width; x = (np.arange(im.width) + .5) * k; m = np.clip(np.minimum(x, wide - x) / blend, 0, 1)[None].repeat(im.height, 0); m[:round(below / k)] = 1; return shade(im, m)
# ── What each package says of its pieces ── [name here, file, wide, sizes]
def packed(box, tops, floors): t = json.loads((box / 'tramos.json').read_text()); w, h = t['widths'], t['heights']; assert all(isinstance(w[i], int) and len(h[i]) == 3 for i in tops + floors); return t, w, h
SETS = {}
# The scrapyard, the forge and the hive: numbers of `tramos.json`; `soft`: how much of the ends fades.
def kit(art, box, tops, floors, names, soft):
    t, w, h = packed(box, tops, floors); rows = []
    for o in t['tramos']: assert o['ids'][0] in tops and o['ids'][1] in floors and all(isinstance(v, bool) for v in o['rev']) and all(v in (0, 1, 2) for v in o['size']); rows.append([tops.index(o['ids'][0]), floors.index(o['ids'][1]), *map(int, o['rev']), *o['size']])
    SETS[art] = {'box': box, 'rows': rows, 'sides': [[(names[i], Path(t['archivos'][str(i)]).name, w[i], h[i], soft(i)) for i in ids] for ids in (tops, floors)]}
kit('06', forge, [1, 3, 5, 7, 9], [2, 4, 6, 8, 10], {1: 'colmillo', 2: 'horno', 3: 'inyector', 4: 'cuchilla', 5: 'fallas', 6: 'conductos', 7: 'crisol', 8: 'anillo', 9: 'gruta', 10: 'colada'}, lambda i: 65 if i == 4 else 34 if i == 2 else 52)
kit('09', hive, [1, 2, 5], [3, 4, 6], {1: 'reserva', 2: 'celdas', 3: 'aguijones', 4: 'cascada', 5: 'incubadora', 6: 'balsa'}, lambda i: 51)
kit('12', scrap, [1, 2, 5, 9], [3, 4, 6, 8], {1: 'prensa', 2: 'quilla', 3: 'destructor', 4: 'trituradora', 5: 'carga', 6: 'propulsor', 8: 'despiece', 9: 'carril'}, lambda i: 6 if i in (3, 6, 8) else 0)
# The ice: its viewer has the sizes in its own text (`byID`, `D`).
def cold():
    tops, floors = [3, 1, 5, 7], [4, 2, 6, 8]; names = {1: 'cascada', 2: 'serac', 3: 'boveda', 4: 'cornisa', 5: 'galeria', 6: 'sondeo', 7: 'bloque', 8: 'fosil'}; t = json.loads((ice / 'tramos.json').read_text()); text = (ice / 'visor.js').read_text(encoding='utf-8')
    sizes = {int(i): [int(v) for v in q.split(',')] for i, q in re.findall(r'(\d):\[(\d+,\d+,\d+)\]', re.search(r'const byID=\{(.*?)\}\n', text).group(1))}; wide = int(re.search(r'\bD=(\d+)', text).group(1)); rows = []
    for o in t['tramos']: rows.append([tops.index(o['ids'][0]), floors.index(o['ids'][1]), *(int(bool(v)) for v in o['espejo']), *(int(v) for v in o['altura'])]); assert set(rows[-1][4:]) <= {0, 1, 2}
    SETS['05'] = {'box': ice, 'rows': rows, 'sides': [[(names[i], Path(t['archivos'][str(i)]).name, wide, sizes[i], i) for i in ids] for ids in (tops, floors)]}
cold()
# ── The pieces, as each viewer cuts them ──
# The ice: a wavy cut that goes farther in where the piece comes farther out, and then a short fade.
def frozen(im, wide, size, floor, n):
    T = 544; k = wide / im.width; y = np.arange(im.height) * k; y = T - size + y if floor else size - im.height * k + y; v = np.clip((T - y if floor else y) / T, 0, 1); x = ((np.arange(im.width) + .5) * k)[None]
    edge = lambda r: (4 + v * (18 if n == 5 else 86) + 4 * np.sin(v * 28 + r) + 1.5 * np.sin(81 * v))[:, None]; m = np.clip(np.minimum(x, wide - x) / (wide * .0515), 0, 1) * (x >= edge(0)) * (x <= wide - edge(1)); return shade(im, m)
# The hive: without the drop that hangs from the reserve, that its author takes away to let it fall.
def dropless(im):
    d = im.width; m = Image.new('L', im.size, 0); q = [(0, 0), (d, 0), (d, d * .395), (d * .334, d * .395)]; q += [((1 - u) ** 2 * d * .334 + 2 * u * (1 - u) * d * .317 + u * u * d * .30, (1 - u) ** 2 * d * .395 + 2 * u * (1 - u) * d * .434 + u * u * d * .395) for u in np.linspace(0, 1, 24)]; ImageDraw.Draw(m).polygon([*q, (0, d * .395)], fill=255); return shade(im, np.asarray(m) / 255)
def cut(art, piece, floor):
    name, file, wide, sizes, more = piece; im = read(SETS[art]['box'] / 'png' / file)
    if art == '05': return frozen(im, wide, sizes[1], floor, more)
    if name == 'reserva': im = dropless(im)
    return ends(im, wide, more, sizes[0] - 110 if name == 'cuchilla' else 0) if more else im
# How far a piece is from being seen whole: at every 4 pixels, how much of it is empty from its free side on, in steps of 2. Only what is thick counts: cables, masts and the ends of the spikes do not.
def blank(im, wide, floor, thick=15):
    h = round(im.height * wide / im.width); a = np.asarray(im.resize((wide, h), Image.LANCZOS).getchannel('A')) > 138; a = a if floor else a[::-1]; m = np.vstack([np.pad(a, ((30, 0), (30, 30)), mode='edge'), np.ones((30, wide + 60), bool)]); m[:30] = False
    m = np.asarray(Image.fromarray(np.uint8(m) * 255).filter(ImageFilter.MinFilter(thick)).filter(ImageFilter.MaxFilter(thick)))[30:-30, 30:-30] > 0; far = np.where(m.any(0), np.argmax(m, axis=0), 9999)
    out = [min(255, round(int(far[i:i + 4].min()) / 2)) for i in range(0, wide, 4)]
    # Where there is nothing behind its edge, as over a bridge: nothing may hang from there, or its upper end would be seen.
    thin = [b == 255 or a[b * 2 + 10:b * 2 + 74, i * 4:i * 4 + 4].mean() < .72 for i, b in enumerate(out)] if h > 120 else [False] * len(out)
    return h, base64.b64encode(bytes(out)).decode(), base64.b64encode(np.packbits(thin).tobytes()).decode()
jobs, parts = [], {a: {} for a in SETS}
def add(art, name, im, wide, floor, q=86): h, out, thin = blank(im, wide, floor); parts[art][name] = f"{{ w: {wide}, h: {h}, out: '{out}', thin: '{thin}' }}"; save(im, art, name, q)
for art, S in sorted(SETS.items()):
    for floor, side in enumerate(S['sides']): jobs += [lambda art=art, p=p, floor=floor: add(art, p[0], cut(art, p, floor), p[2], floor) for p in side]
# ── What joins them ── the snowdrifts of the ice, and, in the scrapyard, the edge of the dock, the beam of the ceiling and what covers its joints, all of them cut from its own pieces.
for n in (1, 2, 3): jobs.append(lambda n=n: add('05', f'enlace{n}', read(ice / f'png/enlace-{n}.png'), round(read(ice / f'png/enlace-{n}.png').width * .8), 1))
def docks():
    floor, top, post = read(scrap / 'png/destructor.png'), read(scrap / 'png/quilla.png'), read(scrap / 'png/prensa.png')
    add('12', 'muelle', floor.crop((0, 790, 1774, 886)), 887, 1, 90); add('12', 'viga', top.crop((0, 0, 1536, 81)), 1024, 0, 90); add('12', 'taco', top.crop((295, 0, 386, 92)), 91, 0, 90); add('12', 'poste', post.crop((306, 0, 411, 365)), 105, 0, 90)
jobs.append(docks)
# ── The backdrops ── as the author leaves them put together.
for art, box, name in (('05', ice, 'panorama'), ('06', forge, 'fondo'), ('09', hive, 'fondo'), ('12', scrap, 'fondo')): jobs.append(lambda art=art, box=box, name=name: save(Image.open(box / f'capas/{name}.png').convert('RGB'), art, 'cielo', 84))
# ── What moves ── kept at the size that a screen of twice the detail needs.
SMALL = [('05', ice, 'sierra', 'sierra', (480, 480)), ('05', ice, 'soporte', 'soporte', (640, 320)), ('06', forge, 'boca', 'tobera', (480, 240)), ('06', forge, 'aspas', 'rotor', (704, 704)), ('06', forge, 'ciudad', 'refinerias', (1810, 603)),
         ('12', scrap, 'iman', 'iman', (480, 320)), ('12', scrap, 'cuchilla', 'cuchilla', (400, 400)), ('12', scrap, 'bala', 'bala', (320, 214)), ('12', scrap, 'recurso', 'recurso', (360, 180))] + [('06', forge, f'plasma{n}', f'plasma-{n}', (443, 887)) for n in range(4)]
for art, box, name, file, size in SMALL: jobs.append(lambda art=art, box=box, name=name, file=file, size=size: save(read(box / f'png/{file}.png').resize(size, Image.LANCZOS), art, name, 90))
# The hook. Its pieces are drawn between .05 and .25 of their size: here, at half (or less), with their pins moved as much.
for name, k in {'soporte': .5, 'cabezal': .5, 'izquierda': .5, 'derecha': .5, 'eslabon': .3, 'canto': .2, 'frontal': .3}.items():
    def claw(name=name, k=k): im = read(scrap / f'gancho/{name}.png'); save(im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS), '12', 'gancho-' + name, 90)
    jobs.append(claw)
# What the bosses of the ice and of the forge make come out of the ground: the author's icicle, upside down, and the horn of his blade, with its cut under the ground.
tusks = {}
def tusk(art, im, k):
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); save(im, art, 'colmillo-jefe', 90); a = np.asarray(im.getchannel('A').resize((48, 48), Image.BOX)) > 120; tusks[art] = f"  '{art}/colmillo-jefe': {{ w: {im.width}, h: {im.height}, bits: '{base64.b64encode(np.packbits(a)).decode()}' }},\n"
jobs.append(lambda: tusk('05', read(ice / 'png/carambano-bloque.png').transpose(Image.FLIP_TOP_BOTTOM), .72))
def horn():
    im = read(forge / 'png/cuchilla.png'); m = Image.new('L', im.size, 0); ImageDraw.Draw(m).polygon([(1010, 887), (1030, 742), (1078, 640), (1150, 560), (1175, 380), (1774, 0), (1774, 887)], fill=255); im = shade(im, np.asarray(m.filter(ImageFilter.GaussianBlur(2))) / 255); tusk('06', im.crop((1005, 0, 1774, 887)), .66)
jobs.append(horn)
with ThreadPoolExecutor(4) as pool: list(pool.map(lambda j: j(), jobs))
# ── The numbers ──
text = "// The stretches of the four side stages that are one drawing, as the author left them: [ceiling, floor, mirrored, mirrored, size, size]; `techo` and `suelo`: their pieces, with the three sizes of each.\n// `parts`: the size of each picture in the pixels of his viewer and how much of it is empty from its free side on, a byte every 4 pixels, in steps of 2; `thin`: a bit for each of those bytes, where there is nothing behind its edge. Written by scripts/yards.py.\nexport const STRIPS = {\n"
for art, S in sorted(SETS.items()):
    text += f"  '{art}': {{\n    rows: {json.dumps(S['rows'])},\n" + ''.join(f"    {k}: {json.dumps([[p[0], *map(int, p[3])] for p in side])},\n" for k, side in zip(('techo', 'suelo'), S['sides'])) + "    parts: {\n" + ''.join(f"      {n}: {parts[art][n]},\n" for n in sorted(parts[art])) + "    },\n  },\n"
(DATA / 'strip-map.js').write_text(text + "};\n", encoding='utf-8')
f = DATA / 'lane-solid.js'; solid = f.read_text(encoding='utf-8'); solid = re.sub(r"  '0[56]/colmillo-jefe': .*\n", '', solid); assert solid.rstrip().endswith('};'); f.write_text(solid.rstrip()[:-2] + ''.join(tusks[a] for a in sorted(tusks)) + '};\n', encoding='utf-8')

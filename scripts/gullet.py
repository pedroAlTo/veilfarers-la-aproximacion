"""Brings the author's package for the stage of the flesh, «Garganta» (place 03), already extracted. Nothing is painted here: the pictures are only copied, and those of the eyes reduced to what the game needs.
Writes the pictures in src/art/stages/03 (what is left there of the old set, its cannon and its core, is not touched) and src/data/gullet-map.js: the ten stretches as the author left them, the size of each
piece and how far it comes out.
python3 -I scripts/gullet.py <folder of the package>"""
import base64, json, shutil, sys
from pathlib import Path
import numpy as np
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent; BOX = Path(sys.argv[1]) / 'kit'; ART = ROOT / 'src/art/stages/03'; D = json.loads((BOX / 'fase.json').read_text(encoding='utf-8')); P = D['pieces']
read = lambda n: Image.open(BOX / 'arte' / n).convert('RGBA')
NAMES = {'paladar', 'glandulas', 'vertebras', 'colmillos', 'membrana', 'arterias', 'ventriculo', 'alveolos', 'costillas', 'cresta', 'pliegue', 'puente', 'laguna', 'capullo', 'vesicula', 'intestino', 'espolon', 'tabique', 'espina', 'haz', 'tendon', 'sacro', 'bulbo', 'triada'}
HUNG, FAR, VESSELS, SKINS = ('capullo', 'vesicula', 'intestino', 'espolon'), ('ciudad', 'bosque', 'pozo'), ('aorta', 'vena'), ('abierto', 'oblicuo', 'oseo', 'rasgado')
COLS, ROWS = 96, 64
code = lambda a: base64.b64encode(bytes(a)).decode(); num = lambda v: float(f'{v:.5g}') if v % 1 else int(v)
def solid(im, w, h): return np.asarray(im.getchannel('A').resize((w, h), Image.BOX), float) / 255 > .42 # a hair of it is nothing to run into
# How far it comes out of its edge at each of its columns, in parts of its height; 0: nothing there.
def outline(im, down):
    a = solid(im, COLS, im.height // 3); a = a[::-1] if down else a; rows = np.arange(a.shape[0])[:, None] + 1; return code(np.uint8(np.round((a * rows).max(0) / a.shape[0] * 255)))
# And down to where its crest is whole, without a hole: under that, what stands behind it would be seen.
def whole(im, down):
    a = solid(im, COLS, im.height // 3); a = a[::-1] if down else a; n = a.shape[0]; res = []
    for c in range(COLS):
        rows = np.flatnonzero(a[:, c]); gaps = np.flatnonzero(np.diff(rows) > 5); res.append(int(np.floor(rows[gaps[-1] + 1 if len(gaps) else 0] / n * 255)) if len(rows) else 0)
    return code(res)
# Of what hangs: where each of its rows begins and ends, in parts of its width; 255, 0: nothing there.
def rows(im): a = solid(im, im.width // 3, ROWS); w = a.shape[1]; return code([v for r in a for v in ((round(np.flatnonzero(r)[0] / w * 254), round((np.flatnonzero(r)[-1] + 1) / w * 254)) if r.any() else (255, 0))])
def bits(im): return code(np.packbits(solid(im, 48, 48)))
def put(im, name, wide, q=90):
    if im.width > wide: r = im.convert('RGBa').resize((wide, round(im.height * wide / im.width)), Image.LANCZOS).convert('RGBA')
    else: r = im
    r.save(ART / f'{name}.webp', quality=q, method=6, exact=False); return r
old = [f for f in ('aguijones', 'balsa', 'cascada', 'celdas', 'cielo', 'incubadora', 'reserva') if (ART / f'{f}.webp').exists()]
for f in old: (ART / f'{f}.webp').unlink()
for n in sorted(NAMES | set(FAR) | set(VESSELS)):
    assert P[n]['file'].endswith('.webp'); shutil.copyfile(BOX / 'arte' / f'{n}.webp', ART / f'{n}.webp')
for n, name, wide in [('esclerotica', 'ojo', 300), ('iris', 'ojo-iris', 260)] + [(f'parpado-{s}', f'parpado-{s}', 360) for s in SKINS]: put(read(f'{n}.png'), name, wide)
pieces = {}
for n in sorted(NAMES):
    p, im = P[n], read(f'{n}.webp'); assert im.size == (p['w'], p['h']); q = {'w': p['w'], 'h': p['h'], 'at': [num(v) for v in p['pivot']]}
    if n in HUNG: q['rows'] = rows(im)
    elif n == 'tabique': q['bits'] = bits(im)
    else: q['out'] = outline(im, p['type'] == 'suelo'); q['from'] = whole(im, p['type'] == 'suelo')
    if n == 'triada': q['orbits'] = p['orbits']
    pieces[n] = q
skins = {n: {'w': P[n]['w'], 'h': P[n]['h'], 'at': [num(round(v, 4)) for v in P[n]['pivot']], 'r': P[n]['radius'], 'turn': P[n]['angle'], 'opening': P[n]['opening'][::2]} for n in SKINS}
SIDE = {'techo': 0, 'suelo': 1, 'isla': 2}; js = lambda v: json.dumps(v, ensure_ascii=False, separators=(',', ':'))
def item(o):
    assert o['asset'] in NAMES and o['side'] in SIDE and o['layer'] in (1, 2, 3, 4) and o.get('motion', '') in ('', 'pendulo', 'pulso'); out = {'n': o['asset'], 's': SIDE[o['side']], 'x': num(o['x']), 'y': num(o['y']), 'w': num(o['width']), 'layer': o['layer']}
    if o.get('tilt'): out['tilt'] = num(o['tilt'])
    if o.get('motion'): out['way'] = {'pendulo': 'sway', 'pulso': 'beat'}[o['motion']]; out['phase'] = num(o['phase'])
    return out
def eye(e, items):
    assert e['skin'] in SKINS; return {'of': next(i for i, o in enumerate(items) if o['id'] == e['part']), 'skin': e['skin'], 'u': num(e['u']), 'v': num(e['v']), 'w': num(e['diameter']), 'roll': num(e['roll']), 'phase': num(e['phase'])}
lines = ["// The stage of the flesh as its author left it (scripts/gullet.py): do not edit. In the pixels of his viewer, 1920 × 960 for each stretch.",
  "//   `pieces`: size, where each one is held (`at`, in parts of it) and its outline: `out`, how far it comes out at each of 96 columns, and `from`, down to where it has no hole there; `rows`, for what hangs, where each of 64 rows begins and ends; `bits`, 48 × 48. `orbits`: the three holes where its eyes go.",
  "//   `joints`: what hides where two stretches meet, once at each. `sections`: `n` piece, `s` 0 ceiling, 1 floor, 2 in the middle, `x`, `y`, `w`, `layer` 1 (behind) to 4, `tilt` in degrees, `way`: it sways or beats. `eyes`: on which piece (`of`).",
  "//   `skins`: the four kinds of eyelids and their opening. `arena`: the heart, what holds it and the outlines of its keeper, 48 × 48.", "export const GULLET = {", f"  far: {js(FAR)}, order: {js([k[:2] for k in D['sequence']])},", "  pieces: {"]
lines += [f"    {n}: {js(q)}," for n, q in pieces.items()] + ["  },", "  skins: {"] + [f"    {n}: {js(q)}," for n, q in skins.items()] + ["  },"]
lines += [f"  joints: {js([item({**o, 'motion': '', 'phase': 0}) for o in D['joints']])},", "  sections: {"]
for k, s in D['sections'].items():
    lines.append(f"    '{k[:2]}': {{ items: ["); lines += [f"      {js(item(o))}," for o in s['items']]; lines.append(f"    ], eyes: {js([eye(e, s['items']) for e in s['eyes']])} }},")
E, g = D['encounter'], D['encounter']['guard']; at = next(i for i, o in enumerate(D['sections'][E['section']]['items']) if o['id'] == E['heart'])
lines += ["  },", f"  arena: {{ section: '{E['section'][:2]}', heart: {at}, links: {js([{'n': l['asset'], 'to': l['socket'], 'from': l['anchor']} for l in E['links']])},", f"    guard: {js({n: bits(read(f'sistole-{n}.png')) for n in ('skull', 'jaw')})} }},", "};", ""]
(ROOT / 'src/data/gullet-map.js').write_text('\n'.join(lines), encoding='utf-8'); print(len(pieces), 'pieces,', len(D['sections']), 'stretches; gone:', ' '.join(old))

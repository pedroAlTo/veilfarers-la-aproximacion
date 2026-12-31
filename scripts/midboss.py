"""The ships of the middle («Midboss», the author's package, already extracted). Nothing is painted here: their pieces are only reduced and put on a sheet, one for each ship.
Writes src/art/giants/mid-NN.webp, its place in src/art/pieces.json, its small picture for the Developer screen (src/art/previews/midNN.webp, the author's own pose) and src/data/midboss-frames.js: how large each ship is, where it is weak and where the pin of each piece is.
How they move and what they do, also from that package (fuentes/motion.js and fuentes/hazards.js), is in src/rules/mid-pose.js and mid-acts.js.
python3 -I scripts/midboss.py <folder of the package>"""
import colorsys, json, sys
from multiprocessing import Pool
from pathlib import Path
import numpy as np
from PIL import Image
sys.path.insert(0, str(Path(__file__).resolve().parent)); import cut
ROOT = cut.ROOT; BOX = Path(sys.argv[1]); C = json.load(open(BOX / 'catalogo.json', encoding='utf-8'))['creatures']
SIZE, SHARP = 1.25, 2.5 # how large they are in the game (data/midbosses.js), and pixels of the sheet for each unit
FLOWN = {15: 85, 9: 64, 14: 60, 22: 60} # what flies from them, at its largest, in units; the others, up to 62
def piece(c, p, body):
    im = Image.open(BOX / 'piezas' / Path(p['file']).name).convert('RGBA'); a = np.asarray(im, 'float32').copy(); al = a[..., 3]; al[al < 6] = 0; rgb = a[..., :3]; top = rgb.max(2); sat = top - rgb.min(2)
    # What shines: only what is as bright and as vivid as the colour of the ship.
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]; d = np.maximum(sat, 1); hue = np.where(top == r, (g - b) / d % 6, np.where(top == g, (b - r) / d + 2, (r - g) / d + 4)) * 60; q = int(c['color'][1:], 16); own = colorsys.rgb_to_hsv((q >> 16) / 255, (q >> 8 & 255) / 255, (q & 255) / 255)[0] * 360; far = np.abs((hue - own + 180) % 360 - 180)
    hot = np.clip((top - 175) / 60, 0, 1) * np.clip((sat - 75) / 60, 0, 1) * np.clip((38 - far) / 12, 0, 1); k = body if p['key'] != 'nucleo' else min(1, max(body, FLOWN.get(c['n'], 62) * 1.1 * SHARP / im.width))
    q = np.dstack([rgb, al, rgb * hot[..., None] * al[..., None] / 255 * .8]).astype('float32'); return cut.resize(q, k) if k < 1 else q
def ship(c):
    n = c['n']; file = f'giants/mid-{n:02}'; body = min(1, c['span'] * SIZE * SHARP / c['parts'][0]['width']); art = {f'p{i}': piece(c, p, body) for i, p in enumerate(c['parts'])}; place = cut.pack(file, list(art), art)
    im = Image.open(BOX / 'montaje' / f'{n:02}.png').convert('RGBA'); im = im.crop(im.getbbox()); im.thumbnail((168, 132), Image.LANCZOS); im.save(ROOT / f'src/art/previews/mid{n:02}.webp', quality=88, method=6)
    return file, place, f"  {n}: {{ span: {c['span']}, weak: {json.dumps(c['weak'])}, parts: {json.dumps([[p['width'], p['height'], *[round(v, 4) for v in p['pivot']]] for p in c['parts']])} }}, // {c['name']}", (n, c['name'], {k: a.shape[:2][::-1] for k, a in art.items()})
def main():
    where = json.load(open(ROOT / 'src/art/pieces.json')); rows = []
    with Pool(4) as pool:
        for file, place, row, told in pool.imap(ship, C): where[file] = place; rows.append(row); print(*told)
    json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
    open(ROOT / 'src/data/midboss-frames.js', 'w', encoding='utf-8').write("// Written by scripts/midboss.py from the author's package. `span`: how wide its hull is, in units of the author's stage; `weak`: its weak point, from its middle, when it is 100 wide; `parts`: hull, arm and core, each with its width, its height and where its pin is, in parts of it.\nexport const MID_FRAMES = {\n" + '\n'.join(rows) + '\n};\n')
if __name__ == '__main__': main()

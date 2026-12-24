"""Brings the author's modules (VeilFarers-Modulos, already extracted) for the side-scrolling stages. Nothing is painted here.
Writes the pictures of each place in src/art/stages/NN, and in src/data what is solid in them (lane-masks.js, lane-solid.js)
and where the cannons turn (lane-rigs.js).   python3 -I scripts/modules.py <folder of the pack>"""
import base64, json, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent; pack = Path(sys.argv[1]); places = sorted(p for p in pack.iterdir() if p.is_dir() and p.name[:2].isdigit()); N = 48
bits = lambda m: base64.b64encode(np.packbits(m)).decode()
alpha = lambda f: Image.open(f).convert('RGBA').getchannel('A')
SIDES = [s + str(i) for s in ('top', 'bottom') for i in range(12)]; PROPS = [f'prop{i}' for i in range(7)]; REST = ['base', 'barrel', 'core', 'rotor', 'gate', 'tiles', 'iris', 'pupil', 'lid']
def save(job):
    a, b = job
    if not b.exists(): Image.open(a).convert('RGBA').save(b, quality=88, alpha_quality=92, method=4)
jobs, masks, shapes, rigs = [], '', '', ''
for p in places:
    n = p.name[:2]; out = ROOT / 'src/art/stages' / n; out.mkdir(parents=True, exist_ok=True)
    jobs += [(p / f'{k}.png', out / f'{k}.webp') for k in SIDES + PROPS + REST if (p / f'{k}.png').exists()]
    # 40 × 42 cells of 5 units: a module is 400 × 420 pixels and 200 × 210 units.
    of = lambda k: bits(np.asarray(alpha(p / f'{k}.png').resize((40, 42), Image.BOX)) > 128)
    masks += f"  '{n}': {{\n" + ''.join(f"    {s}: [\n" + ''.join(f"      '{of(s + str(i))}',\n" for i in range(12)) + '    ],\n' for s in ('top', 'bottom')) + '  },\n'
    for k in PROPS + ['rotor']:
        a = alpha(p / f'{k}.png'); shapes += f"  '{n}/{k}': {{ w: {a.size[0]}, h: {a.size[1]}, bits: '{bits(np.asarray(a.resize((N, N), Image.BOX)) > 120)}' }},\n"
    r = json.loads((p / 'turret.json').read_text()); b, c = r['base'], r['barrel']
    rigs += f"  '{n}': {{ base: [{b['w']}, {b['h']}, {b['pivot'][0]}, {b['pivot'][1]}], barrel: [{c['w']}, {c['h']}, {c['pivot'][0]}, {c['pivot'][1]}, {c['muzzle'][0]}, {c['muzzle'][1]}] }},\n"
with ThreadPoolExecutor(3) as pool: list(pool.map(save, jobs)) # a picture that is already there stays
write = lambda f, head, name, body: (ROOT / 'src/data' / f).write_text(f'// {head} Written by scripts/modules.py.\nexport const {name} = {{\n{body}}};\n', encoding='utf-8')
write('lane-masks.js', 'What is solid in each module of the side-scrolling stages: 40 × 42 bits, row by row.', 'MASKS', masks)
write('lane-solid.js', 'The shape of the loose pieces of each place: width and height of the drawing, and 48 × 48 bits.', 'SHAPES', shapes)
write('lane-rigs.js', 'The cannons of each place, in pixels. Support: width, height and where its axis is. Barrel: the same, and its mouth.', 'RIGS', rigs)

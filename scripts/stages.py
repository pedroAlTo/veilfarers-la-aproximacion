"""Takes the sections of the side-scrolling stages out of the author's pack (VeilFarers-Fases, already extracted) and writes
the pictures in src/art/stages/NN and what is solid in src/data/lane-masks.js.   python3 -I scripts/stages.py <folder of the pack>"""
import base64, sys
from pathlib import Path
import numpy as np
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent; pack = Path(sys.argv[1]); masks = {}
def shrink(job):
    picture, to = job
    if not to.exists(): Image.open(picture).convert('RGBA').resize((1620, 810), Image.LANCZOS).save(to, quality=82, method=4)
from concurrent.futures import ThreadPoolExecutor
jobs = []
for n in ('01', '03', '06', '09', '11'):
    out = ROOT / 'src/art/stages' / n; out.mkdir(parents=True, exist_ok=True); masks[n] = []
    for picture in sorted(next(pack.glob(n + '-*')).glob('tramos/*.webp')):
        jobs.append((picture, out / (picture.name[:2] + '.webp')))
        m = np.frombuffer(picture.with_suffix('.bin').read_bytes(), np.uint8).reshape(192, 384).reshape(96, 2, 192, 2).sum((1, 3)) >= 2
        masks[n].append(base64.b64encode(np.packbits(m)).decode())
with ThreadPoolExecutor(3) as pool: list(pool.map(shrink, jobs)) # a picture that is already there stays
text = '// What is solid in each section of the side-scrolling stages: 192 × 96 bits, row by row. Written by scripts/stages.py.\nexport const MASKS = {\n'
text += ''.join(f"  '{n}': [\n" + ''.join(f"    '{m}',\n" for m in list_) + '  ],\n' for n, list_ in masks.items()) + '};\n'
(ROOT / 'src/data/lane-masks.js').write_text(text, encoding='utf-8')

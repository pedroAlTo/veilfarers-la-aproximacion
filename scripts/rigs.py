"""The bosses in pieces: the author's kit «Jefes modulares». Reads art/jefes (jefes.json and one folder of pictures for each boss) and writes
src/art/giants/rig-*.webp, their place in src/art/pieces.json, and src/data/rig-frames.js, with the pivots and points of each piece.
A piece is never larger than its picture: at the usual distance a pixel of the sheet is a pixel of the screen (2 for each unit)."""
import json, sys
import numpy as np
from PIL import Image
import cut
ROOT = cut.ROOT; MOST = .5 # units for each pixel of the sheet, at most
# id in the game: (folder of the author, tones that shine, { piece: longest side in units }). What is not named here is as large as it can be.
RIGS = {
  'bastion': ('01-threshold-station', 'cr', dict(weapon=108, port=80, core=66, truss=150)),
  'quebranta': ('02-asteroid-belt', 'oy', dict(core=58, ore=42)),
  'sistole': ('03-inside-the-star-eater', 'r', dict(upper=130)),
  'vespera': ('04-veil-storm', 'pv', dict(core=54, prism=44)),
  'boreal': ('05-cryo-rift', 'c', dict(crest=156, mantle=148, ring=118, spear=142, ice=118, core=46)),
  'caldera': ('06-solar-foundry', 'oy', dict(scale=138, core=78)),
  'dionea': ('07-orbital-garden', 'gy', dict(core=58, upper=110)),
  'meridiano': ('08-eclipse-temple', 'cy', dict(core=78, port=104, lockL=84, lockR=84, weapon=118, joint=58, upper=108, forearm=92)),
  'vespa': ('09-amber-hive', 'r', dict(bee=76)),
  'fosa': ('11-abyssal-reef', 'oy', dict(shellL=56, shellR=56)),
  'almirante': ('12-crimson-wreck', 'o', dict(body=484, port=104, core=78, lockL=84, lockR=84, joint=66, weapon=122, upper=112, forearm=106)),
}
def cutout(id, draw=True):
    folder, tones, sizes = RIGS[id]; rig = next(r for r in json.load(open(ROOT / 'art/jefes/jefes.json')) if r['id'] == folder); art, frames = {}, {}
    for n, f in rig['frames'].items():
        im = Image.open(ROOT / f'art/jefes/{folder}/{n}.webp').convert('RGBA'); w, h = im.size; k = min(MOST, sizes.get(n, 1e9) / max(w, h))
        if draw:
          a = np.asarray(im, 'float32').copy(); al = a[..., 3]; al[al < 6] = 0; c = a[..., :3]; top = c.max(2); sat = top - c.min(2); hot = np.clip((top - 165) / 60, 0, 1) * np.clip((sat - 70) / 60, 0, 1) * cut.lit(c, top, sat, tones)
          p = np.dstack([c, al, c * hot[..., None] * al[..., None] / 255 * .8]).astype('float32'); z = min(1, 2.5 * k); art[n] = cut.resize(p, z) if z < 1 else p
        frames[n] = {'w': w, 'h': h, 'k': round(k, 4), 'at': f['pivot'], **{q: f[q] for q in ('socket', 'end', 'tip', 'muzzles', 'mounts', 'crystal', 'crystalRadii', 'axis', 'bulb', 'eye', 'neck', 'waist', 'wingHinge') if q in f}}
    mouth = rig.get('mouth'); return art, {'pieces': frames, **({'mouth': {q: mouth[q] for q in ('closed', 'open', 'scale')}} if mouth else {}), **({'spine': rig['spine'], 'mounts': rig['iceMounts']} if 'spine' in rig else {})}
def main(ids):
    where = json.load(open(ROOT / 'src/art/pieces.json')); data = {}
    for id in RIGS:
        now = id in ids or not ids; art, data[id] = cutout(id, now)
        if now: where['giants/rig-' + id] = cut.pack('giants/rig-' + id, list(art), art); print(id, {n: a.shape[:2][::-1] for n, a in art.items()})
    json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
    open(ROOT / 'src/data/rig-frames.js', 'w').write("// Written by scripts/rigs.py from the author's kit: size, pivot and points of each piece, in pixels of its picture. `k`: units for each of those pixels, at most.\nexport const RIG = {\n" + ''.join(f"  {id}: {json.dumps(d, separators=(',', ':'))},\n" for id, d in data.items()) + '};\n')
if __name__ == '__main__': main(sys.argv[1:])

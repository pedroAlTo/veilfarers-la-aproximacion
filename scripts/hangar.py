"""The hangar of the Iron Goliath, put together with pieces of the author's, at their own size: the walls and the modules of his shipyard (01), and the reactor of his mine (02).
The pictures of that shipyard are no longer in src/art/stages/01: to run this again, take them from git (commit 6071255).
Writes src/art/giants/hangar.webp and its place in src/art/pieces.json. `back`: the far wall. `walls`: ceiling and floor, with the shape that src/data/belly.js gives them (HANGAR)."""
import json, random, re
import numpy as np
from PIL import Image, ImageEnhance
import cut
from belly import shine
ROOT = cut.ROOT; ART = ROOT / 'src/art'; W, H = 1920, 1080
piece = lambda place, n: Image.open(ART / f'stages/{place}/{n}.webp').convert('RGBA')
def row(name): return [int(v) for v in re.search(name + r': \[([\d, ]+)\]', (ROOT / 'src/data/belly.js').read_text(encoding='utf8')).group(1).split(',')]
def far():
    """Its far wall: the plates of the shipyard, almost dark, with its cranes in front."""
    r = random.Random(3); t = piece('01', 'tiles'); im = Image.new('RGBA', (W, H)); plates = [(x, y) for y in (4, 5) for x in range(7)]
    for y in range(12):
        for x in range(20): a, b = (7, 5) if r.random() < .3 else r.choice(plates); im.alpha_composite(t.crop((a * 96, b * 96, a * 96 + 96, b * 96 + 96)), (x * 96, y * 96 - 36))
    im = ImageEnhance.Brightness(im).enhance(.42); near = Image.new('RGBA', (W, H)); rig = json.load(open(ART / 'pieces.json'))['giants/rig-bastion']; s = Image.open(ART / 'giants/rig-bastion.webp').convert('RGBA'); x, y, w, h = rig['truss']; truss = s.crop((x, y, x + w, y + h))
    for i in range(5): near.alpha_composite(truss, (i * 372 + 20, 190))
    near.alpha_composite(truss, (1560, 380)); near.alpha_composite(truss, (1560, 560)); crane = piece('01', 'prop5'); near.alpha_composite(crane, (520, 620)); near.alpha_composite(crane.transpose(Image.FLIP_LEFT_RIGHT), (1010, 620)); near.alpha_composite(piece('01', 'base'), (250, 700))
    im.alpha_composite(ImageEnhance.Brightness(near).enhance(.5)); return im
def shell():
    im = Image.new('RGBA', (W + 80, H))
    for side, list_, y in (('top', row('tops'), 0), ('bottom', row('floors'), H - 420)):
        for i, n in enumerate(list_): im.alpha_composite(piece('01', f'{side}{n}'), (i * 400, y))
    return im.crop((0, 0, W, H))
def main():
    art = {}
    for n, im, tones, k in (('back', far(), 'cyo', .5), ('walls', shell(), 'cyo', .8), ('reactor', piece('02', 'core'), 'yo', 1), ('mount', piece('01', 'gate'), 'cyo', .9)):
        a = np.asarray(im, 'float32').copy(); art[n] = shine(a[..., :3], a[..., 3], ''.join(t for t in tones if t in cut.TONES), k)
    where = json.load(open(ART / 'pieces.json')); x, y, w, h = where['giants/rig-bastion']['door']; a = np.asarray(Image.open(ART / 'giants/rig-bastion.webp').convert('RGBA').crop((x, y, x + w, y + h)), 'float32').copy(); art['door'] = shine(a[..., :3], a[..., 3], 'c' if 'c' in cut.TONES else '')
    where['giants/hangar'] = cut.pack('giants/hangar', list(art), art); json.dump(where, open(ART / 'pieces.json', 'w'), indent=0, separators=(',', ':')); print({n: a.shape[:2][::-1] for n, a in art.items()})
if __name__ == '__main__': main()

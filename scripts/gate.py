"""The doors that shut the room of a boss: the same as the gates of Bastion IX, as the author asked, in a small file of their own so that they do not bring the whole boss.
Takes `door` out of src/art/giants/rig-bastion.webp and writes src/art/giants/gate.webp and its place in src/art/pieces.json. Nothing is drawn or resized."""
import json, pathlib
from PIL import Image
ART = pathlib.Path(__file__).resolve().parent.parent / 'src/art'
where = json.load(open(ART / 'pieces.json')); x, y, w, h = where['giants/rig-bastion']['door']; rig = Image.open(ART / 'giants/rig-bastion.webp').convert('RGBA'); H = rig.height // 3
out = Image.new('RGBA', (w, h * 3))
for i in range(3): out.paste(rig.crop((x, y + H * i, x + w, y + h + H * i)), (0, h * i))
out.save(ART / 'giants/gate.webp', quality=92, method=5, exact=True); where['giants/gate'] = {'door': [0, 0, w, h]}; json.dump(where, open(ART / 'pieces.json', 'w'), indent=0, separators=(',', ':'))

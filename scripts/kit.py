"""The pieces of the author's interface kit, at the size the game needs: python3 scripts/kit.py. The originals are in art/interfaz-kit.
Who changes a size here has to change the slices of src/styles/kit.css too."""
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent; FROM = ROOT / 'art/interfaz-kit'; OUT = ROOT / 'src/art/interface'
SIZES = {'button-launch': (800, 166), 'button-steel': (800, 166), 'button-amber': (800, 166), 'button-off': (800, 166), 'panel': (638, 212), 'panel-selected': (638, 212), 'slot': (256, 247), 'selected': (256, 245), 'display': (655, 347), 'bezel': (655, 347), 'hud': (848, 112), 'dial': (480, 487)}
for name, size in SIZES.items():
    Image.open(FROM / f'{name}.webp').convert('RGBA').resize(size, Image.LANCZOS).save(OUT / f'kit-{name}.webp', quality=90, alpha_quality=100, method=6)
# The red ship seen from the front, for the platform of the title.
im = Image.open(FROM / 'vanguard-hangar.webp').convert('RGBA'); im = im.crop(im.getchannel('A').point(lambda v: 255 * (v > 24)).getbbox()); im.resize((1400, round(1400 * im.height / im.width)), Image.LANCZOS).save(OUT / 'hangar-vanguard.webp', quality=90, alpha_quality=100, method=6)

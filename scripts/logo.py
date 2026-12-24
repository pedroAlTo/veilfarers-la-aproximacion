# The logo of the title: the author's white one (art/marca/logo-blanco.webp) without its subtitle, because the game writes its own.
# The star crosses the subtitle, so its three lower rays are kept: each one has a side that no letter touches, and the star is symmetrical.
from pathlib import Path
from PIL import Image, ImageOps
ROOT = Path(__file__).resolve().parent.parent; AXIS, TOP, W = 958, 366, 1400
logo = Image.open(ROOT / 'art/marca/logo-blanco.webp').convert('RGBA'); w, h = logo.size; out = Image.new('RGBA', (w, h)); out.paste(logo.crop((0, 0, w, TOP)), (0, 0))
def ray(x0, x1):  # a clean side and its mirror
    part = logo.crop((x0, TOP, x1, h)); out.paste(part, (x0, TOP)); out.paste(ImageOps.mirror(part), (2 * AXIS - x1 + 1, TOP))
ray(846, 912); ray(AXIS, 985)
out = out.crop((0, 0, w, 422)); out.resize((W, round(422 * W / w)), Image.LANCZOS).save(ROOT / 'src/art/interface/logo.png', optimize=True)

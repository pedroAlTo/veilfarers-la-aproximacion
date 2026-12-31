"""What comes loose from the ceiling when the heart of the beast is hit (rules/lane-scraps.js): bones and lumps of flesh, all cut out of the author's own pieces of the stage 03 (scripts/gullet.py). Nothing is painted here: a bone
follows its own outline, found by its colour; a lump is torn along a ragged line, and its torn edge is only darker.
Writes src/art/stages/03/escombros.webp and src/data/scrap-frames.js.
python3 -I scripts/scraps.py"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
ROOT = Path(__file__).resolve().parent.parent; ART = ROOT / 'src/art/stages/03'; MOST, GAP = 210, 4
# [piece, the outline round it, in its own pixels]
BONE = [
  ('costillas', [(395, 50), (330, 5), (235, 15), (165, 45), (105, 90), (70, 145), (48, 185), (62, 205), (108, 200), (130, 170), (165, 125), (215, 95), (265, 68), (325, 45)]),
  ('costillas', [(48, 182), (108, 178), (108, 260), (98, 300), (104, 360), (92, 415), (55, 425), (25, 385), (30, 330), (16, 275), (36, 230)]),
  ('costillas', [(392, 140), (340, 108), (275, 122), (222, 158), (190, 200), (165, 245), (150, 300), (140, 345), (150, 352), (192, 350), (204, 300), (220, 250), (254, 208), (294, 176), (335, 150)]),
  ('costillas', [(450, 205), (405, 185), (350, 200), (305, 230), (280, 275), (255, 330), (243, 365), (262, 380), (300, 372), (312, 320), (335, 275), (365, 235), (405, 212)]),
  ('espolon', [(248, 575), (312, 590), (304, 640), (268, 725), (220, 805), (155, 885), (84, 950), (4, 988), (58, 912), (128, 828), (178, 740), (212, 650)]),
  ('espolon', [(156, 600), (165, 545), (200, 522), (246, 498), (256, 440), (296, 398), (345, 390), (372, 414), (338, 442), (334, 500), (314, 592), (250, 600), (200, 590), (172, 596)]),
  ('laguna', [(8, 215), (60, 188), (85, 192), (92, 214), (138, 208), (144, 226), (134, 250), (168, 250), (194, 242), (194, 292), (170, 312), (140, 290), (104, 292), (84, 268), (46, 274), (14, 264)]),
  ('puente', [(24, 262), (30, 180), (62, 100), (104, 42), (150, 10), (196, 4), (196, 24), (160, 58), (112, 72), (84, 130), (70, 190), (74, 262)]),
]
FLESH = [
  ('intestino', [(172, 300), (196, 246), (250, 232), (312, 252), (352, 308), (374, 390), (368, 480), (338, 560), (272, 602), (204, 594), (156, 556), (138, 500), (158, 440), (176, 400), (164, 350)]),
  ('intestino', [(24, 560), (48, 512), (110, 545), (170, 600), (246, 612), (250, 700), (190, 745), (150, 690), (74, 662), (28, 612)]),
  ('pliegue', [(196, 176), (262, 128), (318, 140), (380, 176), (452, 216), (486, 282), (436, 332), (336, 340), (244, 322), (204, 262)]),
  ('pliegue', [(24, 130), (36, 56), (104, 14), (196, 20), (252, 76), (306, 112), (262, 172), (176, 196), (104, 226), (36, 200)]),
  ('puente', [(296, 48), (400, 4), (520, 26), (612, 58), (628, 116), (556, 128), (468, 142), (392, 158), (330, 176), (296, 112)]),
  ('laguna', [(8, 70), (36, 14), (110, 10), (184, 44), (204, 112), (176, 158), (110, 176), (36, 184), (8, 136)]),
  ('capullo', [(60, 545), (120, 520), (200, 522), (262, 540), (318, 600), (312, 680), (262, 780), (208, 860), (166, 900), (118, 850), (56, 770), (8, 690), (14, 590)]),
  ('pliegue', [(440, 190), (500, 228), (580, 262), (636, 300), (610, 344), (532, 372), (470, 346), (452, 290)]),
]
luck = np.random.default_rng(3)
# The same line, ragged: each side in short steps, and each step a little off.
def ragged(pts, off, step=13):
    res = []
    for (x, y), (u, v) in zip(pts, pts[1:] + pts[:1]):
        n = max(1, round(np.hypot(u - x, v - y) / step)); res += [(x + (u - x) * i / n + luck.uniform(-off, off), y + (v - y) * i / n + luck.uniform(-off, off)) for i in range(n)]
    return res
def inside(size, pts): m = Image.new('L', (size[0] * 2, size[1] * 2)); ImageDraw.Draw(m).polygon([(x * 2, y * 2) for x, y in pts], fill=255); return np.asarray(m.resize(size, Image.BOX), float) / 255
def largest(m): lab, n = nd.label(m); return lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1)))
def cut(name, pts, bone):
    im = np.asarray(Image.open(ART / f'{name}.webp').convert('RGBA'), float); rgb, a = im[..., :3], im[..., 3] / 255; m = inside((im.shape[1], im.shape[0]), pts if bone else ragged(pts, 5))
    if bone:
        r, g = nd.gaussian_filter(rgb[..., 0], 1.2), nd.gaussian_filter(rgb[..., 1], 1.2); on = (g > .5 * r) & (r > 70) & (a > .5) & (m > .5); on = nd.binary_fill_holes(nd.binary_closing(on, iterations=6)); on = largest(nd.binary_opening(on, iterations=3)); m = np.clip(nd.gaussian_filter(on.astype(float), .9) * 1.5 - .25, 0, 1) * m
    else: m = m * largest(m * a > .5)
    # Only where it was torn, not where the piece ended by itself.
    out = a * m; deep = nd.distance_transform_edt(out > .5); torn = nd.gaussian_filter((nd.binary_dilation(m < .5, iterations=3) & (a > .5)).astype(float), 3); rim = np.clip(1 - deep / (5 if bone else 9), 0, 1) * np.clip(torn * 2.4, 0, 1); rgb = rgb * (1 - rim[..., None] * (.45 if bone else .62)) + np.array([38, 2, 8]) * rim[..., None] * .5
    pic = Image.fromarray(np.uint8(np.clip(np.dstack([rgb, out * 255]), 0, 255)), 'RGBA'); pic = pic.crop(pic.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()); k = min(1, MOST / max(pic.size))
    return pic if k == 1 else pic.convert('RGBa').resize((round(pic.width * k), round(pic.height * k)), Image.LANCZOS).convert('RGBA')
all_ = [('bone', cut(*q, True)) for q in BONE] + [('flesh', cut(*q, False)) for q in FLESH]; at, x, y, row, wide = [], 0, 0, 0, 1024
for kind, p in all_:
    if x + p.width > wide: x, y, row = 0, y + row + GAP, 0
    at.append((kind, x, y, p.width, p.height)); x += p.width + GAP; row = max(row, p.height)
sheet = Image.new('RGBA', (wide, y + row)); [sheet.paste(p, q[1:3]) for q, (_, p) in zip(at, all_)]; sheet.save(ART / 'escombros.webp', quality=90, method=6)
(ROOT / 'src/data/scrap-frames.js').write_text("// The bones and the lumps of flesh that fall from the ceiling of The Gullet (scripts/scraps.py): do not edit. Where each one is in escombros.webp: [x, y, width, height].\n" + 'export const SCRAPS = ' + json.dumps({k: [q[1:] for q in at if q[0] == k] for k in ('bone', 'flesh')}).replace('"', '') + ';\n', encoding='utf-8'); print(sheet.size, len(at))

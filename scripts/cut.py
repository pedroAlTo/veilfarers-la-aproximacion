"""Cuts the drawings out of the sheets in art/ and writes them in src/art: one picture for each ship (ships/) and one
for each subject (sheets/). Each picture holds three panels, one under the other: colour, direction of the surface and
glow. src/art/pieces.json says where each drawing is. Needs Python with Pillow and numpy.
The dark outline of each drawing marks what is solid. What shines outside the outline becomes light."""
import json, sys
from multiprocessing import Pool
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ROOT = Path(__file__).resolve().parent.parent
SHEET = Image.open(ROOT / 'art/sheets/lamina.webp').convert('RGB'); UP = 3
# name: (box in the sheet, mode, scale). ink = closed by its outline; glow = made of light or without outline.
CUTS = {
  'ship': ((84, 252, 236, 342), 'ink', 1), 'armed': ((86, 356, 238, 454), 'ink', 1), 'broken': ((258, 358, 430, 455), 'ink', 1),
  'pod': ((470, 246, 542, 308), 'ink', 1), 'orb': ((698, 243, 778, 309), 'ink', 1), 'rings': ((904, 228, 982, 302), 'glow', 1), 'node': ((998, 228, 1064, 300), 'ink', 1),
  'droneA': ((1138, 246, 1196, 302), 'ink', 1), 'droneB': ((1215, 246, 1274, 302), 'ink', 1),
  'spinner': ((480, 372, 562, 454), 'ink', 1), 'spinside': ((584, 372, 650, 454), 'ink', 1), 'leech': ((688, 370, 878, 454), 'ink', 1), 'harvester': ((912, 369, 1094, 454), 'ink', 1),
  'gem': ((1140, 378, 1186, 450), 'glow', 1), 'trio': ((1212, 378, 1270, 450), 'glow', 1), 'needle': ((1212, 401, 1266, 426), 'glow', 1), 'engine': ((1168, 378, 1187, 405), 'ink', 1),
  'L': ((48, 498, 93, 546), 'ink', 1), 'R': ((113, 498, 158, 546), 'ink', 1), 'B': ((179, 498, 224, 546), 'ink', 1), 'S': ((244, 498, 290, 546), 'ink', 1), 'M': ((310, 498, 356, 546), 'ink', 1), 'shield': ((376, 498, 421, 546), 'glow', 1),
  'x1': ((459, 498, 506, 550), 'glow', 1), 'x2': ((518, 498, 556, 548), 'glow', 1), 'x3': ((570, 498, 610, 548), 'glow', 1), 'x4': ((624, 498, 664, 548), 'glow', 1), 'card': ((679, 502, 719, 547), 'ink', 1), 'chip': ((730, 502, 773, 548), 'glow', 1),
  'missile': ((417, 604, 461, 628), 'ink', 1), 'titan': ((918, 534, 1310, 720), 'ink', 1),
}
def back(a):
    """The colour of the paper: a smooth fit over the border of the cut, which is always empty paper."""
    h, w, _ = a.shape; yy, xx = np.mgrid[0:h, 0:w]; e = np.zeros((h, w), bool); e[:3] = e[-3:] = True; e[:, :3] = e[:, -3:] = True
    med = np.median(a[e], 0); ok = e & (np.abs(a - med).max(2) < 14); X = np.stack([np.ones(ok.sum()), xx[ok] / w, yy[ok] / h], 1); k, *_ = np.linalg.lstsq(X, a[ok], rcond=None)
    return np.stack([np.ones((h, w)), xx / w, yy / h], 2) @ k
def grow(m, n=1):
    for _ in range(n): q = m.copy(); q[1:] |= m[:-1]; q[:-1] |= m[1:]; q[:, 1:] |= m[:, :-1]; q[:, :-1] |= m[:, 1:]; m = q
    return m
shrink = lambda m, n=1: ~grow(~m, n)
def flood(free):
    """Everything reachable from the border through `free`."""
    h, w = free.shape; out = np.zeros_like(free); q = deque()
    for y in range(h):
        for x in (0, w - 1): q.append((y, x))
    for x in range(w):
        for y in (0, h - 1): q.append((y, x))
    while q:
        y, x = q.popleft()
        if 0 <= y < h and 0 <= x < w and free[y, x] and not out[y, x]: out[y, x] = True; q.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
    return out
def pieces(m, least):
    """Drops loose crumbs."""
    h, w = m.shape; seen = np.zeros_like(m); keep = np.zeros_like(m)
    for sy, sx in zip(*np.nonzero(m)):
        if seen[sy, sx]: continue
        q = [(sy, sx)]; seen[sy, sx] = True; i = 0
        while i < len(q):
            y, x = q[i]; i += 1
            for a, b in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= a < h and 0 <= b < w and m[a, b] and not seen[a, b]: seen[a, b] = True; q.append((a, b))
        if len(q) >= least:
            for y, x in q: keep[y, x] = True
    return keep
def crumbs(m):
    """What the box caught of the neighbours in the sheet: small, loose and against the edge of the cut."""
    h, w = m.shape; out = np.zeros_like(m); seen = np.zeros_like(m); rim = [(y, x) for y in range(h) for x in (range(w) if y in (0, h - 1) else (0, w - 1))]
    for s in rim:
        if not m[s] or seen[s]: continue
        q = [s]; seen[s] = True; i = 0
        while i < len(q):
            y, x = q[i]; i += 1
            for a, b in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= a < h and 0 <= b < w and m[a, b] and not seen[a, b]: seen[a, b] = True; q.append((a, b))
        if len(q) < h * w * .02:
            for p in q: out[p] = True
    return out
def cut(name):
    box, mode, k = CUTS[name]; im = SHEET.crop(box); w, h = im.size; bg = back(np.asarray(im, float)); big = np.asarray(im.resize((w * UP, h * UP), Image.LANCZOS), float); B = np.asarray(Image.fromarray(bg.clip(0, 255).astype('uint8')).resize((w * UP, h * UP), Image.BILINEAR), float)
    d = big - B; lum = d @ [.3, .59, .11]; far = np.abs(d).max(2); sat = big.max(2) - big.min(2)
    solid = far > (17 if mode == 'ink' else 34); solid = ~flood(~solid)
    if mode == 'ink':
        halo = (lum > 5) & (sat - (B.max(2) - B.min(2)) > 34) & (big.max(2) > 60); peel = ~solid
        for _ in range(8 * UP): peel |= grow(peel) & halo & solid # the light around a drawing, never its metal
        solid &= ~peel; solid = ~grow(~grow(solid, 1), 1); solid = shrink(grow(solid, 2), 2)
    solid = pieces(solid, 150); solid |= ~solid & ~pieces(~solid, 260)
    a = np.asarray(Image.fromarray((solid * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1)), float) / 255
    hot = np.clip((big.max(2) - 150) / 70, 0, 1) * np.clip((sat - 42) / 50, 0, 1); white = np.clip((big.max(2) - 200) / 40, 0, 1) * grow(hot > .5, 12) * (big.max(2) - big[..., 0] > -30)
    inside = big * np.maximum(hot, white)[..., None] * a[..., None]; outside = np.clip(d - 12, 0, 255) * 1.25 * (1 - a)[..., None] * (grow(solid, 14 if mode == 'ink' else 10) & (d.max(2) > 16))[..., None]
    e = np.clip(inside * .8 + outside, 0, 255); rgba = np.dstack([big.clip(0, 255) * (a > 0)[..., None], a * 255]).astype('uint8'); size = (round(w * k), round(h * k))
    pre = np.dstack([rgba[..., :3] * (rgba[..., 3:] / 255.), rgba[..., 3]]).astype('float32'); small = np.dstack([np.asarray(Image.fromarray(pre[..., i]).resize(size, Image.BOX)) for i in range(4)]); al = small[..., 3:] / 255
    A = np.dstack([np.where(al > .02, small[..., :3] / np.maximum(al, .02), 0), small[..., 3]]).clip(0, 255).astype('uint8'); return Image.fromarray(A), Image.fromarray(e.astype('uint8')).resize(size, Image.BOX)
def blur(a, s):
    n = int(s * 2.5) + 1; k = np.exp(-np.arange(-n, n + 1) ** 2 / (2 * s * s)); k /= k.sum()
    for ax in (0, 1): p = np.pad(a, [(n, n) if i == ax else (0, 0) for i in range(2)], 'edge'); a = sum(v * np.take(p, range(i, i + a.shape[ax]), ax) for i, v in enumerate(k))
    return a.astype('float32')
# ---- Pieces: every drawing not in the sheet is built from parts of the ones that are. ----
def split(pair): return np.dstack([np.asarray(pair[0], 'float32'), np.asarray(pair[1], 'float32')])  # r g b a + glow r g b
def crop(p, x0, y0, x1, y1): return p[y0:y1, x0:x1].copy()
def resize(p, k, ky=None):
    h, w = p.shape[:2]; s = (max(1, round(w * k)), max(1, round(h * (ky or k)))); q = p.copy(); q[..., :3] *= q[..., 3:4] / 255; q = np.dstack([np.asarray(Image.fromarray(q[..., i]).resize(s, Image.LANCZOS if k >= 1 else Image.BOX)) for i in range(7)]); al = q[..., 3:4].clip(0, 255)
    q[..., :3] = np.where(al > 4, q[..., :3] / np.maximum(al / 255, .02), 0)
    if k > 1.2: # keeps edges and details crisp when a piece is made larger
        for i in range(3): b = blur(q[..., i], k); q[..., i] += (q[..., i] - b) * .75
        al = ((al - 127) * k + 127).clip(0, 255)
    q[..., 3:4] = al; return q.clip(0, 255)
def turn(p, deg):
    q = p.copy(); q[..., :3] *= q[..., 3:4] / 255; q = np.dstack([np.asarray(Image.fromarray(q[..., i]).rotate(deg, Image.BICUBIC, expand=True)) for i in range(7)]); al = q[..., 3:4].clip(0, 255); q[..., :3] = np.where(al > 4, q[..., :3] / np.maximum(al / 255, .02), 0); q[..., 3:4] = al; return q.clip(0, 255)
flipx = lambda p: p[:, ::-1].copy(); flipy = lambda p: p[::-1].copy()
def put(c, p, x, y, dark=1):
    """Pastes with its centre at (x, y)."""
    h, w = p.shape[:2]; x = round(x - w / 2); y = round(y - h / 2); H, W = c.shape[:2]; a, b, r, s = max(0, x), max(0, y), min(W, x + w), min(H, y + h)
    if a >= r or b >= s: return
    q = p[b - y:s - y, a - x:r - x]; d = c[b:s, a:r]; k = q[..., 3:4] / 255; al = k + d[..., 3:4] / 255 * (1 - k); d[..., :3] = np.where(al > 0, (q[..., :3] * dark * k + d[..., :3] * d[..., 3:4] / 255 * (1 - k)) / np.maximum(al, .001), 0); d[..., 3:4] = al * 255; d[..., 4:] = np.maximum(d[..., 4:] * (1 - k), q[..., 4:] * dark)
blank = lambda w, h: np.zeros((h, w, 7), 'float32')
def ramp(p, colours, limit=48, keep=None, gain=1.0):
    """Repaints the bare metal (what has little colour) with another range of tones."""
    c = p[..., :3]; lum = (c @ np.array([.3, .59, .11], 'float32')) / 255 * gain; sat = c.max(2) - c.min(2); k = np.clip((limit - sat) / 18, 0, 1) * (p[..., 4:].max(2) < 60) * np.clip((lum - .05) / .07, 0, 1)
    if keep is not None: k = k * keep
    pts = np.linspace(0, .72, len(colours)); new = np.dstack([np.interp(lum, pts, [v[i] for v in colours]) for i in range(3)]); q = p.copy(); q[..., :3] = c * (1 - k[..., None]) + new * k[..., None]; return q
def tint(p, m):
    """Mixes the colour channels: turns violet light into red, for example."""
    q = p.copy(); m = np.array(m, 'float32'); q[..., :3] = (q[..., :3] @ m.T).clip(0, 255); q[..., 4:] = (q[..., 4:] @ m.T).clip(0, 255); return q
RED = [(14, 5, 12), (64, 14, 30), (140, 24, 46), (206, 44, 62), (250, 104, 96), (255, 190, 170)]
def poly(p, pts):
    m = Image.new('L', p.shape[1::-1]); ImageDraw.Draw(m).polygon(pts, fill=255); q = p.copy(); q[..., 3] *= np.asarray(m) / 255; q[..., 4:] *= np.asarray(m)[..., None] / 255; x, y = zip(*pts); return crop(q, min(x), min(y), max(x) + 1, max(y) + 1)
def warm(p):
    """Violet lights become amber."""
    q = p.copy(); c = q[..., :3]; v = np.clip((np.minimum(c[..., 0], c[..., 2]) - c[..., 1] - 18) / 30, 0, 1)[..., None]; lum = c.max(2, keepdims=True); q[..., :3] = c * (1 - v) + lum * np.array([1.05, .66, .22]) * v; g = q[..., 4:].max(2, keepdims=True); q[..., 4:] = g * np.array([1, .62, .2]); return q.clip(0, 255)
def ships(art):
    for n in ('ship', 'armed', 'broken'):
        p = split(art[n]); h, w = p.shape[:2]; xx = np.linspace(0, 1, w)[None, :].repeat(h, 0); art[n] = ramp(p, RED, keep=np.clip((xx - (.13 if n != 'broken' else 0)) * 14, 0, 1) if n != 'broken' else .75, gain=1.12)
def skarrh(wide=152):
    im = Image.open(ROOT / 'art/sheets/crimson-skarrh.webp').convert('RGBA').crop((99, 24, 380, 178)); k = wide / im.width; a = np.asarray(im, 'float32'); p = np.dstack([a, np.zeros(a.shape[:2] + (3,), 'float32')]); p = resize(p, k); c = blank(p.shape[1] + 6, p.shape[0] + 6); edge = blank(*c.shape[1::-1]); put(edge, p, c.shape[1] / 2, c.shape[0] / 2); m = edge[..., 3] > 120
    c[..., 3] = grow(m, 1) * 255; c[..., :3] = (10, 8, 16); put(c, edge, c.shape[1] / 2, c.shape[0] / 2); body = c[..., :3]; mean = body @ np.array([.3, .59, .11], 'float32'); soft = blur(mean, 2); c[..., :3] = (body * .92 + (mean - soft)[..., None] * .9).clip(0, 255)
    return c
# ---- The other sheets come with a transparent background. ----
# name: (sheet, box, width in world units, zones to erase). They are stored at 2.5 pixels for each unit at most.
FRESH = {
  'scout': ('mecanicos', (100, 40, 234, 140), 28, [(90, 160), (90, 122), (140, 124), (148, 134), (120, 160)]), 'blade': ('mecanicos', (412, 26, 622, 153), 42, [(400, 154), (400, 105), (428, 112), (432, 126), (452, 134), (462, 146), (450, 154)]), 'layer': ('mecanicos', (796, 45, 886, 133), 26, [(872, 112), (886, 112), (886, 133), (872, 133)]), 'seeker': ('mecanicos', (784, 120, 813, 153), 11), 'wasp': ('mecanicos', (1106, 24, 1244, 154), 33),
  'ironclad': ('mecanicos', (52, 206, 300, 350), 58), 'bomber': ('mecanicos', (392, 204, 632, 346), 60), 'barrier': ('mecanicos', (730, 206, 960, 346), 56), 'stalker': ('mecanicos', (1070, 204, 1286, 348), 54, [(1060, 330), (1060, 296), (1076, 298), (1080, 316)], [(1112, 350), (1112, 326), (1146, 326), (1150, 350)]),
  'dread': ('mecanicos', (48, 408, 432, 573), 138), 'walker': ('mecanicos', (532, 390, 832, 573), 112), 'fortress': ('mecanicos', (922, 386, 1304, 573), 182),
  'laserturret': ('mecanicos', (122, 632, 236, 723), 32), 'flak': ('mecanicos', (424, 628, 578, 728), 40), 'rail': ('mecanicos', (730, 624, 948, 728), 56), 'emp': ('mecanicos', (1118, 618, 1230, 728), 28),
  'turretgun': ('mecanicos', (424, 628, 578, 706), 40, [(424, 670), (424, 706), (578, 706), (578, 692), (560, 688), (540, 694), (520, 690), (494, 690), (478, 672)]),
  'swarmer': ('velo', (54, 62, 186, 136), 30), 'finned': ('velo', (203, 54, 300, 147), 25), 'spinner2': ('velo', (546, 42, 694, 152), 36), 'beetle': ('velo', (790, 44, 947, 151), 38), 'parasite': ('velo', (1069, 86, 1158, 120), 26),
  'reaper': ('velo', (52, 222, 322, 334), 108), 'weaver': ('velo', (438, 224, 698, 330), 66), 'carrier': ('velo', (784, 220, 956, 336), 44), 'plasma': ('velo', (1088, 222, 1290, 334), 56),
  'cruiser': ('velo', (50, 402, 458, 558), 140), 'frigate': ('velo', (498, 388, 892, 559), 140), 'behemoth': ('velo', (950, 404, 1300, 559), 126),
  'bioturret': ('velo', (102, 629, 246, 696), 40), 'cannon': ('velo', (356, 636, 494, 723), 38), 'spike': ('velo', (620, 625, 720, 724), 27), 'spores': ('velo', (814, 630, 942, 723), 40),
  'coil': ('terreno', (36, 350, 158, 484), 48), 'tube': ('terreno', (174, 350, 292, 484), 48), 'boiler': ('terreno', (303, 350, 437, 484), 54), 'crystals': ('terreno', (471, 352, 589, 484), 50), 'ruins': ('terreno', (590, 352, 741, 484), 62), 'obelisk': ('terreno', (741, 352, 873, 484), 56),
  'roots': ('terreno', (471, 77, 665, 263), 80), 'column': ('terreno', (680, 77, 772, 263), 38), 'column2': ('terreno', (784, 77, 874, 263), 38), 'barrierblock': ('terreno', (641, 571, 706, 632), 26), 'gemblock': ('terreno', (717, 571, 764, 631), 20), 'barrel': ('terreno', (779, 571, 809, 632), 15), 'platform': ('terreno', (409, 586, 578, 650), 60),
  'eggs': ('terreno', (648, 667, 687, 727), 18), 'eggs2': ('terreno', (699, 667, 737, 727), 18), 'riftmine': ('terreno', (755, 667, 807, 727), 22), 'farcity': ('terreno', (918, 566, 1068, 660), 60), 'satellite': ('terreno', (1068, 570, 1174, 648), 42), 'farhulk': ('terreno', (1200, 570, 1306, 652), 42), 'farruin': ('terreno', (924, 660, 1068, 724), 58), 'farship': ('terreno', (1077, 646, 1206, 725), 52), 'gemrock': ('terreno', (1216, 660, 1304, 724), 35),
  'bulkhead': ('tuneles', (24, 225, 321, 368), 128), 'fan': ('tuneles', (1171, 225, 1320, 368), 60), 'catwalk': ('tuneles', (822, 594, 1055, 737), 93), 'floor': ('tuneles', (24, 149, 571, 183), 219), 'ceiling': ('tuneles', (24, 40, 571, 75), 219), 'pillar': ('tuneles', (748, 225, 801, 368), 22), 'truss': ('tuneles', (833, 225, 898, 368), 26), 'crateface': ('tuneles', (1059, 424, 1108, 472), 20), 'rubble': ('tuneles', (1108, 424, 1170, 473), 25), 'cube': ('tuneles', (1057, 490, 1123, 554), 25), 'amethyst': ('tuneles', (1130, 488, 1184, 554), 22),
  'rockbig': ('tuneles', (1154, 636, 1231, 701), 42), 'rockmid': ('tuneles', (1123, 613, 1162, 649), 20), 'debris': ('tuneles', (1233, 606, 1289, 650), 22), 'torch': ('tuneles', (655, 409, 809, 553), 62),
}
# The inside of the living creature.
FRESH.update({
  'virus': ('organico-escenas', (972, 444, 1057, 525), 32), 'cellgold': ('organico-escenas', (1174, 627, 1228, 672), 22), 'cellviolet': ('organico-escenas', (1232, 651, 1283, 693), 21), 'bone1': ('organico-escenas', (1132, 608, 1176, 646), 18), 'bone2': ('organico-escenas', (1132, 667, 1182, 705), 20), 'bone3': ('organico-escenas', (1265, 611, 1304, 643), 16),
  'tentacles': ('organico-escenas', (686, 424, 783, 539), 44), 'geyser': ('organico-escenas', (285, 421, 376, 539), 42), 'geyser2': ('organico-escenas', (450, 421, 533, 539), 38), 'heart': ('organico-escenas', (1075, 243, 1325, 361), 120), 'roe': ('organico-escenas', (811, 478, 892, 539), 36), 'tumour': ('organico-escenas', (1075, 488, 1152, 539), 34), 'glands': ('organico-escenas', (20, 421, 137, 480), 52), 'strands': ('organico-escenas', (680, 599, 1056, 715), 150),
  'teeth': ('organico-bloques', (1159, 213, 1317, 287), 62), 'spikeball': ('organico-bloques', (387, 654, 472, 739), 32), 'isle': ('organico-bloques', (976, 526, 1102, 584), 54), 'isle2': ('organico-bloques', (1136, 526, 1302, 585), 70), 'valve': ('organico-bloques', (549, 658, 695, 736), 128),
  'glowcell': ('organico-variantes', (1100, 676, 1150, 728), 24), 'neuron': ('organico-variantes', (1259, 672, 1323, 736), 32), 'sac': ('organico-variantes', (609, 671, 650, 736), 18), 'grapes': ('organico-variantes', (670, 675, 710, 733), 18),
})
# Twenty ships that came in two sheets, already cut one by one.
FRESH.update({
  'bathy': ('ships/bathy', (0, 0, 553, 224), 74),
  'nacre': ('ships/nacre', (0, 0, 575, 214), 72),
  'arsenal': ('ships/arsenal', (0, 0, 577, 219), 74),
  'icebreaker': ('ships/icebreaker', (0, 0, 596, 219), 74),
  'corsair': ('ships/corsair', (0, 0, 594, 237), 80),
  'biodome': ('ships/biodome', (0, 0, 598, 218), 78),
  'dynamo': ('ships/dynamo', (0, 0, 595, 247), 76),
  'obsidian': ('ships/obsidian', (0, 0, 594, 228), 74),
  'ribbon': ('ships/ribbon', (0, 0, 587, 215), 76),
  'bubble': ('ships/bubble', (0, 0, 591, 224), 74),
  'comet': ('ships/comet', (0, 0, 569, 230), 70),
  'triplane': ('ships/triplane', (0, 0, 543, 196), 68),
  'raven': ('ships/raven', (0, 0, 568, 226), 72),
  'grappler': ('ships/grappler', (0, 0, 576, 216), 76),
  'dragonfly': ('ships/dragonfly', (0, 0, 551, 198), 68),
  'lancer': ('ships/lancer', (0, 0, 613, 171), 82),
  'rocket': ('ships/rocket', (0, 0, 558, 214), 72),
  'mercy': ('ships/mercy', (0, 0, 575, 214), 76),
  'eagle': ('ships/eagle', (0, 0, 536, 246), 70),
  'pinkbolt': ('ships/pinkbolt', (0, 0, 603, 202), 74),
})
for i, (x, y) in enumerate([(328, 166), (659, 155), (989, 155), (1319, 149)]): FRESH[f'dorsal{i}'] = ('nave', (x - 238, y - 92, x + 3, y + 84), 58, [(0, 233), (1344, 233), (1344, 260), (0, 260)])
for i, (x, y) in enumerate([(328, 657), (658, 653), (989, 655), (1319, 656)]): FRESH[f'ventral{i}'] = ('nave', (x - 238, y - 92, x + 3, y + 84), 58, [(0, 714), (1344, 714), (1344, 756), (0, 756)])
SHEETS = {}
def sheet(n):
    if n not in SHEETS: SHEETS[n] = Image.open(ROOT / (f'art/{n}.webp' if '/' in n else f'art/sheets/{n}.webp')).convert('RGBA')
    return SHEETS[n]
# What shines in some drawings, by tone: cyan, violet, green, yellow, pink and orange. Orange counts only when it is very bright.
LIGHT, TONES = {}, {'c': (158, 216), 'v': (250, 305), 'g': (118, 158), 'y': (48, 82), 'p': (318, 352), 'o': (4, 52)}
def lit(c, top, sat, tones):
    r, g, b = c[..., 0], c[..., 1], c[..., 2]; d = np.maximum(sat, 1); hue = np.where(top == r, (g - b) / d % 6, np.where(top == g, (b - r) / d + 2, (r - g) / d + 4)) * 60; out = np.zeros_like(top)
    for t in tones: a, z = TONES[t]; out = np.maximum(out, ((hue > a) & (hue < z)) * (np.clip((top - 222) / 22, 0, 1) * np.clip((sat - 120) / 40, 0, 1) if t == 'o' else 1))
    return out
def fresh(name):
    n, box, units, *gone = FRESH[name]; a = np.asarray(sheet(n).crop(box), 'float32').copy(); h, w = a.shape[:2]
    if n in ('organico-bloques', 'organico-variantes') and name not in ('glowcell', 'neuron'): a[(a[..., 2] > a[..., 0] + 8) & (a[..., 1] > a[..., 0] - 4)] = 0 # blue lines of the grid
    for z in gone: m = Image.new('L', (w, h)); ImageDraw.Draw(m).polygon([(x - box[0], y - box[1]) for x, y in z], fill=255); a[np.asarray(m) > 0] = 0
    if name == 'glowcell': m = grow(shrink(a[..., 3] > 130, 1), 3); a[~m] = 0 # without the grid of the sheet
    al = a[..., 3]; al[al < 6] = 0
    if '/' not in n: al[crumbs(al > 5)] = 0
    c = a[..., :3]; top = c.max(2); sat = top - c.min(2); hot = np.clip((top - 150) / 70, 0, 1) * np.clip((sat - 50) / 50, 0, 1); near = grow((hot > .5) & (al > 40), 4); hot = np.maximum(hot, np.clip((top - 205) / 35, 0, 1) * near)
    if name in LIGHT: hot *= lit(c, top, sat, LIGHT[name]); al *= pieces(al > 40, 600) # vivid paint is not light
    thin = np.clip((235 - al) / 60, 0, 1); e = c * hot[..., None] * al[..., None] / 255 * (.55 + .45 * thin[..., None]); al = al * (1 - hot * thin); p = np.dstack([c, al, e]).astype('float32'); k = units * 2.5 / w; return resize(p, k) if k < 1 else p
# ---- Sheets painted on a dark background. name: (sheet, box, width in units, zones to erase) ----
DARK = {
  'crystalling': ('enemigos-2', (48, 60, 192, 156), 30), 'mosquito': ('enemigos-2', (228, 44, 364, 166), 34), 'disk': ('enemigos-2', (412, 70, 560, 162), 33), 'shards': ('enemigos-2', (616, 44, 726, 162), 28), 'mechabug': ('enemigos-2', (796, 50, 922, 166), 31), 'jelly': ('enemigos-2', (982, 48, 1120, 166), 40), 'jet': ('enemigos-2', (1146, 54, 1306, 152), 38),
  'fangmaw': ('enemigos-2', (44, 240, 226, 352), 50), 'crystalgun': ('enemigos-2', (250, 230, 460, 352), 54), 'strike': ('enemigos-2', (464, 228, 684, 352), 56), 'carapace': ('enemigos-2', (698, 226, 868, 352), 48), 'sentry': ('enemigos-2', (916, 230, 1094, 352), 48), 'skimmer': ('enemigos-2', (1112, 232, 1312, 352), 54),
  'leviathan': ('enemigos-2', (48, 410, 368, 538), 138), 'gunner': ('enemigos-2', (374, 412, 668, 540), 134), 'golem': ('enemigos-2', (704, 404, 962, 538), 116), 'brooder': ('enemigos-2', (1024, 410, 1286, 540), 118),
  'artillery': ('enemigos-2', (264, 602, 436, 722), 48), 'crystalmine': ('enemigos-2', (726, 598, 848, 722), 31), 'pillarlaser': ('enemigos-2', (1172, 592, 1280, 722), 40),
  'sentinel': ('centinela', (138, 90, 1258, 530), 290, [(138, 128), (284, 128), (284, 170), (138, 170)], [(138, 226), (268, 226), (318, 276), (306, 284), (262, 256), (138, 256)], [(790, 92), (940, 92), (940, 122), (806, 122), (768, 150), (758, 142)], [(1040, 170), (1258, 170), (1258, 198), (1068, 198), (1034, 218), (1024, 210)], [(138, 474), (322, 474), (352, 438), (366, 446), (334, 500), (138, 500)], [(784, 470), (806, 488), (1000, 488), (1000, 516), (796, 516), (770, 470)]),
  'titan': ('titan-abisal', (164, 84, 1264, 522), 290, [(150, 120), (262, 120), (292, 188), (150, 188)]), 'spore': ('titan-fases', (902, 462, 974, 536), 22), 'spore2': ('titan-fases', (1092, 452, 1194, 544), 30),
  'goliath': ('goliath', (30, 128, 458, 274), 214, [(30, 120), (170, 120), (170, 146), (30, 146)]), 'goliath2': ('goliath', (462, 128, 890, 274), 214, [(462, 120), (596, 120), (596, 146), (462, 146)]), 'escort': ('goliath', (1182, 364, 1230, 414), 21),
  'chestgold': ('recompensas', (406, 702, 458, 750), 26), 'chestdiamond': ('recompensas', (465, 702, 519, 750), 28), 'coins': ('recompensas', (767, 708, 806, 746), 13),
  'pillarcrystal': ('cristal', (738, 226, 808, 368), 40), 'icicles': ('cristal', (832, 226, 902, 286), 38), 'spikes': ('cristal', (832, 298, 902, 368), 38), 'bluetorch': ('cristal', (656, 410, 808, 552), 62), 'bluecube': ('cristal', (1056, 488, 1124, 554), 25),
}
# Thirty more ships, one in each picture. Their flames and smoke are erased.
RECT = lambda x0, y0, x1, y1: [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
FRESH.update({
  'tempest': ('ships/tempest', (290, 108, 1178, 658), 64), 'ironbore': ('ships/ironbore', (188, 100, 1258, 666), 72, [(325, 80), (526, 80), (505, 180), (470, 206), (430, 206), (385, 180), (330, 130)]), 'seraph': ('ships/seraph', (250, 90, 1242, 672), 66, RECT(240, 305, 284, 455)),
  'devourer': ('ships/devourer', (96, 101, 1220, 665), 72), 'cryos': ('ships/cryos', (238, 118, 1264, 640), 68, RECT(230, 240, 299, 366), RECT(230, 392, 299, 520)), 'eclipse': ('ships/eclipse', (194, 126, 1224, 654), 64, RECT(190, 285, 259, 356), RECT(190, 356, 230, 450), RECT(194, 595, 278, 640), RECT(430, 150, 496, 190)),
  'bulwark': ('ships/bulwark', (134, 105, 1286, 638), 92, RECT(130, 270, 170, 334), RECT(130, 530, 170, 600)), 'ouroboros': ('ships/ouroboros', (303, 55, 1168, 700), 76, RECT(300, 275, 322, 330), RECT(300, 425, 322, 480)), 'ronin': ('ships/ronin', (285, 113, 1100, 652), 62, RECT(280, 325, 304, 425)), 'bloom': ('ships/bloom', (296, 114, 1222, 645), 70, RECT(290, 180, 344, 305), RECT(290, 455, 344, 560)),
})
FRESH.update({
  'helios': ('ships/solaris', (183, 62, 1180, 698), 74, RECT(180, 285, 279, 480), RECT(1178, 350, 1290, 460)), 'leviatan': ('ships/leviatan', (135, 88, 1220, 668), 84, RECT(20, 340, 180, 420), RECT(290, 280, 407, 345), RECT(290, 418, 407, 480)), 'singularity': ('ships/singularity', (306, 66, 1162, 692), 66, RECT(100, 250, 308, 364), RECT(100, 396, 308, 500)),
  'magma': ('ships/magma', (196, 178, 1252, 582), 78, RECT(350, 120, 500, 212), RECT(760, 185, 820, 250), RECT(1165, 130, 1215, 218), RECT(410, 548, 500, 600), RECT(1189, 500, 1235, 552), RECT(30, 330, 197, 440), RECT(90, 230, 233, 320), RECT(90, 440, 233, 530)), 'prismatic': ('ships/prismatic', (255, 47, 1253, 712), 74, RECT(80, 285, 299, 355), RECT(80, 405, 299, 475)),
  'mantis': ('ships/mantis', (214, 117, 1260, 656), 70, RECT(60, 270, 222, 365), RECT(60, 365, 220, 470)), 'chronos': ('ships/chronos', (252, 105, 1212, 650), 70, RECT(50, 320, 262, 435), RECT(1178, 352, 1290, 408)), 'scrap': ('ships/scrap', (230, 134, 1192, 627), 74, [(130, 195), (238, 195), (238, 272), (130, 272)], RECT(370, 165, 434, 216), RECT(505, 588, 580, 640), RECT(30, 325, 230, 445), RECT(120, 455, 283, 520)),
  'railgun': ('ships/railgun', (205, 140, 1274, 621), 80, RECT(0, 300, 221, 349), RECT(0, 349, 206, 416), RECT(0, 416, 221, 465)), 'hive': ('ships/hive', (173, 89, 1256, 609), 84, RECT(10, 338, 206, 396), RECT(60, 396, 242, 440), RECT(1226, 440, 1300, 465)),
})
FRESH.update({
  'ark': ('ships/ark', (110, 60, 1250, 690), 80, RECT(50, 310, 272, 430)), 'orrery': ('ships/orrery', (185, 45, 1265, 712), 88, RECT(20, 290, 222, 338), RECT(20, 338, 187, 420), RECT(20, 420, 222, 470)), 'nautilus': ('ships/nautilus', (150, 45, 1240, 710), 88, RECT(10, 306, 227, 456)),
  'precursor': ('ships/obelisk', (235, 90, 1202, 678), 84, RECT(20, 240, 246, 350), RECT(20, 415, 246, 520), RECT(1056, 346, 1344, 412)), 'claw': ('ships/claw', (222, 120, 1242, 642), 84, RECT(30, 170, 264, 312), RECT(30, 312, 224, 450), RECT(30, 450, 264, 560), RECT(236, 304, 288, 333), RECT(236, 431, 288, 461)),
  'diamond': ('ships/diamond', (284, 68, 1112, 690), 70, RECT(20, 286, 311, 468), RECT(1080, 220, 1120, 340), RECT(1080, 420, 1120, 530)), 'loco': ('ships/loco', (230, 138, 1232, 694), 84, [(330, 40), (760, 40), (760, 201), (640, 201), (560, 196), (500, 190), (450, 160), (330, 130)], [(60, 215), (240, 215), (290, 262), (325, 300), (350, 335), (344, 366), (60, 366)], RECT(60, 366, 283, 466), RECT(60, 466, 344, 600)),
  'angler': ('ships/angler', (150, 90, 1240, 676), 86, RECT(10, 296, 235, 464)), 'crane': ('ships/crane', (286, 88, 1256, 680), 72, [(60, 262), (290, 268), (322, 300), (322, 362), (60, 362)], RECT(60, 412, 322, 510)), 'legion': ('ships/legion', (290, 86, 1108, 680), 78, RECT(80, 292, 309, 345), RECT(80, 345, 291, 412), RECT(80, 412, 309, 484), RECT(200, 130, 306, 175), RECT(200, 588, 306, 628), RECT(1050, 334, 1344, 424)),
})
# Blocks of crystal, painted on white paper with a grid.
WHITE = {
  'islebig': (806, 488, 938, 580), 'islemid': (696, 512, 788, 580), 'pedestal': (680, 641, 737, 734), 'pedestal2': (755, 641, 831, 734), 'gemfloat': (600, 650, 662, 724), 'glasspillar': (383, 330, 428, 426), 'glasspillar2': (455, 330, 503, 426), 'arch': (400, 487, 488, 583), 'gemfloor': (41, 672, 128, 734), 'gemceil': (137, 642, 228, 701),
}
def white(name):
    """The paper is what can be reached from the edge without crossing the black outline."""
    a = np.asarray(sheet('cristal-bloques').convert('RGB').crop(WHITE[name]), 'float32').copy(); h, w = a.shape[:2]; top = a.max(2); sat = top - a.min(2); paper = (a.min(2) > 176) & (sat < 46); out = flood(paper); soft = blur(out.astype('float32'), .7); al = np.clip(1 - soft * 1.5, 0, 1) * 255; al[out] = 0
    edge = grow(out, 1) & ~out & (top > 150); al[edge] *= .35; hot = np.clip((top - 170) / 60, 0, 1) * np.clip((sat - 45) / 50, 0, 1) * (al / 255); p = np.dstack([a, al, a * hot[..., None] * .5]).astype('float32'); return p
# The fleet of the players: a ship, its orb and its drone for each class. The flames are left out, the game draws its own.
DARK.update({
  'bastion': ('flota', (528, 150, 766, 322), 62), 'phantom': ('flota', (936, 156, 1200, 318), 60, [(930, 204), (956, 204), (956, 266), (930, 266)]), 'solaris': ('flota', (98, 476, 334, 648), 58, [(90, 470), (117, 470), (117, 606), (90, 606)]), 'weaver_ship': ('flota', (478, 474, 769, 648), 68), 'prism': ('flota', (936, 474, 1196, 648), 60, [(930, 538), (974, 538), (974, 598), (930, 598)]),
  'orb_vanguard': ('flota', (350, 154, 430, 224), 22), 'orb_bastion': ('flota', (780, 152, 860, 224), 22), 'orb_phantom': ('flota', (1210, 150, 1290, 224), 22), 'orb_solaris': ('flota', (354, 478, 432, 548), 22), 'orb_weaver': ('flota', (780, 476, 862, 548), 22), 'orb_prism': ('flota', (1210, 474, 1288, 548), 22),
  'bit_vanguard': ('flota', (362, 250, 418, 300), 20), 'bit_bastion': ('flota', (792, 250, 848, 300), 18), 'bit_phantom': ('flota', (1218, 248, 1282, 300), 22), 'bit_solaris': ('flota', (356, 578, 436, 624), 24), 'bit_weaver': ('flota', (790, 574, 850, 624), 20), 'bit_prism': ('flota', (1222, 574, 1280, 626), 18),
})
# Drawings of crystal and jelly, that have no black outline: their body is all that stands out from the background, or they
# would be cut hollow. How much it has to stand out.
CLEAR = dict(crystalling=46, jelly=40, crystalmine=52, pillarlaser=52, golem=46, icicles=40, spikes=40, pillarcrystal=40, bluecube=30, orb_vanguard=60, orb_prism=60, bit_prism=50, bluetorch=34)
def dark(name):
    """The black outline is the wall: what shines outside it becomes light, what is inside becomes the drawing."""
    n, box, units, *gone = DARK[name]; c = np.asarray(sheet(n).crop(box).convert('RGB'), 'float32').copy(); h, w = c.shape[:2]; yy, xx = np.mgrid[0:h, 0:w] / max(h, w); M = np.stack([np.ones_like(xx), xx, yy, xx * yy, xx * xx, yy * yy], -1)
    ring = np.zeros((h, w), bool); ring[:4] = ring[-4:] = ring[:, :4] = ring[:, -4:] = True; k = np.median(c[ring], 0); ok = ring & (np.abs(c - k).max(2) < 14); fit = np.linalg.lstsq(M[ok], c[ok], rcond=None)[0]; bg = M @ fit; bg = np.clip(bg, k - 12, k + 12)
    d = c - bg; far = np.abs(d).max(2); lum = c.max(2); sat = lum - c.min(2) - (bg.max(2) - bg.min(2)); ink = (d.max(2) < -7) | ((lum < bg.max(2) - 6)); grey = (d.max(2) > 12) & (sat < 22)
    wall = grow(ink, 1) | grey; free = (far < 9) | ((d.min(2) > -9) & (d.max(2) > 6) & ~grey); free &= ~wall; seed = np.zeros((h, w), bool); seed[0] = seed[-1] = seed[:, 0] = seed[:, -1] = True; outside = flood(free); body = ~outside
    for z in gone: m = Image.new('L', (w, h)); ImageDraw.Draw(m).polygon([(x - box[0], y - box[1]) for x, y in z], fill=255); q = np.asarray(m) > 0; body &= ~q; outside |= q; d[q] = 0
    if name in CLEAR:
        bright = far > CLEAR[name]
        for z in gone: bright &= ~q
        if name == 'bluetorch': bright[int(h * .8):] = True # its base is stone, as wide as the cut
        old = pieces(shrink(~outside, 3), 40) & (name != 'bluetorch'); body = pieces(~flood(~bright) | (grow(old, 4) & ~outside), 14)
    body = grow(shrink(body, 1), 1) & body; keep = pieces(body, 14)
    al = keep.astype('float32') * 255
    if name in CLEAR: al = np.minimum(al, blur(al, .8) * 1.35).clip(0, 255)
    light = np.clip(d, 0, 255) * (1 - keep[..., None]); light[light.max(2) < 10] = 0
    top = c.max(2); s2 = top - c.min(2); hot = np.clip((top - 165) / 60, 0, 1) * np.clip((s2 - 60) / 50, 0, 1) * keep; e = c * hot[..., None] * .55 + light * .8; colour = np.where(keep[..., None], c, 0); p = np.dstack([colour, al, e]).astype('float32'); z = units * 2.5 / w; return resize(p, z) if z < 1 else p
def interface():
    """Buttons and frames of the offers, and the messages (the rest is the kit: scripts/kit.py). The texts painted on them are covered, because the game writes its own."""
    U = sheet('interfaz'); out = ROOT / 'src/art/interface'; out.mkdir(exist_ok=True); save = lambda im, n: im.save(out / f'{n}.webp', quality=92, method=6)
    def wipe(im, *boxes):
        a = np.asarray(im).copy()
        for x0, y0, x1, y1 in boxes: z = a[y0:y1, x0:x1].reshape(-1, 4); dark = z[z[:, :3].max(1) < 62]; a[y0:y1, x0:x1] = np.median(dark if len(dark) else z, 0)
        return Image.fromarray(a)
    def pill(x0, y0, x1, y1, end=26):
        a = np.asarray(U.crop((x0, y0, x1, y1))); return Image.fromarray(np.hstack([a[:, :end], np.repeat(a[:, end - 1:end], 8, 1), a[:, -end:]]))
    save(pill(25, 567, 160, 597), 'button'); save(pill(748, 103, 886, 135), 'button-hot')
    save(wipe(U.crop((487, 518, 769, 584)), (56, 14, 226, 54)), 'warning'); save(wipe(U.crop((500, 594, 758, 674)), (28, 14, 230, 46), (66, 52, 200, 66)), 'clear'); save(U.crop((1072, 301, 1163, 395)), 'pilot'); save(U.crop((1170, 301, 1310, 395)), 'scope')
    for name, x, y in (('blue', 112, 62), ('purple', 697, 62), ('gold', 112, 381), ('diamond', 697, 381)): # frames of the offers, empty
        im = sheet('marcos').crop((x - 4, y - 4, x + 540, y + 280)); under = Image.new('RGBA', im.size, (0, 0, 0, 0))
        if name == 'diamond': ImageDraw.Draw(under).polygon([(34, 44), (510, 44), (528, 62), (528, 258), (510, 274), (34, 274), (16, 258), (16, 62)], fill=(12, 34, 50, 255)) # its glass is almost clear: something dark behind it
        under.alpha_composite(im); save(under, 'tier-' + name)
def one(n): return fresh(n) if n in FRESH else dark(n) if n in DARK else white(n)
def portrait(n):
    """A ship as large as its original allows, for the hangar of the workshop."""
    if n == 'skarrh': p = skarrh(281)
    else:
        book = FRESH if n in FRESH else DARK; was = book[n]; f, box, _, *gone = was
        if n == 'dorsal0': gone = [*gone, RECT(80, 112, 98, 190)] # what is left of its flames
        book[n] = (f, box, min(480, box[2] - box[0]) / 2.5, *gone); p = one(n); book[n] = was
        if n == 'dorsal0': p = ramp(p, RED, limit=62, keep=np.clip((np.linspace(0, 1, p.shape[1])[None, :].repeat(p.shape[0], 0) - .10) * 14, 0, 1), gain=1.25)
    al = np.maximum(p[..., 3:4] / 255, p[..., 4:].max(2, keepdims=True) / 255 * .7).clip(0, 1); c = (p[..., :3] * p[..., 3:4] / 255 + p[..., 4:] * .7) / np.maximum(al, .01); im = Image.fromarray(np.dstack([c, al * 255]).clip(0, 255).astype('uint8')); im.crop(im.getchannel('A').point(lambda v: 255 * (v > 20)).getbbox()).save(ROOT / f'src/art/interface/ship-{n}.webp', quality=90, alpha_quality=100, method=6)
def portraits():
    with Pool(4) as pool: pool.map(portrait, ['dorsal0', *('weaver_ship' if n == 'weaver' else n for n in SHIPS)])
def main():
    cuts = {n: cut(n) for n in CUTS}; ships(cuts); art = {n: v if isinstance(v, np.ndarray) else split(v) for n, v in cuts.items()}; art['skarrh'] = skarrh(); T, Lc, Hv = art['titan'], art['leech'], art['harvester']; rnd = np.random.default_rng(3)
    # Star-Eater: a ring of jaws that close towards the middle, tentacles outside, and a burning core.
    jaw = crop(Hv, 0, 0, 78, 44); arm = crop(Lc, 86, 0, 174, 31); fork = crop(T, 312, 52, 392, 106); hotter = [[1.05, .1, .12], [.05, .62, .1], [.1, .12, .62]]; core = tint(art['rings'], [[.5, .4, .55], [.1, .22, .1], [.15, .3, .5]])
    def eater(R, jaws, arms, k, spikes=False):
        S = int(R * 2.02) * 2 // 2; c = blank(S, S); m = S / 2
        for i in range(arms): a = i / arms * 360 + 9; q = turn(resize(arm if i % 2 else flipy(arm), k * (.86 + rnd.random() * .3)), -a); r = R * .74; put(c, tint(q, hotter), m + np.cos(np.radians(a)) * r, m + np.sin(np.radians(a)) * r, .92)
        yy, xx = np.mgrid[0:S, 0:S]; disc = np.hypot(xx - m, yy - m) < R * .5; c[disc] = (16, 7, 16, 255, 0, 0, 0)
        for ring, (n, rr, kk, dk) in enumerate([(jaws, .50, 1.0, .62), (jaws, .43, .92, 1.0)]):
            for i in range(n): a = (i + ring * .5) / n * 360; q = turn(resize(jaw, k * kk), -a); put(c, tint(q, hotter), m + np.cos(np.radians(a)) * R * rr, m + np.sin(np.radians(a)) * R * rr, dk)
            if ring == 0:
                for i in range(n + 2): a = i / (n + 2) * 360 + 5; q = turn(resize(fork, k * .95), -a); put(c, tint(q, hotter), m + np.cos(np.radians(a)) * R * .70, m + np.sin(np.radians(a)) * R * .70)
        put(c, resize(core, R * .42 / core.shape[0]), m, m); return c
    art['eater'] = eater(114, 7, 9, .92); art['maw'] = eater(200, 9, 13, 1.55)
    # Void Kraken: a giant leech with many more arms.
    k = blank(534, 384); tail = crop(Lc, 74, 0, 190, 84); tail[..., 4:] *= .55
    for a, x, y, z, d in [(38, 330, 70, 1.9, .55), (-38, 330, 320, 1.9, .55), (22, 380, 110, 2.0, .7), (-22, 380, 280, 2.0, .7), (8, 400, 170, 2.1, .85), (-8, 400, 220, 2.1, .85)]: put(k, turn(resize(tail if a > 0 else flipy(tail), z), a), x, y, d)
    put(k, resize(Lc, 2.35), 236, 196); art['kraken'] = k
    # Solaris-Gloria: an ivory and gold battleship around the guns of the titan.
    gun = poly(T, [(85, 149), (124, 138), (144, 128), (187, 119), (198, 129), (195, 146), (174, 168), (147, 164), (104, 181), (87, 179)]); GOLD = [(12, 9, 18), (52, 40, 58), (112, 92, 100), (178, 158, 142), (236, 220, 190), (255, 248, 226)]; amber = [[.75, .1, .5], [.3, .55, .22], [.18, .2, .35]]
    s = blank(480, 212); hull = warm(ramp(resize(Hv, 2.25, 1.75), GOLD, 74, gain=1.25)); plane = split(cut('ship')); wings = [ramp(flipx(resize(poly(plane, q), 2.3)), GOLD, 60, gain=1.2) for q in ([(13, 4), (30, 5), (56, 26), (74, 33), (24, 33)], [(1, 85), (22, 85), (70, 62), (26, 62)])]
    put(s, wings[0], 372, 40, .9); put(s, wings[1], 372, 172, .9); put(s, resize(gun, 1.25), 150, 42, .85); put(s, hull, 262, 106); put(s, resize(gun, 1.35), 168, 168); put(s, resize(flipy(gun), .9), 300, 34, .95); art['gloria'] = s
    art['big'] = resize(T, 1.32); del art['titan']; art['titan'] = art.pop('big')
    with Pool(4) as pool: shapes = pool.map(one, [*FRESH, *DARK, *WHITE], 4) # the pieces do not depend on each other
    shapes = dict(zip([*FRESH, *DARK, *WHITE], shapes)); art.update({n: shapes[n] for n in FRESH})
    for n in ('titan', 'sentinel', 'kraken'): art.pop(n, None)
    art.update({n: shapes[n] for n in DARK})
    for n in ('geyser', 'geyser2', 'torch', 'bluetorch', 'boiler'): art[n][..., 3:] *= np.clip(np.arange(art[n].shape[0]) / (art[n].shape[0] * .3), 0, 1)[:, None, None] ** 1.3 # smoke fades out at the top
    for i in range(4):
        for side in ('dorsal', 'ventral'): p = art[f'{side}{i}']; xx = np.linspace(0, 1, p.shape[1])[None, :].repeat(p.shape[0], 0); art[f'{side}{i}'] = ramp(p, RED, limit=62, keep=np.clip((xx - .10) * 14, 0, 1), gain=1.25)
    for n in ('ship', 'armed', 'gloria', 'needle0', 'eater', 'maw', 'needle', 'trio', 'gem', 'leech', 'harvester', 'neuron', 'fan', 'platform', 'truss', 'pillar', 'eggs', 'eggs2', 'riftmine', 'barrierblock', 'gemblock', 'bulkhead', 'floor', 'ceiling', 'farruin', 'fortress'): art.pop(n, None)
    for n in ('titan', 'sentinel'): art.pop(n, None) # they are giants, with their own files
    art.update({n: shapes[n] for n in WHITE})
    interface(); groups = {}
    for n in art: groups.setdefault(home(n), []).append(n)
    where, before = {}, json.load(open(ROOT / 'src/art/pieces.json'))
    for folder in ('ships', 'sheets', 'giants'): (ROOT / 'src/art' / folder).mkdir(parents=True, exist_ok=True)
    jobs = [(file, names, {n: art[n] for n in names}) for file, names in sorted(groups.items())]
    with Pool(4) as pool: where = dict(zip([j[0] for j in jobs], pool.starmap(pack, jobs, 1)))
    where['sheets/grounds'] = grounds(); icons(); portraits(); where = {**before, **where} # the bosses in pieces come from scripts/rigs.py
    json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':')); print({f: len(w) for f, w in where.items()})
SHIPS = ['skarrh', 'bastion', 'phantom', 'solaris', 'weaver', 'prism', 'tempest', 'ironbore', 'seraph', 'devourer', 'cryos', 'eclipse', 'bulwark', 'ouroboros', 'ronin', 'bloom', 'helios', 'leviatan', 'singularity', 'magma', 'prismatic', 'mantis', 'chronos', 'scrap', 'railgun', 'hive', 'ark', 'orrery', 'nautilus', 'precursor', 'claw', 'diamond', 'loco', 'angler', 'crane', 'legion', 'bathy', 'nacre', 'arsenal', 'icebreaker', 'corsair', 'biodome', 'dynamo', 'obsidian', 'ribbon', 'bubble', 'comet', 'triplane', 'raven', 'grappler', 'dragonfly', 'lancer', 'rocket', 'mercy', 'eagle', 'pinkbolt']
BOSSES = ['goliath', 'goliath2', 'reaper', 'spore', 'spore2', 'escort']
# Giants: the final bosses, cut large from the ship sheets (2.5 pixels a unit, never more than what the sheet has). Each one goes in its own file,
# that the game asks for when it gets near it. Its width in units is also in src/draw/giants.js.
GIANTS = {'mantis': ('mantis', 380), 'scrap': ('scrap', 385), 'quartz': ('prismatic', 400), 'engine': ('orrery', 430), 'kraken': ('nautilus', 430), 'devourer': ('devourer', 445), 'titan': ('titan', 440), 'sentinel': ('sentinel', 440),
  'claw': ('claw', 400), 'ironbore': ('ironbore', 400), 'leviatan': ('leviatan', 420), 'singularity': ('singularity', 342), 'cryos': ('cryos', 400), 'magma': ('magma', 410), 'bloom': ('bloom', 360), 'ouroboros': ('ouroboros', 340), 'hive': ('hive', 420), 'precursor': ('precursor', 380), 'angler': ('angler', 420), 'loco': ('loco', 400)}
for from_ in (FRESH, DARK): from_.update({f'big_{n}': (*from_[k][:2], w, *from_[k][3:]) for n, (k, w) in GIANTS.items() if k in from_})
ARMS = ['turretgun'] # What the weapons of the ship are made of.
# Two sheets with a transparent background: the pieces of the missions, and one set of large scenery for each kind of place.
PIECES = {
  'missions': ('misiones', {'medic': (22, 80, 330, 296, 84), 'freighter': (346, 98, 718, 268, 110), 'racer': (736, 116, 1062, 262, 52), 'derelict': (1074, 90, 1436, 284, 108), 'lifepod': (88, 384, 280, 686, 21), 'antenna': (340, 398, 716, 646, 78), 'drinker': (760, 386, 1050, 682, 42), 'charge': (1118, 386, 1412, 672, 31), 'pylon': (80, 734, 288, 1032, 42), 'reactor': (404, 734, 676, 1030, 54), 'emitter': (748, 734, 1064, 1036, 58), 'strongbox': (1096, 774, 1436, 996, 38)}),
  'places': ('escenario', {'spiral': (44, 6, 352, 338, 66), 'crane2': (388, 40, 720, 338, 76), 'vessel': (744, 48, 1060, 338, 68), 'dishrock': (28, 398, 352, 680, 108), 'drillrock': (364, 366, 716, 708, 118), 'gemmine': (732, 382, 1056, 700, 106), 'clutch': (8, 762, 360, 1034, 74), 'ribheart': (368, 722, 712, 1066, 124), 'drip': (720, 728, 1088, 1040, 78), 'monolith': (20, 1074, 356, 1426, 84), 'ruinisle': (364, 1086, 708, 1428, 116), 'gemarch': (692, 1090, 1080, 1420, 104)}),
}
LIGHT.update(medic='g', freighter='c', racer='', derelict='o', lifepod='g', antenna='c', drinker='v', charge='o', pylon='c', reactor='o', emitter='c', strongbox='cv', spiral='co', crane2='co', vessel='co', dishrock='o', drillrock='o', gemmine='c', clutch='y', ribheart='p', drip='y', monolith='cv', ruinisle='v', gemarch='cv')
FRESH.update({n: (sheet_, b[:4], b[4]) for sheet_, set_ in PIECES.values() for n, b in set_.items()}); WHERE = {n: 'sheets/' + g for g, (_, set_) in PIECES.items() for n in set_}
# The places: twelve sets with their backdrop, their ground (64 blocks), a material that repeats and four large pieces.
# What shines in each one, by tone: in its pieces and in its ground.
PLACES = {'01': ('c', 'c'), '02': ('o', 'o'), '03': ('oy', ''), '04': ('v', 'v'), '05': ('c', ''), '06': ('o', 'o'), '07': ('c', ''), '08': ('o', ''), '09': ('o', 'o'), '10': ('cpv', 'cpv'), '11': ('cp', ''), '12': ('', '')}
for n, (tones, _) in PLACES.items():
    for i in range(1, 5):
        f = f'entornos/{n}/pieza-{i}'; w, h = Image.open(ROOT / f'art/{f}.webp').size; id = f'p{n}_{i}'; FRESH[id] = (f, (0, 0, w, h), 92 * .88 * w / max(w, h)); WHERE[id] = 'sheets/places-' + n; LIGHT[id] = tones
# The enemies of each place: one picture for each, with a transparent background. Width in units (the same as `size` in src/data/bestiary.js) and what shines.
TONES['r'] = (0, 16)
BEASTS = dict(zip(sorted(p.stem for p in (ROOT / 'art/bestiario').glob('*.webp')), [
  (30, 'r'), (51, 'r'), (76, 'r'), (44, 'o'), (60, 'o'), (82, 'o'), (40, 'o'), (64, 'o'), (83, 'o'), (47, 'p'), (62, 'p'), (90, 'p'), (43, 'c'), (63, 'c'), (98, 'c'), (39, 'o'), (74, 'o'), (84, 'o'),
  (36, ''), (62, ''), (81, 'y'), (51, 'o'), (60, 'o'), (98, 'o'), (40, 'r'), (55, 'r'), (78, 'r'), (30, 'gc'), (66, 'gc'), (86, 'gc'), (37, 'o'), (60, 'o'), (91, ''), (35, 'o'), (66, 'o'), (112, 'o')]))
for n, (wide, tones) in BEASTS.items(): FRESH['foe_' + n] = (f'bestiario/{n}', (0, 0, *Image.open(ROOT / f'art/bestiario/{n}.webp').size), wide * 1.2); WHERE['foe_' + n] = 'sheets/bestiary'; LIGHT['foe_' + n] = tones
def grounds():
    """The ground of each place at the size of the game: 32 pixels a block. The backdrop and the skyline are copied, lighter."""
    art = {}
    def glow(a, tones):
        c = a[..., :3]; top = c.max(2); sat = top - c.min(2); hot = np.clip((top - 150) / 70, 0, 1) * np.clip((sat - 60) / 50, 0, 1) * (lit(c, top, sat, tones) if tones else 0); return np.dstack([a, c * hot[..., None] * .8 * a[..., 3:] / 255]).astype('float32')
    for n, (_, tones) in PLACES.items():
        at = lambda f: Image.open(ROOT / f'art/entornos/{n}/{f}.webp'); g = at('suelo').convert('RGBA'); s = Image.new('RGBA', (256, 256))
        for i in range(64): x, y = i % 8, i // 8; s.paste(g.crop((x * 80, y * 80, x * 80 + 80, y * 80 + 80)).resize((32, 32), Image.LANCZOS), (x * 32, y * 32))
        art['t_g' + n] = glow(np.asarray(s, 'float32'), tones); art['t_m' + n] = glow(np.asarray(at('material').convert('RGBA').resize((192, 192), Image.LANCZOS), 'float32'), tones)
        (ROOT / f'src/art/backdrops/{n}.webp').write_bytes((ROOT / f'art/entornos/{n}/fondo.webp').read_bytes()); at('relieve').save(ROOT / f'src/art/backdrops/{n}-near.webp', quality=74, alpha_quality=80, method=6)
    return pack('sheets/grounds', list(art), art)
# The icons of the game: the whole sheet of 200 (art/iconos/arsenal.webp, ten in a row) and, for each piece of the game, its number in it
# (art/iconos/juego.json, from 1). `perk-` is what the workshop sells, when it has a drawing of its own, and `evo-` a weapon that has evolved.
def icons():
    (ROOT / 'src/art/icons.webp').write_bytes((ROOT / 'art/iconos/arsenal.webp').read_bytes()); (ROOT / 'src/art/icons.json').write_bytes((ROOT / 'art/iconos/juego.json').read_bytes())
SCENERY = 'coil tube boiler crystals ruins obelisk roots column column2 catwalk crateface rubble cube amethyst rockbig rockmid debris torch virus cellgold cellviolet bone1 bone2 bone3 tentacles geyser geyser2 heart roe tumour glands strands teeth spikeball isle isle2 glowcell pillarcrystal icicles spikes bluetorch bluecube farcity satellite farhulk farship gemrock valve barrel sac grapes'.split() + list(WHITE)
def home(n):
    """The file where a drawing goes."""
    s = n.split('_')[-1].replace('weaver_ship', 'weaver') if n.startswith(('orb_', 'bit_')) or n == 'weaver_ship' else n
    if n.startswith('big_'): return 'giants/' + n[4:]
    if n in ARMS: return 'sheets/weapons'
    if n in WHERE: return WHERE[n]
    if n == 'weaver_ship': s = 'weaver'
    if n.startswith(('dorsal', 'ventral')) or n == 'broken' or s == 'vanguard': return 'ships/vanguard'
    if s in SHIPS and not (n == 'weaver'): return 'ships/' + s
    return 'sheets/' + ('bosses' if n in BOSSES else 'scenery' if n in SCENERY else 'items' if n in CUTS or n in ('chestgold', 'chestdiamond', 'coins') else 'enemies')
def pack(file, names, art):
    W = max(max(art[n].shape[1] for n in names), 1100 if file.startswith('sheets') else 240); x = y = row = right = 0; where = {}
    for n in sorted(names, key=lambda n: -art[n].shape[0]):
        h, w = art[n].shape[:2]
        if x + w > W: x = 0; y += row + 4; row = 0
        where[n] = [x, y, w, h]; x += w + 4; right = max(right, x - 4); row = max(row, h)
    W = right; H = y + row; big = blank(W, H)
    for n, (px, py, w, h) in where.items(): big[py:py + h, px:px + w] = art[n]
    # Direction of the surface: the shape swells towards its middle, and light tones stand out a little.
    al = big[..., 3] / 255; lum = blur((big[..., :3] @ np.array([.3, .59, .11], 'float32')) / 255 * al, .8); hi = blur(al, 2) * 3 + blur(al, 5) * 7 + blur(al, 11) * 12 + lum * 5; gy, gx = np.gradient(hi); nz = .75; ln = np.sqrt(gx ** 2 + gy ** 2 + nz * nz); nor = np.dstack([128 - gx / ln * 127, 128 - gy / ln * 127, np.full_like(gx, 200), np.full_like(gx, 255)])
    out = np.vstack([big[..., :4], nor, np.dstack([big[..., 4:], np.full_like(gx, 255)])]).clip(0, 255).astype('uint8'); Image.fromarray(out).save(ROOT / f'src/art/{file}.webp', quality=91, alpha_quality=100, method=6); return where
GROUPS = ('bosses', 'weapons', 'bestiary', *PIECES, *('places-' + n for n in PLACES))
def only(names):
    """python3 scripts/cut.py tempest hive giants: cuts again only those ships, and the groups that are named."""
    where = json.load(open(ROOT / 'src/art/pieces.json'))
    for group in GROUPS:
        if group in names: some = [n for n in (*FRESH, *DARK) if home(n) == 'sheets/' + group]; where['sheets/' + group] = pack('sheets/' + group, some, {n: one(n) for n in some})
    for g in [g for g in GIANTS if 'giants' in names or 'big_' + g in names]: where['giants/' + g] = pack('giants/' + g, ['big_' + g], {'big_' + g: one('big_' + g)})
    if 'grounds' in names: where['sheets/grounds'] = grounds()
    if 'icons' in names: icons()
    if 'portraits' in names: portraits()
    for n in [n for n in names if n not in (*GROUPS, 'grounds', 'icons', 'portraits', 'giants') and not n.startswith('big_')]: where['ships/' + n] = pack('ships/' + n, [n], {n: fresh(n)}); print('ships/' + n)
    json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
if __name__ == '__main__': only(sys.argv[1:]) if len(sys.argv) > 1 else main()

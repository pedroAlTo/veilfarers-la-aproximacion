"""Cuts the drawings out of art/lamina.webp and packs them in src/atlas.webp (colour + shape), src/atlas-glow.webp
(what shines by itself) and src/atlas.json (where each one is). Needs Python with Pillow and numpy.
The dark outline of each drawing marks what is solid. What shines outside the outline becomes light."""
import json, sys
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ROOT = Path(__file__).resolve().parent.parent
SHEET = Image.open(ROOT / 'art/lamina.webp').convert('RGB'); UP = 3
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
def skarrh():
    im = Image.open(ROOT / 'art/crimson-skarrh.webp').convert('RGBA').crop((99, 24, 380, 178)); k = 152 / im.width; a = np.asarray(im, 'float32'); p = np.dstack([a, np.zeros(a.shape[:2] + (3,), 'float32')]); p = resize(p, k); c = blank(p.shape[1] + 6, p.shape[0] + 6); edge = blank(*c.shape[1::-1]); put(edge, p, c.shape[1] / 2, c.shape[0] / 2); m = edge[..., 3] > 120
    c[..., 3] = grow(m, 1) * 255; c[..., :3] = (10, 8, 16); put(c, edge, c.shape[1] / 2, c.shape[0] / 2); body = c[..., :3]; mean = body @ np.array([.3, .59, .11], 'float32'); soft = blur(mean, 2); c[..., :3] = (body * .92 + (mean - soft)[..., None] * .9).clip(0, 255)
    return c
# ---- The other sheets come with a transparent background. ----
# name: (sheet, box, width in world units, zones to erase). They are stored at 2.5 pixels for each unit at most.
FRESH = {
  'scout': ('mecanicos', (100, 40, 234, 140), 28, [(90, 160), (90, 122), (140, 124), (148, 134), (120, 160)]), 'blade': ('mecanicos', (412, 26, 622, 153), 42, [(400, 154), (400, 105), (428, 112), (432, 126), (452, 134), (462, 146), (450, 154)]), 'layer': ('mecanicos', (796, 45, 886, 133), 26), 'seeker': ('mecanicos', (784, 120, 813, 153), 11), 'wasp': ('mecanicos', (1106, 24, 1244, 154), 33),
  'ironclad': ('mecanicos', (52, 206, 300, 350), 58), 'bomber': ('mecanicos', (392, 204, 632, 346), 60), 'barrier': ('mecanicos', (730, 206, 960, 346), 56), 'stalker': ('mecanicos', (1070, 204, 1286, 348), 54, [(1060, 330), (1060, 296), (1076, 298), (1080, 316)], [(1112, 350), (1112, 326), (1146, 326), (1150, 350)]),
  'dread': ('mecanicos', (48, 408, 432, 573), 138), 'walker': ('mecanicos', (532, 390, 832, 573), 112), 'fortress': ('mecanicos', (922, 386, 1304, 573), 182),
  'laserturret': ('mecanicos', (122, 632, 236, 723), 32), 'flak': ('mecanicos', (424, 628, 578, 728), 40), 'rail': ('mecanicos', (730, 624, 948, 728), 56), 'emp': ('mecanicos', (1118, 618, 1230, 728), 28),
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
# Pictures for the walls, at full size: 32 pixels are one tile.
def flat(n, box): FRESH['t_' + n[0]] = (n[1], box, (box[2] - box[0]) / 2.5)
for n, s, box in [('floor', 'tuneles', (26, 150, 570, 182)), ('ceil', 'tuneles', (26, 41, 570, 73)), ('door', 'tuneles', (25, 226, 320, 367)), ('meat', 'organico-bloques', (851, 362, 997, 439)), ('meat2', 'organico-bloques', (1040, 362, 1157, 439)), ('meat3', 'organico-bloques', (1200, 362, 1317, 439)), ('bonefloor', 'organico-bloques', (27, 255, 186, 287)), ('boneceil', 'organico-bloques', (27, 128, 186, 160)), ('gut', 'organico-bloques', (27, 378, 181, 422)), ('growth', 'organico-bloques', (998, 658, 1076, 736)), ('skin', 'organico-bloques', (1118, 658, 1196, 736)), ('bonecross', 'organico-bloques', (1239, 658, 1317, 736)), ('grate', 'terreno', (642, 572, 705, 631)), ('gems', 'terreno', (717, 571, 764, 631)), ('veinrock', 'terreno', (316, 184, 436, 262))]: flat((n, s), box)
for i, (x, y) in enumerate([(328, 166), (659, 155), (989, 155), (1319, 149)]): FRESH[f'dorsal{i}'] = ('nave', (x - 238, y - 92, x + 3, y + 84), 58, [(0, 233), (1344, 233), (1344, 260), (0, 260)])
for i, (x, y) in enumerate([(328, 657), (658, 653), (989, 655), (1319, 656)]): FRESH[f'ventral{i}'] = ('nave', (x - 238, y - 92, x + 3, y + 84), 58, [(0, 714), (1344, 714), (1344, 756), (0, 756)])
SHEETS = {}
def sheet(n):
    if n not in SHEETS: SHEETS[n] = Image.open(ROOT / f'art/{n}.webp').convert('RGBA')
    return SHEETS[n]
def fresh(name):
    n, box, units, *gone = FRESH[name]; a = np.asarray(sheet(n).crop(box), 'float32').copy(); h, w = a.shape[:2]
    if n in ('organico-bloques', 'organico-variantes') and name not in ('glowcell', 'neuron'): a[(a[..., 2] > a[..., 0] + 8) & (a[..., 1] > a[..., 0] - 4)] = 0 # blue lines of the grid
    for z in gone: m = Image.new('L', (w, h)); ImageDraw.Draw(m).polygon([(x - box[0], y - box[1]) for x, y in z], fill=255); a[np.asarray(m) > 0] = 0
    al = a[..., 3]; al[al < 6] = 0; c = a[..., :3]; top = c.max(2); sat = top - c.min(2); hot = np.clip((top - 150) / 70, 0, 1) * np.clip((sat - 50) / 50, 0, 1); near = grow((hot > .5) & (al > 40), 4); hot = np.maximum(hot, np.clip((top - 205) / 35, 0, 1) * near)
    thin = np.clip((235 - al) / 60, 0, 1); e = c * hot[..., None] * al[..., None] / 255 * (.55 + .45 * thin[..., None]); al = al * (1 - hot * thin); p = np.dstack([c, al, e]).astype('float32'); k = units * 2.5 / w; return resize(p, k) if k < 1 else p
# ---- Sheets painted on a dark background. name: (sheet, box, width in units, zones to erase) ----
DARK = {
  'crystalling': ('enemigos-2', (48, 60, 192, 156), 30), 'mosquito': ('enemigos-2', (228, 44, 364, 166), 34), 'disk': ('enemigos-2', (412, 70, 560, 162), 33), 'shards': ('enemigos-2', (616, 44, 726, 162), 28), 'mechabug': ('enemigos-2', (796, 50, 922, 166), 31), 'jelly': ('enemigos-2', (982, 48, 1120, 166), 40), 'jet': ('enemigos-2', (1146, 54, 1306, 152), 38),
  'fangmaw': ('enemigos-2', (44, 240, 226, 352), 50), 'crystalgun': ('enemigos-2', (250, 230, 460, 352), 54), 'strike': ('enemigos-2', (464, 228, 684, 352), 56), 'carapace': ('enemigos-2', (698, 226, 868, 352), 48), 'sentry': ('enemigos-2', (916, 230, 1094, 352), 48), 'skimmer': ('enemigos-2', (1112, 232, 1312, 352), 54),
  'leviathan': ('enemigos-2', (48, 410, 368, 538), 138), 'gunner': ('enemigos-2', (374, 412, 668, 540), 134), 'golem': ('enemigos-2', (704, 404, 962, 538), 116), 'brooder': ('enemigos-2', (1024, 410, 1286, 540), 118),
  'artillery': ('enemigos-2', (264, 602, 436, 722), 48), 'crystalmine': ('enemigos-2', (726, 598, 848, 722), 31), 'pillarlaser': ('enemigos-2', (1172, 592, 1280, 722), 40),
  'sentinel': ('centinela', (138, 90, 1258, 530), 290, [(138, 226), (268, 226), (318, 276), (306, 284), (262, 256), (138, 256)], [(790, 92), (940, 92), (940, 122), (806, 122), (768, 150), (758, 142)], [(1040, 170), (1258, 170), (1258, 198), (1068, 198), (1034, 218), (1024, 210)], [(138, 474), (322, 474), (352, 438), (366, 446), (334, 500), (138, 500)], [(784, 470), (806, 488), (1000, 488), (1000, 516), (796, 516), (770, 470)]),
  'titan': ('titan-abisal', (164, 84, 1264, 522), 290, [(150, 120), (262, 120), (292, 188), (150, 188)]), 'spore': ('titan-fases', (902, 462, 974, 536), 22), 'spore2': ('titan-fases', (1092, 452, 1194, 544), 30),
  'goliath': ('goliath', (30, 128, 458, 274), 214, [(30, 120), (170, 120), (170, 146), (30, 146)]), 'goliath2': ('goliath', (462, 128, 890, 274), 214, [(462, 120), (596, 120), (596, 146), (462, 146)]), 'escort': ('goliath', (1182, 364, 1230, 414), 21),
  'chestgold': ('recompensas', (406, 702, 458, 750), 26), 'chestdiamond': ('recompensas', (465, 702, 519, 750), 28), 'coins': ('recompensas', (767, 708, 806, 746), 13),
  'pillarcrystal': ('cristal', (738, 226, 808, 368), 40), 'icicles': ('cristal', (832, 226, 902, 286), 38), 'spikes': ('cristal', (832, 298, 902, 368), 38), 'bluetorch': ('cristal', (656, 410, 808, 552), 62), 'bluecube': ('cristal', (1056, 488, 1124, 554), 25),
}
# The fleet of the players: a ship, its orb and its drone for each class. The flames are left out, the game draws its own.
DARK.update({
  'bastion': ('flota', (528, 150, 766, 322), 62), 'phantom': ('flota', (936, 156, 1200, 318), 60, [(930, 204), (956, 204), (956, 266), (930, 266)]), 'solaris': ('flota', (98, 476, 334, 648), 58, [(90, 470), (117, 470), (117, 606), (90, 606)]), 'weaver_ship': ('flota', (478, 474, 769, 648), 68), 'prism': ('flota', (936, 474, 1196, 648), 60, [(930, 538), (974, 538), (974, 598), (930, 598)]),
  'orb_vanguard': ('flota', (350, 154, 430, 224), 22), 'orb_bastion': ('flota', (780, 152, 860, 224), 22), 'orb_phantom': ('flota', (1210, 150, 1290, 224), 22), 'orb_solaris': ('flota', (354, 478, 432, 548), 22), 'orb_weaver': ('flota', (780, 476, 862, 548), 22), 'orb_prism': ('flota', (1210, 474, 1288, 548), 22),
  'bit_vanguard': ('flota', (362, 250, 418, 300), 20), 'bit_bastion': ('flota', (792, 250, 848, 300), 18), 'bit_phantom': ('flota', (1218, 248, 1282, 300), 22), 'bit_solaris': ('flota', (356, 578, 436, 624), 24), 'bit_weaver': ('flota', (790, 574, 850, 624), 20), 'bit_prism': ('flota', (1222, 574, 1280, 626), 18),
})
for n, box in {'cfloor': (26, 150, 570, 182), 'cceil': (26, 41, 570, 73), 'cdoor': (25, 226, 320, 367)}.items(): FRESH['t_' + n] = ('cristal', box, (box[2] - box[0]) / 2.5)
def dark(name):
    """The black outline is the wall: what shines outside it becomes light, what is inside becomes the drawing."""
    n, box, units, *gone = DARK[name]; c = np.asarray(sheet(n).crop(box).convert('RGB'), 'float32').copy(); h, w = c.shape[:2]; yy, xx = np.mgrid[0:h, 0:w] / max(h, w); M = np.stack([np.ones_like(xx), xx, yy, xx * yy, xx * xx, yy * yy], -1)
    ring = np.zeros((h, w), bool); ring[:4] = ring[-4:] = ring[:, :4] = ring[:, -4:] = True; k = np.median(c[ring], 0); ok = ring & (np.abs(c - k).max(2) < 14); fit = np.linalg.lstsq(M[ok], c[ok], rcond=None)[0]; bg = M @ fit; bg = np.clip(bg, k - 12, k + 12)
    d = c - bg; far = np.abs(d).max(2); lum = c.max(2); sat = lum - c.min(2) - (bg.max(2) - bg.min(2)); ink = (d.max(2) < -7) | ((lum < bg.max(2) - 6)); grey = (d.max(2) > 12) & (sat < 22)
    wall = grow(ink, 1) | grey; free = (far < 9) | ((d.min(2) > -9) & (d.max(2) > 6) & ~grey); free &= ~wall; seed = np.zeros((h, w), bool); seed[0] = seed[-1] = seed[:, 0] = seed[:, -1] = True; outside = flood(free); body = ~outside
    for z in gone: m = Image.new('L', (w, h)); ImageDraw.Draw(m).polygon([(x - box[0], y - box[1]) for x, y in z], fill=255); q = np.asarray(m) > 0; body &= ~q; outside |= q; d[q] = 0
    body = grow(shrink(body, 1), 1) & body; keep = pieces(body, 14)
    al = keep.astype('float32') * 255; light = np.clip(d, 0, 255) * (1 - keep[..., None]); light[light.max(2) < 10] = 0
    top = c.max(2); s2 = top - c.min(2); hot = np.clip((top - 165) / 60, 0, 1) * np.clip((s2 - 60) / 50, 0, 1) * keep; e = c * hot[..., None] * .55 + light * .8; colour = np.where(keep[..., None], c, 0); p = np.dstack([colour, al, e]).astype('float32'); z = units * 2.5 / w; return resize(p, z) if z < 1 else p
def interface():
    """Frames, bars and icons of the menus. The texts painted on them are covered, because the game writes its own."""
    U = sheet('interfaz'); out = ROOT / 'src/ui'; out.mkdir(exist_ok=True); save = lambda im, n: im.save(out / f'{n}.webp', quality=92, method=6)
    def wipe(im, *boxes):
        a = np.asarray(im).copy()
        for x0, y0, x1, y1 in boxes: z = a[y0:y1, x0:x1].reshape(-1, 4); dark = z[z[:, :3].max(1) < 62]; a[y0:y1, x0:x1] = np.median(dark if len(dark) else z, 0)
        return Image.fromarray(a)
    def pill(x0, y0, x1, y1, end=26):
        a = np.asarray(U.crop((x0, y0, x1, y1))); return Image.fromarray(np.hstack([a[:, :end], np.repeat(a[:, end - 1:end], 8, 1), a[:, -end:]]))
    save(U.crop((913, 519, 1071, 618)), 'panel'); save(U.crop((1086, 519, 1213, 577)), 'small'); save(U.crop((1273, 593, 1320, 641)), 'tile'); save(pill(25, 567, 160, 597), 'button'); save(pill(748, 103, 886, 135), 'button-hot'); save(U.crop((24, 152, 271, 188)), 'bar')
    save(wipe(U.crop((22, 64, 653, 123)), (14, 11, 213, 41), (242, 8, 404, 38), (246, 41, 386, 54), (424, 9, 616, 41)), 'header'); save(wipe(U.crop((298, 364, 652, 446)), (14, 7, 184, 21), (56, 30, 340, 52), (56, 55, 136, 72)), 'boss')
    save(wipe(U.crop((487, 518, 769, 584)), (56, 14, 226, 54)), 'warning'); save(wipe(U.crop((500, 594, 758, 674)), (28, 14, 230, 46), (66, 52, 200, 66)), 'clear'); save(U.crop((1072, 301, 1163, 395)), 'pilot'); save(U.crop((1170, 301, 1310, 395)), 'scope')
    T = sheet('tuneles').convert('RGB')
    O = sheet('organico-escenas'); im = Image.new('RGB', (646, 117), (30, 10, 18)); im.paste(O.crop((19, 598, 665, 715)), (0, 0), O.crop((19, 598, 665, 715))); im.crop((4, 2, 642, 115)).resize((1276, 226), Image.LANCZOS).filter(ImageFilter.GaussianBlur(.8)).save(ROOT / 'src/deep3.webp', quality=84, method=6)
    for name, x, y in (('blue', 112, 62), ('purple', 697, 62), ('gold', 112, 381), ('diamond', 697, 381)): # frames of the offers, empty
        im = sheet('marcos').crop((x - 4, y - 4, x + 540, y + 280)); under = Image.new('RGBA', im.size, (0, 0, 0, 0))
        if name == 'diamond': ImageDraw.Draw(under).polygon([(34, 44), (510, 44), (528, 62), (528, 258), (510, 274), (34, 274), (16, 258), (16, 62)], fill=(12, 34, 50, 255)) # its glass is almost clear: something dark behind it
        under.alpha_composite(im); save(under, 'tier-' + name)
    C = sheet('cristal').convert('RGB').crop((26, 596, 273, 736)); C.resize((C.width * 3, C.height * 3), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2)).save(ROOT / 'src/deep1.webp', quality=84, method=6)
    for i, x in ((0, 25), (2, 547)): im = T.crop((x + 1, 596, x + 247, 735)); im.resize((im.width * 3, im.height * 3), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2)).save(ROOT / f'src/deep{i}.webp', quality=82, method=6)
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
    for n in FRESH: art[n] = fresh(n)
    art['titan1'] = art.pop('titan')
    for n in DARK: art[n] = dark(n)
    for n in ('geyser', 'geyser2', 'torch', 'bluetorch', 'boiler'): art[n][..., 3:] *= np.clip(np.arange(art[n].shape[0]) / (art[n].shape[0] * .3), 0, 1)[:, None, None] ** 1.3 # smoke fades out at the top
    for i in range(4):
        for side in ('dorsal', 'ventral'): p = art[f'{side}{i}']; xx = np.linspace(0, 1, p.shape[1])[None, :].repeat(p.shape[0], 0); art[f'{side}{i}'] = ramp(p, RED, limit=62, keep=np.clip((xx - .10) * 14, 0, 1), gain=1.25)
    for n in ('ship', 'armed', 'gloria', 'needle0', 'eater', 'maw', 'needle', 'trio', 'gem', 'leech', 'harvester', 't_growthx', 'neuron', 'fan', 'platform', 'truss', 'pillar', 'eggs', 'eggs2', 'riftmine', 'barrierblock', 'gemblock', 'bulkhead', 'floor', 'ceiling', 'farruin', 'fortress'): art.pop(n, None)
    interface(); W = 1400; x = y = row = 0; where = {}
    for n in sorted(art, key=lambda n: -art[n].shape[0]):
        h, w = art[n].shape[:2]
        if x + w > W: x = 0; y += row + 2; row = 0
        where[n] = [x, y, w, h]; x += w + 2; row = max(row, h)
    H = y + row; big = blank(W, H)
    for n, (px, py, w, h) in where.items(): big[py:py + h, px:px + w] = art[n]
    # Direction of the surface: the shape swells towards its middle, and light tones stand out a little.
    al = big[..., 3] / 255; lum = blur((big[..., :3] @ np.array([.3, .59, .11], 'float32')) / 255 * al, .8); hi = blur(al, 2) * 3 + blur(al, 5) * 7 + blur(al, 11) * 12 + lum * 5; gy, gx = np.gradient(hi); nz = .75; ln = np.sqrt(gx ** 2 + gy ** 2 + nz * nz); nor = np.dstack([128 - gx / ln * 127, 128 - gy / ln * 127, np.full_like(gx, 200)])
    Image.fromarray(nor.clip(0, 255).astype('uint8')).save(ROOT / 'src/atlas-shape.webp', quality=88, method=6)
    Image.fromarray(big[..., :4].astype('uint8')).save(ROOT / 'src/atlas.webp', quality=93, alpha_quality=100, method=6); Image.fromarray(big[..., 4:].astype('uint8')).save(ROOT / 'src/atlas-glow.webp', quality=88, method=6); json.dump(where, open(ROOT / 'src/atlas.json', 'w'))
    print(W, H, len(where))
if __name__ == '__main__': main()

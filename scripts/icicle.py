"""The icicles of the ice stage, from the author's three pictures (art/carambano): the whole one, the same one torn off, two more that are torn off, and the four states in which the three break (estado1 to estado4).
Writes src/art/giants/icicle.webp, its place in src/art/pieces.json and src/data/icicle-frames.js. `cap` is what stays on the ceiling: the whole one without what falls. `shard`: the loose crystals round the torn ones. `crackS_N`: body S after N blows. `bitS_N`: the pieces of the last state, each on its own; `off`: from the point it hangs from to the middle of the piece.
Needs scipy. Every body hangs from the same point, `at`: where the middle of the cap touches the rock. `rows`: from where to where it is solid, in 24 strips from `at` to its tip."""
import json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
import cut
ROOT = cut.ROOT; SCALE = .656
def load(name): return np.asarray(Image.open(ROOT / 'art/carambano' / name).convert('RGBA'), 'float32').copy()
def parts(a):
    """The bodies, by size, and the loose crystals."""
    lab, n = nd.label(a[..., 3] > 90); sizes = nd.sum(np.ones(lab.shape), lab, range(1, n + 1)); order = np.argsort(-sizes) + 1; return lab, [(i, int(sizes[i - 1])) for i in order]
def only(a, lab, i): keep = nd.binary_dilation(lab == i, iterations=2); b = a.copy(); b[..., 3] *= keep; return b
def piece(a, at):
    """Cut, reduced and turned a little to the blue of the stage."""
    ys, xs = np.where(a[..., 3] > 8); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1; im = a[y0:y1, x0:x1]; pre = np.dstack([im[..., :3] * im[..., 3:] / 255, im[..., 3]]).clip(0, 255); w, h = round((x1 - x0) * SCALE), round((y1 - y0) * SCALE)
    out = np.dstack([np.asarray(Image.fromarray(pre[..., c]).resize((w, h), Image.LANCZOS), 'float32') for c in range(4)]).clip(0, 255); al = out[..., 3:]; c = np.where(al > 0, out[..., :3] * 255 / np.maximum(al, 1), 0).clip(0, 255)
    lum = (c @ np.array([.3, .59, .11], 'float32'))[..., None] / 255; c = (c * (1 - .5) + .5 * 255 * np.dstack([lum[..., 0] ** 2.1, lum[..., 0] ** 1.35, lum[..., 0] ** .72])).clip(0, 255); al = np.where(al < 6, 0, al)
    hot = np.clip((lum - .55) / .4, 0, 1); glow = c * np.array([.35, .7, 1.], 'float32') * (.1 + .3 * hot) * al / 255; return np.dstack([c, al, glow]).astype('float32'), [round((at[0] - x0) * SCALE), round((at[1] - y0) * SCALE)]
def rows(a, at):
    s = a[..., 3] > 120; end = np.where(s.any(1))[0].max(); out = []
    for i in range(24):
        y0, y1 = [int(at[1] + (end - at[1]) * q / 24) for q in (i, i + 1)]; line = s[y0:max(y1, y0 + 1)].mean(0) > .5; lab, n = nd.label(line); best = max(range(1, n + 1), key=lambda k: (lab == k).sum(), default=0); xs = np.where(lab == best)[0] if best else np.array([at[0]]); out.append([int(xs.min()) - at[0], int(xs.max()) + 1 - at[0]])
    return out, int(end - at[1])
def white(a, lim=None, box=None, soft=False):
    """A piece of a sheet with a white ground: `lim`, what is kept of it (above and below which lines it is cut); the light spray is left out."""
    d = 255 - a[..., :3].min(2); Y, X = np.mgrid[:a.shape[0], :a.shape[1]]; ok = np.ones(d.shape, bool)
    if box: ok &= (X >= box[0]) & (X < box[2]) & (Y >= box[1]) & (Y < box[3])
    for line, under in lim or (): xs, ys = zip(*line); cut_ = np.interp(X, xs, ys); ok &= (Y >= cut_) if under else (Y < cut_)
    # What its dark outline closes; and in the states without spray (`soft`), also the snow over the outline.
    line = nd.binary_closing((d > 70) & ok, iterations=2); m = nd.binary_fill_holes(line | (nd.binary_opening((d > 34) & ok, iterations=2) if soft else line)) & ok; m = nd.binary_opening(m, iterations=1); lab, n = nd.label(m); m = lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1)))
    # Its edge: soft, and with the colour of what is just inside, so that no white is left round it.
    m = nd.gaussian_filter(m.astype('float32'), 1.1) > .5; inner = nd.binary_erosion(m, iterations=1); near = nd.distance_transform_edt(~inner, return_distances=False, return_indices=True); c = a[..., :3][tuple(near)]; al = np.clip(nd.gaussian_filter(m.astype('float32'), .7) * 1.5 - .25, 0, 1); al[al < .03] = 0; return np.dstack([c, al * 255]).astype('float32')
SHEET = [(90, 400), (505, 840), (930, 1270)] # From where to where each body is, across a sheet.
CUT = [ # The breaks of the last state, from above: the lower edge of a piece and the upper one of the next.
    [([(150, 300), (202, 320), (215, 334), (240, 345), (257, 334), (265, 337), (275, 316), (300, 288), (345, 240)], [(195, 383), (215, 367), (217, 356), (255, 344), (267, 357), (283, 376)]), ([(196, 470), (210, 504), (217, 521), (232, 528), (237, 542), (245, 545), (252, 554), (262, 551), (265, 541), (276, 537)], [(200, 556), (265, 556)])],
    [([(590, 225), (617, 236), (627, 240), (650, 260), (670, 256), (685, 239), (710, 234), (742, 210)], [(610, 236), (617, 242), (650, 263), (685, 254), (695, 246), (715, 241), (740, 260)]), ([(607, 323), (622, 346), (650, 351), (680, 346), (695, 351), (702, 346), (740, 344)], [(612, 392), (635, 372), (662, 368), (680, 354), (695, 352), (710, 372)]), ([(600, 470), (650, 480), (685, 473), (707, 461), (724, 443)], [(652, 482), (670, 478), (690, 476), (712, 481), (733, 498)]), ([(630, 593), (780, 593)], [(652, 592), (656, 604), (668, 590), (695, 583)])],
    [([(1000, 352), (1050, 358), (1060, 369), (1077, 365), (1092, 372), (1115, 358), (1130, 348), (1155, 321)], [(1050, 406), (1057, 392), (1090, 374), (1110, 364), (1130, 362), (1155, 377)]), ([(1050, 573), (1100, 573)], [(1050, 572), (1100, 572)])]]
TOOTH = (1130, 462, 1184, 582); CHUNKS = [(293, 286, 348, 341), (147, 337, 199, 390), (1170, 298, 1227, 353), (729, 214, 768, 262)]
def main():
    global SCALE
    whole, torn, more = load('entera.png'), load('suelta.png'), load('variaciones.webp'); more[1085:, :, 3] = 0; art, frames = {}, {}; AT = [430, 78]
    lab, size = parts(torn); body = only(torn, lab, size[0][0]); loose = [only(torn, lab, i) for i, n in size[1:] if n > 130]
    lab2, size2 = parts(more); two = sorted(size2[:2], key=lambda q: np.where(lab2 == q[0])[1].min()); bodies = [(body, AT), *((only(more, lab2, i), at) for (i, _), at in zip(two, ([228, 92], [623, 84])))]; loose += [only(more, lab2, i) for i, n in size2[2:] if n > 130]
    # The cap: down to where the torn one begins, column by column, and a little over it, with the dark edge of a break.
    solid = body[..., 3] > 120; top = np.where(solid.any(0), solid.argmax(0), 9999); near = nd.minimum_filter1d(top, 9); limit = np.where(near < 9999, near + 34, 9999); Y = np.arange(whole.shape[0])[:, None]; cap = whole.copy(); cap[..., 3] *= Y < limit; edge = (limit - Y); cap[..., :3] *= np.where((edge > 0) & (edge < 9), .45, 1)[..., None]
    lab3, size3 = parts(cap); keep = nd.binary_dilation(lab3 == size3[0][0], iterations=3); soft = np.zeros(cap.shape[:2], bool); soft[:130] = True; cap[..., 3] *= keep | (soft & (Y < near)); 
    def put(id, a, at, more={}): art[id], q = piece(a, at); frames[id] = {'w': art[id].shape[1], 'h': art[id].shape[0], 'at': q, **more}
    put('whole', whole, AT); put('cap', cap, AT)
    for i, (a, at) in enumerate(bodies): r, long = rows(a, at); put(f'body{i}', a, at, {'long': round(long * SCALE), 'rows': [[round(v * SCALE) for v in q] for q in r]})
    # The states: put over the first body by their bounds, so that all of them hang from the same point and come down as far.
    def bounds(a): ys, xs = np.where(a[..., 3] > 120); return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    def onto(i, ref): x0, y0, _, y1 = bounds(bodies[i][0]); u0, v0, _, v1 = ref; z = (y1 - y0) / (v1 - v0); return z, [u0 + (bodies[i][1][0] - x0) / z, v0 + (bodies[i][1][1] - y0) / z]
    own = SCALE
    for n in range(1, 5):
        sheet = load(next(f.name for f in (ROOT / 'art/carambano').glob(f'estado{n}.*')))
        for i, (a0, a1) in enumerate(SHEET):
            col = np.full_like(sheet, 255); col[:, a0:a1] = sheet[:, a0:a1]
            if n < 4: a = white(col, soft=True); z, at = onto(i, bounds(a)); SCALE = own * z; put(f'crack{i}_{n}', a, at); continue
            cuts = CUT[i]; bits = [white(col, [*([(cuts[j - 1][1], True)] if j else []), *([(cuts[j][0], False)] if j < len(cuts) else [])], (a0, 0, a1, 756), (i, j) == (1, 1)) for j in range(len(cuts) + 1)]
            if i == 2: bits.append(white(col, None, TOOTH))
            b = [bounds(q) for q in bits]; z, at = onto(i, (min(q[0] for q in b), b[0][1], 0, max(q[3] for q in b))); SCALE = own * z
            for j, (q, (x0, y0, x1, y1)) in enumerate(zip(bits, b)): m = [(x0 + x1) / 2, (y0 + y1) / 2]; put(f'bit{i}_{j}', q, m, {'off': [round((m[k] - at[k]) * SCALE) for k in (0, 1)]})
            if not i: CH = sheet
    for i, box in enumerate(CHUNKS): put(f'chunk{i}', white(CH, None, box), [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2])
    SCALE = own
    for i, a in enumerate(loose[:9]): ys, xs = np.where(a[..., 3] > 90); put(f'shard{i}', a, [int(xs.mean()), int(ys.mean())])
    where = json.load(open(ROOT / 'src/art/pieces.json')); where['giants/icicle'] = cut.pack('giants/icicle', list(art), art); json.dump(where, open(ROOT / 'src/art/pieces.json', 'w'), indent=0, separators=(',', ':'))
    open(ROOT / 'src/data/icicle-frames.js', 'w').write("// Written by scripts/icicle.py from the author's icicles, in pixels: size, the point each one hangs from, how far down it comes and its solid strips from there to the tip.\nexport const ICE = {\n" + ''.join(f"  {k}: {json.dumps(v, separators=(',', ':'))},\n" for k, v in frames.items()) + '};\n')
if __name__ == '__main__': main()

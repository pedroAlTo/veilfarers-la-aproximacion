"""Makes the sounds of the story that there was no recording of (art/sonidos/hist_*.ogg): a kettle, somebody humming, a telephone that rings far away, and a great many people talking at once.
python3 scripts/voices.py   needs numpy and ffmpeg. Which event uses each one is in src/data/sounds.json."""
import subprocess
from pathlib import Path
import numpy as np
OUT, RATE = Path(__file__).resolve().parent.parent / 'art/sonidos', 44100
rng = np.random.default_rng(1427); at = lambda secs: np.arange(int(RATE * secs)) / RATE
def save(name, y, peak=.8, q=4):
    y = y / np.abs(y).max() * peak
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', '-c:a', 'libvorbis', '-q:a', str(q), str(OUT / f'hist_{name}.ogg')], input=(y * 32767).astype('<i2').tobytes(), check=True)
def band(y, low, high, soft=.25):
    f = np.fft.rfftfreq(len(y), 1 / RATE); k = 1 / (1 + (np.maximum(f, 1) / high) ** 6) / (1 + (low / np.maximum(f, 1)) ** 6); return np.fft.irfft(np.fft.rfft(y) * k, len(y))
def room(y, secs, wet):
    t = at(secs); tail = band(rng.standard_normal(len(t)), 200, 3200) * np.exp(-t / secs * 5); n = len(y) + len(tail); w = np.fft.irfft(np.fft.rfft(y, n) * np.fft.rfft(tail, n), n)[:len(y)]; return y + w / np.abs(w).max() * np.abs(y).max() * wet
edge = lambda t, up, down: np.minimum(1, t / up) * np.minimum(1, (t[-1] - t) / down)
# The kettle: steam first, and then the whistle, that rises until it stays.
t = at(3.4); rise = 1 - np.exp(-t / .55); note = 1500 + 780 * rise + 14 * np.sin(2 * np.pi * 7 * t); ph = 2 * np.pi * np.cumsum(note) / RATE
save('tetera', edge(t, .3, .5) * (rise ** 2 * (np.sin(ph) + .35 * np.sin(2.01 * ph) + .22 * np.sin(1.26 * ph)) + .5 * band(rng.standard_normal(len(t)), 2200, 9000)), .6)
# Somebody who hums in their sleep: five notes, the last one long.
t = at(5.2); y = np.zeros_like(t)
for start, long, n in [(0, .7, 0), (.7, .7, 3), (1.4, 1.05, 7), (2.5, .6, 5), (3.1, 2, 2)]:
    s = at(long); f = 233 * 2 ** (n / 12) * (1 + .006 * np.sin(2 * np.pi * 5.1 * s) * np.minimum(1, s / .4)); p = 2 * np.pi * np.cumsum(f) / RATE; v = sum(a * np.sin(k * p) for k, a in [(1, 1), (2, .32), (3, .1), (4, .05)]); i = int(start * RATE); y[i:i + len(s)] += (v * edge(s, .09, .22))[:len(y) - i]
save('tarareo', room(band(y, 120, 1800), 1.6, .5), .6)
# A telephone, as the one who calls hears it.
t = at(2.4); y = (np.sin(2 * np.pi * 425 * t) + .4 * np.sin(2 * np.pi * 850 * t)) * np.clip((1.3 - t) / .02, 0, 1) * np.minimum(1, t / .02); save('telefono', room(band(y, 300, 2600), .9, .25), .5)
# Everybody. Each voice says syllables that mean nothing, at its own pace and its own pitch, and together they are a crowd. It begins and ends in nothing, so that one can go over the next.
VOWELS = [(730, 1090, 2440), (570, 840, 2410), (300, 870, 2240), (530, 1840, 2480), (270, 2290, 3010), (490, 1350, 1690), (660, 1720, 2410)]; SECS = 11; total = np.zeros(int(RATE * SECS))
for v in range(44):
    pitch, near, pace = rng.choice([rng.uniform(88, 140), rng.uniform(165, 250)]), rng.uniform(.25, 1) ** 2, rng.uniform(.14, .24); x = rng.uniform(0, .6); drift = rng.uniform(.9, 1.1)
    while x < SECS - .5:
        if rng.random() < .13: x += rng.uniform(.25, 1.1); drift = rng.uniform(.88, 1.14); continue
        long = pace * rng.uniform(.6, 1.5); s = at(long); u = s / long; F = VOWELS[rng.integers(len(VOWELS))]; f = pitch * drift * (1.05 - .1 * u); p = 2 * np.pi * np.cumsum(f) / RATE; y = np.zeros_like(s)
        for k in range(1, int(3400 / pitch)): h = k * pitch; y += np.sin(k * p + k) * sum(g / (1 + ((h - q) / w) ** 2) for q, w, g in zip(F, (90, 120, 160), (1, .5, .22))) / k ** .35
        y *= np.sin(np.pi * u) ** .7
        if rng.random() < .35: n = min(len(y), int(.05 * RATE)); y[:n] += rng.standard_normal(n) * np.hanning(n) * .5
        i = int(x * RATE); total[i:i + len(y)] += (y * near)[:len(total) - i]; x += long * rng.uniform(.85, 1.05)
t = at(SECS)[:len(total)]; save('multitud', room(band(total, 180, 2600), 1.4, .7) * edge(t, 1.6, 1.6), .8)

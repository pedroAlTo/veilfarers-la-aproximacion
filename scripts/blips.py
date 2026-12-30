"""Makes the blips of the text (art/sonidos/letra_*.ogg), as the sound chips of the old consoles made them: a wave without any recording behind.
python3 scripts/blips.py   needs numpy and ffmpeg. Each voice then takes one of them, at its own pitch, in src/data/sounds.json (`letter:<who>`)."""
import subprocess
from pathlib import Path
import numpy as np
OUT, RATE, SECS, NOTE = Path(__file__).resolve().parent.parent / 'art/sonidos', 44100, .07, 330
# The partials of each wave are added up to a limit, so that nothing squeaks when it is played higher.
def wave(partials, top=5200):
    t = np.arange(int(RATE * SECS)) / RATE; y = np.zeros_like(t)
    for n in range(1, int(top / NOTE) + 1): y += partials(n) * np.sin(2 * np.pi * NOTE * n * t) * (1 - (n * NOTE / top) ** 2)
    return t, y
pulse = lambda duty: lambda n: 2 * np.sin(np.pi * n * duty) / (np.pi * n)
WAVES = {'pulso': pulse(.125), 'cuarto': pulse(.25), 'cuadrada': lambda n: n % 2 / n, 'triangulo': lambda n: (n % 2) * (-1) ** (n // 2) / n ** 2}
def save(name, t, y):
    y = y / np.abs(y).max() * .8 * np.minimum(1, t / .0025) * np.exp(-t / .03) * np.minimum(1, (SECS - t) / .01)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', '-c:a', 'libvorbis', '-q:a', '5', str(OUT / f'letra_{name}.ogg')], input=(y * 32767).astype('<i2').tobytes(), check=True)
for name, partials in WAVES.items(): save(name, *wave(partials))
# The noise of the chip: a register of fifteen bits, that repeats too soon and so has something of a note.
t, _ = wave(lambda n: 0); bits, reg = [], 1
for _ in range(int(SECS * 9000) + 1): reg = (reg >> 1) | (((reg ^ (reg >> 6)) & 1) << 14); bits.append(reg & 1)
save('ruido', t, np.array(bits)[(t * 9000).astype(int)] * 2. - 1)

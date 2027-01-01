"""Prepares the bought music and the effects: python3 scripts/sound.py <folder with music/ and samples/>
Music: same loudness, MP3 (it plays everywhere, also from a double click), and in src/data/loops.json the second where each one starts again over its own last chord.
Samples: mono OGG with the same peak, all of them in art/sonidos-privados, that git does not keep; to art/sonidos go only those that may be handed out loose (see docs/licencias). The build takes to the game the ones that are used. `CUT`: the part of a longer sound that is used."""
import json, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
SRC, ROOT = Path(sys.argv[1]), Path(__file__).parent.parent; OUT = ROOT / 'src'
(ROOT / 'art/sonidos-privados').mkdir(exist_ok=True)
LOUD, CUT = -16, {'clank': (24.345, .52, .16), 'boom': (0, 2.1, .3), 'over': (0, 4.5, .4), 'thruster': (0, 2.4, .2)}
run = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True, capture_output=True).stdout
wave = lambda p, *more: np.frombuffer(run(*more, '-i', p, '-ac', 1, '-ar', 44100, '-f', 'f32le', '-'), np.float32)
slug = lambda p: re.sub(r'(_\d+bpm)?_\d+s(_[AB])?$', '', p.stem).lower().replace('_', '-')
def song(p):
    told = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(p), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    gain = LOUD - float(re.findall(r'I:\s+(-?[\d.]+) LUFS', told)[-1]); x = wave(p); n = 4410; r = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1))
    # The last chord rings alone: the next turn starts when it has fallen to a third of what is usual.
    loop = (np.where(r > np.median(r) * .33)[0][-1] + 1) * n / 44100
    run('-i', p, '-af', f'volume={gain:.2f}dB,alimiter=limit=0.95:level=false', '-c:a', 'libmp3lame', '-q:a', 5, '-map_metadata', -1, OUT / 'sound/music' / (slug(p) + '.mp3')); return slug(p), round(loop, 2)
def sample(p):
    at, long, fade = CUT.get(p.stem, (0, 0, 0)); pick = ['-ss', at, '-t', long] if long else []; x = wave(p, *pick); gain = .9 / np.abs(x).max()
    run(*pick, '-i', p, '-ac', 1, '-af', f'volume={gain:.4f}' + (f',afade=t=out:st={long - fade}:d={fade}' if fade else ''), '-ar', 44100, '-c:a', 'libvorbis', '-q:a', 4, '-map_metadata', -1, ROOT / 'art/sonidos-privados' / (p.stem + '.ogg'))
with ThreadPoolExecutor(4) as pool:
    loops = dict(pool.map(song, sorted((SRC / 'music').glob('*.wav')))); list(pool.map(sample, sorted((SRC / 'samples').iterdir())))
if loops: (OUT / 'data/loops.json').write_text(json.dumps(loops, indent=1) + '\n'); print(loops)

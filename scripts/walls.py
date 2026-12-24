# Packs the decorations of the walls (art/terreno) into src/art/sheets: one sheet of 8 x 4 cells of 160 pixels, and three
# whole surfaces. The order of the cells is the one src/draw/walls.js uses.
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent
ORDER = ['raices', 'helechos', 'ruina', 'orquideas', 'cobre', 'amonite', 'geoda', 'cuarzo', 'venas', 'alveolos', 'agujas', 'escarcha', 'celdas', 'quitina', 'abanico', 'esponjas',
         'extractor', 'tuberias', 'rejilla', 'cables', 'magma', 'basalto', 'laurel', 'ala', 'circuito', 'servidores', 'memoria', 'cadenas', 'blindaje', 'valvula', 'costillas', 'fosil']
CELL = 160
sheet = Image.new('RGBA', (CELL * 8, CELL * 4))
for i, name in enumerate(ORDER):
    piece = Image.open(ROOT / 'art/terreno/adornos' / f'{name}.webp').convert('RGBA').resize((CELL, CELL), Image.LANCZOS)
    sheet.paste(piece, (i % 8 * CELL, i // 8 * CELL))
sheet.save(ROOT / 'src/art/sheets/walls.webp', quality=92, method=6)
for name in ('01', '05', '08'):
    Image.open(ROOT / 'art/terreno/superficies' / f'{name}.webp').convert('RGB').save(ROOT / 'src/art/sheets' / f'wall-{name}.webp', quality=92, method=6)

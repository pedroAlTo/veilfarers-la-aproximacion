# Los retratos del visor y su consola, a partir de los paquetes del autor (VeilFarers-Comms, VeilFarers-Celestiari-Devorador y VeilFarers-Estatica-10, ya extraídos):
#   python3 -I scripts/comms.py <carpeta del paquete> [<otra>…]
# Junta los diez gestos de cada voz en una lámina de 5 × 2, sin ampliar ni retocar nada, y la guarda en src/art/comms. Para añadir una voz,
# su línea en VOICES (c: en color, a bordo; h: holograma, en otra nave) y volver a ejecutarlo.
import os, sys
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'art', 'comms')
GESTURES = ['neutral', 'surprise', 'complicity', 'fear', 'laughter', 'embarrassment', 'flirtation', 'boredom', 'fury', 'sadness']  # el mismo orden que src/story/cast.js
VOICES = {'hero': 'c', 'heroine': 'c', 'synthetic': 'ch', 'kryx': 'ch', 'kryllian': 'ch', 'pilot': 'ch', 'rift-spinner': 'ch', 'contact': 'ch', 'captain': 'ch', 'corsair': 'ch', 'devourer': 'ch',
          'bloomstrider': 'ch', 'valerius': 'ch', 'joric': 'ch', 'celestiari': 'ch', 'lisa-park': 'ch', 'amaranth': 'ch', 'kurogane': 'ch', 'kaelen': 'ch', 'ethereal': 'ch', 'solari': 'ch', 'volkov': 'ch', 'ailuran': 'ch', 'celestia': 'ch', 'thornbind': 'h'}
AS = {'ailuran': 'nyx'}  # con qué nombre se guarda, si no es el suyo
packs = sys.argv[1:]
os.makedirs(OUT, exist_ok=True)
find = lambda *p: next(q for q in (os.path.join(b, *p) for b in packs) if os.path.exists(q))
total = 0
def save(im, name, **o):
    global total
    path = os.path.join(OUT, name + '.webp'); im.save(path, 'WEBP', method=6, **o); total += os.path.getsize(path)
for who, modes in VOICES.items():
    for m in modes:
        sheet = Image.new('RGBA', (384 * 5, 384 * 2))
        for i, g in enumerate(GESTURES):
            im = Image.open(find({'c': 'color', 'h': 'holo'}[m], who, g + '.png')).convert('RGBA'); assert im.size == (384, 384), (who, g, im.size)
            sheet.paste(im, (i % 5 * 384, i // 5 * 384))
        save(sheet, AS.get(who, who) + ('-holo' if m == 'h' else ''), quality=88)
for n in ('console', 'emitter', 'scanlines'): save(Image.open(find('ui', n + '.png')).convert('RGBA'), n, quality=92)
# Los dos hermanos, en grande y enteros, para la pantalla en la que se elige: la ilustración original de 1254 px, sin tocar.
for who in ('hero', 'heroine'): save(Image.open(find('masters', who + '.png')).convert('RGBA'), who + '-full', quality=86)
# La silueta en estática (VeilFarers-Estatica-10): el retrato de quien llama sin que se le vea. Diez fotogramas, a diez por segundo, en el mismo orden que los gestos.
save(Image.open(find('static-10.png')).convert('RGBA'), 'static', quality=84)
# Las once caras de la relación (docs/propuestas/relacion-iconos.webp), sin los números: el jugador solo ve el icono.
faces = Image.open(os.path.join(OUT, '..', '..', '..', 'docs', 'propuestas', 'relacion-iconos.webp')).convert('RGBA'); row = Image.new('RGBA', (108 * 11, 108))
for i in range(11): row.paste(faces.crop((x := round(130 + i * 108.27) - 54, 271, x + 108, 379)), (i * 108, 0))
save(row, 'faces', quality=92)
print(f'{len(os.listdir(OUT))} files, {total / 1e6:.1f} MB')

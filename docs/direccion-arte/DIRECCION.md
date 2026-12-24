# Dirección de arte — Veilfarers

Borrador 1 (0.21.0). Lo aceptado por el autor va marcado; el resto es propuesta y se decide en `index.html`, en esta carpeta.

## Referencia (decidido por el autor)

**veilfarers.com y el creador de personajes (`veilfarerscharcreator`) mandan.** Survivors se acerca a ellos, no al revés. La mesa virtual y El secreto del Prosperity quedan fuera.

Lo que ya comparten la web, el creador y las portadas:

- **Color:** medianoche `#06101a` (casi negro `#03060a` de fondo), oro viejo `#e1bd6d`, oro pálido `#f4ddb0` en títulos, marfil `#f5f2e9` en texto y azul pálido `#a8d9f0` de apoyo.
- **Línea:** marcos de un píxel en oro a media fuerza, esquinas rectas o cortadas, mucho aire.
- **Letra:** títulos con serifa clásica (Georgia en la web, Cinzel en el creador), Inter para leer y etiquetas pequeñas muy espaciadas.
- **Ilustración:** pintura detallada; escena oscura con una sola luz de color (violeta, cian o ámbar) y toques de oro en ropa y metal.
- **Esquemas:** objetos y máquinas en sepia sobre azul noche, como un plano antiguo.
- **Continuidad:** cada especie y cada Casa conserva su anatomía, sus marcas y sus colores (ver `docs/rift-spinner-art-direction.md` de ese repositorio).

**Decidido y aplicado (0.21.1):** los menús y el HUD de Survivors son el kit metálico del autor con oro viejo, azul pálido y medianoche (`src/styles/brand.css`). Las ofertas de mejora conservan sus colores, y también vida, escudo, *Fear* y peligro.

**Decidido y aplicado (0.21.2):** nombres y títulos en Cinzel; botones en Michroma; texto en Smooch Sans.

**Decidido y aplicado (0.21.3):** los muros se apagan donde competían con los enemigos (luz, y color si se dice): Crystal Hollow 70 % y color 80 %, Eclipse Temple y The Frozen Hour 72 %, Star-Eater 78 % y color 90 %, The Maw 82 %, Orbital Garden 82 % y color 90 %, y Veil Storm, Amber Hive, Abyssal Reef y las dos Vault 85 %. El fondo, el decorado y los enemigos no cambian.

**Decidido y aplicado (0.21.5):** todas las naves del jugador llevan siempre un borde de luz fino, azul pálido. Es un efecto sobre su silueta, no un dibujo.

**Decidido y aplicado (0.22.0):** pintura fuera de la acción y pixel art al jugar. Cada región se presenta con una ilustración: la de la web donde encaja (refinería en Precursor Forge, cámara en Precursor Vault, galaxia en The Slipstream) y, en las demás, su propio fondo pintado a plena luz. Hangar y mandos: expedición. Colección: cámara. Nave perdida: la región donde caíste. Llegada a la Prosperity: galaxia. Portada y taller conservan el hangar. Las pinturas nunca se amplían. La del corazón de «Hearts in the Void» se reserva para la historia.

**Decidido y aplicado (0.22.1):** el logo es el blanco de las portadas, con la Λ oscura e iluminada. Cada obra escribe su subtítulo bajo la línea; el del juego es «The Approach», en Cinzel y oro. El original está en `art/marca/logo-blanco.webp`.

**Cerrada por el autor en la 0.22.1.** Los pilares y las preguntas que no contestó siguen la recomendación de esta página. Especies y Casas, con sus mismos diseños, se dejan para la historia.

## Pilares (propuesta)

1. **Qué es.** Ópera espacial antigua y elegante: noche profunda, oro viejo y una sola luz de color en cada escena. En la web y los libros, ilustración; en el juego, pixel art 2D muy detallado.
2. **Cada región, un mundo.** Un material, un color de materia y un color de luz. Todo lo que hay en ella los comparte.
3. **Primero se lee, luego se admira.** De más a menos visible: nave y disparos, enemigos, objetos, decorado, muros y fondo.
4. **La luz significa algo.** Brilla lo que importa: un arma, un peligro, un punto débil o una recompensa.
5. **Los dibujos son del autor.**

## Reglas ya decididas por el autor

- No se crean dibujos. Efectos, animaciones y partículas, sí. Teñir un dibujo suyo, también.
- Ninguna pieza se amplía: se usa a la resolución de la lámina o menor.
- Los jefes finales son siempre grandes. Los puntos débiles no llevan círculo: se iluminan al recibir un golpe.
- El escudo de los jefes es una cúpula curva. Los haces son los del propio juego.
- La nave de los jugadores es la roja. Girar es instantáneo. Cámara lejana.
- Interfaz: el kit del autor, sin cuadros blancos de selección. Cinzel para títulos, Michroma para botones y Smooch Sans para textos.
- Los poderes no tapan la pantalla: van detrás del terreno si son grandes.
- **Aplicado en la 0.21:** cada región solo tiene decorado de su material, y los enemigos que vienen de otras se tiñen con sus colores.

## Colores por región

Están en `src/data/style.js` (`body`, materia; `light`, luz; `dye`, fuerza). Se tiñe luz por luz: lo claro sigue claro y lo oscuro, oscuro; solo cambia el tono. Lo que ya brillaba toma el color de luz.

| Región | Materia | Luz | Idea |
| --- | --- | --- | --- |
| Threshold Station | `#c8bca6` | `#46e0ff` | Metal claro, luz cian |
| Asteroid Belt | `#9a7350` | `#ffc24a` | Roca parda, luz de mina |
| Inside the Star-Eater, The Maw | `#b98f6e` | `#ff8a3c` | Carne y hueso, luz ámbar |
| Veil Storm | `#8a62c4` | `#d06bff` | Piedra gótica, cristal violeta |
| Ship Graveyard | `#96604e` | `#ff9a4a` | Óxido rojo, luz naranja |
| Crystal Hollow | `#7fb0dc` | `#6fe6ff` | Hielo, luz cian |
| Precursor Forge | `#b07a48` | `#ff8a2e` | Bronce y magma |
| Orbital Garden | `#7d9c42` | `#ff5c9a` | Musgo y flores, luz rosa |
| Amber Hive, The Shed Skin | `#a8713c` | `#ffc02e` | Quitina y miel |
| Abyssal Reef | `#3f98a0` | `#ffa03c` | Turquesa y coral |
| Eclipse Temple, The Frozen Hour | `#cdb996` | `#ffc04a` | Mármol y oro |
| Data Vault, Precursor Vault | `#6a72c4` | `#4dffc0` | Azul profundo, luz verde |

## Para una pieza nueva

1. Contorno negro continuo y dos colores fuertes: la materia y la luz de su región.
2. Al menos 1,7 píxeles por unidad de tamaño en el juego. Mejor, 2,5.
3. Fondo liso o transparente, sin letras ni otras piezas tocándola.
4. Se mira en su región, a su tamaño: ¿se distingue del muro a la primera?

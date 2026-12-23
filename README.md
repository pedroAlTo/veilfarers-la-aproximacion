# Veilfarers Survivors: The Approach (0.7)

Juego de naves en 2D con exploración y mejoras al estilo de *Vampire Survivors*. Se juega en local. **Los textos del juego están en inglés**; esta documentación, en español.

## Jugar

Abre `game/index.html` con doble clic en Chrome, Edge o Firefox. No necesita servidor ni conexión. Si lo tienes en un zip, extrae antes la carpeta entera.

| | Teclado | Mando | Móvil |
| --- | --- | --- | --- |
| Mover | Flechas o WASD | Palanca o cruceta | Deslizar el dedo |
| Disparar | Automático | Automático | Automático |
| Poder de la nave | Espacio o X | A, X o RT | Botón |
| Acercar o alejar | Rueda del ratón, + o − | LB, RB | Desde la pausa |
| Elegir mejora | 1 a 5, o flechas e Intro | Palanca o cruceta y A | Tocar |
| Pausa y mapa | P, Esc o Tab | Menú | Botón |

Si el mando no responde, abre *Gamepad* en el título: dice qué ve el navegador en ese momento y qué probar. Hay que pulsar un botón del mando para que el navegador lo enseñe, y Steam abierto puede quedárselo.

## Cómo funciona

- **La nave nunca se para.** Al pulsar hacia atrás da la vuelta. Se puede volver a cualquier región ya abierta.
- **Cuatro regiones.** Dos misiones en cada una; después, el jefe y el portal.
- **Once misiones.** Balizas, sabotaje, rescate, transmisión, caza de ases, escolta, repetidores, sondas, carga explosiva, mensajeros y grietas.
- **37 naves**, cada una con arma inicial, ventaja y poder. Unas se abren con lo hecho en todas las partidas; otras están perdidas en el mapa, tras un muro que se rompe.
- **Mejoras.** Al subir de nivel o abrir un cofre gira la ruleta y se elige una. Azul da 1 nivel, morado 2, dorado 3 y diamante 5. Se llevan hasta 6 módulos.
- **Evoluciones.** Dos módulos a nivel 5 dan una evolución, que se suma a ellos y tiene 5 rangos. Un arma a nivel 5 evoluciona si llevas su módulo.
- **Cofre diamante.** Un 0,5 % de los cofres: cinco opciones y el doble de probabilidad de calidad alta.
- **Taller (*Workshop*).** Los núcleos que sueltan élites, jefes y misiones se cambian por mejoras permanentes.
- ***Upgrades*.** Desde el título: todo lo que has llevado alguna vez. Lo que falta sale tapado.
- **Amenaza.** Los enemigos crecen con el reloj. A los 270 segundos en una región aparece el Reaper, que no muere.

## Carpetas

| Carpeta | Qué hay |
| --- | --- |
| `game/` | El juego terminado. Lo escribe `npm run build`; no se edita a mano |
| `src/data/` | **Aquí se ajusta casi todo**: armas, módulos, evoluciones, naves, enemigos, regiones, misiones, taller y textos |
| `src/rules/` | Reglas, sin dibujo ni sonido: partida, mapa, misiones, sucesos, poderes, evoluciones y progreso guardado |
| `src/draw/` | Dibujo con WebGL2: naves, enemigos, energía, fuego, paredes, luces e iconos |
| `src/screens/` | Título, taller, colección, mejoras, marcador, avisos, pausa y mando |
| `src/controls/`, `src/sound/`, `src/styles/` | Mando y teclado, sonido, estilos |
| `src/art/` | Dibujos ya recortados. Los escribe `scripts/cut.py` |
| `art/` | Láminas y naves originales |
| `docs/evoluciones/` | Página para diseñar evoluciones (abrir `index.html`). No forma parte del juego |
| `tests/` | Pruebas y piloto automático |

## Desarrollo

Decisiones, estado y pendientes: [HANDOVER.md](HANDOVER.md).

`npm install`, `npm run dev`, `npm test`, `npm run build`. Para volver a recortar las láminas: `python3 scripts/cut.py` (Pillow y numpy, unos 35 segundos).

`node tests/bot.js 1 8 1 1 vanguard`: el piloto automático juega las semillas 1 a 8. Con el cuarto número a 0 elige las mejoras al azar; el último dato es la nave.

## Origen

- Los dibujos salen de las láminas aportadas por el autor (carpeta `art/`). Parte de los iconos de módulos y evoluciones está dibujada por código.
- La Crimson Skarrh es el plano de la nave que usa el VTT.
- Mapas, efectos y sonidos se generan por código. La letra es Roboto Condensed (licencia OFL).
- Los jefes, las regiones y los diarios son añadidos: *The Derelict's Secret* solo describe el campo de asteroides y el *Prosperity*.

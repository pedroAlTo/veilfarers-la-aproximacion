# VeilFarers: la aproximación (0.6)

Juego de naves en 2D con exploración y mejoras al estilo de *Vampire Survivors*. Se juega en local.

## Jugar

Abre `dist/juego.html` con doble clic. No necesita servidor ni conexión.

| | Teclado | Mando | Móvil |
| --- | --- | --- | --- |
| Mover | Flechas o WASD | Palanca o cruceta | Deslizar el dedo |
| Disparar | Automático | Automático | Automático |
| Poder de la nave | Espacio o X | A, X o RT | Botón |
| Acercar o alejar | Rueda del ratón, + o − | LB, RB | Desde la pausa |
| Elegir mejora | 1, 2, 3 o flechas y Intro | Palanca o cruceta y A | Tocar |
| Pausa y mapa | P, Esc o Tab | Menú | Botón |
| En los menús | Flechas, Intro | Dirección, A acepta, B vuelve | Tocar |

Para usar un mando, conéctalo por cable o Bluetooth y pulsa cualquier botón con el juego abierto. Los textos usan los nombres de tu mando (Xbox, PlayStation o Nintendo). En *Mando* se cambian los botones y la vibración.

## Cómo funciona

- **La nave nunca se para.** Al pulsar hacia atrás da la vuelta. Se puede volver a cualquier región ya abierta.
- **Cuatro regiones.** En cada una hay dos misiones; con las dos cumplidas aparece el jefe, y al vencerlo se abre el portal. El mapa y las misiones cambian en cada partida.
- **Misiones.** Balizas, sabotaje, rescate, transmisión, caza de ases y escolta. Se sortean y nunca salen dos iguales seguidas.
- **Sucesos.** Diez: enjambre, cerco, meteoritos, fuego orbital, jugos gástricos, tormenta iónica, apagón, convoy, refuerzos y marea de cristal.
- **Arco de dificultad.** Dentro de cada región la horda crece sin parar, con un respiro cada 45 segundos, y cuanto más rápido destruyes más llega. A los 270 segundos en una región aparece el Segador, que no muere.
- **Naves.** Siete, cada una con arma inicial, ventaja y poder. Vanguard y Skarrh están desde el principio; las demás se abren con lo hecho en todas las partidas (jefes, secretos, enemigos, victoria). El progreso se guarda en el navegador.
- **Ruleta.** Al subir de nivel o abrir un cofre los tres marcos giran y no se sabe el color ni la mejora hasta que paran. Cualquier tecla la termina.
- **Secretos.** Hay 12: cofres (mejora morada o superior), reliquias (dorada o superior) y diarios del *Prosperity*. Muchos están tras muros agrietados.
- **Amenaza.** Sube un nivel cada 45 segundos. Los enemigos aguantan más, pegan más, corren y disparan más, y aparecen tipos nuevos y veteranos (aro rojo: triple de vida y cinco veces más experiencia). Los jefes también crecen si tardas en llegar.
- **Imán.** Módulo que atrae los cristales de experiencia: +60 % de alcance por nivel y, desde el nivel 3, cada cierto tiempo, los de toda la pantalla.
- **Regiones y jefes.** Estación Umbral (Precursor Rift Titan), Cinturón de asteroides (Goliath de Hierro), Dentro del Star-Eater (Titán Abisal o Void Kraken) y Tormenta del Velo (Centinela Temporal). Todos tienen tres fases.
- **Niveles.** Al subir se elige 1 de 3 mejoras. Con créditos se puede comprar una segunda o cambiar las opciones.
- **Rareza.** Azul da 1 nivel, morado 2, dorado 3 y diamante 5. En la primera región salen un 70, 23,5, 6 y 0,5 % de las veces.
- **Evoluciones.** Un arma a nivel 5 evoluciona si llevas su módulo.
- **Hope** carga el poder de la nave. **Fear** sube con el tiempo y los golpes; lleno, el Keeper envía un enemigo de élite con un cofre.

## Desarrollo

Decisiones, estado y pendientes: [HANDOVER.md](HANDOVER.md).

`npm install`, `npm run dev`, `npm test`, `npm run build` (genera `dist/juego.html`).

- `src/catalog.js`: armas, módulos, enemigos, regiones, rarezas y textos. **Aquí se ajusta casi todo.**
- `src/world.js`: generación del mapa. Las construcciones son dibujos de letras, fáciles de editar.
- `src/game.js`: reglas, sin dibujo ni sonido. `src/missions.js`, `src/events.js` y `src/powers.js`: misiones, sucesos y poderes.
- `src/hangar.js`: progreso guardado y desbloqueos. `src/roulette.js`: la ruleta de mejoras.
- `art/`: las láminas originales. `scripts/cut.py` recorta de ellas naves, enemigos, jefes, paredes, decorado y marcos, y genera `src/atlas*`, `src/deep*` y `src/ui/`. Para volver a recortar: `python3 scripts/cut.py` (necesita Pillow y numpy; unos 25 segundos). Las cajas de recorte están en `CUTS`, `FRESH` y `DARK`.
- `src/art.js`: animaciones, tamaños e iconos hechos con el atlas. Aquí se cambia qué dibujo usa cada enemigo.
- `src/energy.js`: disparos, rayo, destellos y fuego de motor.
- `src/sprites.js` y `src/pixel.js`: lo que no está en las láminas (las balizas).
- `src/tiles.js`: paredes de metal, óxido, cristal y carne con las láminas; la roca se genera por código. `src/fire.js`: fuego y humo.
- `src/view.js`, `src/gl.js`, `src/shaders.js`: dibujo, luces, resplandor y fondos (WebGL2).
- `node tests/bot.js 1 8 1 1 vanguard`: un piloto automático juega las semillas 1 a 8 y mide duración y dificultad. Con el cuarto número a 0 elige las mejoras al azar; el último dato es la nave.

## Origen

- Los dibujos salen de las láminas aportadas por el autor del proyecto (carpeta `art/`). El Vanguard se ha repintado de rojo. El Void Kraken está montado con piezas de la primera lámina.
- La Crimson Skarrh es el plano de la nave que usa el VTT.
- El trazado de los mapas, los efectos y los sonidos se generan por código. La letra es Roboto Condensed (licencia OFL).
- Los jefes, las regiones y los diarios son añadidos: *The Derelict's Secret* solo describe el campo de asteroides y el *Prosperity*.

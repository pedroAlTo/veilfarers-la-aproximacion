# Handover — Veilfarers Survivors: The Approach

Para retomar el proyecto desde este repositorio. El `README.md` explica cómo se juega y qué hay en cada carpeta; aquí están las decisiones, el estado y lo pendiente. Al cambiar algo, actualiza este documento en el mismo commit.

## Estado

- **Versión 0.10.1**, en `main`. El juego listo para abrir es `game/index.html`.
- Once regiones, tres salas secretas, nueve jefes y el Devorador, 37 naves, once misiones, diez sucesos, 8 armas, 12 módulos, 7 evoluciones, taller y colección.
- El autor lo ha probado: «habrá que pulirlo, pero es bastante adictivo».

## Decisiones del autor

No se cambian sin que lo pida.

**Qué es**
- Fusión de juego de naves y *Vampire Survivors*, en 2D. Es un proyecto aparte del VTT.
- Se juega en local con doble clic, sin servidor. No se sube a Netlify.
- **El juego está en inglés.** La documentación y el trato con el autor, en español.
- **Ordenado en carpetas**, tanto el código como el juego terminado. Nada de meterlo todo en un HTML (sustituye al `juego.html` único de antes).
- Quiere pasarlo a Godot y venderlo en Steam. No empezar el paso sin que lo pida.

**Aspecto**
- Sprites 2D de alta calidad con el estilo de las láminas de `art/`: la forma define el objeto y las líneas están bien delimitadas. Sin aspecto 3D y sin bloques homogéneos.
- **La interfaz tiene dos estilos.** Fuera de la partida (título, taller, colección, mando y resultados), metal gris con mucha textura y detalle. Dentro (marcador, cartas, ruleta, avisos y pausa), la azul de marcos dibujados. Sustituye a la gris para todo de la 0.9.2.
- Escenarios e iconos salen de los paquetes del autor (Fases, Suelo y Arsenal).
- La nave roja es la de los jugadores. Al girar, la nave se voltea de golpe.
- Los elementos fijos del escenario con fuego, energía o cristal están animados.
- Un elemento de diamante lleva un brillo alrededor.

**Cómo se juega**
- No hay calor (Heat). Los escudos se tienen que entender a simple vista.
- La nave siempre avanza, pero puede dar la vuelta. El mapa se recorre en todas las direcciones, tiene secretos y obstáculos.
- Cuatro calidades: azul, morado, dorado y diamante, que es rarísimo. El **0,5 %** de los cofres es de diamante: 5 opciones y doble probabilidad de calidad alta.
- Más enemigos cuanto más avanzas, y más fuertes con el tiempo. La dificultad sigue el arco de *Vampire Survivors* y es alta.
- Cámara lejana (se pidió alejarla dos veces).
- Naves con poderes propios. Unas se abren con misiones y otras **encontrándolas en el mapa**.
- Una nave perdida **solo enseña su silueta**. Al llegar a ella se desvela y dice una frase del tipo «la nave que buscas no está en esta galaxia».
- La ruleta no enseña el color ni la mejora hasta que para.
- Los recursos ganados se cambian por mejoras permanentes en el taller.

**Recorrido y Devorador**
- Al superar una región **se abren siempre 2 opciones** y se elige una. Ciertas combinaciones llevan a salas secretas. El autor irá añadiendo fases.
- A los 30 minutos llega el Devorador. Tiene vida, pero matarlo es casi imposible en una partida normal y posible con la combinación correcta. Matarlo abre su nave secreta y una pantalla secreta.
- **Cada pantalla superada da siempre 10 minutos más** antes de que llegue, y eso se mejora en el taller.

**Evoluciones**
- **Ocurren durante la partida**, al tener los dos módulos al máximo. No en el taller.
- «Mantienen los rangos básicos y añaden uno nuevo que es evolucionable»: los dos módulos se quedan y la evolución tiene 5 rangos propios.
- El autor dictará el resto. Las diseña en `docs/evoluciones/index.html`, que es una herramienta suya y no va en el juego.
- En el juego, la colección (*Upgrades*) enseña las obtenidas y tapa las demás.

## Recorrido

Datos en `src/data/regions.js` (`STAGES`) y `src/data/routes.js`; reglas en `src/rules/routes.js`; dibujo en `src/draw/places.js` y `src/draw/portals.js`.

- **Palabras del código.** `leg`: posición en el mapa. `kind`: qué región es (índice en `STAGES`, en `g.route[leg]`). `depth`: cuántas regiones se han superado; de él sale la dificultad, no de la región.
- **Añadir una región:** una entrada en `STAGES`, con `at` (en qué pasos puede salir), sus enemigos y su jefe; su material, piezas y luz en `SETS` (`places.js`). El orden de `STAGES` no se cambia: el progreso guardado usa el índice.
- **Salas secretas:** `SECRETS` dice qué regiones seguidas abren cada una.
- Los portales son de ida. Desde la cuarta región, uno lleva al *Prosperity* y acaba la partida. Son decisiones mías.

## El Devorador

Datos en `DEVOURER` (`src/data/routes.js`) y `FOES.devourer`; reglas en `src/rules/devourer.js`.

- Tiene la piel cerrada. Al recibir mucho daño seguido se agrieta y queda abierto unos segundos, que es cuando se le puede quitar vida. Las explosiones de Black Matter y los rayos devueltos por Energy Reflector lo agrietan antes.
- Medido con el piloto, con todo al máximo: un equipo normal no llega a abrirlo; medio equipo le deja entre el 42 y el 87 %; el bueno lo mata en 2 de 6.
- **Consecuencia de los +10 minutos:** cada región dura unos 90 segundos, así que quien avanza no llega a encontrarlo. Solo lo ve quien se queda. En la propuesta (D2) hay una solución; falta que el autor elija.

## Las siete evoluciones

Datos en `src/data/modules.js` (`FUSIONS`), reglas en `src/rules/fusions.js`, dibujo en `src/draw/fusion-show.js`.

| Evolución | Módulos | Límites que puse yo |
| --- | --- | --- |
| Mega Magnet | Luck + Magnet | Los cristales recogidos casi a la vez se juntan en un pulso |
| Energy Reflector | Hull + Armor | Absorbe de 15 a 40 %; de 4 a 20 enemigos |
| Black Matter | Base Damage + Critical | 8 explosiones a la vez; no se encadenan solas |
| Advanced Life Support | Hope + Learning | 0,01 % por cristal y rango, tal como se pidió. Es poco |
| Dynamic Shields | Engines + Shields | Se pierde si un muro frena la nave más de 0,35 s |
| Mega Reload | Area + Fire Rate | Tope de 15 a 40 % |
| Cluster Launchers | Missiles + Wingmen | De 2 a 5 divisiones; 70 micro-misiles vivos como mucho; solo se dividen si aciertan |

*Turret Fire* es un arma nueva dictada por el autor; todavía no tiene evolución. Por eso sale la mitad que las demás y pega un 25 % más que en la 0.8. Al darle evolución, revisar las dos cosas.

Para añadir una: una entrada en `FUSIONS`, su efecto en `fusions.js`, su icono en `ICONS` (`scripts/cut.py`) y su línea en `docs/evoluciones/pieces.js`. `tests/list.test.js` avisa si la página y el juego no coinciden.

## Naves perdidas

Datos en `src/data/ships.js`: `UNVEIL` (tiempos), `FOUND_WORDS` y `WRECK_WORDS` (frases). Reglas en `unveil` (`src/rules/game.js`), dibujo en `hulk` (`src/draw/mission-show.js`) y `S.shade` (`src/draw/art.js`).

- Se guarda en el hangar al tocarla, aunque la partida acabe antes de que se desvele. El tiempo va al 35 % mientras la cruza la luz; después sale volando.
- Si ya se tienen todas las de la región, en su lugar hay un pecio con 10 núcleos y una frase de burla. Es idea mía; antes había un cofre de núcleos.

## Láminas de misiones y escenario

`art/sheets/misiones.webp` y `escenario.webp`, recortadas con `python3 scripts/cut.py missions places` (tabla `PIECES`). `LIGHT` dice qué tonos de cada dibujo son luz; lo demás es pintura y no brilla.

| Dibujo | Dónde sale |
| --- | --- |
| Nave médica, cápsula verde | Rescate |
| Carguero | Escolta y convoy |
| Caza azul | Mensajeros |
| Satélite, tótem, aro de cristal | Antenas, balizas y repetidores |
| Orbe violeta, disco amarillo, reactor | Sondas, cargas y generadores |
| Cofre violeta | Todos los cofres normales |
| Nave rota con tentáculos | Pecio |
| Bobina, brazo, caldera | Estación y forja |
| Rocas con antena, taladro y cristales | Cinturón, cementerio y gruta; flotan al fondo, oscurecidas para que no parezcan muros |
| Huevos, corazón con costillas, glándula | Devorador de Estrellas, The Maw y sala The Shed Skin |
| Monolito, isla, arco | Tormenta, gruta y sala The Frozen Hour |

El decorado se reparte con dados propios (`dress` en `src/rules/world.js`): añadir un dibujo ya no mueve trampas ni enemigos.

## Entornos

Doce entornos del autor en `art/entornos/NN/` (fondo, bloques de suelo, material y cuatro piezas). Se recortan con `python3 scripts/cut.py grounds places-01 … places-12`.

- **Suelo:** `src/draw/tiles.js`. Cada bloque elige su dibujo según sus vecinos (47 casos y variantes) y por dentro repite el material. `MATERIALS` tiene uno por entorno.
- **Fondo:** `src/art/backdrops/NN.webp`, lejano, y `NN-near.webp`, la silueta cercana. Se mueven a distinta velocidad.
- **Piezas:** `PROPS` en `src/draw/scenery.js` (`pNN_1` a `pNN_4`); `FLOOR` y `CEILING` en `src/rules/world.js` dicen dónde salen.
- **Pasillos:** `src/data/passages.js` tiene 16 tramos sinuosos comprobados; salen en las regiones con `passages`.
- **Regiones nuevas:** *Orbital Garden*, *Amber Hive* y *Abyssal Reef*. Usan enemigos y jefes que ya existían; faltaría darles los suyos. Tres combinaciones más llevan a salas secretas. Nombres y combinaciones son míos.

## Iconos

`art/iconos/arsenal.webp` guarda los 200 del autor a 256 px, y `arsenal.json` su clave y sus nombres, en el mismo orden. `ICONS` en `scripts/cut.py` dice cuál usa cada pieza; `python3 scripts/cut.py icons` escribe la hoja del juego.

- El juego los lleva a 192 px. `src/draw/icons.js` dibuja cada uno al tamaño exacto de su hueco en esa pantalla, y `src/screens/icons.js` lo pone. No volver a dejar que los encoja el navegador: el autor los vio borrosos.
- `perk-…`: dibujo propio de una mejora del taller. `evo-…`: el de un arma evolucionada; estos siete los elegí yo.
- Los demás no están en el juego. `docs/evoluciones/index.html` enseña los 200 numerados, para que el autor los pida por número, y la propuesta lleva uno sugerido para cada arma nueva.

## Aspecto de la interfaz

- **Dentro de la partida:** azul, con los marcos de `src/art/interface/`. Es lo que definen todos los estilos salvo `steel.css`.
- **Fuera:** `src/styles/steel.css`, que solo actúa con la clase `steel` de `#menu`. La pone `show()` en `src/main.js` según desde dónde se abrió la pantalla: el mando abierto desde la pausa sigue azul.
- **El metal** lo pinta `python3 scripts/metal.py` (`steel-*.webp`): chapa cepillada con arañazos, marco con tornillos, placas, huecos y botones. Se colocan con `border-image`, así que valen para cualquier tamaño.
- **Taller:** el hangar del autor (`art/sheets/taller.webp`), con la nave elegida flotando sobre la plataforma. Las naves en grande son `ship-*.webp`, de `python3 scripts/cut.py portraits`. En pantallas de menos de 1000 px solo queda el fondo.
- Lo encendido (niveles, barras, tira del título) es cian, para unirlo con la interfaz de la partida. El cobre es lo importante.

## Móvil y tablet

- **Palanca** (`src/controls/touch.js`): velocidad máxima a 56 px en móvil y 84 en tablet (antes 30), zona muerta y arranque suave. Para dar la vuelta hay que tirar claramente hacia atrás. *Touch* cambia entre calm, normal y quick.
- **Pantalla completa y gestos** (`src/controls/handheld.js`): entra al tocar un botón. Si el sistema la quita, el juego se pausa y vuelve con *Resume*. *Full screen* la desactiva. El gesto de atrás pausa en vez de salir.
- Pausa y poder responden a `pointerdown`, para que sirvan con otro dedo en la palanca.
- Las tablets empiezan con la cámara *Far*, como el PC.
- Probado con toques simulados en Chromium; falta una tablet real. El iPhone puede no dejar poner una página a pantalla completa.

## Añadir una nave

1. El dibujo en `art/ships/` y su nombre en `scripts/cut.py`; ejecutar el recorte.
2. Sus datos y cómo se abre en `src/data/ships.js`.
3. Tamaño, color y motores en `src/draw/ships.js`.
4. Su poder en `src/rules/powers.js` y cómo se ve en `src/draw/power-show.js`.

## Dificultad

En `src/data/`: `STAGES[].crowd` (enemigos al llegar y al final), `RISE` (cuánto crecen), `THREAT`, `LATE`, `FOES` y `SHIPS`. El daño de las balas está en `bullet`, en `src/rules/game.js`.

Medido con el piloto automático, Vanguard, eligiendo con cabeza y sin nada del taller, por el recorrido de siempre: **8 victorias de 60**. La 0.7 daba 6 de 63. La 0.8 daba unas 7 de 228: *Turret Fire* ocupaba un hueco sin poder evolucionar. Eligiendo portal por el camino, con las regiones de la 0.9: 7 de 52. **En la 0.10:** 6 de 30 por el recorrido de siempre y 5 de 52 pasando por el jardín, la colmena y el arrecife. Con las evoluciones, quien pasaba de la segunda región ganaba casi siempre; por eso el casco de los enemigos crece ahora más al final.

## Comprobado

- `npm test` y `npm run build`: correctos.
- En Chromium, abriendo `game/index.html` como archivo: título, taller, colección, ruleta, cartas, pausa, móvil vertical y horizontal, cruce de un portal, derrota, reintento y llegada; las regiones y salas nuevas, los rótulos de los portales, el Devorador cerrado y abierto, cada pieza de misión y la nave perdida en silueta, desvelándose y ya desvelada.
- En la 0.10, sin errores de página: las catorce regiones y salas con su suelo y su fondo; los menús grises y la interfaz azul en PC, tablet y móvil en los dos sentidos; los iconos en taller, marcador, pausa y ruleta. Carga: unos 5 s sin tarjeta gráfica.

## Pendiente

- **Respuesta del autor a `docs/propuestas/evoluciones-y-armas.md`** (evoluciones, evoluciones de evoluciones y armas por pantallas superadas). No programar nada de eso hasta que conteste.
- **Mando: el autor dice que sigue sin funcionarle** (dos veces) y no sabemos la causa. Con uno simulado va, y abrir el juego como archivo no lo impide. *Gamepad* avisa ahora si solo llegan teclas (Steam suele convertir el mando en teclado) y tiene *Copy report*: hace falta ese texto para seguir.
- Fluidez en una tarjeta gráfica real y sonidos de oído.

## Para trabajar

- `npm install`, `npm run dev`, `npm test`, `npm run build`. Antes de cerrar un cambio, ejecuta los dos últimos y guarda también `game/`.
- `src/rules/` no dibuja ni suena, y por eso se prueba en Node. Mantenerlo así.
- `src/controls/pad.js` es igual en el metroidvania salvo dos textos en español; si se cambia, copiarlo.
- En la consola del navegador, `game` permite probar cosas: `game.fresh({ seed, route: [0, 4, 5], ship, missions, known: { devourer: 1 } })`, `game.event(game.g, 'storm')`, `game.step(60, { x: 1 })`.
- El progreso se guarda en `localStorage` con el prefijo `vf-aprox-`. No cambiarlo: se perderían las partidas.
- El empaquetado hace un script por carpeta de `src/`. Dos carpetas no pueden importarse la una a la otra en círculo: el empaquetado falla y lo dice.
- Archivos en UTF-8.

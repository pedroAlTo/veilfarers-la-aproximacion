# Handover — Veilfarers Survivors: The Approach

Para retomar el proyecto desde este repositorio. El `README.md` explica cómo se juega y qué hay en cada carpeta; aquí están las decisiones, el estado y lo pendiente. Al cambiar algo, actualiza este documento en el mismo commit.

## Estado

- **Versión 0.7.0**, en `main`. El juego listo para abrir es `game/index.html`.
- Cuatro regiones, cinco jefes, 37 naves, once misiones, diez sucesos, 7 armas, 12 módulos, 6 evoluciones de módulos, taller y colección.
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
- La ruleta no enseña el color ni la mejora hasta que para.
- Los recursos ganados se cambian por mejoras permanentes en el taller.

**Evoluciones**
- **Ocurren durante la partida**, al tener los dos módulos al máximo. No en el taller.
- «Mantienen los rangos básicos y añaden uno nuevo que es evolucionable»: los dos módulos se quedan y la evolución tiene 5 rangos propios.
- El autor dictará el resto. Las diseña en `docs/evoluciones/index.html`, que es una herramienta suya y no va en el juego.
- En el juego, la colección (*Upgrades*) enseña las obtenidas y tapa las demás.

## Las seis evoluciones

Datos en `src/data/modules.js` (`FUSIONS`), reglas en `src/rules/fusions.js`, dibujo en `src/draw/fusion-show.js`.

| Evolución | Módulos | Límites que puse yo |
| --- | --- | --- |
| Mega Magnet | Luck + Magnet | Los cristales recogidos casi a la vez se juntan en un pulso |
| Energy Reflector | Hull + Armor | Absorbe de 15 a 40 %; de 4 a 20 enemigos |
| Black Matter | Base Damage + Critical | 8 explosiones a la vez; no se encadenan solas |
| Advanced Life Support | Hope + Learning | 0,01 % por cristal y rango, tal como se pidió. Es poco |
| Dynamic Shields | Engines + Shields | Se pierde si un muro frena la nave más de 0,35 s |
| Mega Reload | Area + Fire Rate | Tope de 15 a 40 % |

Para añadir una: una entrada en `FUSIONS`, su efecto en `fusions.js`, su icono en `src/draw/icons.js` y su línea en `docs/evoluciones/pieces.js`. `tests/list.test.js` avisa si la página y el juego no coinciden.

## Añadir una nave

1. El dibujo en `art/ships/` y su nombre en `scripts/cut.py`; ejecutar el recorte.
2. Sus datos y cómo se abre en `src/data/ships.js`.
3. Tamaño, color y motores en `src/draw/ships.js`.
4. Su poder en `src/rules/powers.js` y cómo se ve en `src/draw/power-show.js`.

## Dificultad

En `src/data/`: `STAGES[].crowd` (enemigos al llegar y al final), `RISE` (cuánto crecen), `THREAT`, `LATE`, `FOES` y `SHIPS`. El daño de las balas está en `bullet`, en `src/rules/game.js`.

Medido con el piloto automático, Vanguard, eligiendo con cabeza: **6 victorias de 24** sin nada del taller, en 7 a 11 minutos; 3 de 3 con el taller completo. Al azar, 0 de 6. Con las evoluciones, quien pasaba de la segunda región ganaba casi siempre; por eso el casco de los enemigos crece ahora más al final.

## Comprobado

- `npm test` y `npm run build`: correctos.
- En Chromium, abriendo `game/index.html` como archivo: título, taller, colección, mando, ruleta, cartas y aviso de evolución, pausa, móvil vertical y horizontal, seis evoluciones en partida y los poderes de las naves salvo Prismatic.

## Pendiente

- Que el autor dicte el resto de evoluciones.
- Mando físico: todo se ha probado con uno simulado.
- Fluidez en una tarjeta gráfica real y sonidos de oído.

## Para trabajar

- `npm install`, `npm run dev`, `npm test`, `npm run build`. Antes de cerrar un cambio, ejecuta los dos últimos y guarda también `game/`.
- `src/rules/` no dibuja ni suena, y por eso se prueba en Node. Mantenerlo así.
- `src/controls/pad.js` es igual en el metroidvania salvo dos textos en español; si se cambia, copiarlo.
- En la consola del navegador, `game` permite probar cosas: `game.fresh({ seed, stage, ship, missions })`, `game.event(game.g, 'storm')`, `game.step(60, { x: 1 })`.
- El progreso se guarda en `localStorage` con el prefijo `vf-aprox-`. No cambiarlo: se perderían las partidas.
- El empaquetado hace un script por carpeta de `src/`. Dos carpetas no pueden importarse la una a la otra en círculo: el empaquetado falla y lo dice.
- Archivos en UTF-8.

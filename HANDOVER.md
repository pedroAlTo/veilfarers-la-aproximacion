# Handover — VeilFarers: la aproximación

Para retomar el proyecto desde este repositorio. El `README.md` explica cómo se juega, las reglas y qué hace cada archivo; aquí están las decisiones, el estado y lo pendiente. Al cambiar algo, actualiza este documento en el mismo commit.

## Estado

- **Versión 0.6.0**, en `main`. El juego listo para abrir es `dist/juego.html`.
- Una partida completa funciona de principio a fin: cuatro regiones, cinco jefes, siete naves, seis misiones, diez sucesos y ruleta de mejoras.
- **El autor no ha dicho nada todavía de la 0.5.** La dificultad está ajustada solo con el piloto automático.

## Decisiones del autor

No se cambian sin que lo pida.

**Qué es**
- Fusión de juego de naves y *Vampire Survivors*, en 2D. Es un proyecto aparte del VTT.
- Se juega en local: un solo archivo HTML con doble clic, sin servidor ni conexión. No se sube a Netlify.

**Aspecto**
- Sprites 2D de alta calidad con el estilo de las láminas de `art/`: la forma define el objeto y las líneas están bien delimitadas. Sin aspecto 3D y sin bloques homogéneos de grises y rojos.
- La nave roja es la de los jugadores.
- Los marcos de recompensa de las láminas son para nuestras mejoras, no para su contenido original.
- Al girar, la nave se voltea de golpe, sin animación de giro.

**Cómo se juega**
- No hay calor (Heat). Los escudos se tienen que entender a simple vista.
- La nave siempre avanza, pero puede dar la vuelta y volver. El mapa se recorre en todas las direcciones, tiene secretos y las construcciones son obstáculos.
- Al subir de nivel se elige 1 de 3 y se pueden comprar más. Cuatro calidades: azul, morado, dorado y diamante, que es rarísimo.
- Los objetos dan mejoras y las armas suben de nivel y evolucionan. La Perla es una opción más. Hay un imán para la experiencia.
- Más enemigos cuanto más avanzas, y más fuertes con el tiempo. La dificultad sigue el arco de *Vampire Survivors* y es alta.
- Cámara lejana (se pidió alejarla dos veces).
- Naves desbloqueables con poderes propios, misiones distintas y sucesos.
- Al subir de nivel o abrir un cofre sale una ruleta con luces y destellos. **No se sabe el color ni la mejora hasta que para**; entonces las opciones se abren brillando.

## Cambios de la 0.6

Mando completo, pedido por el autor para los dos juegos.

- `src/pad.js`: el mismo archivo que en el metroidvania; si se cambia, copiarlo al otro. Tipo y nombres de botones, zona muerta, mandos que el navegador no reconoce, botones a gusto (guardados por modelo), vibración y foco en los menús.
- `usePad()` en `src/main.js` reparte lo pulsado. `hush()` se llama al cambiar de pantalla: lo que ya estaba pulsado no cuenta hasta soltarlo. Antes, aceptar «Seguir» con A gastaba también el poder.
- El poder ya no se pierde en pantallas de más de 60 Hz si se pulsa en un fotograma sin paso de reglas.
- Las flechas del teclado se mueven por los menús según la posición de los botones.
- La versión se ve en el título.

## Cambios de la 0.5

| Qué | Dónde |
| --- | --- |
| Mapa de 910×64 casillas, relieve, túneles y láseres | `src/world.js` |
| Dos misiones por región | `src/missions.js` |
| Sucesos | `src/events.js` |
| Poder de cada nave | `src/powers.js` |
| Progreso guardado y desbloqueos | `src/hangar.js` |
| Ruleta | `src/roulette.js` |
| Horda por región, Segador y trampas | `src/game.js` (`quota`, `direct`, `hazards`) |
| Cuatro distancias de cámara | `src/view.js` (`ZOOMS`) |
| Hangar, avisos y marcador | `src/main.js`, `src/style.css` |

## Dificultad

Todo está en `src/catalog.js`:

- `STAGES[].crowd`: enemigos al empezar y al final de cada región. `length`: segundos que tarda en llegar al máximo.
- `RISE`: cuánto crecen los enemigos con el tiempo. `THREAT`: segundos por nivel de amenaza (45). `LATE`: segundos hasta el Segador (270).
- `FOES`: casco de enemigos y jefes. `SHIPS`: datos de las naves.
- El daño de las balas es lo único que está fuera, en `bullet` de `src/game.js`.

Medido con `node tests/bot.js`, el piloto automático:

| Nave | Mejoras | Victorias |
| --- | --- | --- |
| Vanguard | Con cabeza | 3 de 16 |
| Vanguard | Al azar | 0 de 16 |
| Solaris | Con cabeza | 2 de 6 |
| Skarrh, Bastion | Con cabeza | 1 de 6 cada una |
| Phantom, Void Weaver, Star Prism | Con cabeza | 0 de 6 cada una |

Una victoria con la Vanguard dura entre 8 y 9 minutos. El objetivo era ganar una o dos de cada ocho con cabeza y ninguna al azar. Seis partidas por nave son pocas: sirven para ver si una nave arrasa o no pasa del principio, no para compararlas con detalle.

## Comprobado

- `npm test`: 36 pruebas, todas pasan. `npm run build`: correcto.
- Mando simulado en Chromium: título, tienda, partida, cámara, poder, pausa, cambio de botones y desconexión.
- En Chromium, a mano con capturas: título y hangar, ruleta, seis poderes, siete sucesos, las seis misiones, jefes salvo el Void Kraken, Segador, pausa, victoria, derrota, desbloqueos, móvil vertical y horizontal, y dentro de un marco sin permisos.
- Las reglas cuestan 0,42 ms por paso con 380 enemigos.

## Pendiente

- **Que lo juegue una persona.** Sobre todo: si el primer jefe es justo, si la ruleta se hace larga y si el arranque es demasiado duro (la Phantom cae pronto en varias partidas del piloto).
- Fluidez en una tarjeta gráfica real. Aquí solo se ha dibujado por software, a unos 336 ms por imagen, casi igual que la 0.4.
- Sonidos nuevos (ruleta, sucesos, poderes): nadie los ha escuchado.
- Mando: probado de principio a fin con uno simulado, también la vibración. Falta uno real.
- Void Kraken con tres fases, el poder Nova con la cámara nueva y los sucesos enjambre, cerco y marea de cristal: pasan las pruebas, pero no se han revisado en pantalla.

## Para trabajar

- `npm install`, `npm run dev`, `npm test`, `npm run build`. Antes de cerrar un cambio, ejecuta los dos últimos y guarda también `dist/juego.html`; el resto de `dist/` no se guarda.
- `src/game.js` y los módulos de reglas no dibujan ni suenan, y por eso se prueban en Node. Mantenerlo así.
- En la consola del navegador, `juego` permite probar cosas: `juego.fresh({ seed, stage, ship, missions })` empieza donde quieras, `juego.event(juego.g, 'storm')` lanza un suceso y `juego.step(60, { x: 1 })` avanza un segundo.
- El progreso se guarda en `localStorage` con el prefijo `vf-aprox-`. Para empezar de cero, borra `vf-aprox-log`.
- Las láminas se recortan con `python3 scripts/cut.py`. Si se añade una, su caja va en `DARK` o `FRESH`.
- Archivos en UTF-8. Los textos del juego están en español.

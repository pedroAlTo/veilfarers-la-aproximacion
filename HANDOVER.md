# Handover — Veilfarers Survivors: The Approach

Para retomar el proyecto desde este repositorio. El `README.md` explica cómo se juega y qué hay en cada carpeta; aquí están las decisiones, el estado y lo pendiente. Al cambiar algo, actualiza este documento en el mismo commit.

## Estado

- **Versión 0.78.0**, en `main`. El juego listo para abrir es `game/index.html`; el programa de Windows se hace con `npm run windows`.
- Once regiones, tres salas secretas, una fase secreta (*The Long Throat*), una fase lateral (*The Slipstream*) con dieciséis escenarios y un jefe en cada uno, más uno secreto y más difícil (*The Under-Gullet*), 24 mid-bosses del autor repartidos por fases laterales y regiones (0.64.0), veinte jefes de región (once del paquete de jefes del autor) y el Devorador, 96 naves (una por cada jefe, una por cada casa, ancestro y facción, y tres por los finales de la historia), el modo historia completo (ocho capítulos, Hydros Prime y tres finales), once misiones, trece sucesos, 49 armas (con su forma evolucionada), 32 módulos, 86 evoluciones, taller y colección.
- El autor lo ha probado: «habrá que pulirlo, pero es bastante adictivo».

## Decisiones del autor

No se cambian sin que lo pida.

**Qué es**
- Fusión de juego de naves y *Vampire Survivors*, en 2D. Es un proyecto aparte del VTT.
- Se juega en local con doble clic, sin servidor. No se sube a Netlify.
- **El juego está en inglés y en español.** La documentación y el trato con el autor, en español. **Saldrá en seis idiomas:** inglés, español, polaco, alemán, francés y japonés (autor, 30-12). **El español ya está entero, con la historia (0.72.0)**, como borrador para que lo corrija el autor: se elige en la portada, y sale solo si el navegador está en español. Los otros cuatro, preparados y vacíos. Ver «Idiomas».
- **Ordenado en carpetas**, tanto el código como el juego terminado. Nada de meterlo todo en un HTML (sustituye al `juego.html` único de antes).
- Quiere pasarlo a Godot y venderlo en Steam. No empezar el paso sin que lo pida.

**Aspecto**
- Sprites 2D de alta calidad con el estilo de las láminas de `art/`: la forma define el objeto y las líneas están bien delimitadas. Sin aspecto 3D y sin bloques homogéneos.
- **La interfaz es el kit del autor** (`art/interfaz-kit/`): metal, cristal oscuro, cian para lo encendido y ámbar para lo elegido, igual fuera y dentro de la partida. Sigue sus ejemplos de menú, hangar, taller, mejoras, marcador y pausa. **Única excepción: la elección de objetos** (cartas azul, morada, dorada y diamante, con su ruleta) se queda como estaba. Lo pidió dos veces. Sustituye a los dos estilos de la 0.9.2 y la 0.10.
- **Letras:** *Cinzel* en los títulos, *Michroma* en los botones y *Smooch Sans* en el resto. Smooch Sans sustituye a Sansation, que pidió antes.
- **Fases laterales (0.63.0):** «las fases antiguas que ya tienen elementos nuevos, no las uses, puedes usar algunos elementos si no desentonan de calidad. Ten cuidado porque algunos de los viejos parecían achatados. Quiero mantener una coherencia con el estilo». Tentáculos enormes, «de vez en cuando, pero no abuses de ello». Al Leviatán, «zonas sin corrientes de agua de vez en cuando».
- **La fase de carne es la *Garganta* del autor (0.66.0),** con sus piezas al 50 %, «puedes variarlo si lo ves apropiado en alguna ocasión». Ver «La Garganta del autor».
- **Matar o perdonar a la bestia (0.66.1):** «en la fase final, cuando muere el jefe puedes atacar el corazón (matar a la bestia) o escapar perdonándole la vida (matar el corazón abre otro portal)». Ver «La Garganta del autor».
- **Núcleos también en la historia (0.67.0):** «en el modo historia permita que se recojan cores normales para la tienda normal también», y «the unlocks of the story mode for evolutions and weapons (buyed with the story mode currency) doesn't stick to the normal game». Se recogen los dos: los núcleos pagan el taller normal; lo comprado con fichas no sale de la historia. Ver «El taller de Tikka».
- **Sonidos de la Hive Queen (0.67.0),** los dos del autor: un huevo que se rompe por cada abeja que sale («dará mucho mayor inmersión») y un zumbido grave en cada pasada rápida.
- **Papel antes que pantalla (31-12):** el autor revisa la historia y los jefes impresos, a mano. Las hojas y el guion en PDF se hacen en `docs/imprimir/`. Ver «Para imprimir».
- **La ciudad del cielo y sus trenes (0.68.0):** los trenes que volaban sin raíl al fondo ahora se pueden chocar, «pero pasarán súper rápido y saldrá un aviso desde el lateral derecho»; los edificios, «el gráfico original, pero al 50 % del tamaño, para dar a la nave maniobra». Ver «El Cénit del autor».
- **Cañones láser más pequeños, y también en las regiones (0.68.0):** «en la fase de la ciudad, y un poco en general, haz los cañones al 60 % del tamaño actual»; «mete estos cañones láser también en las fases de exploración, a partir de la segunda fase descubierta», allí «a un tamaño bastante más reducido, parecido a los que hay actualmente disparando». Ver «Los cañones láser».
- **El desierto de cristal (0.76.0),** con los dibujos del autor (1-1-2027). Los cristales «reflejan TODOS los ataques, tuyos o enemigos, incluidos los cañones láser, y todo ataque reflejado afecta a todos»; los torpedos estallan contra ellos. Su jefe, el de los dos rostros. **Va a cambiar el dibujo del jefe** (un anillo con los rostros alrededor del cristal): «de momento tengo este con el que trabajar». Ver «El desierto de cristal».
- **Dos canciones del autor (0.71.0):** desde la 0.74.0, *Louder Than the Dark* instrumental al inicio, y en los créditos finales la cantada con el hermano o *The Harmony in Dissonance* con la hermana. Hechas con el plan Pro de Suno, que da derechos comerciales (lo enseñó el autor el 1-1). Ver «El final de la historia».
- **Correcciones de su partida (0.75.0, 1-1-2027).** Ver «Lo que corrigió el autor al jugar la historia», con sus palabras:
  - La fuerza de los enemigos sube un 25 % más despacio.
  - La historia dice siempre qué hay que hacer y dónde. Si algo lleva tiempo, «SIEMPRE mídelo por un contador de tiempo y muéstralo visiblemente».
  - Una conversación empezada se da por terminada: si te matan, no se repite.
  - En la tienda, el foco se queda en lo que se compra. En la música, pulsar una pista la reproduce; el volumen, aparte.
  - Los jefes salen del lateral derecho, avanzan hasta su sitio y solo entonces se activan.
  - El escudo rosa quita daño a los disparos (hasta el 70 %), y su evolución con la armadura los anula (hasta el 99 %).
- **Capítulos, música y siluetas (0.74.0, 1-1-2027):** los capítulos se abren al llegar a ellos, con lo decidido; la historia se prueba desde *Developer* (allí, con la mitad de amenaza; en la de verdad «que suba normalmente»); la letra de las canciones, pequeña, abajo a la derecha; una sección con la música descubierta; y siluetas en lugar de «?». Ver «Capítulos que se abren, historia de prueba y sección de música».
- **Arranque y créditos (0.73.0, 1-1-2027):** «al ejecutar el juego, cuando empiece a sonar la música, que aparezca un fondo negro, luego el logo de Altor Games Studio Presenta, luego el logo de VeilFarers The Approach, y luego cargue el juego», con «fade in fade out de al menos 4 s». Y «en créditos, pon mi nombre para todo, excepto para la música, ahí pon cada tema a su autor». Ver «El arranque y los créditos».
- **Golpear el corazón (0.66.2):** «cada golpe al corazón hace vibrar fuertemente toda la pantalla y escombros de carne y huesos caen del techo». Ver «La Garganta del autor».
- **La piedra suena a piedra (0.66.2):** «las estalagmitas de piedra tienen el mismo sonido cristalino de las de hielo, tienen que sonar como piedra rompiéndose», con el sonido que mandó el autor. Solo el hielo y el cristal suenan a cristal.
- **Suelo y techo de las fases laterales, un 40 % más pequeños (0.65.0):** «ahora mismo ocupan mucho; te lo pasé a alta resolución por si queremos usar algo como primer plano». Ver «Suelo y techo más pequeños».
- **Mid-bosses (0.64.0):** los 24 del autor, «para las fases laterales y normales», con sus ataques tal cual. Ver «Los mid-bosses del autor».
- **Enemigos normales variados (0.63.0):** unos disparan y otros se lanzan; rutas y disparos distintos (perseguidores que se estrellan contra las paredes, zigzag, triples, minas…). Ver «Enemigos que vuelan y disparan de otra manera».
- **La niebla, apagada (0.63.0):** «no hagas la niebla tan brillante». Vela, no luce, y va casi toda detrás de las naves.
- **Salida siempre a la vista (0.62.0):** «siempre, desde cualquier sitio, se tiene que poder volver a la pantalla principal». Ver «Volver a la pantalla principal».
- El móvil no es prioritario: no gastar esfuerzo en él.
- Escenarios e iconos salen de los paquetes del autor (Fases, Suelo y Arsenal).
- La nave roja es la de los jugadores. Al girar, la nave se voltea de golpe.
- Los elementos fijos del escenario con fuego, energía o cristal están animados.
- Un elemento de diamante lleva un brillo alrededor.

**Cómo se juega**
- **La dificultad la decide el autor jugando, no el piloto automático:** «ten en cuenta que un piloto automático no es un jugador, y si el juego no tiene dificultad es aburrido». El piloto solo sirve para detectar cosas rotas (misiones que no se pueden terminar, golpes que no se pueden esquivar) y para comparar versiones. Que pierda no es un fallo ni una razón para proponer bajar la dificultad.
- No hay calor (Heat). Los escudos se tienen que entender a simple vista.
- **Escudo y vidas en el marcador (0.78.0):** «para los escudos es mejor tantas barras cortas como escudos tenga disponible la nave y se van rellenando, para las vidas es mejor un icono por cada vida que le queda a la nave». Sin textos ni segundos: no volver a ponerlos. Ver «Escudo y vidas».
- La nave siempre avanza, pero puede dar la vuelta. El mapa se recorre en todas las direcciones, tiene secretos y obstáculos.
- Cuatro calidades: azul, morado, dorado y diamante, que es rarísimo. El **0,5 %** de los cofres es de diamante: 5 opciones y doble probabilidad de calidad alta.
- Más enemigos cuanto más avanzas, y más fuertes con el tiempo. La dificultad sigue el arco de *Vampire Survivors* y es alta.
- Cámara lejana (se pidió alejarla dos veces).
- Naves con poderes propios. Unas se abren con misiones y otras **encontrándolas en el mapa**.
- Una nave perdida **solo enseña su silueta**. Al llegar a ella se desvela y dice una frase del tipo «la nave que buscas no está en esta galaxia».
- **Una nave ya encontrada no vuelve a salir en el mapa** (0.13). El autor dirá más adelante qué hay que hacer para descubrir algunas.
- **Bubblefin**, la nave de burbujas, es un guiño a los clásicos de recreativa: se abre con el **código Konami en el hangar** (↑↑↓↓←→←→ B A). Lo pidió el autor. Dentro del juego solo hay una pista, sin nombrar el código.
- **No se ofrece nada que ya no pueda subir.** Si no quedan mejoras, las cartas dan casco o créditos (0.14).
- **El selector de los menús es una mira de cuatro esquinas** metálicas con luz cian, que se desliza (`src/screens/aim.js`, estilo en `gamepad.css`). Sustituye al recuadro blanco, que al autor le pareció cutre. En las cartas toma su color.
- **Suministros automáticos (0.14.2):** cuando ya no queda nada que mejorar se puede elegir *Always repairs* o *Always credits*. Desde entonces subir de nivel (o coger un cofre) lo da sin parar ni ruleta. Con el casco lleno, *repairs* da créditos (idea mía). Se cambia en la pausa, dura esa partida, y si vuelve a haber algo que mejorar se pregunta otra vez. Está en `g.auto`.
- ***Hardpoints*, en el taller (0.14.2):** 5 niveles a 50, 100, 200, 400 y 800 núcleos (precios del autor). Cada uno deja llevar una pieza más, arma o módulo a elección, sobre las 4 armas y 6 módulos de siempre. Lo entendí así de «número de mejoras máximas disponibles a la vez»; las opciones de cada subida siguen siendo tres.
- **Recetas ocultas (0.15.0):** ni las cartas ni la pausa dicen con qué evoluciona una pieza hasta haber hecho esa evolución alguna vez. La primera vez, la animación dice *New evolution discovered*. Sustituye a la pista anterior, que salía al llevar la otra mitad.
- **Evolucionar consume las dos piezas (0.15.0):** salen de la tira y de la pausa, dejan su hueco y no sirven para otra evolución, pero siguen dando su mejora (`g.spent` y `free/spend/raise` en `src/rules/fusions.js`). Ninguna evolución ocupa hueco, tampoco las armas evolucionadas. Al subir la evolución suben sus dos piezas lo mismo, hasta su tope. Excepción mía: 7 evoluciones llevan la misma pieza por los dos lados, y ahí puede usarse dos veces (`TWICE`). `docs/evoluciones` todavía calcula los huecos con la regla antigua.
- **Amplificadores (0.15.0):** daño, regeneración, suerte, área, duración y frecuencia. 20 niveles desde la 0.45.0, del 1 al 512 % (antes 10, doblando en cada uno); el número es el total de ese nivel, no se suma a los anteriores. No ocupan hueco (`src/data/amps.js`, `g.amps`). Decisiones mías: el área cuenta como superficie (512 % es unas 2,5 veces más ancho), el de reparación da además 0,2 de casco por segundo, y la rareza da niveles como en lo demás.
- **Flechas en el borde (0.15.1):** dorada con rombo para un tesoro cercano fuera de la pantalla (cofre, reliquia, joya, escama o nave perdida, también los escondidos), y cian para el objetivo solo tras 5 minutos sin completar nada de él (**en la historia, siempre desde la 0.75.0**). Antes la del objetivo salía siempre. Reglas en `src/rules/guide.js`, dibujo en `pointer()` de `view.js`. El autor ve bien la dificultad: a partir del tercer escenario cuesta bastante, y es lo esperado. El Reaper pasa de 4:30 a 6:30 por región (`LATE`, 0.15.2, aprobado por el autor) para que la flecha llegue antes que él.
- **Fase lateral (0.16.0, rehecha en la 0.17.0):** el autor pidió una fase «tradicional, tipo Gradius, R-Type o Nemesis», con menos lluvia de balas y jefe final. Ver «The Slipstream».
- **NUNCA dibujar sprites (0.17.0):** «no crees elementos gráficos, usa los existentes, no mantienen la misma calidad y rompen la dirección de arte». Todo cuerpo, pieza o decorado sale de las láminas y paquetes del autor (recortado, girado, animado). Efectos especiales, animaciones y partículas sí se pueden hacer por código. Si falta una pieza, pedírsela.
- **Escenarios laterales homogéneos (0.17.0):** un solo entorno que llena la pantalla de techo a suelo, hechos con los tramos preparados del paquete Fases (desde la 0.18.0, con los módulos del paquete Modulos). Uno es de fuego y llamaradas solares, al estilo *Salamander*.
- **Decorado vivo (0.17.0):** lenguas de fuego que salen del suelo o del techo (se pasan por encima, por debajo o por dentro del arco), púas que suben y bajan como si masticaran, y zonas tapadas que hay que abrir a tiros. También sirve para los jefes.
- **Un solo punto vulnerable (0.17.0)** en algunos enemigos y jefes. El cerebro con ojo de *Salamander* era un ejemplo de la mecánica: no copiarlo.
- **Jefes (0.17.0):** al empezar se van las oleadas y solo vienen las que él llama; dos o tres mecánicas de ataque y defensa como mínimo; al menos dos se activan y tienen una segunda forma con otro aspecto y otras mecánicas; y un aliento que llena la pantalla, del que hay que refugiarse abriendo una entrada en unos escombros.
- **Barra del especial (0.18.0):** brilla cuando está cargada del todo (`#nova.ready` en `hud.css`), también la del cañón de onda.
- **Jefes finales siempre grandes y despiezados (0.19.0):** «intenta despiezar elementos para animarlos como sprites independientes»: brazos, cada tenaza, cañón, arpón y pistones se mueven por separado. Ver «Jefes despiezados».
- **Lo orgánico se mueve (0.19.0):** alas, garras, mandíbulas y colas de los bichos (`src/draw/rig.js`). Las naves pueden quedarse rígidas.
- **Nada se amplía (0.19.0):** «no amplies usa en la resolucion correcta». Ninguna pieza se dibuja por encima de sus píxeles reales; si algo queda pequeño, se busca otra pieza, no se estira.
- **Mapas en vertical y con bifurcaciones (0.19.0):** pasillos, pozos y cruces, con zonas que se abren al hacer algo o al encontrar el pase de acceso. Ver «Mapa de una región».
- **Región de salida y dificultad (0.46.0):** la partida empieza por la nave, luego la región y luego la dificultad. Solo se eligen regiones normales ya superadas, y cada dificultad pide haber superado esa región en la anterior. Sustituye a la opción Hard de la portada (0.17.0). Ver «Región, dificultad y modo Classic». Desde la 0.47.0, cada elección tiene su pantalla: «el workflow es Nave-Fase-dificultad-empieza partida».
- **Las trampas no actúan siempre (0.47.0):** «los dientes y trampas deberían activarse de vez en cuando no siempre, salvo las partes que por diseño son así»; muchas hileras juntas, todas; un par sueltas, a veces no. Y avisan según la velocidad de la nave: «si es muy lenta da algo más de margen».
- **Muros secretos que no se ven (0.47.0):** «las paredes secretas a veces no se verán los bloques destruibles y parecerán paredes normales».
- **Normal, un 15 % menos de resistencia (0.47.0),** solo en Normal. Hard y Extreme se quedan como estaban: el autor lo confirmó («Dejar Hard como está»), sabiendo que Hard aguanta ahora un 75 % más que Normal.
- **Modo Classic (0.46.0):** solo fases laterales, las mejoras se conservan hasta el final, un impacto sin escudo destruye la nave y hay puntos con ranking.
- **Los jefes no son esponjas (0.16.0):** cada uno tiene su mecánica y más vida, y ninguna fase se puede saltar. Ver «Jefes».
- La ruleta no enseña el color ni la mejora hasta que para.
- Los recursos ganados se cambian por mejoras permanentes en el taller.

**Recorrido y Devorador**
- Al superar una región **se abren siempre 2 opciones** y se elige una. Ciertas combinaciones llevan a salas secretas. El autor irá añadiendo fases.
- A los **15 minutos** (0.26.0; antes 30) llega el Devorador; cada región superada lo retrasa 10. Tiene vida, pero matarlo es casi imposible en una partida normal y posible con la combinación correcta. Matarlo abre su nave secreta y una pantalla secreta.
- **Cada pantalla superada da siempre 10 minutos más** antes de que llegue, y eso se mejora en el taller.

**Evoluciones**
- **Ocurren durante la partida**, al tener las dos piezas a nivel 10 (al 5 antes de la 0.45.0). No en el taller.
- «Mantienen los rangos básicos y añaden uno nuevo que es evolucionable»: los dos módulos se quedan y la evolución sube aparte. **Llega al nivel 20, y desde el 10 ya sirve para la siguiente evolución** (0.45.0; antes, 10 y 5). Las armas evolucionadas también.
- **Cada evolución se celebra con una animación**: los dos iconos se funden y sale el nuevo.
- **Todo lo del kit está en el juego**, por nivel de poder y por pantallas superadas sin morir: 10 armas nuevas tras más de 3, 15 más tras más de 6 y las 16 últimas tras más de 10. Aprobado por el autor en la 0.14.1; antes eran 5, 10 y 26.
- El autor dictará el resto. Las diseña en el **kit de evoluciones** (`docs/evoluciones/index.html`), una herramienta suya que no va en el juego: junta dos piezas, enseña el árbol y edita icono, nombre, descripción y mejoras. Guarda en el navegador y en un archivo `.json`; *Copiar para el chat* da el texto que nos pasa.
- En el juego, la colección (*Upgrades*) enseña las obtenidas y tapa las demás.

- **Fase lateral más dura y con premio (0.20.0):** «los ataques deberían matar a la nave mucho más a menudo», «matar la nave elimina una de las vidas, no acaba el juego», «una oportunidad muy buena para obtener recompensas como naves y armas élite». Ver «The Slipstream».
- **Castigos de jefe (0.20.0):** «hay que endurecer los castigos por no hacer las mecánicas». Los golpes grandes atraviesan los escudos (`maul`).
- **Puntos débiles sin círculos (0.20.0):** «no pongas los círculos para marcar los puntos débiles. Es suficiente que cuando son golpeados se iluminen».
- **Calibración de jugabilidad (0.23.0):** la lista del autor está aplicada entera; ver «Calibración (0.23)». Si algo de este documento dice otra cosa sobre velocidad, experiencia, escudos o golpes, manda esa sección.
- **La abeja gigante es The Hive Queen (0.23.0)**, la de los panales en el cuerpo, jefa de Amber Combs; no The Wasp Queen de la colmena, que sigue igual. El autor lo confirmó con la imagen delante.
- **Systole y The Red Admiral (0.20.0)** funcionan como los describió el autor; ver «Jefes por piezas».

## Recorrido

Datos en `src/data/regions.js` (`STAGES`) y `src/data/routes.js`; reglas en `src/rules/routes.js`; dibujo en `src/draw/places.js` y `src/draw/portals.js`.

- **Palabras del código.** `leg`: posición en el mapa. `kind`: qué región es (índice en `STAGES`, en `g.route[leg]`). `depth`: cuántas regiones se han superado; de él sale la dificultad, no de la región.
- **Enemigos de cada región (0.12):** 36 dibujos del autor, tres por región (pequeño, mediano y grande), con el ataque que propone su bestiario. Datos en `src/data/bestiary.js`, ataques en `src/rules/bestiary.js`, originales en `art/bestiario`. Para cortarlos: `python3 scripts/cut.py bestiary`. Los enemigos anteriores siguen, con menos de la mitad de presencia salvo los dos primeros de cada lista (`mix`), que son los que llenan la pantalla. `most` limita cuántos hay a la vez.
  - *Eclipse Temple* (`temple`, tercer paso) y *Data Vault* (`datavault`, cuarto) son regiones desde la 0.12.1, con jefes prestados. Esconden a Nautilus (antes en Star-Eater) y a Scrapper (antes en Threshold); quien ya las tenía las conserva. Sus enemigos también duermen en las salas secretas, y dos caminos secretos nuevos pasan por ellas.
  - *Cryo Rift* es *Crystal Hollow*, *Solar Foundry* es *Precursor Forge* y *Crimson Wreck* es *Ship Graveyard*. *The Maw* usa los del *Star-Eater*.
- **Añadir una región:** una entrada en `STAGES`, con `at` (en qué pasos puede salir), sus enemigos y su jefe; su material, piezas y luz en `SETS` (`places.js`). El orden de `STAGES` no se cambia: el progreso guardado usa el índice.
- **Salas secretas:** `SECRETS` dice qué regiones seguidas abren cada una.
- Los portales son de ida. Desde la cuarta región, uno lleva al *Prosperity* y acaba la partida. Son decisiones mías.

## Mapa de una región (0.19)

Trazado en `src/rules/layout.js`, casillas en `world.js`, puertas en `src/rules/doors.js` (datos en `src/data/doors.js`, dibujo en `src/draw/door-show.js`).

- Cada región mide 240 × 160 casillas: 4 × 5 celdas (salas y cámaras) unidas por un árbol de pasillos y pozos, más unos enlaces que hacen rodeos. Algunos tienen un muro que se rompe.
- **Cuatro puertas:** ámbar, con el **pase de acceso** que está en otra parte de la región; verde, quedándose 3 s junto a su **consola**; roja, venciendo a su **guardián**; y azul, la de la sala del jefe, con las dos misiones hechas.
- **Lo que abre una puerta nunca está detrás de otra.** La primera misión se puede hacer entera con todo cerrado. Lo comprueban 90 mapas en `tests/game.test.js`.
- El marcador, la flecha y `target()` llevan primero a lo que abre la puerta (`keyTo`). El minimapa pinta las puertas de su color.
- Al ser más largo, el reloj de fuerza va más lento (`DRAG`) y cada región superada suma un tanto fijo (`STRIDE`); el Reaper llega a los 18 min (`LATE`; al principio, 13). Son decisiones mías.

**Saltos y zonas cerradas (0.20.1).** *Thousand Cuts* (Ronin) saltaba a presas detrás de una puerta y la nave quedaba encerrada; lo encontró el autor. Ahora solo salta a donde se podría llegar volando (`arrives`, sobre el mapa de `flow`). Además, `step` devuelve la nave a su sitio si algo la mueve de golpe a un lugar sin camino, y la puerta del jefe se abre si la nave ya está dentro (el jefe sigue esperando a las misiones). Prueba en `tests/ships.test.js`. Cualquier poder nuevo que mueva la nave queda cubierto.

**Veil Tear, detrás de todo (0.20.2).** Tapaba la pantalla. Las brechas (y la cicatriz de *Black Sun Lance*, que usa el mismo dibujo) son ahora casi transparentes, con el filo fino, y se pintan antes que el terreno, el decorado, los enemigos y los disparos (`arsenal.rifts`). Donde hay pared de fondo quedarían ocultas, así que ahí `overBack` (`view.js`) las repite recortadas a esa pared. Daño y tamaño, sin cambios.

**Adornos en los muros grandes (0.20.2).** Paquete *Terreno v2* del autor. Originales en `art/terreno/`; `python3 scripts/walls.py` los junta en `src/art/sheets/walls.webp` y `wall-01/05/08.webp`. `src/draw/walls.js` los pone al pintar el terreno: 24 adornos en nueve materiales, y una superficie entera en la estación, el hielo y el templo. Solo entran en muro entero de un mismo material, no chocan, y nunca se dibujan por encima de su tamaño. La textura se lee con una deriva lenta para que no se note la repetición. Diferencias con el código del paquete: se cargan como el resto del arte, no se amplían por encima de 160 px, y las piezas con magma, cristal o circuitos dan luz. Prueba en `tests/walls.test.js`. De paso se quitó la línea de menos de un píxel que se veía entre trozos de mapa.

## Jefes en los que hay que entrar (0.25.0)

El autor aprobó la 1, la 13, la 16 y la 28 de `docs/propuestas/mecanicas-de-jefes.md`, y diseñó él mismo la de The Trench. **Las demás siguen sin aprobar: no hacer ninguna sin su sí.** Regla común: solo se hace daño de verdad desde donde el jefe puede castigar, y el castigo (`caught`, `TRAPPED`) quita medio casco atravesando escudos.

- **The Trench, el estómago** (`rules/belly.js`, `draw/belly-show.js`). Si te traga, la partida pasa dentro. Un órgano cuelga del techo; el ácido sube y caen gotas de las glándulas. Romperlo hace que te escupa tosiendo y con la luz a la vista. Si se llena, medio casco. Ácido **transparente y en corte transversal**, como su ilustración. El soporte del órgano va **detrás de las paredes** y el tubo **por encima de la abertura** del órgano; las dos cosas las pidió él.
  **Desde la 0.31.0** (petición del autor, detalle en «The Trench y The Hive Queen (0.31.0)») el ciclo cambia a partir de la segunda fase, y por fuera solo se la hiere noqueada.
- **Iron Goliath, el hangar** (`rules/hold.js`, `draw/hangar-show.js`, arte con `scripts/hangar.py` a partir de módulos suyos). Al abrirlo se entra volando en la boca. Dentro, reactor al fondo y filas de cazas de cara con un hueco. En los últimos 3 s se cierran las puertas: o se sale por la izquierda o se rompe el reactor; si no, medio casco.
- **Lo común de los interiores** está en `rules/den.js` (`g.den`): lo de fuera espera, y lo que hay que romper tiene un mínimo y un máximo de segundos, así que ni se salta ni se hace eterno. No confundir con `rules/hangar.js`, que es el registro del taller.
- **Bastion IX.** El reactor recibe daño de verdad solo con la nave entre las compuertas; desde fuera, el 5 % (`outside`, desde la 0.25.3). Late cada vez más deprisa. Desde la fase 2, una de cada dos veces amaga. Al romper la parte del reactor de esa ronda quedan 1,9 s para salir. **Desde la 0.25.3 se queda clavado, él y el hueco, desde 0,9 s antes de abrirse hasta que se cierran** (pedido del autor: «es prácticamente imposible meterte dentro si el enemigo se mueve»). Medido: Vanguard y Bulwark, la más lenta, entran en 8 de 9 aperturas, en unos 2 s.
- **Abyssal Rift Titan** (`ribs` en `weakness.js`). Costillas abiertas 6,5 s; dentro del pecho ×2, fuera ×0,12. En la segunda forma se abren cuando se queda sin aliento.
- **The Ouroboros** (`rules/lane-ring.js`). El anillo para los disparos; se cruza el hueco y se gira con él, con arcos dentro. Al cerrarse, medio casco y fuera. Ya no lanza sierras.
- **Despiece:** `puppet.js` tiene dos formas nuevas de mover una pieza, `gape` (gira) y `fold` (se pliega), más `fill` (rellena lo que destapa) y `lap` (solapa para que no se abra una grieta).
- **Se quitó el último círculo de punto débil**, que seguía en los jefes de las fases laterales. Las flechas verdes señalan por dónde entrar; el rojo, que se cierra.
- **Medido con el piloto** (taller completo, seis partidas): gana 4; con la 0.24.1 ganó 2 de 4. Sabiendo la mecánica la dificultad es parecida; sin saberla, Bastion quita medio casco cada vez. Prueba: `tests/inside.test.js`.

## Rendimiento (0.25.2)

El autor, con el programa de Windows: «va muy lento», «sale borroso y de repente empieza a ir mal».

- **Memoria.** Cada trozo del mapa creaba cinco imágenes, se guardaban 260 y las sobrantes no se soltaban: el mapa llegaba a 444 MB y el total pasaba de 1 GB y seguía subiendo. Ahora el color se calcula sobre los píxeles (`tune` en `draw/dye.js`), lo vacío no crea imagen (`drawn` en `draw/pixel.js`), solo se guarda lo que está cerca y lo que se tira se libera al momento (`drop` en `draw/view.js`). Los adornos animados de la región que se deja también se sueltan (desde la 0.77.0, todo lo que se pide por sitio: `src/draw/shelf.js`). El mapa queda en unos 50 MB.
- **Lo borroso** era la bajada automática de resolución, que no volvía atrás. Ahora hay cinco pasos (`QUALITY` en `draw/view.js`): primero menos luces, después menos imagen, y **sube sola** cuando hay margen (`screens/speed.js`).
- **F3** enseña imágenes por segundo, calidad y tarjeta en uso, y avisa si el juego va sin tarjeta gráfica.
- El programa ya no deja fuera las tarjetas que Chromium tiene en su lista de excluidas (`ignore-gpu-blocklist`).
- Comprobado que la imagen es la misma que antes (diferencia máxima, 3 de 255). **No medido en una tarjeta gráfica real**: aquí no hay. Falta que el autor lo confirme.

## Programa de Windows (0.25.1)

El autor lo pidió para probarlo. Es el mismo `game/` dentro de una ventana de Electron; el juego no cambia y sigue abriéndose también en el navegador. **No es el paso a Godot**, que sigue sin empezar (su hermano le sugirió Unreal; se le recomendó Godot, y no antes de cerrar las mecánicas).

- `desktop/main.cjs` (la ventana), `desktop/icon.*` (la nave roja del hangar), `desktop/LEEME.txt` y `scripts/windows.mjs`. Sale en `dist/`, que **no se guarda en git** (unos 380 MB).
- Pantalla completa al abrir; F11 o Alt+Intro cambian, y recuerda la última. **Quit** en la portada solo aparece en el programa (`desktop` en `screens/common.js`).
- El progreso va a `%APPDATA%\Veilfarers Survivors`, aparte del que haya en el navegador. No se copia de uno a otro.
- Sin firma digital: Windows avisa de editor desconocido.
- **Comprobado** con la versión de Linux del mismo programa: abre, juega, guarda, cambia de pantalla y cierra. **El `.exe` no se ha podido ver funcionando**: en Wine 9 arranca, pero ahí ningún Electron abre ventanas, tampoco el original sin el juego. Falta probarlo en un Windows real, con mando y con tarjeta gráfica.

## The Trench y The Hive Queen (0.31.0)

Mecánicas dictadas por el autor probándolos; aplicarlas tal cual y no añadir otras. Sin textos en pantalla: se descubren.

**The Trench** (`fosa` en `src/rules/rigs.js`, números en `MODULAR.fosa` y `BELLY`):
1. Fase 1: como antes (abre la boca y arrastra; el señuelo se puede golpear; si te acercas te traga).
2. Desde la fase 2 suelta medusas (`brood.n`: 6 y 8; el sprite `krill` que ya existía). Las muertas **se quedan flotando** (`f.dead`, boca arriba y apagadas). Las que se pierden lejos vuelven a salir.
3. Muertas todas, abre la boca (`feast`, 4,6 s), absorbe los cadáveres y se cura un 1,2 % por cada uno. **Es la oportunidad de entrar, no una obligación** (aclarado por el autor): quien no entra no le hace daño y el ciclo vuelve a empezar.
4. Dentro (`src/rules/belly.js`, `organ` y `curtain`): con el órgano fuera caen gotas, sube el ácido y el órgano dispara abanicos de 3. Al bajar su vida a 2/3 y a 1/3 **se esconde en el techo**: el ácido se para, no se le puede herir y suelta 3 o 4 cortinas de rayos de ácido paralelos (verticales, horizontales y las dos diagonales, por turnos). Primero se marcan; siempre hay un hueco al alcance de la nave. Imitan el evento *Barrage*.
5. Última fase: no se esconde. Las cortinas salen seguidas mientras el ácido sube, y el órgano aguanta más (`last`, de 11 a 17 s de impactos).
   - **El órgano (0.32.0, pedido por el autor):** cada vez que sale cuelga de otro sitio del techo (`BELLY.anchors`; los de techo bajo, que el ácido tapa antes, solo si queda tiempo y nunca en la última fase), **se desinfla** hasta el 60 % de su tamaño según el daño (`organ.least`; solo a la vista: el tamaño para acertarle no cambia, porque encogerlo lo hacía imposible de romper a tiempo) y cada golpe hace temblar la pantalla (suceso `squirm`). **Lo que se curó con las medusas (`m.fed`) se lo quitan esos golpes**: la vida del jefe baja en directo mientras se golpea (`toll`, en `den.js`), y al romperlo pierde todo lo curado o su 16 % de siempre, lo que sea mayor. Vale también para el hangar del Goliath: lo que pierde se descuenta golpe a golpe.
6. Roto el órgano, sale noqueada 6 s (`choke`) con el señuelo a la vista: el único momento de herirla por fuera. Al despertar, otra vez desde las medusas. Si el ácido se llena, medio casco y fuera, sin noqueo.

**The Hive Queen** (`src/rules/lane-queen.js`, números en `QUEEN`):
- Abejas entre un 58 y un 71 % más rápidas y directas a la nave; la obrera ya vuela más que la nave sin mejoras.
- Baja, coge impulso y **sale disparada al techo**. Al chocar tiembla la pantalla y solo entonces caen la miel y 3 escombros (`rubble`), que sí hacen daño. El polvo avisa de dónde caen.
- **Carga** (`charge`; desde la fase 2, al abrirse cada ventana): sale por la izquierda de la pantalla y la cruza entera cuatro veces: desde la izquierda, la derecha, la izquierda y la derecha. La franja y el borde por el que viene se iluminan 1,25 s antes. Luego vuelve a su sitio. En la última fase caen escombros mientras tanto. Si cambia de fase a mitad de carga, la termina antes de sacar abejas.
- **Muerte de los jefes (0.33.0, pedido por el autor, para todos):** el cuerpo no desaparece. Se queda 10 s (`WRECK`, en `src/data/bosses.js`; eran 20 en la 0.33.0) con explosiones **in crescendo**, cada vez más seguidas y más grandes, y una enorme que se lo lleva (suceso `perish`). Los jefes por piezas **se desmontan**: cada pieza se suelta a su tiempo y cae girando despacio hasta el suelo. Los de un solo dibujo se hunden enteros, ladeándose. Reglas en `src/rules/wreck.js`, dibujo en `src/draw/wreck-show.js` (los sprites de siempre). **No hace daño ni retrasa nada:** cofre, núcleos y portales salen al momento, y al cruzar un portal desaparece. También el Devorador y los jefes de The Slipstream. No gasta el azar de la partida.
- **Bastion IX, última fase (0.33.0):** antes del cierre definitivo de las compuertas (no en el amago) el reactor carga 1,4 s y sale **un láser del ancho del hueco que cruza toda la pantalla**: **Bastion entero gira con él** (`f.roll` alrededor de `f.hub`, el reactor), despacio, 30° hacia un lado al azar (`g.rng`), vuelve a su sitio (6 s en total) y entonces se cierran. El rayo va siempre justo entre las compuertas, que en la última fase están centradas con el reactor. Las compuertas esperan esos 6 s de más, así que el rato para herirlo no se acorta. Se esquiva con cualquier nave sin mejoras (`tests/wreck.test.js`). Quita lo mismo que un golpe suyo (`maul`) y echa fuera a quien alcanza, para que no lo aplasten además. Números en `MODULAR.bastion.laser`; sin texto, solo la luz y las líneas de aviso.
- **Duro pero justo (0.31.2, regla del autor para TODOS los jefes): el combate va a la velocidad de la nave.** No siempre se tienen mejoras de velocidad, y ninguna mecánica puede ser muerte segura por eso. `src/rules/tempo.js` da el ritmo (`g.tempo`): velocidad de la nave entre `FAIR.map` (100) o `FAIR.lane` (110; la nave corriente va a 108 y 116 desde la 0.49.1), nunca más de 1 ni menos de `FAIR.least` (0,6), en `src/data/bosses.js`. Con ese reloj van el jefe, a quien llama, sus disparos, avisos, rayos, tirones y lo que pasa dentro de él (ácido, hangar), también con el Devorador. La nave, sus armas y sus escudos van a tiempo normal, y sin jefe no cambia nada. **La miel no se compensa** (0.31.3, decisión del autor): quien se deja cubrir va lento y, si no puede esquivar la pasada, la recibe. Un jefe nuevo lo hereda si usa el `dt` que recibe: **no medir sus tiempos con `g.time`**. `tests/fair.test.js` comprueba que las 92 naves sin mejoras esquivan las cuatro pasadas reaccionando en 0,35 s (antes, 66 recibían golpes). Las pruebas que cuentan segundos de un jefe llevan `modules: { speed: 3 }` para ir a ritmo completo.
- **Sensación de velocidad (0.31.1, pedido por el autor): transparencias, nunca líneas.** En las pasadas y en la salida al techo deja copias suyas translúcidas que se apagan en 0,3 s (`ghosts`, en `src/draw/lane-show.js`). Se la pinta una vez por carrera y se estampa esa imagen: repintarla pieza a pieza salía caro. El fuego de sus motores sale ahora por detrás también cuando vuela a la derecha.
- Los rayos de los ojos no se han tocado: el autor dice que están perfectos.

**Error corregido de la 0.30.0:** los misiles del jugador no se dibujaban (solo su estela) porque dos funciones de `view.js` se llamaban `turned`; la importada es ahora `laid`.

**Comprobado:** ciclo completo de The Trench hasta matarla en simulación, pruebas nuevas en `inside` y `lane`, y capturas del juego construido. **Pendiente:** que el autor ajuste números jugando (curación, velocidad de las pasadas, separación de los rayos).

## Rendimiento, disparos, fase lateral y arma propia (0.30.0)

**Rendimiento**
- `src/rules/crowd.js`: los enemigos se reparten en casillas de 64 y cada disparo, explosión o zona pregunta solo a las suyas (`among`), en el mismo orden que antes. Las reglas con la pantalla llena pasan de 8,8 a 1,4 ms por paso en la prueba, con el mismo resultado exacto. Si algo mueve a un enemigo a mitad de `stepWeapons`, hay que llamar a `shifted`.
- `src/draw/stamps.js`: lo que se repite (disparos enemigos, formas, números de daño) se pinta una vez y se estampa; las chispas y láseres de un color van en un solo trazo.
- `src/screens/speed.js`: si bajar la imagen no hace ir más rápido, vuelve a la calidad de antes y no lo intenta en 45 s. Mientras tanto hay menos chispas (`view.lean`).
- **Sin medir en el equipo del autor:** las cifras son de esta máquina, sin tarjeta gráfica.

**Decisiones del autor**
- **Disparos enemigos:** núcleo blanco, cuerpo rojo, anillo claro y una luz roja suave que se afina por detrás. **Nunca la estela amarilla deshilachada.** Los que esperan o frenan no dejan luz. `createPlasma` en `stamps.js`.
- **Slipstream:** nada que salga del terreno enseña su corte, y todo se posa encima. `rooted` (en `lane-map.js`) mide el borde inferior de cada pieza y la hunde lo justo; `seat` busca el sitio más llano para cañones y enemigos de suelo; `surface` es lo que se ve desde el hueco. Las rocas sueltas ya no flotan: descansan en el suelo.
- **Créditos:** los lingotes (icono 30 de la lámina), también al recogerlos. Las monedas no encajaban.
- **Arma propia:** el arma de salida de cada nave llega al nivel 20 (las demás, al 10; la mitad antes de la 0.45.0). Desde el 10 hace algo más, y a niveles altos es mucho más potente.

**Arma propia:** números y textos en `src/data/own.js`, reglas en `src/rules/own.js`.
- Es la de mayor nivel en `start` (o la que ya sale evolucionada, si está en `start`). El efecto depende del arma (8) y del color de la nave (6: frena, silencia, quema, golpea más a élites y jefes, aturde, envenena).
- De 6 a 10, +22 % de daño por nivel. El efecto crece un 60 % por nivel, con más proyectiles y menos espera (de 1,9 a 1,1 s).
- Por encima del 5 puede evolucionar igual, y evolucionada sigue subiendo con su evolución y conserva el efecto.
- El efecto no actúa en el Slipstream, como las evoluciones; el daño extra sí.
- Las naves que salen con el arma evolucionada tienen el efecto desde el principio.
- Se explica en el hangar, al desbloquear la nave y en la carta de mejora. Primeros números: el autor los afinará.

## El Cénit del autor (0.68.0)

Fase lateral nueva, la quince: *The Zenith* (*El Cénit*, `id: '13'`), con las doce láminas de `VeilFarers-Cenit`. Lo que pidió, entero: «algunos monorraíles da la impresión que te puedes chocar con ellos pese a ser del fondo (van volando sin raíles visibles); no me disgusta la idea, pero pasarán súper rápido y saldrá un aviso desde el lateral derecho de que viene un tren. Si te chocas se considera colisión. Algunos edificios son enormes: vamos a mantener el gráfico original pero mételos al 50 % del tamaño para dar a la nave maniobra».

- **Tamaño:** cada lámina de su visor ocupa la mitad del alto y del ancho de la pantalla (`CITY.k`): los edificios son los suyos, sin redibujar, y nunca más grandes que su archivo. El suelo de una lámina va abajo y lo que cuelga, arriba; entre medias quedan siempre 200 unidades libres o más (la nave mide unas 25).
- **El camino** (`src/rules/zenith.js`): tres horas del día, bahía, transbordo y centro, de unas nueve láminas cada una. En cada una salen primero sus cuatro láminas como las dejó el autor, en un orden que cambia con la partida, y luego mezclas: el suelo de una bajo el techo de otra, o a cielo abierto. Donde esperan los mid-bosses y ante el jefe solo hay suelos bajos. Lo que flota sube a media altura, con 92 unidades libres como poco por encima y por debajo. Entre una hora y otra, un hueco de ascensores de arriba abajo, solo de fondo.
- **Nada cuelga del cielo abierto** (`openAt`, en `lane-map.js`): lo que saldría del techo sale del suelo, también los dos cañones del jefe.
- **Los trenes** (`src/rules/lane-trains.js`; números en `TRAIN`, `src/data/zenith.js`): trece por fase. Cuando el borde derecho llega a su sitio, sale la señal a la altura de su línea durante 1,35 s, suena una campana de paso a nivel y luego el tren cruza la pantalla en menos de un segundo. Dos de cada tres vienen por la línea libre más cercana a la nave; el tercero, por la suya. Desde la mitad del camino a veces vienen dos, con hueco para pasar entre ellos. Chocar es como chocar con el terreno (`smash`): se va el escudo, o la nave si no hay. **Solo tocan a la nave, no a los enemigos.** Ninguno mientras hay un mid-boss ni ante el jefe, y su línea nunca cruza un edificio.
- **El aviso** es la única señal sobre el juego aparte del WARNING de los jefes, porque la pidió: placa roja de bandas negras en movimiento, flechas hacia dentro cada vez más deprisa, y una banda transparente por donde va a pasar.
- **Dibujo** (`src/draw/zenith-show.js`): como el visor del autor, sus tres fondos, las torres unidas por pasarelas, el raíl con sus trenes, el tráfico pequeño y la niebla entre lo lejano y lo cercano. **Al fondo ya no vuela ningún tren suelto:** o va por su raíl, lejos, o es de los que chocan. Delante de todo, el andén.
- **Prestado, porque el paquete no lo trae:** los cañones son los de *Drowned Docks* (`RIGS['13']`); los mid-bosses, *Castellan* y *Custodian K* (`LENT`, en `midbosses.js`); y el jefe, **provisional**, la flota de *Iron Goliath* (`blockade`, con su escotilla abierta como único punto débil y los ataques corrientes de los guardianes, sin nada que salga del suelo). No da nave: la da el Goliath de su región (`TWIN`). El jefe definitivo lo diseña el autor.
- **Dónde:** `python3 -I scripts/cenit.py <carpeta del paquete>` escribe `src/art/stages/13` y `src/data/zenith-map.js` (no tocar a mano). Pruebas en `tests/zenith.test.js`.

## Los cañones láser (0.68.0)

Dos peticiones del autor en la misma entrega: más pequeños en las fases laterales y, además, en las regiones de exploración.

- **Fases laterales, todas:** al 60 % de lo que medían (`AIMER.scale`, de 0,2 a 0,12). Con el cañón encogen lo que se puede golpear de él, el grosor del rayo (`beam`) y lo que hiere (`r`, de 7 a 5). La vida, los tiempos y el daño no cambian.
- **Regiones, desde la segunda de la partida:** algunas de las torretas del mapa son ahora uno de estos (`lancer`, números en `LANCER`): hasta 5 en la segunda región, uno más en cada siguiente y 8 como mucho. Ocupan el sitio de otras torretas, no se suman a ellas, y se eligen las que tienen más vista por delante, separadas al menos 300 unidades. No tiran dados: el resto del mapa queda igual. En la primera región no hay ninguno. En el modo historia valen igual, porque son torretas.
- **Cómo actúan:** la misma regla que en las laterales (`src/rules/cannon.js`, que comparten): giran hacia la nave, pintan su línea, dejan de girar 0,35 s antes y disparan. Solo apuntan si la ven y a menos de 390 unidades; el rayo se para en los muros. Descansan 0,8 s más que los otros y van al paso de la nave, como los obstáculos (`tempo.js`). Su golpe es el de los láseres de los jefes (22, y 4 más por paso), y el escudo lo para. Se rompen como cualquier torreta.
- **Dibujo:** los mismos cañones del autor, cada región con el de su lugar (`LANCER.look`), de unas 31 unidades de base, como las demás torretas. `python3 scripts/cannons.py` los reduce a una lámina (`src/art/giants/cannons.webp`); no pinta nada.
- **Sonidos propios** en la mesa de sonidos, para poder cambiarlos: `lancewarn` (te apunta) y `lance` (dispara); de momento, los del aviso y del rayo de siempre, más bajos.
- Pruebas en `tests/cannon.test.js`.

## La Garganta del autor (0.66.0 a 0.66.2)

«Aquí te paso el reemplazo de la fase de carne; recuerda que en realidad los ítems van al 50 % del tamaño (puedes variarlo si lo ves apropiado en alguna ocasión)» (`VeilFarers-Garganta-03`). Sustituye al panal teñido de carne de la 0.63.0 en *The Gullet* y en la fase secreta *The Under-Gullet*. **Ya solo quedan recoloreadas la 02 y la 04.**

- **Lo del autor, tal cual:** los diez tramos, primero en su orden y después mezclados (el techo de uno con el suelo de otro; nunca en espejo); sus tres panoramas; los órganos que se balancean con sus dos vaivenes; lo que late; los ojos que siguen a la nave y parpadean; la bifurcación con su isla en medio; los hilos y las gotas; y la sala del corazón con sus vasos.
- **Tamaño:** todo al 50 % de su visor. Lo que varía, y solo de vez en cuando: algunas piezas entre 1,3 y 1,66 veces más, la isla a 1,5, el terreno bajo las bocas de dientes a 1,6 (la encía), y **la sala del corazón al 100 %**, para que imponga. Ninguna pieza pasa de su tamaño real (`most`).
- **Lo que cuelga es sólido y se mueve.** Se choca con ello donde se ve, con su balanceo; si alcanza a la nave, la empuja y cuenta como un choque con la pared. Se cuenta con el balanceo al dejar sitio: siempre quedan al menos 160 unidades, y 80 por encima y por debajo de la isla.
- **Se quedan** las bocas de dientes, los tentáculos de carne, los cañones con ojo y los dos mid-bosses. Se van las ruedas y las sierras, que en carne no pegaban.
- **Systole es la jefa de *The Gullet*** (`ventricle`), como en la lámina del autor, colgada delante del corazón. Sigue su patrón: cabecea con el latido, se vuelve hacia la nave, y en cada mordisco lanza cinco gotas de sangre en abanico. **Solo le duele el cristal alargado de la frente;** el hueso para lo demás. Al morir cae a pedazos; **el corazón sigue vivo.**
- **El corazón, matar o perdonar (0.66.1, del autor):** muerta Systole se abren las salidas de siempre y, si no se toca el corazón, ya no pasa nada más. Irse por una es perdonar a la bestia. Si se dispara al corazón, se ilumina con cada golpe y late más deprisa cuanto menos le queda. Al morir tarda 4,6 s, con explosiones en crescendo, como los jefes: la luz se apaga, los ojos se cierran y nada se balancea. La última explosión se lo lleva, y **donde estaba se abre un portal más.** Ningún texto lo explica; la pista es que sigue latiendo, y se oye.
- **A dónde lleva ese portal (confirmado por el autor, 31-12: «Dejarlo en The Craw»):** a *The Craw*, más adentro. En una partida corriente es una fase extra, con su jefe y su premio, y no gasta paso de la ruta. En *Classic* adelanta *The Craw*, que iba la undécima: las catorce fases se pasan siempre una vez y las puntuaciones se siguen comparando; por eso el corazón no da puntos propios. El orden de cada partida va en `g.classic.order`.
- **Cada golpe (0.66.2, del autor):** tiembla toda la pantalla, también el fondo y el marcador (`HEART.shake`; más cuanta más vida quita), y caen del techo huesos y trozos de carne. Con cada golpe, varios pequeños; y uno grande, como mucho cada 0,34 s, que antes tiembla medio segundo soltando esquirlas y sale de detrás del techo. Al llegar al suelo se rompen. Perdonar a la bestia no tira nada.
- **Los escombros son recortes de las piezas del autor** (costillas, espolón, vértebras, riñón, intestino, músculo): `python3 -I scripts/scraps.py` escribe `src/art/stages/03/escombros.webp` y `src/data/scrap-frames.js`. Nada pintado: el hueso se recorta por su color; la carne, por una línea rasgada con el borde más oscuro. Reglas en `src/rules/lane-scraps.js` (`L.scraps`), números en `HEART.scraps`, dibujo en `gullet-show.js` (`scraps`). `hem` repite el borde del techo y del suelo mientras tiembla, para que no asome su corte.
- **Los escombros grandes hacen daño (confirmado por el autor, 31-12: «Que hagan daño»):** golpean como las rocas del Leviatán (quitan el escudo; en *Classic*, sin escudo, una nave). Los pequeños son decorado. Medido con doce partidas de cada: quieta delante del corazón, la nave recibe 1,8 golpes en una partida corriente, y en *Classic* pierde 2,4 naves; si mira arriba y se aparta, ninguno.
- **Decisión mía, por comentar:** la vida del corazón, el 15 % de la de Systole (`HEART.life`; con un arma a media subida, unos 14 s disparando).
- **Los portales de esa sala se abren a la izquierda del corazón,** que es sólido como el suelo. En la 0.66.0 uno quedaba dentro y no se podía entrar; en *Classic*, que solo abre uno, la partida no podía seguir. Esa versión no se llegó a entregar. Además, en todas las fases laterales el portal de arriba baja 30 unidades: su nombre quedaba tapado por el marcador a 1280 × 720.
- **Dónde (el corazón):** reglas en `src/rules/lane-heart.js`, números en `HEART` (`src/data/gullet.js`). `L.heart` es un enemigo más, para que todo lo que dispara la nave sepa encontrarlo; `engaged(L)` dice si queda algo a lo que disparar. El arsenal de fuera no vuelve hasta que el corazón muere o la nave se va. `heart.under` es el suelo que queda sin él.
- **La Systole de *The Star-Eater* no cambia.** Vencer a cualquiera de las dos da su nave (`TWIN`).
- **The Gorger no se pierde:** se queda en *The Under-Gullet* y tiene fase propia, ***The Craw*** (*El Buche*, `id: 'craw'`), con las mismas piezas en otro orden y otros fondos. Es la fase catorce: en *Classic* va la duodécima.
- **Dónde:** `python3 -I scripts/gullet.py <carpeta del paquete>` escribe `src/art/stages/03` y `src/data/gullet-map.js` (no tocar a mano). Números en `src/data/gullet.js` (`FLESH`, `KEEPER`), reglas en `src/rules/gullet.js` y `lane-systole.js`, dibujo en `src/draw/gullet-show.js`, pruebas en `tests/gullet.test.js`. En `THEMES`, `flesh` elige este terreno, `heart` pone la sala del corazón y `far` ordena los fondos.
- **Huecos en las piezas:** muchas dejan ver el fondo bajo su borde. `deep` y `thin` dicen dónde, para que ningún cañón, tentáculo o diente enseñe el corte de su base por un agujero.
- **Decisiones mías, por comentar:** la fase *The Craw* con su nombre y su texto; que el corazón, y con él los ataques de Systole, vaya un 25 % más deprisa en cada fase del combate; su vida (6400, `FOES.ventricle`); qué piezas crecen y cuándo (`large`); y el primer plano en rojo oscuro.

## Suelo y techo más pequeños (0.65.0)

«Para las fases 2D reduce el tamaño de los elementos (suelo y techo) un 40 %, ahora mismo ocupan mucho (te lo pasé a alta resolución por si queremos usar algo como primer plano).» Vale para las doce fases, la secreta (*The Under-Gullet*) y sus salas de jefe. El hueco libre pasa, en mediana, de 389 a 444 unidades de 544.

- **Qué encoge:** solo el terreno (`STRIP.wall: .6` en `src/data/strip.js`; `MODULE.step/cell/size` y `AVENUE.size` para *The Eclipse Way*). Caben más tramos en el mismo camino, así que el terreno cambia más a menudo. Mandan los mismos números para lo que se ve y para lo que choca.
- **Qué no encoge:** la nave, los enemigos, los jefes, los fondos y los mecanismos (garras, sierras, llamas, prensas, tentáculos, columnas). **A propósito:** si encogieran con el terreno, las fases perderían peligro, y el autor las quiere peligrosas.
- **Salientes grandes, cuatro o cinco por fase** (`STRIP.tight`, `neck`; fases 02, 04, 05 y 06): ahí el suelo y el techo crecen, sin pasar nunca del tamaño real del dibujo, para que un carámbano o una espina de lava pueda seguir cerrando el paso sin ampliarse.
- **Bocas de dientes:** el diente llega a su tamaño real (`TOOTH.k: .5`) y puede quedarse hasta 40 unidades corto (`spare`). Siguen siendo cuatro o cinco bocas, de seis u ocho dientes. De paso, corregido un fallo antiguo: junto a un montículo, algún diente (58 de 444 en la 0.64.0) y los colmillos del jefe enseñaban el corte de su base; ahora se hunden según el ancho real (`foot` en `lane-map.js`) y una prueba lo vigila.
- **Primer plano** (`FORE` en `src/draw/strip.js`): piezas del propio suelo de cada fase a su tamaño grande, en sombra, asomando por el borde de abajo y pasando 1,5 veces más deprisa. **Nunca tapan un peligro:** si detrás está la nave, un enemigo o una trampa, se desvanecen. Solo por abajo: por arriba se confundirían con colmillos o carámbanos. En la avenida son sus propios escombros, a tamaño completo.
- **La avenida** (`src/rules/avenue.js`): la calle encoge anclada al borde de abajo; la ciudad del fondo, el cielo y las puertas siguen grandes. Los siete barrios se repiten en otro orden hasta llegar a las puertas, nunca dos iguales seguidos. Los monumentos pasan de 170–235 a 120–165 unidades de ancho.
- **Neblina** (`src/draw/mist.js`): dos arreglos que el terreno bajo dejó a la vista. Donde era muy espesa se veía una mancha de borde duro (el sombreado la tomaba por pared), y bajo una roca inclinada se cortaba en vertical.
- **Decisiones mías, por comentar:** los mecanismos a su tamaño, los salientes, y qué piezas van en primer plano y cuántas (`every`).

## Los mid-bosses del autor (0.64.0)

«Te paso unos cuantos mid bosses para las fases laterales y normales» (`VeilFarers-Midboss.zip`): **24 naves y criaturas, dos por cada uno de los doce entornos**, con sus piezas, su coreografía y sus ataques. **Sus ataques y sus movimientos se han pasado tal cual:** comparados con sus propias funciones cada 0,0137 s, la diferencia es 0. No cambiar mecánicas ni tiempos sin que lo pida.

| Entorno | Fase lateral y región | Primero | Segundo |
|---|---|---|---|
| 01 | Drowned Docks / Threshold Station | Kestrel (*Cernícalo*) | Castellan (*Alcaide*) |
| 02 | The Undermine / Asteroid Belt | Sawset (*Triscador*) | Hawser (*Estacha*) |
| 03 | The Gullet / Star-Eater y The Maw | Marrowsplitter (*Partemédulas*) | Vesicle (*Vesícula*) |
| 04 | Sea of Glass, The Hollow Choir / Veil Storm | Silicate (*Silicato*) | Diapason (*Diapasón*) |
| 05 | Glacier Throat / Crystal Hollow | Moraine (*Morrena*) | Rime (*Cencellada*) |
| 06 | Solar Forge / Precursor Forge | Firebrand (*Tizón*) | Inductor (*Inductor*) |
| 07 | The Overgrowth / Orbital Garden | Bramblemaw (*Zarzafauce*) | Sepal (*Sépalos*) |
| 08 | The Eclipse Way / Eclipse Temple | Golden Ibis (*Ibis áureo*) | Antumbra (*Antumbra*) |
| 09 | Amber Combs / Amber Hive | Prefect (*Prefecta*) | Mellifera (*Melífera*) |
| 10 | Cold Storage / Data Vault | Custodian K (*Custodio K*) | Hexcode (*Hexacódigo*) |
| 11 | Hydros Prime y Abyssal Trench / Abyssal Reef | Undertow (*Resaca*) | Nacreon (*Nacarón*) |
| 12 | Red Wake / Ship Graveyard | Redoubt (*Reducto*) | Claimant (*Reclamante*) |

**Un turno dura 6 s de su reloj:** se coloca, avisa (líneas que parpadean o círculos), ataca y, solo después, **abre su punto débil**. El casco recibe la mitad del golpe y el punto débil 2,8 veces (5,6 veces más, como en su prueba). **Sin círculo dorado sobre el punto débil**, que su demo sí lleva: se ilumina al golpearlo, como pidió para los jefes.

- **Fases laterales:** dos en cada una, el primero a mitad de camino del que había y el segundo donde estaba el cañonero (`LANE.mid.from`). La corriente casi se para mientras están. Aguantan seis turnos (unos 45 s); si no caen, se van sin premio. Donde esperan, el suelo y el techo están bajos (`still` en `strip.js`) y no hay máquinas al empezar (`keep`).
- **Regiones normales:** entre los élites de su región, **sin quitar a ninguno de los que había**. Salen en las emboscadas, de guardia en las puertas y en las cacerías. Buscan sitio a la altura de la nave, por cualquiera de los dos lados, y despliegan ahí su escenario: ni ellos ni sus disparos entran en las paredes (`rooms` y `band`). Nunca llegan dos por sorpresa a la vez. Las salas secretas siguen como estaban.
- **Modo historia:** en sus regiones no salen por sorteo, porque sus encuentros están escritos.

**Dónde**
- `src/rules/mid-pose.js` (movimiento) y `src/rules/mid-acts.js` (ataques): los del autor. `src/rules/midboss.js`: los mete en el juego (sitio, paredes, daño, casco, región o lateral).
- `src/data/midbosses.js`: `MID` tiene todos los números que se pueden afinar (tamaño, ritmo, daño, turnos, distancia); `MIDS`, nombre, color, rayo y sonido de cada uno.
- `src/draw/mid-show.js`: piezas, rayos y luces. Al caer se despiezan y arden.
- Piezas: `python3 -I scripts/midboss.py <carpeta del paquete>` (unos 15 s) escribe `src/art/giants/mid-NN.webp`, `src/art/previews/midNN.webp` y `src/data/midboss-frames.js`.
- *Developer → Boss → Mid-bosses*: los 24, y *Where* elige la fase lateral o la región. Pruebas en `tests/midboss.test.js`.

**Decisiones mías, por confirmar**
- **El reloj va al 72 %** (`MID.pace`), y además sigue a la velocidad de la nave como el de los jefes: la nave de su prueba corre casi el triple que las del juego. Con las naves más lentas queda siempre sitio libre en todos los ataques (medido).
- Los nombres en inglés; los suyos, en español, están en la tabla.
- El *Iron Gunship* deja las fases laterales y pasa a ser élite de Threshold y del cementerio.
- En *The Gullet*, algunas bocas tienen 5 o 6 dientes en vez de 8 (`TOOTH.few`): con el terreno bajo de los dos combates no cabían las cinco. En *Solar Forge* hay una lengua de fuego menos de media.
- **Dos fallos viejos corregidos:** la avenida del eclipse barajaba su propia lista de barrios y el mismo número de partida daba mapas distintos; y dos cañones podían nacer casi encima uno de otro ante un monumento (`guests` en `seat`).
- **No confundir** `f.mid` de estos con el de los dientes y el Leviatán, que es otra cosa: se pregunta por `FOES[f.kind].mid` o `f.way === 'mid'`.

## Sin fases laterales viejas (0.63.0)

Solo *The Undermine* (02), *The Gullet* (03) y *The Hollow Choir* (04) seguían con los módulos de 400 × 420 y sus piezas achatadas. **Ya no queda ninguna.** Las tres llevan ahora los dibujos nuevos del autor con otros colores, sin nada dibujado por mí:

| Fase | Dibujo | Lo que hay en ella |
|---|---|---|
| The Undermine | *Solar Forge* (06), fría y en ocre de mina | Espinas de roca, ruedas, sierras, boquillas |
| The Gullet (hasta la 0.65.0) | *Amber Combs* (09), en carne | Las bocas y los tentáculos de carne de siempre, ruedas |
| The Hollow Choir | *Glacier Throat* (05), en cristal violeta | Carámbanos de cristal, serpientes, ruedas, sierras. **Hasta la 0.76.0:** desde entonces, el desierto de cristal |

- **Es una decisión mía, y tiene vuelta atrás:** el autor no había mandado dibujos propios para esas tres. Si los manda, sustituyen a estos: **ya ha pasado con *The Gullet* (0.66.0).** Los nombres, los jefes y quién vuela en cada una no cambian. El arte viejo está en git (`4f19491`).
- **De lo viejo queda lo que no desentona:** cañón, núcleo, compuerta y sierra de cada una, el ojo de los cañones de la 03, los dientes y los tentáculos de carne.
- **The Eclipse Way conserva su segunda mitad con techo** (módulos 08): es del paquete modular del templo, no de los viejos.
- **Dónde:** `python3 scripts/dress.py [02 04]` lee los de 06 y 05 y escribe `src/art/stages/02|04`, `icicle-crystal.webp` y `spine-rock.webp`. **No pasar `scripts/modules.py` para ellas:** volvería a escribir lo viejo. Sus máscaras y piezas se han quitado de `lane-masks.js` y `lane-solid.js`; quedan las de 01 (el hangar del Goliath) y 08.
- **Tentáculos:** uno de cada diez es enorme; la mayoría, pequeños (`sizes` y `turn` en `STALK`). Nunca se amplía el dibujo.
- **Corte del bosque:** la pieza `raices` acababa a pico y se veía la junta. Ese borde se funde (`JOINT` en `src/draw/strip.js`). Las demás encajan justas y no lo necesitan.

### Corrientes con huecos

Entre dos corrientes hay ahora un tramo en calma; unas se abren por el medio (`gap`) y otras van pegadas al suelo o al techo y dejan libre el otro lado (`side`). En el combate, cada cierto rato no hay ninguna (`lull`). Números en `CURRENT`, `src/data/leviathan.js`. Las puntas se deshacen poco a poco, y donde se ve muy tenue ya no empuja.

## Enemigos que vuelan y disparan de otra manera (0.63.0)

**La vida y el daño de cada enemigo no cambian.** Lo que cambia es cómo vuela y qué dispara.

**En la fase lateral** (`MIX` y `ALT` en `src/data/lane.js`; `src/rules/lane-ways.js`). Cada vez que el guion pide un enemigo sale, por turnos, el de siempre o una variante; cada fase empieza la lista en otro punto, así que no hay dos iguales y siempre salen igual.

| Vuelo | Qué hace |
|---|---|
| `snake` | Serpentea |
| `zag` | Zigzag, en picos |
| `fits` | A tirones: casi parado y de golpe adelante |
| `rush` | Pasa a toda velocidad, se queda detrás disparando y se va |
| `flutter` | Revolotea alrededor de la nave |
| `ram` | Apunta con una línea que parpadea y se lanza recto |
| `lay` | Cruza dejando minas |

**En las regiones normales** (`HABITS` en `src/rules/bestiary.js`): `mechabug` y `finned` serpentean, `wasp` va a tirones, `mosquito` revolotea disparando y `skimmer` te adelanta, dispara desde detrás y vuelve.

**Disparos** (`src/data/shots.js`, `src/rules/shots.js`), en los dos sitios:

- `seek`: persigue 3,8 s con giro limitado. **Se estrella contra paredes, techo, suelo y cualquier disparo tuyo.** Lleva un anillo que late. Siete a la vez como mucho.
- `zig`: avanza en zigzag. `wait`: se para en el aire y sale hacia donde estés. `split`: se abre en cinco. `triple` y `burst`: tres en abanico y ráfaga.
- **Minas:** parpadean al acercarse y revientan en siete. Rotas antes, no hacen nada. Nueve como mucho.
- En las regiones: `barrier` y `sentry` llevan `seek`; `stalker` y `fang`, `zig`; `beetle`, `wait`; `plasma`, `split`.
- **Decisiones mías, por confirmar:** quién lleva cada cosa, y los números.

## Fases vivas (0.63.0)

«Para la fase de hielo añade un reflejo brillante de vez en cuando en el hielo y pon una neblina por el suelo. La neblina se ha de mover cuando algo pasa por ella (…). Para la fase de piedra que la lava fluya, y haya un manto de polvo por el suelo. Para la del bosque mete pequeñas luces de 1 px que simulen luciérnagas, y de vez en cuando pájaros pequeñísimos en bandadas en el fondo. Para el de agua, bancos de peces pequeñísimos en el fondo.» Son efectos, no dibujos.

| Fase | Qué tiene |
|---|---|
| Glacier Throat | Neblina y reflejos en el hielo o el cristal |
| Solar Forge y The Undermine | Lava que baja por las vetas y manto de polvo; la nave lo levanta al pasar bajo |
| The Overgrowth | 72 luciérnagas de un píxel que se apartan de la nave; una bandada cada 13–26 s |
| Hydros Prime y Abyssal Trench | Bancos de peces que esquivan la nave y brillan al girar |

- **La neblina es un fluido de verdad** (`src/draw/mist.js`): una rejilla de 4 unidades por celda que empujan naves, disparos, enemigos y explosiones, y que se asienta en los huecos del suelo. Unos 1,8 ms por imagen. Colores y espesor en `LOOKS`; lo que tapa por delante de las naves, en `FRONT` (22 %).
- **Peces, pájaros y luciérnagas:** `src/draw/fauna.js`. **Lava y reflejos:** `src/draw/strip-light.js`.
- **Solo en las fases laterales.** Las regiones normales de hielo, piedra, bosque y agua siguen como estaban.

## Sonidos sueltos, fuera del repositorio (1-1-2027)

El repositorio es público y la licencia de Pixabay no deja repartir sus sonidos sueltos. El autor: «sí, sácalos».

- **Fuera:** los 18 de Pixabay y tres más sin licencia guardada (`boom`, `clank`, `over`). La lista, en `docs/licencias/sonidos-sueltos.txt`. Ya no están en `art/sonidos` ni en `biblioteca.js` de la mesa. **No volver a subirlos.**
- **El juego suena igual:** dentro de `game/art/sounds.js` siguen los que se usan, que es lo que la licencia permite. El archivo es idéntico al de antes.
- **De dónde salen al construir** (`scripts/shelf.mjs`): de `art/sonidos`, de `art/sonidos-privados` (git no la sube) y, si no está, del último juego construido. Así una copia recién bajada se construye sin ellos. Por eso **no borrar `game/art/sounds.js` a mano**; si falta, se recupera con git. `npm run dev` también los encuentra.
- **La mesa de sonidos funciona entera:** toma del juego los que no lleva. No ofrece cuatro que el juego no usa (`exp_nieve`, `exp_pixel`, `golpe_bala_metal`, `arma_disparo_scifi`); el autor los tiene y se pueden añadir con «Añadir los tuyos».
- **Sonidos nuevos:** los que vengan en un `config.js` van a `art/sonidos-privados`, y hay que apuntar su licencia en la lista. `tests/music.test.js` lo comprueba.
- **Tampoco están en el historial.** El autor lo pidió («borra del historial») y el 1-1-2027 se reescribió entero con `git filter-repo`: se quitaron los 21 de `art/sonidos`, de `src/sound/samples` y de todas las `biblioteca.js`. Autores, fechas y títulos no cambiaron; los identificadores sí, así que **una copia bajada antes de ese día no sirve: hay que bajarla de nuevo, y nunca subir desde ella.** Las versiones antiguas del código no se construyen sin esos sonidos, pero llevan su `game/` terminado.
- **Lo que no se puede borrar desde aquí:** GitHub sigue enseñando las versiones de antes a quien tenga su identificador exacto, hasta que limpie por su cuenta (no dice cuándo). Ya no salen en la lista de versiones ni al bajar el repositorio. Para que desaparezcan seguro habría que borrar el repositorio y crearlo de nuevo con este historial; eso solo lo puede hacer el autor.

## Concurso: Ultimate AI Game Hackathon (en estudio, 1-1-2027)

El autor: «creo que lo voy a presentar aquí». Bases leídas en https://starfieldlabs.ai/ai-hackathons/ultimate-ai-game-hackathon el 1-1-2027.

- **Cierra el 31-1-2027 a las 23:59 (CET).** Mayores de 18, de una a seis personas. El premio es para cada miembro del equipo ganador; hay otro para el mejor uso de ElevenLabs.
- **Se entrega:** enlace jugable gratis, vídeo de YouTube de hasta 5 minutos, PDF, portada, título (80 letras), resumen (280) y repositorio público con un README que diga cómo se juega y qué hizo cada IA.
- **Puntúan:** jugabilidad, uso de la IA, ejecución técnica, y arquitectura y código.
- **«The game must be new»:** hecho desde el 30-11-2026. El repositorio empieza el 23-12-2026. Lo anterior que se reutilice (el mundo de VeilFarers, retratos, portadas) hay que declararlo.
- **Propuesto al autor, sin confirmar:** presentar la versión HTML y dejar Godot para después. Faltaría el README en inglés, hacer legible el código (una de cada cinco líneas pasa de 200 caracteres), la versión para web y el PDF.
- **Diseño de sonido:** el autor quiere que alguien del equipo lo haga con ElevenLabs y la mesa de sonidos. Lo primero que conviene sustituir son los sonidos de la lista de arriba.

## Escudo y vidas (0.78.0)

El autor, el 1-1-2027, con una captura del marcador: «para los escudos es mejor tantas barras cortas como escudos tenga disponible la nave y se van rellenando, para las vidas es mejor un icono por cada vida que le queda a la nave».

- **Escudo:** una barra corta por cada escudo que tiene la nave, todas del mismo largo, así que se cuentan de un vistazo. Se llenan una detrás de otra, y cada una da un destello al llenarse. Con más de cuatro se acortan para caber. Una nave con escudo y medio (las hay de 0,7 a 3, y las mejoras suman decimales) tiene una barra entera y otra más corta.
- **En las fases laterales** la barra que se está llenando es más oscura: hasta que no está entera no para nada. En las regiones es clara, porque allí un trozo de escudo ya quita daño.
- **Vidas** (las naves que quedan por perder; la barra roja de vida del casco **no cambia**: «la vida está bien, me refería a las naves que te quedan por destruir»)**:** una nave pequeña por cada una, con el dibujo de la que se lleva (`small-*.webp`, el que ya había en el hangar). Delante del nombre de la fase; en *Classic*, en el sitio de la barra de casco, hasta nueve. La que se pierde parpadea y se encoge. En Hydros Prime siguen al lado las duchas que quedan.
- **Se han ido** «Aguanta 1 golpe · +1 en 0:33», los puntos del escudo en las regiones y «Quedan 3 naves». Los mismos datos siguen en el texto para lectores de pantalla (`aria-label`).
- **Dónde está:** `shields` y `ships` en `src/screens/hud.js`, las cuentas en `src/screens/bars.js`, los estilos en `src/styles/hud.css`. Pruebas: `tests/hud.test.js`.

**Comprobado en navegador:** de uno a seis escudos en fases laterales y en regiones, tres, dos y una nave, nueve en *Classic*, una nave que se pierde, la historia en Hydros Prime con su cuenta de duchas, y la ventana estrecha; el juego terminado abierto con doble clic. 76 archivos de pruebas, 560 pruebas. Sin comprobar: una partida a mano.

## Memoria y pantalla llena (0.77.0)

El autor, el 1-1-2027, en una partida muy avanzada y con los discos que rebotan: «ahora la grafica falla y el juego se para, creo que hay algo comiendo recursos. Es nivel avanzadisimo». Pidió una lista de cosas que dejar de dibujar y preguntó si era buena idea. Se le propusieron cambios y dijo **«Aplicar todo»**. Su lista:

> si hay mas de X elementos en pantalla, se van desactivando por este orden: los que han salido de pantalla, no se dibujan; los cristales de experiencia se agrupan en un cristal mas gordo; los disparos de enemigos; los disparos propios que tienen permanencia; los enemigos pequeños; el ratio visual de disparo baja, aunque emita un pixel para los disparos perdidos que golpean igual. Nunca: bosses, enemigos especiales, objetos especiales, objetos de mision, paneles, nave principal.

Y sobre los puntos: «nadie se va a dar cuenta que hay menos disparos por que la pantalla está ya muy llena» y «no se sobrecarga tanto la pantalla como para no ver lo que está pasando».

**Lo que se aplicó, con lo acordado**
- **Nada de esto cambia la dificultad.** Los disparos que son puntos hacen el mismo daño; un cristal gordo vale y cuenta como todos los que lleva.
- **Los disparos enemigos y los enemigos pequeños no se esconden nunca:** morir por algo que no se ve es injusto. Cuando el equipo va justo pierden la luz que echan alrededor, nada más.
- **Disparos propios (`src/draw/salvo.js`):** como mucho **40 enteros a la vez** en pantalla (`SALVO.whole`), de ellos 24 de los que se quedan (sierras que rebotan, misiles: `SALVO.lasting`), para que siempre se vean también las armas. Los demás son puntos de su color. Cada uno nace entero o punto y no cambia, así que nada parpadea. El tope es el mismo en todos los equipos. Siempre enteros: torpedos, granadas, los cargados, y los que un cristal del desierto ha devuelto, que dañan a la nave.
- **Lo que se queda en el campo** (minas, arpones clavados, charcos oscuros): 24 enteros de cada clase (`SALVO.left`). Los charcos que sobran se pintan como una sola sombra.
- **Cristales de experiencia (`shard` y `GEMS` en `src/rules/game.js`):** desde 120, uno nuevo se junta con el más cercano a menos de 90 unidades; desde 240, con el más cercano esté donde esté. Antes se juntaban desde 420 con uno al azar, que podía perderse. `n` es cuántos lleva y `dark` cuántos eran de los que abren oscuridad: lo que cura o carga por cada cristal recogido cuenta todos. Se dibujan en tres tamaños y se guardan en la historia.
- **Fuera de pantalla:** ya casi nada se dibujaba; faltaban los disparos propios.
- **Cuando el equipo no llega** (`view.lean`, `src/screens/speed.js`): tras un segundo por debajo de 40 imágenes se quitan luces y chispas de adorno, antes de bajar la calidad de la imagen, y vuelven tras seis segundos de ir bien.

**La memoria: lo que seguramente tiraba la tarjeta**
- Las imágenes de cada región, fase y jefe se quedaban guardadas al salir. Aquí, sin tarjeta gráfica: 318 MB al empezar y 758 tras doce regiones, sin bajar nunca; con seis fases laterales, 1.650 MB sumando las imágenes de archivo.
- **`src/draw/shelf.js`:** lo que solo se ve en algunos sitios se pide, se hace la primera vez y **se devuelve** cuando la nave ha cruzado un sitio entero sin verlo. `shelf` para lo que se pinta, `brought` para lo que viene de un archivo (`lent` en `pictures.js`), `rack` para los jefes (los últimos tres o cinco). Devolver es dejar la imagen en un punto: si algo la dibujase por error, no se ve nada y no se para nada. Las piezas de las que sale todo lo demás (`keep`) no se devuelven nunca.
- **Un módulo de `src/draw/` que pinte algo solo para un sitio tiene que usar `shelf`, `lent` o un `rest()`** que `view.js` llame al cambiar de sitio. Si lo guarda sin más, la memoria vuelve a crecer.
- En la tarjeta quedan como mucho tres fondos de sitios (`BEHIND` en `gl.js`).
- **Ahora:** las mismas doce regiones se mueven entre 318 y 539 MB y vuelven a bajar; las fases laterales, entre 278 y 432.

**Un fallo de dibujo:** la *Stasis Capsule* a nivel 10 pedía un círculo de radio negativo y paraba la imagen en cada golpe recibido. Corregido, y los círculos ya no pueden pararla.

**Medido, aquí, sin tarjeta gráfica y a 1600 × 900** (ms que añade a cada imagen, antes y ahora): 150 discos, de 17,9 a 2,5; 120 charcos oscuros, de 27 a 14; 59 arpones clavados, de 12 a 5; 49 minas, de 6,4 a 3,5; todo lleno a la vez, de 40 a 25. Solo sirve para comparar.

**Comprobado en navegador:** las 49 armas, sus evoluciones y las fusiones una a una, las 96 naves usando su poder, 67 combates (jefes y mid-bosses) y las 34 fases, sin un fallo de dibujo; por dentro de *The Trench* y del *Goliath*, dos veces y pasando por otros sitios en medio; 28 sitios y 36 jefes, con su muerte, sin que se dibuje nada ya devuelto. Pruebas: `tests/salvo.test.js`; 75 archivos y 556 pruebas, sin fallos. El juego terminado, abierto como con doble clic.

**Sin comprobar:** el fallo del autor no se ha podido repetir aquí, que no hay tarjeta gráfica. La memoria es la causa más probable, no segura. Si vuelve a pasar, hace falta saber qué pone **F3** y en qué sitio estaba.

## El desierto de cristal (0.76.0)

La última fase lateral que quedaba por rehacer, con el paquete *VeilFarers · Mar de Vidrio* del autor (1-1-2027). Lo que pidió, entero y con sus palabras, en `docs/propuestas/fase-desierto-de-cristal.md`.

**Dos fases con los mismos dibujos** (`src/data/lane.js`):
- ***Sea of Glass*** («Mar de Vidrio», `id: '04'`): del día a la noche, con el jefe nuevo, *The Reliquary*. Frase mía: «Se fue la marea y se quedó la luz».
- ***The Hollow Choir*** (`id: 'choir'`): el mismo desierto al revés, de la noche al día, y **conserva a su jefe**, *The Oracle*. Un jefe no sustituye a otro (regla del autor).
- El Classic tiene ya dieciséis.

**Los cristales reflejan todo lo que es energía,** lo dispare quien lo dispare (`src/rules/mirrors.js`, `echoes.js`; números en `MIRROR`, `src/data/glass.js`):
- El disparo sale con el ángulo con el que llegó, contra la cara que toca del dibujo del autor. Puede ir de cristal en cristal, hasta nueve veces.
- **Lo reflejado hiere a todos:** a quien disparó, a la nave, a los enemigos y a los jefes. También los rayos: el láser, el disparo cargado, los poderes de las naves, los cañones, los mid-bosses y el propio jefe.
- **Por qué, según el autor:** «los cristales hacen resonar la energía en todas las existencias, y cosas que hasta ahora estaban en phase y no eran alcanzables desde esta existencia, de repente podían ser golpeadas por ataques que llegaran desde otros puntos. Esto hace que los enemigos sean susceptibles de recibir sus propios disparos y tú también». **Está aquí y en su documento, no en los textos del juego:** no pidió que se dijera. Por eso lo reflejado no mira el punto débil de los enemigos blindados.
- **Los torpedos no rebotan,** «solo funciona con energía»: estallan contra el cristal, dos veces, «una normal y otra brillante como detalle». La segunda solo se ve.
- Decisiones mías: un disparo propio hace el doble tras rebotar; las zonas (explosiones, novas, relámpagos) no se reflejan; tocar un cristal es como tocar el terreno.

**El camino** (`src/rules/glass.js`, `src/data/glass-map.js`, que escribe `scripts/vidrio.py` con el paquete): los doce tramos del autor, barajados, uno sí y otro no en espejo para que la arena siga. Solo hay suelo; el cielo está abierto. Arena y cristales al 60 % del visor, como el suelo de las demás fases; los colosos del fondo, a su tamaño. Ningún cristal pasa de 300 unidades y siempre se puede pasar por encima. Sus tres naves (avispa, lanza y custodio) van con las oleadas de siempre. Dibujo en `src/draw/glass-show.js`, con el destello del cristal tocado.

**El Relicario** (reglas en `src/rules/lane-reliquary.js`, números en `RELIQUARY`), como lo describió:
1. Entra por la derecha. El rostro que mira a la nave ataca; solo le duele en los ojos, y eso no quita vida: lo que se gasta es el rostro (un 90 % de la vida del jefe, `face`).
2. **Luz:** rayos por los ojos cada 4,6 s; un haz desde el suelo que peina la fase en 4,6 s y, si tiene a la nave encima 0,26 s, se para y descarga; y bombas al azar por toda la pantalla, avisadas un segundo antes. **Oscuridad:** dos o tres rayos a la vez, un vacío que atrae y daña en el centro, y cuatro patrones de disparos por turno.
3. Vencido el rostro, el bloque gira, se abre por debajo 5,2 s y deja ver el cristal vivo. **Solo lo hiere lo que otro cristal manda hacia arriba:** el verde que hay debajo, el del visor del autor. Con arma enfocada o láser hay una franja de unas 40 unidades de altura desde la que entra; con la dispersa, varias.
4. Se cierra, gira y queda el otro rostro, entero. Al perder la mitad de la vida se cierra en el acto y pasa a la segunda fase, más rápida.
- **El dibujo va aparte** (`src/draw/reliquary-show.js`) porque el autor lo va a cambiar: «no me convence el hueco que se abre, y la rotación igual pienso en otro modo de hacerlo, como un anillo que rodea el cristal con los rostros a los lados y la abertura que se abre más orgánicamente, creo que es más viable que esta versión y visualmente distintivo». Las reglas no dependen de los dibujos, salvo el contorno (`outline`).
- No da nave: falta que el autor la dibuje. Nadie explica en los textos ni las estatuas ni cómo se vence.

**Comprobado:** en navegador, las dos fases en ocho sitios; cada arma y los misiles contra un cristal; el jefe en todos sus momentos. En `tests/glass.test.js`, el ángulo de salida, quién recibe qué, y el jefe de principio a fin. Batería entera: 74 archivos, 543 pruebas. El juego compilado abre desde el disco hasta la portada sin errores. **Sin comprobar:** su dificultad jugada de verdad y los sonidos de oído (`glint` y `dazzle`, de los que ya había).

## Lo que corrigió el autor al jugar la historia (0.75.0)

Sale de su mensaje del 1-1-2027, tras jugarla. Las frases entre comillas son suyas.

**La amenaza.** «Los enemigos suben demasiado rápido, habría que reducir la velocidad en la que suben un 25 %, porque algunas fases son especialmente imposibles del modo historia; entre el capítulo 2 y el 4 he tenido que farmear para el taller básico para tener una oportunidad».
- `RATE = .75` en `src/data/enemies.js` frena todo el reloj de los enemigos: el tiempo en la región, las regiones pasadas, el avance y la aceleración del minuto 15. **En todos los modos** (decisión mía: no dijo que fuera solo en la historia). Hard y Extreme siguen subiendo un 50 y un 100 % más que Normal.
- Queda, a los 5, 10, 12, 20, 30, 40 y 54 minutos: 4, 6, 7, 11, 18, 28 y 46 en la primera región; con ocho regiones pasadas, 12, 15, 16, 19, 27, 36 y 54.

**Misiones claras.** «Algunas misiones no son nada claras, y es difícil identificar dónde hay que ir. Llega a ser frustrante». «La misión de esperar a medianoche no tengo todavía ni idea de qué había que hacer».
- **Placa *Objective*,** arriba a la izquierda, solo en la historia: qué hacer, una brújula y los metros que faltan. Cuando se puede elegir, dice las dos salidas («dispara a la luz para apagarla, o aléjate y déjala encendida»). **No dice qué conviene ni qué trae cada una.**
- **La flecha** sale siempre, desde el principio, y sigue el camino por el que cabe la nave, no la línea recta (`route` en `src/rules/guide.js`, con el mapa de huecos guardado en `g.roads`). Con el sitio a la vista se cuelga encima de él; si hay dos sitios, hay dos flechas doradas. En los otros modos todo sigue como estaba: la del objetivo, a los 5 minutos.
- Cada paso de la historia lleva su `goal` (`src/rules/tale-*.js`). El que no lo lleva enseña el del siguiente, salvo que tenga `own` (para no adelantar una decisión). `tests/clear.test.js` juega la historia entera y falla si pasan dos segundos sin objetivo.

**El tiempo, a la vista.** «Si es una misión que necesita tiempo SIEMPRE mídelo por un contador de tiempo y muéstralo visiblemente».
- Contador grande bajo el marcador (`count(g, nombre, segundos, corre)` en `tale-way.js` → `g.count` → `#count`): despertar a los dormidos, seguir disparando a lo que se puede romper, entregar algo, la próxima llamada, cuánto queda para contestar, el repetidor, la lancha, la medianoche, el anochecer, lo que pasa de largo, la palanca… En los cinco últimos segundos se pone dorado.
- **El día del capítulo 4:** la placa dice «Libre hasta medianoche. Junto al *Prosperity* las horas pasan antes», con el tiempo que queda. Junto a él, las horas van cinco veces más deprisa durante todo el primer día, para no dar vueltas (decisión mía). El segundo día dice que es el mismo otra vez y cuánto falta para que anochezca y alguien pida algo.

**Conversaciones.** «Cuando empiece un diálogo, de cara al save si te matan, el diálogo dalo por finalizado, no hace falta volverlo a poner».
- `S.begun` apunta las escenas de esta vida, y lo contestado; al caer pasan a `S.over` (`fallBack`, `tale-save.js`). Al volver, `heardBefore` (`tale.js`) las da por dichas: lo que hacían se hace, lo contestado queda contestado, y **solo se vuelve a preguntar lo que quedó sin contestar**. Una escena se reconoce por su primera frase (`tag`).
- Las frases de volver a empezar sí se dicen siempre (`again`). Salir del juego a mitad de una conversación, sin morir, la empieza otra vez (a propósito: no se ha leído).
- **«Si se retoma el diálogo al cabo de un momento, el tiempo se activa, pero la nave ya no dispara, a veces se puede mover, otras no».** Eran dos fallos. Entre dos conversaciones la historia callaba las armas: ahora `g.sheathed` (armas guardadas: solo donde no hay a quién disparar y en la oscuridad de las 14:27) va aparte de `g.still` (no viene nadie más). Y el botón de pausa se quedaba con el teclado: ahora lo suelta.

**Tienda y música.** «Cuando selecciones un objeto de la tienda, quédate en ese objeto, no cambies el foco a otra cosa». «Al pulsar sobre una pista cambia el volumen pero no la reproduce. Lo principal es reproducirla; si se quiere cambiar el volumen, que se seleccione manualmente, no al revés».
- En los dos talleres, tras comprar (o intentarlo) la luz se queda en la ficha: A o Intro vuelve a comprar. Lo que dice Tikka después sigue solo, al ritmo de leerlo, mientras se está en las fichas.
- En *Music*, pulsar una pista descubierta la reproduce en el acto. Con el mando o el teclado, pulsar la que suena la para; con las flechas solo se mira. *Listen* va antes que el volumen. Si la música está apagada, lo dice.

**Los jefes entran por la derecha.** «Los bosses aparecen de repente y pueden estar donde está la nave; en lugar de spawnear directamente, que salgan del lateral derecho y vayan avanzando hasta su posición de entrada, entonces es cuando se activan».
- `src/rules/entrance.js`, con sus números en `ARRIVE` (`src/data/bosses.js`). En las regiones, los 20 y los de las salas secretas: empiezan fuera de la pantalla o detrás del último muro de la sala (se dibujan saliendo de detrás de él), avanzan unos 2,4 s y se paran unas 345 unidades por delante de la nave. Hasta entonces ni atacan ni se les hiere, ni hacen daño al tocar: **a quien esté en medio lo apartan** (`push`).
- Antes salían del lado hacia el que mirara la nave, a veces encima de ella. *Temporal Sentinel* y *Celestial Engine* estaban dormidos en medio de la sala y despertaban al acercarse: ahora **entran apagados, llegan al centro y se encienden allí**. Systole se para donde llegan sus cadenas.
- En las fases laterales ya venían por la derecha, los guardianes en un segundo: ahora tardan 2,4 s, y ninguno hiere ni es herido hasta que se para con la pantalla (`settling`, `f.here`). Systole en la Garganta sale como en el kit del autor. Sus mecánicas no cambian.

**El escudo rosa (*Veil Field*).** «Es terrible, no sirve para nada. Para mejorarlo, con cada nivel sube: el daño, el área (un 20 %) y la frecuencia del tick de daño, y la reducción de daño de PROYECTILES». Luego preguntó si era mejor reducir o negar, y quedó así: «que en la primera evolución reduzca el daño hasta un 70 %, pero al evolucionarlo es cuando metemos el porcentaje de negar el daño hasta el 99 %», «crea una evolución si es necesario, sería este escudo + armadura».
- **Veil Field,** por nivel (1 a 10): daño de 6 a 20,4; radio de 34 a 95 (un 20 % del primero cada nivel); un golpe cada 0,4 a 0,21 s; y **los disparos quitan un 7 % menos por nivel, hasta un 70 %** (`guard`). También en lo que atraviesa los escudos. Su evolución de siempre, *Veil Tempest*, sigue aparte y conserva el 70 %.
- **Evolución nueva, *Aegis of the Veil* («Égida del Velo», nombre mío):** Veil Field + Armour Plating. Cada disparo que llega al borde se juzga una vez y puede morir ahí: 40, 50, 60, 68, 76, 83, 89, 94, 97 y 99 % (`AEGIS` en `src/data/evolutions.js`, `veil` en `src/rules/shots.js`). Lo que pasa, todavía pierde el 70 %. Icono 73 del autor.
- Rayos, choques y explosiones no son disparos. En las fases laterales no actúa, como el resto del arsenal.

**Comprobado:** en navegador, en español, el objetivo, la flecha y el contador en seis momentos de la historia; pausar y seguir en mitad de las conversaciones largas de los capítulos 3 y 4, con ratón y con teclado; comprar en los dos talleres; la música; y cinco entradas de jefe. En pruebas, la entrada de todos los jefes con la nave en tres sitios. 531 pruebas en 73 archivos. **Sin comprobar:** el equilibrio de la curva nueva y del escudo en partidas largas, y el mando físico.

## Capítulos que se abren, historia de prueba y sección de música (0.74.0)

**Capítulos.** «No se permite ver episodios posteriores si no has completado los anteriores (con tu árbol de decisiones)».
- En *Story mode* solo salen los capítulos a los que se ha llegado. Cada uno empieza como se llegó a él: con quien lo jugó, su nombre, su nave, sus relaciones y **todo lo que decidió hasta entonces**. Se guardan al empezar cada capítulo en `vf-aprox-chapters` (`reach` en `src/screens/story.js`). Volver a pasar por uno lo sustituye por la partida más reciente.
- Empezar uno anterior hace que la partida en curso siga desde ahí, como siempre. Los capítulos ya guardados no se pierden.
- Quien viene de una versión anterior tiene al menos el capítulo en que se quedó. *Reset progress* los borra todos.
- Han desaparecido los botones por capítulo y camino, que eran para el autor. Lo que hacían está ahora en *Developer*.

**Probar la historia** (*Developer → Story* y *Decisions*). «En modo developer pon un modo para verificar el modo historia».
- *Story*: los ocho capítulos, Hydros Prime, las regiones intermedias del 6 y el 7 y **los tres finales**, cada uno por su camino. Mandos: a quién llevas, **amenaza** (del 25 al 150 %), cómo te llevas con el otro hermano y con los demás (*As it goes*, lo que trae la historia) y si la nave puede caer.
- *Decisions*: todas las decisiones anteriores a ese punto, con la cara de quien pregunta. Cada pulsación pasa a la siguiente rama; las cambiadas quedan encendidas. *Decisions as they were* las devuelve a su sitio. La elección de portal que lleva al propio punto de partida no sale: se elige con la región.
- Una prueba no escribe nada: ni partida, ni capítulos, ni núcleos, fichas, finales o temas (`log.apart`, `S.test`). En la pausa y en el final hay *Repeat test* y *Change test*.
- Reglas en `src/rules/tale-trial.js`; lo que hay decidido en cada punto, en `PARTS` y `follow` (`tale-book.js`) y `past` (`tale.js`); pantalla en `src/screens/developer-tale.js`; pruebas en `tests/tale-trial.test.js`.

**La amenaza.** «El episodio 8 con amenaza 136 es imposible, rebaja las amenazas a la mitad en todos los episodios para probar» y después «la amenaza es por probarlo, después en el juego que suba normalmente; si veo que está desfasada, la ajustaremos». Por eso **la mitad es solo el valor de partida de esa pantalla** (`TEST().threat`, `clock` en `game.js`); la historia de verdad sube entera. Medido al empezar cada capítulo en una prueba, entera: 6, 12, 18, 33, 44, 69 y 135 (del 2 al 8), y 157 en los finales. Falta que el autor diga cómo la quiere.
- **Fallo corregido:** quien volvía a una fase lateral de la historia (al caer, al retomarla o al saltar a ella) encontraba enemigos del primer minuto, porque ahí nadie volvía a contar la amenaza. Ahora la trae puesta (`unpack`).
- **Otro:** una llamada de Hask que se dejó sonar desaparecía del árbol de decisiones al devolvérsela en el capítulo 2.

**Las canciones.** «Para el principio vamos a poner la instrumental; para los créditos saldrá una canción si vas con el hermano (Louder Than the Dark) y The Harmony in Dissonance para ella».
- `MENU`, `CREDITS_KAI` y `CREDITS_JUNO` en `src/data/music.js`; las tres se cambian en la mesa de sonidos. Los créditos duran lo que cada una: 214 y 246 s (`AFTER_PACE.credits`).
- **La letra,** «en pequeño en la esquina inferior derecha»: `src/story/lyrics.js`, con el segundo en que empieza y acaba cada verso. Sigue a la grabación, no a un reloj. Venía dentro de los mp3, sin tiempos; los tiempos se sacaron aquí mismo, separando la voz y reconociendo las palabras, sin mandar las canciones a ningún sitio. No se traduce: es lo que se oye. **Comprobado el orden y que cuadra con lo reconocido; no escuchado.** Si algún verso va antes o después, se corrige su número.

**Sección de música.** «Pon una sección de música, donde se van desbloqueando los tracks descubiertos para poder escucharlos».
- Botón 06 de la portada. Los 24 temas; cada uno se abre al sonar 4 s en una partida (`HEARD` en `src/screens/songs.js`), también en la historia, y dice dónde se oyó por primera vez. Sin descubrir se ve a oscuras su región, o la silueta de su jefe. Mientras suena uno con letra, sale su letra.
- Quien ya había jugado tiene abiertos los de las regiones vencidas. Dónde suena cada tema, en `src/rules/songs.js`; pruebas en `tests/songs.test.js`.

**Siluetas.** «Para las evoluciones sin desbloquear y armas, haz lo mismo que para las naves: pon la silueta en lugar del ?». En *Upgrades*, también para módulos, amplificadores y taller. Ni el nombre ni lo que hace falta para conseguirla se dicen, como antes.

**Comprobado** en navegador, en inglés y en español: las tres pantallas nuevas, las siluetas, una prueba de cada hermano desde un final hasta los créditos con su canción y su verso, y un capítulo repetido desde *Story mode*. Las 20 entradas de la prueba arrancan; caer en una devuelve a la misma, y al salir todo vuelve a como estaba. Con el juego terminado, el arranque con la instrumental. 520 pruebas en 71 archivos. **Sin comprobar:** el sonido de oído, el equilibrio de cada capítulo jugado entero y el mando físico.

## El arranque y los créditos (0.73.0)

**El arranque** (`src/intro/`): negro, el logo del estudio con *Presenta*, el de VeilFarers con *The Approach* y, al irse, la portada. `opening.js` es el orden y los tiempos (`OPENING`), sin tocar la página; `index.js`, lo que se ve y se pulsa; `src/styles/intro.css`, el aspecto.
- **Tiempos:** 1,3 s de negro (0,8 hasta la 0.73.0); cada logo entra en 2 s y se va en 2 s (estudio, 5,2 s en total; VeilFarers, 6,2). Van con la canción: VeilFarers está entero cuando entra la batería de la instrumental (8,5 s) y la portada se abre al volver a crecer (13 s). Si se cambia la canción del menú, conviene volver a casarlos.
- **Empieza con la música, como pidió.** Los navegadores no dejan sonar nada hasta que se pulsa algo, así que ahí primero sale, sobre negro, *Press any button* (decisión mía). En el programa de Windows arranca solo. Con la música apagada salen los logos sin esperar.
- **Otra pulsación se lo salta** (tecla, clic, dedo o mando), y va a la portada en cuanto el juego está cargado. Lo que se pulsa durante el arranque no llega al juego.
- **El juego se carga por detrás.** `scripts/build.mjs` pone esa carpeta y lo que necesita (idiomas, datos y sonido) delante de los dibujos; los fundidos los lleva el navegador por su cuenta y no dan tirones mientras se carga. Si al acabar los logos falta algo, se queda en negro con *Loading…*.
- **El sonido lo crea el arranque** (`intro.audio`) y el juego lo hereda, así la canción no se corta.
- **No sale si la dirección lleva `#`** (`#ui`, `#art`, `#play`). Los programas que abren el juego para hacer capturas usan `#play`.
- **El logo:** `src/art/interface/altor.webp`, recortado del original del autor a su tamaño, centrado por las letras. Ocupa un tercio del alto, y el de VeilFarers algo menos del 40 % del ancho: «el logo hazlo más pequeño, no tiene que ser tan grande» (los dos, para que vayan a juego).

**Los créditos** (`src/story/credits.js`, `src/screens/after.js`): el autor firma como en los libros, *Pedro Almagro Torrecillas*. Pidió salir «como director creativo, director de diseño de jugabilidad, director de storytelling (ajusta los puestos a los estándar de la industria)»: *Creative Director*, *Game Design Director* y *Narrative Director*. Como antes dijo «mi nombre para todo», firma también *Art Director*, *Programming* y *Sound Design* (`ROLES`). En la música, cada tema del juego con su autor: las dos canciones y la instrumental, suyas; los otros 21, de Joel Steudler. Las grabaciones y tipografías ajenas quedan en una línea pequeña al final (`SOURCES`; decisión mía: se quita vaciándola). Duran lo que la canción. Un tema nuevo tiene que ponerse ahí: lo vigila `tests/opening.test.js`.

**Comprobado** con el juego terminado, abierto con doble clic: con el navegador pidiendo una pulsación y sin pedirla, el salto, los tiempos contra la canción, y los créditos enteros en español. **Sin comprobar:** de oído, en el programa de Windows y con un mando de verdad.

## El español de la historia, y la pantalla en blanco (0.72.0)

**La historia se lee en español dentro del juego**, con todo lo demás. Los detalles, en «Idiomas». Medido en el navegador con el visor de verdad, a 1280 × 720: caben los 4 428 textos; el único que roza el borde llega igual de lejos en inglés. Las comillas de la ficha de Kai y Juno siguen al idioma (« »).

**La pantalla en blanco (autor, 31-12):** «it starts with a white screen and I can't see anything», con el icono de lienzo roto de Chrome; «al resetear el navegador funciona bien». **No era la historia:** al navegador se le había caído el proceso que habla con la tarjeta gráfica, y con él se pierde *todo* lo pintado en un lienzo, no solo la luz: las naves, los muros y los iconos se recortan una vez, al arrancar. El juego seguía, sin imagen, hasta reiniciar.

- **`src/draw/stage.js`** envuelve la vista. Si la imagen se pierde, la partida se pone en pausa y sale un aviso; cuando el navegador devuelve la tarjeta, se vuelven a hacer los dibujos y la vista (mapa descubierto, cámara, nave y calidad se conservan) y se sigue donde estaba. Las pantallas no se enteran: el objeto `view` es el mismo. Por eso **un módulo de `src/draw` no debe guardar dibujos fuera de lo que crean `createArt` y `createView`**; si lo hace, tiene que poder olvidarlos, como `forget()` en `pictures.js`.
- Si en 20 s no vuelve, el aviso pide cerrar el navegador entero y abrirlo otra vez. No se recarga la página sola: una partida libre no se guarda.
- **Probado** matando de verdad el proceso gráfico del navegador en mitad del capítulo 3, en desarrollo y en el juego terminado abierto con doble clic: antes, los 1 405 lienzos grandes se quedaban vacíos; ahora vuelven todos y la partida continúa. **Sin probar** en una tarjeta real, ni por qué se le cayó al autor: medida la memoria, la historia gasta lo mismo que la partida libre. Si le vuelve a pasar, hay que mirar cuánto lleva jugando y qué más tiene abierto.

**Borrar el progreso borra también la historia** (`tales.wipe()` en `src/screens/story.js`; `tests/reset.test.js`). Antes se llevaba las fichas, el banco y los finales, pero la partida guardada se quedaba. Al hacerlo se vio que la pregunta en español enseñaba un hueco sin rellenar: un hueco dentro de otro no vale, y `tests/lang.test.js` ya lo vigila.

## El final de la historia: capítulo 8, los tres finales y las dos canciones (0.71.0)

Tercera y última entrega de «Vamos a acabar la historia y meterla en el juego». **La historia se puede jugar entera, del capítulo 1 a cualquiera de los tres finales.** Su español está dentro del juego desde la 0.72.0.

**Las canciones del autor (31-12):** «Louder than the dark (la que irá al inicio del juego) y The harmony in dissonance créditos finales». Puestas en `src/data/music.js` (cambiado en la 0.74.0: ver «Capítulos que se abren»), con el bucle en `src/data/loops.json`. El taller y las pantallas que salen a mitad de partida siguen con *Alien Abduction* (`INTERLUDE`), para que una letra cantada no compita con lo que se lee. Origen y licencia, en `docs/licencias/canciones.txt`.

- **Capítulo 8, *14:26*** (`tale-eight.js`), una región, *The Maw*: las voces de toda la red, **la llamada a Hask, que esta vez hace el jugador** (el visor enseña su nombre y espera la tecla), un rato más tranquilo, la lista de la tripulación, el último jefe, el corazón que se para en vez de estallar (`wreck.still`, `f.hushes`) y dos puertas sin cartel: una se oye y la otra calla.
- **La lista** (`tale-help.js`, `src/screens/roll.js`): una fila de caras que se encienden según contestan. No contesta quien se lleva fatal con el jugador (−3 o menos), ni uno de los que se pelearon si se tapó la verdad en el 6, ni uno de los que durmieron si se les ocultaron los años.
- **La última pelea:** cada uno de los que contestaron ayuda por turno, cada 5,2 s (`HELP`), y la cara se ilumina. Son 18 ayudas (`DOES`). Nadie habla durante la pelea y **la mecánica del jefe no se ha tocado**. Si se dijo la verdad en el 6, los dos que se pelearon salen juntos y su ayuda dura el doble.
- **Qué final sale** (`land()` en `tale.js`): con el otro hermano en cero o más, la puerta que se oye da *Home* y la que calla, *The Captain's Order*; en negativo, las dos dan *One Box*.
- **Los finales** (`tale-ends.js`) no tienen peligro (`peace: true` en `tale-way.js`: sin enemigos, trampas, cajas ni disparos, y el marcador se queda en la hora y el lugar). *Home:* el pasillo de luz y el muelle. *The Captain's Order:* la palanca, que pide quedarse al lado 5 s (`LEVER`). *One Box:* la habitación partida, el cuaderno del que se fue y un campo 103 años después.
- **Después de cualquiera** (`src/screens/after.js`): los años, una página por decisión; los corazones; los créditos con la canción (246 s; pulsar los acelera y Esc los salta); los dos viajeros; la nave del final (*Goshawk*, *Swift*, *Aeon*) y la última tarjeta.
- **La escena extra de *The Captain's Order*** sale si los diecinueve se han despertado, contando todas las partidas (`woke_*` en los totales, `WOKEN` en `hangar.js`). **Solo para eso se usa:** que quien ya despertó siga despierto al empezar otra vuelta está apuntado y sin hacer.
- **Dibujo** (`src/draw/tale-lasts.js`): naves y piezas que ya había; lo demás es luz.
- **Decisiones mías, por mirar:** qué hace cada uno y cada cuánto, quién no contesta, los 5 s de la palanca, la duración de los créditos y sus nombres. El nombre del autor en los créditos, desde la 0.73.0.
- **Pruebas:** `tests/story-8.test.js` (los tres finales, la lista, las ayudas, la calma, la palanca, las naves y las canciones). En el navegador, los sitios del 8 y de cada final, la llamada, la fila de caras, cinco ayudas y todo lo de después, también con un mando simulado en el juego terminado. **Sin probar:** una partida a mano, el ritmo y las canciones de oído dentro del juego.

## La historia, capítulos 5, 6 y 7 (0.70.0)

Segunda entrega de «Vamos a acabar la historia y meterla en el juego». **Hecho y recorrido:** 5, 6 y 7. El 8 y los finales, en la 0.71.0.

- **5, *The Signature*:** 5A, el archivo (`datavault`) o 5B, el jardín (`garden`). En los dos, **la deriva** (`DRIFT` en `tale-five.js`): se apagan los motores, la nave no se puede llevar (`g.adrift`), la sombra del Devorador pasa por debajo y silba la tetera. La música calla.
- **6, *A Favor*:** 6A, el templo: dan a elegir entre entregar la mejor mejora o quedársela (`give` en `tale-way.js`: quedarse al lado entrega, irse es quedársela); y el faro. 6B, el arrecife: seguir a quien lleva la luz, y **un botón verde que se mantiene pulsado** (tecla E, botón 3 del mando o el dedo; `#green` en `visor.js`, `HOLD` en `tale-six.js`) para abrir la cápsula, o entregar la mejora a la luz de la roca. Después, los dos por la Vía del Eclipse (`zone: 'C'`), con Celestia.
- **7, *Two Chairs*** (`tale-seven.js`), un solo camino en varias zonas:
  - **A, dentro del Star-Eater:** la sala de emergencias encajada en la carne, un sitio más tranquilo, la pelea de los hermanos en la arena, y Corvane. No hay jefe: la puerta está pasada la arena.
  - **L, *The Long Throat*:** la pared escondida de la garganta abre el pasillo de los dientes **como desvío, una vez**; al salir se vuelve al mismo paso de A con el Devorador 5 min más lejos (`AHEAD`, `S.detour`).
  - **B, *Red Wake*:** quién se sienta en la segunda silla cambia el tramo. Con Ivo, una luz falsa que apagar de memoria y un rato de calma (`S.truce`); con Varga, cae lo que se ponga detrás; sin nadie, una escena. Luego, el recibo del capítulo 4 si se tiene, y **se elige volando:** acercarse a las once cápsulas o seguir a la nave de Corvane por la derecha (`choose`; el avance espera con `L.pause`). Si en el 2 se rompió la luz, sus escuadrones van a la mitad (`L.thin`).
  - **R, su cementerio** (solo si se le persigue): empieza a la entrada de la arena, con *The Red Admiral*, el té y los otros treinta y dos.
  - **C, *The Gullet*:** los espinos (`THORNS`): se abren solos si se prometió en el 5B, dejan un hueco si se calló, y si no, hay que dispararles unos segundos con el avance parado. Después Systole y **el corazón: irse o pararlo** (`spare`). En la historia, matar el corazón no abre portal a *The Craw*. Si el faro del 6A sigue encendido, se oye al Devorador por las paredes.
  - **N, la noche:** cinco escenas en calma y la última puerta.
- **Zonas:** un capítulo puede tener varias regiones seguidas (`S.zone`; la puerta lleva `zone`). El taller y el cuaderno solo salen al abrir capítulo.
- **Ventaja sobre el Devorador:** `S.flags.lead` y `nearer(g, S, minutos)`.
- **Lo que se ve del 7** (`tale-places.js`) son piezas del autor: el edificio con cúpula de Threshold Station torcido (sala de emergencias), el casco del *Red Admiral* visto por detrás (nave de Corvane), las cápsulas de siempre y las raíces del bosque (espinos). Lo demás es luz.
- **Cursivas en los diálogos** (`src/screens/slant.js`): lo escrito `*entre asteriscos*` sale en cursiva en el visor, en el taller y en la pausa. Antes se veían los asteriscos. De paso, **el texto ya no se recoloca mientras se escribe**.
- **Arreglado:** en la historia, una sala secreta podía guardar un portal que sacaba de ella (se vio en el capítulo 4). Ahora guarda un premio.
- **Sonidos nuevos hechos por mí** con `scripts/voices.py` (tetera, tarareo, teléfono, multitud: `art/sonidos/hist_*.ogg`), sin problema de licencia; el autor puede cambiarlos.
- **Decisiones mías, por mirar:** cuánto se tarda en abrir los espinos, los 5 min del pasillo, dónde cae cada escena de *Red Wake* (`WAKE_`), y que los 32 dormidos solo se cuenten si se sube a su nave.
- **Pruebas:** `tests/story-5.test.js` (los tres capítulos por sus caminos, la deriva, el botón, el desvío, las salas secretas y los espinos). En el navegador, cada sitio del 7. **Sin probar:** una partida a mano, el ritmo, los sonidos de oído y el mando en las decisiones nuevas.

**El guion para llevar sin el final (31-12).** El autor pidió «el documento con todos los capítulos excepto el final». `docs/imprimir/pdf/Guion-capitulos-1-a-7.pdf` y `Guion-capitulos-1-a-8-sin-finales.pdf` (con el 8, sin los tres finales). Se rehacen con `node docs/imprimir/guion.mjs <pdf> 7` u `8`; sin número, sale entero. Las notas «Debajo» y alguna tabla nombran consecuencias de más adelante.

## La historia, del capítulo 3 a Hydros Prime (0.69.0)

Petición del autor (31-12): «Vamos a acabar la historia y meterla en el juego». **Entra en dos entregas:** esta, con los capítulos 3 (*A Name for It*), 4 (*Day One*) y Hydros Prime (*Fumes*, «4 y medio»); la siguiente, 5 a 8 y los tres finales. Los textos del juego están en inglés, hechos a partir de los guiones en español de `docs/propuestas/`; **el español de la historia, dentro del juego, está por hacer** (`src/lang/es.js`).

**Cómo se juega lo nuevo**
- **3A, Amber Hive** (con Hask) o **3B, Crystal Hollow** (con Ivo y Bram). Se despierta a alguien, se decide si se rompe o no el sistema que mantiene a los demás (a disparos, unos segundos) y se cena. La respuesta a *en qué año estamos* se dice o se tapa.
- **4, Veil Storm, dos veces.** Es el único sitio donde el reloj anda: un día de 06:00 a 00:00 y después el mismo día otra vez, con los mismos enemigos. El segundo se acuerda de lo que hiciste (dónde caíste, contra qué chocaste, qué abriste) y deja en el sitio los restos de tu nave. Se elige entre ir a la segunda flecha dorada (quien llama no puede esperar: el Devorador, 5 min más cerca) o seguir, y enchufar la caja de Lisa en el socket de la *Prosperity* o dejarla.
- **Hydros Prime.** La fase lateral de las corrientes, con el combustible contado en *duchas*: cada corriente quita una. Hay una baliza de socorro en el suelo del mar; cogerla cuesta duchas. A oscuras, el Leviatán.
- Los botones por capítulo y camino de *Story mode*, que eran para el autor, se quitaron en la 0.74.0: se prueba desde *Developer → Story*.

**Dónde está**
- `src/story/script.js`: **una forma corta de escribir escenas**, parecida a la del papel. `# id stop dim` abre una escena; `kai laughter: Texto.`, una línea; `(kai) mood: …`, solo si esa persona es el otro hermano; `* texto`, una acotación; `[cond] [else] [end]`; `= actos`; `{ >cond mood: Respuesta. | actos` … `}`, una pregunta. Condiciones: `play:kai`, `with:hask`, `A3`, `tie:hask>1`, `flag=valor`, `!x`. Actos: `flag=valor`, `hask+1`, `other-1`, `board:hask`, `leave:hask`.
- `src/story/chapter-three.js`, `chapter-four.js`, `chapter-hydros.js`: los textos. `pages.js`: el cuaderno. `paths.js`: el árbol de decisiones. `scripts.js`: qué texto va con cada capítulo.
- `src/rules/tale-way.js`: **el motor de pasos** de los capítulos del 3 en adelante. Cada paso es `{ id, at, tile, hour, wait, when, reach, goal, say, run, then, piece, look }`; `tale-three.js`, `tale-four.js` y `tale-hydros.js` son listas de pasos. `stand` pone una pieza grande del decorado de pie en suelo llano. Los capítulos 1 y 2 siguen como estaban.
- `src/draw/tale-places.js`: lo que se ve en cada sitio (`look`), con piezas del autor y luz; ningún dibujo nuevo.
- `src/rules/tale-book.js`: a qué región va cada capítulo y qué cuenta la pausa.
- `src/story/flight-crew.js` y `flight-places.js`: lo que dice en vuelo quien sube desde el 3, lo que se comenta de cada sitio (`SIGHTS` en `src/rules/chatter.js`) y las charlas entre ellos (una por zona, si van los dos a bordo). El primero **sale de `docs/propuestas/guion-en-vuelo.md`**: si el autor cambia el documento, se cambia ahí.
- `src/story/bench-chapters.js`: las charlas del taller de Tikka propias de cada capítulo (3 a 8), una vez cada una; entre medias salen las de siempre.
- 30 retratos más en `src/art/comms/` y un pitido de letra para cada persona (`letter:<quien>`).

**Decisiones mías, por mirar:** cuánto aguanta cada sistema antes de romperse, la duración del día (`DAY` en `tale-four.js`), las duchas (`FUEL` en `tale-hydros.js`) y qué piezas hacen de cada cosa. Lo demás sale de los guiones.

**Arreglado de paso:** al volver al principio de una zona, la hora del Devorador se contaba desde cero y no desde el tiempo ya jugado, y llegaba mucho antes de lo debido. Pasaba desde el capítulo 2.

**Probado:** `tests/story-3.test.js` recorre los tres capítulos con piloto automático por los dos caminos, con las dos personas, rompiendo y sin romper; textos, retratos, decisiones, charlas del taller y frases en vuelo. En el navegador: menú, cuaderno, pausa y cada sitio de los tres capítulos, el cambio de día y los restos. **Sin probar:** una partida a mano, el ritmo, los sonidos de oído y el mando dentro de las preguntas nuevas.

## Volver a la pantalla principal (0.62.0)

«Siempre, desde cualquier sitio, se tiene que poder volver a la pantalla principal.» Todas las pantallas llevan ahora un botón *Main screen* («Pantalla principal»).

- **Lo pone `src/screens/way-out.js` al enseñar cada pantalla,** si no lo trae ya: al lado de *Back*, en la barra del taller de Tikka, entre los botones de una tarjeta o, si no hay nada de eso (mejoras, diario), en la esquina de arriba a la izquierda. Una pantalla nueva lo tiene sin hacer nada; `tests/way-out.test.js` lo comprueba en todas.
- **No lo llevan** (`MOMENTS`): la portada, la partida en marcha (está la pausa), las animaciones de unos segundos que cualquier tecla salta, y las dos preguntas de confirmación, que tienen su propia salida.
- **Con una partida a medias pregunta antes** (*Abort mission?*). Fuera de ella sale directamente (`goHome` en `main.js`).
- **Nada se pierde:** una historia se guarda en el punto en el que está (`tales.arrived`), o rebobinada si la nave había caído (`tales.rewind`), y una puntuación del modo clásico sin firmar se firma con las letras que hubiera.
- En las mejoras, Escape y el botón B del mando también preguntan; si se dice que no, vuelven las mismas cartas.
- En la pausa, el botón se llama ahora *Main screen* en vez de *Abort mission* o *Leave*.

## El taller de Tikka (0.56.0)

Pedido por el autor el 30-12: que en el modo historia, **cada vez que te matan, haya una conversación en el taller con la kryllian**, que vende mejoras; y **monedas especiales** que se ganan con misiones y que sueltan los enemigos, para gastar **al morir o al pasar de fase** en armas avanzadas y en mejoras permanentes solo de la historia, **que se suman a las generales**.

**Cuándo abre.** Al caer: el reloj de las 14:27, el taller y la vuelta. Al pasar de región: al salir de la hora sin señal, antes del diario del capítulo 2, y al acabar el capítulo 2, antes de *To be continued*. Entre Threshold y la puerta no abre, porque cortaría la escena del apagón. No se llega desde el menú.

**Las fichas (*gate tokens*).** Se ganan en la historia además de los núcleos (hasta la 0.67.0, en su lugar).
- Élites 3, jefes 12, algunos campeones 1, uno de cada 80 enemigos 1, cada paso de lo que te piden 4, y 7 si se resuelve de una vez (`TOKENS` y `CORES`). Una región da entre 16 y 22 con el piloto, sin caer: dos o tres compras.
- Se guardan en el momento de cogerlas, así que **ni morir ni empezar otra historia las quita**. Solo las borra *Reset progress*.
- **Núcleos y fichas, juntos (0.67.0, del autor):** lo que deja núcleos en otro modo los deja también aquí, con las mismas fichas al lado; caen separados y cada uno se recoge por su cuenta (`drop`, `bank` y `mint` en `game.js`). Los pasos de la historia dan los núcleos de una misión normal. Los núcleos van al taller normal en el momento de cogerlos (`log.bank`), aunque de la historia no se apunte nada más: ni récords, ni naves, ni colección. **Lo comprado con fichas se queda en la historia**; hay una prueba que lo vigila. El marcador enseña los dos contadores.
- El dibujo es el icono 154 de la hoja del autor, que no se usaba; en vuelo es el mismo, reducido, como los créditos.

**Lo que se vende** (`src/data/bench.js`).
- **Doce mejoras:** casco, blindaje, escudo, reparación, daño, cadencia, crítico, área, velocidad, imán, experiencia y suerte. Son las del taller general con sus nombres e iconos, pero con sus propios niveles y precios. Cada nivel cuesta un 60 % más que el primero.
- **Las 41 armas avanzadas** (Mark II, 8 fichas; III, 12; IV, 18). Son las que en los otros modos se abren pasando regiones, y **las que ya se han abierto así también valen en la historia y no se venden**. La comprada sale en la siguiente subida de nivel, si queda hueco.

**Quién habla** (`src/story/bench.js`). Tikka no sube a bordo hasta el capítulo 2, y solo por el camino del cinturón. Hasta entonces el taller es **un sueño suyo**: está dormida en medio carguero, sueña que trabaja, y las naves que se pierden pasan por su banco entre unas 14:27 y las siguientes. Nadie lo recuerda después; solo queda el metal de portal, que es lo único que no se deshace cuando el reloj vuelve. Por eso al despertar pregunta «Who did this to you?» al motor: fue ella. Se la ve como holograma y el visor la llama *Unknown mechanic*. Cuando ya está a bordo se la ve en color, lo recuerda todo, y a veces se meten Hask o Fourteen. **Aprobado por el autor el 30-12 («Dejar el sueño»): no cambiarlo, y contarlo igual en los capítulos que vengan.** Por el camino B sigue soñando.
- **Tikka coquetea con las máquinas** (dicho por el autor el 30-12, 0.56.1): les habla con insinuaciones, les pregunta y se contesta sola, siempre haciendo trabajo de taller de verdad y sin nada más explícito que *sexy*; con las personas sigue hablando en milímetros. **Si la interrumpen, se hace la tonta y cambia de tema** (autor). Al poner un arma la nombra (`{W}`). El gesto `flirtation` es solo para ellas. Está en el taller y en vuelo (`flight.js`, casi siempre la segunda frase). En el capítulo 2, a petición del autor (0.56.2): al subir, al descubrir el año, con la caja, ante los portales y al volver el reloj. **Sin bromas en la luz, la mesa de Hask ni la otra mitad del carguero.** Reglas en su ficha (`guion-personajes.md`).
- Cinco charlas al caer en el sueño y siete a bordo, y dos al pasar en cada caso; la primera sale una vez y las demás se turnan. Tres frases por clase de compra y tres para cuando no llega.
- Las mejoras se pueden mirar y comprar mientras habla. Con mando o teclado, el primer foco está en la conversación.

**Dónde está.** Reglas en `src/rules/bench.js`; se guarda en `createLog` (`tokens`, `bench_*`, `arm_*`: 1 comprada, 2 ya ofrecida), que escribe aunque la historia no cuente para los récords. Pantalla en `src/screens/bench.js`. `S.visits` (en el relato) recuerda qué charlas han salido. Pruebas en `tests/bench.test.js`.

## Para imprimir (31-12)

Pedido por el autor para revisar en papel, de viaje: «quiero tener el borrador completo, y el árbol de decisiones en pdf para poder hacer anotaciones a mano» y «una hoja de contacto con cada jefe con la imagen del jefe, como se ve en la pantalla y un hueco grande donde escribir las mecánicas».

- **`docs/imprimir/pdf/Hojas-de-jefes.pdf`:** 49 páginas A4. Una hoja por cada uno de los 36 jefes (el Relicario, desde la 0.76.0): tres capturas de su combate, lo que hace hoy y trece líneas o más para escribir. Al final, los 24 mid-bosses, dos por hoja.
- **Solo dice lo que hay en el juego,** sin propuestas: los jefes los diseña él. Los textos están en `docs/imprimir/jefes.mjs`; si cambia una mecánica, se corrige ahí.
- **`docs/imprimir/pdf/Guion-completo.pdf`:** 159 páginas A4, con el margen de la derecha ancho y una página de notas al final de cada parte. Sale de los propios guiones de `docs/propuestas/` (`guion.mjs`), así que se rehace solo cuando cambian: `node docs/imprimir/guion.mjs docs/imprimir/pdf/Guion-completo.pdf`. No lleva las frases en vuelo (siguen solo en inglés), las fichas ni las listas de cambios; lo que hace falta para montarlo va en un anexo.
- **`docs/imprimir/pdf/Arbol-de-decisiones.pdf`:** 22 páginas apaisadas: el mapa de caminos, cada decisión con sus opciones, qué relación mueve y dónde vuelve, y ramas vacías para dibujar otras. Los datos están en `decisiones.mjs` y se escriben a mano: **si cambia una decisión en un guion, se cambia también ahí.** `node docs/imprimir/arbol.mjs docs/imprimir/pdf/Arbol-de-decisiones.pdf`.
- **Para rehacer las hojas de jefes:** `fotos.mjs` fotografía los combates con el servidor de desarrollo en marcha y `hojas.mjs` monta el PDF. Las fotos no se guardan en el repositorio.

## Umbra, tiers, escenas repetidas y pitidos (0.59.0)

Cuatro peticiones del autor del 30-12.

**La nave del Leviatán: *VF-76 Umbra*** (`VeilFarers-VF76-Umbra.zip`). Se gana al vencer al Leviatán de *Hydros Prime*; sustituye a «sin nave por ahora». Quien ya lo venció en la 0.55 o la 0.56 la tiene abierta.
- **Ventaja:** cada baja enciende una de sus nueve espinas, de la cola a la corona (una cada 0,34 s como mucho). Con las nueve suelta sola un aliento corto y vuelve a empezar.
- **Poder, *Nine Spines*:** la luz sube 1,1 s y luego sopla 2,4 s por la boca: atraviesa todo y borra las balas que pilla.
- **Disparo cargado, *Heir of the Deep*:** el mismo aliento, más estrecho. Cifras en `SPINES` (`src/data/flagships.js`) y `lane-shots.js`. Los nombres y las cifras son míos.
- Se dibuja con el aliento del Leviatán (`src/draw/breath.js`, que admite ahora un final, `far`, para no pasar de un muro) y con su lámina de luz (`umbra-glow.webp`) en nueve franjas: `src/draw/umbra-show.js`. `scripts/wings.py` hace esa lámina si el paquete trae `fx/espinas.png`.

**Las espinas del Leviatán** (`VeilFarers-Hydros-Espinas.zip`). Antes del aliento se encienden pieza a pieza de la cola a la corona, con los dibujos de luz del autor, y se apagan al terminar. Es la pista de que va a soplar. `scripts/leviathan.py` guarda en `spines` cuándo se enciende cada pieza; el dibujo, en `leviathan-show.js`.

**Tiers a la vista:** «la nave del Leviatán ha de ser un tier por encima de la media, colorea las mejoras y las naves por tier, con un borde elegante y discreto». Un filo de un píxel, que brilla en dos esquinas y se apaga entre ellas: azul I, morado II, dorado III y diamante IV, los colores de las calidades algo más apagados. Está en el hangar, la colección, los dos talleres, la pausa, los huecos del marcador y al conseguir una nave; la ficha lo dice además con palabras («Tier III»). **Las cartas de la ruleta no cambian:** su color sigue siendo la calidad.
- **Naves:** la suma de sus cuatro barras, y dos más si traen un arma evolucionada: hasta 12, I; 13 y 14, II; 15 a 17, III; 18 o más, IV (`SHIP_MARKS` en `src/data/ships.js`). Salen 21, 51, 21 y 3, con media II; **Umbra es III**. El IV es para *Red Admiral*, *Iron Goliath* y *Diamond*. Con `tier` en `src/data/traits.js` se pone a mano: así van *Kryx Devourer* (III), *Goshawk* (III, como las otras dos de los finales) y *Diamond* (IV).
- **Armas y módulos:** el tier con el que se abren. Un arma evolucionada, uno más; una evolución, uno más que la mejor de sus dos partes, con tope en IV. **Mejoras permanentes:** por lo que cuesta de media un nivel (`PERK_MARKS`). Todo en `src/data/tiers.js`; el aspecto, en `src/styles/tiers.css`.
- El criterio es mío: el autor pidió los colores y dónde queda Umbra. No cambia nada de lo que hacen las naves ni las piezas.

**Volver a ver escenas:** «permite reproducir escenas enteras con las imágenes». En *Conversations* hay un botón junto a cada conversación y otro junto a cada capítulo, que las pone todas seguidas. Se ven como en la partida: el visor con retratos, gestos y hologramas, las respuestas que dio el jugador, los silencios, los cortes y las llamadas perdidas, sobre la imagen del lugar. Avanza sola, como una película; *Auto: off* espera al botón, y pulsar la adelanta. Al salir se vuelve a la misma conversación de la lista.
- El registro guarda ahora también dónde fue (`p`), si estaba a oscuras (`d`) y los silencios (`['', 'gap' | 'cut' | 'thud', '']`). Una partida guardada antes de la 0.59.0 se repite igual, pero sin imagen de fondo ni pausas en lo que ya tenía escrito.
- No se puede decidir nada desde ahí. No sale la cara de la relación, porque no se sabe cuál era entonces.
- `src/screens/replay.js`; el visor de las pantallas está ahora en `src/screens/console.js`, que usa también el taller de Tikka. En la lista se va de conversación en conversación con arriba y abajo (`walk` en `recap.js`).

**Pitidos del texto:** «cuando pintes las letras, haz un sonido como en los RPG antiguos», «text-blip, indexed SFX/UI cues». Suena un pitido corto cada pocas letras (como mucho uno cada 55 ms), nunca en espacios ni puntos, y cada personaje tiene el suyo: onda y altura propias. Las balizas, la lámpara y las estaciones comparten uno de ruido. Suena en el visor, parado y en vuelo, en el taller de Tikka y en las escenas repetidas. Si se saltan las letras, no suena.
- `src/screens/letters.js`; las voces son los sucesos `letter:<quién>` de `src/data/sounds.json` y **se cambian en la mesa de sonidos** (grupo *Voces del texto*). Un personaje nuevo necesita la suya: lo comprueba `tests/blip.test.js`.
- Las cinco ondas (`letra_*.ogg`) no son grabaciones: las hace `scripts/blips.py`, sin licencia de nadie.

Pruebas en `tests/umbra.test.js` y `tests/blip.test.js`.

## La historia, en la pausa (0.58.0)

Pedido por el autor el 30-12: en el menú de pausa se pueden seguir las conversaciones y el árbol de decisiones. En la pausa del modo historia hay dos botones, *Conversations* y *Decisions*, que abren la misma pantalla (*Story so far*) por una pestaña o por la otra. El árbol se abre también desde *To be continued*.

- **Conversaciones:** todo lo que se ha dicho en la partida, por capítulo y hora, con el retrato y el gesto de cada frase, en color o en holograma como se oyó. Las respuestas del jugador llevan una marca dorada; callarse sale como «…» y una llamada sin coger, como *Missed call*. Se abre por lo último. **No están** los comentarios de vuelo (se repiten) ni las charlas del taller de Tikka.
- **Decisiones:** de izquierda a derecha, solo las ya tomadas. Lo elegido, encendido; lo demás, apagado. **No dice qué trajo cada cosa, si estuvo bien ni qué falta por decidir**, por la regla de no avisar de que algo se recordará. Lo que el jugador no ha podido oír sale como «?» hasta que lo hace: hoy, solo la tercera salida del muelle.
- Al volver a un punto de control, el registro y el árbol vuelven con él. Un guardado anterior a la 0.58.0 sirve: el árbol sale entero y las conversaciones, desde ese momento.
- **Al escribir un capítulo nuevo:** sus frases entran solas; cada decisión hay que añadirla en `STEPS` y el título en `CHAPTERS`, en `src/story/paths.js`.
- **La pausa ya cabe siempre** (los dos modos): si se llevan muchas piezas, se desplaza solo su lista. En la historia, el mapa va a la izquierda y la tripulación a la derecha.
- Con mando o teclado, lo que no cabe se mueve con las direcciones cuando está elegido (`data-roll` en el elemento y `roll` en `controls/pad.js`); al llegar al borde, arriba y abajo pasan al siguiente botón.

**Dónde está.** `S.log` en `src/rules/tale.js` (aparte de `S.heard`, que es del Devorador y solo guarda 60 frases), `src/story/paths.js`, `src/screens/recap.js`, final de `src/styles/story.css`. Pruebas en `tests/recap.test.js`.

## El Leviatán y The Lurker son dos jefes (0.57.0)

El autor: «no metiste leviatán como boss en dev mode» y «no sustituye al pez abisal, es un boss distinto». **No volver a quitar un jefe para poner otro.**

- **Abyssal Trench vuelve como fase propia, la trece,** con *The Lurker*: el arrecife del autor (0.54.0), sin corrientes. *Hydros Prime* se queda con las corrientes y el Leviatán. Comparten piezas (`art: '11'`), así que cada fase tiene ahora un `id` (`'11'` y `'trench'` en `THEMES`); se busca por `id`, no por `art`.
- **La nave *Abyss* se gana otra vez con The Lurker.** Quien la ganó con el Leviatán (0.55 y 0.56) la conserva (`HEIRS`). El Leviatán da la suya, *Umbra*, desde la 0.59.0.
- **Modo Classic:** trece fases (dieciséis desde la 0.76.0, con *Sea of Glass* la novena; quince desde la 0.68.0, con *The Zenith* la cuarta; catorce desde la 0.66.0, con *The Craw* la duodécima, o la siguiente a *The Gullet* si se mata el corazón). *Abyssal Trench* va la sexta, donde estaba hasta la 0.54, y *Hydros Prime* cierra el recorrido: ninguna otra cambia de número ni de dureza. El último escalón de `tough` y `hard` sigue la misma progresión. En la clasificación, `all` dice si se llegó al final; las partidas de cuando eran doce se siguen leyendo bien.
- **Pantalla *Developer*:** el Leviatán ya estaba en la lista, pero con la cara del pez abisal y debajo solo «Slipstream». Ahora los jefes van en tres grupos (regiones, laterales, otros), cada lateral dice su fase y el Leviatán tiene su retrato (`boss-hydros.webp`, sus propias piezas montadas por `leviathan-show.js` y reducidas).
- El texto de llegada de *Abyssal Trench* es nuevo («There is one light down here, and it is moving.»), porque el suyo lo usa Hydros Prime.

## Hydros Prime y el Leviatán (0.55.0)

«Te paso algo más para las fases de agua y el Leviatán como Boss, en lugar del rayo de la muestra haz algo mejor que salga de su boca abierta, las líneas de fondo de corrientes marinas cambian aleatoriamente la velocidad de la nave enormemente si las cruzas. (Este escenario es Hydros Prime).» La fase 11 (antes *Abyssal Trench*) es ahora **Slipstream: Hydros Prime**, con el arrecife de la 0.54.0, y **el Leviatán** ocupa el sitio de *The Lurker*.

**Lo que ha dicho el autor, y así está**
- **Corrientes:** nueve por el camino, detrás del terreno, con tramos en calma y huecos desde la 0.63.0 («Corrientes con huecos»). Al cruzar una, la velocidad pasa de golpe a otra al azar: ×0,16, ×0,28, ×2,3 o ×3, nunca la misma dos veces seguidas. Dentro cambia cada 1,3 s.
- **Fase 1:** «intenta morderte, si lo consigue después estás ralentizado por 2 segundos» (al 35 %). «De vez en cuando lanza una burbuja de tiempo que te persigue muy lentamente, (…) se puede romper con varios impactos» (diez; la carga cuenta por cuatro). «Si te atrapa te deja parado en el tiempo durante 4 s»: mueves y disparas al 1 %.
- **Fase 2:** «cruzará la pantalla hacia la izquierda y verás la sombra como recorre la pantalla a la derecha muy a lo lejos en el fondo», con temblor, corrientes iridiscentes que cruzan y escombros. **Al huir, al cruzar y en el fondo va estirado, «alargada como una serpiente»;** «los brazos pegados al cuerpo cuando avance» (también al lanzarse a morder); «deja hueco para que la nave lo esquive por arriba o por abajo»: pasa pegado al suelo o al techo, por el lado de la nave, y quedan unas 210 unidades libres por el otro.
- **Fase 3:** escombros, corrientes y un «aliento de energía enorme, solo puedes protegerte si te metes en una burbuja». **El escudo no lo para.** «Debe salir de su boca abierta e ir alineado con el ángulo de esta»: alza la cabeza, abre del todo y el chorro sigue el eje de la boca en cada momento.

**Decisiones mías, por si las quiere cambiar**
- La burbuja que protege es la misma burbuja de tiempo. Antes de cada aliento suelta una; quien se mete cuando se le empieza a encender la garganta sigue dentro al terminar. Esto va en segundos reales, sea cual sea la velocidad de la nave.
- Se le hiere en el ojo; en la garganta, con la boca abierta, cuenta doble. En la fase 2 solo mientras cruza, y entonces vale todo el cuerpo.
- La fila por la que va a cruzar se anuncia con agua que hierve en el borde derecho.
- Reparto de la vida: 42 %, 22 % y 36 %. Ningún golpe se salta una fase.
- **The Lurker se quedó sin fase aquí, y era un error.** Corregido en la 0.57.0 (sección siguiente).

**Dónde está**

| Qué | Archivo |
|---|---|
| Todos los números | `src/data/leviathan.js` |
| Corrientes, burbuja y escombros: reglas · dibujo | `src/rules/lane-sea.js` · `src/draw/sea-show.js` |
| El Leviatán: reglas · postura · dibujo | `src/rules/lane-leviathan.js` · `leviathan-pose.js` · `src/draw/leviathan-show.js` |
| El aliento (un programa de la tarjeta gráfica, como el ácido) | `src/draw/breath.js` |
| Importar sus piezas | `python3 -I scripts/leviathan.py <carpeta del paquete>` → `giants/leviathan.webp`, `pieces.json` y `src/data/leviathan-rig.js` |

- **El cuerpo es la cadena de diez piezas del autor** (`articulacion.js`), con la cabeza y la mandíbula en la misma bisagra. Las reglas y el dibujo usan la misma postura: donde se ve, golpea.
- **Estirado, las piezas no llegaban unas a otras.** Debajo van copias de las mismas (`LINKS`), y los extremos cortados se funden (`MELT`). Las dos que enroscan la cola dejan su sitio a esas copias.
- **Los escombros** son puntas rotas del propio arrecife, recortadas por el importador. Nada está dibujado por mí salvo luces, partículas y el aliento.
- **En `FOES` el jefe se llama `hydros`:** `umbra` y `leviathan` ya eran enemigos normales.
- **Sonidos nuevos:** doce, hechos con grabaciones que ya había, en el grupo «Hydros Prime y el Leviatán» de la mesa de sonidos.

## Las otras cuatro fases del autor (0.54.0)

«Te paso el resto de las fases» y «usa lo que veas que tiene mejor calidad». Cuatro paquetes: *Jardín orbital*, *Archivo criogénico* (con tanques), *Arrecife abisal* y *Pecio partido*.

| Fase | Ahora es | Antes |
|---|---|---|
| Drowned Docks (01) | El **desguace orbital** entero (ganchos, imanes, balas) | El astillero de módulos |
| The Overgrowth (07) | **Jardín orbital** | Módulos y raíces |
| Cold Storage (10) | **Archivo criogénico** | Módulos |
| Abyssal Trench e Hydros Prime (11) | **Arrecife abisal** | Módulos |
| Red Wake (12) | **Pecio partido** | El desguace, que pasa a la 01 |

*The Undermine*, *The Gullet* y *The Hollow Choir* siguieron con los módulos de antes hasta la 0.63.0.

- **Los mecanismos son los de sus visores,** con sus ciclos y medidas (`src/data/mounts.js`). Todos avisan con luz antes de actuar y dejan paso por el otro lado. **Solo se rompe la cabeza;** el tallo para los disparos, y al caer queda el pie.
  - *Jardín:* bocas que saltan y muerden, ruedas de espinas y **zarzas** que crecen del suelo al techo al verlas. Cada tramo cae a tiros con sus ramas; las ramas hieren.
  - *Archivo:* sierras, pistones y pinzas en vástago, placas que aprietan desde las dos paredes y rayos magenta. Detrás, los tanques.
  - *Arrecife:* morenas, estrellas, púas de tres en tres y muros de coral.
  - *Pecio:* brazos, sierras que orbitan, arietes, sierras dobles, cuchillas, rayos, muros de casco y restos que flotan.
- **Apoyos:** cada pie busca el sitio más llano y se inclina con él; los carámbanos y pinchos finos no cuentan como apoyo.
- **Muros:** bloques de 3 × 3 casillas que caen enteros (`w.blocks`, `w.tileOf`; `chip` en `lane.js`).
- **Los jefes no cambian.** Lo que hacen salir usa piezas nuevas (`colmillo-jefe`, `espina`, `mandibula`); el del jardín sigue con las raíces.
- **Dificultad, con el piloto en ocho partidas (golpes / naves perdidas):** jardín 49/17 (antes 58/24), archivo 64/14 (59/10), arrecife 62/19 (77/15), pecio 61/13. Con las cantidades de los visores quedaban más fáciles, así que llevan más. El piloto sabe esquivarlos con antelación: a una persona le costarán más.

**Dónde está**

- `scripts/yards.py`: `python3 -I scripts/yards.py 07=<jardin> 10=<archivo> 11=<arrecife> 12=<pecio>` (22 s). Admite también `01` (desguace), `05`, `06` y `09`; solo reescribe las que se le dan.
- `src/rules/mounting.js` (dónde va cada cosa), `src/rules/lane-mounts.js` (cómo está en cada momento y qué toca), `src/data/brambles.js` (las ramas de las zarzas del autor), `src/draw/strip-rigs.js` (el dibujo) y `src/draw/strip-air.js` (fondo, luces, vapor y burbujas).
- Borrados los módulos y piezas de 01, 07, 10, 11 y 12, `root-pairs.js` y `scripts/roots.mjs`. Las máscaras de la 01 se quedan: las usa el hangar del Goliath. **`scripts/hangar.py` lee dibujos que ya no están;** para repetirlo, sacarlos de git (`d2b7721`).
- Sonidos nuevos: `rigwarn`, `clamp`, `blockfall` y `sprout`, con grabaciones que ya estaban.
- Pruebas: `tests/mounts.test.js`.

## Cinco fases laterales, segunda versión (0.53.0)

**El desguace está desde la 0.54.0 en Drowned Docks (01).** Aquí se le llama 12.

El autor rehízo cinco fases laterales: «he mejorado algo más las fases. No me gustaba el arte, era muy sucio y caótico». Paquetes: *Colmena-V2* (09), *Falla-Glacial-V2* (05), *Forja-Solar-V2* (06), *Avenida* en su segunda versión (08) y *Scrap-V6* (12). **Sustituyen al arte que había; no se mezclan con piezas antiguas ni se llenan de adornos.**

- **Glacier Throat, Solar Forge, Amber Combs y Red Wake son un solo dibujo seguido** de suelo y otro de techo, montados como en los visores del autor: sus doce tramos, sus tamaños, sus uniones (ventisqueros en el hielo, postes y borde de muelle en el desguace) y su cielo. Lo sólido es su perfil. Siempre quedan al menos 170 unidades de paso.
- **Hielo:** carámbanos limpios (*aguja*, *bloque* y *punta doble*), sin láminas de grietas: al romperse, unas líneas de luz marcan por dónde se parten. Doce sierras en su soporte, medio metidas en el suelo; no se destruyen y siempre dejan sitio por encima.
- **Forja:** catorce **boquillas** en el suelo y el techo. Avisan un segundo con una llama pequeña que crece y luego echan una llamarada de segundo y medio. La punta siempre deja paso. Al fondo, refinerías con ruedas que giran.
- **Desguace y colmena:** mismas mecánicas de la 0.51.0 (gancho, imanes, balas, tentáculos, panal, abejas), con el arte nuevo.
- **The Eclipse Way:** cielo y fachadas nuevos, vanos más anchos (150 píxeles), escalera larga en las plazas altas, y los edificios y ruinas donde los pone ahora el autor. Las piezas del templo siguen como monumentos. Son siete distritos: los seis del autor y uno añadido (antes dos; con los vanos anchos no cabía el otro).
- **Nada cuelga de lo hueco** ni se posa en ello (puentes, vigas caladas): `thin` dice dónde no hay nada detrás del borde.
- **La dificultad es la de antes:** cambia el decorado, no la dureza. Con el piloto, en ocho partidas por fase: hielo 47 golpes (antes 54), forja 70 (70), desguace 34 (38). El hielo quedaba más fácil y por eso lleva 18 carámbanos sueltos (más los que cierran el paso), doce sierras en el suelo y cuatro flotando.
- **Los jefes no cambian;** solo sus salas, y los colmillos que salen en las del hielo y la forja (`colmillo-jefe`), hechos con piezas del paquete.

**Dónde está**

- `scripts/yards.py`: `python3 -I scripts/yards.py <falla> <forja> <colmena> <desguace>` (16 s) → `src/art/stages/05`, `06`, `09` y `12`, `src/data/strip-map.js` y los colmillos en `lane-solid.js`. Aplica los recortes y fundidos del autor; solo el cielo lleva un ajuste de color (`SKY`).
- `scripts/icicle.py <falla>` → `icicle.webp` e `icicle-frames.js`. Las láminas de `art/carambano/` ya no se usan. `scripts/avenue.py <avenida> <templo>` → la 08.
- `src/data/strip.js` (medidas, `JET`, `SAW`), `src/rules/strip.js` (el terreno y dónde va cada cosa), `src/rules/lane-jets.js` (boquillas y sierras), `src/draw/strip.js` (el dibujo; `LOOKS`, la luz de cada fase, igualada con la de los visores).
- Borrados 91 dibujos antiguos (módulos y piezas sueltas de 05, 06, 09 y 12) y sus máscaras. **No pasar `scripts/modules.py` para esas cuatro:** los volvería a escribir. Ahí no valen `presses`, `isles` ni `heat`, que se dibujan con los módulos.
- Sonidos nuevos: `jetwarn` y `jet`, con grabaciones que ya estaban; se cambian en la mesa.
- Pruebas: `tests/strip.test.js` y `tests/jets.test.js`. El piloto aprendió a esquivar llamas y sierras.

## Amber Combs y Red Wake: colmena, desguace y gancho (0.51.0)

**El arte y el terreno son ahora los de la 0.53.0** (sección anterior); de aquí siguen valiendo el gancho, los imanes, los muros y los enemigos.

El autor mandó cuatro archivos sin texto: *VeilFarers-Colmena* («Colmena de ámbar»), *VeilFarers-Scrap-V5* («Desguace orbital») y *VeilFarers-Gancho* («Gancho articulado»). Rehacen las fases laterales 09 y 12, como la avenida rehízo la 08. El desguace va en la 12 (Red Wake): lo propuse yo y **el autor lo confirmó** («Dejarlo en Red Wake»). El nombre no cambia; su frase de entrada, sí («Everything that comes in is taken apart. You came in.»).

**Lo que dijo el autor**

- «Las gotas de miel, no hagas mucho caso»: no hay goteo de miel en el decorado.
- «El gancho lo vamos a usar para mecánicas»: «sale disparado y si te agarra intentará llevarte al suelo o techo (depende de dónde sale disparado). El impacto en sí no hace daño pero librarte de él es problemático. Puedes resistirte moviéndote en sentido contrario, y al poco tiempo se suelta, pero la nave tiene el movimiento restringido y es poco a poco arrastrada (si no haces esfuerzo por evitarlo la llevará a estrellarse)».
- «Algunos elementos antiguos de ambas fases se pueden usar como decoración de foreground (paralax) o elementos individuales mientras tengan lógica en la colocación.»

**Cómo es el terreno**

- Cada fase es **un solo dibujo seguido** de suelo y otro de techo. Lo sólido es su perfil.
- Las piezas antiguas, sueltas o en sombra por delante, se quitaron en la 0.53.0.
- **Muros:** en la colmena, de panal del autor (el mismo de la reina); en el desguace, balas de chatarra apiladas, que caen enteras.
- **Enemigos de la colmena:** los voladores normales son ahora las cuatro abejas del autor, con la vida y el movimiento de los que sustituyen. Los tentáculos del panal siguen.
- **Los jefes no cambian** (The Hive Queen y The Last Engine), solo su sala.

**El gancho** (siete, alternando suelo y techo; números en `CLAW`)

- Se abre y apunta 0,85 s. El último 0,3 deja de girar y sale recto: quien se mueve lo esquiva. Los disparos no lo rompen ni lo atraviesan.
- **Atrapar no quita ni vida ni escudo.** La nave queda al 34 % de velocidad y el gancho recoge cadena, cada segundo más deprisa. Si llega a su pared, choca, y eso cuenta como cualquier choque con el terreno (el escudo, o la nave).
- **Empujar en sentido contrario** lo frena casi del todo; a los 1,3 s de esfuerzo suelta. Soltar el mando deshace el esfuerzo. Después, 1,4 s sin que otro pueda atrapar.
- *Electroimán* (cinco): baja y sube cada 6 s, golpea a quien toca y siempre deja paso por debajo. *Trituradora:* sus cuchillas y rodillos giran, sin más daño que el del suelo. Estas dos son propuestas mías a partir de su visor.

**Torretas de todas las fases laterales:** las del techo se dibujan boca abajo, y las dos que el autor pintó colgando (`bioturret`, `laserturret`; lista `HUNG` en `view.js`) se dan la vuelta en el suelo. Ya no se amontonan unas sobre otras.

**Dónde está**

- `src/data/strip.js` (`CLAW`, `MAGNET`), `src/rules/lane-claws.js` (gancho e imán) y `src/draw/strip.js` (el dibujo).
- Ocho sucesos de sonido nuevos (`claw*`, `magnetdown`, `bale`), con sonidos que ya estaban; se cambian en la mesa.
- Pruebas: `tests/strip.test.js`. El piloto (`tests/lane-bot.js`) aprendió a esquivar el gancho y a resistirse.

## Lista de objetos y mejoras (`docs/objetos`, sobre la 0.51.0)

El autor preguntó por qué los créditos y algunos objetos parecen no tener efecto, y pidió una lista en HTML. **Entonces el juego no se tocó.**

- **Resultado de probarlos uno a uno:** todos hacen algo. Lo que pasa es que casi ninguno lo enseña desde que se quitaron los letreros (0.35.0): solo suenan.
- **Los que pasan desapercibidos:** créditos (solo se gastan en la pantalla de mejoras: *Reroll* 5, otra carta 25; con menos de 25 la pantalla se cierra sin enseñar esa opción), *Module* (sube un nivel de algo, sin decir de qué), *Overdrive* (solo la llama naranja), *Magnetic Pulse* (nada si no hay cristales sueltos), *Repair*, vida y escudo (nada si están llenos) y la insignia azul o roja de otro tipo (cambia el arma por una de nivel 1).
- **Ritmo de los créditos:** en cuatro partidas del piloto con el casco sin límite, unos 7 a 19 en los tres primeros minutos y la primera carta de pago entre el minuto 3 y el 9. Es un piloto, no un jugador.
- **La página:** `docs/objetos/index.html`, un solo archivo. La escribe `npm run objetos` (`scripts/items.mjs`) con las cifras de `src/data`, los textos en español de `docs/objetos/textos.mjs` y los del kit de evoluciones. Los dibujos salen del propio juego con `node scripts/items-art.mjs`.
- **`tests/items.test.js`** comprueba que la página está al día y que los objetos del mapa hacen lo que dice. Si se cambia un arma, un módulo o un precio y falla, basta `npm run objetos`.
- **Al coger algo se ve luz desde la 0.52.0** (sección siguiente): lo pidió el autor al leer la lista («Añadir efecto de luz»).

## Luz al recoger (0.52.0)

Sin letreros y sin dibujos nuevos: solo luz, hecha con código.

- **En la nave:** un destello corto (0,55 s) del color del objeto, con chispas que se cierran sobre ella. Verde repara, rosa *Module*, naranja *Overdrive*, azul pulso y diario, morado cofre, dorado reliquia y créditos (el de los créditos es la mitad de grande, porque se cogen muchos). En la fase lateral, azul para disparos, rojo para misiles y dorado para lo demás.
- **En la pantalla:** se enciende lo que ha mejorado. Con *Module* y con las insignias, una chispa vuela de la nave a su icono, y al llegar el icono brilla. Reparar enciende la barra de casco, *Shield* la del escudo, *Overdrive* los iconos de las armas, y los contadores de créditos y núcleos brillan cada vez que suben.
- ***Overdrive*** deja la nave envuelta en luz naranja mientras dura, y parpadea los dos últimos segundos.
- **Lo que no hacía falta** (casco o escudo lleno, pulso sin cristales) no brilla: caen unas chispas grises. Las reglas lo dicen con `idle` en los sucesos `item` y `piece`.
- **Dónde está:** `src/data/gleams.js` (colores, tamaños y qué enciende cada cosa), `src/draw/gain-show.js` (la nave), `src/screens/gleam.js` y `src/styles/gleam.css` (la pantalla). Pruebas: `tests/gleams.test.js`.

## Imagen congelada en una sala secreta (arreglado en 0.50.1)

El autor, en el capítulo 1: «el mapa no avanza pero oigo los disparos y los enemigos muriendo». Pasaba en la segunda sala secreta de Threshold Station (debajo de la sala del jefe), desde la 0.48.0.

- **Causa:** el pase escondido de la historia (`clearance`) lo dibuja `door-show.js`, pero el bucle general de objetos de `view.js` también lo intentaba con una imagen que no existe. El error saltaba antes de enseñar el fotograma: las reglas y el sonido seguían y la imagen se quedaba quieta.
- **Arreglo:** ese bucle se lo salta. Además, `view.draw` envuelve ahora a `view.paint`: si algo no se puede dibujar, se enseña lo que haya y el siguiente fotograma empieza limpio. **Un objeto nuevo sin dibujo ya no puede congelar la pantalla**, pero hay que darle el suyo: lo vigila `tests/story-2.test.js`.
- **Comprobado en navegador:** el sitio exacto con el equipo de su captura, las tres salidas del muelle, y un barrido de todas las regiones con sus salas secretas abiertas (72 a 144 puntos en cada una), sin más casos.

## The Eclipse Way: la avenida y el templo (0.50.0)

El autor rehízo la fase lateral del templo y mandó dos paquetes: *VeilFarers-Templo-Modular* («Templo del Eclipse») y *VeilFarers-Avenida-Vuelo* («La vía del eclipse»). «Esto es mucho mejor para las fases laterales.» Y después: «en realidad la vía del eclipse es la mejor, pero algo de la anterior creo que se puede usar».

- **La avenida es la fase** (tres cuartos del camino, 87 módulos de 120 unidades desde la 0.65.0). Cielo con el eclipse, dos planos de ciudad en ruinas, las torres y la calle, cada uno a su ritmo y con la sombra del visor del autor. No hay techo; el suelo es la línea ámbar.
- **Del templo se usan dos cosas:** seis piezas sueltas, como monumentos sólidos sobre la calle, y su sala con techo para el último tramo, tras las puertas. Allí espera The Ouroboros, **sin ningún cambio en su mecánica**.
- **Qué es sólido se distingue por la luz:** a plena luz, lo que choca (calle, escaleras, monumentos); en sombra, el decorado, también el arco de las puertas.
- **Siete distritos** en distinto orden en cada partida: los seis del autor y otro hecho con sus mismas piezas (idea mía; hasta la 0.53.0 eran ocho).
- **Al aire libre nada cuelga:** las torretas que el guion pone en el techo pasan a la calle, separadas al menos 100 unidades entre sí. Nadie vuela ni cae por debajo de la calle; pistones y serpientes salen de ella.
- **Misma cantidad de obstáculos que antes** (unos 13, más 21 columnas de energía): cambia el sitio, no la dificultad. Con el piloto de pruebas, que aprendió a ver los monumentos, se llega al jefe tantas veces como antes.
- Decisiones mías, por comentar: el nombre *The Eclipse Way*, el reparto avenida/templo y el distrito añadido. La región normal *Eclipse Temple* no cambia.

**Dónde está**

- `scripts/avenue.py`: importa los dos paquetes (`python3 -I scripts/avenue.py <avenida> <templo>`, 2 s). Escribe `src/art/stages/08/`, `src/data/avenue-map.js` y lo sólido de la 08 en `lane-masks.js` y `lane-solid.js`. No pinta nada: recorta y reduce.
- `src/data/avenue.js`: medidas (en píxeles del visor del autor, dos por unidad), distritos y monumentos. `src/rules/avenue.js`: el mapa y la altura de la calle. `src/draw/avenue.js`: el dibujo. En `src/data/lane.js`, `open` dice qué hay al aire libre y `has` qué hay bajo techo.
- La calle se pinta una vez por tramos de 1024 píxeles a la resolución de la pantalla.
- El mármol claro va algo más oscuro y sin brillo propio, salvo sus lámparas (`PALE` en `src/draw/pictures.js`): si no, se quemaba y perdía el detalle.
- Las compuertas de todas las fases laterales llegan ya hasta el borde: antes su columna se cortaba a 15 unidades.
- Pruebas: `tests/avenue.test.js`.

## Modo historia, capítulos 1 y 2 (0.48.0)

Petición del autor: «¿puedes meter cómo se vería el modo historia con los capítulos actuales? Quiero ver cómo se siente mientras juegas». **Es una primera versión para probar el ritmo;** los guiones siguen siendo suyos para editar. Del 3 en adelante, ver «La historia, del capítulo 3 a Hydros Prime (0.69.0)».

**Cómo se juega**
- *Story mode* en la portada: eliges a Kai o a Juno (la otra persona va siempre a bordo) y *Chapter One*, *Chapter Two: The belt*, *Chapter Two: The graveyard* o *Continue*. Los accesos directos al 2 son para probar: dan una nave de nivel 16 y el muelle resuelto con la lanzadera salvada.
- Se vuela con la nave roja. Valen las mejoras del taller. **No cuenta para récords, naves ni totales** (`log.trial`), así que probarla no ensucia el progreso.
- El cuaderno de a bordo abre cada capítulo. En el primero se escribe el nombre (hasta 12 letras) y el otro lo tacha.
- **Visor grande:** todo se para y se pasa con E, Intro, A o Y; las respuestas, con números, flechas o cruceta, y siempre hay una de callarse («…»). **Visor pequeño:** habla mientras se vuela. **Llamada:** suena 20 s; si no se coge, queda «1 missed call» abajo.
- **Morir** lleva a una pantalla negra con «14:27» y al último punto de control; alguien lo comenta. Ver «Puntos de control (0.49.0)». En la pausa: tripulación con la cara de cada relación, volver al último punto, o salir.

**Lo que cambia según lo que hagas:** la casilla del capitán, contestar o no a Hask, lanzadera, repetidor o ninguno (*neither*: hay un pase escondido en la sala secreta más honda, y entonces el Devorador tarda 2,5 minutos más), la ruta, qué se le dice a Corvane, y el faro: se rompe a disparos (unos 3 s de fuego seguido, solo después de que hablen) o se pasa de largo.

**Dónde está**
- `src/story/`: el guion en datos. `cast.js` (reparto, colores, voces sin retrato), `chapter-one.js`, `chapter-two.js` y `flight.js` (frases en vuelo). **Para cambiar una frase se toca solo aquí,** y a la vez en su `docs/propuestas/guion-*.md`.
- `src/rules/tale.js`: estado (`g.tale`), charlas, llamadas y relaciones. `tale-save.js`: guardar, caer y volver. `tale-posts.js`: los puntos de control. `tale-one.js` y `tale-two.js`: cada zona, paso a paso (`S.at`). `chatter.js`: quién comenta qué en vuelo (tres voces por zona, la tercera versión una vez por capítulo, nunca durante un jefe, y la misma frase no vuelve en 95 s).
- `src/screens/visor.js`, `diary.js`, `story.js`, `src/styles/story.css`; `src/draw/comms.js` (retrato, estática, señal) y `src/draw/tale-show.js` (naves quietas, dormidos, faro, lancha).
- **Arte del autor:** `scripts/comms.py` saca de su paquete `src/art/comms/` (23 archivos, 8,3 MB). En la pantalla donde se elige hermano va la ilustración original entera (`hero-full`, `heroine-full`, 1254 px), recortada a la caja y nunca estirada: el autor avisó de que se veía deformada. En `game/art/comms/` van sueltas y se piden cuando alguien va a hablar. **La silueta de estática** es el retrato de balizas, faro y voces sin cara, y la llamada antes de contestar.
- **Sonidos:** la vibración del autor es la llamada (`ring`) y su estática es el visor que se abre o se corta (`link`, `unlink`, `cut`). El resto usa los de siempre (`pickup`, `visor`, `thud`, `blackout`, `hum`, `open`, `lampout`). Están en la mesa, en «Modo historia».
- **La flecha del objetivo sale siempre en este modo (0.75.0)** y sigue el camino por el que se puede pasar. Ver «Lo que corrigió el autor al jugar la historia».
- El modo libre y Classic no cambian: sin `g.tale`, nada de esto corre (lo vigila `tests/story-2.test.js`).

**Reglas que el código cumple y hay que mantener:** nadie habla durante un jefe; ningún texto explica una mecánica ni dice que alguien «recordará» algo; color a bordo y holograma en otra nave; la relación se enseña con cara, sin número; el Devorador solo repite frases ya oídas en esa partida.

**Las tres naves de los finales** (paquete `VeilFarers-Historia`; «las naves son cuando consigues uno de los finales»): *Goshawk* (Azor), *Swift* (Vencejo) y *Aeon* (Eón). Datos en `src/data/endings.js`, reglas en `src/rules/endings.js`. En el hangar son siluetas con «Reach one of the three endings of the story», sin decir cuál. **Hoy no se pueden conseguir:** los finales no existen todavía. El capítulo 8 tendrá que sumar `end_home`, `end_order` o `end_box`. Reparto propuesto por mí: Goshawk en *Home*, Swift en *The Captain's Order* y Aeon en *One Box*. También son míos los nombres en inglés, los poderes y los números.
  - Goshawk: +1,5 % de daño por enemigo cercano (hasta 24 %); *Stoop*, cuchillas que caen en picado.
  - Swift: el primer golpe a un enemigo entero hace un 50 % más; *Scissors*, dos rayos que se abren y se cierran.
  - Aeon: +1 % de daño por minuto (hasta 30 %); *Quiet Hour*, congela lo cercano y al acabar lo golpea todo de una vez.

**Probado:** los dos capítulos enteros con piloto automático (`tests/tale-bot.js`): las tres salidas del muelle, las dos rutas, faro roto y pasado, llamada cogida y perdida; caer y repetir; guardar y cargar. En el juego empaquetado, abierto como archivo: título, firma, charla, respuesta, primera mejora, llamada, pausa durante una charla, caída, vuelta y *Continue*. **Sin probar:** una partida a mano, el ritmo real de los comentarios, el mando dentro de las charlas y los sonidos de oído.

**Aclarado (0.49.0):** el guardado que a veces faltaba al recargar en el navegador de pruebas no era cosa del juego. Lo causaba la comprobación: un `addInitScript` de Playwright que toca `localStorage` en una página `file://` se ejecuta a veces antes de que exista el origen, y toda esa carga ve un almacenamiento vacío (13 de 45 en una página en blanco). Sin él, 3.367 recargas y ningún fallo. **En las comprobaciones, escribir en `localStorage` después de abrir la página y recargar.**

**Por decidir con el autor:** si las charlas del muelle son largas, si 20 s de llamada bastan, y si el faro se entiende sin que nadie lo explique.

## Puntos de control de la historia (0.49.0)

Petición del autor: «en un punto se ha reseteado todo. Pon puntos de control en la fase; si vas a uno de ellos, reseteas en ese punto. Que cueste 1 crédito la primera vez, 2 la segunda, 4 la siguiente (el contador se resetea al dejar una fase). Si sales y vuelves, que vuelva al mismo punto donde lo dejaste». Y después: «en la muerte conserve los créditos conseguidos».

**Qué pasaba:** hasta la 0.48.0 solo se guardaba al entrar en cada zona, así que caer o salir en cualquier otro momento devolvía al principio. En la sala de las 14:27 no se guardaba nunca y se volvía al capítulo entero. Además, *Continue* sin haber caído antes daba un error al buscar una frase que no existe.

**Cómo es ahora (solo en el modo historia)**
- **Cuatro puntos por zona** (Umbral, cinturón y cementerio), sobre suelo firme: tres repartidos por los caminos y uno ante la sala del jefe. Son el pilar de las estaciones, que ya existía: **luz dorada que late** mientras esperan y **azul** al tocarlos; el que cuenta tiene el haz alto. En el mapa salen los ya tocados. Se tocan pasando por el pilar o por la luz de encima. Volver a pasar por uno lo hace valer otra vez y guarda cómo vas en ese momento.
- **Al caer** se vuelve al último que se tocó, con la nave y la zona como estaban entonces, casco y escudo llenos y **los créditos conseguidos hasta el final**, menos el coste: 1, 2, 4, 8… La cuenta empieza de nuevo en cada zona; salir al menú no la borra. La pantalla de las 14:27 enseña los lingotes que hay y los que cuesta (en rojo si no llegan).
- **Si no hay créditos bastantes,** se empieza la zona desde la entrada, gratis y con los créditos que quedaran. Igual si no se había tocado ninguno.
- **Lo hablado y lo decidido no se repite:** cada paso de la historia (despertar a los dormidos, el faro, el trato, hablar con el jefe, vencerlo) queda apuntado en el último punto en cuanto se acaba, aunque se caiga antes de llegar a otro. Caer ante un jefe devuelve al punto de delante, con el jefe entero y sin oír otra vez la charla.
- **Salir y volver** (*Leave* o cerrar la ventana, y *Continue*): el mismo lugar, rumbo, casco, escudo, nivel, armas, créditos, puertas abiertas, muros rotos, salas secretas, objetos, torretas destruidas, cristales, mapa visto y misión. Los enemigos sueltos no se guardan; vuelven solos, y hay 2 s de protección. Dos excepciones: una charla a medias empieza otra vez desde su principio (la nave sigue donde estaba) y un jefe a medias empieza entero.
- El botón de la pausa dice lo que cuesta (*Last checkpoint: 2 credits*) o *Start the region again*.

**Decidido por mí, por confirmar:** nivel, armas y mejoras vuelven a lo que había al tocar el punto; solo se quedan los créditos. Los hermanos salen del muelle con **7 créditos** (`PURSE`), lo justo para tres vueltas (1 + 2 + 4), porque al principio del capítulo 1 casi no hay lingotes y la primera caída no se podría pagar. Una compra deshecha al volver devuelve lo que costó. Volver a la entrada es gratis.

**Dónde está**
- `src/rules/tale-save.js`: `g.saved` es lo que va al disco, con hasta tres momentos: él mismo (la entrada de la zona), `check` (el último punto) y `spot` (el sitio exacto). `snap` hace la foto, `rebuild` la monta sobre la zona recién hecha (el mapa sale siempre de la misma semilla: solo se guardan las casillas que han cambiado), `toll` dice el precio y `fallBack` vuelve. `g.leaf` es la historia en el último momento en que nadie hablaba. Ocupa unos 20 KB.
- `src/rules/tale-posts.js`: dónde van (`POSTS`, en casillas aproximadas; `seat` busca suelo llano cerca, lejos de torretas y puertas, y aparta el decorado). **Una zona nueva de la historia necesita su línea en `POSTS`.**
- `idle(g)`: nadie habla y lo último ya está apuntado. Lo que empiece tras una charla tiene que esperar a `idle`, y todo estado de `S.at` que se quiera conservar tiene que pasar un instante sin charla. Los estados nuevos `ready`, `fallen` y `way` están para eso.
- Se escribe cada 4 s, en cada pausa, al salir y al cerrar (`remember` en `main.js`). Los guardados de la 0.48.0 sirven.
- Sonido `post` en la mesa, en «Modo historia».

**Probado:** `tests/saves.test.js` (diez pruebas: coste, cuenta por zona, sin créditos, puertas y muros, charla a medias, jefe del capítulo 1 y del 2, guardado antiguo, y los dos capítulos enteros saliendo y volviendo cada 23 s, una de cada tres veces a mitad de una charla). En navegador: los doce pilares, tocarlos, caer, pantalla con el coste, pausa, salir, recargar y *Continue*. **Sin probar:** jugado a mano, si cuatro por zona son los justos y si 7 créditos bastan.

## Echo Sounder (0.48.0)

Petición del autor: «un add-on para descubrir secretos, te marca los secretos si pasas cerca de uno; a más nivel, más alcance». Es un amplificador (`amp_echo`, `src/data/amps.js`): no ocupa sitio a bordo, sale en las cartas como los demás y llega al nivel 20. **Alcance de 240 a 1200 unidades** (`ECHO`); con la cámara lejana se ven 1160 de ancho, así que hacia el nivel 8 ya llega al borde y al 20 oye a una pantalla de distancia.

- Marca **el muro que se rompe**, no lo que hay detrás, aunque no enseñe sus grietas; y las piezas sueltas escondidas por la región. Queda marcado, también en el mapa. Si hay varias salas seguidas, el muro siguiente se marca al abrir la anterior (`src/rules/sounder.js`).
- Se ve como un barrido de luz verde agua sobre el muro, sin letrero (`src/draw/sounder-show.js`), y suena una vez (`sounded`). No hace nada en las fases laterales ni dentro de un jefe.
- Pruebas en `tests/sounder.test.js`.

## Trampas, muros ciegos y The Long Throat (0.47.0)

Pedido por el autor: las naves 51 a 72, que dientes y trampas no actúen siempre y avisen según la velocidad de la nave, la pantalla de dificultad que faltaba, muros secretos que parezcan normales, una fase secreta con hileras de dientes en la fase del Devorador, y un 15 % menos de resistencia de los enemigos en Normal.

**Naves 51 a 72:** las 22, del paquete `VeilFarers-Sprites-51-72`, con los motores recolocados (`src/draw/ships.js`). Incluye la mandíbula rehecha de Systole y la nueva Boreal, con alas de hielo. Con ellas, las 72 de esa serie llevan ya el arte mejorado.

**Dificultad**
- **Pantalla:** *Start game* → nave → región → **dificultad** → despegar. Cada cosa en su propia pantalla (`src/screens/stages.js`); antes, elegir la región ya empezaba en Normal. Las dificultades cerradas dicen qué falta.
- **Resistencia:** `hold` de Normal es .85 (`DARES`, `src/data/modes.js`). Vale para todos: enemigos, jefes, guardianes, el Slipstream y el Devorador. **Hard, Extreme y Classic siguen como estaban**, porque el autor dijo «en modo normal»; así que Hard aguanta ahora un 75 % más que Normal, y Extreme, algo más del doble.

**Trampas: no siempre, y al paso de la nave** (`SNARE.wake` y `SNARE.pace`, `src/data/snares.js`)
- **En las regiones** actúan la mitad de las veces: una boca que se queda abierta, un tentáculo que no persigue o una zona de columnas apagada. Se decide por turnos que no se pueden adivinar, y otra vez cuando la nave se aleja 4 s. Las bocas que empiezan cerradas están siempre.
- **En las fases laterales,** los tentáculos en grupo (tres o más seguidos) actúan siempre; los sueltos, la mitad de las veces. Las bocas de dientes y raíces, que son hileras, siempre. También los jefes y todo lo que va por ritmo. Las estalactitas ya tenían sus propias suertes.
- **Aviso:** el reloj de las trampas va a la velocidad de la nave (`tempo`), con un mínimo del 40 %. Quien cruza una boca sin pararse no recibe el mordisco, por lenta que sea la nave. La miel no cuenta: sigue la decisión de la 0.31.3.

**Muros secretos que no se ven** (`SECRET.blind`, `src/data/secrets.js`)
- El 40 % de los muros de entrada parecen pared normal. Al primer disparo salen las grietas de todo el muro, con esquirlas y un sonido propio (`fissure`, también en la mesa de sonidos); luego se rompe como siempre. Los muros entre dos salas enseñan siempre sus grietas, y el mapa no delata ninguno.
- Reglas en `src/rules/burrows.js` (`blind`, `reveal`, `w.blind`); el dibujo pregunta en `tileSource` de `view.js`.

**The Long Throat** (`src/data/throat.js`, `src/rules/throat.js`, región `throat`)
- **Dónde:** siempre detrás de un muro secreto de *Inside the Star-Eater* (`hides: 'throat'`). Muro → sala → portal → pasillo. Como con los demás portales secretos, quien entra deja atrás esa región sin luchar con su jefe.
- **Cómo es:** un solo camino de unas 2.500 unidades que serpentea, con 42 dientes en hileras arriba y abajo. Se van cerrando detrás de la nave, no se vuelven a abrir y los disparos no les hacen nada (`firm`). El cierre va al 92 % de la velocidad de la nave y **nunca la adelanta**: lo de delante está siempre abierto. Quien se para o vuelve atrás recibe un golpe fuerte tras otro, pero puede seguir.
- **Al final,** un solo portal, a la fase lateral difícil.

**The Under-Gullet** (`DEEP`, `src/data/lane.js`): la fase lateral de carne, mucho más dura. Enemigos y jefe con 1,8 veces la vida, escuadrones un 50 % mayores, naves y disparos un 30 % más rápidos, más bocas, tentáculos, sierras y muros, y todas las trampas actúan. Premio: cofre diamante, arma élite, reliquia, el triple de núcleos y 200 créditos. Al salir, la partida sigue.

**Para probarlo** (*Developer*): en *Boss*, *Secret rooms: The Long Throat* (delante de su muro) y *Secret rooms: a wall that looks whole*; en *Stages*, *The Long Throat* y *The Under-Gullet* desde el comienzo.

**Decisiones mías, por confirmar:** las proporciones (la mitad de las trampas, el 40 % de los muros), el 92 % del cierre, los números y el premio de The Under-Gullet y los dos nombres.

**Comprobado:** 286 pruebas en 42 archivos (`tests/throat.test.js` es nuevo). En navegador, el recorrido entero: muro, sala, pasillo y fase difícil; las 22 naves en vuelo; los muros ciegos en tres regiones; y el menú con teclado. Las naves de 59 a 142 de velocidad cruzan el pasillo sin un roce si no se paran, en 23 a 57 s; un piloto que se entretiene muere en 15 a 24 s. En `tests/ends-*.js` el piloto usa ahora `bold`: como allí no se le puede hacer daño, no se aparta de los enemigos de camino al jefe (antes daba vueltas por azar, también con la 0.46.0).
**Sin comprobar:** cómo suena el muro y la dificultad jugada por una persona.

## Región, dificultad y modo Classic (0.46.0)

Pedido por el autor: «empezar juego → seleccionas nave → seleccionas fase (solo normales, no laterales) → seleccionar dificultad», armas laterales hasta el nivel 15 y un modo clásico.

**Región y dificultad**
- **Pantallas:** portada (*Start game*) → hangar (*Choose region*) → `src/screens/stages.js` → partida. La portada pierde *Select ship*, porque *Start game* lleva al hangar, y la opción Hard.
- **Qué se puede elegir** (`beaten` y `starts` en `src/rules/hangar.js`): Threshold Station siempre; las demás, si se venció a su jefe alguna vez (`boss<i>`, así que cuenta lo superado antes de esta versión). Hard pide haberla superado en Normal, y Extreme, en Hard (`hard<i>`, `extreme<i>`). Cuenta cada región cuyo jefe cae durante la partida, no solo la de salida, y lo ganado en una dificultad vale también para las de abajo.
- **Dificultades** (`DARES` en `src/data/modes.js`, `g.dare`):

| | Vida y daño de los enemigos | Amenaza | Muros |
| --- | --- | --- | --- |
| Normal | daño, como siempre; vida, −15 % (0.47.0) | como siempre | empujan (0,5 %) |
| Hard | +50 % | sube un 50 % más rápido | quitan el 10 % |
| Extreme | +100 % | sube un 100 % más rápido | quitan el 10 % |

- La vida se aplica en `spawn` (y al jefe y a los enemigos laterales con `L.hard`); el daño, en `hurt`, `maul` y `strikeShip`; la amenaza, en la parte de `clock` que depende del tiempo, no en la de las regiones superadas. Como la vida también crece con la amenaza, en una partida larga la diferencia es mayor que ese 50 o 100 %. Los muros y los atrapes no se multiplican.
- Se empieza a nivel 1 y profundidad 0 en la región elegida, y los portales siguen desde ahí. La última elección se recuerda. *Retry* y *New run* mantienen región y dificultad. En *Developer* hay un mando *Difficulty*.

**Armas laterales hasta el 15**
- `ARM_TOP = 15`: el nivel 15 vale lo mismo que valía el 10, y el camino se reparte en más pasos.
- **Disparo cargado según el arma** (`LANE.wave.force` y `size`): con el arma a nivel 1 hace el 20 % de su daño y mide el 60 %; a nivel 15, lo de antes. Vale para los 92 disparos, rayos incluidos.

**Modo Classic** (`CLASSIC` en `src/data/modes.js`, reglas en `src/rules/classic.js`, `g.classic`)
- Catorce fases laterales (doce hasta la 0.57, trece hasta la 0.65) en orden fijo, con un solo portal entre una y la siguiente. Sin pantallas de mejora y sin el taller, para que las puntuaciones se puedan comparar. Los núcleos y las naves que se ganan sí se guardan.
- **Naves:** tres. Cualquier impacto sin escudo destruye una; el escudo aguanta los suyos. Al perderla se conserva todo y vuelve con un golpe de escudo.
- **Mejoras que solo están aquí:** *Option* (hasta 4 bolas que siguen la estela y disparan con la nave, a la mitad), *Barrier* (un golpe más de escudo, hasta 3), *Capacitor* (el disparo cargado se llena antes, hasta 4) y nave extra (la insignia del corazón, hasta 9). Sus insignias son la dorada del autor con uno de sus iconos (`scripts/badges.py`).
- **Enemigos:** aguantan cada vez más de una fase a otra (`tough`, `hard`) porque el arsenal no se pierde. Desde la segunda fase solo una de cada dos presas deja insignia; la otra deja lingotes, que son puntos.
- **Puntos:** por enemigo, escuadrón completo, insignia, lingote y jefe, y un premio al acabar cada fase por naves restantes y por no perder ninguna. Cada escuadrón completo sube el multiplicador hasta ×8, y perder una nave lo deja en ×1.
- **Ranking:** los diez mejores de ese ordenador, con tres letras (`src/screens/ranking.js`, clave `ranking`). Las letras se cambian con arriba y abajo, con el teclado o con el ratón. Abortar también cierra la partida con su puntuación. *Reset progress* lo borra.
- **Decisiones mías, por confirmar:** cambiar de arma en Classic no pierde la anterior: al volver a cogerla sigue donde estaba (`aside`), porque el autor pidió conservar las mejoras hasta el final. En la fase lateral de una partida normal se sigue empezando de cero, como él pidió. También son míos el orden de las fases, los valores de los puntos, y que perder una nave no quite mejoras.
- **Medido:** el piloto automático, con 99 naves, termina las doce fases en 81 y 102 minutos de juego en dos de tres partidas; la tercera iba por la última al llegar al límite de 150. Con tres naves cae en la primera. Sirve para saber que se puede terminar, no para juzgar la dificultad.
- **Probado:** `tests/modes.test.js` y las pantallas en navegador (elegir región y dificultad, partida Classic, final con letras y ranking).

## Cuelgue con The Devourer y torreta a ráfagas (0.45.1)

- **El cuelgue:** al abrirse la piel de The Devourer, la barra de su vida (`screens/hud.js`) usaba `DEVOURER` sin importarlo desde la 0.26.0. El fallo saltaba en cada fotograma, justo antes de contar el final de la partida: por eso la imagen se quedaba parada y *Ship lost* no salía nunca. Corregido.
- **Para que no se repita:** `tests/names.test.js` lee todo `src/` y falla si un archivo usa un nombre que no ha traído (solo había este). Y en `main.js`, `safely` rodea lo que solo enseña la partida (dibujo, HUD, avisos, registro): si una parte falla, el resto sigue y el error sale una vez en la consola.
- **Turret Fire, más baja y a ráfagas** (pedido del autor: «es muy molesto, que no suene todo el rato pero que vaya a ráfagas, acorde con la cadencia de disparo»). Volumen de 0,35 a 0,13. Suenan de 4 a 7 tiros, uno por disparo real y a su mismo ritmo, y luego 0,9 a 1,5 s de silencio (`BURSTS` y `burstOf` en `sound/samples.js`; `rattle` lleva `every`, los segundos entre los dos últimos disparos). El arma sigue disparando sin parar: solo cambia el sonido. Hunter Protocol, igual. La mesa de sonidos lo reproduce también a ráfagas. Las torretas de la Mantis (`battery`) no cambian.
- **El autor sobre la dificultad de la 0.45:** «es más justo ahora».
- **Probado:** todas las pruebas; en navegador, morir con la piel abierta, con partida normal y desde el modo desarrollador, y las ráfagas medidas (4 a 7 tiros cada 0,1 s, un silencio de más o menos un segundo). Sin escuchar con altavoces: el volumen lo ajusta el autor desde la mesa si hace falta.

## Subida escalonada, avisos de jefe y The Trench (0.45.0)

Pedido por el autor. Sustituye a los topes 5 y 10 y a las ganancias 1/2/3/5 de versiones anteriores: donde otras secciones de este documento hablen de esos niveles, valen el doble.

- **El doble de niveles, mismo final** (`src/data/climb.js`): armas y módulos llegan al 10 (`MAX_LEVEL`), evoluciones, arma propia y amplificadores al 20 (`TOP_RANK`, `OWN_TOP`, `AMP_TOP`). El nivel 1 de un arma es el de antes y el último también; los de en medio se reparten. Los módulos dan la mitad por nivel. Los datos se siguen escribiendo en 5 pasos y `climb` los reparte y escribe sus textos. Un nivel igual que el anterior (raro) se salta en las ofertas. Las armas con las que salen las naves se han pasado a la escala nueva.
- **Ruleta encadenada** (`link` en `rules/game.js`, `g.chain`): azul, 1 nivel y fin. Morado, 1 y después un azul seguro. Dorado, 1 y gira para esa pieza: 50 % morado, si no azul. Diamante, 2 y gira: 50 % dorado, si no azul. Total de un diamante: 3, 4 o 5. Lo encadenado no cuesta créditos ni se puede volver a tirar. Decisión mía: el diamante da 2 niveles él solo, para que la cadena entera sume los 5 que dijo el autor; y las evoluciones nuevas y las armas de élite no encadenan.
- **La nave crece con su nivel** (`RAISE` en `data/workshop.js`): +2 de casco y +1 % de velocidad, ataque y resistencia. En el taller, *Rising Damage / Speed / Resistance* (80 y 200 núcleos) lo dejan en 2 y 3 %. La resistencia divide los golpes (con 100 % se recibe la mitad), nunca hace inmune, y no cuenta para los muros ni al quedar atrapado. Mío: el tope de la velocidad ganada así, +100 %, y los precios.
- **Dificultad medida, sin compensar nada:** con el taller completo, el piloto automático ganaba 4 de 6 partidas y ahora ninguna de 17; pasa siempre la primera región y cae en la segunda, sobre los 10 minutos y nivel 12. **No es motivo para aflojar nada** (autor: «un piloto automático no es un jugador, y si el juego no tiene dificultad es aburrido»). Si él lo pide tras jugar: `odds` en `TIERS`, `RAISE` o la experiencia por nivel. `pilot.test.js` comprueba ahora que se pasa la primera región.
- **Ácido** (`pools` en `draw/arsenal-show.js`): todos los charcos se rellenan como una sola figura al 13 %, así que no se suman por muchos que haya.
- **WARNING de jefe** (`screens/alarm.js`, `styles/alarm.css`): 3,2 s de bandas rojas y cartel con su nombre, al llegar cualquier jefe, también los laterales. No para la partida y se congela en la pausa. Es la **única excepción** a «sin letreros».
- **Embestida de la reina** (`danger` en `draw/queen-show.js`): franja roja con rayas de peligro, DANGER y flechas que corren hacia donde va a volar, y una señal en el lado por el que entra.
- **The Bastion:** flechas verdes hacia la zona del escáner mientras está abierta y la nave está fuera (`scan` en `draw/rig-show.js`). Excepción a «nada explica cómo se vence a un jefe».
- **The Trench** (`devour` en `rules/rigs.js`): con todas las medusas muertas aspira la nave sin escape posible, y entrar así no hace ningún daño. Sustituye a «puedes no hacerlo» de la 0.31. En la primera fase sigue igual, con su golpe.
- **Salir de la partida**, en la pausa (*Main screen* desde la 0.62.0; antes *Abort mission*), con confirmación: termina la partida, conserva lo ganado y vuelve a la pantalla principal (`abort` en `main.js`).
- Con las armas al nivel 1 y 2, las misiones de destruir cosas grandes (*Rifts*, *Sabotage*) se le hacen muy largas al piloto, hasta 15 minutos; `events.test.js` las prueba ahora con armas de media partida.
- **Probado:** todas las pruebas, con `climb.test.js` nuevo; fotos en navegador de cada cosa. Sin probar en una GPU real ni con mando físico. `docs/evoluciones` sigue con la escala antigua.

## Arte mejorado de las naves 1 a 50 (0.44.0)

- **Paquete `VeilFarers-Flota-01-50`** del autor, que corrige los giros: 39 naves aprobadas (Vanguard a Nacre) y 11 que él marca «en revisión» (40 a 50: Arsenal, Icebreaker, Corsair, Biodome, Dynamo, Obsidian, Ribbon, Comet, Triplane, Raven y Grappler). Puestas las 50; las ilustraciones del menú no han cambiado.
- **Motores** recolocados sobre las popas nuevas en `src/draw/ships.js` (40 naves). Bastion, Eclipse y Diamond echan ahora llama azul, y Prism y Dynamo violeta, como la luz de sus toberas.
- `scripts/wings.py` solo cambia sus propias naves en `pieces.json`, así que se puede partir en varios a la vez. El paquete viene en dos carpetas: hay que juntar `vuelo`, `menu` y las listas `flota.json` antes de usarlo.
- **Hecho en la 0.47.0:** las naves 51 a 72. **Pendiente:** en Arsenal, Comet y Raven el giro a +60° sale más ancho que a +90°, para que el autor lo mire.

## Los elementos laterales en las zonas normales (0.43.0)

El autor: «podemos usar estos elementos en las zonas normales también?», «Ponlos en las zonas» y «en zonas normales si te atrapan deberían hacer mas daño que 1hp (…) deberian hacer el daño de un impacto fuerte».

- **Reparto** (`src/data/snares.js`, `SNARES`): Star-Eater y The Maw, bocas y tentáculos; Orbital Garden, raíces; Amber Hive y The Shed Skin, aguijones y los que escupen miel; Precursor Forge, espinas de lava y tentáculos; Crystal Hollow, estalactitas; Eclipse Temple, columnas de energía.
- **Colocación** (`src/rules/snares-map.js`): sobre suelo y techo reales, con dados propios (el resto del mapa no cambia), lejos de puertas, torretas y premios. Una boca que empieza cerrada solo sale si hay otro camino entre sus dos lados. No llegan a la sala del jefe.
- **Reglas** (`src/rules/snares.js`): son las mismas funciones de las laterales (`lane-teeth`, `lane-stalks`, `lane-ice`, `lane-columns`, `lane-drops`) con `f.free`. Los tentáculos se giran (`f.face`) y solo persiguen a la nave que ven; las estalactitas tiemblan desde ambos lados y vuelven a colgar a los 30 s fuera de la pantalla; una boca cerrada se reabre cuando la nave se aleja. No son enemigos: no cuentan ni las buscan las armas, pero disparos, explosiones, láser y perlas les afectan. Los rayos y las armas que solo saltan entre enemigos, no.
- **Daño:** que te atrape una (boca al cerrarse, tentáculo que te persigue, lo que cae, columna encendida) es un golpe fuerte como los de los jefes (`maul`, `SNARE.grab` .25 del casco antes del multiplicador: un 37 % sin escudo, menos con él). Luego hay 2,5 s sin otro. Rozar una quieta hace el daño de los rayos del mapa. La miel frena igual que en la lateral.
- **Dibujo:** dientes, raíces y estalactitas se pintan sobre el mapa y encima se repinta solo el suelo de alrededor (`snares` y `fronts` en `src/draw/view.js`), así que la base nunca se ve.
- **Dientes también en el jefe (0.43.1):** «estas cosas que suben con el jefe ahora no tiene sentido si tenemos los dientes que quedan mucho mejor». Lo que The Gorger hace salir del suelo y del techo, y lo que le tapa la boca, son ahora dientes; en The Nightbloom, raíces. Mismos tiempos, alcance y daño (`fang` en `lane-map.js`, `grow` en `lane-bosses.js`, `fangNow` en `lane.js`). Las demás fases siguen con sus púas.
- **Desde la 0.47.0** actúan solo la mitad de las veces y avisan según la velocidad de la nave. Ver «Trampas, muros ciegos y The Long Throat».
- **Probado:** `tests/snares.test.js`, fotos de las ocho zonas y capturas del modo desarrollador rehechas. Coste de dibujo: 0 a 7 ms sobre unos 70 en una máquina sin gráfica. El piloto de pruebas ya las esquiva: aguanta parecido en casi todas; The Maw y The Shed Skin son las más duras. **Pendiente:** que el autor diga si la dificultad es justa.

## Raíces del bosque y columna de energía del autor (0.42.0)

- **Arte:** `art/raiz/raiz.gif` y `art/columna/columna.gif` (los GIF sueltos llegan aquí como una imagen fija: hay que pedirlos en zip). `scripts/bloom.py` quita los cuadros pintados y escribe `giants/root.webp`, `giants/column.webp` y `src/data/bloom-frames.js`.
- **Las raíces ya no salen en la fase 07 (0.54.0);** quedan su jefe y las zonas normales. Lo que sigue es cómo eran las hileras.
- **Raíces (fase 07):** «funcionaría como el diente». Mismas reglas (`lane-teeth.js`), con `skin: 'root'` y sus números en `ROOT` (`data/teeth.js`): cinco hileras de seis, alternando suelo y techo, abiertas y cerradas por turnos. El dibujo es el fotograma que toca (`poseOf`); al quedarse fuera le crecen las enredaderas. Sustituyen a las púas (`jaws`) de esa fase.
- **«La raíz sí que tiene que ir la mayoría de las veces detrás del suelo»:** se dibujan detrás del terreno y hundidas (`sunk`); solo una de cada cinco posiciones, si el suelo es llano (`flat`), va delante (`over`).
- **Columna (fase 08):** `flare` en `lane-show.js`: chispa mientras avisa, sube y ondea con los fotogramas del autor. Las reglas no cambian. Es pequeña (360 px), así que las más altas se amplían un poco; si el autor manda una mayor, se cambia el GIF y se repite el script.
- **Comprobado:** 248 pruebas en 37 archivos; fotos; un piloto cuidadoso con la primera arma pasa 12 de 15 hileras cerradas y 14 de 15 abiertas. El piloto automático cae en la 07 antes del jefe (dos de dos partidas, antes de hundir las raíces): es bastante más dura que antes.
- **Pendiente:** jugarlo; las raíces usan los sonidos de los dientes.

## Bocas, tres clases de tentáculo y choques con el terreno (0.41.0)

- **Petición del autor:** «los dientes pon varios a la vez, que parezca una boca, en una zona abiertos y si pasas por encima se van cerrando para atraparte, en otras cerrados y tienes que golpearlos para que se vayan abriendo (…) si arriba es 0 1 0 1 0 1 abajo sería 1 0 1 0 1 0»; tentáculos: «solo crecen y te persiguen», «como serpientes, o agijones de escorpion, se contraen hacia atras para tomar impulso y luego te atacan», «te persiguen como los de carne, son mas lentos pero escupen gotas de miel que te ralentizan»; «En las fases laterales chocarte con elementos del terreno te quita el escudo o te mata si no lo tienes.»
- **Sustituye a lo de 0.40.0:** ya no hay dientes sueltos ni parejas de puntas que se tocan, y los choques con el terreno ya no son un arañazo.
- **Bocas (fase 03):** cinco, de ocho dientes alternos (`mouth` en `lane-map.js`, `TOOTH` en `teeth.js`), abiertas y cerradas por turnos. **Cerradas:** cada diente aguanta poco (`FLIERS.tooth.hp` 10), baja, espera 3 s, tiembla .8 s y se cierra de golpe. **Abiertas:** solo asoman las puntas; cada diente tiembla cuando la nave está a 45 unidades y se cierra 1 s después. Sin parar se sale; al paso de la pantalla, muerde. Entrar pegado al borde derecho deja sin sitio para acelerar.
- **Tentáculos** (`STALK.habits`, `lane-stalks.js`): 03 `chase` (nace con un eslabón, crece uno cada .5 s con la nave cerca y la persigue sin descanso); 06 `chase`, igual; 09, dos clases por turnos: `sting` (se encoge .85 s con luz en la punta, elige el sitio .12 s antes y golpea en un cuarto de segundo) y `spit` (persigue a 62 en vez de 100 y cada 2,8 s escupe una gota, `lane-drops.js`, que frena 1,6 s como la miel de la reina, sin herir). Lo cortado vuelve cada 1,5 s en los tres. **Confirmado por el autor (0.41.1): «Aguijón en la miel».** En la 0.41.0 estaba en la lava, que ahora persigue como la carne.
- **Choques** (`smash` en `lane.js`): suelo, techo, rocas, muros, púas, dientes, estalactitas y espinas quitan **todo** el escudo, o la nave si no hay. Tras el golpe hay 1,2 s de respiro y la nave sale despedida. Vale en normal y en difícil; en las regiones normales no cambia nada. Los demás obstáculos (sierras, pistones, tentáculos, columnas…) hieren como antes.
- **Probado:** 246 pruebas en 37 archivos (0.41.1); fotos de bocas y tentáculos; un piloto cuidadoso con el arma inicial pasa 27 de 30 bocas. El piloto automático completa 01, 06, 07 y 11, y llega al jefe en 05 y 09; en la 03 lo echan antes del jefe en dos de tres partidas: es la fase más dura ahora. **Pendiente:** que el autor lo juegue y diga si la 03 es justa; oír `sting` y `spit`. En la 0.41.1 al piloto lo echan de la 09 en dos de dos partidas (no sabe esquivar el aguijón).
- **Preguntado por el autor:** «podemos usar estos elementos en las zonas normales también?». Propuesto, sin empezar, a falta de su visto bueno: dientes y tentáculos en *Inside the Star-Eater* y *The Maw*; aguijón y miel en *Amber Hive* y *The Shed Skin*; espinas y tentáculos en *Precursor Forge*; estalactitas en *Crystal Hollow*; columnas en *Eclipse Temple*. Las reglas dependen hoy de `g.lane`: habría que separarlas de la fase lateral.
- **Raíz y columna del autor:** puestas en la 0.42.0 (ver su sección).

## Dientes, columnas de energía y tentáculos más vivos (0.40.0)

- **Petición del autor:** «las columnas de energía salen del suelo y el techo, hay que esquivarlas. Las estalactitas deberían ser mas resistentes duplica el aguante de las de hielo y las de lava, respecto a stage en developer saca una captura de la pantalla (…) Los tentaculos de las fases laterales han de ser más moviles, e intentar alcanzarte, que se recuperen un poco más rápido. también te paso para las fases de carne, en esos casos el diente se tiene que ver desde abajo, no se ve la base, colpearlo hace que baje temporalmente pero luego tiembla y se cierra de golpe. Puede aparecer del suelo y del techo.»
- **Dientes (fase 03):** arte del autor en `art/diente/`, cortado por `scripts/tooth.py` (solo el hueso: la carne de la base no se usa, la tapa el terreno). Números en `src/data/teeth.js` (`TOOTH`), reglas en `src/rules/lane-teeth.js`, colocación en `lane-map.js` (`socket`, `root`, `bite`), dibujo en `src/draw/tooth-show.js`, por detrás del terreno. Hay tres sitios por fase con dos dientes que se tocan y cierran el paso; los demás van sueltos. Al agotar su aguante bajan (.28 s), quedan escondidos 1,9 s, tiemblan .8 s y se cierran en .08 s con el aguante entero. No se rompen nunca y escondidos no reciben daño. Pasan de 9 a 7 los tentáculos de esa fase, para hacerles sitio.
- **Columnas de energía (fase 08):** `COLUMN` en `teeth.js`, reglas en `src/rules/lane-columns.js`, dibujo en `lane-show.js` (`fire`) con los efectos del juego. Van de tres en tres, alternando suelo y techo: el pie brilla 1,15 s, sale de golpe, dura 1 s y se apaga. Siempre queda hueco (`free`). No se rompen. A cambio hay un juego de púas, una sierra y un pistón menos. **El archivo del autor (`61.webp`) llegó con un solo fotograma casi vacío**, sin columna; si lo reenvía, usar el suyo.
- **Tentáculos:** `STALK` en `src/data/stalks.js`: punta a 96 (antes 58), descanso .7 s (antes 1,5), más alcance y más giro, balanceo en reposo (`sway`), y un eslabón cada 1,5 s (antes 2).
- **Estalactitas de hielo y espinas de lava:** `FLIERS.icicle.hp` de 90 a 180, incluidas las que cierran el paso.
- **Developer › Stages:** cada fase con su captura real (`src/art/previews/`, sacadas del juego por `node scripts/previews.mjs [fase] [parte/de]`; compilar antes y después). Repetirlas si cambia el aspecto de una fase.
- **Probado:** 241 pruebas en 37 archivos (nuevo `tests/teeth.test.js`); fotos en el navegador de dientes, columnas, tentáculos y la pantalla; piloto automático: 03 y 08 completas en 7 de 8 partidas (la otra, por límite de tiempo en el jefe), y 05, 06 y 09 hasta el jefe. **Pendiente:** que el autor lo juegue y oiga los sonidos nuevos (`toothdown`, `toothwarn`, `toothsnap`, `columnwarn`, `column`).

## Espinas de roca de lava (0.39.0)
- **Petición del autor:** «te paso algunos parecidos a los de hielo pero para las fases de lava», con tres láminas (`art/espina-lava/`): enteras, en trozos y sus tres estados.
- **Arte:** `scripts/spine.py` → `src/art/giants/spine.webp` y `src/data/spine-frames.js`, con los mismos nombres que los carámbanos. La lámina de estados es pequeña (235 px por espina) y habría que ampliarla: sirve solo de guía. Los estados salen de las otras dos, que coinciden punto por punto: entera con las vetas casi apagadas, a medio encender, como la dibujó el autor, y sus trozos unidos por lava. Si manda los estados en grande, se usan los suyos.
- **Reglas:** las mismas que las del hielo (`lane-ice.js`, `hangIce`): detrás del techo, unas caen, otras amagan, otras no, y a tiros se rompen. `ICICLE.skins` dice qué fase lleva cuál; `HANG`, las piezas. En *Solar Forge*: 9, y hasta 3 que cierran el paso (en el hielo, 14 y hasta 5). Se conservan sus tentáculos, lenguas y sierras.
- **Sonidos:** `icecrack:lava`, `loose:lava` y `shatter:lava` (roca y escombros), también en la mesa de sonidos. Las de piedra (`rock`, The Undermine y sus zonas) tienen los suyos desde la 0.66.2, con `roca_rota`, del autor (`docs/licencias/sonidos-sueltos.txt`); hasta entonces caían en los del hielo. Qué suena a qué, en `STONE` (`src/sound/samples.js`).
- **Comprobado:** `tests/icicles.test.js` en las dos fases, todas las demás, fotos en el navegador; el piloto automático termina la fase en 4 de 4 sin que le golpee ninguna. **Sin comprobar:** cómo se siente al jugar y los sonidos de oído.

## Capas descolocadas (arreglado en 0.38.3)
- **Qué se veía:** a ratos, la nave fuera de su escudo, el cofre lejos de su brillo, el láser separado de sus emisores. **Causa más probable:** el navegador reinicia por su cuenta uno de los tres lienzos (A, N, E) y este pierde su escala, que solo se ponía al cambiar el tamaño. Vaciar a mano el lienzo A da la misma imagen, con la misma proporción.
- **Arreglo:** `square()` en `src/draw/view.js` fija escala y estado de los tres al empezar cada imagen; con `contextrestored` se repintan los trozos del mapa. No volver a poner nada de esto solo en `resize`.

## Modo desarrollador y amenaza (0.29.0)
- **Historia (0.74.0):** pestañas *Story* y *Decisions*. Ver «Capítulos que se abren, historia de prueba y sección de música».
- **Mid-bosses (0.64.0):** al final de la pestaña *Boss*; *Where* elige fase lateral o región (`MIDDLES`, `plan.where`).
- **Fases (0.38.3):** pestaña *Stages*, junto a *Boss*: las 13 laterales (cada una con su aspecto) y todas las regiones normales, secretas incluidas, desde su comienzo (`PHASES`). En las laterales, *Begin at* permite empezar al principio, a un cuarto, a la mitad o a tres cuartos (`STARTS`); lo que queda atrás se quita. Se juegan enteras, con su jefe al final, y con las mismas opciones de nave, nivel y equipo.
- **Dónde:** botón *Developer* de la portada (junto a *Reset progress*; los dos se quitarán antes de vender). Pantalla en `src/screens/developer.js`, reglas en `src/rules/trial.js`, pruebas en `tests/trial.test.js`.
- **Qué permite:** elegir jefe (`RIVALS`: los de región, los 13 del Slipstream, el Devorador, o ninguno), cualquier nave aunque esté bloqueada, y nivel de cada arma, módulo, arma evolucionada, evolución y amplificador (cada pulsación sube uno; tras el último, vuelve a cero). Una evolución trae sus piezas. *Random kit* sube la nave nivel a nivel con las ofertas del propio juego. Condiciones: regiones ya pasadas, minuto, nivel, taller (nada, el tuyo, entero), arma y misiles en el Slipstream, y si la nave puede morir (`g.safe`: recibe los golpes, pero al llegar a cero se rellena).
- **Devourer timer:** apagado, normal, a un minuto o completo (llega ya). En la pausa de una prueba, *Devourer: now* lo completa en cualquier momento; también *Repeat test* y *Change test*.
- **No deja rastro:** `log.trial` hace que `add`, `deeds` y `meet` no apunten nada. La configuración se guarda en `vf-aprox-trial`.
- **Fallo corregido:** en el Slipstream el reloj de los enemigos iba hacia atrás (`g.head -= dt` restaba más de lo que `DRAG` sumaba): cada fase lateral quitaba amenaza. Ahora `g.away` cuenta esos segundos y `clock` los descuenta: se para.
- **Curva, desde la 0.75.0 un 25 % más lenta** (`RATE = .75`, sobre todo lo que sigue). Ver «Lo que corrigió el autor al jugar la historia».
- **Curva (`SURGE`, `src/data/enemies.js`), antes de ese 25 %:** petición del autor (nivel 77 con amenaza 25 a los 54 min). Hasta el minuto 15, igual que antes; desde ahí acelera. Con el ritmo de regiones habitual: 22 a los 24 min, 30 a los 30, 50 a los 42 y unos 72 a los 54. Afecta a vida, golpes y todo lo que depende de `clock`; la vida de los jefes sigue con su mismo tope. La velocidad de las balas (`RISE.swift`) cuenta la mitad desde el nivel 14, para que no se dispare.
- **Rendimiento, dato del autor (RTX 3060, minuto 54, pantalla llena):** 31 imágenes/s; reglas 10,4 ms, dibujo 14,4, tarjeta 11,4, y la imagen ya en el nivel de calidad más bajo. El freno es el procesador (reglas y dibujo), así que bajar la resolución apenas ayuda. Tratado en la 0.30.0; falta que el autor lo mida otra vez.
- **Sin comprobar:** el equilibrio de la nueva curva en partidas largas de verdad.

## Carámbanos, apoyo de los cañones y tentáculos de carne y lava (0.38.0)

- **Peticiones del autor:** (1) sus carámbanos en la fase de hielo, «aparecerá a distintas alturas»; (2) sus cuatro láminas de destrucción: «el último se puede separar los pedazos y hacer que caigan de forma independiente. esto permitiría abrirse paso por zonas bloqueadas»; (3) los cañones mal apoyados, «en general para todas las fases»; (4) «el tentáculo con secciones puede usarse recoloreado para la fase de carne y la de lava».
- **Fallo de raíz, desde el principio de la fase lateral:** la altura del pasillo no es múltiplo de 5 y ese decimal corría la máscara sólida del suelo **40 unidades a la izquierda** del dibujo (el techo iba bien). Por eso colgaban cañones y torretas, y la nave podía chocar con suelo invisible. Corregido en `rough` (`src/rules/world.js`); lo vigila «lo sólido está donde se ve» en `tests/lane.test.js`.
- **Apoyo** (`seat`, `src/rules/lane-map.js`): además, busca roca maciza bajo toda la base, la gira con la pendiente (hasta 20°) y evita sierras y pistones. Lo usan cañones, torretas y nidos de los doce escenarios. En 1920 sitios medidos, sobre un borde: 621 antes, unos 50 ahora; en el aire: 267 antes, 0 ahora.
- **Arte del hielo** (rehecho en la 0.53.0 con los carámbanos de *Falla Glacial*; esto describe el anterior): `art/carambano/` (originales), `scripts/icicle.py` (necesita scipy) → `src/art/giants/icicle.webp` y `src/data/icicle-frames.js`: tres formas sueltas (el entero con su nieve no se usa), tres estados de grietas de cada una, los pedazos del último estado por separado (3, 5 y 4) y los cristales sueltos. Azulado hacia el tono de la fase. Nunca se amplía.
- **Detrás del escenario (0.38.1):** «los icicles en este caso si que han de estar detras del escenario, la base no debería verse». Se dibujan antes que los módulos y su extremo de arriba (`bury`) queda siempre tras roca maciza (`hangIce`). No volver a ponerles base ni anclaje. Es una excepción: el resto va delante y sobre el terreno.
- **Reglas** (`src/rules/lane-ice.js`, números en `src/data/icicles.js`): 14 por fase, a alturas distintas; al acercarse la nave, dos de cada cuatro tiemblan 1 s dejando caer escombros y esquirlas pequeñas (decorativas, no dañan) y luego caen; uno tiembla y suelta escombros pero no cae; otro no hace nada (`fates`, en orden al azar). Pedido por el autor: «algunas veces caerán […] pero no siempre. golpearlos les hace caer en pedazos». Además, 4 o 5 **cierran el paso**: hay que romperlos. En esos puntos `buildLane` elige una pareja de techo y suelo entre la que caben (`walls`). A tiros se agrietan en tres pasos y luego cada pedazo cae por su cuenta, girando, y se deshace en el suelo; los pedazos también golpean y se pueden romper. Sustituyen al hielo que subía del suelo.
- **Tentáculos de carne y lava:** `scripts/stalk.py` escribe `stalk-flesh.webp` y `stalk-lava.webp` con las mismas piezas; `STALK.skins`. En *The Gullet* hay 9 y en *Solar Forge* 7; sustituyen allí a los colmillos y serpientes que salían del terreno. En la forja, las lenguas de fuego pasan de 9 a 7.
- **Sonidos nuevos:** `icecrack`, `loose`, `shatter`.
- **Comprobado:** `tests/icicles.test.js`, todas las demás pruebas, y fotos en el navegador (secuencia de rotura, cañones de seis escenarios, tentáculos de los dos nuevos). El piloto automático termina las tres fases cambiadas en tiempos y golpes parecidos a los de antes. **Sin comprobar:** cómo se siente al jugar y los sonidos de oído.

## Los tentáculos del panal (0.37.0)

- **Petición del autor** (`conector.psd`): en la fase del panal (*Amber Combs*), en lugar de lo que subía del suelo (los `prop4` y las serpientes), un conector modular de varios tamaños que se opone a la nave e intenta alcanzarla. Cada golpe le quita un segmento; recupera uno cada 2 s, hasta su máximo. «Iré dándote elementos similares para las fases laterales»: el sistema está pensado para repetirse.
- **Arte:** `art/conector/` (una pieza de cada; el autor avisó de que bola, eslabón y punta son el mismo dibujo girado), `scripts/stalk.py` → `src/art/giants/stalk.webp` y `src/data/stalk-frames.js` con las articulaciones, medidas en su ejemplo montado. Nunca se amplía.
- **Orden de capas, obligatorio** («es importante el orden de objetos en la capa»), de atrás adelante: reverso de la punta, cúpula, bolas, primer eslabón, base, cada eslabón siguiente sobre el anterior, y la punta encima de todo (`src/draw/stalk-show.js`). Sin eslabones, la punta ocupa el lugar del primero, detrás de la base.
- **Dónde nacen** (`plant`, `src/rules/lane-map.js`): el autor pidió la base en la parte más baja de la pantalla, o girada según la superficie. Hay de las dos: unos en el borde mismo (arriba los del techo), donde el terreno es más bajo; otros en laderas, girados como ellas (hasta 20°; más queda mal, el autor lo señaló) y solo sobre terreno macizo. Diez a doce por fase, en suelo y techo.
- **Reglas** (`src/rules/lane-stalks.js`, números en `src/data/stalks.js`): descansa 1,5 s y busca a la nave 3,6; solo si aún no la ha pasado. Su punta va a 58 por segundo y la nave a 89. Ni estirado del todo cierra el paso. Cualquier golpe quita uno, sea cual sea su fuerza, con 0,22 s de espera para que una ráfaga no los quite todos. La punta y la base no se destruyen (**decisión mía**: el autor no lo dijo). El contador de 2 s empieza de nuevo con cada golpe. Tocarlo daña como cualquier máquina de la fase.
- **Sonidos nuevos:** `severed` y `stalk`, también en la mesa de sonidos.
- **Comprobado:** `tests/stalks.test.js`; fotos en el navegador de una veintena de tentáculos y de uno perdiendo y recuperando eslabones; el piloto automático llega tan lejos como antes de cambiarla. **Sin comprobar:** cómo se siente al jugar.

## La mesa de sonidos escribe en el juego (0.36.3)

- **Petición del autor:** un HTML para añadir y modificar sonidos cuya configuración lea el juego desde su carpeta; «luego ya quitaremos esa sección cuando tenga los sonidos decididos».
- **Cómo va:** el juego lleva la mesa en `sonidos/index.html` (`npm run build` la copia desde `docs/sonidos`). «Guardar en el juego» pide una vez la carpeta y escribe `sonidos/config.js` (`MY_SOUNDS`: lista, temas y, dentro, los sonidos propios y los que el juego no lleva); después guarda sola a cada cambio. Con Firefox u otro navegador que no deje escribir, lo descarga para moverlo a mano.
- **El juego** lo lee al abrirse y cada vez que vuelve a su ventana (`config`, `reread`, `src/sound/samples.js`; temas con `retune`, `src/data/music.js`), sin reiniciar la partida. Ya no mira lo guardado en el navegador.
- **Cada cambio apunta a qué sustituía** (`base`): si el juego cambia después ese sonido, manda el juego (`stillHolds`). La mesa comprueba que la carpeta elegida es la de su misma copia.
- **`config.js` no va en el repositorio ni en el zip:** es del autor. Para dejarlo fijo: `node scripts/sounds.mjs config.js` (mete también sus sonidos en `art/sonidos-privados`, que git no sube).
- **Para quitarla:** el bloque de `scripts/build.mjs`, `sonidos/config.js` en la página, y `config`, `reread` y `stillHolds` en `src/sound`.

## Los jefes siguen el nivel de la nave (0.36.2)

- **Petición del autor:** «el boss muere muy rápido si tienes mucho nivel, escala el daño y los hp con el nivel del jugador». Y después: «hagamos las dos variantes, reloj y nivel (una media entre ambos); si la diferencia es muy elevada se coge el punto medio entre la media y el mayor». Hasta ahora solo contaban la región y el reloj. Todo en `RIVAL` (`src/data/enemies.js`).
- **La mezcla** (`blend`, `src/rules/routes.js`): media de los dos valores. «Muy elevada» es de 2 a 4 veces: ahí se pasa poco a poco al punto medio entre la media y el mayor, para que un nivel más no dé un salto.
- **Vida** (`levelLife`): la del reloj es la de siempre (región y minutos); la del nivel, 8 × nivel³ por la dureza propia de cada jefe. Se fija al aparecer. Sus piezas, que son parte de su vida, crecen igual.
- **Golpes** (`levelBlow`): mientras hay un jefe, todo lo que da en la nave. El valor del reloj es el golpe de siempre; el del nivel, un 2,4 % más por cada nivel desde el 10, hasta el triple. La mezcla deja un +12 % a nivel 20, +36 % a 40 y +93 % a 77. Los golpes por mecánica fallada también, sin pasar nunca del 85 % del casco; quedar atrapado sigue siendo la mitad. Los muros, no.
- **Fuera:** los jefes de la fase lateral (allí las armas son otras) y el Devorador.

## Trece sonidos nuevos (0.36.1)

- **Entregados por el autor**, convertidos a `art/sonidos` sin el silencio de los extremos: cinco explosiones (`exp_*`), tres golpes (`golpe_*`), tres armas (`arma_*`) y dos premios (`premio_*`). En la mesa (`docs/sonidos`) tienen grupo propio: *Explosiones*, *Golpes*, *Armas* y *Premios*. Las explosiones no están asignadas a nada: las reparte el autor desde la mesa.
- **Turret Fire** (`rattle`) usa la ráfaga de ametralladora. Desde la 0.45.1 suena a ráfagas cortas con silencios (ver su sección); antes, entera y sin parar.
- **Ruleta:** `spin` (subida de nivel, cofre corriente y volver a tirar) usa el tragaperras 1 y `spin:rare` (cofre de reliquia y cofre diamante) el 3. Se repite mientras gira y se apaga al abrirse o al saltarla (`spun`). Sustituyen al chasquido de cada icono (`tick`) y a la fanfarria del cofre diamante (`rich`), que siguen en la mesa, sin sonido. Los avisos de cada marco y el jingle final siguen.
- **Turret Fire no cambiaba (0.36.3):** el autor no oía la ametralladora nueva porque su navegador conservaba la elección antigua de la mesa, que tenía preferencia. Resuelto con lo de arriba. En esa versión se subió a 0,35; en la 0.45.1, el autor pidió bajarla (0,13).
- **Torretas de la Mantis** (`battery`, suceso nuevo; antes eran mudas): tres tiros de la misma ráfaga, algo más graves.
- **Licencia:** son de Pixabay. Permite usarlos en un juego de pago sin citar al autor, pero no repartirlos sueltos: **la versión que se venda no debe llevar la mesa de sonidos** (`sonidos/`). Falta mirar la página de cada sonido por si su autor pone condiciones propias (`docs/licencias/sonidos-sueltos.txt`).

## Salas secretas detrás de muros (0.36.0)

Petición del autor: paredes que se rompen y descubren una o varias salas; dentro, jefe secreto, acceso a una fase especial, cofres especiales o naves que solo se consiguen así. **Nunca contienen nada que haga falta para pasar la fase, y no salen en el mapa hasta que se descubren.**

- **Dónde están:** en la roca de encima y de debajo de la sala del jefe. Se planean con el mapa (`hide`, `rules/burrows.js`, con dados propios: el resto del mapa no cambia) y **siguen siendo roca maciza hasta que se rompe el muro** (`uncover`, `rules/secrets.js`). Por eso no las delatan ni el mapa, ni la cámara, ni la flecha del tesoro, ni el radar. La única pista es el muro agrietado, y desde la 0.47.0 el 40 % de ellos no la da hasta el primer disparo. **Desde la 0.48.0 las marca el Echo Sounder,** pedido por el autor: solo a quien lo lleva y pasa cerca.
- **Cuántas:** unas cuatro de cada cinco regiones tienen al menos una (`SECRET.sides`, `data/secrets.js`). De una a tres salas seguidas, cada una con su propio muro.
- **Qué hay al final** (`SECRET.holds`): cofres 50 %, nave 17 %, portal 15 %, jefe 18 % (no en la primera región).
  - **Cofres:** reliquia con una sala, reliquia y cofre con dos, cofre diamante y cofre con tres.
  - **Naves (`HIDDEN`):** Phantom, Palimpsest y Dynamo. Antes se abrían contando secretos (8, 20 y 40); ahora solo están ahí. Quien ya las tenía las conserva (`rules/hangar.js`). Si no queda ninguna por encontrar, hay cofres.
  - **Portal:** a una de las tres salas especiales que no se haya visitado; en *Inside the Star-Eater*, además, uno fijo a *The Long Throat* (0.47.0). Funciona en el acto, así que quien entra se salta el jefe de esa región, igual que con el portal del Devorador.
  - **Jefe:** uno de otra región (`LURKERS`, los siete sin despiece), sin cambiar nada de su pelea. Se cierran las compuertas, no llegan oleadas, y al caer deja un cofre diamante. No cuenta como el jefe de la región ni abre portales.
- **Sala de un jefe secreto:** `arena(región + 0,25)` encima y `+ 0,75` debajo. El `region` de ese jefe lleva la fracción; donde haga falta la región entera, `Math.floor`.
- **Para probarlas:** en *Developer*, al final de la lista de jefes, *Secret rooms: chests / a ship / a portal / a boss* deja la nave delante del muro.
- **Corregido de paso:** estar encima o debajo de la sala del jefe ya no cuenta como estar dentro (`direct`, `sealed`, `stepDoors` miran también la altura).
- **Probado:** `tests/secrets.test.js` (120 regiones, muros y salas de 30 mapas, las tres naves, 12 portales, los siete jefes arriba y abajo) y fotos de cada contenido con el mapa antes y después.

## Precursor Mantis, puertas de sala, letreros y niveles de arma (0.35.0)

Todo pedido por el autor. **Los jefes los diseña él: no añadir ni cambiar mecánicas por cuenta propia.**

- **Mantis** (`rules/mantis.js`, `draw/mantis-show.js`, números en `MANTIS`, `data/bosses.js`). Ya no llama oleadas ni usa `acts.js`, `BOSSES` ni pilones. Bucle: quieta y girando hacia la nave → abre las pinzas y salen dos haces a 180° → los cierra hasta quedar paralelos, a 117 unidades (1,5 naves) → gira entera con ellos (`drift`: 40 unidades por segundo donde está la nave) → los apaga, apunta 1,6 s (los últimos 0,9 ya no corrige) → embiste hasta una pared.
  - **Choque:** tiembla toda la pantalla, el plasma recorre la pared entera, caen escombros, cae la torreta de esa pared y queda expuesta 4,5 s.
  - **Escudo:** siempre arriba salvo en ese aturdimiento o cuando no quedan torretas. Las torretas vuelven las cuatro juntas **10 s después de caer la última** (`MANTIS.again`, 0.36.1), y con ellas el escudo; mientras quede alguna en pie no vuelve ninguna.
  - **Torretas:** una por pared, abanico de 3, y un hilo de 1 px con energía que viaja hasta ella.
  - **Pinzas:** siguen siendo las piezas de `limbs.js`; `arm` y `claw` (`puppet.js`) las mueven según `f.m.open` y `f.m.reach`, y `beamsOf` calcula el haz con la misma cuenta. `f.head` es a dónde mira, `f.tilt` el giro del dibujo y `f.hull` su cuerpo girado. Solo se da la vuelta (`dir`) sin haces.
- **Puertas de la sala de los jefes** (`sealed` en `rules/doors.js`, `gates` en `draw/door-show.js`). Se cierran al entrar la nave y se abren al caer el jefe; con todos menos Bastion IX. En el Slipstream no hay sala, así que no hay puertas. Son las compuertas de Bastion (`scripts/gate.py` → `giants/gate.webp`). Van **por debajo del suelo** (la capa de suelo se repinta encima, `ground` en `view.js`) y **no sobresalen del muro** (`face` mide dónde acaba en cada región). Si la nave acabase fuera, se abren.
- **Sin letreros** (salvo el WARNING de los jefes, que pidió en la 0.45.0). El autor los quitó todos: «no son necesarios y quitan parte de la magia». `notices.js` ya solo suma totales y hace sonar. Quedan la línea de misión del HUD, los contadores y la voz del piloto (diarios y naves perdidas, en `#log`). **No volver a poner avisos sobre la partida.**
- **Niveles de arma más escalonados.** Un arma evolucionada pega ×4,9 más al 10 que al 1 (antes ×2,1): `EVO_RISE`, `data/weapons.js`. Las fusiones suben su daño un 20 % compuesto por nivel del 6 al 10 (`ranks.js`). El efecto propio de cada nave sube por escalones (`OWN_RISE.force`, `data/own.js`): el nivel 5 da un salto menor y los siguientes se notan más; las minas, bajadas de 40 a 25.
- **Probado:** `tests/mantis.test.js` (haces, hueco entre ellos con tres naves, choque contra las cuatro paredes, torretas, puertas con todos los jefes) y `own.test.js`; fotos de cada estado y de la puerta en seis regiones.

## La flota entera, rehecha (0.34.0)

- **Las 72 naves antiguas llevan ya el arte nuevo del autor** (paquete `VeilFarers-Flota-72`): siete posturas de vuelo e ilustración. Las 92 vuelan igual, y solo hay una forma de dibujarlas. Poder, progreso, condiciones y choques no cambian.
- **Es provisional (las 50 primeras, ya cambiadas en la 0.44.0):** el autor avisa de que **algunas animaciones están mal y mandará otra vez esas naves**. Para cambiarlas: `python3 -I scripts/wings.py <carpeta> <ids>` y repasar sus motores en `src/draw/ships.js`. Para muchas a la vez, partir la lista y juntar después `pieces.json`, que se escribe entero.
- **No se usó el instalador del paquete:** es para la 0.27.3 y tocaría archivos que han cambiado mucho.
- **Motores:** colocados uno a uno sobre la postura de 90° (`fire`, `back`). Las criaturas sin toberas no llevan llama (*weaver*, *boreal*, *dionaea*, *wasp*, *trench*, *titan*, *sentinel*).
- **Se pierde lo que era del dibujo viejo:** el dibujo averiado de la Vanguard, el ondular de los animales y las piezas sueltas de Legion y Breaker. Las siete posturas lo sustituyen.
- **Tamaño:** todas usan el mismo lienzo (78 unidades), así que las que eran jefes son más pequeñas que antes (la Admiral medía 104).
- **También con el arte nuevo:** el as enemigo y los escoltas (Raven y Vanguard), y las siluetas de naves por descubrir, que se ven desde arriba para que se reconozcan. El título conserva el dibujo de frente de la Vanguard.
- **Carga:** las hojas de `wings/` se traen al empezar pero no se abren hasta que se dibujan. Los recortes antiguos (`src/art/ships`) y `scripts/flagships.py` se han quitado; los originales siguen en `art/`, porque los jefes salen de ellos. Lo que gira alrededor de algunas naves está en `sheets/orbits`.

## Naves que alabean: casas, ancestros y facciones (0.28.0)

- **Encargo del autor:** está rehaciendo todas las naves para unificar el estilo («había algunas cosas que parecían de otro juego»), con animación para subir y bajar y una ilustración de presentación. Esta primera tanda **se añade**: siete casas, nueve ancestros y cuatro facciones. **La siguiente reemplazará naves antiguas** por su versión nueva.
- **Arte:** paquete `VeilFarers-Flota-Alabeo` (carpetas `vuelo/`, `menu/` y `flota.json`). `python3 -I scripts/wings.py <carpeta> [ids]` reduce las siete posturas de 320×192 a la resolución del juego (todas con el mismo ancho, 78 unidades, y el mismo pivote), les saca el relieve y la luz, y escribe `src/art/wings/<id>.webp`, `interface/ship-<id>.webp` (hangar, muelle y desbloqueo) y `interface/small-<id>.webp` (casillas). No dibuja nada. Los originales no se guardan en el repositorio.
- **Para reemplazar una nave antigua:** añadir a `IDS` de `scripts/wings.py` su nombre en el paquete y su id en el juego; ejecutar; en `src/draw/ships.js`, poner en su línea sus motores vistos desde arriba. Conserva poder, progreso y condición.
- **Vuelo** (`src/draw/view.js`): subir enseña el lomo y bajar, el vientre. En diagonal llega a 60°, y a 90° solo en vertical pura. En el visor del autor los 90° son con Mayús; aquí no hay tecla, es una decisión nuestra. Los motores se juntan al nivelarse. Todas las naves preparan ahora sus imágenes al elegirlas, no al arrancar.
- **Datos:** `src/data/houses.js`; poderes y ventajas en `src/rules/houses.js`; disparos del Slipstream en `lane-shots.js`. Los nombres son los del autor en inglés, salvo tres: Rastro es *Blood Trail*, Urdimbre es *Long Thread* y Nácar es *Reverie*, en español *Ensoñación* (autor, 30-12; ya existía *Nacre*, y hasta la 0.61.1 se llamó *Pearl Crown*, como una evolución). **Poderes, números y condiciones son propuesta: el autor los ajustará.**
- **Hazañas** (`src/rules/deeds.js`): contadores nuevos que abren naves. Se suman entre partidas: élites, cofres, armas evolucionadas, fusiones, créditos, jefes vencidos sin perder el escudo, derribos sufridos y regiones pisadas. Solo cuenta la mejor partida: enemigos seguidos sin daño en el casco, nivel y minutos. Los jefes de la fase lateral no cuentan para «sin perder el escudo».
- **Comprobado:** los 27 grupos de pruebas; en navegador, las veinte subiendo, bajando y niveladas, sus poderes, el hangar, el muelle y la pantalla de desbloqueo. **Sin comprobar:** el equilibrio de los poderes en partidas de verdad.

## Cortinilla doble y equipos lentos (0.27.3)

El autor: «va terriblemente mal, la cortinilla vuelve a cargar 2 veces».

- **Cortinilla:** el arreglo de la 0.26 no bastaba. `launch` leía el suceso `stage` y no lo quitaba, y el primer paso de la partida lo volvía a leer. Ahora se vacía (`src/main.js`). Visto en navegador con la partida desde la portada: una sola vez.
- **Bajada de calidad:** `screens/speed.js` ignoraba las imágenes de más de 0,1 s, así que un equipo por debajo de 10 por segundo se quedaba siempre en la calidad máxima. Ahora cuentan si son varias seguidas, baja de dos en dos si va muy mal, y se recuerda (`vf-aprox-quality`) para la vez siguiente.
- **Envío a la tarjeta:** se reutiliza la textura en vez de crearla en cada imagen (`send`, `draw/gl.js`).
- La 0.26.1 y la 0.27.1 cuestan lo mismo por imagen: la lentitud no viene de las naves ni de los sonidos. **Sigue sin medirse en el equipo del autor**: falta su captura de F3. Si pone que la tarjeta gráfica no está en uso, el problema es del navegador.
- **Pruebas:** `tests/speed.test.js`.

## Jefes como naves y mesa de sonidos (0.27.0)

- **Cada jefe es una nave que se gana al vencerlo; ninguna va a la deriva** (pedido del autor). Lista en `PRIZES` (`src/data/flagships.js`): 17 ya existían con el mismo dibujo que su jefe y ahora son su premio (cambia cómo se abren *cryos*, *mantis*, *prismatic*, *loco* y *orrery*, entre otras); 15 son nuevas. La del Devorador ya se abría así.
- **Las 15 nuevas** eran el arte del propio jefe, reducido; desde la 0.34.0 tienen el suyo. Nombres, números, ventajas y poderes son una propuesta: reglas en `src/rules/flagships.js`, rasgos en `traits.js`, disparo del Slipstream en `lane-shots.js`.
- **Suceso `beaten { kind }`** al caer cualquier jefe, también en la fase lateral; cuenta `beat_<kind>`. Un registro anterior conserva las naves que tenía (`BEFORE`).
- **Nave hospital (*Mercy*):** se abre al reparar 10 000 de casco entre todas las partidas (contador `healed`). Todo lo que repara pasa por `mend` (`rules/game.js`), que solo cuenta lo reparado de verdad. No cuentan el casco que se gana al ampliarlo ni volver con otra vida. **Usar siempre `mend` para curar.**
- **Pantalla de nave desbloqueada** (`src/screens/unlock.js`): para la partida, enseña la nave y sus características, y sigue con cualquier tecla, clic o botón del mando (con 0,6 s de guarda). Sale también con las naves perdidas, cuando ya se han ido volando. Espera 1,7 s tras un jefe para que se vea caer. Si hay varias, una detrás de otra.
- En la región 2 y la 15 ya no queda ninguna nave perdida: en su sitio hay núcleos.
- **Todos los efectos son grabaciones entregadas por el autor.** `src/data/sounds.json` dice qué suena en cada suceso, por capas: archivo o tomas, volumen, tono, corte, variación y espera. Encargos literales: HIT10 subida de nivel, HIT15 fin de partida, STEEL00 monedas. El resto es una propuesta hecha midiendo los archivos, sin oírlos. `art/sonidos/` guarda los que se pueden repartir sueltos (ver «Sonidos sueltos, fuera del repositorio»); al juego solo van los usados.
- **Asignados por el autor (0.27.1), no cambiarlos:** `shot`, `rattle`, `charged`, `crash`, `blast` y `block`. El cañón suena sin espera (la quitó en la 0.27.2). El límite de voces a la vez es 64 (`sound/samples.js`). El volumen y las ráfagas de `rattle` los cambió él en la 0.45.1.
- **Mesa de sonidos** (`docs/sonidos/index.html`, con doble clic): cada suceso con sus sonidos, selector, deslizadores, repetidor y pestaña de música; guarda sola y copia la lista. Enseña también los sucesos que hoy no suenan. Tras cambiar la lista, ejecutar `node scripts/sounds.mjs`. En el zip va en `sonidos/`, y el juego de esa carpeta usa lo que se esté probando (`vf-sonidos`) al recargar. Quitarlo antes de vender el juego. **Desde la 0.36.3 guarda en un archivo que el juego lee:** ver «La mesa de sonidos escribe en el juego».
- **Pruebas:** `tests/ships.test.js`, `tests/music.test.js`.

## Luces por zonas (0.26.1)
El autor, con el programa: «va a 26 frames por segundo».
- **Causa principal medida:** cada píxel recorría las 36 luces, le llegaran o no: un 70 % del dibujo. Ahora `lit` (`draw/gl.js`) parte la imagen en 16 × 9 zonas y cada una solo calcula las suyas. La imagen es idéntica píxel a píxel; con el procesador (aquí no hay tarjeta) un combate a 1920 × 1080 baja de 579 a 219 ms.
- Si el juego baja de calidad, las láminas se reducen con un filtro más barato.
- **F3** dice además cuánto se va en reglas, dibujo, panel y tarjeta. **Falta medirlo en el equipo del autor.** Si «drawing» o «card» son bajos y aun así va lento, mirar los tres lienzos 2D (`pic`) y el paso de sus láminas a la tarjeta.

## Música y sonidos (0.26.0)
Todo lo eligió el autor: *Sci-Fi Action* para los lugares, *Epic Adventure* para los jefes, Kenney para armas, escenario y menús.
- **Qué suena dónde:** `src/data/music.js` (una línea por región, fase lateral y jefe). Encargos literales: `alien-abduction` en todos los menús, `unimatrix-zero` para el Devorador, el clank de *Assault and Battery* (0:24,3) para la compuerta de Bastion IX, DSGN 16 para explosiones; el fin de partida es ahora el jingle HIT15 (0.27). El resto del reparto es una propuesta hecha midiendo los temas, sin oírlos.
- **Último minuto antes del Devorador** (`DREAD`): 60–50 s la música se apaga, 50–30 silencio, 30–10 reloj, 10–0 Unimatrix_Zero, que sigue con él. Contador grande en `#doom`. Pasar de región lo cancela. La fase lateral para la cuenta.
- **Cuándo cambia:** `src/rules/score.js`, solo reglas. **Reproductor:** `src/sound/music.js`, con elementos `<audio>` (con doble clic el navegador no deja mezclar un archivo suelto). Cada tema vuelve a empezar sobre su último acorde, en el segundo que dice `src/data/loops.json`.
- **Efectos:** ver «Jefes como naves y mesa de sonidos». Ya no queda ninguno sintetizado. Los menús tienen su propia salida: suenan también en pausa.
- **Volumen** de música y de efectos por separado en portada y pausa (0–4, el normal es 3), además de Mute.
- **Preparar archivos:** `python3 scripts/sound.py <carpeta>`; iguala el volumen y pasa a MP3 y OGG. Los originales no están en el repositorio. Licencias en `docs/licencias/`: la música se puede vender dentro del juego, no suelta, y no se puede usar para entrenar IA.
- **Cortinilla, una sola vez:** al empezar y al cambiar de región se cierra y abre sobre la ilustración, y esta se funde con el juego. Antes saltaba dos veces.
- **Pruebas:** `tests/music.test.js`. En `ends-*` se aparta al Devorador, porque ahí se prueban los jefes: en Precursor Forge el piloto automático tarda 18 minutos y ya no llegaba. En navegador con doble clic y en Electron se comprobó que suena cada tema a su hora.

## Los jefes se descubren jugando (0.25.4)

- **Nada explica cómo se vence a un jefe** (salvo la flecha verde de The Bastion, pedida en la 0.45.0) (pedido del autor: «quiero que el jugador lo descubra, no quiero railrolear todo»). Fuera la línea bajo la barra del jefe (`bosscue`, `tell`, `f.say`), los rótulos con instrucciones, también los del Devorador, los avisos de cambio de fase y las flechas verdes del hueco del Bastion. Quedan nombres, número de fase y consecuencias. Lo vigila `tests/style.test.js`. No volver a añadirlos: la pista ha de ser visual o sonora.
- **Quién diseña los jefes.** El autor los va a afinar uno a uno, a mano, a medida que los pruebe. No proponer ni cambiar mecánicas por iniciativa propia: aplicar lo que indique, literalmente.
- **Bastion IX en el lore** (idea del autor): un robot de seguridad averiado. Escanea la nave, no la reconoce, cierra de golpe, y el fallo le hace repetir la verificación en bucle. No se cuenta con texto en el juego.

## Bastion IX legible y las insignias en movimiento (0.25.3)

Pedido por el autor tras probar la 0.25.2. Dijo también que **la dificultad está ya más o menos donde la buscaba** («es difícil pero no desquiciante»): no moverla sin que lo pida.

- **Quieto con las compuertas abiertas**, él y el hueco (`m.still`, `brace` en `data/rigs.js`), para que pueda entrar una nave lenta.
- **Luz verde de proyector** mientras se le puede dañar: cono desde el reactor hasta las planchas y recuadro entre ellas, con líneas que lo recorren (`scan` en `draw/rig-show.js`). A falta de 1,2 s pasa al rojo de siempre.
- **El reactor se abre y se enciende**: sus placas y su aro, cortados del dibujo del autor, se separan del centro (`split`, `opened`). Sin dibujos nuevos.
- **Cierre de golpe** (`shutting` en `rules/rigs.js`): suben 13 px en 0,3 s, caen en 0,1 s y rebotan 2 y 1 px. Suceso `slam`: chispas incandescentes que caen, temblor y sonido (desde la 0.26.0 el suceso es `clank`: `slam` estaba repetido y sonaba el de la Queen).
- **Insignias de la fase lateral**: la mitad de grandes (34 px), giran y van despacio por la pantalla rebotando en bordes y muros (`ROAM`, `roam`). A los 26 s se van por la izquierda; antes se quedaban atrás. La nave sigue atrayendo las que le sirven.
- Pruebas nuevas en `tests/inside.test.js` y `tests/lane.test.js`.

## Fase lateral: insignias, un arma y un misil (0.25.0)

Pedido del autor tras probar la 0.24. **Sustituye a lo que diga la sección 0.24** sobre armas que guardan nivel, misiles a la vez, arma principal y cápsulas.

- **Solo dispara lo que recoges.** El arma principal de la partida ya no va a la fase lateral: disparaba a la vez con su nivel, y por eso «parecía al máximo nivel ya de empezar». Siguen las mejoras pasivas, el poder y el disparo cargado de cada nave.
- **Un arma y un tipo de misil.** Coger otro distinto borra el anterior y empieza en nivel 1 (`take`, `swaps` en `rules/lane-arsenal.js`).
- **El nivel 1 es flojo, lento y estrecho**, y crece con cada insignia: cadencia, daño, tamaño (`size`) y arco en `data/lane-arsenal.js`.
- **Cambian de tipo cada 4,5 s** (antes 1,6). El reloj de la insignia (`clock`) se para cuando la nave está cerca, y la que te haría perder lo que llevas **no se pega a la nave** (mío, para que no se cambie sin querer).
- **Insignias del autor** (`art/insignias`, `scripts/badges.py`, `draw/badges.js`): azul para disparos, **rojo para misiles** (en su lámina venían en verde; pidió rojo por escrito, se recolorean) y oro para ayudas. Con reflejo que cruza el metal y brillo que respira, en el escenario y en el marcador.
- **Cortinilla de iris del autor** (`art/diafragma`, `screens/iris.js`, `screens/curtain.js`): su dibujo y sus tiempos (0,78 s, 0,18 s, 0,69 s). Sustituye a las dos chapas. Con «reducir movimiento», un fundido.
- **Medido:** el piloto de la fase lateral no veía el rayo de aviso de las torretas ni las prensas; ahora sí. Con media partida de mejoras termina 3 de 6 antes de los 420 s que se le dan, dos más seguían vivas y una perdió las tres naves. La dureza de los enemigos es la de la 0.24. Quien no cambia de arma llega al nivel 6 a 8.

## Barras de carga: tubos de plasma (0.24.1)

El autor: «los indicadores de carga no me gustan, vamos a cambiarlos», y pasó su paquete *Plasma*. Puesto tal cual, sin rediseñarlo: `src/screens/plasma.js` es su dibujo (original en `art/plasma/`) sobre el metal que ya tenían los botones, y su CSS está en `hud.css`. **Azul:** el poder de la nave, dorado con rayos al llenarse. **Violeta:** el disparo que se mantiene pulsado. Sustituye al brillo de la 0.18.0. Lee el ancho que `hud.js` da a la `b` del botón; no toca reglas ni controles. Comprobado en navegador: vacías, a medias y llena la del poder, y la violeta manteniendo Espacio.

Las partidas largas de `routes.test.js` están ahora en `ends-1/2/3.test.js`, para que corran a la vez.

## Segunda calibración (0.24)

Pedido del autor tras jugar la 0.23: «los enemigos son demasiado débiles, mueren siempre del primer impacto, han de ganar potencia con el tiempo (es una carrera de optimización para sobrevivir)».

- **Vida de los enemigos:** `RISE.hp` empieza en 2,1 veces la suya (antes 1) y crece más rápido, sobre todo desde el minuto 15–20; más campeones y jefes más duros cuanto más lejos. **Depende solo del reloj, no de tu arsenal:** quien optimiza mejor gana ventaja. No poner nada que se adapte al jugador, **salvo en los jefes** (0.36.2, pedido por el autor).
- **Choques:** «no recibo daño de los choques». Tenía razón: empujar contra un muro solo contaba la primera vez y en Hard se lo comía el escudo. Ahora cada medio segundo de roce quita 0,5 % (Normal) o 10 % **directo al casco** (Hard), en el mapa y en la fase lateral, pendientes incluidas; con número rojo, sonido y temblor (`WALL`, `crash`, `scrape`).
- **El casco se resiente con el escudo puesto:** un 25 % de cada golpe pasa (`LEAK`), y nunca mata. El blindaje no quita más del 65 % de un golpe (`PLATED`). En la fase lateral no: allí el escudo para el golpe entero.
- El + 50 % de daño cuenta también contra convoyes y repetidores. La velocidad en la fase lateral quedó en la mitad justa (89; antes de la 0.23, 178); desde la 0.49.1, 116.
- **Objetos de la fase lateral** (`src/data/lane-arsenal.js`, `src/rules/lane-arsenal.js`), todos de nivel 1 a 10 cogiendo el mismo. Sustituyen a la escalera de cápsulas y a los *options*.
  - *Armas, una a la vez* (las otras guardan su nivel): abierto (de 3 a 9 disparos, más arco y daño), concentrado (daño y rapidez) y láser (atraviesa toda la pantalla, terreno incluido, y da a todos a la vez; en el 10 es continuo mientras se dispara o se carga).
  - *Misiles, todos a la vez y cada uno con su cadencia:* de superficie (siguen el terreno; el primero al suelo, el segundo al techo…), teledirigidos y atómico (cada 8 a 4,5 s; también apaga los disparos).
  - *Ayudas:* casco +35 %, escudo entero, y velocidad para esa fase (hasta 5).
  - ***Cambiado en la 0.25.0:*** *un arma y un misil, empezando de cero al cambiar; giran cada 4,5 s.*
  - Mías: la cápsula de arma o de misil **cambia de tipo cada 1,6 s** hasta que te acercas, para poder elegir; el orden de lo que sale (`BAG`); que baste con derribar el 60 % de un escuadrón; y que perder una nave quite un tercio de los niveles.
  - Los enemigos de la fase aguantan de 1,4 veces al principio a 4,2 al final (`LANE.tough`); los jefes, 1,6.
- **The Hive Queen:** nunca recibió daño con abejas vivas (comprobado), pero entraba descubierta y se la podía herir antes de la primera oleada. Ahora **llega con la cúpula y sus abejas**, salen más (12, 14 y 16) y la ventana para herirla baja de 11 a 7 s.
- **Cortinilla** (`src/screens/curtain.js`; *desde la 0.25.0 es el iris del autor*) entre pantallas: dos planchas del metal de los menús con filo de oro viejo. Al empezar, al llegar a una región, al acabar y entre portada, hangar, taller y colección. El juego espera mientras se mueve.
- **Mecánicas de los 32 jefes:** propuestas en `docs/propuestas/mecanicas-de-jefes.md`. **Hechas la 1, 11, 13, 16 y 28 (0.25.0). El resto, solo descritas; no hacer ninguna sin su sí.**
- **Medido** con el piloto automático, inmortal y con medio taller: de 3–5 golpes por enemigo en la segunda mitad a 4–10; muertos al primer golpe, de 25–55 % a 5–28 %. Fase lateral: sin mejoras 1 de 8, a media partida 2 de 5, a tope 3 de 5. Partidas: sin taller muere siempre en la primera región; con medio taller 0 de 3; con el taller entero, 1 de 3 (antes, 2 de 2). Las pruebas `pilot` y `routes` se han ajustado a eso: la victoria se comprueba con el taller entero, y la forja tiene más tiempo.
- **Comprobado:** los 21 grupos de pruebas; en navegador, las armas a varios niveles, las cápsulas, la explosión atómica, el choque con su número y la cortinilla. Sin probar en una GPU real, con mando físico ni de oído.

## Calibración (0.23)

Pedida por el autor punto por punto. Entre paréntesis, dónde se ajusta.

- **Velocidad de la nave:** 108 en el mapa (`SPEED`, `rules/game.js`) y 116 en la fase lateral (`LANE.speed`, `data/lane.js`). Es la mitad que pidió en la 0.23 (83 y 89) más el 30 % que pidió en la 0.49.1: «aumentar la velocidad inicial un 30 %».
  - Es la base de todas las naves, en todos los modos: cada una conserva su carácter y las mejoras se suman encima como antes, así que también al final se va un 30 % más rápido. El avance lento al soltar los mandos (`CRUISE`, 27) sigue igual.
  - **Los jefes no se han tocado,** pero su reloj sigue a la nave (regla «duro pero justo», `FAIR`): con la nave corriente recién salida van ya a su ritmo entero (antes, al 83 % en el mapa y al 81 % en la fase lateral). Solo se frenan con naves lentas. Las trampas, igual.
  - Enemigos, balas y cápsulas de velocidad (+14) no cambian.
- **Naves con carácter** (`src/data/traits.js`): velocidad, celdas de escudo, blindaje, pantalla contra balas (`screen`), recuperación (`mend`) y arma evolucionada de salida (`evolved`). *USC Bulwark* es la más lenta (62 %) y su escudo es el más grande y desvía el 65 % de cada bala; *Pink Bolt*, la más rápida (150 %). Siete salen con un arma ya evolucionada. El hangar lo enseña con cuatro barras y etiquetas.
- **Experiencia:** cada nivel pide el doble (`needFor`).
- **Daño enemigo +50 %** (`BLOW` en `data/enemies.js`). No se aplica a la escolta ni a los repetidores de las misiones, que no son la nave.
- **Escudo:** ya no son golpes contados, son puntos (`CELL` = 26 por celda). Un impacto gasta los que valga, y solo lo que sobra llega al casco. Se rellena con el tiempo.
- **Ritmo (`PACING`):** al principio vienen menos, más despacio y disparan menos; crece con la amenaza hasta la 15.
- **Reaper a los 18 minutos** en una región (`LATE`), antes 13: con la mitad de velocidad no daba tiempo. Es idea mía. Sigue en 18 con la velocidad de la 0.49.1.
- **Muros (`WALL` en `data/lane.js`):** en Normal, 0,5 % del casco y empujón hacia atrás; en Hard, 10 %. También en la fase lateral. Sustituye al 5 % de Hard.
- **Fase lateral:** casco entero al entrar. El **escudo aguanta un golpe de lo que sea y vuelve a los 2 minutos** (en el marcador se ve llenarse su barra). Después, cada golpe quita parte del casco: menor 1/4, normal 1/3, fuerte (láseres y jefes) 1/2 (`LANE.hit`). Sin casco se pierde una de las tres naves. Sustituye a «un golpe es una nave» y a la *Force*.
- **La nave entra en la fase lateral con lo suyo:** «cuando entras en la fase lateral mantienes algunas de las mejoras pasivas como daño, escudos, armadura, etc., y el disparo principal y el poder de la nave que llevas». Sustituye a «el arsenal duerme», que ahora solo vale para el resto de armas. Números en `LANE.aboard`; reglas en `worth`, `struck` y `sleep` de `src/rules/lane.js` y en `stepAboard` de `game.js`.
  - *Disparo principal:* el arma de salida de la nave, con su nivel y su evolución, dispara a la vez que el cañón de la fase. Las que giran alrededor (perlas, campo) no paran.
  - *Poder de la nave:* se carga con las bajas y tiene **su propio botón** (X o Mayús; X o RT en el mando; el botón pequeño en pantalla), aparte del disparo cargado. Lo que está anclado al suelo no se deja arrastrar.
  - *Pasivas:* daño y crítico, cadencia, velocidad, reparación, casco y blindaje (quitan parte de cada golpe, hasta un 40 %) y escudos (cada dos celdas de más, un golpe más, hasta tres, y vuelve antes: hasta 36 s). El daño va suavizado (`soft`) para que una nave muy mejorada no barra la fase. Cuánto pesa cada cosa es decisión mía.
- **Disparo (fase lateral):** Intro, Espacio o A dispara; mantenerlo carga el especial, distinto en cada nave (`src/data/lane-shots.js`, reglas en `src/rules/lane-shots.js`).
- **Reset progress**, en la portada: borra naves, taller, núcleos, misiones, marcas y, desde la 0.72.0, **la historia** (la partida guardada, a quién llevas y los nombres; el autor: «reseting does not reset the story»), con confirmación. Quedan el idioma, el volumen, el mando y la imagen. **Es provisional**: el autor dirá cuándo quitarlo (`wipeask`/`wipe` en `main.js`, `title.js`, `log.wipe`).

## Dirección de arte (0.21)

**Decisión del autor (24-12): la referencia son veilfarers.com y `veilfarerscharcreator`.** La mesa virtual y El secreto del Prosperity quedan fuera. El texto está en `docs/direccion-arte/DIRECCION.md` y se configura en `docs/direccion-arte/index.html`: *Identidad* (qué toma Survivors de la web, probado sobre los menús de verdad), *Pilares*, *Decisiones* y *Regiones*. **Falta que devuelva sus elecciones** (*Copiar para el chat*); luego hay que pasar los colores de región a `src/data/style.js`, y las respuestas a `DIRECCION.md`.

- **Interfaz (0.21.1, decidido):** «Mi kit con oro viejo». `src/styles/brand.css` va el último y pone los colores de la web sobre el kit metálico, en menús y HUD. El amarillo de seis piezas del kit se ha pasado a oro viejo con `scripts/gild.py` (solo el tono; originales en `art/`). No toca las ofertas ni los colores con significado (vida, escudo, *Fear*, peligro). 
- **Letra (0.21.2, decidido):** «Cinzel en títulos». Regiones, jefes, naves y títulos de pantalla en Cinzel; botones principales en Michroma; texto en Smooch Sans (`base.css`, `font.css`). Sustituye a «Michroma en títulos».

- `index.html#ui` abre el juego para esa página: recibe pantalla y estilos por `postMessage` (final de `src/main.js`).
- La web se ha visto desde el código de su repositorio; veilfarers.com no es accesible desde la sesión.
- **`src/data/style.js`** manda: dos colores por región, quién se tiñe (`foes`, `props`) y la luz de muros y fondo (`wall`, `paint`, `sky`). **Decidido (0.21.3):** «Apagar los muros»; los valores por región están en `DIRECCION.md`.
- **Dirección de arte cerrada (0.22.1):** no cambiarla sin que el autor lo pida. Ahora prueba el juego; lo siguiente depende de lo que cuente.
- **Logo (0.22.1, decidido):** el blanco de las portadas. `scripts/logo.py` parte de `art/marca/logo-blanco.webp`, le quita «Chronicles of the Silence» y escribe `src/art/interface/logo.png`. Sustituye al de la Λ azul.
- **Ilustraciones (0.22.0, decidido: «Usar ilustraciones»):** `src/data/scenes.js` (qué región usa pintura de la web y cuánto dura), `src/screens/arrival.js` (llegada a una región: la partida espera 2,8 s; la salta cualquier botón que no sea una dirección) y `src/styles/scenes.css` (menús y finales). `src/art/interface/paint-*.webp` son copias de las pinturas de la web. En `main.js`, `coming` guarda la región a la que se llega: si antes hay subida de nivel, la ilustración espera. El cartel de después solo dice la misión.
- **Borde de luz de la nave (0.21.5, decidido):** «me gusta el borde para todas las naves». `src/draw/rim.js`, en todas las naves del jugador y todas las regiones. No lo llevan ni el modo fantasma ni el señuelo.
- `src/draw/dye.js` tiñe luz por luz. `S.wake` cambia de colores al entrar en una región; cada dibujo se tiñe la primera vez que se pide.
- **Decorado:** una región solo usa las listas de su material (`FLOOR`, `CEILING` en `world.js`), también sobre estructuras de otro. Fuera del juego: antorcha, pasarela, raíces, cristales con base, antorcha azul, obelisco, géiser violeta, tumor, puesta, dientes y tentáculos.
- **Enemigos:** se han ido los que no encajaban y se ha repartido su peso. La vida media por enemigo queda a menos de un 10 % de la anterior en todas las regiones. *Gunner* no sale en ningún sitio; lo sustituyen *Dread* y *Walker*. En el jardín, *Swarmer*, *Behemoth* y *Brooder* en verde ocupan el lugar de la flota.
- **Diferencias con lo propuesto:** en Eclipse Temple, la torreta de techo, el barril, *Shardling*, *Iris* y *Geode* se quedan o entran teñidos de mármol y oro, porque quitarlo todo dejaba cuatro enemigos y ninguna defensa de techo. También se tiñen Blade, Golem y Brooder donde estaban rodeados de piezas teñidas.
- `index.html#art` abre el juego como escaparate (`src/screens/studio.js`): sin menús y sin guardar nada; recibe región y colores por `postMessage`. `node scripts/style-page.mjs` rehace los datos de la página; las preguntas están en `questions.mjs`.
- `tests/style.test.js` vigila que no se cuele decorado de otra región ni un visitante sin teñir.

## Revisión de arte (0.20.3)

**Página para el autor:** `docs/revision-arte/index.html`, con doble clic. Una hoja por región (16), más objetos y naves: una pantalla real, y cada pieza a su tamaño en el juego (pantalla de 1920, zoom *Far*) sobre el fondo de su región. En cada pieza se decide *Encaja*, *Quitar de aquí*, *Teñir* o *Cambiar dibujo* (este último, por otra pieza que ya exista: no se crean dibujos). Mi propuesta sale con borde discontinuo y su motivo, y no cuenta hasta que se acepta. Se guarda en el navegador; se entrega con *Copiar para el chat* o *Guardar archivo*. **El autor aceptó todas las propuestas (24-12) y están aplicadas en la 0.21.** No incluye jefes ni la fase lateral. La página se queda como foto de la 0.20.3.

- `opinion.js` son las propuestas y el resumen por región; `data.js` e `img/` los escribe `node scripts/review.mjs` a partir de `game/` (compilar antes). `node scripts/review.mjs scenes 0 1` rehace las pantallas; `scenes 0 3`, `1 3` y `2 3` a la vez va más rápido. Después hay que repetir la orden sin `scenes`.
- El mismo dibujo en tres tamaños (`p07_1`, `p07_1s`, `p07_1h`) es una sola pieza en la revisión.
- Si se quitan enemigos de una región hay que repartir su peso en `mix` para no bajar la cantidad de enemigos: el autor quiere las oleadas como están.

**Cristales huecos, arreglado.** Desde la 0.7, el recorte tomaba el cristal translúcido por luz y dejaba la pieza vacía: cubo azul invisible, y Krill, Brood, Golem, mina y pilar de cristal, carámbanos, púas y los satélites de Prism y Vanguard casi sin cuerpo. `CLEAR` en `scripts/cut.py` recorta esas piezas por todo lo que se distingue del fondo. Mismos originales, nada pintado. `crumbs` quita además los restos de piezas vecinas que quedaban en los bordes (Bomber, Layer, rocas, huesos).

**Cuidado con `python3 scripts/cut.py` sin argumentos:** antes borraba de `pieces.json` las fichas de los jefes por piezas y devolvía Titan y Sentinel antiguos a las hojas. Ahora conserva lo que no hace él.

## Jefes despiezados (0.19)

- `src/draw/limbs.js`: cómo se corta cada lámina de `src/art/giants/` (contorno, bisagra, de qué pieza cuelga y cómo se mueve) y a qué ancho se dibuja (`GIANTS`, entre 340 y 445 unidades, el de las láminas del autor). `src/draw/puppet.js` corta y mueve; `giants.js` trae la lámina al llegar a su región y guarda tres como mucho.
- **Cuelgue de la pestaña, arreglado (0.19.2).** Lo encontró el autor en el ataque de tres bandas (`prism`, el jefe Quartz), y afectaba a todos los rayos de jefe (`g.rays`). `energy.beam` pega su imagen a lo largo del rayo en pasos proporcionales al grosor; en el fotograma en que nacía, el grosor era de 1e-15 y el bucle no acababa. Ahora un rayo de menos de 0,4 no se dibuja. Lo vigila `tests/energy.test.js`. Regla: ningún bucle de dibujo con un paso que pueda llegar a cero.
- **Escudo de los jefes: una cúpula (0.19.1).** El autor rechazó dos versiones, el óvalo (0.18) y la energía pegada a la silueta (0.19.0: «es muy feo»), y pasó ejemplos: una cúpula curva entre el jefe y el ataque, con el borde delantero brillante, casi transparente por detrás, celdas en perspectiva que se encienden donde pega el disparo, motas de luz y chispas. **No volver a contornos ni a óvalos.** Reglas en `src/rules/ward.js` (la cúpula gira hacia la nave y los disparos se rompen en su borde; los que van hacia una pieza que la sostiene, pasan), medidas en `DOME` (`src/data/bosses.js`), dibujo en `src/draw/ward-show.js`. Azul si está protegido y verde si devuelve los disparos. Se abre desde el centro y, al caer, se rompe en pedazos.
- En reposo, las piezas juntas son la lámina del autor, píxel a píxel. No hay nada pintado.
- Pistones: `cylinder` y `rod`. La camisa va anclada al cuerpo y el vástago al brazo, y los dos se vuelven a apuntar en cada imagen. `aim`: el cañón sigue a la nave.
- Goliath son tres cascos del autor que flotan juntos, y el Heart une corazón, vasos y nido: sus láminas sueltas eran pequeñas.
- **Cambian de cuerpo** porque el anterior solo era grande si se ampliaba. De nombre: *Precursor Mantis* (antes Precursor Rift Titan), *The Glacier Lance* (The Observatory), *The Ouroboros* (The Orrery), *The Hive Queen* (The Mandible) y *The Lurker* (The Shellback). Los identificadores del código no cambian.

## Jefes por piezas (0.20)

Los once jefes de *VeilFarers-Bosses-v4*. Originales y claves en `art/jefes/`; `python3 scripts/rigs.py [ids]` los recorta a `src/art/giants/rig-<id>.webp` y escribe `src/data/rig-frames.js`. Números en `src/data/rigs.js` (`MODULAR`), reglas en `src/rules/rigs.js` (una función por jefe, en `THINK`) y dibujo en `src/draw/rig-show.js`. Las piezas nunca pasan de media unidad por píxel. Del Almirante, el ZIP traía una versión antigua del casco: se usan las piezas del HTML.

Salen en su región 7 de cada 10 veces; el resto, los de antes. *Data Vault* y *The Maw* siguen con los suyos. **El cuerpo para todos los disparos**: solo se les hiere donde y cuando dice su regla.

| Jefe (id) | Región | Cómo se le vence | Castigo |
|---|---|---|---|
| Bastion IX | Threshold | El reactor, con las compuertas abiertas y la nave entre ellas (desde fuera, 5 %) | Lo aplastan al cerrarse |
| Quebranta | Belt | Roca que se parte en dos, y otra vez; los trozos pequeños se vuelven a juntar | Choque |
| Systole (`sistole`) | Star-Eater | El cristal de la frente, tras sobrevivir a su ataque | Mordisco; rayo de barrido |
| Vespera | Veil Storm | La polilla del cristal redondo, entre tres | Los disparos al reflejo vuelven |
| The Red Admiral (`almirante`) | Graveyard | Limpiar un brazo entero y dar al sitio del que nace | Las garras |
| Boreal | Hollow | Solo le hiere el hielo que cae del techo | Mordisco |
| Caldera | Forge | La vértebra encendida, de la cola a la cabeza | Llamarada |
| Dionaea | Garden | Tres flores dormidas a la vez | Dentellada |
| The Wasp Queen (`vespa`) | Hive | Las obreras que la alimentan | Aguijón |
| The Trench (`fosa`) | Reef | Fase 1: su señuelo, contra la corriente. Fases 2 y 3: matar sus medusas, entrar cuando abre la boca, romper el órgano y golpear el señuelo mientras está noqueada | Se traga la nave: hay que salir de su estómago |
| Meridian | Temple | Los sellos de los dos brazos y luego el núcleo | Agarra y aplasta |

- **Systole, como lo pidió el autor:** cuelga de cadenas que cruzan suelo y techo y se salen de la pantalla, y de otras más pequeñas y en sombra que se hunden en la pared. Alterna el mordisco con el rayo: la luz corre por los nudos hasta la boca, caen escombros que forman un refugio con entrada que hay que romper (los del aliento, `shelter` y `debris` en `acts.js`), y el rayo barre 180° del suelo al techo. Dentro del refugio no alcanza; fuera quita el 55 %. En la última fase vuelve. El rayo **nace en la garganta, en una capa por debajo de la cabeza** (las piezas de la cabeza se recortan de la capa de luz), y es enorme: 132 unidades de ancho para el daño. Nadie puede ponerse detrás.
- **The Red Admiral, como lo pidió el autor:** va creando brazos y los alarga tramo a tramo (`yard`: cuántos a la vez, cada cuánto, tope de tramos) hasta alcanzar la nave. Se cortan desde la garra hacia el casco; dispararles frena su crecimiento. Limpio uno entero, su punto de creación queda abierto 6 s y es lo único que quita vida. Unos nacen detrás del casco (en sombra cerca de él, encendidos en la punta) y otros delante, para dar profundidad.
- **`maul(g, parte, por)`** en `game.js`: el golpe de una mecánica. Gasta un escudo y aun así quita el 60 % de lo suyo; la pausa tras un golpe pequeño no lo evita, y no da dos en 1,5 s. En los jefes de antes lo usan los rayos que giran (30 %), las embestidas (35 %) y el aliento (55 %).
- **Ya no se salta la mecánica a golpes:** si un jefe de antes pierde el 16 % de su vida desde su último ataque (`FIGHT.toll`), empieza el siguiente en el acto.
- **Duración**, con cuatro armas al 5 y un piloto que no esquiva: entre 30 y 96 s (Systole, el más largo). Antes, de 17 a 39.

## The Slipstream (0.20)

Datos en `src/data/lane.js` (números, guion, `THEMES`, jefes), siluetas en `lane-masks.js` y `lane-solid.js` y ejes de las torretas en `lane-rigs.js` (generados), mapa en `src/rules/lane-map.js`, reglas en `lane.js`, `lane-machines.js` y `lane-bosses.js`, dibujo en `src/draw/lane-show.js`. Ocupa una franja propia al final del mapa (`LANE_X`).

- **Cómo se entra:** un tercer portal, en el centro, tras la primera región y después cada tres (`DRIFT` en `routes.js`). Es opcional y no cuenta como paso; los relojes se paran dentro.
- **Cómo se juega:** la pantalla avanza sola y mide justo del techo al suelo. Se conservan el arma principal, el poder y las pasivas; el resto del arsenal duerme y vuelve intacto. Se monta otro con objetos, ver «Segunda calibración (0.24)».
- **Tres naves (0.23.0):** escudo de un golpe y casco por partes, ver «Calibración (0.23)». Al perder una nave se pierde un tercio de los niveles y la siguiente entra por la izquierda con unos segundos a salvo.
- **Sin naves, la corriente te suelta:** la partida sigue en el primer camino, con la mitad del casco como mucho y sin premio. No se puede morir dentro.
- **Premio:** *Elite Arsenal*, a elegir una de tres armas ya evolucionadas, de cualquier Mark, que no ocupa hueco; y si no se pierde ninguna nave, una de las naves perdidas que falten (núcleos, si no falta ninguna).
- **Ritmo:** avanza a 48 por segundo; antes, a 60. Los relojes de enemigos, jefes y viento van más despacio (`LANE.pace`).
- **Escenario (0.18.0):** módulos del paquete *VeilFarers-Modulos*: 12 de techo y 12 de suelo por entorno, de 200 × 210 unidades, que encajan en cualquier orden. `buildLane` los combina y siempre deja al menos 165 unidades de paso (`MODULE.room`). Su silueta real es la que choca (celdas de 5 unidades). Solo el escenario en curso está en memoria; en el juego terminado cada uno es un archivo (`game/art/stages/NN.js`, 2–3 MB) que se pide al abrirse el portal.

| Escenario | Entorno | Lo que lo distingue | Jefe y su ataque propio |
|---|---|---|---|
| Drowned Docks | 01 | Desguace orbital (0.51.0 y 0.53.0, secciones propias): ganchos, electroimanes, balas de chatarra | The Harvester (compuertas y embestida) |
| The Undermine | 02 | La forja en ocre (0.63.0): espinas de roca, ruedas, sierras, boquillas; lava y polvo | The Old Shaft (escupe rocas) |
| The Gullet | 03 | La *Garganta* del autor (0.66.0, sección propia): órganos que se balancean, isla, bocas de dientes y tentáculos; su torreta tiene un ojo que mira y parpadea | Systole, ante el corazón (abanico de sangre) |
| The Craw | 03 (`craw`) | Las mismas piezas en otro orden (0.66.0) | The Gorger (aspira) |
| Sea of Glass | 04 | El desierto de cristal del autor (0.76.0): cristales que devuelven los disparos | The Reliquary (dos rostros y un cristal vivo) |
| The Hollow Choir | choir | El mismo desierto, de la noche al día (0.76.0; hasta entonces, el hielo en violeta) | The Oracle (espiral de luz) |
| Glacier Throat | 05 | Falla glacial (0.53.0, sección propia): carámbanos que cuelgan, caen y cierran el paso, sierras | The Glacier Lance (saca torretas) |
| Solar Forge | 06 | Forja solar (0.53.0, sección propia): boquillas de fuego, espinas y tentáculos de lava, lenguas de fuego | The Crucible (llamaradas) |
| The Overgrowth | 07 | Jardín orbital (0.54.0, sección propia): bocas, ruedas de espinas, zarzas | The Nightbloom (aspira) |
| The Eclipse Way (antes *Sunken Procession*) | 08 | Avenida al aire libre y sala del templo (0.50.0, sección propia): columnas, monumentos, sierras | The Ouroboros (cruzar el hueco del anillo) |
| Amber Combs | 09 | Colmena de ámbar (0.51.0, sección propia): tentáculos (0.37.0), muros de panal, abejas | The Hive Queen (rayos, abejas y miel) |
| Cold Storage | 10 | Archivo criogénico (0.54.0): sierras, pistones, pinzas, placas, rayos | The Archivist (saca torretas) |
| Hydros Prime | 11 | Arrecife abisal (0.54.0): morenas, estrellas, púas, muros de coral; corrientes (0.55.0) | The Leviathan (0.55.0, sección propia) |
| Abyssal Trench | 11 (`trench`) | El mismo arrecife, sin corrientes (0.57.0) | The Lurker (espiral de luz) |
| Red Wake | 12 | Pecio partido (0.54.0): brazos, sierras, arietes, cuchillas, rayos, muros de casco | The Last Engine (aspira) |
| The Zenith | 13 | La ciudad del cielo del autor (0.68.0, sección propia): edificios a la mitad de su tamaño y trenes que cruzan la pantalla con aviso | Iron Goliath, provisional (saca torretas) |

- **Máquinas** (`src/rules/lane-machines.js`; números en `AIMER`, `PISTON`, `SERPENT`, `PRESS`; cuántas, en `MACHINES` y en `has` de cada escenario):
  - *Torreta articulada:* sigue a la nave, marca su línea, **deja de girar** y dispara. Se destruye. Su haz es `energy.beam`, el del juego: el autor dijo que la animación por partículas del ejemplo era orientativa, no copiarla.
  - *Sierra*, *pistón* (el suelo brilla antes) y *serpiente* (busca a la nave; solo se hiere su cabeza): se destruyen.
  - *Compuerta:* dos columnas con una sierra en cada punta y un hueco que sube y baja. No se rompe y siempre deja paso.
  - *Muro de bloques* de 2 × 2 casillas con los 47 bordes del autor: se abre a tiros. *Islas* flotantes: chocan.
  - *Núcleo:* repara un 12 % y llena el cañón de onda. *Portal:* 3,5 s de protección, cañón lleno y 10 créditos.
- **The Hive Queen (0.23.0; `src/rules/lane-queen.js`, números en `QUEEN`, dibujo en `src/draw/queen-show.js`):** carga sus ojos y dispara dos rayos por la línea que ha marcado. Cada cierto tiempo salen abejas de sus panales: mientras viva una, la cúpula la hace invulnerable, y golpea el techo para que caiga miel. Muertas todas, 11 s para herirla. Al cambiar de fase suelta otra oleada. **La 0.31.0 cambia las abejas, el golpe al techo y la carga** (sección propia más arriba).
  - *Abejas:* las cuatro del paquete *Abejas* del autor (`art/abejas/`, cuatro poses a 50 ms), 9 en la primera fase y una más en cada una. «Con abejas me refería a los insectos (hay varios tipos)». El carácter de cada una es mío (`QUEEN.breeds`): la obrera es la normal, la exploradora rápida y frágil, la guardiana dura, apunta y embiste, y la recolectora lenta y suelta una gota de miel al morir. The Wasp Queen sigue con sus obreras.
  - *Miel:* arte y reglas del paquete *Lluvia de miel* del autor (`art/miel/`, `scripts/honey.py`): seis gotas y 24 trozos por golpe, una siempre sobre la nave. **No quita vida:** deja la nave al 30 % de velocidad 2,5 s; otra gota reinicia el tiempo, no lo multiplica.
- **Los otros diez jefes (0.19.0; `GUARDIAN`)** son naves grandes que llenan la pantalla: solo se les hiere en su punto de luz, y solo abierto. Se van por el borde derecho y vuelven a otra altura. Desde la segunda fase ponen piezas delante. Sustituyen a los que salían del suelo y del techo, que estaban ampliados.
- **Nitidez (0.19.0):** a 1080 líneas los módulos se ven a su tamaño real (`LANE.half` 17) y los fondos no se amplían nunca.
- **Arte:** `python3 -I scripts/modules.py <carpeta del paquete Modulos>` (módulos, siluetas y torretas) y `python3 scripts/titan_arms.py` (los tentáculos, de `art/sheets/titan-fases.webp`). Ninguno pinta nada. Los tramos enteros de la 0.17.0 y sus scripts ya no están.
- Son decisiones mías: que sea opcional, cada cuánto sale y los nombres.

## Jefes (0.17)

Reglas en `src/rules/weakness.js`, números en `WEAK` (`src/data/enemies.js`), dibujo en `src/draw/boss-show.js`. El texto sobre la barra de vida dice qué hacer. Un golpe no puede pasar de una fase a la siguiente.

| Jefe | Mecánica |
|---|---|
| Precursor Mantis (`kryx`) | Rediseñada por el autor en la 0.35.0 (ver su sección): haces, embestida y cuatro torretas |
| Goliath | Blindado por delante (×0,25), por detrás ×0,8; de verdad, desde dentro de su hangar |
| Colossus | Placas en órbita; la chatarra que le llega lo cura |
| Kraken | Tentáculos que hay que cortar |
| Titan | Las costillas se abren a ratos; el núcleo, solo desde dentro del pecho |
| Quartz | Reflejos alrededor de la nave |
| Sentinel | Si no se rompe su ancla en 8 s, vuelve atrás y recupera la vida |
| Engine | Esferas que lo alimentan; al caer queda expuesto 9 s |
| Heart | Arterias que lo curan |

**Ataques y oleadas (0.17):** datos en `src/data/bosses.js`, reglas en `src/rules/acts.js`, dibujo en `src/draw/acts-show.js`. Cada jefe alterna sus disparos con ataques con nombre (`acts`, dos o más por fase) y llama a sus propias oleadas (`wave`). El Kraken y los demás no deben usar `f.act` para otra cosa: es el ataque en curso.
- **Duermen hasta que te acercas:** Sentinel y Engine.
- **Segunda forma en la fase 2:** Goliath (*Unchained*, con el sprite del autor sin blindaje), Titan (*Unbound*, con los tentáculos de la lámina de fases) y Engine (*Supernova*, sin esferas).
- **Aliento (`breath`), del Titan:** caen escombros que forman dos refugios con un lado flojo marcado en verde. Se rompe a tiros o empujando 0,7 s. Fuera quita el 55 % del casco. Después el Titan queda agotado y recibe más daño.

**Punto vulnerable en enemigos corrientes** (`spot` en `src/data/bestiary.js`): hatchery, geode, smelter, ziggurat y helix. Una luz gira alrededor del casco; solo cuenta lo que llega por ese lado, y cuenta doble. Los elegí yo.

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

*Turret Fire* evoluciona en *Hunter Protocol*, con *Learning* a nivel 5.

Para añadir una: una entrada en `FUSIONS`, su efecto en `fusions.js`, su icono en `ICONS` (`scripts/cut.py`) y su línea en `docs/evoluciones/pieces.js` (y en `GAME_ICONS`, de `proposal.js`). `tests/list.test.js` avisa si el kit y el juego no coinciden.

Origen de las piezas de la 0.13: `proposal.js` es la primera propuesta (20 armas y 58 evoluciones) y `ideas.js` la segunda: *Bouncing Laser* (del autor), 20 armas, 20 módulos y 20, 10 y 10 evoluciones de nivel 1, 2 y 3. Las reglas del kit están en `model.js` y la pantalla en `kit.js`. No programar ninguna hasta que diga cuáles quiere.

## Arsenal ampliado (0.13)

- **Datos:** `src/data/arsenal.js` (41 armas y `OPENS`, cuántas pantallas abre cada tier), `gear.js` (20 módulos), `evolutions.js` (79) y `ranks.js` (alarga los niveles de cada evolución de 5 a 10). **Reglas:** los mismos nombres en `src/rules/`, y `tools.js` con lo común. **Dibujo:** `bits.js`, `arsenal-show.js` y `evolution-show.js` en `src/draw/`.
- `g.tier` sube al entrar en la 4.ª, 7.ª y 11.ª región de una vida. El récord queda guardado (`reach`) y abre lo mismo al empezar la siguiente partida.
- Las armas nuevas se reparten la probabilidad que ya tenían las de antes: hay más variedad, no más suerte ni menos.
- `g.evolved[arma]` guarda el nivel de la forma evolucionada, de 1 a 10. `g.fused[id]`, el de una evolución.
- **Animación:** `src/screens/merge.js`. La disparan los sucesos `evolve` y `fusion` de rango 1. La primera pulsación la adelanta; la segunda la cierra.

## Naves perdidas

Datos en `src/data/ships.js`: `UNVEIL` (tiempos), `FOUND_WORDS` y `WRECK_WORDS` (frases). Reglas en `unveil` (`src/rules/game.js`), dibujo en `hulk` (`src/draw/mission-show.js`) y `S.shade` (`src/draw/art.js`).

- Se guarda en el hangar al tocarla, aunque la partida acabe antes de que se desvele. El tiempo va al 35 % mientras la cruza la luz; después sale volando.
- Si ya se tienen todas las de la región, en su lugar quedan 10 núcleos escondidos, sin nave ni señal.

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
- **Regiones nuevas:** *Orbital Garden*, *Amber Hive* y *Abyssal Reef*. Ya tienen enemigos propios (0.12); sus jefes son de otras regiones. Tres combinaciones más llevan a salas secretas. Nombres y combinaciones son míos.

## Iconos

`art/iconos/arsenal.webp` guarda los 200 del autor a 256 px, y `arsenal.json` su clave y sus nombres, en el mismo orden. `ICONS` en `scripts/cut.py` dice cuál usa cada pieza; `python3 scripts/cut.py icons` escribe la hoja del juego.

- El juego los lleva a 256 px. `src/draw/icons.js` dibuja cada uno al tamaño exacto de su hueco en esa pantalla, y `src/screens/icons.js` lo pone. No volver a dejar que los encoja el navegador: el autor los vio borrosos.
- `perk-…`: dibujo propio de una mejora del taller. `evo-…`: el de un arma evolucionada; estos siete los elegí yo.
- Los demás no están en el juego. El kit de evoluciones enseña los 200 numerados y deja elegirlos.

## Aspecto de la interfaz

- **Piezas:** `src/styles/kit.css` (botones, placas, cristal con marco, visor redondo, luces) y `src/styles/menus.css` (cada pantalla). Solo actúan con la clase `kit` de `#menu`, que `show()` pone en todas menos en la elección de objetos. Esa usa `base.css` y `upgrades.css`.
- **Medida:** `1rem` son diez puntos de una pantalla de 1600 × 900, así que los menús crecen con la ventana. El marcador (`hud.css`) sigue en píxeles.
- **Dibujos:** `python3 scripts/kit.py` lleva los originales a `src/art/interface/kit-*.webp`. Si cambia un tamaño, hay que cambiar también los cortes de `border-image`.
- **Pantallas:** el título (`title.js`), con la nave elegida sobre la plataforma; la Vanguard usa el dibujo de frente del autor (`hangar-vanguard.webp`) y las demás el suyo de lado. El hangar es ahora una pantalla propia (`fleet.js`). Hangar, taller y mejoras tienen placas a la izquierda y ficha a la derecha.
- **Elegir:** con flechas o mando, la placa a la que llegas se muestra sola, y aceptar sobre ella hace lo principal (despegar o comprar). Con ratón se compra en la ficha. Devolver las mejoras pide confirmación.
- `Change ship` lleva al hangar. Detrás del título ya no se simula ninguna partida.
- Comprobado en 0.11.0: las cartas tienen los mismos estilos y posiciones que en 0.10.1 (1600 × 900 y 390 × 844), y los menús responden al teclado y a un mando simulado.

## Móvil y tablet

- **Palanca** (`src/controls/touch.js`): velocidad máxima a 56 px en móvil y 84 en tablet (antes 30), zona muerta y arranque suave. Para dar la vuelta hay que tirar claramente hacia atrás. *Touch* cambia entre calm, normal y quick.
- **Pantalla completa y gestos** (`src/controls/handheld.js`): entra al tocar un botón. Si el sistema la quita, el juego se pausa y vuelve con *Resume*. *Full screen* la desactiva. El gesto de atrás pausa en vez de salir.
- Pausa y poder responden a `pointerdown`, para que sirvan con otro dedo en la palanca.
- Las tablets empiezan con la cámara *Far*, como el PC.
- Probado con toques simulados en Chromium; falta una tablet real. El iPhone puede no dejar poner una página a pantalla completa.

## Las veinte naves de la 0.14

- Datos en `src/data/fleet.js`, poderes y ventajas en `src/rules/fleet.js`, dibujo de los poderes en `src/draw/fleet-show.js`. Los originales, recortados de las dos láminas del autor, en `art/ships`.
- **Nombres, poderes, ventajas y formas de abrirlas son propuesta mía**, salvo el código de Bubblefin. El autor dirá qué hay que hacer para descubrir algunas: se cambia en `unlock` (y `found` si está en el mapa).
- El código se lee en `src/main.js` (`code`). Con mando vale con la cruceta y los dos botones de abajo y derecha en cualquier orden.
- Suministros: `AID`, en `src/rules/game.js`, dice cuánto casco y cuántos créditos da cada calidad.

## Añadir una nave

1. Sus siete posturas y su ilustración, con `scripts/wings.py` (ver *Naves que alabean*).
2. Sus datos y cómo se abre en `src/data/ships.js`.
3. Color y motores en `src/draw/ships.js`.
4. Su poder en `src/rules/powers.js` y cómo se ve en `src/draw/power-show.js`.
5. Su velocidad, escudo y blindaje en `src/data/traits.js`, y su disparo cargado en `src/data/lane-shots.js`. `tests/ships.test.js` y `tests/lane.test.js` comprueban que no falte nada; ahí se cambia el total.

## Dificultad

En `src/data/`: `STAGES[].crowd` (enemigos al llegar y al final), `RISE` (cuánto crecen), `THREAT`, `LATE`, `FOES` y `SHIPS`. El daño de las balas está en `bullet`, en `src/rules/game.js`.

Medido con el piloto automático, Vanguard, eligiendo con cabeza y sin nada del taller, por el recorrido de siempre: **8 victorias de 60**. La 0.7 daba 6 de 63. La 0.8 daba unas 7 de 228: *Turret Fire* ocupaba un hueco sin poder evolucionar. Eligiendo portal por el camino, con las regiones de la 0.9: 7 de 52. **En la 0.10:** 6 de 30 por el recorrido de siempre y 5 de 52 pasando por el jardín, la colmena y el arrecife. Con las evoluciones, quien pasaba de la segunda región ganaba casi siempre; por eso el casco de los enemigos crece ahora más al final. **En la 0.12**, con los enemigos nuevos: 4 de 42 (la 0.11.1, medida igual: 1 de 36).

**En la 0.19**, el piloto deja sitio a las esquinas de los pozos (`wide` en `tests/bot.js`), así que no se compara con lo de arriba: 5 victorias de 71, frente a 6 de 76 de la 0.18 con ese mismo piloto. Con la cúpula de la 0.19.1, que para también los disparos perforantes, 6 de 94, y los jefes duran lo mismo. Una partida ganada dura unos 17 minutos; antes, 9. Los tres últimos jefes tienen más vida (`BOSS_HP`), porque se llega con más nivel.

**Muros** (`g.hard`, `WALL`; en Hard y Extreme): cada choque quita el 10 % del casco; en Normal, el 0,5 %. Las dos empujan la nave. No cuenta en *Ironbore* (los perfora) ni mientras se entra en un refugio.

**En la 0.23**, con la calibración, no se compara con lo de antes. El piloto, sin taller, cae entre los 33 y los 523 s, en la primera o la segunda región (8 de 8). Con medio taller se puede ganar (2 de 4 partidas terminadas a tiempo de medirlas, con Vanguard y Bastion; 18 a 28 minutos) y con el taller entero, 2 de 2. Son muestras pequeñas. `tests/pilot.test.js` comprueba ahora que se gana con medio taller. Fase lateral, con lo que trae la nave: sin mejoras la supera en 2 de 9; a media partida, en 4 de 9; con la nave muy mejorada, en 13 de 13, perdiendo de 0 a 3 naves. Solo la Hive Queen, sin mejoras y antes de heredar nada, en 8 de 12.

## Comprobado

- `npm test` y `npm run build`: correctos.
- En Chromium, abriendo `game/index.html` como archivo: título, taller, colección, ruleta, cartas, pausa, móvil vertical y horizontal, cruce de un portal, derrota, reintento y llegada; las regiones y salas nuevas, los rótulos de los portales, el Devorador cerrado y abierto, cada pieza de misión y la nave perdida en silueta, desvelándose y ya desvelada.
- En la 0.12: los 36 enemigos en su región, en el navegador, sin errores de página; cada ataque, en `tests/bestiary.test.js`. Entrar en una región tarda unos 30 ms más.
- En la 0.11.1, con las letras nuevas, a 1600 × 900 (todas las pantallas) y en tamaño tablet (las principales): sin errores de página. Kit de evoluciones: crear, elegir icono, guardar, reabrir, deshacer, archivo de ida y vuelta, arrastrar una pieza sobre otra y recuperar los datos de la página anterior.
- En la 0.10, sin errores de página: las catorce regiones y salas con su suelo y su fondo; los menús grises y la interfaz azul en PC, tablet y móvil en los dos sentidos; los iconos en taller, marcador, pausa y ruleta. Carga: unos 5 s sin tarjeta gráfica.

- En la 0.13.0: las 41 armas y las 79 evoluciones, cada una en partida y en imagen, sin errores; la animación, cartas y pausa en el navegador. Con el piloto automático, 56 partidas con los cuatro tiers abiertos: 2 victorias, frente a 4 de 56 en la 0.12.1. Con tan pocas no se distingue de la suerte; vigilar que no sea más difícil.

- En la 0.14.0: los 20 poderes en imagen y con pruebas de daño, el código tecleado en el navegador y las cartas de casco y créditos. Sin probar: el código con un mando de verdad.
- En la 0.14.1: el selector en portada, taller, hangar, colección y cartas, en imagen. Reparto nuevo de armas: 28 partidas automáticas antes y después con el segundo tier abierto, 1 victoria en cada caso y avance parecido.
- En la 0.14.2: suministros automáticos (elegir, subir sin parar, cambiar en la pausa), compra de *Hardpoints* y tira de piezas con 14 evoluciones, en navegador; topes de piezas con 0, 1, 3 y 5 niveles, en pruebas. Sin medir cuánto baja la dificultad con *Hardpoints* al máximo.
- En la 0.15.0: cartas, animación, tira, pausa y colección en navegador; las 86 evoluciones se pueden montar con piezas que se consumen, en pruebas. Con todo al máximo un paso de reglas tarda 0,6 ms de media y 4,5 como mucho. Partidas automáticas: 5 victorias de 76 (antes entre 2 y 4 de 56) y, con el segundo tier, 1 de 28, igual que antes. El piloto no elige como una persona: no prueba que siga siendo difícil.
- En la 0.15.1: las dos flechas, en navegador y en `tests/guide.test.js`.
- En la 0.15.2: 81 partidas automáticas con el Reaper más tarde; ganan las mismas semillas que antes (16, 21, 27, 61, 82 y 101).
- En la 0.16.0: la fase entera con un piloto automático (`node tests/lane-bot.js 1 10`: la termina en 9 de 10), sus tramos y su jefe en navegador, entrar, pausar, vencer y recuperar el arsenal; las mecánicas de los nueve jefes en imagen y en `tests/bosses.test.js`. 83 partidas automáticas: 6 victorias, como antes; los jefes duran entre 13 y 79 s (antes 4 a 37). El piloto cae algo más en la primera región (51 de 83; antes 41 de 76): vigilar al primer jefe. Sin oír los sonidos nuevos.
- En la 0.17.0: los cinco escenarios laterales y sus jefes, el aliento, los látigos, el Engine dormido y en su segunda forma, los puntos vulnerables y la opción Hard, en imagen; todos los ataques empiezan y acaban, en `tests/acts.test.js`. El piloto termina la fase lateral en 27 de 30 (Amber Combs, el más duro: 4 de 6). Partidas automáticas: 5 victorias de 112, frente a 8 de 143 de la 0.16.0 con las mismas medidas. Para igualarlo, los jefes tienen un 10 % menos de vida y sueltan más experiencia, porque durante su pelea ya no hay oleadas corrientes. En Hard el piloto dura poco porque no sabe evitar paredes: **el valor de Hard no está medido con una persona**. Sin oír los sonidos nuevos ni medir la fluidez en una tarjeta gráfica real.
- En la 0.18.0: los doce escenarios, los siete jefes nuevos, torretas, serpientes, compuertas, muros y la barra encendida, en imagen; el piloto automático termina la fase en 42 de 48 (4 por escenario; las más duras, Glacier Throat y Cold Storage, 2 de 4, por las torretas que saca el jefe). Las máquinas tienen pruebas en `tests/lane.test.js`. Sin oír ni medir la fluidez en una tarjeta gráfica real.
- En la 0.19.0: las cuatro puertas, el pase y la consola, la pausa con el mapa, los nueve jefes de región, el Devorador y los doce jefes laterales en partida; las veinte láminas despiezadas y todas las criaturas, en hojas de contacto. El piloto termina la fase lateral en 44 de 48. Dibujar un jefe tarda entre 2 y 3 ms sin tarjeta gráfica. Sin oír los sonidos de las puertas y sin medir en una tarjeta gráfica real.

- En la 0.20.0: los once jefes en navegador; sus reglas en `tests/rigs.test.js` (el cuerpo no recibe nada, caen por sus tres fases, el castigo llega, el barrido alcanza fuera y no dentro del refugio). El piloto automático termina la fase lateral en 7 de 24, y sin perder nave en 1; antes, en 44 de 48. Sin comprobar: fluidez en una tarjeta gráfica real y sonidos.
- En la 0.20.3: hojas de piezas comparadas una a una con las anteriores (solo cambian las del recorte arreglado), 16 regiones en navegador, y la página de revisión: decidir, aceptar propuestas, deshacer, recargar, guardar, abrir y copiar.
- En la 0.21.0: 10 regiones vistas en navegador con sus colores nuevos; la página de dirección de arte (vista del juego, controles, deshacer, copiar); teñir cuesta unos 3 ms por enemigo y hasta 15 los más grandes, una vez por región. Sin comprobar: partida larga jugada a mano y tarjeta gráfica real.
- En la 0.23.0: los 21 grupos de pruebas; en navegador, los rayos, las abejas, la cúpula, la miel cayendo, en el suelo y sobre la nave, varios disparos cargados, el hangar, y el botón de borrar. Las reglas de los 57 disparos cargados se prueban en Node; en imagen solo se vieron seis. Sin comprobar: partida larga a mano, tarjeta gráfica real y sonidos nuevos de oído.
- En la 0.50.0: la avenida entera en navegador a 1366, 1600 y 2560 de ancho, las puertas, la sala, una compuerta y el jefe; dibujarla tarda lo mismo que otra fase lateral. Los 47 grupos de pruebas. Sin comprobar: partida a mano y tarjeta gráfica real.
- En la 0.51.0: las dos fases en navegador a 1100, 1600 y 2560 de ancho, el gancho de suelo y de techo en todos sus pasos, los muros y las dos salas de jefe; dibujarlas tarda lo mismo que otra fase lateral. Los 48 grupos de pruebas. El piloto llega al jefe tantas veces como antes. Sin comprobar: partida a mano, tarjeta gráfica real y sonidos de oído.

- En la 0.53.0: las cinco fases en navegador comparadas con los visores del autor (forma y color), sus salas de jefe, la rotura de un carámbano, las llamas, y el juego terminado abierto con doble clic; dibujarlas cuesta menos que *The Gullet*, que no ha cambiado. Los 51 grupos de pruebas. Sin comprobar: partida a mano, tarjeta gráfica real y sonidos de oído.
- En la 0.55.0: las tres fases del Leviatán, el aliento dentro y fuera de la burbuja, el cruce, la sombra del fondo, la muerte y las corrientes del camino, en navegador; el juego terminado abierto con doble clic. 53 archivos de pruebas, 358 pruebas. El piloto automático llega al jefe en 2 de 8 partidas: las corrientes lo estrellan más que antes (el piloto no es un jugador).
- En la 0.68.0: la fase entera en navegador en sus tres horas del día, el aviso y el paso de los trenes, uno y dos a la vez, el cambio de una hora a otra y el jefe prestado; la captura del modo desarrollador, hecha con el juego construido. Los cañones láser, en imagen en la ciudad y en cuatro regiones, apuntando y disparando; el piloto automático termina la fase lateral 18 de 28 veces con los cañones pequeños y 20 de 28 con los de antes, dentro del azar. 64 ficheros y 456 pruebas, todas en verde: dos se ajustaron (la lista de láminas grandes y un piloto de la historia que rozaba el otro portal). Sin comprobar: partida a mano, tarjeta gráfica real y los dos sonidos nuevos, que nadie ha escuchado.
- En la 0.67.0: los dos contadores de la historia y las recogidas, en navegador; los 35 jefes y los 24 mid-bosses fotografiados en combate. **Al hacerlo apareció un fallo real, ya corregido:** los rayos de la Precursor Mantis podían pedir un dibujo que no existe al empezar el combate y parar el dibujo de la pantalla (`src/draw/energy.js`). 62 ficheros y 439 pruebas. Sin comprobar: partida a mano, tarjeta gráfica real y los sonidos de oído.
- En la 0.66.2: el corazón golpeado con cinco armas, los escombros en navegador (detrás del techo al salir, delante al caer) y el juego terminado abierto como con doble clic. 62 ficheros y 436 pruebas. Sin comprobar: partida a mano, tarjeta gráfica real y los sonidos de oído.
- En la 0.66.1: la muerte de Systole, el corazón solo, golpeado, muriendo y ya muerto con su portal, en navegador; con cinco armas distintas, cuánto aguanta; volar hasta cada uno de los tres portales; una partida *Classic* matándolo y otra perdonándolo (reglas, sin pantalla). El tramo entero con el juego terminado abierto como con doble clic, a tiros, en partida corriente y en *Classic*. 62 ficheros y 433 pruebas. Sin comprobar: partida a mano, tarjeta gráfica real y cómo suena el latido.
- En la 0.66.0: *The Gullet*, *The Craw* y *The Under-Gullet* en varios tramos, en navegador, junto al visor del autor; la isla, las bocas abiertas y cerradas, los tres fondos, el primer plano; el combate con Systole, su muerte y el del Gorger; el juego terminado abierto como con doble clic. Todos los caminos se pueden cruzar (medido) y ningún diente enseña su corte (medido). 62 ficheros y 428 pruebas. El piloto automático aguanta en la carne algo menos que antes (147 s de media, frente a 189); el piloto no es un jugador. Sin comprobar: partida a mano, tarjeta gráfica real y sonidos de oído.
- En la 0.65.0: las doce fases y la secreta en varios tramos y seis salas de jefe, en navegador; un carámbano que cierra el paso, una boca cerrada, la avenida con sus puertas, el primer plano que se desvanece delante de una sierra; el juego terminado abierto como con doble clic. La cantidad de mecanismos es la misma que en la 0.64.0 (contados con 8 semillas). Todos los caminos se pueden cruzar (medido). 61 ficheros y 419 pruebas. **El piloto automático termina menos veces: 4 de 28 partidas, frente a 8 de 28 antes.** Casi todo lo que lo derriba son los mid-bosses, igual que en la 0.64.0; no se ha tocado la dificultad. Sin comprobar: partida a mano y fluidez en una tarjeta gráfica real.
- En la 0.64.0: los 24 mid-bosses en su fase lateral y 12 en su región, en navegador; dos cayendo por piezas; la pantalla *Developer* y un combate empezado desde ella con el juego terminado abierto con doble clic. En cada turno de los 24 hay siempre sitio donde no dan, con una nave normal y con una lenta (medido). 61 ficheros de pruebas. Sin comprobar: partida a mano, tarjeta gráfica real y sonidos de oído.
- En la 0.63.0: las tres fases rehechas en varios tramos y en la sala de su jefe; neblina, polvo, lava, reflejos, luciérnagas, bandada y bancos de peces; corrientes con huecos; un disparo perseguidor y una mina; una región normal con los vuelos nuevos, en navegador. 60 ficheros y 409 pruebas. Con el piloto automático la dificultad queda igual o algo más alta. Sin comprobar: partida a mano y fluidez en una tarjeta gráfica real.
- En la 0.62.0: ida y vuelta desde cada pantalla en navegador (portada, hangar, taller, colección, regiones, historia, mejoras, pausa y las pantallas que se abren desde ella, final, clásico sin firmar, taller de Tikka y diario); 59 ficheros y 400 pruebas.
- En la 0.61.2: la nave *Reverie* / *Ensoñación* en el hangar del juego terminado, en los dos idiomas; 58 ficheros y 398 pruebas.
- En la 0.61.0: el juego en español en navegador a 1280 × 720 (portada, mandos, hangar, taller, regiones, dificultad, historia, colección con todo descubierto, las cuatro pantallas de mejoras, pausa, final, clásico, fase lateral, jefe, diario y taller de Tikka), sin textos cortados; la ficha de las 96 naves, medida en inglés y en español a 720p y 1080p; el camino *Developer → Language → Español*, volver a la portada y recargar; 58 ficheros y 397 pruebas. **No probado:** una partida entera a mano en español, y que lo lea otra persona.
- En la 0.60.0: todas las pantallas del juego en la lengua de prueba (portada, mandos, hangar, taller, fases, dificultad, historia, colección, mejoras, pausa, final, modo clásico, un jefe, visor, diario, árbol y taller de Tikka), sin textos sueltos ni cortados; el juego terminado, en inglés y en la de prueba; 58 ficheros y 396 pruebas. **No probado:** ningún idioma de verdad.
- En la 0.59.0: *Umbra* (poder, aliento corto y disparo cargado, en los dos sentidos) y las espinas del Leviatán en navegador; los tiers en el hangar, la colección, los dos talleres, la pausa, el marcador y la pantalla de nave nueva; repetir una conversación y un capítulo, con teclado; los pitidos, contados pero no escuchados; el juego terminado abierto con doble clic. 57 archivos de pruebas, 383 pruebas. Sin comprobar: los sonidos de oído y una partida a mano.
- En la 0.58.0: las dos pantallas en navegador, con teclado, con los dos capítulos hablados; la pausa de la historia con una pieza y con dieciséis. 55 archivos de pruebas, 375 pruebas.
- En la 0.57.0: la lista de jefes y la de fases de *Developer*, y los dos combates (Leviatán y The Lurker) empezados desde ahí, con el juego terminado. 54 archivos de pruebas, 370 pruebas.
- En la 0.56.1: comprar dos armas y una mejora con el juego terminado, y leer lo que dice Tikka y cómo la interrumpen. 54 archivos de pruebas, 369 pruebas.
- En la 0.56.0: el taller en navegador, soñado, a bordo, al pasar y al final; comprar una mejora y un arma y volver con ellas; la ficha en vuelo y su contador; el juego terminado abierto con doble clic. 54 archivos de pruebas, 368 pruebas. Sin comprobar: partida a mano y el ritmo de las fichas con un jugador de verdad.
- En la 0.54.0: las cuatro fases y el desguace en su sitio nuevo, en navegador, comparados en forma y color con los visores del autor; cada mecanismo en tres momentos; las cinco salas de jefe; el juego terminado abierto con doble clic. Los 52 grupos de pruebas. Sin comprobar: partida a mano, tarjeta gráfica real y sonidos de oído.

## Pendiente

- **Evaluar la 0.75.0 con el autor:** si el 25 % basta para los capítulos 2 a 4; si los objetivos dicen lo justo o de más; las horas a cinco por uno junto al *Prosperity*; lo que tardan los jefes en entrar (`ARRIVE`); los números y el nombre de la evolución del escudo.
- **Evaluar la 0.78.0 con el autor:** si las barras y las naves se leen bien jugando, y si echa de menos los números del escudo en las regiones.
- **Evaluar la 0.77.0 con el autor:** si la gráfica deja de fallar en partidas muy largas; si 40 disparos enteros son los justos y si los puntos se ven bien (`SALVO`); desde cuántos cristales se juntan (`GEMS`).
- **Evaluar la 0.76.0 con el autor:** el tamaño y la cantidad de cristales (`GLASS`), lo que hace un disparo devuelto (`MIRROR`), el jefe entero (`RELIQUARY`), los nombres y la frase, qué mid-bosses le tocan y qué nave da. **Pendiente de él:** el dibujo nuevo del jefe y en qué capítulo de la historia entra la fase.
- **Evaluar la 0.68.0 con el autor:** cuántos cañones láser hay en las regiones (`LANCER.many`), su alcance y su golpe; la velocidad y el aviso de los trenes (`TRAIN.v`, `TRAIN.warn`), cuántos vienen, el nombre *The Zenith* y su frase, y el sonido del aviso. **Pendiente de él:** el jefe y los mid-bosses propios de la ciudad.
- **Evaluar la 0.67.0 con el autor:** el volumen del huevo y del zumbido de la reina, y cuántos núcleos da la historia (los mismos que los otros modos).
- **Evaluar la 0.66.2 con el autor:** cuánto aguanta el corazón y si la sacudida es la que quería.
- **Evaluar la 0.66.0 con el autor:** el combate con Systole (`KEEPER`, `FOES.ventricle`), cuánto molestan los órganos que se balancean (`sway`), qué piezas crecen (`large`), y si *The Craw* le vale como sitio del Gorger.
- **Evaluar la 0.65.0 con el autor:** si el 60 % es el tamaño que quería (`STRIP.wall`), si los mecanismos deben encoger también, y la cantidad de primer plano (`FORE`).
- **Evaluar la 0.64.0 con el autor:** el ritmo de los mid-bosses (`MID.pace`), su vida (`first` y `second` en `FLIERS`; `hp` en `MID_FOES`), el daño, cuántos por fase y los nombres en inglés.
- **Evaluar la 0.63.0 con el autor:** si las tres fases recoloreadas le valen o prefiere mandar dibujos propios; el reparto de vuelos y disparos (`MIX`, `HABITS`); la densidad de la neblina (`LOOKS`); los huecos de las corrientes.
- **Evaluar la 0.59.0 con el autor:** el reparto de tiers de las naves, la fuerza de *Umbra* (`SPINES`), y las voces y el volumen de los pitidos, que nadie ha escuchado aún.
- **Evaluar la 0.55.0 con el autor:** lo que frenan y empujan las corrientes (`CURRENT.rush`), el Leviatán entero (`src/data/leviathan.js`).
- **Evaluar la 0.54.0 con el autor:** la dureza de los mecanismos (`has` en `lane.js`, `MOUNT`) y las zarzas.
- **Evaluar la 0.56.0 con el autor:** el tono de las charlas y los precios (`BENCH`, `ARMS_COST`, `TOKENS`).
- **Evaluar la 0.53.0 con el autor:** si las fases se ven como él quería, y el ritmo de las boquillas (`JET`).
- **Evaluar la 0.51.0 con el autor:** la fuerza del gancho (`CLAW`) y el electroimán.
- **Plan del autor antes de Godot (24-12).** Hecho en la 0.20: fase lateral y jefes. Las oleadas están bien como están: no añadir más. **Arte (0.21):** revisión aplicada. La dirección de arte está cerrada desde la 0.22.1; ahora el autor rehace las naves con ese estilo.
- **Evaluar la 0.23.0 con el autor:** si el arranque sin taller es demasiado duro, si los once jefes por piezas agobian lo justo. Quitar *Reset progress* cuando lo diga.
- Los textos de desbloqueo de naves que nombran a un jefe cuentan por región, así que valen con cualquiera de los dos.
- **Modo historia:** el autor tiene la historia entera en papel, en español, para corregirla. **Pidió meterla en el juego (31-12).** Dentro está entera (0.71.0) y en español (0.72.0). Lo que corrija a mano se pasa a `src/lang/es.js` y a los documentos, y el inglés de `src/story/` se cambia para que siga a su texto. Falta que quien ya despertó siga despierto en la siguiente vuelta.
- **Arte de las naves:** las 72 antiguas ya están reemplazadas (0.34.0), pero el autor volverá a mandar las que tienen mal la animación. Su idea: «ir coleccionando y desbloqueando naves haciendo cosas especiales».
- **Sonidos:** el autor los irá asignando con `docs/sonidos` y devolverá la lista; se aplica con `node scripts/sounds.mjs <lista.json>`.
- **Naves con condición propia:** el autor dirá qué hay que hacer para descubrir algunas.
- **Mando: resuelto.** El autor confirma que su 8BitDo funciona. Con el mando en modo DInput, Chrome no veía ninguno (0.12.1); las salidas eran el modo X y *Choose gamepad*. No dijo cuál usó.
- Fluidez en una tarjeta gráfica real, y el equilibrio de música y efectos de oído (nadie lo ha escuchado aún).

## Modo historia: lo que ha dicho el autor (27-12)

Lo que ya se juega está en «Modo historia, capítulos 1 y 2 (0.48.0)» y «Puntos de control de la historia (0.49.0)».

**Lo que ha dicho**
- Personajes que hablan, sucesos con guion y una historia detrás del juego, que avanza hasta el jefe final. **Uno o dos finales,** según cómo se juegue y las decisiones que se tomen.
- Trata del **Silencio**: cómo se llega a activar, y la nave del jugador tiene que ver con ello. Cuando los portales fallan, hay que atravesar **universos inexplorados** para volver a casa.
- La nave lleva un **artefacto precursor que hace la función de la perla**.
- **La historia ocurre el día del Silencio** (decidido por el autor el 27-12), no en la época de las perlas.
- **El Silencio lo causan los hermanos, en todos los finales** (aprobado el 27-12).
- **Hay dos finales que se eligen y un tercero al que se llega:** si los hermanos se rompen por el camino, cada uno entra por una puerta (aprobado el 27-12). Qué los rompe es aún propuesta. El *Keeper's Companion* pide dejar la causa abierta: dentro del mundo nadie puede comprobarla, y los libros no se tocan por esto.
- De un brief anterior: se cuenta a medida que se avanza, con los sprites de personajes 2D. La nave ha entrado en una distorsión del Velo y no se puede morir: al morir se vuelve al principio, como en el día de la marmota, pero se conservan recuerdos y experiencias. Se puede rescatar a otros navíos y tripulaciones atrapados en el mismo bucle.

- **Los protagonistas son dos hermanos, chica y chico;** se elige con cuál se juega. Se llevan bien, se hacen rabiar y los dos quieren ser el capitán.
- **Los demás personajes son viajeros perdidos,** de antes de las perlas o atrapados por algún suceso del Velo («hay un poco de todo»), y sirven para explicar el mundo. Se les va rescatando del estasis.
- **Un informante ailuran** recoge información sobre lo que pasa. Oculta quién es: habla con gente de antes de que se descubriera su raza y teme las consecuencias. **También cayó al Velo y sigue a los hermanos con su nave oculta** (aprobado el 27-12): es lo que hace posible que hable con ellos. Que se descubra en el capítulo 5 es aún propuesta.
- **Las decisiones importan** (regla del autor, 27-12): «odio los juegos que te dan como opción sí, claro, por supuesto y desde luego como únicas opciones válidas». Unas van por diálogo y otras por lo que se hace: la ruta, a quién se rescata, qué misiones se aceptan y cuáles no, o destruir o no un sistema que ayuda a unos y causa problemas a otros, con la información que han ido dando los personajes; también revelar información, ayudar a alguien, calmar una situación que está escalando o **sacrificar la mejora más avanzada que se tenga**. Las concretas de cada capítulo (apartados 9 y 10 del guion) son propuesta.
- **Relación con cada personaje, de −5 a +5** (idea del autor, 27-12): según cómo te llevas con él; a partir de +4 se puede intentar una relación con alguno. «Es sistema», igual que la reputación con las Casas. **Se enseña con un icono y no con el número:** once caras de robot, una por nivel, de rojo (−5, gritando) a rosa (+5, con corazones), pasando por cian en el 0. La tira que ha enseñado está en `docs/propuestas/relacion-iconos.webp`: fondo transparente, unos 95 píxeles por cara, y de sobra para el tamaño del visor. Los números que lleva debajo son de ejemplo y no se usan. **El +5, con corazones, es solo para parejas; la amistad llega hasta +4** (aprobado). El apartado 11 del guion la monta sobre lo que ya hay en los libros: etapas de relación 0 a 5 (*Alien Species*, sección 7.2), «The Universal Grammar of Love» por especie y la cohesión del *Corebook*. Los efectos de cada nivel son propuesta. **Romances aprobados para empezar, ocho:** `contact`, `lisa-park`, `pilot`, `kryx`, `bloomstrider`, `celestiari`, `kurogane` y `kaelen`. **Y una opción rara con el Devorador, solo si se juega con la hermana** (pedida por el autor el 27-12): secreta, sin que el juego la anuncie; sigue hablando solo con frases robadas. Cómo se llega y qué cambia en el epílogo es propuesta. **Detalle interno del autor: a la hermana le gustan los «malotes».** Tiene que notarse apenas; ningún diálogo ni ficha del juego puede decirlo. Todos los personajes son adultos y el tono es de beso y corte.
- **Qué es el informante se oculta a todos, también al jugador** (decidido el 27-12). Los personajes creen primero que es un **disfraz** y que viene de una **fiesta** (autor, 30-12: «lo del sombrero no me convence, mejor que diga si es un disfraz y si está en una fiesta»); al rato ven que las orejas se mueven y sospechan que no lo es. **No volver al sombrero** en ningún texto. En la práctica: ningún texto del juego, nombre ni ficha puede decir «ailuran» o «cat» de él antes de que se descubra.
- **El Devorador es una criatura colosal; el personaje `devourer` es la forma antropomórfica que usa para establecer contacto** (dicho por el autor el 27-12). **Habla solo con frases robadas a los demás** (aprobado el 27-12): cada una tiene que haber salido antes en la partida, y la repite con el gesto de quien la dijo. Que salga en color en el último capítulo es aún propuesta.
- **El corsario (`corsair`) es *The Red Admiral*,** el jefe `almirante` de Ship Graveyard (aprobado el 27-12). Su pelea no se toca por la historia.
- **Hacen falta dos vueltas para rescatar a todos** (aprobado el 27-12): en cada partida se elige entre dos llamadas de auxilio, y quien ya despertó sigue despierto en la siguiente.
- **El visor dice quién está a bordo** (regla del autor, 27-12): en color si el personaje va en la misma nave y con el efecto de holograma si está en otra. **Es distancia lógica, lo decide el guion en cada escena;** no se calcula con las coordenadas del juego. Sale del canon de las comunicaciones (*Corebook*, cap. 13, «The Galactic Communications Network»): tras caer la Q-Net, dentro del Velo no hay cobertura y las naves solo hablan entre sí por haz directo (*tightbeam*); entre estrellas solo están los Templos de la Información, y el *Quantum Comm* de una nave manda pulsos cortos, nunca una conversación, y se puede detectar. **Ningún personaje puede charlar desde lejos después de las 14:27.** En `veil-comms.js` es el tercer dato de `show(id, gesto, 'color' | 'holo')`.

**Borrador del guion:** `docs/propuestas/guion-historia.md` (27-12), escrito a petición del autor **para que lo edite él. Solo está aprobado lo que figura en esta lista;** ni la trama ni los nombres lo están. El 27-12 pidió ver en el juego los dos capítulos escritos, para sentir cómo se juega; del 3 en adelante, esperar a que lo diga. Lo que queda por decidir son los nombres. **El jugador puede ponerle su propio nombre a su personaje o dejar el de defecto** (pedido por el autor el 27-12), cuando se escribe quién es el capitán: en la primera línea del diario, donde el otro hermano lo tacha enseguida. Va al principio y no en la casilla del muelle porque los nombres ya se dicen antes. Todos los diálogos que nombren a Kai o a Juno tienen que admitir el cambio. **Capítulo 1 completo:** `docs/propuestas/guion-capitulo-1.md` (27-12; **rehecho el 30-12:** ver «Los capítulos 1 y 2, rehechos»). **El tono de los hermanos está aprobado.** La llamada de la madre se quitó porque no hay retrato: ahora llama Hask, que lo tiene y reaparece en el capítulo 2. No meter personajes que hablen sin retrato.

**Capítulo 2 completo:** `docs/propuestas/guion-capitulo-2.md` (27-12; rehecho el 30-12). **Aprobado que mentirle a Corvane salga gratis hoy y se pague en el capítulo 7;** al escribir el 7, la mentira se probó en un casco con dormidos, Corvane −3 y lo sabe toda la tripulación. Va en espejo: las mismas escenas y decisiones por los dos portales, defendidas por personas distintas. Propuestas mías, sin comentar todavía: la baliza falsa habla con la voz de Ivo (y nadie lo dice en el capítulo); el Devorador llama como llamó Hask, y se puede contestar. En el capítulo 2 nadie dice *Silence*: el nombre llega en el 3. **Antes de describir a alguien, mirar su retrato** (Hask lleva pañuelo rojo y chaqueta de cocina, sin letras).

**Capítulo 3 completo** (en el juego desde la 0.69.0)**:** `docs/propuestas/guion-capitulo-3.md` (30-12), *A Name for It*. El autor lo imprimirá, lo corregirá y reescribirá en español; el inglés del juego se cambiará a partir de su texto. Dos caminos (colmena y cristal). Son inventos míos, por mirar: Hask y el cristal, los dos sacos de grano y el abuelo de Odile, los 88 000 créditos por cabeza, la colonia Ya Casi, las notas al pie de Fourteen y la tarta. Tiene una lista de cinco cosas al final. **Repasado el 31-12** con los capítulos 1 y 2 nuevos: cuentas de la colmena, el disfraz (las orejas no se mueven hasta el 4), Hask en la cuenta de Bram y las charlas del taller de Tikka; la tabla de cambios va al final del documento.

**Capítulo 4 completo** (en el juego desde la 0.69.0)**:** `docs/propuestas/guion-capitulo-4.md` (31-12), *Day One*. Lo pidió el autor («vamos a continuar con el capítulo 3 y 4»). La región se juega dos veces: el mismo día, con los mismos enemigos, y la segunda vez Lisa Park se acuerda de lo que hiciste la primera. **Es el único sitio del modo historia donde los relojes andan.** Inventos míos, por mirar: las dos tazas (explican por qué no se los puede rescatar dos veces: lo que está en la nave roja a medianoche se queda, y dentro ponen otro), la nómina de un solo día, que recargar la caja suelte los ciento tres años sobre los del *Prosperity*, el recibo de Corvane, el casco rojo apagado donde os mataron y la taza que se rompe y sigue rota. Las orejas de Contact se mueven aquí por primera vez (Juno lo ve). La línea del día 179 se guarda para más adelante. Respeta la aventura de mesa: dentro queda otra Lisa con el cuaderno en el día 178; los dos muertos solo se dicen de lejos y Rodríguez solo se nombra, porque no tiene retrato. Tiene una lista de seis cosas al final.

**La historia entera, en español y en papel (31-12):** «vamos a acabar la historia y meterla en el juego (…) así puedo revisarlo dentro y fuera del juego». Escritos `guion-hydros-prime.md`, `guion-capitulo-5.md` a `guion-capitulo-8.md` y `guion-finales.md`. **Donde el esquema (`guion-historia.md`) y un capítulo no digan lo mismo, vale el capítulo.** Lo que decide el final: si el otro hermano llega a la última puerta en cero o más, la puerta que suena da *Casa* y la que calla, *La orden del capitán*; si llega en negativo, *Una casilla*. Cada guion acaba con lo que me gustaría que mirara el autor.

**Tono de la historia (autor, 30-12):** algunas conversaciones de los capítulos 1 y 2 «suenan raras» y quiere algo de Pratchett, **que no es poner chistes:** ironía y absurdo para hablar de lo humano (confianza, conexión, megalómanos), quitar valor a la épica, cero chistes gratuitos, de un objeto pequeño a algo grande y de vuelta al cuerpo, y sin nombrar nunca el tema. Reglas y diagnóstico, al final de la sección 3 de `guion-personajes.md`. 

**Los capítulos 1 y 2, rehechos (0.59.1, 30-12).** El autor: «reescribamos el capítulo 1 y 2 para que tengan sentido, al final lo del sombrero no me convence, mejor que diga si es un disfraz y si está en una fiesta». Los guiones van en español y **el juego lleva ya ese mismo texto en inglés** (`src/story/chapter-one.js` y `chapter-two.js`; `flight.js` no ha cambiado). «No los pases en español en el juego, en el documento sí»: el español no entra hasta que se hagan las traducciones. Escenas, decisiones, relaciones y lo que vuelve después son los de siempre. Cada guion acaba con una tabla de lo que no se entendía y cómo ha quedado; lo principal:

- Capítulo 1: ahora se dice para qué sirve la casilla y qué se dibuja en ella, dónde se entrega la caja, por qué hay que apagar el repetidor (lo pide la seguridad de la estación), qué les pasa a los dormidos y por qué a ellos no (la caja), qué los sigue y qué deduce Fourteen de las balizas. Fourteen no tiene ningún gesto antes de las 14:27.
- Contact: «¿Eso es un disfraz?», «¿Estás en una fiesta?», «Aquí no hay nadie más», «¿Se nota mucho?», «Los bigotes parecen de verdad». **«¿Estás en una fiesta?» es una de las frases que repite el Devorador** en el capítulo 7 de `guion-historia.md`.
- Capítulo 2: qué respuesta le deben a Contact, qué nombre se puso en la casilla, por qué Hask no quiere que se rompa la luz, qué hacen las piezas de Tikka y qué significa que la caja «hace de abrigo».

Inventos míos, por mirar (cada guion acaba con su lista): para qué sirve la casilla, el barquito en la firma de Kai (volvería en el capítulo 5), el parte de Okoro rechazado por la fecha, la entrega «al otro lado de la puerta», Contact solo y preguntando si se nota; Corvane como quien lleva un almacén, las manos en la ventanilla de la Lanzadera Nueve y fregar el plato.

- **Frases que tienen que ser idénticas donde se repiten:** las que roba el Devorador, y «el último…, paga» en Ivo y en el faro.
- **Solo en el papel:** las naves que siguen «un rato» al romper la luz. Habría que dibujarlo.
- Por decidir: los títulos en español (*Una casilla*; *A estima* o *A ciegas*) y si *Fourteen* se traduce.
- Siguen solo en inglés lo que dicen los demás en vuelo (`guion-en-vuelo.md`) y las charlas de siempre del taller (`src/story/bench.js`).
- **El autor corregirá los capítulos 1 a 3 en español;** el inglés del juego se rehace a partir de lo que devuelva.

### Idiomas (preparado en la 0.60.0; español en la 0.61.0 y, con la historia, en la 0.72.0)

El juego irá en **inglés, español, polaco, alemán, francés y japonés**. El autor pidió «Preparar los idiomas» (0.60.0) y después «Traducir menús» (0.61.0). **El 31-12 pidió poder revisar la historia también dentro del juego, en español:** entró en la 0.72.0. Los documentos siguen siendo el sitio donde la corrige.

**Cómo funciona**
- `src/lang/index.js` es el motor y `src/lang/<id>.js`, una tabla por idioma: `'texto en inglés': 'traducción'`. **La clave es el propio texto en inglés**, así que se escribe como siempre y no hay códigos que inventar. Lo que falta se ve en inglés.
- **Un texto de una pantalla** se escribe `tr('Need {n} more', { n })`: la frase entera, con sus huecos, nunca a trozos. `{n:core|cores}` elige el plural según las reglas de cada idioma (polaco, tres formas; japonés, una). `{me:cansado|cansada}` cambia con Kai o Juno. Si una palabra inglesa es dos cosas, `tr('Open§region')`: lo de detrás de `§` no se ve.
- **Los números de los datos van aparte**: `+12 hull` y `+20 hull` son un solo texto, `+{1} hull`. `stat()` traduce lo que da un nivel, frase por frase. Los números y porcentajes se escriben como en cada idioma (`num`, `pct`).
- **Los datos y el reparto** se traducen en su sitio con `dress(id)` (`src/screens/texts.js`), que guarda el inglés y lo devuelve. Un arma, nave o región nueva entra sola; **un tipo de texto nuevo hay que añadirlo a `LIST`** (la prueba avisa).
- **La historia** se queda como está en `src/story/`. Lo que se ha dicho se guarda sin traducir en la partida, y se lee en el idioma que haya puesto (`words()` en `rules/tale.js`). Así el Devorador repite siempre la misma frase: se traduce una vez.
- **El idioma** se guarda. La primera vez se mira el del ordenador. El botón de la portada **solo aparece cuando hay más de uno en `READY`** (`src/lang/index.js`); hoy, inglés y español.
- **Letras:** añadidos los signos polacos y franceses que faltaban (`latin-ext`), con `unicode-range` para que cada fichero sirva solo para lo suyo.

**El español (0.72.0): los 6 641 textos.** Menús, armas, módulos, evoluciones, naves, poderes, regiones, misiones y la historia entera. **Es un borrador para que lo corrija el autor:** se cambia la frase en `src/lang/es.js` y listo.
- **La historia (4 428 textos) no está traducida del inglés:** es lo que escribió el autor o se escribió con él en `docs/propuestas/guion-*.md`, emparejado frase por frase. Donde el inglés del juego y el documento no iban igual, manda el español del documento. Las frases en vuelo de la tripulación y los rótulos del árbol de decisiones, que solo existían en inglés, los he pasado yo.
- **Tratamiento:** de tú y de vosotros. De usted hablan al jugador Bram, Leandro, Corvane y Okoro. Kai llama «vieja» a la nave. Fourteen dice «esta unidad» hasta que despierta.
- **Está en `READY`** desde la 0.72.0: hay un botón en la portada, y con el navegador en español el juego empieza en español.
- `tests/lang.test.js` exige que siga completo: **un texto nuevo en inglés necesita ya su frase en español**, también en la historia. La cursiva (`*así*`) puede caer en otra palabra.
- **Nombres del autor, que se respetan:** los de sus veinte naves de casas, ancestros y facciones (*Palimpsesto, Atalaya, Filo Rojo, Diadema, Colmillo, Corola, Alción, Tenaza, Rastro, Urdimbre, Estela, Albor, Fiel*…), los de sus jefes (*Bastión IX, Sístole, Véspera, Dionea, Meridiano, Vespa real, Fosa, Almirante Rojo*), *Falla Glacial*, y los de armas y módulos que ya había en `docs/evoluciones/`.
- **No se traducen:** las naves con matrícula (*VF-07 Tempest*, *USC Forge*), *Crimson Skarrh*, los nombres propios (*Threshold, Star-Eater, Prosperity, Hydros Prime, Quebranta*) y los linajes (*Ailuran, Kryllian, Celestiari*…).
- **Vocabulario fijo:** *Hope*, Esperanza (como en el VTT); *cores*, núcleos; *gate tokens*, fichas de portal; *Slipstream*, la Corriente; *Wingmen*, Escoltas; *Reaper*, el Segador; *kill*, baja; *run*, partida; *reload*, recarga. El botón de la portada dice «Empezar» porque «Empezar partida» se salía del metal.
- **La nave de la Casa Valerius se llama *Reverie*, en español *Ensoñación*** (autor, 30-12; 0.61.2). Antes era *Pearl Crown*, igual que una evolución, que conserva ese nombre (*Corona de perlas*). *Nacre* sigue siendo *Nácar*. Si dos cosas de los datos vuelven a llamarse igual en inglés y distinto en otro idioma, hay que añadir una nota `§` a la clave en `src/screens/texts.js`.
- **De paso, para que quepan los textos** (también en inglés): la ficha del hangar va algo más apretada, porque antes no cabía entera la de ninguna nave y ahora caben 82 de 96 en inglés y 62 en español (a las demás les falta una o dos líneas, y se desplazan); la de las evoluciones se cortaba en 57 de 86 y ya no; un nombre largo del taller baja de tamaño (`label()` en `screens/common.js`).

**Herramientas**
- `npm run textos`: cuántos textos hay y cuántos faltan en cada idioma. Hoy, **6 641 textos**, dos tercios de ellos de la historia.
- `npm run textos es`: escribe `src/lang/es.js` con todo lo que hay, por secciones, con `''` en lo que falta, y en la historia, quién lo dice y con qué gesto. Respeta lo ya traducido y avisa de lo que ya no se usa.
- *Developer → Language*: ponerse cualquier idioma sin abrirlo a los jugadores, y **Test**, una lengua inventada un 35 % más larga y con marcas `⟦ ⟧`: lo que salga sin marcas no se puede traducir.
- `tests/lang.test.js` falla si hay un texto escrito fuera de `tr`, si una traducción pierde un hueco o una etiqueta, o si un idioma de `READY` no está entero.

**Para abrir un idioma:** `npm run textos es`, rellenar, `npm test` y añadirlo a `READY`.

**Se queda en inglés a propósito:** el modo Developer, el panel F3, la mesa de sonidos y el informe del mando (`OWN` en `scripts/textos.mjs`), y los nombres de las teclas y del jugador.

**Pendiente**
- Las traducciones. **Orden propuesto:** menús y objetos (español, hecho); la historia, cuando el autor cierre sus textos; el japonés al final. Las que salgan de aquí son borradores: antes de vender, que las lea alguien nativo.
- **Japonés:** ninguna de las tres letras lo tiene y hoy sale con la del sistema. Hará falta una cuarta, solo para ese idioma (candidatas con licencia libre: Zen Kaku Gothic New y Shippori Mincho), recortada a los signos que se usen. Tampoco separa palabras: hay que mirar el corte de línea del diario y del visor y el ritmo de las letras (`PACE.letter`).
- Las fichas del hangar que no caben del todo se desplazan; en alemán o polaco serán más.
- El nombre que escribe el jugador no se puede declinar en polaco: las frases tienen que evitarlo.

**Frases en vuelo, tres versiones por suceso** (pedido por el autor, 27-12; escena 2 del capítulo 1): la rápida, la que solo podría decir ese personaje y una en la que se le escapa lo que lleva dentro. Tienen que reflejar su ficha. La tercera sale una vez por capítulo y nunca la primera. Las de Kai, Juno y Fourteen antes del apagón están en el capítulo 1; **las del resto del reparto, en `docs/propuestas/guion-en-vuelo.md`** (747 frases de 22 voces y 16 piques entre ellos). Reglas propuestas: hablan tres por fase; la tercera pide relación +2; con −3 callan; nadie dice el nombre del jugador. Fourteen solo usa el gesto *neutral* hasta las 14:27.

**Fichas de los 25 personajes:** `docs/propuestas/guion-personajes.md` (27-12), pedidas por el autor con el método del *Keeper's Companion* (capítulo 11: hambre, tres capas y voz). Leerlas antes de escribir cualquier diálogo. Reglas del autor: **todos son importantes** (ficha entera para todos) y **las relaciones y el comportamiento deben recordar a *Farscape* y *Guardians of the Galaxy***, sin copiar personajes ni frases. Propuesta mía, pendiente de su opinión: las heridas van de dos en dos, con cada mitad en una persona distinta, repartidas para que hagan falta las dos vueltas; el padre de los hermanos; y las tramas de cada uno.

**El modo historia es un modo especial** (autor, 27-12): fases y misiones escritas a mano, y la historia avanza según las decisiones. No usa los mapas ni las misiones al azar del modo libre.

**El arte ya está:** el autor entregó `VeilFarers-Comms.zip` (270 MB, no está en el repositorio: pedírselo cuando toque). Trae 23 personajes con 10 gestos cada uno, en color y en holograma (460 PNG de 384 × 384 con fondo transparente), atlas, originales de 1254, la consola por capas y `veil-comms.js`, que la dibuja y anima. `contacts.json` da casa, linaje y oficio; los nombres y los diálogos están en blanco. **Ampliación `VeilFarers-Celestiari-Devorador.zip`** (43 MB, 27-12): `celestia`, diplomática celestiari, y `devourer`, con el mismo formato y sin defectos; `contacts-25.json` reúne a los 25. Revisado: el único defecto visto en el primer paquete es el borde de abajo de `celestiari/fear`, con una franja gris y 10 píxeles más corto.

**Primeras muestras** (capturas, ya sustituidas por el paquete)
- Dos personajes de busto, con ocho expresiones cada uno: serena, sorpresa, guiño, susto, risa, rubor, pícara y desdén. Uno, calvo, con bigote y perilla blancos, ojo mecánico rojo y abrigo rojo con un ancla rota; otro, con pelo azul y mechón blanco, auricular y traje de piloto.
- La interfaz de comunicación: marco metálico, a la izquierda el recuadro del retrato con cuadrícula cian, y a la derecha una franja para el nombre y debajo el texto.

**Lo que dicen los libros del autor** (repositorio del VTT, `System/`), para no contradecirlos
- *Corebook*, cap. 1: el Gran Silencio fue un instante; falló la red cuántica (Q-Net), se cerraron las puertas y viajar por el Velo se volvió mortal. Las perlas llegaron años después: en el momento del Silencio nadie las tenía. Un artefacto que haga su función explica por qué esta nave sí puede cruzar.
- La causa «es desconocida, el misterio más profundo». *Alien Species*, historia de la Q-Net: «un proceso automático, una intervención deliberada, o ambas»; nadie dejó un relato que se pueda comprobar. Encaja con dos finales sin romper el canon.
- *Alien Species*: tras el Silencio, algunas naves volvieron con tiempos imposibles o recuerdos incompatibles. *The Silence Engine*, artefacto precursor que algunos creen la causa.
- *Keeper's Companion*, aventura del *Prosperity*: un artefacto precursor sin declarar se activó en una tormenta del Velo y encerró la nave en un bucle de 24 horas. La primera escena se llama *The Approach*, como el juego. Se rompe de cuatro maneras: destruirlo, reprogramarlo, sacarlo de la nave o comunicarse con él.
- *Alien Species*, partes IV y V, ese día y los años de antes: gobierna el emperador Aurelius Magnus, en la llamada Paz Dorada, con la red uniendo a todos. Los ingenieros avisan de fallos de sincronía y de «sucesos que aparecen en los registros antes que sus causas», y casi nadie hace caso. En los últimos registros, unos nodos muestran una sobrecarga y otros un apagado ordenado; varios guardan **una autorización que no corresponde a ningún cargo conocido**, y otros sitúan a Aurelius hablando con los equipos de emergencia. Después, tres años en los que las naves se pierden o vuelven con tiempos imposibles.
- **Cómo lo usa el guion:** la autorización desconocida es la del artefacto de la nave del jugador; la sobrecarga y el apagado ordenado son los dos finales; los sucesos anteriores a su causa son el bucle.
- **Consecuencia de la fecha:** ese día no hay perlas, ni las seis Grandes Casas, ni el Gremio de Exploradores, que son posteriores. Los personajes de las Casas sí salen, porque los rescatados vienen de épocas distintas: para los hermanos, hablan del futuro.
- **Por resolver con el autor:** el *Prosperity*, hoy destino del juego, se pierde unos 103 años después. El borrador propone que sea el capítulo 4, encontrado a través del tiempo, y no el destino final.

**Lo que el juego ya tiene y sirve:** el portal final al *Prosperity* y sus diarios (`src/data/items.js`: «day 1» repetido, el artefacto, Lisa Park), el Devorador que persigue la nave, las naves perdidas en el mapa, los portales con dos caminos y las regiones secretas.

**Decisiones de siempre que también valen aquí:** textos del juego en inglés (la historia se escribe antes en español); las mecánicas de los jefes se descubren jugando, así que ningún diálogo las explica; no se dibujan sprites nuevos, el arte lo entrega el autor.

## Para trabajar

- `npm install`, `npm run dev`, `npm test`, `npm run build`. Antes de cerrar un cambio, ejecuta los dos últimos y guarda también `game/`.
- `src/rules/` no dibuja ni suena, y por eso se prueba en Node. Mantenerlo así.
- `src/controls/pad.js` es igual en el metroidvania salvo dos textos en español; si se cambia, copiarlo.
- En la consola del navegador, `game` permite probar cosas: `game.fresh({ seed, route: [0, 4, 5], ship, missions, known: { devourer: 1 } })`, `game.event(game.g, 'storm')`, `game.step(60, { x: 1 })`.
- El progreso se guarda en `localStorage` con el prefijo `vf-aprox-`. No cambiarlo: se perderían las partidas.
- El empaquetado hace un script por carpeta de `src/`. Dos carpetas no pueden importarse la una a la otra en círculo: el empaquetado falla y lo dice.
- Archivos en UTF-8.

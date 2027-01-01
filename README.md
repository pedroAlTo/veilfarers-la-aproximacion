# Veilfarers Survivors: The Approach (0.77)

Juego de naves en 2D con exploración y mejoras al estilo de *Vampire Survivors*. Se juega en local. **El juego está en inglés y en español**, con la historia incluida; se cambia en la portada. Está previsto que salga también en polaco, alemán, francés y japonés. Esta documentación, en español.

## Jugar

Abre `game/index.html` con doble clic en Chrome, Edge o Firefox. No necesita servidor ni conexión. Si lo tienes en un zip, extrae antes la carpeta entera.

También hay un programa de Windows, sin navegador: `npm run windows` lo deja en `dist/` (`desktop/` y `scripts/windows.mjs`).

| | Teclado | Mando | Móvil |
| --- | --- | --- | --- |
| Mover | Flechas o WASD | Palanca o cruceta | Deslizar el dedo: más lejos, más rápido |
| Disparar | Automático | Automático | Automático |
| Fase lateral: disparar; mantener para cargar | Intro o Espacio | A | Tocar o mantener el botón |
| Poder de la nave (en la fase lateral, X o Mayús; X o RT) | Espacio o X | A, X o RT | Botón |
| Acercar o alejar | Rueda del ratón, + o − | LB, RB | Desde la pausa |
| Elegir mejora | 1 a 5, o flechas e Intro | Palanca o cruceta y A | Tocar |
| Hablar: seguir o contestar una llamada | E o Intro | A o Y | Tocar |
| Elegir respuesta | 1 a 3, o flechas y E | Cruceta y A | Tocar |
| Pausa y mapa | P, Esc o Tab | Menú | Botón |

Si el mando no responde, abre *Gamepad* en el título: dice qué ve el navegador en ese momento y qué probar. Hay que pulsar un botón del mando para que el navegador lo enseñe, y Steam abierto puede quedárselo.

## Cómo funciona

- **La nave nunca se para.** Al pulsar hacia atrás da la vuelta.
- **Once regiones, tres salas secretas y una fase secreta.** Dos misiones en cada región; después, el jefe y los portales.
- **Mapas en vertical, con puertas.** Pasillos, pozos y cruces. La puerta ámbar pide el pase de acceso, la verde su consola, la roja vencer a su guardián, y la azul, la del jefe, las dos misiones.
- **Salas ocultas.** Algunas paredes se rompen y descubren salas que no están en el mapa: cofres especiales, tres naves que solo están ahí, un portal o un jefe secreto. Unas paredes enseñan sus grietas y otras parecen normales hasta el primer disparo. Nunca hacen falta para seguir. El amplificador *Echo Sounder* marca esos muros y lo escondido al pasar cerca: cuanto más nivel, desde más lejos.
- ***The Long Throat*.** La fase secreta, escondida tras una pared de *Inside the Star-Eater*: un pasillo largo con hileras de dientes que se cierran detrás de la nave y no se vuelven a abrir. Al final espera *The Under-Gullet*, una fase lateral mucho más difícil, con el mejor premio.
- **Cañones láser.** Desde la segunda región de cada partida, algunas torretas giran hacia la nave, pintan su línea y disparan un rayo. Dejan de girar justo antes: hay que apartarse entonces.
- **Escudo y vidas, a la vista.** El marcador enseña una barra corta por cada escudo de la nave, que se va rellenando, y en las fases laterales una nave pequeña por cada vida que queda.
- **Siempre dos caminos.** Tras cada jefe se elige entre dos caminos, y no se vuelve atrás. Desde la cuarta región uno de los dos acaba la partida y el otro sigue. Ciertas combinaciones de regiones abren un portal a una sala secreta.
- ***The Slipstream*.** Tras la primera región, y luego cada tres, se abre un tercer portal en el centro: una fase lateral clásica, con objetos que suben de nivel 1 a 15, disparo cargado (más fuerte cuanto mayor es el nivel del arma) y jefe propio. Es opcional; la nave entra con su arma principal, su poder y sus mejoras pasivas, y el resto del arsenal vuelve al salir. Hay dieciséis escenarios, con torretas, sierras, pistones, serpientes y compuertas, y un jefe distinto en cada uno. En el desierto de cristal (*Sea of Glass* y *The Hollow Choir*), los cristales devuelven todos los disparos, los tuyos y los enemigos, y lo que vuelve hiere a cualquiera. En la ciudad del cielo (*The Zenith*), unos trenes sin raíl cruzan la pantalla a toda velocidad: una señal roja avisa en el borde derecho, a la altura por la que vienen, y chocar con ellos es como chocar con el terreno. Hay tres naves; el escudo aguanta un golpe y vuelve a los 2 minutos, y cada golpe más quita entre un cuarto y la mitad del casco. Cada nave tiene su disparo cargado; quien la supera elige un arma élite, y sin perder ninguna gana una nave.
- **Mid-bosses.** 24, dos por entorno. En las fases laterales cortan el paso dos veces antes del jefe; en las regiones salen en las emboscadas, de guardia en las puertas y en las cacerías. Avisan, atacan y, solo entonces, dejan abierto su punto débil un momento.
- **Jefes.** Cada uno llama a sus propias oleadas y tiene sus ataques y defensas; dos llegan apagados y se encienden en el centro de la sala, y tres cambian de forma. Todos entran por la derecha, y hasta llegar a su sitio ni atacan ni se les puede herir.
- **Empezar.** *Start game*: eliges nave, después región y después dificultad. Al principio solo está abierta la primera región; cada una se abre al vencer a su jefe.
- **Dificultades.** *Hard* se abre en cada región al superarla en Normal: los muros hacen daño, los enemigos pegan un 50 % más y aguantan un 75 % más, y la amenaza sube un 50 % más rápido. *Extreme* se abre al superarla en Hard: pegan el doble, aguantan más del doble y la amenaza sube el doble de rápido.
- **La historia, en la pausa.** *Conversations* guarda todo lo que se ha dicho, con sus caras, y deja volver a ver cada escena o un capítulo entero; *Decisions* dibuja en un árbol lo que ya has decidido y lo que dejaste pasar.
- **Modo historia (*Story mode*), completo: ocho capítulos, Hydros Prime y tres finales.** Cada final da una nave. Primera versión para probar; los botones de cada capítulo están para probar sin jugarlo entero. Eres Kai o Juno, dos hermanos que se disputan ser el capitán el día en que todo se para. Zonas y misiones escritas a mano, con un visor por el que hablan los demás: en color si van a bordo, como holograma si están en otra nave. Lo que contestas y lo que haces cambia a quién rescatas, por dónde sigues y cómo te llevas con cada uno. Siempre puedes callarte. Al caer, vuelven a ser las 14:27 en el último punto de control que tocaste: cuesta 1 crédito, luego 2, luego 4, y la cuenta empieza de nuevo en cada zona. Si sales, *Continue* te devuelve al mismo sitio donde lo dejaste.
- **Qué hacer y dónde, en la historia.** Una placa dice el objetivo y a cuántos metros está, una flecha sigue el camino hasta él, y todo lo que lleva tiempo tiene su cuenta atrás. Al caer, lo ya hablado no se repite.
- **El taller de Tikka.** En la historia, cada vez que te matan y al pasar de región, una mecánica que coquetea con las máquinas te atiende entre unas 14:27 y las siguientes. Cobra en *gate tokens*, que sueltan los enemigos y dan las misiones, y vende mejoras permanentes solo para la historia, que se suman a las del taller general, y armas avanzadas. Los núcleos normales también se recogen aquí, y sirven para el taller general.
- **Modo *Classic*.** Las dieciséis fases laterales seguidas, con tres naves. Un impacto sin escudo destruye la nave, las mejoras se conservan hasta el final y hay insignias propias: *options* que vuelan y disparan contigo, barreras, condensadores y naves extra. Se juega por puntos, con un ranking de diez puestos.
- **Dientes y raíces.** El jefe de la fase de carne los hace salir del suelo y del techo, y el del bosque hace lo mismo con raíces.
- **Jefes con mecánica.** Cada uno se protege a su manera, y hay que descubrirlo jugando: solo hay pistas en la imagen y en el sonido, nunca un texto. *The Trench*, por ejemplo, solo se vence desde su estómago, y *The Hive Queen* cruza la pantalla entera a la carga.
- **Mueren a lo grande.** El cuerpo de un jefe se desmonta, cae y estalla durante diez segundos antes de la explosión final.
- **Duro pero justo.** El combate con un jefe va a la velocidad de tu nave: con una lenta, sus avisos, cargas y disparos se frenan en la misma medida.
- **El Devorador (*The Devourer*).** Llega a los 15 minutos y persigue a la nave. Cada región superada lo retrasa 10 minutos, o más con *Cold Trail* en el taller. Matarlo es casi imposible sin la combinación adecuada; quien lo logra abre su nave y una región nueva.
- **Trece sucesos y once misiones.** Balizas, sabotaje, rescate, transmisión, caza de ases, escolta, repetidores, sondas, carga explosiva, mensajeros y grietas.
- **Tiers.** Un filo de color dice el nivel de cada nave y de cada mejora: azul, morado, dorado y diamante, de menos a más.
- **49 armas y 96 naves**, cada una con su velocidad, escudo, blindaje, arma inicial, ventaja y poder. Se coleccionan haciendo cosas especiales. Cada jefe de región da la suya al vencerlo por primera vez; otras piden hazañas o misiones, y once están perdidas en el mapa, tras un muro que se rompe: solo se ve su silueta hasta que se tocan. Tres más, *Goshawk*, *Swift* y *Aeon*, son el premio de cada final de la historia; siguen cerradas porque los finales aún no están. Al conseguir una, la partida se para y la presenta.
- **Casas, ancestros y facciones.** Veinte naves, una por cada uno, con ilustración propia. Como el resto de la flota, giran de verdad al volar: al subir enseñan el lomo y al bajar, el vientre. Las 72 primeras naves llevan ya el arte mejorado del autor.
- **Mejoras.** Al subir de nivel o abrir un cofre gira la ruleta y se elige una. Azul da 1 nivel y se acabó. Morado, dorado y diamante vuelven a girar la ruleta solo para esa pieza: del diamante puede salir dorado (50 %) o azul; del dorado, morado (50 %) o azul; del morado, siempre azul. Con mucha suerte, un diamante vale 5 niveles. Armas y módulos llegan al nivel 10. Se llevan hasta 6 módulos.
- **Arma propia.** El arma con la que sale cada nave llega al nivel 20. Desde el 10 suma un efecto que depende del arma y del color de la nave, cada vez más fuerte.
- **Evoluciones.** Dos piezas a nivel 10 (módulos o armas) dan una evolución, que se suma a ellas y llega al nivel 20; desde el 10 sirve para otra. Un arma a nivel 10 evoluciona si llevas su módulo. Hay más armas al superar más de 3, 6 y 10 pantallas sin morir. El campo del Velo debilita los disparos que te dan y, con la armadura, llega a apagarlos.
- **La nave también crece.** De salida, la corriente vuela a 108 en el mapa y a 116 en la fase lateral. Con cada nivel: +2 de casco y un 1 % de velocidad, ataque y resistencia. En el taller, *Rising Damage*, *Rising Speed* y *Rising Resistance* lo suben al 2 y al 3 % por nivel.
- **Pantalla llena.** Con muchos disparos tuyos a la vez se dibujan enteros 40 y los demás son puntos de luz que hacen el mismo daño; los cristales de experiencia se juntan en otros más gordos que valen lo mismo. Los disparos enemigos se ven siempre. **F3** enseña a qué velocidad va el juego.
- **Volver a la pantalla principal.** Todas las pantallas llevan el botón *Main screen*. A mitad de una partida pide confirmación y se conserva lo ganado; la historia queda guardada donde estaba.
- **Cofre diamante.** Un 0,5 % de los cofres: cinco opciones y el doble de probabilidad de calidad alta.
- **Taller (*Workshop*).** Los núcleos que sueltan élites, jefes y misiones se cambian por mejoras permanentes.
- ***Upgrades*.** Desde el título: todo lo que has llevado alguna vez. Lo que falta sale tapado.
- **Trampas de las zonas.** Los elementos de las fases laterales también están en ocho de los mapas normales: bocas de dientes, raíces, tentáculos, estalactitas y columnas de energía, según la zona. No siempre actúan, y avisan con más tiempo a las naves lentas. Que te atrapen es un golpe fuerte; se rompen o se bajan a disparos.
- **Amenaza.** Los enemigos crecen con el reloj, y desde el minuto 15 cada vez más deprisa: hacia el minuto 54 van por 70. En el Slipstream ese reloj se para.
- **Obstáculos propios de cada fase lateral.** Bocas de dientes en la carne, abiertas o cerradas; columnas de energía en el templo; tentáculos que crecen y persiguen (carne y lava), y en el panal unos atacan como un aguijón y otros escupen miel; estalactitas de hielo y espinas de lava. Chocar con el terreno quita todo el escudo, o la nave si no queda.
- **The Eclipse Way.** La fase lateral del templo es una avenida al aire libre sobre una ciudad en ruinas, con siete distritos que cambian de orden en cada partida, monumentos de mármol que hay que sobrevolar y, al final, las puertas del templo donde espera *The Ouroboros*.
- **Glacier Throat.** La fase lateral del hielo: carámbanos que tiemblan antes de caer, otros que cierran el paso hasta que los rompes, y sierras medio enterradas en el suelo que hay que sobrevolar.
- **Fases laterales más abiertas.** El suelo y el techo ocupan un 40 % menos, con algún saliente grande donde el paso se estrecha, y piezas de cada fase pasan en sombra por delante de la cámara, sin tapar nunca un peligro.
- **Fases vivas.** Neblina en el hielo que se aparta al paso de la nave, reflejos, lava que fluye bajo un manto de polvo, luciérnagas y bandadas de pájaros en el bosque, y bancos de peces en el mar.
- **Enemigos que no van en línea recta.** Serpentean, avanzan a tirones, te adelantan y disparan desde detrás, revolotean a tu alrededor o se lanzan contra ti. Sus disparos persiguen, van en zigzag, esperan en el aire o se abren en abanico; algunos dejan minas. **Los que persiguen se estrellan contra las paredes, y también caen a tiros.**
- **Solar Forge.** La fase lateral del fuego: boquillas en el suelo y el techo que avisan con una llama pequeña antes de la llamarada, espinas y tentáculos de lava, y lenguas de fuego.
- **The Gullet.** La fase lateral de la carne, por dentro de algo vivo: órganos que se balancean y hay que esquivar, ojos que siguen a la nave, bocas de dientes, tentáculos y una masa que flota en medio y obliga a elegir camino. Al final late un corazón enorme, y delante cuelga *Systole*: solo le duele el cristal de la frente. Cuando cae, el corazón sigue latiendo y tú decides: irte y perdonar a la bestia, o dispararle hasta matarla y abrir otro portal. Cada golpe sacude toda la pantalla y hace caer del techo huesos y trozos de carne: los grandes hacen daño.
- **The Craw.** Más adentro, la misma carne en otro orden. Es donde espera *The Gorger*.
- **Amber Combs.** La fase lateral de la colmena: suelo y techo de panal y ámbar, tentáculos, muros que se abren a tiros y las cuatro clases de abeja. Al fondo espera *The Hive Queen*.
- **Drowned Docks.** La fase lateral del astillero es un desguace en marcha. Sus ganchos salen disparados del suelo y del techo: que te atrapen no hace daño, pero arrastran la nave hasta estrellarla. Empuja en sentido contrario y acaban soltando. Hay también electroimanes que bajan y balas de chatarra que cierran el paso.
- **The Overgrowth.** Un jardín orbital abandonado: bocas que saltan del suelo, ruedas de espinas y zarzas que crecen hasta cerrar el paso. Ábrete camino a tiros.
- **Cold Storage.** Un archivo criogénico con lo que guardan sus tanques al fondo. Sierras, pistones y pinzas que se cargan antes de salir, placas que aprietan y rayos de pared a pared.
- **Hydros Prime.** Un arrecife vivo: morenas, estrellas en su tallo, púas por turnos y muros de coral. **Las corrientes cambian de golpe la velocidad de la nave;** entre unas y otras hay tramos en calma y huecos por los que pasar. Al final espera el Leviatán: muerde, suelta burbujas que paran el tiempo, cruza la sala como una serpiente y escupe un aliento del que solo salva una de esas burbujas.
- **Abyssal Trench.** El mismo arrecife en calma, sin corrientes. Al fondo hay una sola luz: es el señuelo de *The Lurker*, el pez abisal.
- **Red Wake.** Dentro de un pecio partido que sigue en marcha: brazos, arietes, sierras que orbitan, cuchillas y muros de casco.
- **Modo desarrollador.** Botón *Developer* de la portada: eliges jefe (los 35, y el Devorador), mid-boss (los 24, en su fase lateral o en su región) o fase (lateral o normal, pestaña *Stages*, cada una con su captura), nave, armas, mejoras, nivel, minuto y el reloj del Devorador, y empiezas delante de él. Pestañas *Story* y *Decisions*: la historia desde cualquiera de sus regiones o finales, con las decisiones, las relaciones y la amenaza que elijas (la mitad, si no se toca). Nada de eso cuenta para los récords ni desbloquea naves, ni toca tu historia.
- **Capítulos.** Cada capítulo de la historia aparece en *Story mode* cuando llegas a él, y se puede repetir con lo que habías decidido hasta entonces.
- **Música.** Los temas que vas oyendo se quedan en la sección *Music* de la portada, para escucharlos cuando quieras. Las dos canciones del autor llevan su letra, también en los créditos: cada hermano tiene la suya.
- **Segador.** A los 18 minutos en una región aparece el Reaper, que no muere.

## Carpetas

| Carpeta | Qué hay |
| --- | --- |
| `game/` | El juego terminado. Lo escribe `npm run build`; no se edita a mano |
| `src/data/` | **Aquí se ajusta casi todo**: armas, módulos, evoluciones, naves, enemigos, regiones, misiones, taller y textos |
| `src/rules/` | Reglas, sin dibujo ni sonido: partida, mapa, misiones, sucesos, poderes, evoluciones y progreso guardado |
| `src/story/` | El guion que se juega: personajes, capítulos, frases en vuelo y charlas del taller. Para cambiar un diálogo se toca solo aquí |
| `src/draw/` | Dibujo con WebGL2: naves, enemigos, energía, fuego, paredes, luces e iconos |
| `src/screens/` | Título, taller, colección, mejoras, marcador (barras de escudo y naves que quedan), avisos, pausa y mando |
| `src/lang/` | Los idiomas: el motor y una tabla por cada uno. Inglés y español, enteros (el español, borrador por corregir); polaco, alemán, francés y japonés, preparados y vacíos |
| `src/intro/` | El arranque: negro, *Altor Games Studio presenta*, el logo de VeilFarers y la portada. Los tiempos, en `OPENING` (`opening.js`) |
| `src/controls/`, `src/sound/`, `src/styles/` | Mando y teclado, sonido, estilos |
| `src/art/` | Dibujos ya recortados. Los escriben `scripts/cut.py` y, los de la fase lateral, `scripts/modules.py`, y, los jefes por piezas, `scripts/rigs.py`, y los adornos de los muros, `scripts/walls.py`; los cañones láser de las regiones, `scripts/cannons.py`; la miel y las abejas, `scripts/honey.py`; los tentáculos (panal, carne y lava), `scripts/stalk.py`; los carámbanos, `scripts/icicle.py`; la avenida del eclipse y su templo, `scripts/avenue.py`; el desierto de cristal, `scripts/vidrio.py`; el hielo, la forja, la colmena y el desguace con su gancho, `scripts/yards.py`; las dos fases que toman el dibujo de otra con otros colores, `scripts/dress.py`; la garganta de carne, `scripts/gullet.py`; la ciudad del cielo, `scripts/cenit.py`; las espinas de lava, `scripts/spine.py`; las naves que alabean, `scripts/wings.py`; los mid-bosses, `scripts/midboss.py`; los retratos del visor, `scripts/comms.py` |
| `art/` | Láminas, naves, entornos e iconos originales |
| `docs/propuestas/` | Ideas por aprobar y guiones; también lo que encargó el autor para el desierto de cristal (`fase-desierto-de-cristal.md`), y el prompt con el que se generó la canción del menú (`cancion-del-menu.md`). De ahí, en el juego está la historia entera y las frases en vuelo. `guion-historia.md` es el borrador del modo historia, para que lo edite el autor, `guion-capitulo-1.md` a `guion-capitulo-8.md` la historia entera en español, con `guion-hydros-prime.md` entre el 4 y el 5 y `guion-finales.md` con los tres finales, para corregirlos (el juego lleva el mismo texto, en español y en inglés), `guion-personajes.md` las fichas de los personajes y el tono y `guion-en-vuelo.md` lo que dice cada uno durante la partida |
| `docs/imprimir/` | Para revisar en papel: en `pdf/`, el guion en español (completo, hasta el 7, o hasta el 8 sin los finales), el árbol de decisiones y las hojas de jefes, todos con sitio para escribir; al lado, lo que hace falta para rehacerlos |
| `docs/objetos/` | Lista de todo lo que se recoge y se mejora, con lo que hace, cuándo no hace nada y en qué se gasta (abrir `index.html`). La escribe `npm run objetos` con los datos del juego |
| `docs/evoluciones/` | Kit para diseñar armas, módulos y evoluciones (abrir `index.html`). No forma parte del juego |
| `docs/sonidos/` | Mesa de sonidos: qué suena en cada suceso, para escucharlo y cambiarlo (abrir `index.html`). *Turret Fire* suena a ráfagas, al ritmo del arma. En el juego está en `sonidos/index.html`: guarda en `sonidos/config.js`, que el juego lee. Para dejarlo fijo, `node scripts/sounds.mjs config.js` |
| `docs/revision-arte/` | Revisión de arte: cada pieza por región, a su tamaño real, para decidir si encaja (abrir `index.html`). No forma parte del juego |
| `docs/direccion-arte/` | Dirección de arte: el texto (`DIRECCION.md`) y la página para configurarla sobre el propio juego (`index.html`) |
| `tests/` | Pruebas y piloto automático |

## Desarrollo

Decisiones, estado y pendientes: [HANDOVER.md](HANDOVER.md).

`npm install`, `npm run dev`, `npm test`, `npm run build`. Para volver a recortar las láminas: `python3 scripts/cut.py` (Pillow y numpy, alrededor de un minuto) y `python3 scripts/kit.py` para el metal de los menús.

Naves del autor con alabeo, nuevas o para cambiar el dibujo de una: `python3 -I scripts/wings.py <carpeta del paquete> [ids]` (se puede partir en varios a la vez, cada uno con sus ids). Los pasos están en [HANDOVER.md](HANDOVER.md), en *Naves que alabean*.

`node tests/bot.js 1 8 1 1 vanguard`: el piloto automático juega las semillas 1 a 8. Con el cuarto número a 0 elige las mejoras al azar; el último dato es la nave.

**Textos e idiomas.** Todo lo que se lee en una pantalla se escribe dentro de `tr('…')`, con la frase entera. `npm run textos` cuenta lo que falta en cada idioma y `npm run textos es` prepara su tabla para rellenarla. **El español está entero:** se elige en la portada y se corrige en `src/lang/es.js`. Un texto nuevo necesita también su frase en español, o `npm test` avisa. Si una misma palabra inglesa es dos cosas, se separan con una nota que no se ve: `tr('Open§region')`. Para ver qué se escapa y si cabe, *Developer → Language → Test*. Los detalles, en [HANDOVER.md](HANDOVER.md), en *Idiomas*.

Un objeto nuevo necesita su dibujo en `src/draw/`. Si le falta, la partida sigue y el error sale en la consola del navegador; la imagen ya no se congela. Si al navegador se le cae la tarjeta gráfica (pantalla en blanco), el juego se pone en pausa y se vuelve a pintar solo (`src/draw/stage.js`).

## Origen

- Los dibujos salen de las láminas aportadas por el autor (carpeta `art/`). Las piezas de la interfaz, también del autor, las prepara `scripts/kit.py`.
- La Crimson Skarrh es el plano de la nave que usa el VTT.
- VeilFarers es una creación de Pedro Almagro Torrecillas (Altor Games Studio). Los créditos del juego están en `src/story/credits.js`: un tema nuevo se apunta ahí con su autor.
- Los mapas se generan por código. Las dos canciones (*Louder Than the Dark*, instrumental al inicio y cantada en los créditos con el hermano, y *The Harmony in Dissonance*, en los créditos con la hermana) son del autor, hechas con Suno Pro (uso comercial); el resto de la música, de Joel Steudler (*Sci-Fi Action* y *Epic Adventure*); efectos de Kenney (CC0), 344 Audio y varios sueltos entregados por el autor. Licencias en `docs/licencias/`. Los sonidos que no se pueden repartir sueltos solo están dentro del juego construido (`game/art/sounds.js`), y de ahí los toman `npm run build` y la mesa. Las letras son Cinzel, Michroma y Smooch Sans (licencia OFL).
- Los jefes, las regiones y los diarios son añadidos: *The Derelict's Secret* solo describe el campo de asteroides y el *Prosperity*.

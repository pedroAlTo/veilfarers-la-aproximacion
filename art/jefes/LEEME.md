# VeilFarers Survivors · Jefes modulares v4

Abre VeilFarers-Bosses-v4.html en un navegador moderno. El archivo funciona sin conexión. Puedes moverlo fuera de la carpeta. El kit es independiente del juego principal.

## Controles

- **Secuencia** muestra el combate con piloto automático invulnerable y puntería asistida. El primer encuentro que se abre es Boreal.
- **Pilotar** permite usar WASD o las flechas y espacio. Con el ratón o el dedo mantén pulsado y arrastra para pilotar y disparar. P pausa y R reinicia. La corriente de Fosa desvía los disparos.
- **Puntos débiles** identifica qué se puede alcanzar en ese momento.
- **Despiece** descarga los PNG por separado al pulsarlos. También puedes exportar el atlas y los datos del jefe seleccionado. Los botones Animar, Abrir y Cerrar permiten inspeccionar las seis bocas. En Fosa también se mueven las valvas.

## Encuentros

Se mantienen los identificadores originales. El catálogo incluye once enfrentamientos y 66 piezas. El escenario 10 queda libre. Selecciona por id o por index y evita deducir el número de escenario de la posición en el catálogo.

| Escenario | Jefe | Cómo vencerlo |
| --- | --- | --- |
| 01 · Threshold Station | Bastión IX | Alinea los disparos con el reactor al separarse las dos compuertas. Cada batería tiene dos bocas de fuego. |
| 02 · Asteroid Belt | Quebranta | Destruye la refinería, las dos mitades y sus cuatro fragmentos. |
| 03 · Inside the Star-Eater | Sístole | Sigue el cristal alargado de la frente. El giro de la cabeza cambia la posición y la inclinación del objetivo. |
| 04 · Veil Storm | Véspera | Identifica el cristal rosa entre dos reflejos que devuelven el fuego. |
| 05 · Cryo Rift | Boreal | Dispara a los enganches de los tres carámbanos. Solo la caída sobre la serpiente produce daño. |
| 06 · Solar Foundry | Caldera | Persigue las seis vértebras activas desde la cola hacia la cabeza. |
| 07 · Orbital Garden | Dionea | Cierra las tres flores antes de que rebrote la primera. Cada tallo tarda ocho segundos en regenerarse. |
| 08 · Eclipse Temple | Meridiano | Sal de la marca cuando se fije. Si te captura una garra, mantén pulsado el disparo hasta liberarte. Destruye los sellos de ambos brazos y ataca el núcleo. |
| 09 · Amber Hive | Vespa real | Corta el suministro de obreras. Cada obrera entregada devuelve alimento a la reina. |
| 11 · Abyssal Reef | Fosa | Cuando las valvas se abran, dispara a la bombilla. Compensa el remolino y evita la boca. El ojo forma parte del cráneo. |
| 12 · Crimson Wreck | Almirante Rojo | Rompe los cabrestantes de las cadenas y remata el reactor. Los cuatro cañones de cubierta disparan incluso después de perder las anclas. |

## Integración

Cada carpeta contiene un atlas PNG de 1664 × 1408 (2048 × 1536 para Boreal), los sprites con fondo transparente y rig.json. jefes.json reúne los montajes. Cada rectángulo de frames indica x, y, ancho y alto dentro del atlas. Los puntos son locales al recorte PNG con su margen. El origen está arriba a la izquierda, X aumenta hacia la derecha e Y hacia abajo. Los ángulos están en radianes y los giros positivos siguen las agujas del reloj. El área lógica de la demo mide 1200 × 620.

- **Bastión IX** usa door dos veces, con una de las copias girada media vuelta. gate controla recorrido y periodo. truss une la estructura con el cuerpo. Los puntos de salida se encuentran en weapon.muzzles.
- **Bocas** utiliza un mismo punto del mundo para el pivot de skull y el de jaw. Multiplica el ancho deseado por el inverso de frames.skull.rect[2] para obtener la escala de la cabeza. La escala de la mandíbula incluye mouth.scale[1]. Interpola entre mouth.closed y mouth.open. Dibuja primero la mandíbula.
- **Sístole y Fosa** usan puntos del propio cráneo. VF.local aplica el mismo giro y escala que el renderizado. En Sístole se evalúa una elipse rotada mediante crystal, crystalRadii y axis. En Fosa, bulb localiza la bombilla y eye sirve de referencia para colocar efectos. Las valvas comparten el eje superior de apertura. El tirón alcanza la nave, los proyectiles de ambos bandos y las partículas.
- **Boreal** usa 14 tramos de nieve y hielo, una punta caudal y una cabeza con mandíbula independiente. La tabla spine especifica el orden, la anchura y la onda. VF.spine calcula una curva y reparte los pivotes por distancia recorrida. El impacto se evalúa sobre los tramos dibujados. iceMounts sitúa los tres soportes. La demo se abre en Cryo Rift.
- **Meridiano** alterna upper y forearm en ocho tramos telescópicos por brazo. Cada pivot se une al end anterior. El cuarto nudo contiene el sello vulnerable. El arma sigue la posición fijada antes de la embestida. El agarre termina tras tres disparos de resistencia o con la pérdida de un punto de escudo.
- **Vespa real** separa cabeza, mandíbula, tórax, abdomen y alas. Los tres puntos del tórax son neck, waist y wingHinge. Dibuja el ala posterior antes que el abdomen y el ala delantera sobre el tórax.
- **Almirante Rojo** mantiene los dos anclajes en body.mounts. body.muzzles contiene los cuatro puntos de disparo, medidos en los cañones ilustrados en el casco. La posición de los proyectiles se calcula en cada salva con independencia de las cadenas.

Ejemplo para dibujar una mordida con articulacion.js, el atlas decodificado en imagen y los datos del jefe en rig.

```js
const apertura = (1 - Math.cos(segundos * 3.4)) / 2
const shapes = VF.mouth(rig, {x: 510, y: 272}, 340, apertura)
VF.draw(ctx, imagen, rig, {shapes})
```

VF.pose genera piezas y objetivos. combate.js calcula los impactos y las transiciones. taller.js contiene el piloto, los efectos y la interfaz. El decorado del banco de pruebas es visual. Las zonas de contacto son aproximaciones geométricas. Los efectos de luz y corriente se generan en tiempo real.

Para reconstruir el HTML, ejecuta `node compilar.cjs` con Node.js 18 o posterior. El compilador lee cada rig.json y su atlas. Si sustituyes un PNG individual, cambia también la región del atlas y sincroniza jefes.json. Ejecuta `node pruebas.cjs` para repetir las 22 simulaciones y las verificaciones específicas de impactos, agarres y succión.

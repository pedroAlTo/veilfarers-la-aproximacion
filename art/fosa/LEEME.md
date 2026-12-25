# Fosa · Cámara gástrica

Abre VeilFarers-Fosa.html sin conexión. Pulsa Entrar, mueve la nave con las flechas o WASD y dispara con espacio. También puedes arrastrar la nave para disparar y moverte. P pausa la acción. La nave se orienta hacia el órgano y dispara en horizontal.

## Encuentro

La escena empieza después de que Fosa se haya tragado a la nave. Al alcanzar el órgano 14 veces, la cavidad se contrae y expulsa la nave por el pliegue de la izquierda. Las siete glándulas acumulan una gota antes de soltarla. El ácido sube y su superficie sigue la pared inclinada. Tanto las gotas como la superficie provocan daño. La demo usa cinco puntos de casco, 29 segundos como límite y una breve inmunidad después de cada impacto. Son valores ajustables, independientes del equilibrio de la partida real.

## Archivos

- png/estomago.png es el fondo irregular de 1672 × 941, sin nave ni objetos interactivos.
- png/anclaje.png, tendon.png y organo.png componen la pieza suspendida.
- png/glandula.png, gota.png y salpicadura.png son piezas independientes con transparencia.
- png/acido-0.png a acido-7.png son ocho muestras de superficie para un motor de sprites. La demo usa ondas continuas de Canvas y burbujas. Cada muestra cubre 512 × 320 con el nivel medio a 14 px del borde superior. Repite en horizontal y prolonga hacia abajo con verde oscuro.
- png/vanguard.png es la nave de prueba. vista.png enseña la escena compuesta.
- fosa.json recoge el contorno, los puntos de anclaje, la salida y los parámetros. El origen se sitúa arriba a la izquierda.

## Integración

Carga fosa.js y entrega las imágenes ya decodificadas en un objeto con sus nombres sin extensión. Crea la instancia mediante VFFosa.create(canvas, imagenes, ajustes, evento => {}). Llama a reset() al entrar. La función step(dt, {x, y, fire}) acepta tiempo en segundos y ejes de −1 a 1. Usa pasos de 1/120 s y render() una vez por fotograma. state() devuelve la fase y los valores del encuentro. El callback recibe hit, damage, spit, escape y lost. La demo emite también fosa:escape en window. El punto de retorno al combate exterior y la persistencia del casco se deciden al integrarlo con el juego. La demostración termina al salir del estómago.

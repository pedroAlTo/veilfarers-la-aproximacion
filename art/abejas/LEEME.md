# VeilFarers · Abejas de Vespa Real

Cuatro abejas de perfil con un ciclo de vuelo de cuatro fotogramas. VeilFarers-Abejas.html funciona sin conexión. Puedes comparar el tamaño con la nave, pausar, seleccionar una pose y descargar el atlas elegido.

## Atlas y PNG

Cada atlas tiene cuatro filas y cuatro columnas, sin separación entre celdas. La fila 0 contiene la obrera, la 1 la exploradora, la 2 la guardiana y la 3 la recolectora. Lee las columnas de izquierda a derecha y repite el ciclo 0, 1, 2, 3. Cada fotograma dura 50 ms a velocidad normal. Para los enjambres, arranca cada abeja en una columna distinta.

El tamaño del archivo indica el lado de la celda, incluido el margen transparente. Para una nube de abejas usa las celdas de 16 o 24 px. Para las que el jugador deba identificar o esquivar, prueba 32 o 48 px. Los tamaños 64, 128 y 256 px permiten ampliaciones. Cada tamaño dispone de un atlas en atlas/ y de fotogramas individuales en png/. En modulos/ se incluyen los cuerpos sin alas y el ala articulada.

abejas.json contiene rectángulos [x, y, ancho, alto] medidos desde la esquina superior izquierda de cada atlas. El anclaje se sitúa en el centro del cuerpo y se mantiene fijo durante el aleteo. Si el motor usa anclajes relativos, usa (0.5, 0.625). En el atlas de 24 px equivale a (12, 15). Invierte la escala horizontal para volar hacia la derecha.

## Uso en Canvas

Carga vuelo.js y el PNG del atlas como imagen. Estas dos llamadas dibujan la fila de la exploradora mirando a la izquierda.

```js
const f = VFBees.frame(performance.now(), 50, indiceAbeja % 4)
VFBees.draw(ctx, atlas, 1, f, x, y, 24, false)
```

Para reconstruir la demo con Node.js ejecuta node compilar.cjs. El paquete contiene recursos de animación y una demostración independiente. No modifica las reglas de combate.

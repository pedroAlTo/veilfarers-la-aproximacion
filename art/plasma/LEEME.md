# Indicadores de energía · VeilFarers

Abre VeilFarers-Plasma.html sin conexión. Ningún PNG lleva texto. En la demo los nombres y porcentajes están fuera de la imagen. La primera barra representa la habilidad y la segunda mide el disparo que se prepara al mantener pulsado. Al soltar, la demo lanza el disparo y vacía el tubo. Los 2,6 s de carga son una referencia visual.

## Integración en el HUD

Carga tubos.css después de los estilos del HUD y tubos.js tras cargar la interfaz. Llama a const desmontar = VFPlasma.hud() una vez creados los botones. Para retirar el efecto llama a desmontar(). El adaptador conserva la pulsación original y los elementos de texto que decidas superponer. El botón conserva el marco del juego. En una interfaz independiente se incluye steel.webp.

En la disposición actual, #power es la habilidad superior y #nova corresponde al disparo inferior dentro de .drift. Fuera de .drift, #nova vuelve a ser la habilidad. El adaptador lee la anchura del elemento b que usa el juego (0–90 %) y la clase ready. Un poder mientras se consume no emite rayos. También puedes fijar un color al montar cada botón mediante VFPlasma.mount(elemento, 0, 'wave') o 'nova'.

Para Canvas 2D usa VFPlasma.paint(ctx, 270, 56, valor, segundos, listo, movimientoReducido, 0, 'wave'). Dibuja en un canvas exclusivo transparente sobre el marco. Valor va de 0 a 1. Para la habilidad usa 'nova' y la altura del botón correspondiente. El plasma requiere valor 1 y listo verdadero. El estado de carga es independiente del color del texto. No sustituye las reglas de disparo, los controles ni el cálculo de daño del juego.

## Sprites a doble resolución

Cada atlas tiene 4 columnas y 4 filas. Se lee de izquierda a derecha desde arriba. Las primeras cuatro celdas representan 0, 25, 50 y 75 %. Las otras 12 forman la animación al 100 %. Para movimiento reducido basta con la primera celda cargada. Los PNG se renderizan aparte del motor, por lo que la mezcla de luz varía ligeramente respecto al Canvas.

Para un valor intermedio dibuja el tubo vacío y encima la zona del relleno recortada desde el extremo izquierdo. La región en el PNG empieza en x = 36 y mide 462 píxeles. Dibuja una anchura de 462 multiplicada por la fracción de carga. Al llegar al máximo pasa al ciclo de plasma. Las dimensiones y secuencias están en tubos.json.

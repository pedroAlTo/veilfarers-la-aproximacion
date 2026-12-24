# Lluvia de miel · Vespa Real

Abre VeilFarers-Lluvia-de-miel.html. Funciona sin conexión. La secuencia automática deja que una gota caiga sobre la nave. Con Pilotar puedes esquivarla con WASD, las flechas o arrastrando sobre la escena. P pausa y R repite. Los ajustes se aplican a la prueba en curso.

## Recursos

El atlas miel.png mide 1280 × 1280. Cada celda y cada PNG de la carpeta png mide 320 × 320 con transparencia. miel.json incluye los rectángulos [x, y, ancho, alto], el pivote en píxeles desde la esquina superior izquierda de cada celda y el radio de impacto del bulbo. Los números de la tabla comienzan en cero.

| Índices | Piezas | Uso |
| --- | --- | --- |
| 0–5 | Ámbar, espiral, gema, doble, hilo, esfera | Seis proyectiles de miel |
| 6–7 | Brote y estirada | Aviso antes del desprendimiento |
| 8–11 | Panal, arco, astilla, cera | Restos que giran y caen |
| 12–15 | Suelo, impacto, perlas, cubierta | Salpicaduras y señal sobre la nave |

## Integración

Carga miel.js antes de llamar a VFMiel. El simulador recibe coordenadas del mundo, con Y positiva hacia abajo, y tiempo en segundos. La demo usa un espacio de 1200 × 620. En otra escala ajusta la transformación de coordenadas del juego.

```js
const lluvia = new VFMiel.Rain({ speedFactor: 0.30, slowSeconds: 2.5 })

// Ejecuta una vez cuando el aguijón golpee el techo.
function golpe(x, y, techo) {
  lluvia.strike({ x, y, lanes: [226, 105, 360, 505, 625, 708], ceiling: techo })
}

// Ejecuta en cada paso de simulación. techo(x) y suelo(x) devuelven alturas.
function actualizar(dt, nave, suelo, direccion) {
  lluvia.advance(dt, { x: nave.x, y: nave.y, radius: 14 }, suelo)
  const velocidad = nave.velocidadBase * lluvia.speed
  nave.x += direccion.x * velocidad * dt
  nave.y += direccion.y * velocidad * dt
}
```

El golpe suelta seis gotas y 24 restos. Solo el bulbo aplica la ralentización. Los hilos y las partículas son visuales. Los impactos sucesivos reinician el tiempo sin multiplicar la penalización. El ataque no quita vida. Usa lluvia.ratio para la barra, lluvia.slow para los segundos restantes y lluvia.reset() al salir del combate. Las listas slots, drops, debris y fx alimentan el dibujo. escena.js muestra el montaje, el movimiento de la reina y la superposición de miel sobre el casco.

El HTML y el GIF ilustran el ataque aislado. Para reconstruir el HTML ejecuta node compilar.cjs en esta carpeta. Para verificar la simulación ejecuta node pruebas.cjs. El GIF muestra un ciclo de ejemplo y usa efectos de luz simplificados.

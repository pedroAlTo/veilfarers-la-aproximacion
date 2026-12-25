# VeilFarers · Compuerta de iris

Abre VeilFarers-Diafragma.html sin conexión. Puedes cambiar de escena, alternar entre apertura y cierre, inspeccionar los pasos con el deslizador y ver la transparencia con un fondo a cuadros. Los fondos solo pertenecen a la demostración.

## Uso con sprites

Reproduce frames/iris-00.png hasta iris-24.png sobre la escena y el HUD. Son 25 PNG RGBA a 960 × 540. A 30 fps el recorrido dura 0,8 s. Mantén el fotograma 24 mientras se cambia la escena. Reproduce la secuencia en sentido inverso para abrir. El primer fotograma es transparente y los fotogramas 21 a 24 son opacos en toda la pantalla. Las hojas se recogen antes de que se separen las dos mitades de la compuerta.

## Uso en el juego con Canvas

Añade un canvas transparente de pantalla completa, por encima de la interfaz y sin eventos de puntero cuando está abierto. Usa un canvas independiente porque el motor del iris limpia su superficie al dibujar. Carga diafragma.js como script o impórtalo por sus efectos. Las rutas de load son relativas a la página. Sirve los PNG desde el mismo origen. El HTML de muestra ya lleva las imágenes incorporadas.

```js
const canvas = document.createElement('canvas')
Object.assign(canvas.style, {
  position: 'fixed', inset: '0', width: '100%', height: '100%',
  pointerEvents: 'none', zIndex: '10000'
})
document.body.appendChild(canvas)
const arte = await VFIris.load('png/')
const puerta = VFIris.create(canvas, arte)
function ajustar() {
  const d = Math.min(devicePixelRatio || 1, 2)
  puerta.resize(Math.round(innerWidth * d), Math.round(innerHeight * d))
}
addEventListener('resize', ajustar)
ajustar()

async function cambiarDeFase(cargarSiguienteFase) {
  return puerta.transition(cargarSiguienteFase, { close: 780, hold: 180, open: 690 })
}
```

El cambio se ejecuta una sola vez, con las hojas selladas. La puerta espera a que se resuelva la promesa de carga y respeta el tiempo mínimo de espera. Las duraciones se indican en milisegundos. Una segunda llamada simultánea devuelve false. Si la carga falla, la puerta vuelve a abrirse y se propaga el error. El juego decide si pausa la simulación y los controles durante este intervalo. Con movimiento reducido se omite el recorrido mecánico y se mantiene el cambio a cubierto.

Para controlar el progreso desde otro sistema usa puerta.draw(valor), desde 0 hasta 1. Para consultar el estado usa puerta.progress y puerta.busy. Es posible pasar un mapa de URL con panel, hoja y buje a VFIris.load en lugar del directorio.

## Despiece

- panel.png contiene el mamparo completo con la apertura transparente. izquierda.png y derecha.png son sus dos mitades.
- hoja.png se reutiliza ocho veces con un desfase de 45 grados entre pivotes. El recorte de solape lo resuelve el código.
- cierre.png es el cerrojo de alta resolución. buje.png es la versión ligera del motor.
- sellado.png contiene la cortinilla cerrada a 1672 × 941.
- diafragma.json incluye dimensiones, puntos de montaje y orden de animación.

La versión Canvas utiliza solo panel.png, hoja.png y buje.png. La textura del metal procede de los recursos de interfaz de VeilFarers. La secuencia PNG y la versión interactiva pueden diferir ligeramente en el suavizado de contornos y los reflejos.

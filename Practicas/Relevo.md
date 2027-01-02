# Cuando el yunque cambia mientras llega un golpe

Desde Practicas ejecutar con Node. La segunda invocación guarda la matriz y ejemplos por cuadro en un archivo nuevo.

    node Relevo.cjs
    node Relevo.cjs final.json

[Simulador](Relevo.cjs) · [Prueba previa de regreso a cámara](Regreso.md)

## El caso que revela la pérdida

El octavo golpe del yunque 1 ocurre a los 300 ms. El puesto sale de cámara a los 340, recibe un yunque nuevo a los 380 y vuelve a verse a los 400. El primer golpe del yunque 2 se muestra desde los 450. A los 500 llega el aviso atrasado del yunque 1.

A los 520 ms, usar el último mensaje dibuja un golpe ajeno de 220 ms. Comparar los números 8 y 1 en un único contador y luego filtrar por objeto oculta ambos. Conservar por separado la secuencia de cada yunque mantiene el golpe correcto con 70 ms de recorrido.

## Decisión de diseño

- Dar una identidad estable al puesto y otra a cada reemplazo lógico. Una salida temporal de cámara o descarga no cambia por sí misma la identidad. Si faltan datos, no adivinar el destinatario por nombre o posición.
- En un canal visual que solo admite el impacto más reciente, ordenar por secuencia dentro de la misma identidad. Comprobar la identidad del objeto visible, la hora original y el vencimiento antes de dibujar. Eliminar las entradas vencidas. Si un juego necesita varios efectos simultáneos, conservar cada acción por separado.
- El modelo usa un puesto, dos generaciones, vidas iguales de 260 ms y un reloj común. La eliminación de entradas antiguas presupone que los golpes anteriores vencen primero. Con duraciones distintas hace falta conservar el máximo de secuencia aceptado mientras pueda llegar una acción anterior. Reservar progreso, daño y recompensas para el estado autorizado del juego.

## Pruebas del 01/01/2027

Con y sin reemplazo, cuatro regresos, cuatro entregas posibles de A y tres de B (incluida pérdida), duplicado opcional, tres frecuencias y dos desfases. Cada cuadro se contrasta con las horas conocidas de los dos golpes y sus entregas. Se comprueban identidad, tiempo de efecto y liberación de las entradas. Un mensaje perdido no se inventa.

| Política | Casos con error sobre 1152 | Con efecto ajeno | Con omisión |
|---|---:|---:|---:|
| Última llegada | 228 | 118 | 162 |
| Mayor secuencia global | 188 | 132 | 144 |
| Mayor secuencia global y filtro al dibujar | 144 | 0 | 144 |
| Secuencia por yunque | 0 | 0 | 0 |

Las columnas pueden superponerse. Los casos son sintéticos y no estiman la frecuencia de errores en Roblox.

## Fuentes

[Creator Hub en español](https://create.roblox.com/docs/es-es/scripting/events/remote) explica los límites de replicación de los argumentos. El [anuncio de UnreliableRemoteEvent](https://devforum.roblox.com/t/introducing-unreliableremoteevents/2724155) explica la ausencia de garantía de orden. Aquí se simulan pérdidas y desorden de mensajes visuales. Los duplicados son una prueba de aplicación, sin atribuirlos al transporte.

Un [caso en Reddit](https://www.reddit.com/r/robloxgamedev/comments/18rzpi6) describe una pieza recibida como nil. La [discusión sobre descarga temporal](https://devforum.roblox.com/t/what-happens-to-objects-that-are-streamed-out-streamingenabled/2527597) y la [guía de transmisión de instancias](https://create.roblox.com/docs/es-es/workspace/streaming) motivan separar ausencia local y reemplazo real.

Continuar con [calor y chispas simultáneos](Capas.md) para probar duraciones desiguales.

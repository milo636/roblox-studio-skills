# Cuando el jugador no recibe la confirmación

Una pulsación para templar una pieza puede haber surtido efecto aunque la pantalla siga en cero. El plazo vencido solo describe lo que sabe el cliente. Mostrar «Falló» puede inducir a pulsar otra vez.

## Cómo repetir la comparación

Ejecutar `node Practicas/Reintento.cjs` desde la raíz. El [modelo de Node](Reintento.cjs) no requiere paquetes externos. Un servidor en memoria acepta o rechaza una intención. La primera variante crea otra acción al agotar la espera y muestra cada respuesta. La segunda reenvía el mismo identificador una vez. El servidor devuelve el resultado guardado si ya lo procesó, incluido un rechazo. La interfaz muestra cada resultado una sola vez.

El primer envío ocurre al inicio. El reintento ocurre en el primer cuadro desde 600 ms y la espera se marca como «Sin confirmar» a partir de 1300 ms si falta respuesta. Los tiempos son parámetros sintéticos. La respuesta ordinaria tarda 160 ms y la tardía 1050 ms. El caso sin conexión suprime ambas respuestas, pero permite que lleguen las solicitudes.

| Escenario | Fallos iniciales | Tras el cambio |
|---|---:|---:|
| Normal | 0/6 | 0/6 |
| Primer pedido ausente | 0/6 | 0/6 |
| Primera respuesta ausente | 3/6 | 0/6 |
| Respuesta tardía | 3/6 | 0/6 |
| Ambas respuestas ausentes | 6/6 | 0/6 |
| Respuesta duplicada | 3/6 | 0/6 |

Resultados del 27 de diciembre de 2026. Cada fila combina aceptación y rechazo a 24, 30 y 60 FPS. Cada caso cuenta una sola vez aunque fallen varios indicadores. Se exige un avance en servidor por intención aceptada, cero por rechazo, como máximo dos envíos y exactamente un aviso por éxito confirmado. Si no llega ninguna respuesta, se exige conservar el último valor conocido, cero avisos y estado incierto. Un caso aprobado en esta fila indica que la incertidumbre se comunicó correctamente. El saldo aún no está reconciliado.

## Qué cambia al usarlo en un juego

- Dar respuesta visual breve al pulsar. Separar animación de esfuerzo, avance confirmado y estado incierto. Evitar bloquear toda la pantalla por una operación pendiente.
- Identificar cada intención con jugador, sesión e ID. Comprobar que un reintento conserve los mismos parámetros. Una acción nueva necesita identidad nueva. Mantener validación de juego y límites de frecuencia en servidor.
- Ante una desconexión prolongada, consultar el estado al volver. No inventar una confirmación ni repetir un premio basándose solo en el total.
- Este ejemplo usa una única intención en memoria. No cubre caídas del servidor, concurrencia entre servidores, compras, almacenamiento persistente ni el transporte de Roblox. Para varias acciones, ver [respuestas solapadas](Respuestas.md).

## Fuentes y contraste

[Creator Hub sobre eventos](https://create.roblox.com/docs/es-es/scripting/events/remote) explica la comunicación entre cliente y servidor. El [debate sobre esperas en DevForum](https://devforum.roblox.com/t/killing-onclientinvoke/1314731) propone intercambiar eventos para evitar una llamada bloqueada. Sigue siendo necesario correlacionar la respuesta. [AWS sobre reintentos](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) aborda la identidad de la petición y las respuestas tardías.

Un [caso de Reddit sobre una escritura fallida](https://www.reddit.com/r/robloxgamedev/comments/1wkwdrf) y los [comentarios sobre entregas repetidas](https://www.reddit.com/r/robloxgamedev/comments/1ei52ie) motivaron separar aplicación y confirmación. La [referencia de MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) advierte sobre el procesamiento concurrente en servidores diferentes. Ese caso excede el alcance de un registro en memoria. Las pérdidas de esta simulación son inyecciones de fallo de aplicación, no mediciones de paquetes de Roblox.

# Del comentario a la prueba

## «Cada golpe dispara más veces el mismo evento»

En [este hilo sobre marcadores](https://devforum.roblox.com/t/animation-markers-being-repeated/737451) el autor encontró que registraba su manejador dentro de otro evento. Conviene contar conexiones además de contar destellos.

| Registro en un mismo cliente | Primera hipótesis | Prueba para descartarla |
|---|---|---|
| 1, 2, 3 notificaciones en tres acciones | Se acumulan conexiones | Contar altas y bajas por pista |
| 2, 2, 2 | Doble pista o dos canales de efecto | Separar el efecto anticipado del aviso de servidor en una copia |
| 1, 1, 1 y dos emisiones por aviso | El marcador llegó bien | Inspeccionar emisores clonados y llamados a Emit |

Si el ataque pega tres veces por diseño, el contador debe agrupar por contacto. Una bandera global impediría golpes legítimos. [Aplicar el diagnóstico](skills/roblox-impacto/SKILL.md).

## «Se ve bien, pero todos van por el mismo camino»

[Zomebody](https://devforum.roblox.com/t/what-does-it-take-to-make-a-good-fps-map/281578/2) relaciona el trazado con el alcance del armamento y propone hitos para orientarse. Una plaza que favorece ataques largos puede dejar sin función una ruta corta. Medí primero cuánto tarda cada recorrido y desde dónde queda expuesto el jugador. Probá agregar una sola cobertura y mantené las mismas armas. Si mejora el uso del atajo sin bloquear la vista del destino, conservá la variante para el siguiente ensayo.

## «Cargó el mapa y aun así caí»

Un [reporte sobre traslados](https://devforum.roblox.com/t/player-keeps-falling-through-map-after-teleporting/2077561) y una [discusión sobre tiempos de carga](https://devforum.roblox.com/t/any-tips-for-faster-loading-in-streaming-enabled/789929) ilustran dos problemas diferentes. Registrá el instante en que el servidor terminó la zona y cuándo el cliente encontró la plataforma. Compará primer viaje y regreso. Si el suelo existe en ambos, revisá colisiones y altura. Si falta en el cliente, revisá el [streaming de instancias](https://create.roblox.com/docs/workspace/streaming) antes de aumentar todas las distancias de carga.

## «La consola no muestra errores»

En las [experiencias con asistentes](Opiniones.md) aparece un fallo de lógica con dos scripts que interferían. Anotá durante una ronda qué script escribe cada cambio de estado. Una secuencia de abierto, cerrado y abierto en el mismo instante puede ser legal para el motor y equivocada para el juego. Probá con un solo responsable de la transición y dos observadores.

**Para aportar otro caso** · Incluir enlace al comentario, condición que activa el problema, reproducción mínima, prueba que descarta otra causa y resultado. Omitir credenciales, identificadores privados y archivos del juego.

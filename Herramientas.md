# Laboratorio de Roblox · elegir la prueba correcta

Si el problema es una recompensa duplicada, empezá por la regla que decide quién la recibe. Si dos personas ven resultados distintos, necesitás probar dos clientes. Si el problema es un brazo que tiembla, necesitás mirar la animación. Cada herramienta aporta una evidencia diferente.

## Herramientas y límites

| Herramienta | Ventaja | Ejercicio breve | Lo que queda pendiente |
|---|---|---|---|
| [Rojo](https://rojo.space/docs/v7/getting-started/new-game/) | Reconstruye una copia del lugar desde archivos versionados. | En una carpeta con proyecto Rojo, usá `rojo build -o ensayo.rbxlx` con un nombre libre. Abrí la copia y comprobá la ubicación de los scripts. | Revisar qué objetos quedaron fuera del mapeo. Generar el archivo no ejecuta la partida. |
| [Lune](https://lune-org.github.io/docs/roblox/1-introduction/) | Permite leer archivos de lugares y modelos desde Luau fuera de Studio. | Deserializá una copia y contá los puntos de aparición habilitados antes de abrirla. | Su [API es parcial](https://lune-org.github.io/docs/roblox/4-api-status/). El recuento no comprueba si se puede caminar desde esos puntos. |
| [TestEZ](https://github.com/Roblox/testez) | Agrupa casos con expectativas descriptivas si el proyecto ya lo usa. | Para un módulo de inventario, comprobar que repetir la misma operación deje el saldo intacto. | El repositorio original está archivado desde 2024. Para un ejercicio nuevo de lógica pura se puede empezar con `assert` de Luau sin dependencias. |
| [StudioTestService](https://create.roblox.com/docs/reference/engine/classes/StudioTestService) | Permite iniciar sesiones de prueba con argumentos y recuperar un resultado verificable. | Ejecutar la misma disputa por un objeto con dos jugadores y luego con cuatro. | Los métodos de inicio requieren contexto con permisos de plugin. El servidor del ensayo debe procesar los argumentos y devolver el resultado. |
| [Network Simulator](https://create.roblox.com/docs/studio/network-simulator) | Separa demora, variación de la demora y pérdida de paquetes en cada dirección de la conexión. | Retrasar solo el aviso del servidor y observar si la interfaz permite cobrar dos veces. | Los valores se suman a las condiciones reales y afectan las pruebas de Studio. Hace falta medir aparte los dispositivos reales. |

## Práctica 1 · una ficha, dos jugadores

**Hipótesis.** Si dos jugadores intentan recoger la misma ficha y el ganador repite su solicitud, el total de fichas entregadas sigue siendo uno.

1. **Lógica aislada.** Usá una ficha inicialmente libre. Probá A, B, A y después B, A, B con estado nuevo. Comprobá que el primer intento válido gana y que el saldo total aumenta exactamente una unidad. Hacé fallar la prueba a propósito en una copia omitiendo el control de ficha ocupada. Restaurá el control y repetí ambos órdenes.
2. **Sesión de Studio.** En un lugar de ensayo, abrí [Server & Clients](https://create.roblox.com/docs/studio/testing-modes) con dos clientes. Esperá a que ambos estén listos antes de habilitar la recogida. El servidor debe validar el intento y reservar la ficha antes de cualquier espera. Usá el mismo identificador de ficha para todas las solicitudes. Registrar qué jugador ganó es más útil que suponer que siempre ganará A.
3. **Automatización opcional.** Desde un plugin de prueba se puede llamar a `StudioTestService:ExecuteMultiplayerTestAsync(2, "FichaUnica")`. En el servidor del laboratorio, leé `GetTestArgs()` y ejecutá el ensayo solo si coincide el nombre. Devolvé con `EndTest(resultado)` el número de entregas y las confirmaciones de los clientes. Prevé un cierre por tiempo agotado que indique qué señal faltó. La llamada que inicia la sesión espera ese resultado.
4. **Examen.** Desconectá al perdedor y reintentá con el ganador. Comprobá que se conserva el saldo y que la ficha sigue ausente. Anotá por separado el estado del servidor y la interfaz de cada usuario. Si hay dos avisos pero una sola entrega, investigá antes los manejadores visuales.

## Práctica 2 · distinguir retraso de temblor

En [una discusión de DevForum](https://devforum.roblox.com/t/network-simulation-animation-jitter-bug/5036604), un desarrollador observó sacudidas en una animación reproducida a través del servidor. Otros participantes propusieron aislar la variación de latencia y la pérdida. El desacuerdo importa porque ver una sacudida no identifica su causa. El hilo documenta un caso particular.

Usá el mismo rig, clip y cámara. Grabá cinco ejecuciones por condición, conservando al mismo observador. Estos valores son propuestas de práctica. Aplicalos en ambas direcciones y anotá los valores anteriores para restaurarlos al terminar.

| Caso | Demora por dirección | Variación | Pérdida | Comparación |
|---|---:|---:|---:|---|
| A | 0 ms | 0 ms | 0 % | Referencia sin degradación añadida |
| B | 80 ms | 0 ms | 0 % | B frente a A aísla demora |
| C | 80 ms | 20 ms | 0 % | C frente a B aísla variación |
| D | 80 ms | 0 ms | 0,25 % | D frente a B aísla pérdida |

Medí en cada grabación los cuadros entre inicio visible y contacto, las sacudidas observadas y las emisiones por contacto. Si hay dos pistas activas, anotá sus prioridades y pesos antes de atribuir el problema a la red. Si la sacudida aparece incluso en A, repetí con una única pista. Cinco intentos sirven para detectar fallos repetibles. Una pérdida infrecuente podría no aparecer en una muestra corta.

## Registro para aprender del intento

| Caso y versión | Esperado | Observado | Cambio mínimo | Repetición | Evidencia pendiente |
|---|---|---|---|---|---|
| Completar al ejecutar | | | | | |

Guardá el caso que falló para la siguiente ronda. Cambiá un dato que el código corregido aún no haya visto, como el orden de llegada o el instante de cancelación. Informá si pasó ese caso nuevo por separado. Los ejercicios de esta guía son propuestas, sin mediciones adjuntas.

# Dos prácticas para Roblox Studio

Ejemplos originales para un lugar de prueba. Revisados contra la documentación. Quedan pendientes la ejecución en Studio y la evaluación visual. Los valores y umbrales son propuestas para estos ejercicios.

## 1 · Un mercado donde se entiende adónde ir

Construí un recorrido corto desde una plaza hasta un taller y de vuelta por un atajo. Empezá con bloques en un modelo llamado Mercado. Usá un arco alto, una luz cálida en el taller y una línea de toldos para orientar al jugador. Dejá una vista despejada desde el punto de aparición. Probá primero la ruta sin flechas ni texto. Si cuesta encontrar el taller, cambiá el ángulo del arco antes de sumar decoración.

1. Trabajá en una copia. Usá como punto de partida una senda de 8 studs y un portal de 6 por 8. Ajustá según el avatar y la cámara. Alineá módulos con el pivote del modelo.
2. En Edit, seleccioná Mercado en Explorer. Pegá [AuditarMapa.luau](AuditarMapa.luau) en Command Bar. Lee la [selección](https://create.roblox.com/docs/reference/engine/classes/Selection) y las [propiedades de las piezas](https://create.roblox.com/docs/reference/engine/classes/BasePart). Solo imprime totales y hasta cinco nombres por categoría en Output.
3. Para calibrar, usá otra carpeta con tres Parts y un ModuleScript vacío. Dejá dos Parts ancladas, una de ellas transparente y con colisión. La tercera debe ser visible y estar suelta. Esperá tres piezas, cero spawns, una colisión invisible, una pieza sin anclaje propio y un objeto de código.
4. Revisá cada hallazgo antes de cambiar algo. Una puerta móvil puede estar unida a una bisagra. Una pared invisible puede cerrar un límite deliberado. Una colisión de malla precisa merece una comparación con un volumen simple. Un script requiere lectura antes de Play. El informe no evalúa su seguridad, uniones, terreno, huecos ni accesibilidad.
5. En Play, caminá de ida y vuelta, saltá contra las esquinas, probá el atajo y mirá el techo con la cámara cerca del avatar. Repetí con dos jugadores cruzando la puerta. Registrá bloqueos y tiempo hasta llegar. Compará capturas desde el mismo punto antes y después de decorar.

## 2 · Un golpe de martillo con contacto legible

Para el taller, animá un NPC que eleva el martillo, golpea el yunque y recupera la postura. En un clip de un segundo, probá anticipación hasta 0,35 s, contacto a 0,48 s y recuperación hasta el final. Ajustá viendo el arco de la herramienta en cámara lenta. Agregá un evento **Impacto** en el cuadro de contacto. El nombre de una pose por sí solo no activa el evento.

### Montaje de prueba

- En Workspace, usá un rig Herrero con Humanoid y Animator creados en Edit o por servidor. Dentro de una pieza del martillo unida al rig, poné un Attachment llamado Contacto en el punto de golpe.
- En ServerScriptService creá un ModuleScript GolpeVisual con [este código](GolpeVisual.luau) y un Script Prueba. Hacé hijos de Prueba una Animation llamada Golpe con un ID propio autorizado para la experiencia y un ParticleEmitter llamado Chispas con Enabled desactivado, Rate en cero, textura visible y Archivable activo. Usá el mismo tipo de rig al animar y reproducir.
- Pegá lo siguiente en Prueba. El [Animator](https://create.roblox.com/docs/reference/engine/classes/Animator) del NPC debe cargar y reproducir en servidor para replicar. Para un personaje local o una arquitectura con predicción, adaptá el propietario de la reproducción antes de integrarlo.

~~~luau
local crear = require(script.Parent.GolpeVisual)
local rig = workspace.Herrero
local punto = rig:FindFirstChild("Contacto", true)
assert(punto and punto:IsA("Attachment"), "Falta Contacto")
local efecto = crear(rig.Humanoid.Animator, script.Golpe, punto, script.Chispas)
rig.Humanoid.Died:Once(efecto.cancel)
local ok, errorTexto = efecto.play()
if not ok then warn(errorTexto) end
-- Para la prueba de interrupción, habilitá la línea siguiente.
-- task.delay(0.2, efecto.cancel)
~~~

El controlador escucha [GetMarkerReachedSignal y Ended](https://create.roblox.com/docs/reference/engine/classes/AnimationTrack). Así el destello sigue al contacto aunque se retoque el clip. En una reproducción normal, Ended permite liberar la pista tras la transición. Cada [ráfaga](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) usa su propia copia temporal. El módulo admite una acción breve por controlador. Reutilizá el mismo controlador al repetir. El retorno verdadero solo indica que Play se solicitó sin error inmediato. Revisá permisos y Output si el clip no se ve. Para uso intensivo medí el costo de crear pistas y emisores antes de diseñar un sistema de reutilización.

| Prueba | Señal de éxito |
| --- | --- |
| Clip de un segundo con dos marcadores Impacto | Una sola ráfaga por reproducción. |
| Cancelar a 0,2 s antes del contacto | Sin ráfaga tardía. El siguiente golpe se ve completo. |
| Quitar el marcador | Aviso al terminar, sin ráfaga automática. |
| Retirar el rig durante el golpe | Sin emisiones nuevas ni errores de acceso. |
| Repetir diez veces y esperar un segundo tras el último contacto | Sin copias de Chispas bajo Contacto ni pista de golpe aún activa. |
| Dos clientes y gráficos bajos | Ambos ven la acción. Registrar por separado visibilidad y desfase del destello. |

La prueba trata solo la presentación. Si el golpe concede recursos o hace daño, validá el estado y el objetivo en servidor de forma independiente. Un marcador local nunca basta para autorizarlo.

## Registro para la próxima iteración

Anotá versión, rig, modo, clientes, dispositivo o simulador, captura o video, resultado esperado, resultado observado y mensajes de Output. Cambiá una variable y repetí desde la misma cámara. Conservá el ajuste que mejore la lectura sin introducir bloqueos, fugas ni regresiones. Al terminar retirá Prueba y las piezas de calibración de la copia de trabajo.

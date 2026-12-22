# Del pedido a una versión jugable

## Qué aporta cada herramienta

- **Claude o Codex con archivos** pueden buscar precedentes, revisar dependencias, producir cambios pequeños y ejecutar pruebas repetibles. Si el proyecto usa Rojo, identificar qué rutas sincroniza antes de editar. Un cambio en el árbol equivocado puede perderse.
- **[MCP integrado de Studio](https://create.roblox.com/docs/studio/mcp)** permite que un cliente conectado inspeccione y opere el lugar. Elegir la sesión por nombre e ID, leer el árbol y Output, luego hacer un cambio reversible y observarlo en Play. Confirmar las herramientas que ofrece la sesión. Una etiqueta en un video no justifica instalar un plugin.
- **Blender** sirve para conservar una fuente editable con silueta y pivotes precisos. Probar una pieza modular en Studio antes de producir variaciones. **Studio** permite juzgar escala, colisiones, lectura con la cámara jugable y coste real.
- **Segunda revisión**. Dar al revisor solo la consigna, una toma continua y la rúbrica. Pedir tres fallos observables con instante y propuesta. Un único responsable integra los cambios. Comparar Claude y Codex con el mismo punto de partida, anotando tiempo, correcciones y regresiones. No hay un ganador medido aquí.

## Especialidades complementarias

| Skill | Pregunta que debe resolver | Evidencia |
|---|---|---|
| roblox-studio-workflow | ¿Dónde vive el cambio y qué existía antes? | Jerarquía y diferencias en Output |
| roblox-building | ¿Se pueden recorrer ambos sentidos sin engancharse? | Ruta completa y cruce de dos avatares |
| roblox-lighting | ¿El destino se reconoce con luz diurna y nocturna? | Misma cámara en ambas condiciones |
| roblox-animation-vfx | ¿Coinciden postura, contacto y recuperación? | Toma sin efectos y toma final |
| roblox-audio | ¿Se oye un solo impacto y se corta al cancelar? | Escucha de grabación, además del estado de carga |
| roblox-ui-design | ¿Se alcanza el último control? | Toque, foco con mando y scroll |
| roblox-networking | ¿Quién decide el resultado si llegan dos solicitudes? | Registro de dos clientes y del servidor |
| performance-optimization | ¿Qué parte consume el tiempo del cuadro? | Capturas comparables del perfilador |
| roblox-monetization | Si hay compras, ¿una repetición duplica la entrega? | Prueba aislada con recibo simulado |

Estos nombres son ejemplos de especializaciones externas. Las cuatro skills incluidas en el repositorio figuran en el [índice](README.md).

## Arquitectura de una interacción

Ejemplo original para el taller de [la guía](Practicas/Guia.md). Reutilizar los servicios existentes. Consultar el [modelo de datos](https://create.roblox.com/docs/projects/data-model) y las [validaciones en servidor](https://create.roblox.com/docs/scripting/security/client-server-boundary).

1. Un LocalScript en StarterPlayerScripts conecta controles a una única acción. El botón editable vive en StarterGui. El cliente solicita usar el taller por identificador.
2. En ReplicatedStorage, separar el RemoteEvent de petición del aviso de resultado. Compartir solo datos visibles. Evitar transmitir modelos completos o posiciones cada cuadro.
3. Un Script en ServerScriptService valida tipo, frecuencia, personaje vivo, estación registrada, distancia y disponibilidad. Reservar la estación antes de cualquier espera. Generar un ID de acción en el servidor.
4. Al llegar el instante de contacto, comprobar que la acción sigue vigente y el jugador sigue en alcance. Consumir la reserva una vez y conceder el resultado una vez. Al cancelar o desconectar, invalidar el ID anterior y liberar solo su reserva. Si hay guardado persistente, diseñar aparte la recuperación de operaciones interrumpidas.
5. El cliente ignora avisos viejos y muestra los efectos. El marcador sincroniza la presentación. El servidor decide la recompensa. Ensayar dos jugadores en la misma estación y la salida del dueño antes del impacto.

## Dos pedidos para repetir

**Mapa** · «Trabajá en una copia. Inventariá el entorno. Diseñá una plaza de mercado con vista al taller, una ruta de regreso y un atajo. Mostrá el recorrido sin carteles desde la cámara del avatar. Corregí primero el punto donde se pierde la vista. Después incorporá materiales y una variante de iluminación. Entregá árbol editable y comparación».

**Animación** · «Confirmá el rig y qué pista controla cada articulación. Creá una acción original de martillo. Mostrá anticipación, apoyo, contacto y recuperación sin partículas. Después sincronizá sonido y destello. Probá cancelación, repetición y reaparición. Informá qué se vio en cada cliente y qué queda sin probar».

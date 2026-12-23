---
name: roblox-cinematica
description: Planificar y revisar animación de personajes, cámaras, contacto, efectos y cancelaciones en cinemáticas de Roblox Studio.
---

# roblox-cinematica

Revisá primero la evidencia disponible. Pedí permiso para una nueva práctica autónoma. Separá propuestas, observaciones y pruebas ejecutadas.

## Movimiento, cámara y efectos

1. Identificá rig, articulaciones disponibles, pista activa y responsable de cada movimiento. En R6 resolvé la intención con torso, hombros, caderas y orientación de la herramienta. En R15 revisá además articulaciones intermedias, muñecas y transición de peso. Alineá referencias por el instante del contacto y la escala del personaje.
2. Antes de cámara y partículas, marcá apoyo, anticipación, aceleración, contacto, arrastre y recuperación. Dibujá el arco de la punta y registrá la posición mundial del pie plantado. Si el pie desliza, compará el desplazamiento de la raíz con el del apoyo. Si la herramienta parece ingrávida, separá la preparación lenta de la bajada rápida y dejá que el torso absorba la frenada.
3. Prepará una lista de planos con inicio, fin, sujeto, información nueva, eje y salida. Establecé posiciones con un plano de ambos. Acercá durante la carga dejando aire en la dirección del gesto. Volvé a mostrar la distancia tras el impacto. Si cambiás de lado, incluí un plano que reoriente. En vertical, comprobá que la mano y el blanco quepan juntos.
4. El marcador de una AnimationTrack puede disparar sonido de contacto y polvo local. Conectá GetMarkerReachedSignal antes de Play y desconectá al terminar o interrumpir. Asociá cada efecto a una acción y un índice de golpe. El servidor valida alcance, estado y resultado. Distinguí contacto físico de recompensa confirmada. Si el servidor cancela, descartá confirmaciones obsoletas. Para un espectador, diferenciar «En uso» de «Tu progreso».
5. Para controlar la cámara local guardá tipo, sujeto, CFrame, Focus y FOV previos. Mientras sea Scriptable actualizá encuadre y foco. Usá un único dueño por toma. Al saltar, morir, perder objetivo, fallar o terminar, desconectá actualizaciones, detené pistas propias, liberá efectos y controles propios y restaurá la cámara solo si sigue siendo tuya. Si desapareció el sujeto, resolvé el nuevo avatar. Una salida tardía no debe interrumpir la siguiente toma.
6. Entregá tres pasadas comparables cuando se autoricen. Primero cuerpo y herramienta, después cámara y por último sonido, partículas y posprocesado. Verificá silueta con efectos reducidos, un solo acento de contacto, salida sin salto de cámara y respuesta al siguiente comando. Anotá qué vio cada cliente y qué aprobó el servidor.

Referencias de Roblox sobre [marcadores](https://create.roblox.com/docs/animation/events) y [Camera](https://create.roblox.com/docs/reference/engine/classes/Camera).

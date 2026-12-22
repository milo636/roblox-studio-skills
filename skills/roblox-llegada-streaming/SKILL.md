---
name: roblox-llegada-streaming
description: Investiga caídas, destinos vacíos y objetos ausentes después de viajes dentro de un mismo lugar de Roblox con streaming de instancias.
---

# Distinguir generación, replicación y llegada

Identificar origen y destino, si se genera el suelo durante la partida, y qué equipo controla el traslado. Para viajes entre lugares, separar primero la carga de la sesión nueva.

1. Registrar en el servidor cuándo existe el soporte definitivo y si la posición final tiene suelo colisionable y espacio libre para el rig. Revisar grupos de colisión, pivote y velocidad residual. Si el suelo tampoco existe en servidor, corregir la generación o la secuencia de aparición.
2. En el cliente afectado, observar presencia de la plataforma y sus descendientes críticos en el instante de llegada. Separar textura ausente de suelo ausente. Si el servidor sí tiene el suelo, comparar primer viaje distante con viaje repetido y probar en condiciones de red distintas.
3. Si se conoce el destino, evaluar Player:RequestStreamAroundAsync con un plazo finito antes del traslado. Tratarlo como ayuda de precarga. Volver a comprobar las condiciones relevantes y descartar respuestas tardías si cambió el personaje o el viaje. Una confirmación del cliente no autoriza destinos ni premios.
4. En caso de demora, mantener o devolver al jugador a una posición válida. Asegurar que bloqueo de controles y pantalla de carga se liberan al fallar, cancelar o reaparecer. Evitar esperas fijas como indicador de carga.
5. Si los objetos salen y vuelven a entrar, comprobar reconexión sin duplicar interacciones. Medir con dos usuarios separados y ambos viajando a la vez. No volver persistente todo el mundo para arreglar una plataforma.

Registrar por viaje el estado de soporte en ambos lados, tiempo, caída, recuperación y posibilidad de volver a intentarlo.

[Incidente al trasladarse](https://devforum.roblox.com/t/player-keeps-falling-through-map-after-teleporting/2077561) · [Streaming](https://create.roblox.com/docs/workspace/streaming) · [Player](https://create.roblox.com/docs/reference/engine/classes/Player#RequestStreamAroundAsync)

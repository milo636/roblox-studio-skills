# Interrumpir un martillazo sin saltar a la guardia

Desde Practicas, ejecutar con Node sin dependencias.

    node Freno.cjs
    node Freno.cjs final.json

La segunda invocación guarda los casos y dos secuencias de poses para una cancelación a 0,42 s. Elegir un archivo nuevo. [Ensayo](Freno.cjs) y [modelo articulado](Apoyo.cjs).

## Qué se separa

1. **Acción.** Procesar cancelación y marcas por tiempo, incluso cuando llegan en el mismo cuadro. La cancelación gana el empate a 0,50 s. Una doble marca produce un único pulso si fue anterior a la cancelación. No se revoca un impacto ya ocurrido.
2. **Movimiento.** Al cancelar, seguir la trayectoria durante un frenado de hasta 60 ms. Para un intervalo b y tiempo transcurrido s, avanzar el reloj de la pose en s − s²/(2b). Arranca a velocidad normal y termina en reposo. Limitar b a la distancia temporal al contacto evita atravesarlo si aún falta. Si b es cero, pasar directamente al retorno.
3. **Retorno.** Mezclar los controles desde la pose frenada hasta la guardia con una curva cúbica durante 360 ms. Volver a resolver los miembros con los pies plantados. La duración elegida es una hipótesis del ensayo.

## Resultados del 31/12/2026

Doce instantes, cinco frecuencias y cuatro desfases. Se comparan variantes deliberadamente distintas de la misma maqueta.

| Variante | Fallos de 240 | Pulsos indebidos |
|---|---:|---:|
| Corte a guardia con marca todavía activa | 240 | 180 |
| Mezcla desde la pose actual con marca cancelada | 160 | 0 |
| Frenado y mezcla con marca cancelada | 0 | 0 |

La mezcla sola corrige la posición. Al iniciarla con velocidad cero se pierde la velocidad entrante. La mejora en pulsos se debe a cancelar la marca. Medir el salto de la cabeza del martillo por debajo de 10⁻⁸ unidades y la diferencia entre velocidades laterales por debajo de 0,01 unidades/s con muestras a un microsegundo del corte. Esta prueba de continuidad es independiente de los cuadros de reproducción. Verificar también pies, longitudes, regreso y recuento de eventos. Los 240 casos por variante reutilizan doce transiciones.

A 0,499 s la distancia mínima muestreada fue de unas 0,000032 unidades en la variante final. La separación matemática puede desaparecer al dibujar. Una acción interrumpida necesita una señal legible. El ensayo plano no mide percepción, aceleración máxima, latencia, daño ni un rig real.

## Referencias

[AnimationTrack](https://create.roblox.com/docs/reference/engine/classes/AnimationTrack) y [eventos de animación](https://create.roblox.com/docs/es-es/animation/events) describen el desvanecimiento y los marcadores. La [explicación de Ended en DevForum](https://devforum.roblox.com/t/new-event-animationtrackended/2067455) distingue iniciar la detención de dejar de influir en la pose. Invalidar la acción al cancelarla y reservar Ended para la limpieza visual. Una marca no acredita por sí sola que hubo daño.

En [Reddit](https://www.reddit.com/r/robloxgamedev/comments/1kkc57v) se discute si trabajar la recuperación cuando otro golpe suele taparla. Probar también la interrupción aislada. La [documentación de transiciones de Epic](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-blueprint-blend-nodes-in-unreal-engine) motivó medir la velocidad que trae el gesto. Aquí se aplica una curva propia sobre el tiempo de la pose.

Continuar con [efectos de ataques consecutivos](Senales.md) para detectar limpiezas tardías.

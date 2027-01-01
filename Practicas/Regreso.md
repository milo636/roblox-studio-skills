# Volver a cámara sin repetir el impacto

Un golpe sucede a los 300 ms y las chispas duran 260 ms. Al volver a los 440 ms corresponde mostrar la fase de 140 ms. A partir de los 560 ms ya no corresponde mostrar ninguna chispa, incluso si el mensaje acaba de llegar.

Desde Practicas con Node, ejecutar el [simulador](Regreso.cjs). El segundo comando guarda la matriz y dos secuencias comparables en un archivo nuevo.

    node Regreso.cjs
    node Regreso.cjs datos.json

## Criterio y resultados del 01/01/2027

Se compara cada cuadro con el intervalo desde la recepción hasta el vencimiento. El efecto solo se ve si está en pantalla, cargado y sin obstrucción. Su edad debe coincidir con el tiempo transcurrido desde el golpe con tolerancia de 0,000001 ms en este modelo determinista. Se prueban dos salidas, cuatro regresos, tres demoras, tres frecuencias y dos desfases por condición.

| Comportamiento | Fuera del plano | Poste | Descarga | Siempre visible |
|---|---:|---:|---:|---:|
| Reiniciar | 104/144 | 104/144 | 104/144 | 0/144 |
| Pausar | 92/144 | 92/144 | 92/144 | 0/144 |
| Conservar la hora del golpe | 0/144 | 0/144 | 0/144 | 0/144 |

La tabla cuenta casos con al menos un cuadro erróneo. Las tres causas producen la misma ventana de invisibilidad por diseño. No son tres mediciones independientes del motor. El control sin interrupción muestra por qué una toma frontal continua puede ocultar el fallo.

## Decisiones para un juego

- Conservar el identificador y la hora del impacto fuera del objeto visual. Al regresar, comprobar que el objeto corresponde al mismo evento y restar la hora del golpe a la actual usando una base temporal común. Descartar los avisos vencidos. No ejecutar daño ni repetir sonido al reconstruir la presentación.
- Para un anillo procedural calcular radio y opacidad a partir de la edad. Si una ráfaga no puede reconstruirse sin aparentar otro impacto, omitirla y mantener la indicación de estado pertinente. No suponer que un emisor recupera la distribución exacta de partículas.
- Separar el recorte de cámara, la oclusión y la ausencia del objeto. En este ensayo el poste y la descarga son indicadores simulados. La cámara cambia de plano sin interpolación. La demora no incluye desfase entre relojes.

## Fuentes consultadas

La [transmisión de instancias](https://create.roblox.com/docs/es-es/workspace/streaming) puede cambiar qué objetos existen localmente. La referencia de [Workspace](https://create.roblox.com/docs/reference/engine/classes/Workspace#GetServerTimeNow) permite estudiar un reloj compartido estimado. Consultar [ParticleEmitter](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) para diferenciar emitir partículas de limpiar las existentes.

En [DevForum](https://devforum.roblox.com/t/particle-simulation-resets-when-an-emitter-goes-out-of-view/3550728) se documentó la posibilidad de reinicio al perder de vista el emisor. En [Reddit](https://www.reddit.com/r/robloxgamedev/comments/1femsvt) se describe desaparición con la distancia. Probar distancia y giro por separado antes de atribuir el problema a una sola causa. Esta práctica se concentra en el regreso y no determina umbrales de distancia.

Continuar con [dos golpes y un yunque de reemplazo](Relevo.md) para probar entregas fuera de orden.

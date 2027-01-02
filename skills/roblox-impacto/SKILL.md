---
name: roblox-impacto
description: Diagnostica impactos duplicados, marcadores perdidos y VFX fuera de tiempo en ataques o cinemáticas de Roblox con AnimationTrack.
---

# Separar pose, efecto y resultado

Reconstruí una ejecución completa antes de cambiar tiempos. Identificá el rig, el Animator, las pistas activas y el responsable del daño. En ataques múltiples definí cuántos contactos legítimos hay, con índice por golpe y objetivo.

1. Instrumentá temporalmente el inicio, cada conexión, el marcador, la confirmación del servidor, cada emisión y la limpieza. Anotá ID de acción, índice, pista, lado y observador. Compará tiempos únicamente si comparten reloj. Dos clientes viendo una chispa cada uno es normal.
2. Repetí cinco veces. Si la secuencia de avisos es 1, 2, 3, revisá conexiones creadas dentro de eventos recurrentes. Si siempre hay dos, buscá dos pistas, dos marcadores o un efecto predicho y otro replicado. Si el segundo aparece tras cancelar, rastreá tareas diferidas y conexiones huérfanas.
3. Para una pista reutilizada, conectar una vez durante su vida y asociar cada reproducción al estado vigente. Si la pista se crea por acción, cerrar conexiones y tareas incluso al interrumpir. Invalidar el ID anterior antes de empezar otra acción. Un callback antiguo nunca debe liberar el control de la nueva.
4. Si falta el impacto, comprobar primero nombre exacto del evento, versión del clip y permisos. Revisar después velocidad, prioridad y mezclas. El marcador puede llegar aunque otra pista oculte el gesto. Validar daño por separado en servidor.
5. Probar sin efectos, con efectos, con cancelación antes y después, al reemplazar el rig y con un observador. Informar cantidad de señales y consecuencias por acción. Retirar el instrumental temporal.

[Reporte de callbacks acumulados](https://devforum.roblox.com/t/animation-markers-being-repeated/737451) · [API de AnimationTrack](https://create.roblox.com/docs/reference/engine/classes/AnimationTrack)

## Acciones solapadas
Si hay dos confirmaciones pendientes, comparar los órdenes AB y BA. Contar efectos por sesión, acción y blanco. Verificar por separado la revisión del contador. Una instantánea vieja no debe rebajar el progreso ni cancelar por sí sola una señal individual pendiente. Evitar reutilizar la pista anterior para emitir esa señal. Si el blanco desapareció, no reasignar el destello al siguiente. En el repositorio completo consultar Practicas/Respuestas.md.

## Si falta la confirmación
Registrar por separado intención, envíos, avances concedidos y avisos visibles. Comparar pérdida de solicitud y pérdida de respuesta. Mantener el ID por intención en los reintentos y mostrar el premio una sola vez. Si vence el plazo sin evidencia, indicar «Sin confirmar» y planificar reconciliación. En el repositorio completo consultar Practicas/Reintento.md.

## Recuperar el historial
Distinguir un aviso en vivo de una consulta histórica. Probar ganar y gastar una unidad mientras falta la primera respuesta. Registrar estados intermedios y contar pulsos por acción. Un recibo histórico puede completar información pendiente sin disparar efectos. Si solo se sabe el total, mantener la acción sin confirmar. Ver Practicas/Saldo.md en la edición completa.

## Golpes que atraviesan obstáculos
Separá la vista de cámara del recorrido de la herramienta. Revisá solapamiento inicial, roces, dos obstáculos en orden inverso y cancelación en el límite. Variá el desfase del primer cuadro además de la frecuencia. Comprobá dónde se detiene la pose y cuántos pulsos de éxito se emiten. En el paquete completo, Practicas/Arco.md cubre un pivote fijo y discos en un plano.

## Pies plantados y recuperación
Compará los tobillos contra marcas del suelo durante toda la acción. Si se pierde el alcance al fijarlos, ajustá la pelvis o planificá un paso antes de estirar una pierna. Revisá la dirección de la rodilla, separá el puño libre de la cadera y compará la guardia final con la inicial sin partículas. En Practicas/Apoyo.md se prueba el caso plano.

## Al cancelar cerca del contacto
Compará por separado posición, velocidad y eventos. Invalidá las marcas pendientes al cancelar. Probá una marca duplicada y cancelaciones un milisegundo antes, durante y después. Revisá a escala de juego si un frenado correcto parece impacto. En Practicas/Freno.md hay un ensayo con un gesto aislado.

## Si un efecto desaparece demasiado pronto
Simulá una limpieza del primer ataque durante el segundo. Comprobá a qué acción pertenece el efecto antes de borrarlo. Medí su duración visible además del número de emisiones. Compará cancelación e impacto en gris, sin partículas y con la cámara fija. Ver Practicas/Senales.md en la edición completa.

## Al volver a cámara
Guardá la hora del golpe por separado del emisor. Compará una toma continua con un regreso antes, justo al vencer y después del efecto. Revisá tanto la fase de la ráfaga como su desaparición. Separá oclusión, cambio de plano y descarga. Ver Practicas/Regreso.md en el paquete completo.

## Si el blanco cambia mientras llega la confirmación
Separá una descarga temporal de un reemplazo real. Si cada objeto reinicia su contador, compará secuencias dentro de la misma generación. Revisá los efectos ajenos y los válidos que desaparecen por error. Probá una entrega tardía del blanco anterior cuando el nuevo ya muestra su primer golpe. Ver Practicas/Relevo.md en el paquete completo.

## Si reaparece una capa sustituida
Separá el efecto activo de la última secuencia aceptada por objeto y tipo. Probá una copia tardía del efecto largo después de vencer su sustituto breve. Comprobá también que las chispas no apaguen el calor y que el historial se libere cuando resulte seguro. Ver Practicas/Capas.md en el paquete completo.

# Efectos consecutivos sin borrar el golpe siguiente

Ejecutar desde Practicas con Node. El segundo comando genera un archivo nuevo con las mediciones y tres secuencias a 50 cuadros/s.

    node Senales.cjs
    node Senales.cjs datos.json

[Simulador de eventos](Senales.cjs) · [Interrupción de un solo golpe](Freno.md)

## Reproducción

A se cancela a los 499 ms. B empieza a los 880 ms. Una marca duplicada de A llega a los 1050 ms. B golpea a los 1380 ms y una limpieza atrasada de A se ejecuta a los 1420 ms. Si borra el canal común, el aviso de B dura 40 ms de los 260 previstos. El registro de emisiones sigue mostrando correctamente un aviso de cada tipo.

Al recibir una marca, comprobar el identificador de la acción activa y si ya se resolvió. Al limpiar, comparar el identificador capturado por el temporizador con el del efecto que se ve ahora. Usar una identidad nueva por ejecución, incluso al repetir la misma habilidad. Si deben coexistir varias señales, separar los canales y comprobar la propiedad de cada uno.

| Variante | Casos fallidos de 432 | Casos con emisiones incorrectas |
|---|---:|---:|
| Canal común que acepta duplicados y muestra siempre impacto | 432 | 432 |
| Filtrar las marcas y mantener limpieza global | 144 | 0 |
| Filtrar marcas y limpiar por acción | 0 | 0 |

Se combinan cuatro momentos o ausencia de cancelación de A, tres retrasos del duplicado, tres instantes de limpieza, dos resultados de B, tres frecuencias y dos desfases. Si coinciden marca y cancelación gana la cancelación. Cada cuadro debe coincidir en tipo y dueño con el intervalo esperado. Exigimos también el orden de emisiones y al menos tres cuadros visibles por aviso. El mínimo final fue cuatro. Son condiciones de este ensayo con eventos ordenados y dos acciones, sin red ni motor.

## Control visual y fuentes del 31/12/2026

En la maqueta, una cruz y la palabra CANCELADO acompañan dos marcas que se cierran. Un visto y la palabra IMPACTO acompañan chispas que se abren desde el yunque. Comparar en gris y sin partículas con las poses casi idénticas. Los 260 ms facilitan reproducir una carrera entre temporizadores. No acreditan tiempo de lectura suficiente. Para mensajes importantes conservar una indicación más duradera y medirla con usuarios.

La documentación de [ParticleEmitter](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) distingue detener emisiones y eliminar partículas activas con Clear. Si se reutiliza un emisor, comprobar su dueño antes de llamar a Clear. Las [pautas de Roblox](https://create.roblox.com/docs/production/publishing/accessibility) y el [ejemplo de símbolos de Hue](https://gameaccessibilityguidelines.com/hue-colorblind-mode/) motivaron probar sin color.

Un [caso de DevForum](https://devforum.roblox.com/t/particle-simulation-resets-when-an-emitter-goes-out-of-view/3550728) describe un fuego que parece reactivarse al volver a cámara. Añadir una prueba de salida y regreso antes de atribuir un destello al temporizador. En [Reddit](https://www.reddit.com/r/robloxgamedev/comments/1ta5gzi) se cuestionó la intensidad de un efecto para un arma sencilla. Aquí se conservó la cámara fija y se separó la señal del adorno. Estos casos no demuestran la causa de los errores simulados.

Continuar con [regreso de cámara](Regreso.md) para comprobar la edad de un efecto después de salir del plano.

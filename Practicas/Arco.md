# ¿La cabeza del martillo alcanza el yunque?

Ejecutá dentro de Practicas con Node. No requiere paquetes.

    node Arco.cjs

Para conservar las poses y los pulsos por cuadro, agregá una ruta de archivo nueva como argumento. El [ensayo](Arco.cjs) rechaza sobrescribirla.

## Tres decisiones sobre el mismo golpe

El golpe desciende entre 0,32 y 0,50 segundos desde 68 grados, con aceleración. La cámara lateral mira desde (−3, 0) hasta (2,4, 0). Probamos diez situaciones con seis frecuencias y cuatro desplazamientos del primer cuadro. Se espera exactamente un pulso al llegar si el recorrido sigue libre. Cancelar en el instante de contacto tiene prioridad. La tangencia cuenta como bloqueo.

| Decisión | Errores sobre 240 | Qué se pierde |
|---|---:|---|
| Visibilidad desde cámara | 144 | Un poste corta el arco aunque se vea el yunque. Otro tapa la vista pero queda fuera del arco. |
| Muestreo por cuadro | 59 | La cabeza puede pasar de un lado al otro entre consultas. Incluso a 120 cuadros/s quedan 4 errores en 40 casos. |
| Primer contacto sobre el arco | 0 | Válido para el modelo de discos fijos y giro plano. |

La cabeza describe una circunferencia de radio 2,4. Agrandamos cada disco obstáculo con el radio de la cabeza. Primero comprobamos la pose de salida. Después calculamos con la ley de cosenos el intervalo angular que intersecta cada disco. Al bajar, gana el mayor ángulo alcanzable, aunque el obstáculo aparezca último en la lista. Invertir la curva de aceleración da el instante de frenado. Mantener la pose en el contacto y suprimir el pulso de éxito. El ensayo también comprueba que el pulso válido aparezca en el primer cuadro disponible y que la cabeza no penetre el obstáculo, salvo el caso que ya empieza solapado.

Son casos de estrés elegidos, sin estimación de incidencia real. El mango es ilustrativo. No se simulan cuerpo, blanco móvil, recuperación, red ni perspectiva. Para una articulación que se traslada, este cálculo deja de ser exacto.

## Aplicación en Roblox · consulta del 30/12/2026

Los [eventos de animación](https://create.roblox.com/docs/es-es/animation/events) permiten señalar una fase. Para decidir contacto hace falta comprobar la geometría. En [WorldRoot](https://create.roblox.com/docs/reference/engine/classes/WorldRoot), revisar el solapamiento inicial por separado antes de usar Spherecast. Un barrido recto entre dos poses recorta la curva. Si se aproxima con tramos, reducir el paso angular y ensayar los roces, los obstáculos delgados y la salida ya ocupada. El [anuncio de mejoras de los barridos](https://devforum.roblox.com/t/upgrading-shapecasts-margins-size-gradients-optimizations-and-more/4963119) describe márgenes. Aumentarlos puede convertir una pasada libre en choque.

En [Reddit](https://www.reddit.com/r/robloxgamedev/comments/1c04m1g) se propone activar detección local al atacar. En [otro caso](https://www.reddit.com/r/RobloxDevelopers/comments/16epqgb) un efecto dependiente de la mirada atravesaba paredes. Distinguir la línea visual de una acción de mirada del recorrido de una herramienta. Validar el resultado de juego en servidor. Este ejercicio no incluye integración.

Continuar con [apoyo de los pies y pivote móvil](Apoyo.md) para revisar el movimiento corporal.

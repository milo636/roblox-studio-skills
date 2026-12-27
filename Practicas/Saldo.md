# Recuperar el saldo cuando dos acciones se compensan

El jugador tenía cuatro fichas. Templó una pieza, perdió la respuesta y usó una ficha al volver. ¿Cuántas acciones se confirmaron si aún ve cuatro? Pueden ser dos o ninguna. El total por sí solo no alcanza para contestar.

## Prueba reproducible del 27 de diciembre de 2026

Desde la raíz ejecutar `node Practicas/Saldo.cjs`. El [modelo local](Saldo.cjs) recibe resultados de una autoridad ficticia en memoria. A suma una ficha si se acepta. B descuenta una si se acepta. La revisión avanza al resolver cada intento, incluidos los rechazos. La interfaz conoce el resultado de B a los 670 ms. Cada grupo combina las cuatro parejas de resultados con 24, 30 y 60 cuadros por segundo.

| Consulta de recuperación | Casos | Fallos iniciales | Fallos tras corregir |
|---|---:|---:|---:|
| Resultado de A antes de B | 12 | 6 | 0 |
| Resultado de A después de B | 12 | 9 | 0 |
| Lectura fallida seguida de historial | 12 | 12 | 0 |
| Historial repetido | 12 | 6 | 0 |
| Sin recibo de A | 12 | 12 | 0 |

La comparación inicial infiere el estado de A del saldo, aplica cada lectura al llegar y emite un destello ante cualquier aumento. El saldo final coincide en los 60 casos. Aun así, 45 tienen al menos un error de atribución, un cambio transitorio incorrecto, un premio histórico o un estado final sin respaldo. Los casos son dirigidos y no miden frecuencia en partidas.

## Separar tres decisiones

1. **Saldo.** Aplicar la lectura válida de revisión más reciente. No elegir el valor numérico mayor, porque el gasto legítimo reduce el total. Un error de lectura no equivale a saldo cero.
2. **Historial.** Recuperar el resultado definitivo de cada acción por su identificador. Una lectura antigua puede aportar un recibo ausente sin sustituir el saldo nuevo. Si falta el recibo, mantener «Sin confirmar» incluso cuando el saldo ya coincida. Esto explica los 12 casos incompletos aprobados.
3. **Efectos.** Reconstruir el historial sin volver a celebrar un premio. Emitir una sola señal para una acción nueva aceptada. Mostrar los estados con palabras además del color.

Este modelo supone resultados finales inmutables de una sola sesión, dos identificadores únicos y que siempre llega la respuesta de B. No implementa guardado, reconexión real, cambios de servidor ni compras. En un juego habría que verificar identidad, sesión y vigencia antes de mezclar respuestas. Ver también [reintentos](Reintento.md) y [acciones solapadas](Respuestas.md).

## Fuentes y contraejemplos

[Creator Hub sobre caché](https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching) documenta que una lectura puede reutilizar datos locales y permite evitar esa caché con DataStoreGetOptions. Traer una lectura nueva no reconstruye por sí solo el historial. La [guía de datos de jugadores](https://create.roblox.com/docs/es-es/cloud-services/data-stores/player-data-purchasing) y el [caso de retorno rápido en DevForum](https://devforum.roblox.com/t/session-locking-explained-datastore/846799) explican otro problema, la concurrencia entre servidores. El filtro de revisión de esta maqueta solo actúa en la presentación.

En [Reddit](https://www.reddit.com/r/robloxgamedev/comments/1itr1ic) se advierte del riesgo de guardar valores iniciales al fallar la carga. Aquí se inyecta una lectura fallida y se observa la pantalla durante la espera. Las [pautas de accesibilidad](https://create.roblox.com/docs/production/publishing/accessibility) orientan la combinación de texto y color. No se midió accesibilidad con usuarios.

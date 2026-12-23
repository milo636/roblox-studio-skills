# Bitácora de juego · Plantilla

Conservá esta plantilla limpia. Copiá la sección de sesión en el registro del juego tantas veces como haga falta. Actualizá el estado de cada incidencia por su ID y conservá la evidencia de intentos anteriores.

## Sesión · AAAA-MM-DD · Juego · Versión

**Objetivo y contexto**
Pedido, versión de partida, lugar de trabajo y antecedentes que cambiaron la decisión.

**Cambios y decisiones**
Sistema, fuente editable, comportamiento anterior y nuevo, motivo, dependencias, configuración relevante y forma de volver atrás.

### Incidencia · ID · Gravedad · Estado

- Reproducción y entorno —
- Esperado y observado —
- Mensaje depurado, instante y evidencia —
- Hipótesis y causa comprobada —
- Intentos fallidos y consecuencias —
- Corrección, archivos y reversión —
- Caso de regresión, resultado y versión comprobada —

### Verificación y cierre

| Versión | Prueba | Dispositivo y jugadores | Antes | Después | Límites |
|---|---|---|---|---|---|
| | | | | | |

- Editado / compilado / probado / guardado / publicado —
- Errores abiertos, riesgos y próximo paso —
- Resumen para la base privada con contexto, fallo, decisión, evidencia y aprendizaje reutilizable —
- Ubicación de la bitácora y la síntesis —

### Ejemplo breve de una incidencia abierta

**FRG-01 · Alta · Pendiente de corrección.** En la práctica de la fragua, comenzar el golpe y alejarse durante la carga. Se esperaba que la cancelación no comunicara premio. El progreso quedó en cero pero apareció el mismo destello que al acertar. En dos series de 100 muestras se observaron ocho con destello en cada caso. Hipótesis, el efecto comunica contacto y recompensa con la misma señal. Propuesta, separar ambas señales. Cuando se autorice otra ronda, comparar un intento válido y uno cancelado y contar confirmaciones. No se comprobó una solución.

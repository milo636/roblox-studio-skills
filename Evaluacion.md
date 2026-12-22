# Evaluación repetible

Propuesta para comparar dos versiones. Usar el mismo rig, dispositivo, nivel gráfico, recorrido y posición de cámara. Marcar cada fila **pasa**, **falla**, **pendiente** o **no aplica** con motivo. Evitar promedios que oculten un bloqueo.

| Área | Ensayo | Señal para corregir |
|---|---|---|
| Orientación | Desde aparición, encontrar el taller y volver sin flechas. Registrar tiempo y vueltas equivocadas. | La fachada se confunde con el fondo o la cámara choca al girar. |
| Rig | Guardar una copia, reabrir y comparar arma y ropa en reposo y extensión. | Una unión se desplaza. Revisar C0/C1 y pivotes. |
| Animación | Pausar antes, durante y después del contacto. Repetir sin efectos. | Pie que desliza, herramienta que atraviesa el yunque, destello adelantado. |
| Cámara y audio | Cancelar en carga y recuperación, morir y repetir diez veces. | Foco, zoom, movimiento, pista o sonido quedan activos. |
| Red | Dos clientes intentan reservar simultáneamente. Uno sale durante la carga. | Doble recompensa, bloqueo permanente o aviso al destinatario incorrecto. |
| Interfaz | Probar orientación vertical y horizontal, teclado, toque y mando según alcance. | Botón cortado, sin foco o doble activación. |
| Rendimiento | Repetir el recorrido con y sin VFX tras precargar. Registrar tiempos de cuadro y memoria antes y después. | Picos repetibles o acumulación. A 60 FPS hay 16,67 ms por cuadro y a 30 hay 33,33 ms. Elegir meta según dispositivo. |

Usar [modos de prueba](https://create.roblox.com/docs/studio/testing-modes) y [MicroProfiler](https://create.roblox.com/docs/performance-optimization/microprofiler). Separar simulación, dispositivo físico y cliente publicado.

## Ficha para una iteración

- Juego, lugar, versión inicial y archivo que manda
- Pedido literal y decisión tomada por cuenta propia
- Referencia, segundo o ruta y línea
- Hipótesis y única variable modificada
- Esperado, observado y evidencia antes/después
- Modo, clientes, dispositivo, Output y errores
- Deshacer, siguiente prueba y aprendizaje acotado a este juego
- Estados separados de implementación, prueba, guardado, publicación y aprobación del usuario

## Resultado local de esta entrega

Los dos ejemplos Luau compilaron. El ensayo con objetos simulados pasó marcador duplicado, doble cancelación, reemplazo de acción, fin sin marcador, retiro del rig y espera agotada. El auditor contó tres piezas, cero spawns y los tres avisos previstos. No se ejecutó el motor. La física, la replicación, el aspecto, el sonido y el rendimiento quedan pendientes. Repetir desde esta carpeta con `node Practicas/verificar.cjs`. Acepta como argumento la carpeta que contiene los ejecutables luau y luau-compile.

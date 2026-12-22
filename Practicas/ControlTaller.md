# Control de calidad de una interacción en tercera persona

**Objetivo** · Llegar a una fragua, templar un lingote con tres golpes y reconocer el final. Esta guía documenta una prueba en un escenario independiente. Se puede repetir con otra estación de trabajo. El archivo del juego y las capturas quedan fuera del repositorio.

## Cómo repetir la prueba

1. Desde el punto de aparición, registrar qué parte del destino se ve con la cámara normal. Caminar hacia la estación sin teletransportar al avatar. Volver sobre los pasos. Registrar dónde aparece y desaparece la acción.
2. Conservar el avatar en cuadro. Pausar o medir la pose de contacto. Comparar la base de la cabeza del martillo con la cara superior del lingote. La diferencia vertical solo es válida si las caras están horizontales y se superponen en planta. Medir aparte inicio, cantidad de contactos y ángulo de reposo.
3. En teléfono simulado, cambiar entre vertical y horizontal sin reiniciar. Probar teclado y botón en la misma sesión. Comparar el rectángulo del botón con las zonas de salto y movimiento. Verificar TextFits y mirar la captura. Un texto que cabe puede seguir tapando la acción.
4. Probar una solicitud fuera de alcance, varios pedidos seguidos, alejarse durante la carga y completar el objetivo. Comparar el progreso autorizado con lo que comunica la interfaz. Reaparecer y revisar si el estado coincide con la regla de esa partida.
5. Reconstruir desde los archivos de entrega y abrir esa versión. Repetir los casos que fallaron. Restaurar el simulador y dejar Play detenido.

## Hallazgos y correcciones de la práctica

| Observación | Cambio | Repetición en Studio |
|---|---|---|
| El avatar ocultaba el punto de impacto | Desplazar el conjunto 2,15 studs hacia un lado y derivar el pivote desde el lingote | Contacto visible en el recorrido central. Se midió un contacto y una diferencia vertical inferior a 0,001 studs. |
| Los faroles competían con la pieza de trabajo | Reducir el brillo aparente de las luces secundarias | Se distinguieron el emblema y el lingote desde el camino. La preferencia estética sigue abierta. |
| El botón vertical se cruzaba con los dos controles del teléfono | Reducir el ancho de 198 a 148 píxeles y subirlo en vistas angostas | Sin cruce visible a 374 × 666. En 666 × 374 midió 184 × 50 y el texto entró. |
| El indicador E reaparecía al caminar con teclado en el simulador táctil | Mantener la acción en texto cuando hay entrada táctil | El botón conservó «Forjar» tras caminar. En un equipo híbrido también se oculta el atajo. |
| La tarjeta horizontal ocupaba gran parte del techo | Compactar su alto de 87 a 68 píxeles en vistas bajas | Título, instrucción y progreso legibles en la captura. |

## Resultado funcional

En el ensayo final, una petición lejana dejó el contador en cero. Un clic con cinco solicitudes adicionales durante la acción produjo un contacto y un avance. El martillo alcanzó aproximadamente 68° y volvió a 25°. Salir del alcance antes del golpe conservó el progreso anterior. Una pulsación de E y otro clic completaron el ciclo. Al reaparecer se conservó el resultado en la misma sesión.

**Límites** · Un cliente de Studio. Las capturas con un perfil de iPhone y los clics simulados no prueban un teléfono físico. Tampoco se midieron latencia, retención de usuarios, multijugador, persistencia entre sesiones ni animación de personajes. El siguiente examen puede variar la altura del avatar y el ángulo de entrada para buscar oclusiones laterales.
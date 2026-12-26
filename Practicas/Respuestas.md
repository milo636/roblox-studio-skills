# Dos golpes que terminan en distinto orden

En una acción corta se puede contar un destello y una confirmación. Con dos acciones, contar dos destellos en total oculta que uno se emitió en el blanco equivocado.

## Reproducción con Node

Desde la raíz, ejecutar `node Practicas/Respuestas.cjs`. El [simulador](Respuestas.cjs) usa módulos integrados. Modela tareas de aplicación que terminan en distinto orden. El servidor simulado resuelve A y B en ese orden. Las respuestas incluyen una revisión creciente del estado, incluso en rechazos. Una tarea de presentación de A puede terminar después de B. Los duplicados representan reintentos de la aplicación. No se midió el transporte de Roblox.

En el caso de dos aciertos con finalización invertida, B presenta el total 2 a los 820 ms y A presenta el total 1 a los 1020 ms, sujetos al siguiente cuadro. Si el cliente usa el último golpe como destino y sobrescribe el contador, B recibe dos destellos y el total termina en 1.

1. Verificar pertenencia a la sesión y al destinatario antes de tocar estado local. La autoridad de juego sigue en el servidor.
2. Para el contador, aplicar solo instantáneas con revisión superior. No usar el máximo del valor, que puede bajar legítimamente.
3. Para el premio, usar la identidad original del golpe confirmado una sola vez. Aunque el total de A esté desactualizado, su señal individual puede seguir pendiente. Si su objeto ya desapareció, evitar que el efecto se pegue a otro. En producción limitar el historial por sesión y definir caducidad.
4. Distinguir la respuesta de control inmediata del premio confirmado. Mantener la pose y el contacto mecánico independientes de la confirmación tardía.

## Resultados del 26 de diciembre de 2026

Cada grupo combina 24, 30 y 60 FPS, dos órdenes de finalización y cuatro pares de aceptación. Se cuenta un caso fallido si se observa revisión obsoleta, destino incorrecto, total final incorrecto o cantidad incorrecta por acción.

| Grupo | Casos | Fallos iniciales | Fallos tras corregir |
|---|---:|---:|---:|
| Sin mensajes extra | 24 | 12 | 0 |
| Repetición | 24 | 21 | 0 |
| Otro destinatario | 24 | 24 | 0 |
| Otra sesión | 24 | 24 | 0 |

Es un conjunto dirigido a provocar fallos. La proporción no estima la frecuencia en partidas. Quedan fuera pérdida de confirmaciones, recuperación tras desconexión, acciones con varios impactos y pruebas reales del motor.

## Fuentes y contraste

Roblox advierte que una modificación de una propiedad y el evento que la anuncia pueden observarse en distinto orden. Consultar [propiedades y atributos](https://create.roblox.com/docs/es-es/scripting/attributes) y [comunicación cliente-servidor](https://create.roblox.com/docs/scripting/events/remote). La [discusión de DevForum](https://devforum.roblox.com/t/feedback-on-properties-and-attributes/4335186) plantea el riesgo de depender de una lectura inmediata del atributo. Un [caso en Reddit](https://www.reddit.com/r/robloxgamedev/comments/1kyozba) describe demoras al encadenar consultas antes de iniciar la animación. De ahí la propuesta de separar el inicio del gesto del premio. Los tiempos del ejemplo son artificiales.

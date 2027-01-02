# Calor y chispas con duraciones distintas

Ejecutar desde Practicas con Node. El segundo comando guarda la matriz y tres secuencias de ejemplo en un archivo nuevo.

    node Capas.cjs
    node Capas.cjs datos.json

[Simulador](Capas.cjs) · [Ensayo anterior con un solo efecto por objeto](Relevo.md)

## Qué debe verse

A los 200 ms comienza el calor A, de 900 ms. El yunque desaparece a los 350 ms y puede regresar o ser reemplazado. A los 420 ms nacen chispas B de 200 ms. Si vuelve el mismo yunque a los 460 ms, ambas señales deben verse cuando B llegó a tiempo. Si cambió el objeto, A no le pertenece.

En el caso de sustitución del calor, a los 540 ms empieza un pulso C que reemplaza definitivamente a A y termina a los 740 ms. Las chispas terminan a los 620 ms aunque el metal siga caliente. Una copia de A a los 810 ms aún cumple su plazo original, pero ya perdió vigencia al ser sustituida por C.

## Cómo resolverlo

Separar las capas por generación del objeto y tipo de señal. Guardar por separado el efecto dibujado y la mayor secuencia aceptada para esa capa. Al vencer C, retirar el dibujo y conservar su número mientras pueda llegar una copia válida de A. Si no hay sustitución, A sigue hasta su vencimiento normal. Mantener los tiempos de origen durante la ausencia del objeto.

El límite de 900 ms desde el inicio de cada señal solo sirve aquí porque las secuencias avanzan con el tiempo y ninguna señal dura más. Un sistema con efectos persistentes necesita otra política de retención. El modelo supone que C llega puntualmente cuando existe. Si puede perderse, un historial local no permite adivinar la sustitución.

## Pruebas del 02/01/2027

Cinco retornos, dos identidades posibles, con y sin C, tres demoras de B, copia opcional de A, tres frecuencias y dos desfases. Se compara el conjunto visible en cada cuadro con un calendario independiente y se comprueba que no queden entradas al terminar.

| Variante | Casos con error de 720 | Falta una capa | Revive A |
|---|---:|---:|---:|
| Un solo efecto por yunque | 228 | 180 | 72 |
| Separar por tipo y olvidar al vencer | 72 | 0 | 72 |
| Conservar la secuencia por tipo y objeto | 0 | 0 | 0 |

Las columnas pueden coincidir. La simulación no mide calidad percibida, tráfico real ni coste de render. Para inspeccionar la simultaneidad, separar el arco de chispas de las ondas de calor y mantener visible el borde del metal.

## Referencias

La [guía de emisores](https://create.roblox.com/docs/es-es/effects/particle-emitters) distingue vida y evolución visual. La [guía de rendimiento](https://create.roblox.com/docs/performance-optimization/improve) advierte sobre transparencias superpuestas. Separar estados lógicos no exige apilar superficies translúcidas. La [transmisión de instancias](https://create.roblox.com/docs/es-es/workspace/streaming) motiva probar ausencia temporal por separado del reemplazo.

Un [caso de parpadeo en DevForum](https://devforum.roblox.com/t/particle-flickering-vfx/3253149) discute congelar una partícula para usarla como imagen. Esa solución no resuelve la caducidad de una ráfaga. En [Reddit](https://www.reddit.com/r/robloxgamedev/comments/1tbl9x4) se cuestiona la claridad del combate con cámara y efectos. Para aislar el problema, fijar la cámara y mostrar primero cada capa sola.

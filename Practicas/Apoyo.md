# Pies plantados durante un golpe de martillo

Desde Practicas, ejecutar con Node sin dependencias.

    node Apoyo.cjs
    node Apoyo.cjs final.json

El segundo comando agrega un archivo nuevo con resultados y dos series de poses cada 0,01 s. [Código del ensayo](Apoyo.cjs) · [Prueba anterior de trayectoria](Arco.md).

## Qué cambia cuando se mueve el cuerpo

En el ensayo anterior el martillo giraba alrededor de un punto fijo. Aquí la mano se desplaza. Se marcan dos tobillos en el suelo, se anima la pelvis y se resuelve cada rodilla con la intersección de dos círculos. Elegir siempre la misma rama conserva el sentido de flexión. El brazo activo se resuelve desde el hombro hasta la mano. El brazo libre acompaña la carga y se extiende hacia atrás al golpear.

Cada segmento de pierna mide 0,49. La distancia máxima usada es 0,97 para conservar una pequeña flexión. Con los tobillos separados 0,64 y un desnivel vertical h, el avance admisible desde el centro vale √(0,97² − h²) − 0,32. Esta expresión supone apoyos simétricos a la misma altura y alturas de pelvis factibles. Si no existe intervalo admisible, modificar la altura o dar un paso.

| Variante | Fallos en 60 ensayos | Diagnóstico |
|---|---:|---|
| Trasladar los pies junto a la pelvis | 60 | Se desplazan las plantas. |
| Fijar los pies sin limitar la cadera | 20 | El avance mayor deja la pierna trasera fuera de alcance. |
| Limitar el avance y resolver las rodillas | 0 | La pelvis llega a 0,341 de las 0,490 unidades pedidas en el caso extremo. |

Se combinan tres avances, cinco frecuencias y cuatro desfases. Se incluyen siempre las claves de carga (0,32 s), impacto (0,50), sostén (0,59) y regreso (1,06). Por eso el ensayo comprueba poses, no la entrega de eventos entre cuadros. Exigir deriva de los tobillos menor o igual a 0,000001, error de longitud menor a 0,00000001 y retorno a la pose inicial. Durante el sostén, el centro de la cabeza del martillo permanece en (1,40, 0,91), con radio 0,10 sobre la cara horizontal a 0,81. La mano libre debe quedar detrás de la pelvis.

## Fuentes revisadas el 30/12/2026

La [guía de cinemática inversa](https://create.roblox.com/docs/es-es/animation/inverse-kinematics) y la [referencia de IKControl](https://create.roblox.com/docs/reference/engine/classes/IKControl) orientan la selección de cadena, objetivo y dirección de flexión. Para comparar con el movimiento original, desactivar el control con Enabled. Un peso cero puede conservar influencias de suavizado o del polo. El [modelo analítico de dos segmentos](https://developer.unigine.com/en/docs/latest/content/animations/graph/node_library/skeleton/two_bone_ik) sirve de referencia geométrica.

Un [reporte de pies que patinan al bajar el torso](https://www.reddit.com/r/robloxgamedev/comments/1wzahr4/feet_are_sliding_in_animation/) motivó medir los pies respecto del suelo. Un [reporte de inversión de articulaciones en DevForum](https://devforum.roblox.com/t/ik-control-flipping-joints-when-using-poles/3812607) motivó conservar la rama de flexión. Son relatos de casos específicos. Esta maqueta plana no identifica sus causas ni comprueba importación, equilibrio dinámico, suelo irregular, rigs o colisiones del mango.

Continuar con [frenado y cancelación](Freno.md) para medir la velocidad al interrumpir el movimiento.

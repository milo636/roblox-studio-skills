# Alero y lectura lateral de un emblema

Desde la carpeta Practicas, con Blender 5.2.1 disponible en la terminal y una carpeta de salida nueva, ejecutar

    blender --background --factory-startup -t 8 --python-exit-code 1 --python Alero.py -- vistas --acabado

[Alero.py](Alero.py) usa [PorticoFinal.py](PorticoFinal.py). La toma acabado.png sirve de referencia sin marquesina. Comparar los pares antes y despues a igual ángulo. Solo se separan los postes y sus abrazaderas de ±1,90 a ±3,55 unidades. Se conservan la cubierta, el dintel y los acabados. El dintel sigue apoyado sobre ambos postes. Queda por valorar la luz estructural mayor.

## Qué prueba el barrido

La cámara de perspectiva recorre de −55° a +55° de a un grado y a dos alturas relativas al emblema (−1,8 y −0,6). Para cada cabeza de martillo se comprueba una cuadrícula interior de 5 × 3 puntos. El primer objeto interceptado debe ser esa cabeza en al menos 12 puntos de cada lado. Un rayo auxiliar al cruce pregunta si se ve latón. En medidas.json, las claves −1 y 1 identifican los lados y centro guarda 0 o 1. El umbral es de práctica, no una medida de área visible.

El frontal debe pasar en ambas variantes. A −47° un poste puede ocultar una cabeza entera aunque se vea latón en el centro. Exigir al menos un fallo así en el control y cero fallos tras separar los apoyos. Si cambia la geometría del símbolo, recalibrar las coordenadas de muestra antes de usar el resultado. Revisar también a ojo el tamaño y la separación de las siluetas.

## Fuentes consultadas el 29/12/2026

La [cámara de Roblox](https://create.roblox.com/docs/reference/engine/classes/Camera) permite proyectar posiciones. Para detectar obstáculos consultar [raycasting y filtros](https://create.roblox.com/docs/es-es/workspace/raycasting). El [debate de DevForum](https://devforum.roblox.com/t/how-to-get-all-parts-player-can-see/3155123) plantea el caso de una esquina visible con centro oculto. Un [caso de Reddit](https://www.reddit.com/r/RobloxDevelopers/comments/16epqgb) describe una acción activada a través de paredes. Aquí se estudia el caso inverso de un centro libre con un detalle tapado.

El [rayo de Blender](https://docs.blender.org/api/5.3/bpy.types.Scene.html) consulta geometría evaluada en el espacio del mundo. No extrapolar a mallas de colisión, transparencias, carga parcial ni coste por cuadro en Roblox. Este barrido se usa fuera de línea. Para un ataque, separar la percepción de cámara de la comprobación de alcance desde el personaje.

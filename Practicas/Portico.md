# Dos martillos de latón sobre una fachada de madera

## Pregunta y diseño

Cuando el emblema se confunde con su placa, ¿alcanza con cambiar el acabado del fondo? Construimos una fachada independiente con vigas de madera, diagonales, remates de cobre, mampostería, herrajes y dos martillos cruzados. La placa inicial comparte el latón de los martillos. La alternativa utiliza esmalte verde petróleo. Se modifican conjuntamente el color base, la rugosidad y la metalicidad de la placa. No se atribuye la mejora a uno solo de esos parámetros.

Se conserva la luz de relleno azul y la luz inferior naranja. La luz principal cambia de blanca a cálida. En cada pareja quedan fijos geometría, biseles, cámara, potencia y materiales restantes. Se comparan tres tamaños de proyección frontal mediante cámara ortográfica, sin simular perspectiva ni desplazamiento real del jugador.

## Reproducir en un proceso independiente

Usar [PorticoFinal.py](PorticoFinal.py) con Blender 5.x en segundo plano. El script genera una escena nueva desde la configuración de fábrica. Ejecutar desde la raíz del paquete sin abrir un archivo de trabajo. Elegir carpetas nuevas. Para [Medir.py](Medir.py) se necesita Python con Pillow.

```text
blender --background --factory-startup -t 8 --python-exit-code 1 --python Practicas/PorticoFinal.py -- serie
python Practicas/Medir.py serie
blender --background --factory-startup -t 8 --python-exit-code 1 --python Practicas/PorticoFinal.py -- detalle --acabado
```

La primera ejecución genera doce vistas de 800 × 560. La medición guarda medidas.json y verifica que en cada pareja la mediana final supere la inicial y alcance 2. El último comando produce una toma adicional con impostas sobre las jambas, remate de cumbrera y tablas ajustadas al arco. Esta última geometría queda fuera de las mediciones.

## Cómo interpretar el contraste

Sobre cada martillo se muestrean dos puntos de la cabeza y dos del mango. Se usa la mediana de luminancia relativa de nueve píxeles por punto, después de linealizar el RGB de salida como sRGB. Cada muestra se compara con la zona lateral de la placa de su lado mediante (luminancia mayor + 0,05) / (menor + 0,05). Se informa la mediana de ocho relaciones. El objetivo 2 es un criterio de esta práctica, sin valor de certificación de accesibilidad. Un reflejo puntual o un borde muy fino puede escapar al muestreo. El encuadre y la resolución están ligados al medidor. Cambiarlos obliga a revisar la proyección.

## Resultado del 29 de diciembre de 2026

| Luz principal | Ancho ortográfico | Latón sobre latón | Latón sobre esmalte |
|---|---:|---:|---:|
| Blanca | 4 | 1,04 | 2,36 |
| Blanca | 10 | 1,03 | 2,32 |
| Blanca | 24 | 1,04 | 2,45 |
| Cálida | 4 | 1,04 | 2,67 |
| Cálida | 10 | 1,04 | 2,63 |
| Cálida | 24 | 1,05 | 2,65 |

Las seis parejas superaron el objetivo. En la vista cercana se corrigieron manchas en las zonas donde se superponían las caras de las piezas del martillo. En la vista de fachada se detectó una separación entre el arco y las jambas. El remate posterior se revisó de frente. La escena representa un estudio de fachada, sin interior, terreno, colisiones ni evaluación de juego. Queda comprobar perspectivas oblicuas y reconocimiento humano.

## Transferencia al motor

La documentación de [texturas PBR](https://create.roblox.com/docs/es-es/art/modeling/surface-appearance) separa el color de las propiedades de superficie. Los [biseles de Blender](https://docs.blender.org/manual/sl/5.0/modeling/modifiers/generate/bevel.html) cambian el perfil y las normales en los cantos. Reservar geometría para los cambios de silueta y usar el acabado para separar figura y fondo.

Un [caso de Reddit](https://www.reddit.com/r/robloxgamedev/comments/1sgdjuk) atribuye un metal apagado a una contribución especular ambiental baja. El [debate sobre iluminación PBR en DevForum](https://devforum.roblox.com/t/surfaceappearance-studio-beta-released/663449?page=14) sugiere comparar la luz ambiental y la directa. La [referencia de Lighting](https://create.roblox.com/docs/reference/engine/classes/Lighting) describe EnvironmentSpecularScale. Antes de modificar la iluminación de todo un mapa, distinguir si el problema afecta a todos los metales o solo al emblema. No trasladar literalmente los valores de Cycles a Roblox.

Continuar con [el barrido lateral del alero](Alero.md) para detectar obstáculos delante del emblema.

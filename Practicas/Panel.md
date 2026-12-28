# Cuando el botón tapa la acción

La etiqueta «Consultar estado» debe poder leerse mientras la forja espera una respuesta. El jugador también necesita ver el fuego y poder saltar. El 28 de diciembre de 2026 simulamos esta pantalla con dos operaciones, una pendiente o confirmada y otra confirmada.

## Repetición local

El [programa](PanelFinal.py) usa Python con Pillow y una fuente TrueType proporcionada por quien ejecuta la prueba. Usar una carpeta de salida nueva. Ejemplo desde la raíz si la fuente está en la carpeta actual.

```text
python Practicas/PanelFinal.py segoeuib.ttf salida-panel
```

El ensayo utilizó Python con Pillow 13 y Segoe UI Bold. Otras fuentes pueden cambiar los resultados. El programa escribe casos.json y vistas PNG antes y después, con sufijos 0 y 1. Si falla una aserción, revisar el caso indicado. El ejercicio es una maqueta gráfica local independiente de Roblox.

## Ensayo

Se probaron ocho tamaños de 320 × 568 a 844 × 390, dos estados, dos perfiles de márgenes y tres escalas de letra (100, 125 y 150 %). La matriz de 96 casos verifica el rectángulo de cada texto, dos reservas táctiles de 120 × 123, límites seguros, separación entre paneles, un blanco mínimo de 48 × 48 y la zona central del fuego. Los tamaños de controles y márgenes son hipótesis de la maqueta. Los 48 píxeles son un objetivo interno.

| Control | Inicial | Última versión |
|---|---:|---:|
| Algún fallo | 72 | 0 |
| Texto sin margen suficiente | 48 | 0 |
| Cruce con los controles | 12 | 0 |
| Invasión del margen seguro | 30 | 0 |
| Fuego cubierto | 12 | 0 |

Las categorías se superponen. La variante inicial recrea medidas fijas con mensajes nuevos. Estos números no miden un juego publicado.

## Corrección y contraejemplo

1. La regla inicial alternaba márgenes inferiores de 134 y 24 al cruzar los 540 píxeles. Eso causaba un salto de 110 píxeles entre 539 y 540.
2. La primera adaptación midió la fuente e hizo crecer la tarjeta. Cuando el botón no entraba en el hueco, se desplazaba por encima de los controles. Parecía funcionar al repetir 539 y 540. Un barrido de anchos reveló un salto de 123 píxeles entre 531 y 532 con altura 320, márgenes y texto al 150 %. En 510 × 320 tapaba el fuego.
3. La versión final mide la etiqueta con la fuente activa. En horizontal, si no cabe la versión larga entre controles con holgura, usa «Consultar» o «Forjar». Mantiene el mensaje de estado completo en la tarjeta. En vertical permite elevar el botón. El ancho del botón aún cambia al abreviar.
4. De 480 a 844 píxeles de ancho en pasos de uno, altura fija 320, dos estados, dos perfiles de márgenes y tres escalas, se comprobaron 4380 distribuciones. El máximo cambio vertical entre píxeles adyacentes fue cero. No se evaluaron todas las alturas o idiomas. La tarjeta puede cubrir parte del techo. Si su emblema orienta al jugador, añadir ese emblema como zona protegida aparte.

## Aplicación en Roblox

Medir el área útil del contenedor ya ajustado por [ScreenInsets](https://create.roblox.com/docs/reference/engine/enums/ScreenInsets). Evitar descontar dos veces la barra superior. Comprobar por separado los controles de movimiento y salto. Medir los rótulos con [TextService](https://create.roblox.com/docs/reference/engine/classes/TextService) y contrastar con los límites finales. Probar cambios de orientación y preferencias en vivo. Las [directrices de accesibilidad](https://create.roblox.com/docs/es-es/production/publishing/accessibility) explican que TextScaled impide aplicar PreferredTextSize al texto y que AutomaticSize puede redimensionar el contenedor. Los porcentajes del ensayo son artificiales.

El [debate sobre escalado en DevForum](https://devforum.roblox.com/t/introducing-text-scaling-setting-studio-beta/3136967) sirve como antecedente histórico. Un [comentario de un jugador en Reddit](https://www.reddit.com/r/robloxgamedev/comments/oq97y4) reportó un botón de salto superpuesto a una acción de compra. Por eso se incluyeron zonas táctiles aunque las etiquetas cupieran. Sin prueba física quedan pendientes alcance del pulgar, acciones involuntarias y legibilidad real.

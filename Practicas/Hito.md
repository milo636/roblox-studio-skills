# Una tarjeta que deja ver el objetivo y una pulsación que conserva su intención

El 28 de diciembre de 2026 ampliamos el [panel adaptable](Panel.md). El botón ya dejaba ver el fuego, pero desde algunas posiciones el panel tapaba los martillos del tejado. El emblema ayuda a reconocer el destino y el fuego indica dónde trabajar. Cada uno necesita su propia comprobación.

## Repetición

Con Python 3.10 o superior, Pillow y una fuente local, conservar [Hito.py](Hito.py) y [PanelFinal.py](PanelFinal.py) juntos. Desde la raíz, ejecutar `python Practicas/Hito.py segoeuib.ttf salida-hito` con una carpeta nueva y la ruta correcta de la fuente. Los resultados corresponden a Segoe UI Bold y Pillow 13. Una fuente diferente puede cambiar los anchos y revelar fallos adicionales.

- datos.json registra las cajas y los eventos de cada variante. Las capturas 0, 1 y 2 comparan tres posiciones independientes a 510 × 320 con texto al 150 %. El sufijo 0 identifica el panel inicial y 1 el adaptable.
- barrido.json registra la posición de la tarjeta a lo largo de un desplazamiento continuo. La prueba conserva la ubicación previa mientras siga libre. Las capturas independientes se componen sin memoria de la vista anterior.
- El ejercicio desplaza la proyección del taller en dos dimensiones. No calcula cámara 3D, colisión física ni oclusión por objetos del mundo.

## Qué cambió

| Ensayo local | Casos | Fallos iniciales | Fallos finales |
|---|---:|---:|---:|
| Tarjeta y objetivo | 105 | 49 | 0 |
| Intención al soltar | 72 | 21 | 0 |

Siete tamaños, tres escalas de letra y cinco posiciones del taller. Si la tarjeta horizontal invade el emblema o el fuego, evaluar una columna a cada lado. Descartar opciones que crucen los controles, el botón o el límite seguro. La primera opción vertical falló en 480 × 320 al 150 %. Se redujo el relleno y el margen lateral sin reducir el texto.

Al recorrer 121 posiciones consecutivas en cinco anchos con altura 320, hubo siete cambios de posición o formato de la tarjeta. Dar prioridad a la opción anterior aún válida redujo el total a cuatro, como máximo uno por recorrido. En las 605 posiciones finales se conservaron libres las dos zonas. Los bordes del tejado sí pueden quedar cubiertos. Si ninguna opción cabe en un dispositivo distinto, avisar del fallo y diseñar una versión plegada.

## Controles híbridos

La matriz cruza origen y preferencia simulada al soltar (toque, teclado o mando), cambio de acción, salida del objetivo y entrega duplicada. La variante inicial ignora entradas que ya no son preferidas y consulta la acción actual al soltar. La corregida registra origen e intención al pulsar, comprueba que «Consultar» siga vigente y consume la captura una vez. Si ahora dice «Forjar», cancela el gesto y requiere otra pulsación. Cambiar la pista visual de entrada no debería por sí solo cambiar el pedido.

La prueba representa un único gesto y una única transición. En producción, identificar cada pulsación, invalidar al perder el foco y considerar que la acción podría cambiar dos veces y recuperar el mismo texto. Probar también cancelación y multitáctil. No se midió un mando físico.

## Fuentes técnicas y casos

- [Entrada en Creator Hub](https://create.roblox.com/docs/es-es/input) explica PreferredInput. [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton) documenta Activated en varias plataformas. Evitar que el mismo gesto active dos rutas de negocio.
- [DevForum sobre cambios de entrada](https://devforum.roblox.com/t/full-release-introducing-preferredinput-and-improved-touch-capabilities/3750890?page=3) debate la vuelta al táctil tras usar mando. Un [reporte en Reddit](https://www.reddit.com/r/RobloxHelp/comments/1mh9e7i) describe alternancia rápida con teclado. Son motivos para simular el cambio, sin atribuir al motor una causa específica.
- [Camera](https://create.roblox.com/docs/reference/engine/classes/Camera) y un [caso de desfase de coordenadas](https://devforum.roblox.com/t/worldtoviewportpoint-does-not-work-as-intended/1582687) orientan la implementación. Proyectar el hito y comparar sus límites con los del HUD en el mismo sistema de coordenadas. Verificar los márgenes de la GUI antes de corregir una posición a mano.

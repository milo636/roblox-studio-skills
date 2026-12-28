---
name: roblox-lectura-mapa
description: Diseña o corrige rutas de mapas de Roblox cuando importa orientación, visibilidad, escala de avatar o calidad del recorrido en tercera persona.
---

# Probar la orientación desde el avatar

Definí origen, destino y acción al llegar. En exploración deliberadamente ambigua, conservar el misterio y comprobar que existe una forma coherente de volver.

- Dibujá la sucesión de decisiones. Para cada cruce registrá qué se ve antes de elegir, qué confirma el avance después del giro y qué identifica el camino de vuelta. Si solo se entiende desde arriba, faltan pistas a nivel del jugador.
- Construí primero un tramo modular con los pivotes finales. Usá el avatar real con sus accesorios, velocidad y zoom. Capturá las mismas vistas al entrar y salir. Revisá techos, desniveles, bordes de colisión y cruces de dos jugadores.
- Si falla el primer giro, mové el arco o despejá la silueta del destino. Si falla el regreso, diferenciá el reverso de los edificios. Si el destino se ve pero se atascan los jugadores, revisá colisiones y cámara antes de cambiar la señalización.
- En combate, superponé las distancias reales de ataque al plano. Un espacio abierto puede favorecer solo un tipo de arma. Probá cobertura y líneas de visión desde ambos lados sin modificar el balance a la vez.
- Compará dos variantes cambiando una sola señal. Registrá primer giro, retrocesos, tiempo y bloqueos. El segundo recorrido de la misma persona ya tiene aprendizaje. Usá primeras visitas independientes cuando sea posible. Repetí con luz y calidad gráfica reducidas.

Entregá una tabla por cruce con captura, fallo, ajuste y resultado. Separá fidelidad del modelo fuente, legibilidad en Play y coste medido.

[Zomebody sobre hitos y distancias](https://devforum.roblox.com/t/what-does-it-take-to-make-a-good-fps-map/281578/2) · [Pruebas de Studio](https://create.roblox.com/docs/studio/testing-modes)

## Si la interfaz oculta el destino
Comparar la misma vista con y sin interfaz. Proteger por separado el hito de orientación y el punto de interacción. Medir texto ampliado, salto, movimiento y los cambios entre anchos consecutivos alrededor de cada redistribución. Repetir después de abreviar una acción, manteniendo visible su estado. En la edición completa consultar Practicas/Panel.md.

## Al mover la cámara
Comparar vistas independientes con una secuencia de desplazamiento continuo. Contar cuántas veces cambia de lado o formato la tarjeta. Conservar la posición anterior si aún deja libres hito, zona de acción y controles. Si cambia una etiqueta entre pulsar y soltar, verificar que el jugador no active involuntariamente otra acción. Ver Practicas/Hito.md en la edición completa.

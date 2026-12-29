---
name: roblox-materiales
description: Revisar estructuras, materiales, iluminación y orientación de mapas en Roblox Studio desde la cámara de juego.
---

# roblox-materiales

Revisá primero la evidencia disponible. Pedí permiso para una nueva práctica autónoma. Separá propuestas, observaciones y pruebas ejecutadas.

## Estructuras, materiales y orientación

1. Escribí la función de la zona en una frase. En una fragua, el jugador debe ver dónde se trabaja, llegar al yunque, comprender cuándo termina y volver. Dibujá dos líneas de visión desde cada cruce, una hacia la meta y otra hacia el regreso. Marcá dónde las cortan copas, UI, columnas y otros avatares. Recuperá la primera pista perdida antes de añadir flechas.
2. Definí tres distancias en la cámara real. Desde la llegada se reconoce el perfil del techo y el emblema. A mitad del camino se separan puerta, apoyos y fuego. De cerca se reconocen veta, junta, herraje y desgaste. Si un detalle solo se ve en el editor, justificá su coste o reservá esa geometría para la fuente detallada.
3. Construí un módulo de esquina antes de repetirlo. Seguí la carga de techo a dintel, tornapunta, poste, basa y suelo. Revisá desde abajo el alero y desde arriba la unión chimenea-techo. Una junta en sombra puede ocultar una separación real. Revisá caras coincidentes y piezas sin apoyo desde un ángulo rasante.
4. Usá el material para explicar la función. Piedra ancha en la base, fibra de madera a lo largo de la viga, metal estrecho donde abraza, pizarra solapada en cubierta y tela con borde libre. Indicá humedad en la base, hollín cerca del tiro y metal expuesto en zonas de roce. Dejá paños tranquilos entre acentos. Mantené orientación y tamaño de textura consistentes entre módulos.
5. Compará la misma esquina con luz neutral y con la luz de juego, misma cámara y exposición. Si madera y cobre se confunden solo con faroles, aislá primero su alcance, después intensidad y finalmente color. Si ya se confunden en neutral, corregí silueta, color base y respuesta del material. Para superficies repetidas considerá MaterialVariant. En una malla con UV propias considerá SurfaceAppearance con mapas de color, normal, rugosidad y metalicidad. Compará la respuesta a luz rasante antes de duplicar.
6. Entregá una tabla por vista con distancia, función visible, obstrucción, cambio y resultado. Si se autoriza medir, repetí la misma ruta en el mismo dispositivo, anotá tiempo de cuadro y picos antes y después. Reducí primero piezas invisibles o luces redundantes conservando el contorno. Una cifra de piezas por sí sola no mide rendimiento.

Fuentes técnicas de Roblox sobre [materiales](https://create.roblox.com/docs/parts/materials), [iluminación](https://create.roblox.com/docs/environment/lighting) y [MicroProfiler](https://create.roblox.com/docs/performance-optimization/microprofiler).

## Cuando un emblema metálico se pierde sobre su placa
Separá la inspección geométrica de la comparación de acabados. Mirá de cerca los encuentros entre mango, cabeza y remaches. Si dos caras coinciden, revisá su profundidad antes de tocar la luz. Comprobá también el apoyo entre arco y jambas. Fijá la cámara, las luces y el metal del símbolo. Variá solo la placa de fondo entre tomas equivalentes. Compará con luz principal neutra y cálida, tanto de cerca como al tamaño de lectura. Una medida de contraste por muestras complementa la revisión de silueta. No acredita reconocimiento por jugadores. Ver Practicas/Portico.md en el paquete completo.

## Cuando un poste corta la silueta
Barré ambos lados y dos alturas de cámara. Medí por separado los rasgos que permiten identificar el lugar. Verificá la identidad de la primera pieza alcanzada en cada muestra. Otro adorno del mismo metal puede inflar el resultado. Conservá un caso con centro visible y un rasgo oculto. Al desplazar los postes, revisá también el apoyo y el tramo libre del dintel. Ver Practicas/Alero.md en el paquete completo.

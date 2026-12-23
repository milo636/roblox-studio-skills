# Roblox Studio · Manual portátil de dirección visual y control de calidad

Edición 22 de diciembre de 2026. Este documento se puede adjuntar solo. El [repositorio completo](https://github.com/milo636/roblox-studio-skills) incluye seis skills, ejercicios Luau, herramientas de verificación y fichas. El archivo transmite procedimientos y casos. No cambia los pesos del modelo, instala programas ni concede acceso a Studio.

## Pedido listo para otra conversación

> Leé este manual y aplicalo a mi proyecto de Roblox. Identificá primero el proyecto, el rig, la cámara y el dispositivo objetivo. Usá los hallazgos pertinentes y explicá qué decisión cambia gracias a ellos. Conservá el original. Si te pido una revisión, diagnosticá con la evidencia existente. Pedime permiso antes de iniciar una nueva práctica autónoma. Separá lo observado de las propuestas. Entregá los cambios, la comparación equivalente, los errores pendientes y el estado de guardado y publicación.

## Registro obligatorio de cada juego

Al iniciar o retomar cualquier juego de Roblox, identificá el proyecto y la versión. Leé su bitácora y los errores abiertos antes de editar. Usá el registro existente del proyecto o creá docs/Bitacora.md dentro de su carpeta autorizada, fuera de las rutas que se importan al juego. Si trabajás solo en Studio sin carpeta de proyecto, guardá la ficha en la base privada disponible. Si no podés escribir, entregá la entrada en el chat y aclaralo.

Durante el trabajo anotá también los intentos fallidos. Antes de cerrar cada sesión, incluso si queda bloqueada, agregá una entrada fechada sin borrar el historial. Incluí lo siguiente.

- Juego, versión, objetivo, decisiones y motivos, cambios por sistema, scripts, modelos, materiales, animaciones, interfaz, dependencias y ubicación de las fuentes editables pertinentes.
- Por cada error, identificador estable, gravedad, pasos para reproducirlo, resultado esperado y real, mensaje depurado, evidencia y entorno. Separá causa confirmada de hipótesis. Anotá qué falló, solución aplicada, cómo revertirla y cómo detectar si vuelve.
- Por cada prueba, versión exacta, tipo de prueba, dispositivo, jugadores, antes y después, resultado y límites. Si no se ejecutó, indicá «sin probar». Un arreglo queda «pendiente de verificar» hasta repetir el caso y comprobar el resultado.
- Estado de edición, guardado y publicación por separado. Incluí pendientes, próxima acción y la lección que conviene reutilizar. Si no se observaron errores, indicá el alcance revisado.

Actualizá también la base privada con una síntesis por juego y fecha, referencia a la bitácora, errores abiertos y aprendizajes transferibles. Si el proyecto se elimina, la síntesis debe conservar suficiente contexto para reproducir el problema. Evitá duplicar el registro cuando la ficha privada ya sea la bitácora. Si solo recibiste el manual, dejá esa síntesis en el proyecto para importarla después. En la entrega indicá dónde quedó registrada la sesión.

Mantené los datos del juego y las notas del usuario fuera del paquete público. En proyectos públicos usá un registro privado para detalles internos. Omití credenciales y datos personales. La documentación no autoriza pruebas autónomas, publicación del juego ni subir bitácoras a GitHub.

## Orden de revisión

- Si el jugador se pierde, buscá primero la última vista donde reconocía el destino. Si el golpe se pierde, compará la silueta sin efectos y la posición de la cámara. Si el botón responde pero el estado engaña, seguí una acción desde el pedido hasta la confirmación.
- Para comparar conservá la versión, ruta, avatar, pose, progreso, iluminación, FOV, resolución y calidad salvo la variable que cambia. Si no se pudo, registrá la diferencia. Una imagen fija permite juzgar composición. Para evaluar ritmo hacen falta varios instantes y para confirmar red hacen falta registros de los participantes.
- Clasificá por impacto. Primero bloqueos, falsa recompensa o pérdida de control. Después objetivo oculto, pose ambigua o UI que tapa la acción. Por último ajustes de acabado. Evitá dar por aprobado lo que sigue sin observarse.

## Estructuras, materiales y orientación

1. Escribí la función de la zona en una frase. En una fragua, el jugador debe ver dónde se trabaja, llegar al yunque, comprender cuándo termina y volver. Dibujá dos líneas de visión desde cada cruce, una hacia la meta y otra hacia el regreso. Marcá dónde las cortan copas, UI, columnas y otros avatares. Recuperá la primera pista perdida antes de añadir flechas.
2. Definí tres distancias en la cámara real. Desde la llegada se reconoce el perfil del techo y el emblema. A mitad del camino se separan puerta, apoyos y fuego. De cerca se reconocen veta, junta, herraje y desgaste. Si un detalle solo se ve en el editor, justificá su coste o reservá esa geometría para la fuente detallada.
3. Construí un módulo de esquina antes de repetirlo. Seguí la carga de techo a dintel, tornapunta, poste, basa y suelo. Revisá desde abajo el alero y desde arriba la unión chimenea-techo. Una junta en sombra puede ocultar una separación real. Revisá caras coincidentes y piezas sin apoyo desde un ángulo rasante.
4. Usá el material para explicar la función. Piedra ancha en la base, fibra de madera a lo largo de la viga, metal estrecho donde abraza, pizarra solapada en cubierta y tela con borde libre. Indicá humedad en la base, hollín cerca del tiro y metal expuesto en zonas de roce. Dejá paños tranquilos entre acentos. Mantené orientación y tamaño de textura consistentes entre módulos.
5. Compará la misma esquina con luz neutral y con la luz de juego, misma cámara y exposición. Si madera y cobre se confunden solo con faroles, aislá primero su alcance, después intensidad y finalmente color. Si ya se confunden en neutral, corregí silueta, color base y respuesta del material. Para superficies repetidas considerá MaterialVariant. En una malla con UV propias considerá SurfaceAppearance con mapas de color, normal, rugosidad y metalicidad. Compará la respuesta a luz rasante antes de duplicar.
6. Entregá una tabla por vista con distancia, función visible, obstrucción, cambio y resultado. Si se autoriza medir, repetí la misma ruta en el mismo dispositivo, anotá tiempo de cuadro y picos antes y después. Reducí primero piezas invisibles o luces redundantes conservando el contorno. Una cifra de piezas por sí sola no mide rendimiento.

Fuentes técnicas de Roblox sobre [materiales](https://create.roblox.com/docs/parts/materials), [iluminación](https://create.roblox.com/docs/environment/lighting) y [MicroProfiler](https://create.roblox.com/docs/performance-optimization/microprofiler).

## Movimiento, cámara y efectos

1. Identificá rig, articulaciones disponibles, pista activa y responsable de cada movimiento. En R6 resolvé la intención con torso, hombros, caderas y orientación de la herramienta. En R15 revisá además articulaciones intermedias, muñecas y transición de peso. Alineá referencias por el instante del contacto y la escala del personaje.
2. Antes de cámara y partículas, marcá apoyo, anticipación, aceleración, contacto, arrastre y recuperación. Dibujá el arco de la punta y registrá la posición mundial del pie plantado. Si el pie desliza, compará el desplazamiento de la raíz con el del apoyo. Si la herramienta parece ingrávida, separá la preparación lenta de la bajada rápida y dejá que el torso absorba la frenada.
3. Prepará una lista de planos con inicio, fin, sujeto, información nueva, eje y salida. Establecé posiciones con un plano de ambos. Acercá durante la carga dejando aire en la dirección del gesto. Volvé a mostrar la distancia tras el impacto. Si cambiás de lado, incluí un plano que reoriente. En vertical, comprobá que la mano y el blanco quepan juntos.
4. El marcador de una AnimationTrack puede disparar sonido de contacto y polvo local. Conectá GetMarkerReachedSignal antes de Play y desconectá al terminar o interrumpir. Asociá cada efecto a una acción y un índice de golpe. El servidor valida alcance, estado y resultado. Distinguí contacto físico de recompensa confirmada. Si el servidor cancela, descartá confirmaciones obsoletas. Para un espectador, diferenciar «En uso» de «Tu progreso».
5. Para controlar la cámara local guardá tipo, sujeto, CFrame, Focus y FOV previos. Mientras sea Scriptable actualizá encuadre y foco. Usá un único dueño por toma. Al saltar, morir, perder objetivo, fallar o terminar, desconectá actualizaciones, detené pistas propias, liberá efectos y controles propios y restaurá la cámara solo si sigue siendo tuya. Si desapareció el sujeto, resolvé el nuevo avatar. Una salida tardía no debe interrumpir la siguiente toma.
6. Entregá tres pasadas comparables cuando se autoricen. Primero cuerpo y herramienta, después cámara y por último sonido, partículas y posprocesado. Verificá silueta con efectos reducidos, un solo acento de contacto, salida sin salto de cámara y respuesta al siguiente comando. Anotá qué vio cada cliente y qué aprobó el servidor.

Referencias de Roblox sobre [marcadores](https://create.roblox.com/docs/animation/events) y [Camera](https://create.roblox.com/docs/reference/engine/classes/Camera).

## Caso medido · La fragua

**Escena.** La maqueta inicial tenía copas rectangulares que cerraban los costados, faroles tan amarillos como el fuego y un rombo visible de frente. Losas y faroles daban dirección. En la revisión se separaron apoyo, poste, abrazadera y dintel. Dos martillos identificaban el taller. Se usaron materiales nativos, con 220 tejas de pizarra. Los troncos ocultaban parte del fuego y el naranja invadía el banco. Se bajó la leña y se cambiaron luces de 1,65 a 0,61 y alcance de 10 a 7,6 studs junto con ajustes globales. No se aisló la causa. En móvil se distinguen piedra, barriles, herrajes y horno, aunque el avatar todavía invade el centro. En v2 se recorrió la entrada y completaron tres golpes. La vista alta reveló una tapa separada. En v3 se cerró la unión y ajustaron cadenas. Se revisó geometría equivalente en Edit y se compiló con Rojo. Falta Play de v3 y perfilar las 2061 piezas ancladas y 8 luces.

**Contacto.** En el taller se desplazó el conjunto 2,15 studs en X para descubrir el impacto. Trayectoria del martillo, no animación corporal. Reposo 25°, carga 68° a 0,32 s, contacto 0° a 0,50 s, sostén hasta 0,59 s y vuelta a 25° a 1,06 s. Máximo medido 67,988°. Separación vertical de 0,0000000894 studs. Esa medida requiere caras horizontales superpuestas en planta. Para caras inclinadas medir distancia sobre la normal y verificar que el punto cae dentro de la superficie.

**Fallo importante.** En dos series de 100 muestras hubo 8 muestras de destello y 5 de contacto tanto en el intento válido como al alejarse. Distancias finales de 5,25 y 11,63 studs con límite de 7. El servidor otorgó 1 y 0 respectivamente. La imagen comunica el mismo éxito en ambos casos. Corrección propuesta pendiente, reservar el color del premio y el sonido de logro para la confirmación individual. El golpe mecánico puede verse compartido. El aviso global de ocupación puede confundir a otros jugadores. Falta observarlo con dos clientes.

**Interfaz.** En 374 × 666 el botón pasó de 198 a 148 × 50 y subió hasta dejar 134 px inferiores. Se evitó el cruce con salto y movimiento y se conservó «Forjar» al caminar con teclado en modo táctil. Costo en híbridos, se oculta E. Las tomas verticales muestran 1/3 y 0/3, por lo que solo son comparables en disposición. En 666 × 374 ambas muestran 1/3, botón 184 × 50 y tarjeta de 300 × 87 a 226 × 68. Revisar la superposición con el emblema y el salto de margen de 134 a 24 al cruzar 539/540 px. Verificar zonas seguras, teclado, mando y táctil físico. El simulador no los confirma.

**Función.** Una solicitud lejana no sumó. Un clic y cinco pedidos extra durante la acción sumaron uno. Al completar tres, desapareció el botón y el lingote recuperó su color. El progreso sobrevivió a reaparecer en la misma sesión. No se verificó persistencia al volver a entrar. Hubo un aviso de tipo de recurso sin causa aislada.

**Otro ejercicio, reserva de ficha.** La versión defectuosa falló en 4 de 6 intercalaciones. La corregida pasó grupos de 6, 90 y 2520. En dos clientes la primera ronda registró dos solicitudes, un pago y cero confirmaciones. Al separar espera inicial y ronda se registraron cuatro solicitudes, un pago y dos confirmaciones. Mantener contadores independientes de solicitudes, efectos y entregas. No extrapolar este resultado al taller.

## Ejemplo original para adaptar · Campana del puerto

Propuesta sin ejecutar. En el muelle, el perfil de la campana indica el destino y un toldo rayado señala el regreso. El bronce se limita al cuerpo de la campana. Las vigas oscuras enmarcan el hueco. El salitre comienza en la base. Dejar detrás del badajo una pared mate para leer su arco.

| Tiempo propuesto | Pose y plano | Condición de calidad |
|---|---|---|
| 0–0,35 s | Plano lateral con cuerda, pie adelantado y campana | Se entiende la relación antes del tirón |
| 0,35–0,65 s | Baja el centro de gravedad, hombros atrás, cuerda tensa | La mano conserva el agarre y el pie de apoyo no deriva |
| 0,65–0,82 s | Badajo acelera, cámara estable | Se ve el contacto y se oye un único golpe |
| 0,82–1,45 s | Oscilación amortiguada y regreso al muelle | El jugador recupera control. La señal de objetivo depende del servidor |

Para convertir segundos a fotogramas de referencia, redondeá tiempo × FPS. A 30 FPS el contacto de 0,82 s cae cerca del cuadro 25 contando desde cero. Registrá también el instante real. Si el jugador suelta antes, verificá que el logro quede ausente. Si ya se confirmó, la salida de cámara no debe duplicarlo.

## Cómo entregar y aprender

Registrá una fila por defecto con versión, vista o tiempo, esperado, observado, causa confirmada o hipótesis, cambio mínimo, repetición comparable y riesgo residual. Separá editado, compilado, probado en Edit, probado en Play, guardado y publicado. Para cada video diferenciá descripción, reloj, muestra visual, secuencia y audio. Una etiqueta de IA no prueba autoría. [Cuaderno con enlaces y tiempos](https://github.com/milo636/roblox-studio-skills/blob/main/Visionado.md).

Con el ZIP extraído, leer AGENTS.md y la skill pertinente. Con Node disponible, usar `node comprobar.cjs` para validar enlaces locales y estructura. Los ejercicios de Practicas requieren su propio entorno y autorización para una ronda autónoma. Sin Studio entregá diagnóstico estático y límites verificables.

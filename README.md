# Roblox Studio Skills · en español

[Manual portátil para otra conversación](Roblox-Codex.md) · [Bitácora para cada juego](Bitacora.md) · [Visionado y tiempos](Visionado.md)

Seis skills para Codex que ayudan a diagnosticar problemas en juegos de Roblox. Incluye dos ejemplos en Luau, pruebas locales y una colección de consejos de la comunidad. Se puede leer sin instalar nada.

| Si te pasa esto | Usá esta skill | Qué debería entregar |
|---|---|---|
| La chispa se repite más veces con cada ataque | [roblox-impacto](skills/roblox-impacto/SKILL.md) | Recuento por acción, pista y observador |
| Los jugadores se pierden aunque el plano se entiende desde arriba | [roblox-lectura-mapa](skills/roblox-lectura-mapa/SKILL.md) | Diagnóstico por cruce y comparación de dos recorridos |
| Al viajar a una zona lejana el avatar cae al vacío | [roblox-llegada-streaming](skills/roblox-llegada-streaming/SKILL.md) | Diferencias entre servidor y cliente al llegar |
| Studio figura conectado pero el asistente no ve los cambios | [roblox-verificar-mcp](skills/roblox-verificar-mcp/SKILL.md) | Última comprobación que funcionó y siguiente paso |
| Una estructura parece plana o la iluminación confunde materiales | [roblox-materiales](skills/roblox-materiales/SKILL.md) | Revisión de juntas, luz y escala desde tres distancias |
| La cámara pierde el golpe o no devuelve el control | [roblox-cinematica](skills/roblox-cinematica/SKILL.md) | Planos, apoyos, contacto y salidas |

## Instalación opcional

Copiá la carpeta de cada skill elegida desde `skills/` a `.agents/skills/` en la raíz de tu proyecto. Conservá el nombre de la carpeta y su SKILL.md. Para uso personal en varios proyectos existe `~/.agents/skills/`. Revisá antes si ya existe otra versión. [Documentación de Codex](https://developers.openai.com/codex/skills).

Abrí el proyecto en Codex. Si no aparecen las skills, reiniciá la sesión. Para inspeccionar un lugar abierto se necesita además una [conexión de Studio](https://create.roblox.com/docs/studio/mcp). Las skills son instrucciones de trabajo y no instalan plugins.

### Primer ensayo

> Usá $roblox-impacto. En un NPC, el primer martillazo genera una chispa, el segundo dos y el tercero tres. Revisá dónde se conectan los marcadores y cómo se limpian. Mostrame una prueba que descarte que el efecto llegue de dos lados.

Si todavía no tenés una escena, empezá por el [mercado y el herrero](Practicas/Guia.md). El [auditor](Practicas/AuditarMapa.luau) se usa en la barra de comandos de Studio sobre una selección. El [controlador visual](Practicas/GolpeVisual.luau) necesita un rig y una animación propia con el evento Impacto.

## Laboratorio de práctica

- [Control de calidad del taller](Practicas/ControlTaller.md) reúne pruebas de cámara, contacto, UI táctil, reintentos y recuperación.

- [Una ficha para dos jugadores](Practicas/Ficha.md) incluye un fallo reproducible, 2.616 órdenes de prueba con la solución y un proyecto Rojo con ensayos para Play y dos clientes.
- [Herramientas para practicar](Herramientas.md) explica cuándo usar Rojo, Lune, TestEZ, StudioTestService y simulación de red.

## Material para aprender y contrastar

- [Siete conversaciones de desarrolladores](Opiniones.md) sobre Claude y Codex. Incluye una comparación para completar en tu proyecto.
- [Decisiones técnicas de la comunidad](Consejos.md) con síntomas y pruebas para cada caso.
- [38 publicaciones de TikTok y dos videos de YouTube](Videos.md), repartidos entre la videoteca y la [selección directa](TikTok.md). Catalogados por sus fichas y descripciones. Una etiqueta por sí sola no demuestra autoría.
- [Producción](Produccion.md) y [evaluación](Evaluacion.md) para pasar de una idea a una sesión jugable.

## Verificación local

Con Node.js 20 o posterior y los ejecutables [Luau](https://github.com/luau-lang/luau/releases) `luau` y `luau-compile` en PATH, ejecutar desde la raíz del repositorio

~~~sh
node comprobar.cjs
node Practicas/verificar.cjs
~~~

El segundo comando también acepta la ruta de la carpeta de ejecutables como primer argumento. Crea un archivo temporal de prueba junto a los ejemplos y lo elimina al finalizar. Compila los ejemplos, ejercita seis escenarios de animación, un mapa simulado y la disputa por una ficha. Para probar la red y la física, seguí la guía del laboratorio. La corrida inicial se hizo en Windows.

Podés usar y adaptar el material original de este repositorio en tus proyectos. Los contenidos externos pertenecen a sus respectivos autores. Proyecto comunitario independiente.

- [Dos golpes que terminan en distinto orden](Practicas/Respuestas.md) incluye una simulación de 96 casos con Node para detectar recompensas duplicadas y retrocesos del contador.

- [Una pulsación y dos envíos](Practicas/Reintento.md) compara 36 casos de espera, reintento y estado incierto.

- [Saldo al reconectar](Practicas/Saldo.md) cubre 60 combinaciones en las que dos acciones pueden compensarse.

- [Interfaz adaptable y controles táctiles](Practicas/Panel.md) compara tamaños de texto y detecta saltos del botón al cambiar el ancho.

- [Emblema y controles híbridos](Practicas/Hito.md) simula cambios de cámara y cambio de intención durante una pulsación.

- [Materiales de un pórtico](Practicas/Portico.md) incluye un generador tridimensional de Blender y mediciones de contraste para dos acabados, tres escalas y dos luces.

[Práctica de contacto en arco](Practicas/Arco.md) · Compará la línea de cámara, el muestreo por cuadro y el primer obstáculo de un golpe.

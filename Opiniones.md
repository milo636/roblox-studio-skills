# Qué dicen los desarrolladores sobre Claude y Codex en Roblox Studio

**La primera prueba debería ser pequeña y jugable.** Si querés evaluar un asistente, pedile una puerta que se abra con una llave y se vuelva a cerrar. Revisá qué cambió, jugá con dos personas y repetí la prueba al reaparecer. Ahí podés medir cuánto trabajo ahorraste y cuánto tuviste que corregir.

Estas siete conversaciones públicas ilustran experiencias distintas. No permiten calcular cuántos desarrolladores prefieren cada herramienta ni declarar un ganador. MCP es la conexión que permite al asistente consultar y modificar un proyecto de Studio. Las prácticas sugeridas son propuestas para evaluar los testimonios.

## ¿Cuánto conviene delegar?

En [RobloxAiDevelopers, sobre Claude y Blender](https://www.reddit.com/r/RobloxAiDevelopers/comments/1xivjiq/anyone_here_building_roblox_games_with_an_mcp/), una persona dice que los usa para casi todo y atribuye los tropiezos a sus propias instrucciones. En [robloxgamedev, sobre el reparto de tareas](https://www.reddit.com/r/robloxgamedev/comments/1vf2xz8/what_is_your_current_roblox_dev_workflow/), otra cuenta que crea personalmente los modelos y las interfaces de un juego de autos y usa Claude para programar su comportamiento. Un tercer participante pregunta si ya probaron que la actividad principal del juego resulte entretenida.

**Prueba para un mapa.** Diseñá dos rutas al mismo objetivo con bloques simples. Pedile al asistente que agregue una puerta y un atajo, dejando intactas las rutas originales. Observá dónde se pierde alguien que entra por primera vez y si quiere volver por el otro camino. Elegí la variante antes de invertir tiempo en texturas.

## ¿Alcanza con dar instrucciones precisas?

En [un relato sobre ChatGPT sin acceso directo al proyecto](https://www.reddit.com/r/robloxgamedev/comments/1sd2hfv/whats_your_honest_experience_using_ai_for_game/), el autor describe un marcador que dejaba de funcionar al empezar la ronda. Dos scripts interferían entre sí aunque la consola no mostraba errores. En [DevForum, sobre cómo trabajar con Claude Code](https://devforum.roblox.com/t/what%E2%80%99s-your-setup-to-use-claude-code/4684713), un participante recomienda revisar los cambios en archivos sincronizados. Otro reporta dificultades al editar por diferencias de espacios y lecturas aparentemente desactualizadas. Son problemas distintos que pueden parecer una mala respuesta del modelo.

**Prueba para una habilidad.** Antes de editar, identificá quién recibe la entrada, quién calcula el daño y quién reproduce la animación. Pedí modificar solo el efecto visual. Verificá que un golpe descuente vida una sola vez, que el segundo jugador vea el efecto y que cancelar devuelva el control. Compará los archivos y los objetos de Studio con el estado inicial.

## ¿Cómo saber si el asistente realmente ve el juego?

En [un reporte de Codex en DevForum](https://devforum.roblox.com/t/roblox-studio-mcp-not-working-with-codex/4862473), una persona cuenta que Claude funcionaba y Codex parecía desconectado. Otra logró que Codex comprobara la conexión de forma explícita. En [otro incidente](https://devforum.roblox.com/t/codex-mcp-server-bug/4898883), Studio mostraba un cliente conectado pero las herramientas faltaban en la conversación. Estos reportes describen casos particulares y no demuestran que el problema siga vigente.

En [una presentación de herramientas en Reddit](https://www.reddit.com/r/robloxgamedev/comments/1t4a7bf/im_building_an_ai_toolkit_to_make_it_easier_to/), el creador de un producto para Claude, Codex y otros asistentes explica que le costaba distinguir qué se había aplicado y si el agente había leído los errores. Es una fuente interesada. La pregunta sirve incluso sin instalar productos.

**Comprobación de solo lectura.** Pedí que enumere las sesiones disponibles, identifique el proyecto correcto y lea una propiedad concreta de un objeto existente. Compará el resultado con el Explorador. Si falla, registrá si faltó la herramienta, la sesión o el objeto. Al terminar una edición, pedí las rutas modificadas y los errores observados en cada lado de la partida.

## Comparación reproducible

Usá dos copias de la misma escena y el mismo pedido para ambos asistentes. Dale a cada uno el mismo tiempo y las mismas herramientas. Si uno trabaja únicamente con texto y el otro tiene acceso a Studio, anotá esa diferencia.

| Medida | Claude | Codex |
|---|---|---|
| Tiempo hasta la primera partida funcional | — | — |
| Correcciones manuales necesarias | — | — |
| Objetos ajenos al pedido modificados | — | — |
| Pruebas superadas sobre casos previstos | — | — |
| Problemas al cancelar, reaparecer o entrar con dos jugadores | — | — |
| Preferencia visual al ver ambos resultados sin nombres | — | — |

Los guiones indican mediciones pendientes. Si una versión luce mejor pero falla al reaparecer, registrá ambos resultados por separado.

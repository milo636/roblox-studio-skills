---
name: roblox-verificar-mcp
description: Comprueba si Codex u otro agente tiene acceso real al lugar correcto en Roblox Studio cuando MCP falla, hay varias sesiones o una edición parece desaparecer.
---

# Comprobar la conexión por capas

Hacer el diagnóstico inicial en lectura. Distinguir cliente conectado, herramientas visibles, sesión elegida, objeto leído y fuente editable.

| Señal | Siguiente comprobación |
|---|---|
| Studio indica conexión pero faltan herramientas | Inspeccionar las capacidades que ofrece esta conversación y qué cliente está vinculado. Evitar reinstalar por defecto. |
| Hay herramientas y cero sesiones | Comprobar que el lugar está abierto y que Studio ofrece MCP en esa instancia. |
| Hay varios lugares o copias | Comparar nombre, ID del lugar, sesión y un objeto distintivo. Si persiste ambigüedad, pedir el dato que falta antes de escribir. |
| Se lee un objeto diferente | Comparar Edit con el servidor y cliente de Play. Revisar duplicados y objetos creados al iniciar. |
| El cambio se revierte | Revisar mapeo Rojo, paquetes y generadores. Identificar qué fuente sobrescribe la edición antes de repetirla. |

Usar list_roblox_studios si está disponible y pasar el identificador de sesión correcto a las herramientas siguientes. Leer una propiedad no sensible de una instancia existente y contrastarla con el Explorador o una referencia del proyecto. Un nombre plausible no es evidencia.

Si el usuario pidió editar, releer tras el cambio, reproducir en Play y volver a Edit. Diferenciar acceso confirmado de edición, guardado y publicación. Si la tarea era solo diagnóstico, terminar con la última capa verificada y la siguiente prueba concreta.

[Guía oficial](https://create.roblox.com/docs/studio/mcp) · [Incidente comunicado en DevForum](https://devforum.roblox.com/t/codex-mcp-server-bug/4898883)

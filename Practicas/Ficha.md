# Una ficha, dos jugadores y un reintento

**Regla** · Una sola entrega por ficha y ronda. Gana quien consigue la primera reserva válida y la confirma antes de cancelarla. Un intento rechazado no queda en cola.

## 1. Reproducir el fallo

Desde la raíz, con las herramientas de Luau en PATH, ejecutar `node Practicas/verificar.cjs`. También se puede pasar la carpeta de ejecutables como primer argumento. Ver [Examen.luau](Examen.luau).

En la secuencia ABAB, A mira si hay una ficha, B mira antes de que A termine, A cobra y B también. La versión defectuosa decide al consultar y deja el recurso disponible hasta confirmar. El ensayo exige detectar esa doble entrega. Si el control defectuoso pasa, también falla el examen.

## 2. Corregir y generalizar

[Ficha.luau](Ficha.luau) reserva al consultar, antes de cualquier espera. Usa como comprobante una tabla inmutable cuya identidad solo conoce el servidor. Tras una cancelación, un mensaje viejo no puede confirmar el nuevo turno, incluso si lo obtiene la misma persona. Cancelar la reserva al salir es responsabilidad de quien integra el módulo. No transferir la tabla por un RemoteEvent.

| Ensayo local | Combinaciones | Fallos observados |
|---|---:|---:|
| Control deliberadamente defectuoso con A y B | 6 | 4 |
| Reserva con A y B | 6 | 0 |
| Reserva con A, B y C | 90 | 0 |
| Reserva con A, B, C y D | 2.520 | 0 |

El generador intercala dos pasos de cada participante, solicitud y confirmación. Para cuatro participantes son 8! / 2⁴ secuencias. También se comprueban cancelación, cambio de ganador, reintento y fichas independientes. La cobertura se limita a ese modelo. No resuelve persistencia, múltiples servidores o fallos al guardar un premio.

## 3. Pasar al motor

Con [Rojo](https://rojo.space/docs/v7/getting-started/new-game/) ejecutar en la raíz, usando un destino nuevo

~~~sh
rojo build Practicas/laboratorio.project.json -o FichaConRed.rbxl
~~~

Abrir la copia local en Studio. Al iniciar Play, [Laboratorio](Laboratorio.server.luau) ejecuta 40 rondas alternando cancelación y confirmación con tareas diferidas. Esperar `Laboratorio OK 40` en Output y el atributo PagosLaboratorio en Workspace igual a 40 en cliente y servidor. Los actores de este ensayo son simulados.

## 4. Dos clientes

Desde Edit en esa copia y en un contexto de Studio con permiso de plugin, usar [StudioTestService](https://create.roblox.com/docs/reference/engine/classes/StudioTestService).

~~~luau
local test = game:GetService("StudioTestService")
local resultado = test:ExecuteMultiplayerTestAsync(2, "FichaUnica")
print(resultado)
assert(resultado == "OK clientes=2 pedidos=4 pagos=1 confirmaciones=2")
~~~

[RedFicha](RedFicha.server.luau) activa el canal solo con ese argumento. [RedCliente](RedCliente.client.luau) espera la salida común y manda dos solicitudes por jugador. El servidor elige el ganador y compara los acuses de ambos clientes. El ensayo permite hasta 150 segundos para reunir a los dos clientes y luego 45 segundos para procesar la ronda. Si vence, los contadores indican en qué fase se detuvo. Este ejercicio usa una ficha distinta a las 40 rondas de Play.

Para un juego real, validar estado, distancia, frecuencia y permisos en el servidor. La confirmación del cliente solo sirve para medir recepción. [Validación de entradas](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [Discusión sobre esperas superpuestas](https://devforum.roblox.com/t/how-to-prevent-functions-containing-wait-from-overlapping/1580824).

## Resultados de referencia

En Play con un cliente, el servidor completó 40 rondas y el cliente observó el atributo con valor 40. En la primera prueba con dos clientes se agotó el plazo común de 75 segundos con dos solicitudes, una entrega y cero confirmaciones. Se separaron los tiempos de arranque y de ronda.

La segunda prueba con dos clientes locales de Studio alcanzó el resultado esperado. Una repetición exitosa es compatible con una demora de inicio, aunque no identifica por sí sola la causa del primer fallo.

Resultado de la repetición · `OK clientes=2 pedidos=4 pagos=1 confirmaciones=2`

La prueba registra acuses de mensajes. La interfaz, el sonido, la persistencia y los dispositivos físicos requieren ensayos adicionales.

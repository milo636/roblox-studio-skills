if not game:GetService("RunService"):IsStudio() then return end
local test = game:GetService("StudioTestService")
if test:GetTestArgs() ~= "FichaUnica" then return end
local ficha = require(script.Parent.Ficha)()
local canal = Instance.new("RemoteEvent")
canal.Name = "RondaFicha"
local jugadores = {}
local listos, pedidos, pagos, recibidos = 0, 0, 0, 0
local fin = false
local function terminar(estado)
    if fin then return end
    fin = true
    test:EndTest(("%s clientes=%d pedidos=%d pagos=%d confirmaciones=%d"):format(estado, listos, pedidos, pagos, recibidos))
end
task.delay(150, function() if listos < 2 then terminar("Falta iniciar") end end)
canal.OnServerEvent:Connect(function(p, accion, dato)
    if fin then return end
    local j = jugadores[p]
    if accion == "listo" and not j and listos < 2 then
        jugadores[p] = {intentos=0}
        listos += 1
        if listos == 2 then
            task.delay(45, function() terminar("Tiempo de ronda agotado") end)
            canal:FireAllClients("inicio")
        end
    elseif j and listos == 2 and accion == "pedir" and j.intentos < 2 then
        j.intentos += 1
        pedidos += 1
        if ficha.confirmar(ficha.reservar(p.UserId)) then pagos += 1 end
        if pedidos == 4 then canal:FireAllClients("resultado", ficha.ganador()) end
    elseif j and pedidos == 4 and accion == "recibido" and not j.ok and dato == ficha.ganador() then
        j.ok = true
        recibidos += 1
        if recibidos == 2 then terminar(pagos == 1 and "OK" or "FALLO") end
    end
end)
canal.Parent = game:GetService("ReplicatedStorage")

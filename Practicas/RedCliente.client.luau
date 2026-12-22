if not game:GetService("RunService"):IsStudio() then return end
local canal = game:GetService("ReplicatedStorage"):WaitForChild("RondaFicha", 60)
if not canal then return end
canal.OnClientEvent:Connect(function(accion, id)
    if accion == "inicio" then
        canal:FireServer("pedir")
        canal:FireServer("pedir")
    elseif accion == "resultado" and typeof(id) == "number" then
        canal:FireServer("recibido", id)
    end
end)
canal:FireServer("listo")
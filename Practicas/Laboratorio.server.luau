if not game:GetService("RunService"):IsStudio() then return end
local nueva = require(script.Parent.Ficha)
local function ronda(cancelar)
    local ficha = nueva()
    local pagos, finales = 0, 0
    local function cobrar(id, salir)
        local turno = ficha.reservar(id)
        if salir then
            assert(ficha.cancelar(turno))
        end
        task.defer(function()
            if ficha.confirmar(turno) then pagos += 1 end
            if ficha.confirmar(turno) then pagos += 1 end
            finales += 1
        end)
    end
    cobrar("A", cancelar)
    cobrar("B", false)
    cobrar("A", false)
    for _ = 1, 60 do
        if finales == 3 then break end
        task.wait()
    end
    assert(finales == 3 and pagos == 1 and ficha.ganador() == (cancelar and "B" or "A"), "Entrega incorrecta")
    return pagos
end
local total = 0
for i = 1, 40 do total += ronda(i % 2 == 0) end
workspace:SetAttribute("PagosLaboratorio", total)
print("Laboratorio OK", total)
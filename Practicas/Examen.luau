-- Las letras marcan inicios y fines. Cada actor aparece dos veces.
local nueva = require("./Ficha")
local function defectuosa()
    local ganador
    return {
        reservar = function(id)
            if not ganador then return {usuario=id} end
        end,
        confirmar = function(turno)
            if not turno then return false end
            ganador = turno.usuario
            return true
        end,
        ganador = function() return ganador end,
    }
end

local function examen(fabrica, actores)
    local total, fallos = 0, 0
    local function probar(orden)
        local f, turnos, pagos = fabrica(), {}, 0
        for id in orden:gmatch(".") do
            if turnos[id] == nil then
                turnos[id] = f.reservar(id) or false
            elseif f.confirmar(turnos[id]) then
                pagos += 1
            end
        end
        total += 1
        if pagos ~= 1 or f.ganador() ~= orden:sub(1,1) then
            fallos += 1
            if fallos == 1 then print("Contraejemplo", orden, "entregas", pagos) end
        end
    end
    local function generar(prefijo)
        if #prefijo == 2 * #actores then probar(prefijo) return end
        for actor in actores:gmatch(".") do
            local _, n = prefijo:gsub(actor, "")
            if n < 2 then generar(prefijo .. actor) end
        end
    end
    generar("")
    print(actores, "fallos", fallos, "de", total)
    return fallos, total
end

local errores, n = examen(defectuosa, "AB")
assert(errores == 4 and n == 6, "El control defectuoso debe fallar en cuatro órdenes")
for actores, cantidad in pairs({AB=6, ABC=90, ABCD=2520}) do
    local fallos, total = examen(nueva, actores)
    assert(total == cantidad and fallos == 0, actores)
end
local f = nueva()
local viejo = assert(f.reservar("A"))
assert(f.cancelar(viejo))
local nuevo = assert(f.reservar("A"))
assert(not f.confirmar(viejo) and not f.cancelar(viejo))
assert(not f.reservar("B") and f.confirmar(nuevo))
assert(not f.confirmar(nuevo) and not f.reservar("A"))
assert(f.ganador() == "A")
local otra = nueva()
assert(not otra.confirmar(nuevo))
local sale = assert(otra.reservar("B"))
assert(otra.cancelar(sale))
assert(otra.confirmar(otra.reservar("C")) and otra.ganador() == "C")
print("OK: reintentos, salida, identidad de turno y aislamiento entre fichas")
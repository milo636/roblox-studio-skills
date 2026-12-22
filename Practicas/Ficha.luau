-- Una instancia por ficha y ronda. El servidor controla los turnos.
return function()
    local reserva, ganador
    local ficha = {}
    function ficha.reservar(jugador)
        if ganador or reserva or jugador == nil then return nil end
        reserva = table.freeze({usuario = jugador})
        return reserva
    end
    function ficha.cancelar(turno)
        if not turno or turno ~= reserva then return false end
        reserva = nil
        return true
    end
    function ficha.confirmar(turno)
        if not ficha.cancelar(turno) then return false end
        ganador = turno.usuario
        return true
    end
    function ficha.ganador()
        return ganador
    end
    return table.freeze(ficha)
end
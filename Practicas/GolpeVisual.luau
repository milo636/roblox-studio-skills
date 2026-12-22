-- ModuleScript GolpeVisual. Una instancia de controlador por personaje.
-- Para clips breves (< 5 s). El emisor plantilla debe estar desactivado.
return function(animator: Animator, clip: Animation, socket: Attachment, template: ParticleEmitter)
    local cancelCurrent = nil

    local function cancel()
        if cancelCurrent then
            cancelCurrent()
        end
    end

    local function play()
        cancel()
        if not animator:IsDescendantOf(workspace) or not socket:IsDescendantOf(workspace) then
            return false, "Falta el rig o el punto de contacto"
        end
        local ok, track = pcall(function()
            return animator:LoadAnimation(clip)
        end)
        if not ok then return false, tostring(track) end

        local connections = {}
        local finished, hit = false, false
        local timeout = nil
        local burst = nil
        local function release(interrupted)
            if finished then return end
            finished = true
            cancelCurrent = nil
            for _, conn in ipairs(connections) do conn:Disconnect() end
            if timeout then task.cancel(timeout) end
            if interrupted then
                if burst then burst:Destroy() end
                if track.IsPlaying then track:Stop(0.08) end
            elseif not hit then
                warn("Final sin marcador Impacto. Revisar clip o interrupción externa")
            end
            track:Destroy()
        end

        cancelCurrent = function() release(true) end
        local function watch(signal, callback)
            table.insert(connections, signal:Connect(callback))
        end
        local function checkRig()
            if not animator:IsDescendantOf(workspace) or not socket:IsDescendantOf(workspace) then
                release(true)
            end
        end
        watch(animator.AncestryChanged, checkRig)
        watch(socket.AncestryChanged, checkRig)
        watch(track.Ended, function() release(false) end)
        watch(track:GetMarkerReachedSignal("Impacto"), function()
            if finished or hit or not socket:IsDescendantOf(workspace) then return end
            hit = true
            burst = template:Clone()
            if not burst then
                warn("Plantilla no clonable")
                return
            end
            burst.Enabled = false
            burst.Lifetime = NumberRange.new(0.12, 0.26)
            burst.TimeScale = 1
            burst.Parent = socket
            game:GetService("Debris"):AddItem(burst, 0.4)
            burst:Emit(8)
        end)

        timeout = task.delay(8, function()
            timeout = nil
            if finished then return end
            warn("Se agotó la espera de GolpeVisual. Revisar permisos, carga y duración")
            release(true)
        end)
        local started, reason = pcall(function()
            track.Looped = false
            track.Priority = Enum.AnimationPriority.Action
            track:Play(0.08)
        end)
        if not started then
            release(true)
            return false, tostring(reason)
        end
        return true
    end
    return { play = play, cancel = cancel }
end

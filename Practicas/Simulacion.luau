-- Ejecutar con verificar.cjs. Dobles locales de eventos, sin motor Roblox.
local function signal()
    local s = {}
    function s:Connect(fn)
        self[fn] = true
        return {Disconnect=function() self[fn]=nil end}
    end
    function s:fire()
        for fn in pairs(self) do if type(fn)=="function" then fn() end end
    end
    return s
end
local workspace, pending, track, hits, warnings = {}, nil, nil, 0, 0
local function warn() warnings+=1 end
local task={delay=function(_,fn) pending=fn return fn end,cancel=function(fn) assert(fn==pending) pending=nil end}
local Enum={AnimationPriority={Action=1}}
local NumberRange={new=function() return {} end}
local game={GetService=function() return {AddItem=function() end} end}
local function obj()
    return {AncestryChanged=signal(),IsDescendantOf=function(self) return not self.gone end}
end
local a,b=obj(),obj()
function a:LoadAnimation()
    track={Ended=signal(),marker=signal(),GetMarkerReachedSignal=function(self,n) assert(n=="Impacto") return self.marker end,
        Play=function(self) self.IsPlaying=true end, Stop=function(self) self.IsPlaying=false end,
        Destroy=function(self) self.dead=true end}
    return track
end
local template={Clone=function() return {Destroy=function() end,Emit=function(_,n) assert(n==8) hits+=1 end} end}
local make=(function()
-- INSERTAR GOLPE
end)()
local c=make(a,{},b,template)
assert(c.play())
track.marker:fire() track.marker:fire() track.Ended:fire()
assert(hits==1 and track.dead and not pending)
assert(c.play()) c.cancel() c.cancel() track.marker:fire()
assert(hits==1 and track.dead and not pending)
assert(c.play()) local old=track assert(c.play()) old.marker:fire()
assert(old.dead and hits==1)
track.Ended:fire() assert(warnings==1)
assert(c.play()) b.gone=true b.AncestryChanged:fire()
assert(track.dead and not c.play())
b.gone=false assert(c.play()) pending() assert(track.dead and warnings==2)
print("OK: doble marcador, cancelacion, reemplazo, sin marcador, retiro y timeout")
local function node(kind,anchor,alpha)
    return {IsA=function(_,k) return k==kind end,Anchored=anchor,Transparency=alpha,CanCollide=true,GetFullName=function() return kind end}
end
local root=node("Folder")
root.IsDescendantOf=function() return true end
root.GetDescendants=function() return {node("BasePart",true,1),node("BasePart",true,0),node("BasePart",false,0),node("ModuleScript")} end
function game:GetService() return {Get=function() return {root} end} end
local counts={}
local function audit()
    local function print(k,n,v,_,spawns)
        if k=="Folder" then assert(v==3 and spawns==0) end
        counts[k]=n
    end
-- INSERTAR MAPA
end
audit()
assert(counts.Folder and counts["Colisión invisible"]==1 and counts["Sin anclaje propio"]==1 and counts["Código para inspeccionar"]==1)
print("OK: mapa de calibracion")

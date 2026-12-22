-- Command Bar en Edit. Seleccionar una carpeta o modelo de Workspace.
local roots = game:GetService("Selection"):Get()
assert(#roots == 1, "Seleccioná una sola raíz")
local root = roots[1]
assert(root:IsDescendantOf(workspace) and (root:IsA("Model") or root:IsA("Folder")), "Se requiere un Model o Folder en Workspace")

local counts, examples = {}, {}
local function count(category, item)
    counts[category] = (counts[category] or 0) + 1
    examples[category] = examples[category] or {}
    if #examples[category] < 5 then
        table.insert(examples[category], item:GetFullName())
    end
end

local parts, spawns = 0, 0
for _, node in ipairs(root:GetDescendants()) do
    if node:IsA("BasePart") then
        parts += 1
        if node:IsA("SpawnLocation") and node.Enabled then
            spawns += 1
        end
        if not node.Anchored then
            count("Sin anclaje propio", node)
        end
        if node.CanCollide and node.Transparency == 1 then
            count("Colisión invisible", node)
        end
        if node:IsA("MeshPart") and node.CollisionFidelity == Enum.CollisionFidelity.PreciseConvexDecomposition then
            count("Colisión de malla precisa", node)
        end
    elseif node:IsA("Script") or node:IsA("LocalScript") or node:IsA("ModuleScript") then
        count("Código para inspeccionar", node)
    end
end
print(root:GetFullName(), "Piezas", parts, "Spawns habilitados", spawns)
for category, total in pairs(counts) do
    print(category, total, table.concat(examples[category], " | "))
end

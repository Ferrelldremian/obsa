-- Puts the game into the open place in Studio (Edit mode). Needs network access to raw.githubusercontent.com. Moves old things aside, deletes nothing.
local H, base = game:GetService("HttpService"), "https://raw.githubusercontent.com/Ferrelldremian/obsa/main/roblox-games/cats-vs-dogs/src/"
local RS, SS, SP = game:GetService("ReplicatedStorage"), game:GetService("ServerScriptService"), game:GetService("StarterPlayer").StarterPlayerScripts
local function kid(p, n, c) local o = p:FindFirstChild(n) if not o then o = Instance.new(c) o.Name = n o.Parent = p end return o end
local got, list = {}, { { "shared/Data.lua" }, { "shared/Kit.lua" }, { "shared/Maps.lua" }, { "server/World.lua" }, { "server/Main.server.lua" }, { "client/Client.client.lua" } }
for _, q in ipairs(list) do got[q[1]] = H:GetAsync(base .. q[1], true) end -- all of them first, so a failed download changes nothing
local shared, server = kid(RS, "Shared", "Folder"), kid(SS, "Server", "Folder")
for _, n in ipairs({ "Data", "Kit", "Maps" }) do kid(shared, n, "ModuleScript").Source = got["shared/" .. n .. ".lua"] end
kid(server, "World", "ModuleScript").Source = got["server/World.lua"]
kid(server, "Main", "Script").Source = got["server/Main.server.lua"]
kid(SP, "Client", "LocalScript").Source = got["client/Client.client.lua"]
local old = kid(game:GetService("ServerStorage"), "Old things", "Folder")
for _, o in ipairs({ game.StarterPack:FindFirstChild("M4A1") or false, workspace:FindFirstChild("Tools") or false }) do if o then o.Parent = old end end
for _, o in ipairs(workspace:GetChildren()) do if o:IsA("SpawnLocation") then o.Parent = old end end
local n = 0 for _, s in pairs(got) do n += #s end
return "installed " .. n .. " bytes"

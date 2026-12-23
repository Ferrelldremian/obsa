-- Writes the game's own map, robots, magnet and player out for ad.js
local M = MOCK
local raw, env, game = M.raw, M.env, M.game
local get = function(n) return game:GetService(n) end
M.free = true
local shared = M.make("Folder", get("ReplicatedStorage"), "Shared")
for _, n in ipairs({ "Rules", "RobotData", "Extra", "Sights", "Robots", "Shop" }) do M.make("ModuleScript", shared, n) end
local world = M.make("ModuleScript", get("ServerScriptService"), "World")
M.free = false
local runS, envS = M.side(SERVER)
local W, Data = envS.require(world), envS.require(shared.Extra)
W.build()
local ws = get("Workspace")
local P, n = {}, function(x) return string.format("%.3f", x) end
for _, o in ipairs(ws:GetDescendants()) do
	if o:IsA("BasePart") and raw[o].p.Transparency < 1 and raw[o].c ~= "SpawnLocation" and raw[o.Parent].p.Name ~= "Drex" then
		local r, mesh = raw[o].p, o:FindFirstChildOfClass("SpecialMesh")
		local f, c, z = r.CFrame, r.Color or env.Color3.new(0.6, 0.6, 0.6), o.Size
		table.insert(P, string.format('["%s",[%s,%s,%s],[%s],[%s,%s,%s],[%s,%s,%s],%s,"%s"]', mesh and "Ell" or raw[o].c == "CornerWedgePart" and "Cor" or r.Shape and r.Shape.Name or "Block", n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), n(z.Z), n(c.R), n(c.G), n(c.B), n(r.Transparency), r.Material and r.Material.Name or "Plastic"))
	end
end
local boards = {}
for _, o in ipairs(ws:GetDescendants()) do if raw[o].c == "TextLabel" and raw[o.Parent].c == "SurfaceGui" then local b = o.Parent.Parent local f, z, c = b.CFrame, b.Size, o.TextColor3 table.insert(boards, string.format('[%s,[%s,%s,%s],[%s],%s,%s,"%s","rgb(%d,%d,%d)"]', JSON.encode(o.Text), n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), o.Parent.Face.Name, c.R * 255, c.G * 255, c.B * 255)) end end
local pads = {}
local plot = W.plots:FindFirstChild("Plot4")
for i = 1, 12 do local p = plot:FindFirstChild("Pad" .. i) if p then p = p.CFrame.p table.insert(pads, string.format("[%s,%s,%s]", n(p.X), n(p.Y), n(p.Z))) end end
dumpFile("ad", string.format('{"parts":[%s],"boards":[%s],"pads":[%s],"bots":%s,"magnet":%s,"hero":%s}', table.concat(P, ","), table.concat(boards, ","), table.concat(pads, ","), JSON.encode(Data.PARTS), JSON.encode(Data.MAGNET), JSON.encode(HERO)))
return true

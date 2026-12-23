-- Sets up the store pictures from the game's own map and robots, and writes every part out for pictures.py
local M = MOCK
local raw, env, game = M.raw, M.env, M.game
local get = function(n) return game:GetService(n) end
M.free = true
local shared = M.make("Folder", get("ReplicatedStorage"), "Shared")
for _, n in ipairs({ "Rules", "RobotData", "Extra", "Sights", "Robots", "Shop" }) do M.make("ModuleScript", shared, n) end
local world = M.make("ModuleScript", get("ServerScriptService"), "World")
M.free = false
local runS, envS = M.side(SERVER)
local W, Robots, Data = envS.require(world), envS.require(shared.Robots), envS.require(shared.RobotData)
W.build()
local ws, CF, V, N = get("Workspace"), env.CFrame, env.Vector3, 0
local set = M.make("Folder", ws, "Set")
local function bot(a, b, f, x, y, z, ry, k, rz) local m = Robots.make({ a = a, b = b, s = 1, f = f or 1 }, k or 1.8) m:PivotTo(CF.new(x, y, z) * CF.Angles(0, ry or 0, 0) * CF.Angles(0, 0, rz or 0)) m.Parent = set return m end
local function magnet(cf, k) Robots.static(Data.MAGNET, cf, k, set, false) end
local function rope(a, b, w) local p = env.Instance.new("Part") p.Size = V.new(w or 0.3, w or 0.3, (b - a).Magnitude) p.CFrame = CF.lookAt((a + b) / 2, b) p.Color = Robots.hex("fff2c4") p.Material = env.Enum.Material.Neon p.Parent = set end
local function hero(cf, k)
	Robots.static(HERO.leg, cf * CF.new(-0.24 * k, 0.72 * k, 0), k, set) Robots.static(HERO.leg, cf * CF.new(0.24 * k, 0.72 * k, 0), k, set) Robots.static(HERO.body, cf * CF.new(0, 0.4 * k, 0), k, set)
	Robots.static(HERO.head, cf * CF.new(0, 1.68 * k, 0), k, set) Robots.static(HERO.gun, cf * CF.new(0.72 * k, 1.75 * k, 0.1 * k) * CF.Angles(-0.2, 0, 0), k, set)
end
local function sign(text3, x, y, z, k, c) -- + and = made of blocks
	for _, b in ipairs(text3 == "+" and { { 0, 0, 3, 1 }, { 0, 0, 1, 3 } } or { { 0, 0.8, 3, 0.9 }, { 0, -0.8, 3, 0.9 } }) do local p = env.Instance.new("Part") p.Size = V.new(b[3] * k, b[4] * k, k) p.CFrame = CF.new(x + b[1] * k, y + b[2] * k, z) p.Color = Robots.hex(c) p.Parent = set end
end
local function shoot(name, from, to, fov, sky, noGates)
	local P, n = {}, function(x) return string.format("%.3f", x) end
	for _, o in ipairs(ws:GetDescendants()) do
		if o:IsA("BasePart") and raw[o].p.Transparency < 1 and raw[o].c ~= "SpawnLocation" then
			local r, mesh = raw[o].p, o:FindFirstChildOfClass("SpecialMesh")
			local f, c, z = r.CFrame, r.Color or env.Color3.new(0.6, 0.6, 0.6), o.Size
			if raw[o.Parent].p.Name ~= "Drex" and not (noGates and string.find(raw[o.Parent].p.Name, "Gate", 1, true)) then table.insert(P, string.format('["%s",[%s,%s,%s],[%s],[%s,%s,%s],[%s,%s,%s],%s,"%s"]', mesh and "Ell" or raw[o].c == "CornerWedgePart" and "Cor" or r.Shape and r.Shape.Name or "Block", n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), n(z.Z), n(c.R), n(c.G), n(c.B), n(r.Transparency), r.Material and r.Material.Name or "Plastic")) end
		end
	end
	local boards = {}
	for _, o in ipairs(ws:GetDescendants()) do if raw[o].c == "TextLabel" and raw[o.Parent].c == "SurfaceGui" and not noGates then local b = o.Parent.Parent local f, z, c = b.CFrame, b.Size, o.TextColor3 table.insert(boards, string.format('[%s,[%s,%s,%s],[%s],%s,%s,"%s","rgb(%d,%d,%d)"]', JSON.encode(o.Text), n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), o.Parent.Face.Name, c.R * 255, c.G * 255, c.B * 255)) end end
	dumpFile("art-" .. name, string.format('{"from":[%s],"to":[%s],"fov":%s,"sky":["%s","%s"],"boards":[%s],"parts":[%s]}', table.concat(from, ","), table.concat(to, ","), fov, sky[1], sky[2], table.concat(boards, ","), table.concat(P, ",")))
	for _, o in ipairs(set:GetChildren()) do o:Destroy() end
end
local DUSK, PINK, SKY = { "#4a2f9a", "#ffa566" }, { "#8a5ad8", "#ffc3cf" }, { "#3f86e8", "#bfe6ff" }
-- icon: a giant magnet has just grabbed a shark-headed toaster
bot("shark", "toaster", 1, 0, 3.2, -42, 0.16, 2.9, 0.16)
magnet(CF.new(-1.7, 15.7, -41.6) * CF.Angles(0, 0, math.pi + 0.16), 4.7)
bot("donut", nil, 1, -10.5, 0.6, -52, 0.5, 2.5) bot("cone", "crab", 1, 10.5, 0.6, -51, -0.45, 2.5)
rope(V.new(-2.3, 19.5, -41.6), V.new(-6, 42, -42), 0.6)
shoot("icon", { 0, 9.6, -15 }, { 0, 10.4, -42 }, 43, DUSK, true)
-- 1: the shot
hero(CF.new(-4.5, 4, 6) * CF.Angles(0, math.pi - 0.22, 0), 2.1)
bot("burger", nil, 1, 10, 0.5, -32, -0.6, 2.1) bot("toaster", nil, 1, -13, 0.5, -32, 0.6, 2.1) bot("duck", nil, 1, -4, 0.5, -64, 0.5, 2.1) bot("boom", nil, 1, 16, 0.5, -64, -0.5, 2.1) bot("kettle", nil, 1, 22, 0.5, -34, -0.7, 2.1) bot("fridge", nil, 1, -20, 0.5, -64, 0.6, 2.1)
magnet(CF.new(1.2, 10.4, -17) * CF.Angles(-0.8, -0.35, 0), 2.7)
rope(V.new(-5.4, 9.4, 1.6), V.new(0.7, 9.2, -15.6), 0.3)
shoot("shot", { -11.5, 13.5, 19.5 }, { 2.5, 5.5, -26 }, 48, DUSK)
-- 2: donut + king = Donuking
local z = -160 / 1 * 1.0
bot("donut", nil, 1, -17, 0.6, z, 0.3, 2.8) sign("+", -9.4, 8, z + 3, 1.35, "3a1e78") bot("king", nil, 1, -1.5, 0.6, z, 0.1, 2.5) sign("=", 6, 8, z + 3, 1.35, "3a1e78") bot("donut", "king", 1, 16, 0.6, z + 2, -0.25, 3.5)
shoot("mix", { 0, 9, z + 37 }, { 0, 8, z }, 40, PINK)
-- 3: a full workshop
local plot = W.plots:FindFirstChild("Plot4")
local list = { { "saucer", "duck", 4 }, { "donut", "king", 1 }, { "shark", "toaster", 5 }, { "cone", "crab", 3 }, { "dragon" }, { "burger", "astro" }, { "rocket" }, { "jack", "fridge" }, { "tank" }, { "king", "diver" }, { "furnace" }, { "boom", "sat" } }
for i, b in ipairs(list) do local p = plot:FindFirstChild("Pad" .. i).CFrame.p bot(b[1], b[2], b[3], p.X, p.Y + 0.3, p.Z, -math.pi / 2 + 0.15, 1.35) end
plot:FindFirstChild("Label", true).Text = "DREX'S ROBOTS"
hero(CF.new(31, 4, 63.2) * CF.Angles(0, 2, 0), 1.6)
shoot("shop", { 17, 13, 55 }, { 44, 7, 51.5 }, 46, SKY)
-- 4: the robots of the two secret areas
do
	local cz = -392 * 1.6
	for i, id in ipairs({ "arcade", "pumpkin", "ghost", "vampire" }) do bot(id, nil, 1, -17 + (i - 1) * 11.3, 0.6, cz - (i % 2) * 3, 0.25 - i * 0.1, 2.6) end
	shoot("haunted", { 0, 8, cz + 34 }, { 0, 6.5, cz }, 42, { "#1c1240", "#4f8a5a" })
	cz = -452 * 1.6
	for i, id in ipairs({ "gummy", "lolly", "cupcake", "queen" }) do bot(id, nil, 1, -17 + (i - 1) * 11.3, 0.6, cz - (i % 2) * 3, 0.25 - i * 0.1, 2.6) end
	shoot("candy", { 0, 8, cz + 34 }, { 0, 6.5, cz }, 42, { "#c04aa8", "#ffd6f0" })
end
return true

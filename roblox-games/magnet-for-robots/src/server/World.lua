-- The map: a canyon of eight areas with a belt every 20 metres, and the plaza with everyone's workshop.
local Shared = game:GetService("ReplicatedStorage"):WaitForChild("Shared")
local Rules = require(Shared:WaitForChild("Rules"))
local Data = require(Shared:WaitForChild("Extra"))
local Robots = require(Shared:WaitForChild("Robots"))
local Sights = require(Shared:WaitForChild("Sights"))
local S, hex = Rules.S, Robots.hex
local W = { PLOTS = 12, TOP = 4 }
local FLOOR = { { "c98a5b", "bb7b4c" }, { "f7c9b4", "e98fa3" }, { "8fd694", "ffe08a" }, { "4aa5b8", "3b8fa6" }, { "5c3540", "4c2a35" }, { "4a3b94", "3d2f80" }, { "3a2a5e", "2e2150" }, { "ffd3ec", "ff9fd3" } }
local WALL = { { "b5653a", "8f4a2c", "d0824a" }, { "ff8aa5", "fff0e0", "5fc7c2" }, { "ff5b5b", "4b8dff", "ffd23f" }, { "2f8fae", "ff8f70", "79d7c4" }, { "7d4048", "563540", "b04a30" }, { "5b3fc0", "8a5cf0", "2f2470" }, { "5a34a8", "40307c", "5f9a45" }, { "ff8ac4", "fff3fa", "8dffd9" } }
local M = Enum.Material
local FM = { M.Sand, M.SmoothPlastic, M.Plastic, M.Sand, M.Basalt, M.DiamondPlate, M.Pavement, M.SmoothPlastic }
local WM = { { M.CorrodedMetal, M.WoodPlanks, M.Metal }, { M.SmoothPlastic, M.Marble, M.SmoothPlastic }, { M.Plastic, M.Plastic, M.WoodPlanks }, { M.Metal, M.Marble, M.Glacier }, { M.Basalt, M.Slate, M.Brick }, { M.Metal, M.DiamondPlate, M.SmoothPlastic }, { M.Brick, M.Slate, M.WoodPlanks }, { M.SmoothPlastic, M.Marble, M.SmoothPlastic } }
-- giant heads that look over the walls, two for each area
local GIANTS = { { "toaster", "boom" }, { "donut", "burger" }, { "duck", "rocket" }, { "shark", "crab" }, { "dragon", "furnace" }, { "saucer", "king" }, { "ghost", "vampire" }, { "queen", "gummy" } }
local rng = Random.new(7)
local function r() return rng:NextNumber() end

function W.build()
	local map = Instance.new("Folder")
	map.Name = "Map"
	local function part(name, size, cf, c, solid, parent)
		local p = Instance.new("Part")
		p.Name, p.Size, p.CFrame = name, size, cf
		p.Color = typeof(c) == "string" and hex(c) or c
		p.Material = Enum.Material.SmoothPlastic
		p.Anchored = true
		p.CanCollide = solid ~= false
		p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
		p.Parent = parent or map
		return p
	end
	local function sign(p, face, text, c, font)
		local g = Instance.new("SurfaceGui")
		g.Face = face
		g.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
		g.PixelsPerStud = 20
		local t = Instance.new("TextLabel")
		t.Size = UDim2.fromScale(1, 1)
		t.BackgroundTransparency = 1
		t.Font = font or Enum.Font.FredokaOne
		t.TextScaled = true
		t.TextColor3 = hex(c)
		t.Text = text
		t.Parent = g
		g.Parent = p
		return t
	end
	-- things that turn. Every player's own screen moves them, so they cost the server nothing
	local spins = Instance.new("Folder")
	spins.Name = "Spin"
	spins.Parent = map
	local function spinner(cf, k, q, list)
		local m = Robots.static(list or q.spin, cf, k, spins, false, Sights.GLOW)
		m:SetAttribute("At", cf)
		m:SetAttribute("About", q.about)
		m:SetAttribute("Speed", q.speed)
		m:SetAttribute("Swing", q.swing or 0)
		return m
	end
	-- canyon floor, in checks
	local wide = (Rules.HALF * 2 + 8) * S
	local cell = wide / 5
	for row = 0, math.ceil(560 * S / cell) do
		local z = -(row + 0.5) * cell
		local zone = Rules.zoneAt(-z / S)
		for col = 0, 4 do part("Floor", Vector3.new(cell, 1, cell), CFrame.new((col - 2) * cell, -0.5, z), FLOOR[zone + 1][(row + col) % 2 + 1]).Material = FM[zone + 1] end
	end
	-- walls of soft coloured crates
	for z = -4, -556, -6 do
		local n0 = (-4 - z) // 6
		local zone = Rules.zoneAt(-z)
		for _, side in ipairs({ -1, 1 }) do
			local tall = (n0 + side) % 7 < 2 and 2 or (n0 * 3 + side) % 5 == 0 and 0 or 1 -- low enough to see the giants and the sky
			for y = 0, tall do
				local n = rng:NextInteger(1, 3)
				local c = hex(WALL[zone + 1][n]):Lerp(Color3.new(0, 0, 0), 0.18 - y * 0.05 + r() * 0.08)
				part("Crate", Vector3.new(9.4, 7.7, 9.4), CFrame.new(side * (Rules.HALF + 3.2 + y * 1.1 + r() * 1.4) * S, (y * 4.9 + 2.3) * S, z * S) * CFrame.Angles(0, (r() - 0.5) * 0.14, (r() - 0.5) * 0.05), c, y == 0).Material = WM[zone + 1][n]
			end
			-- something hanging on the wall
			local n = (-4 - z) // 6 + (side == 1 and 2 or 0)
			if n % 5 == 0 and -z % 20 > 3 and -z % 20 < 17 then
				Robots.static(Sights.DECOR[zone + 1][n // 5 % 2 + 1], CFrame.new(side * (Rules.HALF - 0.1) * S, (6 + r()) * S, z * S) * CFrame.Angles(0, -side * math.pi / 2, 0), S * 1.25, map, false, Sights.GLOW)
			end
			-- a glowing strip along the foot of the wall, and a lamp now and then
			local x = side * (Rules.HALF - 1.1) * S
			local glow = part("Glow", Vector3.new(0.5, 0.35, 6 * S), CFrame.new(x, 0.2, z * S), Rules.ZONES[zone + 1].c, false)
			glow.Material, glow.CastShadow = M.Neon, false
			if -z % 60 == 22 or -z % 60 == 52 then
				local lx = side * (Rules.HALF - 2.4) * S
				part("Pole", Vector3.new(0.6, 15, 0.6), CFrame.new(lx, 7.5, z * S), "2b2f3d", false).Material = M.Metal
				part("Arm", Vector3.new(4.4, 0.5, 0.5), CFrame.new(lx - side * 2, 14.8, z * S), "2b2f3d", false).Material = M.Metal
				local bulb = part("Bulb", Vector3.new(1.8, 1.8, 1.8), CFrame.new(lx - side * 4, 13.8, z * S), "ffe9b8", false)
				bulb.Shape, bulb.Material = Enum.PartType.Ball, M.Neon
				local li = Instance.new("PointLight")
				li.Color, li.Range, li.Brightness, li.Shadows = hex(Rules.ZONES[zone + 1].c):Lerp(Color3.new(1, 1, 1), 0.45), 34, 1.4, false
				li.Parent = bulb
			end
		end
	end
	-- belts with a tunnel at each end
	for i = 1, Rules.LANES do
		local z = -Rules.laneZ(i) * S
		part("Belt", Vector3.new(Rules.HALF * 2 * S + 3, 0.7, 7.2), CFrame.new(0, 0.1, z), "2b2f3d").Material = M.DiamondPlate
		for _, e in ipairs({ -1, 1 }) do
			part("Edge", Vector3.new(Rules.HALF * 2 * S + 3, 0.8, 0.45), CFrame.new(0, 0.12, z + e * 3.6), "ffcf3f", false).Material = M.Metal
			local x = e * (Rules.HALF + 0.3) * S
			part("Tunnel", Vector3.new(2.6, 8.6, 10), CFrame.new(x, 4.3, z), "241a3d", false)
			part("Frame", Vector3.new(3.2, 1.4, 12), CFrame.new(x, 9, z), "ffd23f", false)
			local bar = part("Light", Vector3.new(0.4, 0.5, 9.4), CFrame.new(x - e * 1.7, 8.1, z), Rules.ZONES[Rules.zoneOfLane(i) + 1].c, false)
			bar.Material = M.Neon
			for q = -2, 2 do part("Stripe", Vector3.new(0.15, 1.42, 1.1), CFrame.new(x - e * 1.62, 9, z + q * 2.4) * CFrame.Angles(0.5, 0, 0), "241a3d", false) end
			for _, q in ipairs({ -1, 1 }) do part("Frame", Vector3.new(3.2, 9, 1.3), CFrame.new(x, 4.5, z + q * 5.4), "ffd23f", false) end
		end
	end
	-- gates and scenery for each area
	local gates = Instance.new("Folder")
	gates.Name = "Gates"
	gates.Parent = map
	for i, zone in ipairs(Rules.ZONES) do
		local z0 = -(10 + (i - 1) * 60)
		if i > 1 then
			local g = Instance.new("Model")
			g.Name = "Gate" .. i
			for _, e in ipairs({ -1, 1 }) do
				part("Post", Vector3.new(3.2, 24, 3.2), CFrame.new(e * 17 * S, 12, z0 * S), WALL[i][1], false, g)
				part("Ball", Vector3.new(4.4, 4.4, 4.4), CFrame.new(e * 17 * S, 24.5, z0 * S), zone.c, false, g).Shape = Enum.PartType.Ball
			end
			part("Bar", Vector3.new(54, 3, 2), CFrame.new(0, 21.5, z0 * S - 1), WALL[i][3], false, g)
			local board = part("Board", Vector3.new(35, 6.4, 0.6), CFrame.new(0, 21.5, z0 * S + 0.6), "241a3d", false, g)
			sign(board, Enum.NormalId.Back, string.upper(zone.name), zone.c)
			g.Parent = gates
		end
		for k, id in ipairs(GIANTS[i]) do
			local side = (i + k) % 2 == 0 and -1 or 1
			local g = Robots.static(Data.PARTS[id].head, CFrame.new(side * (Rules.HALF + 7.5) * S, 9.5 * S, (z0 - 14 - (k - 1) * 30) * S) * CFrame.Angles(0, -side * math.pi / 2 + side * 0.55, side * -0.06), S * 9, map, false)
			g.Name = "Giant"
		end
		do -- the landmark behind the wall
			local q, side = Sights.MARKS[i], i % 2 == 0 and -1 or 1
			local cf = CFrame.new(side * (Rules.HALF + 12) * S, 5 * S, (z0 - 29) * S) * CFrame.Angles(0, -side * 0.5, 0)
			local m = Robots.static(q.still, cf, S * 1.25, map, false, Sights.GLOW)
			m.Name = "Landmark"
			if q.glass then for _, p in ipairs(m:GetChildren()) do if p.Color == hex("9fe8ff") then p.Transparency, p.Material = 0.55, M.Glass end end end
			spinner(cf * CFrame.new(q.at[1] * S * 1.25, q.at[2] * S * 1.25, q.at[3] * S * 1.25), S * 1.25, q)
		end
		for _, dz in ipairs({ 16, 46 }) do -- flags across the canyon
			local fz = (z0 - dz) * S
			for n = 0, 12 do
				local k = n / 12
				local y = 29 - math.sin(k * math.pi) * 6
				local f = part("Flag", Vector3.new(2.6, 2.6, 0.2), CFrame.new((k - 0.5) * 72, y - 1, fz) * CFrame.Angles(0, 0, math.pi / 4), ({ zone.c, "ffffff", WALL[i][3] })[n % 3 + 1], false)
				f.CastShadow = false
				if n < 12 then
					local a, b = Vector3.new((k - 0.5) * 72, y + 0.8, fz), Vector3.new((k + 1 / 12 - 0.5) * 72, 29.8 - math.sin((n + 1) / 12 * math.pi) * 6, fz)
					part("Cord", Vector3.new(0.16, 0.16, (b - a).Magnitude), CFrame.lookAt((a + b) / 2, b), "2b2f3d", false).CastShadow = false
				end
			end
		end
		for k, prop in ipairs(Data.PROPS[i]) do
			local flip = k == 2 and -1 or 1
			for _, q in ipairs({ { -15.5, 9 }, { 15.5, 29 }, { -15.5, 49 } }) do
				Robots.static(prop, CFrame.new((q[1] * flip + (r() - 0.5) * 2) * S, 0, (z0 - q[2] - (k == 2 and 2 or 0)) * S) * CFrame.Angles(0, r() * 0.8 - 0.4, 0), S * (1 + r() * 0.3), map, false)
			end
		end
	end
	-- the plaza
	local TOP, LEN, HW = W.TOP, 164, 60
	for ix = -4, 3 do for iz = 0, 10 do part("Plaza", Vector3.new(15, 6, 15), CFrame.new((ix + 0.5) * 15, TOP - 3, 2 + (iz + 0.5) * 15), (ix + iz) % 2 == 0 and "6b4fa8" or "7a5cbc").Material = M.Marble end end
	part("Lip", Vector3.new(HW * 2, 1, 1.6), CFrame.new(0, TOP + 0.1, 2.6), "ffd23f")
	local guard = part("Guard", Vector3.new(HW * 2, 40, 1), CFrame.new(0, TOP + 20, 1.4), "ffffff") -- invisible: nobody falls into the canyon
	guard.Transparency = 1
	guard.CanQuery = false
	for _, e in ipairs({ -1, 1 }) do
		for z = 6, LEN, 12 do for y = 0, 2 do part("Crate", Vector3.new(11, 9, 11.8), CFrame.new(e * (HW + 5.5 + y * 1.2), TOP + 4 + y * 9, z + r()) * CFrame.Angles(0, (r() - 0.5) * 0.1, 0), hex(WALL[6][rng:NextInteger(1, 3)]):Lerp(Color3.new(), 0.1 + r() * 0.12)).Material = M.Metal end end
		for y = 0, 2 do part("Crate", Vector3.new(24, 9, 10), CFrame.new(e * 54, TOP - 1 + y * 9, -3), hex(WALL[1][y + 1]):Lerp(Color3.new(), 0.1)) end
	end
	local back = part("Back", Vector3.new(HW * 2 + 24, 42, 3), CFrame.new(0, TOP + 19, LEN + 4), "3f2d73")
	local title = part("Title", Vector3.new(76, 17, 1), CFrame.new(0, TOP + 28, LEN + 2), "241a3d", false)
	sign(title, Enum.NormalId.Front, "MAGNET FOR\nROBOTS", "ffd23f")
	back.CanCollide = true
	for i = 0, 8 do -- strings of lamps over the plaza
		for n = 0, 10 do
			local k = n / 10
			local q = part("Lamp", Vector3.new(1, 1, 1), CFrame.new((k - 0.5) * 112, TOP + 24 - math.sin(k * math.pi) * 6, 12 + i * 18), Rules.ZONES[(n + i) % 8 + 1].c, false)
			q.Shape, q.Material, q.CastShadow = Enum.PartType.Ball, M.Neon, false
		end
	end
	for _, q in ipairs({ { "king", -46, 0.5 }, { "dragon", 46, -0.5 } }) do Robots.static(Data.PARTS[q[1]].head, CFrame.new(q[2] * 1.17, TOP + 18, LEN - 4) * CFrame.Angles(0, math.pi + q[3], 0), S * 6, map, false) end
	-- the fountain in the middle: a giant magnet with robots flying round it
	local fc = CFrame.new(0, TOP, 104)
	Robots.static(Sights.FOUNTAIN, fc, S * 1.15, map, true, Sights.GLOW)
	Robots.static(Sights.SKINS.classic, fc * CFrame.new(0, 11.5, 0), 9, map, false)
	for i, id in ipairs({ "donut", "shark", "duck", "king", "rocket", "gummy" }) do
		local a = i / 6 * 2 * math.pi
		local at = CFrame.new(0, 13 + i % 2 * 5, 0) * CFrame.Angles(0, a, 0) * CFrame.new(0, 0, 10)
		local m = Robots.static(Data.PARTS[id].head, fc * at, 2.6, spins, false)
		for k, v in pairs({ At = fc, About = "y", Speed = 0.35, Swing = 0 }) do m:SetAttribute(k, v) end
	end
	for i, q in ipairs({ { -25, 18 }, { 25, 18 }, { -17, 84 }, { 17, 84 }, { -17, 124 }, { 17, 124 }, { -26, 150 }, { 26, 150 } }) do Robots.static(Sights.TREES[i % 3 + 1], CFrame.new(q[1], TOP, q[2]), S * (1.3 + r() * 0.3), map, true) end
	-- the best players in the world. The server fills these in
	W.boards = {}
	for i, q in ipairs({ { "caught", "MOST ROBOTS CAUGHT", "ffb52e" }, { "found", "BIGGEST ROBOT BOOKS", "5ad1ff" } }) do
		local cf = CFrame.new(i == 1 and 26 or -26, TOP + 8.6, LEN - 1.5)
		part("Frame", Vector3.new(25, 16.4, 0.8), cf * CFrame.new(0, 0, 0.3), q[3], true)
		sign(part("Top", Vector3.new(22, 2.6, 0.5), cf * CFrame.new(0, 6.2, -0.3), "241a3d", false), Enum.NormalId.Front, q[2], q[3])
		local names, nums = {}, {}
		for n = 1, 8 do
			local y = 4.1 - (n - 1) * 1.55
			local c = n == 1 and "ffe45c" or n == 2 and "dfe6ee" or n == 3 and "ffb07a" or "ffffff"
			local bg = n % 2 == 0 and "2f2350" or "241a3d"
			names[n] = sign(part("Row", Vector3.new(16.6, 1.5, 0.5), cf * CFrame.new(3, y, -0.3), bg, false), Enum.NormalId.Front, n == 1 and "Nobody yet" or "", c)
			nums[n] = sign(part("Row", Vector3.new(6, 1.5, 0.5), cf * CFrame.new(-8.3, y, -0.3), bg, false), Enum.NormalId.Front, "", c)
		end
		W.boards[q[1]] = { names = names, nums = nums }
	end
	local spawn = Instance.new("SpawnLocation")
	spawn.Size, spawn.CFrame = Vector3.new(16, 1, 16), CFrame.new(0, TOP + 0.1, 64)
	spawn.Color, spawn.Material = hex("ffb52e"), Enum.Material.SmoothPlastic
	spawn.Anchored, spawn.Neutral, spawn.Duration = true, true, 0
	spawn.TopSurface = Enum.SurfaceType.Smooth
	spawn.Parent = map
	-- launch spots along the front, one for each workshop
	for i = 1, W.PLOTS do
		local p = part("Launch" .. i, Vector3.new(0.5, 5.4, 5.4), CFrame.new((i - (W.PLOTS + 1) / 2) * 7.4, TOP + 0.05, 9) * CFrame.Angles(0, 0, math.pi / 2), i % 2 == 0 and "ff6b6b" or "ffb52e", false)
		p.Shape = Enum.PartType.Cylinder
	end
	-- workshops: six down each side, sixteen pads each
	local plots = Instance.new("Folder")
	plots.Name = "Plots"
	plots.Parent = map
	for i = 1, W.PLOTS do
		local side, row = i % 2 == 1 and -1 or 1, (i - 1) // 2
		local cf = CFrame.new(side * 42, TOP, 28 + row * 23) * CFrame.Angles(0, side == -1 and math.pi / 2 or -math.pi / 2, 0) -- the front looks at the middle of the plaza
		local m = Instance.new("Model")
		m.Name = "Plot" .. i
		local base = part("Base", Vector3.new(20, 0.5, 30), cf * CFrame.new(0, 0.1, 0), "2b1f52", true, m)
		m.PrimaryPart = base
		for n = 1, 16 do
			local pad = part("Pad" .. n, Vector3.new(0.5, 3.8, 3.8), cf * W.pad(n) * CFrame.new(0, -0.2, 0) * CFrame.Angles(0, 0, math.pi / 2), n % 2 == 0 and "8d70cc" or "ffb52e", false, m)
			pad.Shape = Enum.PartType.Cylinder
		end
		local board = part("Board", Vector3.new(14, 3.4, 0.6), cf * CFrame.new(0, 8.6, -14.2), "241a3d", false, m)
		for _, e in ipairs({ -1, 1 }) do part("Post", Vector3.new(0.7, 9, 0.7), cf * CFrame.new(e * 6.4, 4.4, -14.6), "ffd23f", false, m) end
		sign(board, Enum.NormalId.Back, "EMPTY WORKSHOP", "ffd98a").Name = "Label"
		m.Parent = plots
	end
	map.Parent = workspace
	W.plots = plots
	return map
end
-- where robot n stands, from the middle of a workshop. 4 rows of 4, front row nearest the plaza
function W.pad(n) return CFrame.new(((n - 1) % 4 - 1.5) * 4.7, 0.6, 9 - ((n - 1) // 4) * 6.6) end
function W.launch(plot) return CFrame.new(plot > 0 and (plot - (W.PLOTS + 1) / 2) * 7.4 or 0, W.TOP + 3.2, 9) end
return W

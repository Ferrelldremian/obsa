-- Builds the lobby once, and an arena for every match.
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Shared = ReplicatedStorage:WaitForChild("Shared")
local Kit = require(Shared:WaitForChild("Kit"))
local Data = require(Shared:WaitForChild("Data"))
local Maps = require(Shared:WaitForChild("Maps"))
local W = {}
local hex = Kit.hex
local WHITE, INK = Color3.new(1, 1, 1), hex("2b2140")

local function sign(parent, size, cf, text, color, bg, face)
	local p = Instance.new("Part")
	p.Anchored, p.Size, p.CFrame, p.Color, p.CanCollide = true, size, cf, hex(bg or "2b2140"), false
	p.Material = Enum.Material.SmoothPlastic
	p.Parent = parent
	local g = Instance.new("SurfaceGui")
	g.Face, g.SizingMode, g.PixelsPerStud, g.LightInfluence = face or Enum.NormalId.Front, Enum.SurfaceGuiSizingMode.PixelsPerStud, 20, 0
	g.Parent = p
	local t = Instance.new("TextLabel")
	t.Size, t.BackgroundTransparency, t.Font, t.TextScaled, t.TextColor3, t.Text = UDim2.fromScale(1, 1), 1, Enum.Font.FredokaOne, true, hex(color or "ffffff"), text
	t.Parent = g
	return t
end
W.sign = sign

-- Drex's map is terrain: keep a copy, and put one down wherever a match needs it
local T = workspace.Terrain
local copy
pcall(function()
	if T:CountCells() > 100 then local o = Maps.OWN copy = T:CopyRegion(Region3int16.new(Vector3int16.new(table.unpack(o.from)), Vector3int16.new(table.unpack(o.to)))) end
end)
W.own = copy ~= nil
local function island(at, folder)
	local o = Maps.OWN
	local move = at.Position - Vector3.new(table.unpack(o.mid)) -- always a whole number of cells
	T:PasteRegion(copy, Vector3int16.new(o.from[1] + move.X / 4, o.from[2] + move.Y / 4, o.from[3] + move.Z / 4), true)
	local trees = workspace:FindFirstChild("Foliage")
	for _, t in ipairs(trees and trees:GetChildren() or {}) do
		local p = t:IsA("PVInstance") and t:GetPivot()
		if p and p.Position.Z > 140 then local c = t:Clone() c:PivotTo(p + move) c.Parent = folder end
	end
	folder.Destroying:Connect(function() T:FillBlock(at * CFrame.new(8, 0, 4), Vector3.new(400, 120, 260), Enum.Material.Air) end)
end

---------------------------------------------------------------- an arena. side 1 is at -x, side 2 at +x
function W.arena(id, at, open)
	local map = Maps.BY[id]
	local folder = Instance.new("Folder")
	folder.Name = "Arena"
	local HX, HZ = map.hx or Maps.HX, map.hz or Maps.HZ
	local function block(size, pos, c, look, clear)
		local p = Instance.new("Part")
		p.Anchored, p.Size, p.CFrame = true, size, at * CFrame.new(pos)
		p.Material = look or Enum.Material.SmoothPlastic
		p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
		if c then p.Color = hex(c) end
		if clear then p.Transparency, p.CanQuery, p.CastShadow = 1, false, false end
		p.Parent = folder
		return p
	end
	if not map.own then
	Kit.static({ { "b", 0, -1, 0, HX * 2, 2, HZ * 2, map.floor[1], 0, 0, 0, map.floor[2] }, { "b", 0, -4, 0, HX * 2 - 3, 4, HZ * 2 - 3, map.floor[3] }, { "b", 0, -8, 0, HX * 2 - 14, 4, HZ * 2 - 12, map.floor[3] } }, at, 1, folder, true)
	else island(at, folder) end
	local turn = at * CFrame.Angles(0, math.pi, 0)
	if not map.own then
	Kit.static(map.half, at, 1, folder, true)
	Kit.static(map.half, turn, 1, folder, true)
	Kit.static(map.mid, at, 1, folder, true)
	Kit.static(map.deco, at, 1, folder, false)
	end
	if open then -- Sumo: a glowing edge, and nothing to stop you
		for _, s in ipairs({ -1, 1 }) do block(Vector3.new(HX * 2, 0.3, 1.4), Vector3.new(0, 0.05, s * (HZ - 0.7)), "ff4b5f", Enum.Material.Neon) block(Vector3.new(1.4, 0.3, HZ * 2), Vector3.new(s * (HX - 0.7), 0.05, 0), "ff4b5f", Enum.Material.Neon) end
	else
		local c, look = map.rail and map.rail[1], map.rail and map.rail[2]
		local rails = {}
		for _, s in ipairs({ -1, 1 }) do table.insert(rails, { "b", 0, 1.5, s * (HZ - 0.5), HX * 2, 3, 1, c, 0, 0, 0, look }) table.insert(rails, { "b", s * (HX - 0.5), 1.5, 0, 1, 3, HZ * 2 - 2, c, 0, 0, 0, look }) end
		if map.rail then Kit.static(rails, at, 1, folder, true) end
		for _, s in ipairs({ -1, 1 }) do block(Vector3.new(HX * 2, 70, 1), Vector3.new(0, 35, s * (HZ + 0.4)), nil, nil, true) block(Vector3.new(1, 70, HZ * 2), Vector3.new(s * (HX + 0.4), 35, 0), nil, nil, true) end
		block(Vector3.new(HX * 2, 1, HZ * 2), Vector3.new(0, 70, 0), nil, nil, true)
	end
	local out = { folder = folder, at = at, map = map, spawn = {}, chest = {} }
	for side = 1, 2 do
		local base = side == 1 and at or turn
		local p = base * (map.spawn or Maps.SPAWN)
		out.spawn[side] = CFrame.lookAt(p, Vector3.new(at.Position.X, p.Y, at.Position.Z))
		local c = base * CFrame.new(map.chest or Maps.CHEST) * CFrame.Angles(0, -math.pi / 2, 0) -- the front looks at the middle
		local col, dark = side == 1 and "ff7aa8" or "4b8dff", side == 1 and "c94f7f" or "2b5fc0"
		local box = Kit.static({ { "b", 0, 0.15, 0, 7, 0.3, 6, "ffe45c", 0, 0, 0, "n" }, { "b", 0, 1.3, 0, 4.6, 2.2, 3, "a8703f", 0, 0, 0, "w" }, { "b", 1.6, 1.3, 0, 0.5, 2.3, 3.1, col }, { "b", -1.6, 1.3, 0, 0.5, 2.3, 3.1, col }, { "b", 0, 2.3, 0, 4.7, 0.3, 3.1, dark } }, c, 1, folder, false)
		box.Name = "Chest" .. side
		local lid = Kit.static({ { "b", 0, 0.5, -1.5, 4.7, 1, 3.1, "c98b52", 0, 0, 0, "w" }, { "b", 1.6, 0.52, -1.5, 0.52, 1.1, 3.2, col }, { "b", -1.6, 0.52, -1.5, 0.52, 1.1, 3.2, col }, { "b", 0, 0.1, -3.1, 0.9, 0.9, 0.3, "ffd23f", 0, 0, 0, "m" } }, c * CFrame.new(0, 2.45, 1.5), 1, folder, false)
		lid.Name = "Lid" .. side
		lid:SetAttribute("At", c * CFrame.new(0, 2.45, 1.5))
		out.chest[side] = (c * CFrame.new(0, 1, 0)).Position
	end
	folder.Parent = workspace
	return out
end

---------------------------------------------------------------- the lobby: a round park with a cat side and a dog side
function W.lobby()
	local f = Instance.new("Folder")
	f.Name = "Lobby"
	local at = CFrame.new(0, 0, 0)
	local list = { { "c", 0, -2, 0, 150, 4, 150, "6cc04a", 0, 0, 0, "g" }, { "c", 0, -7, 0, 138, 6, 138, "7a4a32" }, { "c", 0, -13, 0, 110, 6, 110, "5e3a28" }, { "c", 0, 0.1, 0, 62, 0.3, 62, "f1e2c8", 0, 0, 0, "o" }, { "c", 0, 0.2, 0, 44, 0.3, 44, "ffd98a", 0, 0, 0, "o" } }
	for i = 0, 3 do local a = i * math.pi / 2 table.insert(list, { "b", math.sin(a) * 48, 0.08, math.cos(a) * 48, 9, 0.3, 40, "f1e2c8", 0, a, 0, "o" }) end
	-- fountain with a fish and a bone
	for _, q in ipairs({ { "c", 0, 1, 0, 18, 2, 18, "e8edf3", 0, 0, 0, "o" }, { "c", 0, 1.7, 0, 16, 1, 16, "4fd2ff", 0, 0, 0, "l" }, { "c", 0, 3, 0, 4, 5, 4, "e8edf3", 0, 0, 0, "o" }, { "c", 0, 5.6, 0, 7, 0.8, 7, "ffd23f" }, { "c", 0, 8.4, 0, 1.6, 6, 1.6, "fff6e4", 0, 0, 0.5 }, { "s", 1.1, 11.2, 0, 2.2, 2.2, 2.2, "fff6e4" }, { "s", 2.5, 10.4, 0, 2.2, 2.2, 2.2, "fff6e4" }, { "s", -1.1, 5.9, 0, 2.2, 2.2, 2.2, "fff6e4" }, { "s", -2.5, 6.7, 0, 2.2, 2.2, 2.2, "fff6e4" } }) do table.insert(list, q) end
	for i = 0, 13 do local a = i / 14 * 6.283 + 0.22 local x, z, k = math.sin(a) * 66, math.cos(a) * 66, 1.3 + i % 3 * 0.25 for _, q in ipairs({ { "c", x, 3 * k, z, 1.6 * k, 6 * k, 1.6 * k, "7a5236", 0, 0, 0, "w" }, { "s", x, 8 * k, z, 8 * k, 7 * k, 8 * k, i % 2 == 0 and "3f9f45" or "58bb55" }, { "s", x + 2, 11 * k, z, 5 * k, 5 * k, 5 * k, "6bd06a" } }) do table.insert(list, q) end end
	for i = 0, 27 do local a, r = i * 2.399, 36 + i % 5 * 4 table.insert(list, { "s", math.sin(a) * r, 0.7, math.cos(a) * r, 1, 0.7, 1, ({ "ff6f91", "ffd23f", "ffffff", "b98aff" })[i % 4 + 1] }) end
	Kit.static(list, at, 1, f, true)
	-- a giant cat and a giant dog, back to back with the pets sitting under them
	for i, id in ipairs({ "mochi", "frost" }) do
		local p, x = Data.PET[id], i == 1 and -44 or 44
		local cf = CFrame.new(x, 0, -34) * CFrame.Angles(0, i == 1 and math.pi - 0.5 or math.pi + 0.5, 0)
		Kit.static(Data.body(p), cf, 4.6, f, true)
		Kit.static(Data.head(p), cf * CFrame.new(0, 19, -1), 4.6, f, true)
		Kit.static(Data.tail(p), cf * CFrame.new(0, 5, 4), 4.6, f, false)
	end
	for i, p in ipairs(Data.PETS) do
		if i > 1 and p.id ~= "frost" then
			local a = (i - 1) / 9 * 3.9 - 1.95 + math.pi
			local cf = CFrame.lookAt(Vector3.new(math.sin(a) * 34, 0.3, math.cos(a) * 34), Vector3.new(0, 0.3, 0))
			Kit.static(Data.body(p), cf, 0.9, f, false) Kit.static(Data.head(p), cf * CFrame.new(0, 3.75, -0.2), 0.9, f, false) Kit.static(Data.tail(p), cf * CFrame.new(0, 1.2, 0.85), 0.9, f, false)
		end
	end
	Kit.static({ { "b", -16, 9, -52, 2, 18, 2, "ff7aa8" }, { "b", 16, 9, -52, 2, 18, 2, "4b8dff" }, { "b", 0, 19, -52, 40, 9, 2.4, "2b2140" } }, at, 1, f, true)
	sign(f, Vector3.new(38, 8, 0.4), CFrame.new(0, 19, -50.6) * CFrame.Angles(0, math.pi, 0), "CATS VS DOGS", "ffe45c")
	-- the best players in the world
	Kit.static({ { "b", 0, 8, 56, 27, 17, 1.4, "ffb52e" } }, at, 1, f, true)
	sign(f, Vector3.new(24, 2.6, 0.4), CFrame.new(0, 14.4, 55.2), "MOST WINS", "ffd23f")
	W.names, W.nums = {}, {}
	for n = 1, 8 do
		local y, c = 12.2 - (n - 1) * 1.55, n == 1 and "ffe45c" or n == 2 and "dfe6ee" or n == 3 and "ffb07a" or "ffffff"
		W.names[n] = sign(f, Vector3.new(18, 1.5, 0.4), CFrame.new(3, y, 55.2), n == 1 and "Nobody yet" or "", c, n % 2 == 0 and "3a2f5c" or "2b2140")
		W.nums[n] = sign(f, Vector3.new(6, 1.5, 0.4), CFrame.new(-9, y, 55.2), "", c, n % 2 == 0 and "3a2f5c" or "2b2140")
	end
	for i = 0, 23 do -- you can't walk off the edge
		local a = i / 24 * 6.283
		local p = Instance.new("Part")
		p.Anchored, p.Transparency, p.CanQuery, p.CastShadow = true, 1, false, false
		p.Size = Vector3.new(21, 40, 2)
		p.CFrame = CFrame.Angles(0, a, 0) * CFrame.new(0, 20, 74)
		p.Parent = f
	end
	local spawn = Instance.new("SpawnLocation")
	spawn.Anchored, spawn.Size, spawn.CFrame, spawn.Transparency, spawn.CanCollide, spawn.Neutral = true, Vector3.new(16, 1, 10), CFrame.new(0, 0.6, 26), 1, false, true
	spawn.Duration = 0
	spawn.Parent = f
	f.Parent = workspace
	W.home = CFrame.new(0, 4, 26)
end
return W

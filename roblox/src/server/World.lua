-- Builds the lobby and the dungeon mazes.
local World = {}

local GN, TS, T = 6, 6, 8 -- rooms per side, tiles per room, studs per tile
local MW = GN * TS + 1
local WALL_H = 14
World.GN, World.TS, World.T, World.WALL_H = GN, TS, T, WALL_H

local function part(props)
	local p = Instance.new("Part")
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	if props.CanCollide ~= nil then
		p.CanCollide = props.CanCollide
	end
	for k, v in pairs(props) do
		if k ~= "Parent" then
			p[k] = v
		end
	end
	p.Parent = props.Parent
	return p
end
World.part = part

local CollectionService = game:GetService("CollectionService")
-- lights are tagged so each player's client can flicker them and give the nearest ones real shadows
local function light(parentPart, color, range, brightness)
	local l = Instance.new("PointLight")
	l.Color = color
	l.Range = range or 20
	l.Brightness = brightness or 1
	l.Shadows = false
	l:SetAttribute("Base", l.Brightness)
	l.Parent = parentPart
	CollectionService:AddTag(l, "VBLight")
	return l
end

-- slow, low ground mist that catches the light of nearby torches
local function mist(parent, pos, size, color)
	local p = part({ Size = size, Position = pos, Transparency = 1, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Parent = parent })
	local e = Instance.new("ParticleEmitter")
	e.Texture = "rbxasset://textures/particles/smoke_main.dds"
	e.Rate = 1.3
	e.Lifetime = NumberRange.new(7, 10)
	e.Speed = NumberRange.new(0.3, 0.9)
	e.SpreadAngle = Vector2.new(180, 180)
	e.Rotation = NumberRange.new(0, 360)
	e.RotSpeed = NumberRange.new(-8, 8)
	e.Size = NumberSequence.new({ NumberSequenceKeypoint.new(0, 9), NumberSequenceKeypoint.new(1, 16) })
	e.Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.3, 0.88), NumberSequenceKeypoint.new(0.7, 0.9), NumberSequenceKeypoint.new(1, 1) })
	e.Color = ColorSequence.new(color)
	e.LightInfluence = 1
	e.LightEmission = 0.08
	e.Parent = p
	CollectionService:AddTag(e, "VBMist")
	return p
end
World.mist = mist

function World.sign(parentPart, text, color, height)
	local bb = Instance.new("BillboardGui")
	bb.Size = UDim2.fromOffset(260, 56)
	bb.StudsOffset = Vector3.new(0, (height or parentPart.Size.Y / 2) + 2, 0)
	bb.MaxDistance = 90
	bb.LightInfluence = 0
	local tl = Instance.new("TextLabel")
	tl.Size = UDim2.fromScale(1, 1)
	tl.BackgroundTransparency = 1
	tl.Text = text
	tl.TextColor3 = color or Color3.fromRGB(217, 164, 65)
	tl.TextStrokeTransparency = 0.2
	tl.TextScaled = true
	tl.Font = Enum.Font.Garamond
	tl.Parent = bb
	bb.Parent = parentPart
	return tl
end

function World.prompt(parentPart, name, action, object, hold, dist)
	local pp = Instance.new("ProximityPrompt")
	pp.Name = name
	pp.ActionText = action
	pp.ObjectText = object or ""
	pp.HoldDuration = hold or 0
	pp.MaxActivationDistance = dist or 10
	pp.RequiresLineOfSight = false
	pp.Parent = parentPart
	return pp
end

---------------------------------------------------------------- lobby
function World.buildLobby(Items)
	local f = Instance.new("Folder")
	f.Name = "Lobby"
	f.Parent = workspace
	-- a timber-framed wooden hall on a solid stone foundation, clean colour blocks only
	local SP, WOOD, PLANK = Enum.Material.SmoothPlastic, Enum.Material.Wood, Enum.Material.WoodPlanks
	local stoneC = Color3.fromRGB(112, 108, 104)
	local stoneDark = Color3.fromRGB(78, 74, 72)
	local plankC = Color3.fromRGB(150, 104, 62)
	local wallC = Color3.fromRGB(128, 86, 50)
	local beamC = Color3.fromRGB(66, 42, 26)
	-- foundation and floor
	part({ Name = "Foundation", Size = Vector3.new(150, 6, 150), Position = Vector3.new(0, -3.5, 0), Color = stoneC, Material = SP, Parent = f })
	part({ Name = "Floor", Size = Vector3.new(140, 1, 140), Position = Vector3.new(0, -0.5, 0), Color = plankC, Material = PLANK, Parent = f })
	part({ Name = "Carpet", Size = Vector3.new(14, 0.2, 110), Position = Vector3.new(0, 0.1, -10), Color = Color3.fromRGB(128, 28, 36), Material = SP, Parent = f })
	part({ Size = Vector3.new(15, 0.15, 111), Position = Vector3.new(0, 0.05, -10), Color = Color3.fromRGB(217, 164, 65), Material = SP, Parent = f })
	-- walls: a stone base course, plank walls above, dark beams framing them
	for _, w in ipairs({ { 0, 70, 140, 2 }, { 0, -70, 140, 2 }, { 70, 0, 2, 140 }, { -70, 0, 2, 140 } }) do
		local x, z, sx, sz = w[1], w[2], w[3], w[4]
		part({ Size = Vector3.new(sx + 1, 7, sz + 1), Position = Vector3.new(x, 3.5, z), Color = stoneDark, Material = SP, Parent = f })
		part({ Size = Vector3.new(sx, 30, sz), Position = Vector3.new(x, 22, z), Color = wallC, Material = PLANK, Parent = f })
		for _, y in ipairs({ 7.5, 21, 36.5 }) do
			part({ Size = Vector3.new(sx + (sx > sz and 0 or 1.2), 1.4, sz + (sz > sx and 0 or 1.2)), Position = Vector3.new(x, y, z), Color = beamC, Material = WOOD, Parent = f })
		end
		for k = -60, 60, 20 do
			local px, pz = (sx > sz) and k or x, (sz > sx) and k or z
			part({ Size = Vector3.new(sx > sz and 2 or 3, 30, sz > sx and 2 or 3), Position = Vector3.new(px, 22, pz), Color = beamC, Material = WOOD, Parent = f })
		end
	end
	-- tall moonlit windows on the side walls
	for _, x in ipairs({ -69.2, 69.2 }) do
		for z = -50, 50, 20 do
			if z ~= 0 then
				part({ Size = Vector3.new(0.6, 10, 5), Position = Vector3.new(x, 18, z + 10), Color = Color3.fromRGB(150, 180, 230), Material = Enum.Material.Neon, Transparency = 0.35, CanCollide = false, Parent = f })
				part({ Size = Vector3.new(0.8, 0.8, 6), Position = Vector3.new(x, 23.4, z + 10), Color = beamC, Material = WOOD, Parent = f })
				part({ Size = Vector3.new(0.8, 0.8, 6), Position = Vector3.new(x, 12.6, z + 10), Color = beamC, Material = WOOD, Parent = f })
			end
		end
	end
	-- roof with exposed rafters
	part({ Name = "Roof", Size = Vector3.new(142, 2, 142), Position = Vector3.new(0, 38.5, 0), Color = Color3.fromRGB(70, 46, 30), Material = PLANK, Parent = f })
	for z = -60, 60, 20 do
		part({ Size = Vector3.new(140, 2, 2), Position = Vector3.new(0, 36.5, z), Color = beamC, Material = WOOD, Parent = f })
	end
	-- wooden pillars on stone bases, with braziers
	for _, x in ipairs({ -22, 22 }) do
		for z = -50, 40, 30 do
			part({ Size = Vector3.new(6, 2, 6), Position = Vector3.new(x, 1, z), Color = stoneC, Material = SP, Parent = f })
			part({ Size = Vector3.new(3.5, 34, 3.5), Position = Vector3.new(x, 19, z), Color = beamC, Material = WOOD, Parent = f })
			part({ Size = Vector3.new(5, 1.5, 5), Position = Vector3.new(x, 35, z), Color = beamC, Material = WOOD, Parent = f })
			local bowl = part({ Size = Vector3.new(2.4, 1, 2.4), Position = Vector3.new(x + (x < 0 and 3 or -3), 8.5, z), Color = Color3.fromRGB(50, 46, 44), Material = Enum.Material.Metal, Parent = f })
			local fire = part({ Size = Vector3.new(1.4, 1.2, 1.4), Position = bowl.Position + Vector3.new(0, 1, 0), Color = Color3.fromRGB(255, 150, 60), Material = Enum.Material.Neon, CanCollide = false, Parent = f })
			light(fire, Color3.fromRGB(255, 170, 90), 34, 2)
			local fl = Instance.new("Fire")
			fl.Size = 3
			fl.Heat = 5
			fl.Parent = fire
		end
	end
	-- hanging chandeliers
	for _, xz in ipairs({ { -35, -30 }, { 35, -30 }, { -35, 30 }, { 35, 30 }, { 0, 0 } }) do
		local cx, cz = xz[1], xz[2]
		part({ Size = Vector3.new(0.3, 12, 0.3), Position = Vector3.new(cx, 31, cz), Color = Color3.fromRGB(40, 38, 36), Material = Enum.Material.Metal, CanCollide = false, Parent = f })
		local ringPart = part({ Size = Vector3.new(0.8, 8, 8), Position = Vector3.new(cx, 25, cz), Color = beamC, Material = WOOD, Shape = Enum.PartType.Cylinder, Orientation = Vector3.new(0, 0, 90), CanCollide = false, Parent = f })
		for i = 0, 5 do
			local a = math.rad(i * 60)
			part({ Size = Vector3.new(0.4, 1, 0.4), Position = Vector3.new(cx + math.cos(a) * 3.4, 26, cz + math.sin(a) * 3.4), Color = Color3.fromRGB(255, 220, 160), Material = Enum.Material.Neon, CanCollide = false, Parent = f })
		end
		light(ringPart, Color3.fromRGB(255, 200, 140), 40, 1.6)
	end
	-- banners
	for _, x in ipairs({ -69, 69 }) do
		for z = -40, 40, 40 do
			part({ Size = Vector3.new(0.3, 14, 7), Position = Vector3.new(x + (x < 0 and 1.2 or -1.2), 26, z), Color = Color3.fromRGB(128, 28, 36), Material = SP, CanCollide = false, Parent = f })
			part({ Size = Vector3.new(0.35, 3, 3), Position = Vector3.new(x + (x < 0 and 1.4 or -1.4), 28, z), Color = Color3.fromRGB(217, 164, 65), Material = Enum.Material.Metal, CanCollide = false, Parent = f })
		end
	end

	local out = { gates = {} }
	-- merchant stall
	local counter = part({ Name = "Counter", Size = Vector3.new(12, 3.5, 3), Position = Vector3.new(-45, 1.75, 0), Color = Color3.fromRGB(92, 62, 36), Material = Enum.Material.Wood, Parent = f })
	local merchant = part({ Name = "MerchantSign", Size = Vector3.new(6, 1.6, 0.4), Position = Vector3.new(-45, 8.6, 2.9), Color = Color3.fromRGB(66, 42, 26), Material = Enum.Material.Wood, CanCollide = false, Parent = f })
	for i = 0, 5 do
		part({ Size = Vector3.new(2, 0.4, 6), Position = Vector3.new(-50 + i * 2, 10.5, 0), Color = i % 2 == 0 and Color3.fromRGB(170, 40, 45) or Color3.fromRGB(235, 220, 190), Material = Enum.Material.SmoothPlastic, Parent = f })
	end
	for _, z in ipairs({ -2.6, 2.6 }) do
		part({ Size = Vector3.new(0.5, 10.5, 0.5), Position = Vector3.new(-39.5, 5.25, z), Color = Color3.fromRGB(66, 42, 26), Material = Enum.Material.Wood, Parent = f })
	end
	World.sign(merchant, "Merchant  ·  Buy & Sell", Color3.fromRGB(255, 210, 120), 2.2)
	World.prompt(counter, "Merchant", "Trade", "Merchant", 0, 12)
	light(merchant, Color3.fromRGB(255, 200, 140), 20, 1)
	-- blacksmith and anvil
	local anvil = part({ Name = "Anvil", Size = Vector3.new(4, 2.5, 2), Position = Vector3.new(-45, 1.25, -26), Color = Color3.fromRGB(50, 50, 58), Material = Enum.Material.Metal, Parent = f })
	part({ Size = Vector3.new(5, 0.8, 2.4), Position = Vector3.new(-45, 2.9, -26), Color = Color3.fromRGB(70, 70, 80), Material = Enum.Material.Metal, Parent = f })
	local forge = part({ Size = Vector3.new(6, 5, 5), Position = Vector3.new(-56, 2.5, -26), Color = Color3.fromRGB(96, 92, 90), Material = Enum.Material.SmoothPlastic, Parent = f })
	local coals = part({ Size = Vector3.new(4, 0.6, 3), Position = Vector3.new(-56, 5.2, -26), Color = Color3.fromRGB(255, 110, 30), Material = Enum.Material.Neon, CanCollide = false, Parent = f })
	local ff = Instance.new("Fire")
	ff.Size = 4
	ff.Heat = 6
	ff.Parent = coals
	light(coals, Color3.fromRGB(255, 140, 60), 30, 2)
	World.sign(forge, "Blacksmith  ·  Craft & Upgrade", Color3.fromRGB(255, 170, 90), 8)
	World.prompt(anvil, "Blacksmith", "Craft & upgrade", "Blacksmith", 0, 12)
	-- stash
	local stash = part({ Name = "Stash", Size = Vector3.new(6, 3.5, 3.5), Position = Vector3.new(-45, 1.75, 24), Color = Color3.fromRGB(150, 105, 45), Material = Enum.Material.Wood, Parent = f })
	part({ Size = Vector3.new(6.2, 0.6, 3.7), Position = Vector3.new(-45, 3.3, 24), Color = Color3.fromRGB(217, 164, 65), Material = Enum.Material.Metal, Parent = f })
	World.sign(stash, "Armoury  ·  Stash & Equipment", Color3.fromRGB(217, 164, 65), 9.5)
	World.prompt(stash, "Stash", "Open your gear", "Armoury", 0, 12)
	-- training dummy
	local dummy = part({ Name = "Dummy", Size = Vector3.new(2.5, 6, 2.5), Position = Vector3.new(45, 3, 20), Color = Color3.fromRGB(180, 150, 100), Material = Enum.Material.SmoothPlastic, Parent = f })
	part({ Size = Vector3.new(6, 0.8, 0.8), Position = Vector3.new(45, 4.6, 20), Color = Color3.fromRGB(150, 120, 80), Material = Enum.Material.Wood, Parent = f })
	part({ Size = Vector3.new(2, 2, 2), Position = Vector3.new(45, 7, 20), Color = Color3.fromRGB(200, 170, 120), Material = Enum.Material.SmoothPlastic, Shape = Enum.PartType.Ball, Parent = f })
	World.sign(dummy, "Training Dummy", Color3.fromRGB(230, 230, 230), 5)
	out.dummy = dummy
	-- leaderboard
	local board = part({ Name = "Board", Size = Vector3.new(16, 12, 0.6), Position = Vector3.new(45, 9, -20), Color = Color3.fromRGB(30, 24, 20), Material = Enum.Material.Wood, Parent = f })
	board.CFrame = CFrame.new(board.Position) * CFrame.Angles(0, math.rad(90), 0)
	local sg = Instance.new("SurfaceGui")
	sg.Face = Enum.NormalId.Front
	sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	sg.PixelsPerStud = 40
	sg.LightInfluence = 0
	sg.Parent = board
	local tl = Instance.new("TextLabel")
	tl.Size = UDim2.fromScale(1, 1)
	tl.BackgroundTransparency = 1
	tl.TextColor3 = Color3.fromRGB(240, 220, 170)
	tl.Font = Enum.Font.Garamond
	tl.TextScaled = true
	tl.RichText = true
	tl.Text = "Top raiders"
	tl.Parent = sg
	light(board, Color3.fromRGB(255, 200, 140), 16, 0.8)
	out.boardLabel = tl
	-- dungeon gates along the back wall
	for i, d in ipairs(Items.Dungeons) do
		local x = (i - 2) * 30
		local frame = part({ Size = Vector3.new(16, 22, 3), Position = Vector3.new(x, 11, -66), Color = Color3.fromRGB(96, 92, 90), Material = Enum.Material.SmoothPlastic, Parent = f })
		part({ Size = Vector3.new(17, 1, 3.4), Position = Vector3.new(x, 22.3, -66), Color = Color3.fromRGB(217, 164, 65), Material = Enum.Material.Metal, Parent = f })
		part({ Size = Vector3.new(17, 1.2, 3.4), Position = Vector3.new(x, 0.6, -66), Color = Color3.fromRGB(70, 66, 64), Material = Enum.Material.SmoothPlastic, Parent = f })
		local gate = part({ Name = "Gate_" .. d.id, Size = Vector3.new(11, 16, 1), Position = Vector3.new(x, 8.5, -64.2), Color = d.portal, Material = Enum.Material.Neon, Transparency = 0.25, CanCollide = false, Parent = f })
		local tl2 = World.sign(gate, d.name .. (d.fee > 0 and ("  (" .. d.fee .. "g)") or ""), d.portal, 9)
		tl2.TextStrokeTransparency = 0
		light(gate, d.portal, 34, 2)
		local pp = World.prompt(gate, "Gate", "Enter", d.name, 0.6, 12)
		pp:SetAttribute("Dungeon", d.id)
		out.gates[d.id] = gate
		_ = frame
	end
	-- adventure table: a glowing map table in the middle of the hall that opens the Play menu
	do
		local base = part({ Name = "AdventureTable", Size = Vector3.new(10, 3.4, 6), Position = Vector3.new(0, 1.7, -34), Color = Color3.fromRGB(92, 62, 36), Material = Enum.Material.Wood, Parent = f })
		part({ Size = Vector3.new(10.6, 0.4, 6.6), Position = Vector3.new(0, 3.6, -34), Color = Color3.fromRGB(217, 164, 65), Material = Enum.Material.Metal, Parent = f })
		local map = part({ Size = Vector3.new(9, 0.15, 5), Position = Vector3.new(0, 3.85, -34), Color = Color3.fromRGB(235, 215, 170), Material = Enum.Material.SmoothPlastic, Parent = f })
		for i, d in ipairs(Items.Dungeons) do
			part({ Size = Vector3.new(0.9, 0.9, 0.9), Position = Vector3.new(-3 + (i - 1) * 3, 4.6, -34 + (i % 2 == 0 and 1 or -1)), Color = d.portal, Material = Enum.Material.Neon, CanCollide = false, Shape = Enum.PartType.Ball, Parent = f })
		end
		light(map, Color3.fromRGB(255, 220, 150), 22, 1.4)
		local tl3 = World.sign(base, "▶ PLAY  ·  pick your adventure", Color3.fromRGB(255, 225, 140), 5)
		tl3.TextStrokeTransparency = 0
		World.prompt(base, "Play", "Choose a mode", "Adventure Table", 0, 14)
	end
	-- moonlight shafts slanting in through the windows, and a thin haze over the floor
	for _, x in ipairs({ -69.2, 69.2 }) do
		for z = -50, 50, 20 do
			if z ~= 0 then
				local dir = x < 0 and 1 or -1
				-- an invisible lamp just inside the window throws moonlight across the floor
				local glow = part({ Size = Vector3.new(1, 1, 1), Position = Vector3.new(x + dir * 2, 18, z + 10), Transparency = 1, CanCollide = false, CanQuery = false, CastShadow = false, Parent = f })
				local sl = Instance.new("SpotLight")
				sl.Face = dir > 0 and Enum.NormalId.Right or Enum.NormalId.Left
				sl.Angle = 70
				sl.Range = 40
				sl.Brightness = 1.6
				sl.Color = Color3.fromRGB(170, 200, 255)
				sl.Shadows = false
				sl.Parent = glow
				glow.Orientation = Vector3.new(0, 0, -dir * 30)
			end
		end
	end
	for _, xz in ipairs({ { -35, -35 }, { 35, -35 }, { -35, 35 }, { 35, 35 }, { 0, 0 } }) do
		mist(f, Vector3.new(xz[1], 1.5, xz[2]), Vector3.new(50, 1, 50), Color3.fromRGB(200, 170, 140))
	end
	-- the lobby is small enough to afford real shadows from its fires and chandeliers
	for _, d in ipairs(f:GetDescendants()) do
		if d:IsA("PointLight") then
			d.Shadows = true
		end
	end
	out.walkPoints = {}
	for _, xz in ipairs({ { -35, -40 }, { -30, 10 }, { -38, 30 }, { 30, 35 }, { 35, 0 }, { 0, -45 }, { 10, 20 }, { -10, -20 }, { 30, -45 }, { -40, -10 } }) do
		table.insert(out.walkPoints, Vector3.new(xz[1], 3, xz[2]))
	end
	out.staff = {}
	-- furnish the hall. If anything in there fails the hall still stands, and the error is reported
	local ok, err = pcall(World.dressLobby, f, out, Items)
	if not ok then
		task.spawn(function()
			error("Lobby dressing: " .. tostring(err), 0)
		end)
	end
	return out
end

---------------------------------------------------------------- lobby dressing
-- Everything that makes the hall feel lived in: the tavern, the library nook, the armoury, the mirror, the quest
-- board, clutter, hanging lanterns, and the posts where the people who work here stand.
function World.dressLobby(f, out, Items)
	local WOOD, PLANK, SP, METAL, FABRIC, NEON = Enum.Material.Wood, Enum.Material.WoodPlanks, Enum.Material.SmoothPlastic, Enum.Material.Metal, Enum.Material.Fabric, Enum.Material.Neon
	local dark, mid, pale = Color3.fromRGB(66, 42, 26), Color3.fromRGB(104, 70, 40), Color3.fromRGB(150, 104, 62)
	local stone, iron, gold = Color3.fromRGB(104, 100, 98), Color3.fromRGB(52, 50, 54), Color3.fromRGB(217, 164, 65)
	local cream = Color3.fromRGB(235, 220, 190)
	local rng = Random.new(11)
	local nc = { CanCollide = false, CanQuery = false, CanTouch = false }

	-- who works where. pos = where they stand, look = what they face, stand = where a visitor stands
	out.staff = {
		{ role = "Play", station = "Play", name = "Finn the Cartographer", pos = Vector3.new(0, 0, -39.6), look = Vector3.new(0, 0, -20), stand = Vector3.new(0, 0, -28.5), shirt = Color3.fromRGB(60, 92, 120), pants = Color3.fromRGB(58, 46, 36), kit = "scroll" },
		{ role = "Merchant", station = "Merchant", name = "Mara the Merchant", pos = Vector3.new(-45, 0, -3.8), look = Vector3.new(-45, 0, 8), stand = Vector3.new(-45, 0, 5.5), shirt = Color3.fromRGB(120, 70, 150), pants = Color3.fromRGB(60, 34, 80), kit = "turban" },
		{ role = "Blacksmith", station = "Blacksmith", name = "Bram the Blacksmith", pos = Vector3.new(-49.4, 0, -26), look = Vector3.new(-45, 0, -26), stand = Vector3.new(-40, 0, -26), shirt = Color3.fromRGB(96, 62, 40), pants = Color3.fromRGB(48, 40, 36), kit = "hammer", fixed = true, tall = 1.05 },
		{ role = "Stash", station = "Stash", name = "Hilde the Quartermaster", pos = Vector3.new(-50.6, 0, 24), look = Vector3.new(-40, 0, 24), stand = Vector3.new(-39.5, 0, 24), shirt = Color3.fromRGB(112, 116, 126), pants = Color3.fromRGB(60, 56, 52), kit = "helm" },
		{ role = "Mirror", station = "Mirror", name = "Pip the Tailor", pos = Vector3.new(58, 0, 8.5), look = Vector3.new(50, 0, 0), stand = Vector3.new(51.5, 0, 0), shirt = Color3.fromRGB(40, 130, 130), pants = Color3.fromRGB(70, 50, 90), kit = "beret" },
		{ role = "Quests", station = "Quests", name = "Captain Serah", pos = Vector3.new(42.5, 0, -34.5), look = Vector3.new(34, 0, -40), stand = Vector3.new(38.5, 0, -44), shirt = Color3.fromRGB(140, 34, 40), pants = Color3.fromRGB(44, 44, 52), kit = "cape" },
		{ role = "Party", station = "Party", name = "Old Tolly", pos = Vector3.new(64.3, 0, 54), look = Vector3.new(50, 0, 54), stand = Vector3.new(56, 0, 54), shirt = Color3.fromRGB(150, 112, 60), pants = Color3.fromRGB(70, 52, 38), kit = "apron", tall = 0.94 },
		{ role = "Guide", station = "Guide", name = "Elowen the Loremaster", pos = Vector3.new(-52, 0, 52), look = Vector3.new(-40, 0, 52), stand = Vector3.new(-41.5, 0, 52), shirt = Color3.fromRGB(58, 52, 120), pants = Color3.fromRGB(40, 36, 80), kit = "sage", tall = 0.96 },
		{ role = "Warden", name = "Warden Kol", pos = Vector3.new(-15, 0, -58), look = Vector3.new(-15, 0, -30), stand = Vector3.new(-15, 0, -52.5), shirt = Color3.fromRGB(92, 96, 104), pants = Color3.fromRGB(50, 50, 58), kit = "spear", tall = 1.05 },
	}
	-- where wandering adventurers like to go: in front of each station, and the open floor
	out.walkPoints = {}
	for _, xz in ipairs({ { -39, -22 }, { -44, 7 }, { -38, 26 }, { 47, -3 }, { 38, -20 }, { 37, -41 }, { 31, 40 }, { 54, 52 }, { 43, 55 }, { -38, 46 }, { -44, 58 },
		{ 0, -46 }, { 10, 20 }, { -10, -20 }, { 12, -10 }, { -12, 34 }, { 30, -55 }, { -28, -54 }, { 0, 30 }, { 14, -26 }, { -14, 8 } }) do
		table.insert(out.walkPoints, Vector3.new(xz[1], 3, xz[2]))
	end

	local function box(sx, sy, sz, x, y, z, color, mat, extra)
		local props = { Size = Vector3.new(sx, sy, sz), Position = Vector3.new(x, y, z), Color = color, Material = mat or WOOD, Parent = f }
		if extra then
			for k, v in pairs(extra) do
				props[k] = v
			end
		end
		return part(props)
	end
	-- an upright cylinder d wide and h tall
	local function cyl(d, h, x, y, z, color, mat, extra)
		local props = { Shape = Enum.PartType.Cylinder, Size = Vector3.new(h, d, d), Position = Vector3.new(x, y, z), Orientation = Vector3.new(0, 0, 90), Color = color, Material = mat or WOOD, Parent = f }
		if extra then
			for k, v in pairs(extra) do
				props[k] = v
			end
		end
		return part(props)
	end
	local function ball(d, x, y, z, color, mat, extra)
		local props = { Shape = Enum.PartType.Ball, Size = Vector3.new(d, d, d), Position = Vector3.new(x, y, z), Color = color, Material = mat or SP, Parent = f }
		if extra then
			for k, v in pairs(extra) do
				props[k] = v
			end
		end
		return part(props)
	end
	local function lantern(x, y, z, range)
		box(0.2, 36.8 - y, 0.2, x, (38.2 + y) / 2, z, iron, METAL, nc)
		box(1.3, 0.3, 1.3, x, y + 0.75, z, iron, METAL, nc)
		local glass = box(1, 1.2, 1, x, y, z, Color3.fromRGB(255, 196, 120), NEON, nc)
		box(1.3, 0.2, 1.3, x, y - 0.7, z, iron, METAL, nc)
		light(glass, Color3.fromRGB(255, 190, 120), range or 24, 1.3)
	end
	local function candle(x, y, z)
		cyl(0.3, 0.8, x, y + 0.4, z, cream, SP, nc)
		local flame = box(0.22, 0.35, 0.22, x, y + 0.95, z, Color3.fromRGB(255, 200, 110), NEON, nc)
		light(flame, Color3.fromRGB(255, 180, 100), 12, 0.9)
	end
	local function mug(x, y, z)
		cyl(0.6, 0.8, x, y + 0.4, z, Color3.fromRGB(150, 120, 80), METAL, nc)
	end
	local function tableSet(x, z, d, stools)
		cyl(1, 2.6, x, 1.3, z, dark)
		cyl(d, 0.5, x, 2.85, z, mid, PLANK)
		for i = 1, stools do
			local a = math.rad(i * 360 / stools + 20)
			cyl(1.8, 1.7, x + math.cos(a) * (d / 2 + 1.6), 0.85, z + math.sin(a) * (d / 2 + 1.6), pale)
		end
		candle(x, 3.1, z)
		for i = 1, 3 do
			local a = math.rad(i * 120 + rng:NextInteger(0, 60))
			mug(x + math.cos(a) * d * 0.3, 3.1, z + math.sin(a) * d * 0.3)
		end
	end
	local function barrel(x, z, y)
		y = y or 0
		cyl(3, 3.6, x, y + 1.8, z, mid, PLANK)
		cyl(3.15, 0.3, x, y + 0.7, z, iron, METAL, nc)
		cyl(3.15, 0.3, x, y + 2.9, z, iron, METAL, nc)
	end
	local function crate(x, z, s, y)
		y = y or 0
		box(s, s, s, x, y + s / 2, z, pale, PLANK)
		box(s + 0.12, 0.4, s + 0.12, x, y + s / 2, z, dark, WOOD, nc)
	end
	local function sack(x, z)
		ball(2.4, x, 1, z, Color3.fromRGB(176, 150, 104), FABRIC)
	end
	local function rug(x, z, sx, sz, color)
		box(sx, 0.12, sz, x, 0.06, z, gold, FABRIC, nc)
		box(sx - 1.2, 0.14, sz - 1.2, x, 0.08, z, color, FABRIC, nc)
	end
	-- a soft glowing disc on the floor that shows where to stand to use a station
	local function marker(pos, rise)
		cyl(5, 0.1, pos.X, 0.27 + (rise or 0), pos.Z, gold, NEON, { CanCollide = false, CanQuery = false, CanTouch = false, Transparency = 0.72, CastShadow = false })
	end
	local function bench(x, z, alongZ)
		box(alongZ and 2 or 7, 0.5, alongZ and 7 or 2, x, 1.65, z, mid, PLANK)
		for _, k in ipairs({ -2.8, 2.8 }) do
			box(alongZ and 1.6 or 0.5, 1.4, alongZ and 0.5 or 1.6, x + (alongZ and 0 or k), 0.7, z + (alongZ and k or 0), dark)
		end
	end
	-- a shelf of books: w wide along the wall, facing away from it
	local function bookshelf(x, z, w, alongZ)
		box(alongZ and 2.4 or w, 13, alongZ and w or 2.4, x, 6.5, z, dark)
		local colors = { Color3.fromRGB(128, 34, 40), Color3.fromRGB(40, 74, 120), Color3.fromRGB(46, 100, 60), Color3.fromRGB(150, 110, 40), Color3.fromRGB(96, 50, 110), Color3.fromRGB(180, 160, 130) }
		local face = (alongZ and (x < 0 and 1 or -1)) or (z > 0 and -1 or 1)
		for level = 0, 3 do
			local at = -w / 2 + 0.6
			while at < w / 2 - 1 do
				local bw = math.min(rng:NextInteger(8, 20) / 10, w / 2 - 0.5 - at)
				local bh = rng:NextInteger(18, 24) / 10
				local c = colors[rng:NextInteger(1, #colors)]
				local y = 1.6 + level * 3 + bh / 2
				if alongZ then
					box(0.5, bh, bw, x + face * 1.1, y, z + at + bw / 2, c, SP, nc)
				else
					box(bw, bh, 0.5, x + at + bw / 2, y, z + face * 1.1, c, SP, nc)
				end
				at += bw + 0.15
			end
			if alongZ then
				box(2.6, 0.3, w, x, 1.4 + level * 3, z, mid)
			else
				box(w, 0.3, 2.6, x, 1.4 + level * 3, z, mid)
			end
		end
	end
	-- a wooden stand wearing armour
	local function armourStand(x, z, color, trim)
		cyl(2.4, 0.4, x, 0.2, z, dark)
		box(0.5, 5, 0.5, x, 2.7, z, dark)
		box(2.8, 3, 1.5, x, 4.6, z, color, METAL)
		box(4.2, 0.9, 1.8, x, 6.3, z, trim, METAL)
		box(1.7, 1.8, 1.7, x, 7.7, z, color, METAL)
		box(1.2, 0.3, 0.2, x + 0.86, 7.8, z, Color3.fromRGB(20, 20, 24), SP, nc)
		box(2, 2.2, 1.2, x, 2.2, z, color:Lerp(Color3.new(0, 0, 0), 0.25), METAL, nc)
	end

	---------------- the entrance: great doors on the south wall
	box(15, 21, 0.8, 0, 10.5, 68.5, dark, PLANK)
	box(0.4, 21, 1, 0, 10.5, 68.2, iron, METAL, nc)
	for _, y in ipairs({ 4, 10, 16 }) do
		box(15, 0.8, 1, 0, y, 68.2, iron, METAL, nc)
	end
	box(18, 1.6, 1.6, 0, 21.8, 68.2, gold, METAL, nc)
	for _, x in ipairs({ -8.6, 8.6 }) do
		box(2.2, 22, 2, x, 11, 68, stone, SP)
	end
	for _, x in ipairs({ -1.4, 1.4 }) do
		cyl(1.1, 0.5, x, 9, 67.9, gold, METAL, { CanCollide = false, Orientation = Vector3.new(0, 90, 0) })
	end
	rug(0, 58, 12, 14, Color3.fromRGB(128, 28, 36))
	lantern(0, 15, 58, 26)

	---------------- tavern (south-east): hearth, bar, tables
	rug(46, 53, 34, 26, Color3.fromRGB(44, 86, 58))
	-- hearth
	box(16, 14, 2, 48, 7, 68.2, stone, SP)
	for _, x in ipairs({ 41.5, 54.5 }) do
		box(2.6, 10, 3.4, x, 5, 66.4, stone, SP)
	end
	box(17, 1.4, 4.2, 48, 10.7, 66.3, dark)
	box(10.4, 8, 0.4, 48, 5, 67, Color3.fromRGB(24, 20, 20), SP, nc)
	box(9, 26, 3, 48, 24.4, 67.4, stone, SP)
	box(11, 0.6, 3, 48, 0.3, 65.6, stone, SP)
	for i = -1, 1 do
		part({ Shape = Enum.PartType.Cylinder, Size = Vector3.new(4.4, 0.9, 0.9), Position = Vector3.new(48 + i * 0.4, 1.1 + math.abs(i) * 0.1, 66 + i * 0.7), Orientation = Vector3.new(0, i * 18, 0), Color = Color3.fromRGB(70, 44, 26), Material = WOOD, CanCollide = false, Parent = f })
	end
	local hearth = box(4.4, 1.6, 1.4, 48, 2, 66.1, Color3.fromRGB(255, 140, 50), NEON, { CanCollide = false, CanQuery = false, CanTouch = false, Transparency = 0.25 })
	local hf = Instance.new("Fire")
	hf.Size = 7
	hf.Heat = 9
	hf.Parent = hearth
	light(hearth, Color3.fromRGB(255, 160, 80), 46, 2.4)
	local embers = Instance.new("ParticleEmitter")
	embers.Texture = "rbxasset://textures/particles/sparkles_main.dds"
	embers.Rate = 6
	embers.Lifetime = NumberRange.new(1.5, 3)
	embers.Speed = NumberRange.new(2, 5)
	embers.SpreadAngle = Vector2.new(25, 25)
	embers.Size = NumberSequence.new(0.18)
	embers.Color = ColorSequence.new(Color3.fromRGB(255, 170, 70))
	embers.LightEmission = 1
	embers.EmissionDirection = Enum.NormalId.Top
	embers.Parent = hearth
	candle(42.5, 11.4, 66.2)
	candle(53.5, 11.4, 66.2)
	-- bar along the east wall
	box(3, 3.8, 22, 60, 1.9, 54, mid, PLANK)
	box(3.8, 0.4, 22.6, 60, 4, 54, dark)
	for _, y in ipairs({ 7, 10 }) do
		box(1.4, 0.4, 20, 67.9, y, 54, dark)
	end
	local glassC = { Color3.fromRGB(70, 130, 80), Color3.fromRGB(150, 90, 50), Color3.fromRGB(80, 100, 150), Color3.fromRGB(170, 60, 60) }
	for i = 0, 11 do
		cyl(0.6, 1.4, 67.9, (i % 2 == 0 and 7 or 10) + 0.9, 45.5 + i * 1.5, glassC[i % 4 + 1], Enum.Material.Glass, nc)
	end
	for _, z in ipairs({ 46, 50, 58, 62 }) do
		cyl(1.7, 2.4, 57, 1.2, z, pale)
		mug(59.6, 4.2, z + 0.6)
	end
	barrel(65.5, 44.5)
	barrel(65.5, 63.5)
	barrel(62.2, 65.6)
	barrel(65.4, 64.6, 3.6)
	-- the party ledger: an open book on the bar
	box(2.6, 0.3, 2, 59.8, 4.35, 54, Color3.fromRGB(110, 40, 44), SP, nc)
	local ledger = box(2.3, 0.12, 1.7, 59.8, 4.55, 54, cream, SP, nc)
	light(ledger, Color3.fromRGB(255, 215, 150), 10, 0.8)
	World.sign(ledger, "Tavern  ·  Find a Party", Color3.fromRGB(150, 220, 160), 6.2)
	World.prompt(ledger, "Party", "Open the party ledger", "Tavern", 0, 11)
	tableSet(40, 47, 9, 5)
	tableSet(35, 60, 6, 4)
	tableSet(50, 58.5, 6, 4)
	lantern(44, 15, 50, 28)

	---------------- library nook (south-west): shelves and the handbook
	rug(-49, 53, 30, 24, Color3.fromRGB(52, 48, 110))
	for _, z in ipairs({ 44.5, 53, 61.5 }) do
		bookshelf(-67.2, z, 8, true)
	end
	bookshelf(-60, 67.2, 8, false)
	bookshelf(-51, 67.2, 8, false)
	-- lectern with the handbook
	cyl(2.2, 0.5, -46.5, 0.25, 52, dark)
	box(0.9, 4, 0.9, -46.5, 2.2, 52, dark)
	part({ Size = Vector3.new(2.6, 0.35, 3.4), CFrame = CFrame.new(-46.3, 4.4, 52) * CFrame.Angles(0, 0, math.rad(-24)), Color = mid, Material = WOOD, Parent = f })
	local book = part({ Size = Vector3.new(2, 0.3, 2.8), CFrame = CFrame.new(-46.2, 4.72, 52) * CFrame.Angles(0, 0, math.rad(-24)), Color = Color3.fromRGB(250, 236, 190), Material = NEON, CanCollide = false, Parent = f })
	light(book, Color3.fromRGB(255, 225, 150), 16, 1.2)
	local glint = Instance.new("ParticleEmitter")
	glint.Texture = "rbxasset://textures/particles/sparkles_main.dds"
	glint.Rate = 3
	glint.Lifetime = NumberRange.new(1.5, 2.5)
	glint.Speed = NumberRange.new(0.6, 1.4)
	glint.SpreadAngle = Vector2.new(40, 40)
	glint.Size = NumberSequence.new(0.22)
	glint.Color = ColorSequence.new(Color3.fromRGB(255, 225, 150))
	glint.LightEmission = 1
	glint.Parent = book
	World.sign(book, "Handbook  ·  How to Play", Color3.fromRGB(255, 225, 150), 5.6)
	World.prompt(book, "Guide", "Read", "Adventurer's Handbook", 0, 11)
	-- reading desk
	box(6, 0.5, 3.4, -58, 3, 45, mid, PLANK)
	for _, dx in ipairs({ -2.6, 2.6 }) do
		for _, dz in ipairs({ -1.3, 1.3 }) do
			box(0.5, 2.8, 0.5, -58 + dx, 1.4, 45 + dz, dark)
		end
	end
	candle(-60, 3.25, 45.6)
	box(1.8, 0.3, 1.3, -57.4, 3.4, 44.8, Color3.fromRGB(40, 74, 120), SP, nc)
	box(1.6, 0.3, 1.2, -57.3, 3.7, 44.9, Color3.fromRGB(128, 34, 40), SP, nc)
	box(0.3, 1, 0.3, -55.8, 3.75, 45.4, dark, WOOD, nc)
	ball(1.6, -55.8, 4.9, 45.4, Color3.fromRGB(60, 110, 150), SP, nc)
	cyl(1.8, 1.7, -58, 0.85, 48.6, pale)
	for i = 0, 3 do
		box(1.9, 0.35, 1.4, -39.5 + (i % 2) * 0.2, 0.2 + i * 0.36, 62, ({ Color3.fromRGB(128, 34, 40), Color3.fromRGB(46, 100, 60), Color3.fromRGB(150, 110, 40), Color3.fromRGB(40, 74, 120) })[i + 1], SP, nc)
	end
	lantern(-48, 15, 54, 28)

	---------------- armoury (west): weapon rack, shields, armour on stands
	rug(-49, 24, 22, 14, Color3.fromRGB(110, 44, 40))
	box(1, 7.5, 11, -67.6, 3.75, 24, dark)
	box(1.6, 0.5, 11.4, -67.3, 1.2, 24, mid)
	box(1.6, 0.5, 11.4, -67.3, 5.6, 24, mid)
	for i = 0, 4 do
		local z = 20 + i * 2
		box(0.25, 5.4, 0.6, -66.4, 4.1, z, Color3.fromRGB(190, 194, 204), METAL, nc)
		box(0.35, 0.35, 1.6, -66.4, 1.8, z, gold, METAL, nc)
		box(0.3, 1, 0.3, -66.4, 1.1, z, dark, WOOD, nc)
	end
	for i, z in ipairs({ 16.5, 31.5 }) do
		part({ Shape = Enum.PartType.Cylinder, Size = Vector3.new(0.5, 4.4, 4.4), Position = Vector3.new(-68.2, 10.2, z), Color = i == 1 and Color3.fromRGB(140, 34, 40) or Color3.fromRGB(40, 74, 130), Material = METAL, CanCollide = false, Parent = f })
		part({ Shape = Enum.PartType.Cylinder, Size = Vector3.new(0.7, 1.4, 1.4), Position = Vector3.new(-68.1, 10.2, z), Color = gold, Material = METAL, CanCollide = false, Parent = f })
	end
	armourStand(-59, 18.5, Color3.fromRGB(150, 154, 164), gold)
	armourStand(-59, 29.5, Color3.fromRGB(70, 74, 96), Color3.fromRGB(150, 110, 200))
	crate(-41, 30.5, 3)
	lantern(-47, 14, 24, 24)

	---------------- forge (west): hood and flue, water trough, grindstone, tools
	box(7.4, 1.6, 6.4, -56, 9.4, -26, iron, METAL)
	box(3, 27, 3, -56, 23.8, -26, iron, METAL)
	local smokeP = box(2, 1, 2, -56, 7.6, -26, iron, METAL, { CanCollide = false, CanQuery = false, CanTouch = false, Transparency = 1 })
	local smoke = Instance.new("ParticleEmitter")
	smoke.Texture = "rbxasset://textures/particles/smoke_main.dds"
	smoke.Rate = 4
	smoke.Lifetime = NumberRange.new(1.2, 2)
	smoke.Speed = NumberRange.new(1, 2)
	smoke.Size = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1.2), NumberSequenceKeypoint.new(1, 3) })
	smoke.Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0.7), NumberSequenceKeypoint.new(1, 1) })
	smoke.Color = ColorSequence.new(Color3.fromRGB(90, 84, 80))
	smoke.EmissionDirection = Enum.NormalId.Top
	smoke.Parent = smokeP
	box(5.4, 2, 2.6, -50, 1, -33, mid, PLANK)
	box(4.8, 0.3, 2, -50, 1.95, -33, Color3.fromRGB(70, 120, 160), Enum.Material.Glass, nc)
	box(1.4, 3, 0.6, -41, 1.5, -33.6, dark)
	part({ Shape = Enum.PartType.Cylinder, Size = Vector3.new(0.8, 3.6, 3.6), Position = Vector3.new(-41, 3.4, -33), Orientation = Vector3.new(0, 90, 0), Color = stone, Material = SP, Parent = f })
	for i = 0, 2 do
		box(2.2, 0.5, 1, -51.5, 0.25 + i * 0.5, -20.6 + (i % 2) * 0.3, Color3.fromRGB(150, 150, 160), METAL, nc)
	end
	for i = 1, 6 do
		ball(1, -60.5 + rng:NextInteger(-10, 10) / 10, 0.5, -21.4 + rng:NextInteger(-8, 8) / 10, Color3.fromRGB(26, 24, 24), SP, nc)
	end
	box(0.6, 0.6, 7, -68.2, 9, -26, dark)
	for i = 0, 2 do
		box(0.3, 3.4, 0.3, -67.8, 7.2, -28.4 + i * 2.4, iron, METAL, nc)
		box(0.5, 0.8, 0.9, -67.8, 5.4, -28.4 + i * 2.4, Color3.fromRGB(90, 90, 100), METAL, nc)
	end
	-- sparks fly off the anvil when the smith strikes it
	local strike = box(1, 0.2, 1, -45, 3.4, -26, iron, METAL, { CanCollide = false, CanQuery = false, CanTouch = false, Transparency = 1 })
	local sparks = Instance.new("ParticleEmitter")
	sparks.Texture = "rbxasset://textures/particles/sparkles_main.dds"
	sparks.Rate = 0
	sparks.Lifetime = NumberRange.new(0.3, 0.7)
	sparks.Speed = NumberRange.new(8, 16)
	sparks.SpreadAngle = Vector2.new(70, 70)
	sparks.Acceleration = Vector3.new(0, -40, 0)
	sparks.Size = NumberSequence.new(0.2)
	sparks.Color = ColorSequence.new(Color3.fromRGB(255, 190, 90))
	sparks.LightEmission = 1
	sparks.EmissionDirection = Enum.NormalId.Top
	sparks.Parent = strike
	local clang = Instance.new("Sound")
	clang.SoundId = "rbxasset://sounds/electronicpingshort.wav"
	clang.Volume = 0.22
	clang.PlaybackSpeed = 0.55
	clang.RollOffMaxDistance = 70
	clang.Parent = strike
	out.sparks, out.clang = sparks, clang

	---------------- merchant (west): stock behind the stall, goods on the counter
	crate(-49.5, -8, 3)
	crate(-46.2, -8.4, 2.4)
	crate(-49.3, -8.1, 2.2, 3)
	sack(-42.5, -8)
	sack(-40.6, -6.6)
	barrel(-52.5, -4)
	for i, c in ipairs({ Color3.fromRGB(220, 60, 70), Color3.fromRGB(70, 130, 230), Color3.fromRGB(90, 200, 110) }) do
		cyl(0.6, 1, -48.5 + i * 1.1, 4, 0.6, c, NEON, nc)
		cyl(0.3, 0.3, -48.5 + i * 1.1, 4.65, 0.6, dark, WOOD, nc)
	end
	for i = 0, 2 do
		cyl(0.9, 0.12, -42.2 + i * 0.3, 3.56 + i * 0.12, 0.3 + i * 0.2, gold, METAL, nc)
	end

	---------------- the mirror (east): choose who you are
	cyl(15, 0.3, 55, 0.15, 0, stone, SP)
	cyl(12, 0.12, 55, 0.36, 0, Color3.fromRGB(128, 28, 36), FABRIC, nc)
	box(1, 13.4, 8.6, 62.6, 7, 0, gold, METAL)
	box(1.6, 1.2, 9.6, 62.6, 0.6, 0, dark)
	box(1.2, 1.6, 4, 62.6, 14.4, 0, gold, METAL, nc)
	local glass = box(0.4, 11.6, 6.8, 62, 7, 0, Color3.fromRGB(196, 222, 240), Enum.Material.Glass, { Reflectance = 0.55, CanCollide = false })
	light(glass, Color3.fromRGB(190, 220, 255), 18, 1.1)
	World.sign(glass, "The Mirror  ·  Class & Look", Color3.fromRGB(190, 225, 255), 7.6)
	World.prompt(glass, "Mirror", "Look in the mirror", "Class, abilities & wardrobe", 0, 14)
	for _, z in ipairs({ -5.6, 5.6 }) do
		box(0.5, 6, 0.5, 62.4, 3, z, iron, METAL, nc)
		candle(62.4, 6, z)
	end
	-- outfits on display, a wardrobe and a dressing screen
	for i, z in ipairs({ -10.5, 12.5 }) do
		local c = i == 1 and Color3.fromRGB(110, 60, 150) or Color3.fromRGB(40, 130, 130)
		cyl(2.2, 0.4, 64, 0.2, z, dark)
		box(0.4, 3.2, 0.4, 64, 1.8, z, dark)
		box(2.4, 3.2, 1.3, 64, 5, z, c, FABRIC)
		box(3.4, 1, 1.4, 64, 6.2, z, c:Lerp(Color3.new(1, 1, 1), 0.25), FABRIC, nc)
		ball(1.5, 64, 7.6, z, cream, SP, nc)
	end
	box(4, 9.5, 6, 65.5, 4.75, 20.5, mid, PLANK)
	box(0.3, 8.6, 0.3, 63.4, 4.75, 20.5, dark, WOOD, nc)
	for _, z in ipairs({ 19.6, 21.4 }) do
		ball(0.5, 63.3, 4.8, z, gold, METAL, nc)
	end
	for i = 0, 2 do
		part({ Size = Vector3.new(0.3, 8, 3.2), CFrame = CFrame.new(64.5, 4, -17 - i * 2.9) * CFrame.Angles(0, math.rad(i % 2 == 0 and 22 or -22), 0), Color = Color3.fromRGB(196, 170, 130), Material = FABRIC, Parent = f })
	end
	lantern(54, 16, 0, 26)

	---------------- quest board (east)
	for _, z in ipairs({ -49.4, -38.6 }) do
		box(0.9, 12, 0.9, 45, 6, z, dark)
	end
	local qboard = box(0.6, 8.4, 11.4, 45, 7, -44, mid, PLANK)
	box(1.4, 1, 13, 45, 12, -44, dark)
	local noteC = { cream, Color3.fromRGB(240, 226, 170), Color3.fromRGB(226, 208, 176) }
	for i = 0, 8 do
		local y = 9.2 - (i % 3) * 2.3 + rng:NextInteger(-3, 3) / 10
		local z = -48.2 + math.floor(i / 3) * 3.9 + rng:NextInteger(-4, 4) / 10
		part({ Size = Vector3.new(0.1, 1.8, 2.3), CFrame = CFrame.new(44.64, y, z) * CFrame.Angles(math.rad(rng:NextInteger(-7, 7)), 0, 0), Color = noteC[i % 3 + 1], Material = SP, CanCollide = false, Parent = f })
		ball(0.28, 44.56, y + 0.7, z, i % 2 == 0 and Color3.fromRGB(200, 50, 50) or gold, METAL, nc)
	end
	World.sign(qboard, "Quest Board", Color3.fromRGB(255, 205, 120), 6.4)
	World.prompt(qboard, "Quests", "Read the notices", "Quest Board", 0, 13)
	lantern(40, 15, -44, 24)

	---------------- around the hall: benches, barrels, crates, weapon barrels by the gates
	for _, x in ipairs({ -27, 27 }) do
		bench(x, -20, true)
		bench(x, 10, true)
	end
	barrel(-27, -50)
	crate(-27, -46.2, 2.6)
	barrel(27, -50)
	barrel(27.4, -46.6)
	crate(26.4, 43, 3)
	sack(-26.4, 43.4)
	for _, x in ipairs({ -15, 15 }) do
		cyl(2.6, 3, x, 1.5, -66.4, mid, PLANK)
		for i = 0, 3 do
			part({ Size = Vector3.new(0.25, 6, 0.4), CFrame = CFrame.new(x - 0.75 + i * 0.5, 4.2, -66.4) * CFrame.Angles(0, 0, math.rad(-12 + i * 8)), Color = i % 2 == 0 and Color3.fromRGB(190, 194, 204) or dark, Material = i % 2 == 0 and METAL or WOOD, CanCollide = false, Parent = f })
		end
		lantern(x, 15, -56, 24)
	end

	---------------- dust drifting in the firelight
	local air = part({ Size = Vector3.new(128, 22, 128), Position = Vector3.new(0, 13, 0), Transparency = 1, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Parent = f })
	local dust = Instance.new("ParticleEmitter")
	dust.Texture = "rbxasset://textures/particles/sparkles_main.dds"
	dust.Rate = 22
	dust.Lifetime = NumberRange.new(7, 11)
	dust.Speed = NumberRange.new(0.2, 0.7)
	dust.SpreadAngle = Vector2.new(180, 180)
	dust.Size = NumberSequence.new(0.11)
	dust.Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.25, 0.45), NumberSequenceKeypoint.new(0.75, 0.45), NumberSequenceKeypoint.new(1, 1) })
	dust.Color = ColorSequence.new(Color3.fromRGB(255, 226, 180))
	dust.LightEmission = 0.6
	dust.LightInfluence = 0.5
	dust.Parent = air

	---------------- where to stand
	for _, s in ipairs(out.staff) do
		if s.station then
			marker(s.stand, s.role == "Mirror" and 0.2 or 0)
		end
	end
end

---------------------------------------------------------------- dungeon
-- returns D = { def, folder, map, origin, graph, edgeRooms, portals, chestSpots, mobSpots, bossSpot, lava }
function World.buildDungeon(def, seed, opts)
	opts = opts or {}
	local GN = opts.gn or World.GN
	local MW = GN * TS + 1
	local folder = Instance.new("Folder")
	folder.Name = "Dungeon_" .. def.id
	folder.Parent = workspace
	local R = Random.new(seed + def.index * 7919)
	local O = def.origin
	local D = { def = def, folder = folder, origin = O, graph = {}, portals = {}, chestSpots = {}, mobSpots = {}, lava = {}, traps = {}, seed = seed, GN = GN, story = opts.story }

	local function tileToWorld(tx, ty, y)
		return O + Vector3.new(tx * T, y or 0, ty * T)
	end
	D.tileToWorld = tileToWorld
	function D.roomCenter(gx, gy)
		return tileToWorld(gx * TS + 3.5, gy * TS + 3.5, 0)
	end
	function D.roomOf(pos)
		local rel = (pos - O) / T
		return math.clamp(math.floor(rel.X / TS), 0, GN - 1), math.clamp(math.floor(rel.Z / TS), 0, GN - 1)
	end

	local m = {}
	for y = 0, MW - 1 do
		m[y] = {}
		for x = 0, MW - 1 do
			m[y][x] = 1
		end
	end
	for gy = 0, GN - 1 do
		for gx = 0, GN - 1 do
			for y = 1, TS - 1 do
				for x = 1, TS - 1 do
					m[gy * TS + y][gx * TS + x] = 0
				end
			end
		end
	end
	local function key(a, b)
		return a .. "," .. b
	end
	local function door(a, b, c, d)
		local wx = (a == c) and (a * TS + 3) or (math.max(a, c) * TS)
		local wy = (b == d) and (b * TS + 3) or (math.max(b, d) * TS)
		m[wy][wx] = 0
		-- doors are 2 tiles wide so groups can fight in them
		if a == c then
			m[wy][wx + 1] = 0
		else
			m[wy + 1][wx] = 0
		end
		local dp = tileToWorld(wx + (a == c and 1 or 0.5), wy + (a == c and 0.5 or 1), 0)
		D.graph[key(a, b)] = D.graph[key(a, b)] or {}
		D.graph[key(c, d)] = D.graph[key(c, d)] or {}
		D.graph[key(a, b)][key(c, d)] = dp
		D.graph[key(c, d)][key(a, b)] = dp
	end
	local seen = { ["0,0"] = true }
	local st = { { 0, 0 } }
	while #st > 0 do
		local cur = st[#st]
		local a, b = cur[1], cur[2]
		local opts = {}
		for _, d in ipairs({ { 1, 0 }, { -1, 0 }, { 0, 1 }, { 0, -1 } }) do
			local x, y = a + d[1], b + d[2]
			if x >= 0 and y >= 0 and x < GN and y < GN and not seen[key(x, y)] then
				table.insert(opts, { x, y })
			end
		end
		if #opts == 0 then
			table.remove(st)
		else
			local n = opts[R:NextInteger(1, #opts)]
			door(a, b, n[1], n[2])
			seen[key(n[1], n[2])] = true
			table.insert(st, n)
		end
	end
	for _ = 1, 12 do
		local a, b = R:NextInteger(0, GN - 2), R:NextInteger(0, GN - 1)
		if R:NextNumber() < 0.5 then
			door(a, b, a + 1, b)
		else
			door(b, a, b, a + 1)
		end
	end
	D.map = m

	-- walls: merge horizontal runs; single tiles merge vertically
	local used = {}
	local wallMat = Enum.Material[def.wallMat]
	local baseC = def.wall:Lerp(Color3.new(0, 0, 0), 0.35)
	local capC = def.wall:Lerp(Color3.new(1, 1, 1), 0.12)
	local function wall(x0, y0, w, h)
		local pos = tileToWorld(x0 + w / 2, y0 + h / 2, WALL_H / 2)
		part({ Size = Vector3.new(w * T, WALL_H, h * T), Position = pos, Color = def.wall, Material = wallMat, Parent = folder })
		-- darker foundation course and a lighter cap so walls read as solid blocks
		part({ Size = Vector3.new(w * T + 0.3, 2.2, h * T + 0.3), Position = Vector3.new(pos.X, O.Y + 1.1, pos.Z), Color = baseC, Material = wallMat, CanQuery = true, Parent = folder })
		part({ Size = Vector3.new(w * T + 0.3, 0.8, h * T + 0.3), Position = Vector3.new(pos.X, O.Y + WALL_H - 0.4, pos.Z), Color = capC, Material = wallMat, Parent = folder })
	end
	for y = 0, MW - 1 do
		for x = 0, MW - 1 do
			if m[y][x] == 1 and not used[y * MW + x] then
				local len = 0
				while x + len < MW and m[y][x + len] == 1 and not used[y * MW + x + len] do
					len += 1
				end
				if len > 1 then
					for i = 0, len - 1 do
						used[y * MW + x + i] = true
					end
					wall(x, y, len, 1)
				else
					local h = 0
					while y + h < MW and m[y + h][x] == 1 and not used[(y + h) * MW + x] and not (x + 1 < MW and m[y + h][x + 1] == 1 and h > 0) do
						used[(y + h) * MW + x] = true
						h += 1
					end
					wall(x, y, 1, math.max(1, h))
				end
			end
		end
	end
	part({ Name = "Floor", Size = Vector3.new(MW * T, 2, MW * T), Position = tileToWorld(MW / 2, MW / 2, -1), Color = def.floor, Material = Enum.Material[def.floorMat], Parent = folder })
	-- each room gets a slightly lighter floor panel with a border
	for gy = 0, GN - 1 do
		for gx = 0, GN - 1 do
			part({ Size = Vector3.new((TS - 1) * T - 4, 0.12, (TS - 1) * T - 4), Position = D.roomCenter(gx, gy) + Vector3.new(0, 0.06, 0), Color = def.floor:Lerp(Color3.new(1, 1, 1), 0.07), Material = Enum.Material[def.floorMat], CanQuery = false, Parent = folder })
		end
	end
	part({ Name = "Ceiling", Size = Vector3.new(MW * T, 2, MW * T), Position = tileToWorld(MW / 2, MW / 2, WALL_H + 1), Color = Color3.new(0.05, 0.05, 0.06), Material = wallMat, Parent = folder })

	-- room lights and decorations
	for gy = 0, GN - 1 do
		for gx = 0, GN - 1 do
			local c = D.roomCenter(gx, gy)
			-- a lantern hanging on a chain
			local lamp = part({ Size = Vector3.new(0.7, 0.7, 0.7), Shape = Enum.PartType.Ball, Position = c + Vector3.new(0, WALL_H - 3.5, 0), Color = def.light:Lerp(Color3.new(0, 0, 0), 0.25), Material = Enum.Material.Neon, CanCollide = false, CanQuery = false, CastShadow = false, Parent = folder })
			light(lamp, def.light:Lerp(Color3.new(1, 1, 1), 0.25), 44, 2.2)
			part({ Size = Vector3.new(0.18, 2.6, 0.18), Position = c + Vector3.new(0, WALL_H - 1.3, 0), Color = Color3.fromRGB(30, 28, 28), Material = Enum.Material.Metal, CanCollide = false, CanQuery = false, CastShadow = false, Parent = folder })
			part({ Size = Vector3.new(1.4, 0.25, 1.4), Position = c + Vector3.new(0, WALL_H - 2.95, 0), Color = Color3.fromRGB(30, 28, 28), Material = Enum.Material.Metal, CanCollide = false, CanQuery = false, CastShadow = false, Parent = folder })
			-- stone pillars in the corners and a heavy beam overhead give the room depth
			local half = (TS - 1) * T / 2 - 1.4
			for _, sx in ipairs({ -1, 1 }) do
				for _, sz in ipairs({ -1, 1 }) do
					local pp = c + Vector3.new(sx * half, 0, sz * half)
					part({ Size = Vector3.new(2.6, WALL_H, 2.6), Position = pp + Vector3.new(0, WALL_H / 2, 0), Color = capC, Material = wallMat, Parent = folder })
					part({ Size = Vector3.new(3.4, 1.4, 3.4), Position = pp + Vector3.new(0, 0.7, 0), Color = baseC, Material = wallMat, Parent = folder })
					part({ Size = Vector3.new(3.4, 1, 3.4), Position = pp + Vector3.new(0, WALL_H - 0.5, 0), Color = baseC, Material = wallMat, CanCollide = false, Parent = folder })
				end
			end
			local beam = part({ Size = Vector3.new((TS - 1) * T, 1.3, 1.8), Position = c + Vector3.new(0, WALL_H - 0.65, 0), Color = Color3.fromRGB(40, 28, 20), Material = Enum.Material.Wood, CanCollide = false, CanQuery = false, Parent = folder })
			if (gx + gy) % 2 == 0 then
				beam.Orientation = Vector3.new(0, 90, 0)
			end
			mist(folder, c + Vector3.new(0, 1.4, 0), Vector3.new((TS - 1) * T - 8, 1, (TS - 1) * T - 8), def.light:Lerp(Color3.fromRGB(150, 150, 160), 0.65))
			-- some rooms have a ceiling grate with a shaft of pale light falling through the dust
			if (gx * 7 + gy * 13 + math.floor(seed)) % 4 == 0 then
				local sp = c + Vector3.new(9, 0, -9)
				local grate = part({ Size = Vector3.new(5, 0.3, 5), Position = sp + Vector3.new(0, WALL_H - 0.15, 0), Color = Color3.fromRGB(26, 26, 30), Material = Enum.Material.DiamondPlate, CanCollide = false, CanQuery = false, Parent = folder })
				local shaftC = def.light:Lerp(Color3.fromRGB(200, 215, 255), 0.7)
				local sl = Instance.new("SpotLight")
				sl.Face = Enum.NormalId.Bottom
				sl.Angle = 55
				sl.Range = 26
				sl.Brightness = 2.2
				sl.Color = shaftC
				sl.Shadows = false
				sl:SetAttribute("Base", sl.Brightness)
				sl.Parent = grate
				CollectionService:AddTag(sl, "VBLight")
			end
			for _ = 1, R:NextInteger(1, 3) do
				local pos = tileToWorld(gx * TS + 1.3 + R:NextNumber() * 4.4, gy * TS + 1.3 + R:NextNumber() * 4.4, 0)
				if (pos - c).Magnitude > 9 then
					if (def.theme or def.id) == "crypt" then
						part({ Size = Vector3.new(3, 2, 6), Position = pos + Vector3.new(0, 1, 0), Color = Color3.fromRGB(62, 46, 34), Material = Enum.Material.Wood, Orientation = Vector3.new(0, R:NextInteger(0, 3) * 90, 0), Parent = folder })
						local candle = part({ Size = Vector3.new(0.3, 0.8, 0.3), Position = pos + Vector3.new(0, 2.4, 0), Color = Color3.fromRGB(255, 220, 150), Material = Enum.Material.Neon, CanCollide = false, CanQuery = false, Parent = folder })
					elseif (def.theme or def.id) == "caves" then
						local h = R:NextInteger(5, 12)
						part({ Size = Vector3.new(3, h, 3), Position = pos + Vector3.new(0, h / 2, 0), Color = def.wall, Material = Enum.Material.SmoothPlastic, Orientation = Vector3.new(0, R:NextInteger(0, 90), 0), Parent = folder })
						local shroom = part({ Size = Vector3.new(0.6, 1.6, 1.6), Position = pos + Vector3.new(2.5, 0.8, 0), Color = Color3.fromRGB(110, 255, 160), Material = Enum.Material.Neon, Shape = Enum.PartType.Cylinder, Orientation = Vector3.new(0, 0, 90), CanCollide = false, CanQuery = false, Parent = folder })
						light(shroom, Color3.fromRGB(110, 255, 160), 10, 0.6)
					else
						local size = Vector3.new(R:NextInteger(6, 10), 0.3, R:NextInteger(6, 10))
						local lava = part({ Name = "Lava", Size = size, Position = pos + Vector3.new(0, 0.15, 0), Color = Color3.fromRGB(255, 100, 20), Material = Enum.Material.Neon, CanCollide = false, CanQuery = false, Parent = folder })
						light(lava, Color3.fromRGB(255, 110, 40), 14, 1)
						table.insert(D.lava, lava)
					end
				end
			end
		end
	end

	-- extraction portals in 3 edge rooms
	D.edgeRooms = {}
	for i = 0, GN - 1 do
		table.insert(D.edgeRooms, { i, 0 })
		table.insert(D.edgeRooms, { i, GN - 1 })
		table.insert(D.edgeRooms, { 0, i })
		table.insert(D.edgeRooms, { GN - 1, i })
	end
	local function portal(gx, gy, name, action, color)
		local p = part({ Name = "Portal", Size = Vector3.new(5, 10, 1), Position = D.roomCenter(gx, gy) + Vector3.new(0, 5, 0), Color = color, Material = Enum.Material.Neon, Transparency = 0.2, CanCollide = false, CanQuery = false, Parent = folder })
		part({ Size = Vector3.new(0.4, 7, 7), Position = D.roomCenter(gx, gy) + Vector3.new(0, 0.2, 0), Color = color, Material = Enum.Material.Neon, Transparency = 0.5, CanCollide = false, CanQuery = false, Shape = Enum.PartType.Cylinder, Orientation = Vector3.new(0, 0, 90), Parent = folder })
		light(p, color, 28, 1.5)
		local sp = Instance.new("ParticleEmitter")
		sp.Color = ColorSequence.new(color)
		sp.LightEmission = 1
		sp.Size = NumberSequence.new(0.4, 0)
		sp.Speed = NumberRange.new(1, 3)
		sp.Rate = 20
		sp.Lifetime = NumberRange.new(1, 2)
		sp.Parent = p
		World.prompt(p, name, action, name == "Extract" and "Blue portal" or "Red portal", name == "Extract" and 3 or 1.5, 10)
		table.insert(D.portals, p)
		return p
	end
	D.makePortal = portal
	if opts.story then
		-- campaign floors: no way out except forward; the boss sits in the far corner
		D.startRoom = { 0, 0 }
	else
		-- raids: blue (escape) portal spots open over time; the first one is open from the start
		D.portalSpots = {}
		local usedRooms = {}
		local tries = 0
		while #D.portalSpots < 5 and tries < 200 do
			tries += 1
			local e = D.edgeRooms[R:NextInteger(1, #D.edgeRooms)]
			local k = key(e[1], e[2])
			if not usedRooms[k] then
				usedRooms[k] = true
				table.insert(D.portalSpots, e)
			end
		end
	end

	-- room features: traps, raised walkways and rubble make every dungeon play differently
	local theme = def.theme or def.id
	local skip = {}
	for _, e in ipairs(D.portalSpots or {}) do
		skip[key(e[1], e[2])] = true
	end
	local bossKey = opts.story and key(GN - 1, GN - 1) or key(3, 3)
	skip[bossKey] = true
	if opts.story then
		skip[key(0, 0)] = true
	end
	local trapKinds = theme == "crypt" and { "spikes", "darts" } or (theme == "caves" and { "spikes", "gas" } or { "spikes", "flames" })
	for gy = 0, GN - 1 do
		for gx = 0, GN - 1 do
			if not skip[key(gx, gy)] then
				local c = D.roomCenter(gx, gy)
				local roll = R:NextNumber()
				if roll < 0.3 then
					World.addTrap(D, trapKinds[R:NextInteger(1, #trapKinds)], c + Vector3.new(R:NextInteger(-8, 8), 0, R:NextInteger(-8, 8)), R)
				elseif roll < 0.45 then
					World.addWalkway(D, c, R)
				elseif roll < 0.6 then
					World.addRubble(D, c, R)
				end
			end
		end
	end

	-- chest and enemy spots; boss in the middle
	for gy = 0, GN - 1 do
		for gx = 0, GN - 1 do
			local function randIn()
				return tileToWorld(gx * TS + 1.5 + R:NextNumber() * 4, gy * TS + 1.5 + R:NextNumber() * 4, 0)
			end
			local bossRoom = opts.story and (gx == GN - 1 and gy == GN - 1) or (not opts.story and gx == 3 and gy == 3)
			if bossRoom then
				D.bossSpot = D.roomCenter(gx, gy)
			elseif opts.story and gx == 0 and gy == 0 then
				-- safe start room
			else
				local near = opts.story and 3 or (math.abs(gx - 3) + math.abs(gy - 3))
				for _ = 1, R:NextInteger(0, 2) do
					table.insert(D.chestSpots, { pos = randIn(), rich = math.max(0, 8 - near * 2) + def.lootBonus })
				end
				for _ = 1, R:NextInteger(0, 2) do
					table.insert(D.mobSpots, { pos = randIn(), type = def.enemies[R:NextInteger(1, #def.enemies)] })
				end
			end
		end
	end
	return D
end

---------------------------------------------------------------- traps and terrain
-- each trap has a cycle: idle, warning, then active (when it hurts). Main.lua runs the timing.
function World.addTrap(D, kind, pos, R)
	local folder = D.folder
	local t = { kind = kind, pos = pos, phase = R:NextNumber() * 4 }
	if kind == "spikes" then
		t.period, t.warnAt, t.activeAt, t.radius, t.dps = 4, 2.2, 3, 4, 70
		t.plate = part({ Name = "TrapPlate", Size = Vector3.new(8, 0.25, 8), Position = pos + Vector3.new(0, 0.13, 0), Color = Color3.fromRGB(60, 58, 64), Material = Enum.Material.Metal, CanQuery = false, Parent = folder })
		t.idleColor = t.plate.Color
		t.spikes = {}
		for ix = -1, 1 do
			for iz = -1, 1 do
				local sp = part({ Name = "Spike", Size = Vector3.new(0.6, 2.6, 0.6), Position = pos + Vector3.new(ix * 2.4, 1.3, iz * 2.4), Color = Color3.fromRGB(190, 190, 200), Material = Enum.Material.Metal, Transparency = 1, CanCollide = false, CanQuery = false, Parent = folder })
				table.insert(t.spikes, sp)
			end
		end
	elseif kind == "darts" then
		t.radius, t.cooldown, t.damage = 3, 2.5, 16
		t.plate = part({ Name = "PressurePlate", Size = Vector3.new(4, 0.2, 4), Position = pos + Vector3.new(0, 0.1, 0), Color = Color3.fromRGB(80, 74, 70), Material = Enum.Material.SmoothPlastic, CanQuery = false, Parent = folder })
		t.launcher = part({ Name = "DartLauncher", Size = Vector3.new(1.6, 1.6, 1.6), Position = pos + Vector3.new(14, 4, 0), Color = Color3.fromRGB(40, 38, 42), Material = Enum.Material.Metal, Parent = folder })
		part({ Size = Vector3.new(0.6, 0.6, 0.6), Position = t.launcher.Position + Vector3.new(-0.9, 0, 0), Color = Color3.fromRGB(255, 60, 40), Material = Enum.Material.Neon, CanCollide = false, CanQuery = false, Parent = folder })
	elseif kind == "gas" then
		t.period, t.warnAt, t.activeAt, t.radius, t.dps = 6, 3, 3.6, 7, 14
		t.plate = part({ Name = "GasVent", Size = Vector3.new(2.4, 0.4, 2.4), Position = pos + Vector3.new(0, 0.2, 0), Color = Color3.fromRGB(70, 110, 50), Material = Enum.Material.SmoothPlastic, CanQuery = false, Parent = folder })
		t.idleColor = t.plate.Color
		local pe = Instance.new("ParticleEmitter")
		pe.Color = ColorSequence.new(Color3.fromRGB(120, 220, 80))
		pe.Transparency = NumberSequence.new(0.4, 1)
		pe.Size = NumberSequence.new(2, 7)
		pe.Rate = 30
		pe.Lifetime = NumberRange.new(1.5, 2.5)
		pe.Speed = NumberRange.new(2, 4)
		pe.SpreadAngle = Vector2.new(60, 60)
		pe.Enabled = false
		pe.Parent = t.plate
		t.fx = pe
	elseif kind == "flames" then
		t.period, t.warnAt, t.activeAt, t.radius, t.dps = 3.5, 1.6, 2.2, 4, 45
		t.plate = part({ Name = "FireVent", Size = Vector3.new(3, 0.4, 3), Position = pos + Vector3.new(0, 0.2, 0), Color = Color3.fromRGB(50, 30, 26), Material = Enum.Material.Metal, CanQuery = false, Parent = folder })
		t.idleColor = t.plate.Color
		local f = Instance.new("Fire")
		f.Size = 9
		f.Heat = 20
		f.Enabled = false
		f.Parent = t.plate
		t.fx = f
	end
	table.insert(D.traps, t)
	return t
end

-- a raised walkway along one side of a room, with a ramp up
function World.addWalkway(D, c, R)
	local folder = D.folder
	local h = 7
	local side = R:NextInteger(0, 1) == 0 and -1 or 1
	local wc = D.def.wall:Lerp(Color3.new(0, 0, 0), 0.15)
	local deck = part({ Name = "Walkway", Size = Vector3.new(30, 1, 9), Position = c + Vector3.new(0, h, side * 14), Color = wc, Material = Enum.Material.SmoothPlastic, Parent = folder })
	part({ Size = Vector3.new(30, 1.2, 0.6), Position = deck.Position + Vector3.new(0, 1.1, -side * 4.2), Color = wc:Lerp(Color3.new(0, 0, 0), 0.3), Material = Enum.Material.SmoothPlastic, Parent = folder })
	for _, x in ipairs({ -13, 0, 13 }) do
		part({ Size = Vector3.new(1.4, h, 1.4), Position = c + Vector3.new(x, h / 2, side * 14 - side * 3.5), Color = wc:Lerp(Color3.new(0, 0, 0), 0.3), Material = Enum.Material.SmoothPlastic, Parent = folder })
	end
	local ramp = Instance.new("WedgePart")
	ramp.Anchored = true
	ramp.Size = Vector3.new(6, h, 14)
	ramp.Color = wc
	ramp.Material = Enum.Material.SmoothPlastic
	ramp.TopSurface = Enum.SurfaceType.Smooth
	-- the ramp rises toward the walkway end
	ramp.CFrame = CFrame.new(c + Vector3.new(-18, h / 2, side * 14)) * CFrame.Angles(0, math.rad(90), 0)
	ramp.Parent = folder
	-- loot up top
	table.insert(D.chestSpots, { pos = deck.Position + Vector3.new(R:NextInteger(-10, 10), 0.5, 0), rich = (D.def.lootBonus or 0) + 6 })
end

-- broken blocks and a fallen pillar to fight around
function World.addRubble(D, c, R)
	local folder = D.folder
	local col = D.def.wall:Lerp(Color3.new(0, 0, 0), 0.25)
	for _ = 1, R:NextInteger(3, 5) do
		local sz = Vector3.new(R:NextInteger(2, 5), R:NextInteger(2, 4), R:NextInteger(2, 5))
		part({ Size = sz, Position = c + Vector3.new(R:NextInteger(-14, 14), sz.Y / 2, R:NextInteger(-14, 14)), Orientation = Vector3.new(0, R:NextInteger(0, 90), 0), Color = col, Material = Enum.Material.SmoothPlastic, Parent = folder })
	end
	part({ Size = Vector3.new(3, 3, 16), Position = c + Vector3.new(R:NextInteger(-8, 8), 1.5, R:NextInteger(-8, 8)), Orientation = Vector3.new(0, R:NextInteger(0, 180), 0), Color = D.def.wall, Material = Enum.Material.SmoothPlastic, Parent = folder })
end

---------------------------------------------------------------- trials arena
function World.buildArena(def, origin)
	local folder = Instance.new("Folder")
	folder.Name = "Arena_" .. def.id
	folder.Parent = workspace
	local size = 130
	local c = origin + Vector3.new(size / 2, 0, size / 2)
	local D = { def = def, folder = folder, origin = origin, graph = {}, portals = {}, chestSpots = {}, mobSpots = {}, lava = {}, traps = {}, GN = 1, story = true, arena = true, edgeRooms = { { 0, 0 } } }
	function D.roomCenter()
		return c
	end
	function D.roomOf()
		return 0, 0
	end
	local stoneC, darkC = Color3.fromRGB(110, 104, 100), Color3.fromRGB(70, 66, 64)
	part({ Size = Vector3.new(size, 2, size), Position = c + Vector3.new(0, -1, 0), Color = Color3.fromRGB(88, 82, 76), Material = Enum.Material.SmoothPlastic, Parent = folder })
	part({ Size = Vector3.new(60, 0.2, 60), Position = c + Vector3.new(0, 0.1, 0), Color = Color3.fromRGB(120, 40, 40), Material = Enum.Material.SmoothPlastic, Shape = Enum.PartType.Cylinder, Orientation = Vector3.new(0, 0, 90), Parent = folder }).Size = Vector3.new(0.2, 60, 60)
	for _, w in ipairs({ { 0, size / 2, size, 2 }, { 0, -size / 2, size, 2 }, { size / 2, 0, 2, size }, { -size / 2, 0, 2, size } }) do
		part({ Size = Vector3.new(w[3], 22, w[4]), Position = c + Vector3.new(w[1], 11, w[2]), Color = stoneC, Material = Enum.Material.SmoothPlastic, Parent = folder })
		part({ Size = Vector3.new(w[3] + 1, 3, w[4] + 1), Position = c + Vector3.new(w[1], 1.5, w[2]), Color = darkC, Material = Enum.Material.SmoothPlastic, Parent = folder })
	end
	-- pillars in a ring
	for i = 0, 7 do
		local a = math.rad(i * 45 + 22.5)
		part({ Size = Vector3.new(4, 18, 4), Position = c + Vector3.new(math.cos(a) * 42, 9, math.sin(a) * 42), Color = stoneC, Material = Enum.Material.SmoothPlastic, Parent = folder })
		local fire = part({ Size = Vector3.new(1.5, 1.5, 1.5), Position = c + Vector3.new(math.cos(a) * 42, 19, math.sin(a) * 42), Color = Color3.fromRGB(255, 150, 60), Material = Enum.Material.Neon, CanCollide = false, Parent = folder })
		light(fire, Color3.fromRGB(255, 170, 90), 40, 1.6)
	end
	-- four monster gates
	D.gates = {}
	for _, g in ipairs({ { 0, -size / 2 + 4 }, { 0, size / 2 - 4 }, { -size / 2 + 4, 0 }, { size / 2 - 4, 0 } }) do
		local gp = c + Vector3.new(g[1], 0, g[2])
		part({ Size = Vector3.new(12, 12, 1), Position = gp + Vector3.new(0, 6, 0) + (gp - c).Unit * 2.5, Orientation = Vector3.new(0, math.abs(g[1]) > 0 and 90 or 0, 0), Color = Color3.fromRGB(120, 20, 20), Material = Enum.Material.Neon, Transparency = 0.4, CanCollide = false, CanQuery = false, Parent = folder })
		table.insert(D.gates, gp)
	end
	D.makePortal = function(_, _, name, action, color, pos)
		local p = part({ Name = "Portal", Size = Vector3.new(6, 11, 1), Position = pos + Vector3.new(0, 5.5, 0), Color = color, Material = Enum.Material.Neon, Transparency = 0.15, CanCollide = false, CanQuery = false, Parent = folder })
		light(p, color, 30, 2)
		World.prompt(p, name, action, name == "Extract" and "Blue portal" or "Red portal", name == "Extract" and 2 or 1.5, 10)
		table.insert(D.portals, p)
		return p
	end
	D.spawnPos = c + Vector3.new(0, 0, 20)
	D.center = c
	return D
end

World.BLUE = Color3.fromRGB(70, 150, 255)
World.RED = Color3.fromRGB(255, 55, 55)

-- a calm rest floor for the campaign: campfire, merchant, blue portal home, red portal onward
function World.buildSanctuary(def, origin)
	local folder = Instance.new("Folder")
	folder.Name = "Sanctuary_" .. def.id
	folder.Parent = workspace
	local D = { def = def, folder = folder, origin = origin, graph = {}, portals = {}, chestSpots = {}, mobSpots = {}, lava = {}, GN = 1, story = true, sanctuary = true, edgeRooms = { { 0, 0 } } }
	local size = 90
	local c = origin + Vector3.new(size / 2, 0, size / 2)
	function D.roomCenter()
		return c
	end
	function D.roomOf()
		return 0, 0
	end
	D.tileToWorld = function(tx, ty, y)
		return origin + Vector3.new(tx * T, y or 0, ty * T)
	end
	part({ Size = Vector3.new(size, 2, size), Position = c + Vector3.new(0, -1, 0), Color = Color3.fromRGB(150, 104, 62), Material = Enum.Material.WoodPlanks, Parent = folder })
	part({ Size = Vector3.new(size, 2, size), Position = c + Vector3.new(0, 24, 0), Color = Color3.fromRGB(20, 18, 22), Material = Enum.Material.Wood, Parent = folder })
	for _, w in ipairs({ { 0, size / 2, size, 2 }, { 0, -size / 2, size, 2 }, { size / 2, 0, 2, size }, { -size / 2, 0, 2, size } }) do
		part({ Size = Vector3.new(w[3], 26, w[4]), Position = c + Vector3.new(w[1], 12, w[2]), Color = Color3.fromRGB(128, 86, 50), Material = Enum.Material.WoodPlanks, Parent = folder })
		part({ Size = Vector3.new(w[3] + 1, 4, w[4] + 1), Position = c + Vector3.new(w[1], 2, w[2]), Color = Color3.fromRGB(96, 92, 90), Material = Enum.Material.SmoothPlastic, Parent = folder })
	end
	-- campfire
	local logs = part({ Size = Vector3.new(4, 1, 4), Position = c + Vector3.new(0, 0.5, 0), Color = Color3.fromRGB(80, 50, 30), Material = Enum.Material.Wood, Parent = folder })
	local fire = Instance.new("Fire")
	fire.Size = 6
	fire.Heat = 8
	fire.Parent = logs
	light(logs, Color3.fromRGB(255, 170, 90), 50, 2.5)
	World.sign(logs, "Campfire: you are healed here", Color3.fromRGB(255, 210, 140), 3)
	-- merchant
	local counter = part({ Name = "RunCounter", Size = Vector3.new(10, 3.5, 3), Position = c + Vector3.new(-25, 1.75, 0), Color = Color3.fromRGB(92, 62, 36), Material = Enum.Material.Wood, Parent = folder })
	local m = part({ Size = Vector3.new(3, 6, 2), Position = c + Vector3.new(-28, 3, 0), Color = Color3.fromRGB(60, 110, 90), Parent = folder })
	part({ Size = Vector3.new(2.2, 2.2, 2.2), Position = c + Vector3.new(-28, 7.2, 0), Color = Color3.fromRGB(230, 190, 150), Parent = folder })
	World.sign(m, "Wandering Merchant", Color3.fromRGB(150, 255, 200), 5)
	World.prompt(counter, "RunShop", "Shop", "Wandering Merchant", 0, 12)
	light(m, Color3.fromRGB(200, 255, 220), 20, 1)
	D.makePortal = function(_, _, name, action, color, pos)
		local p = part({ Name = "Portal", Size = Vector3.new(6, 11, 1), Position = pos + Vector3.new(0, 5.5, 0), Color = color, Material = Enum.Material.Neon, Transparency = 0.15, CanCollide = false, CanQuery = false, Parent = folder })
		light(p, color, 30, 2)
		local sp = Instance.new("ParticleEmitter")
		sp.Color = ColorSequence.new(color)
		sp.LightEmission = 1
		sp.Size = NumberSequence.new(0.5, 0)
		sp.Speed = NumberRange.new(1, 3)
		sp.Rate = 30
		sp.Lifetime = NumberRange.new(1, 2)
		sp.Parent = p
		World.prompt(p, name, action, name == "Extract" and "Blue portal" or "Red portal", name == "Extract" and 3 or 1.5, 10)
		table.insert(D.portals, p)
		return p
	end
	D.makePortal(0, 0, "Extract", "Extract (end run)", World.BLUE, c + Vector3.new(25, 0, -15))
	D.makePortal(0, 0, "Descend", "Continue deeper", World.RED, c + Vector3.new(25, 0, 15))
	D.spawnPos = c + Vector3.new(0, 0, 25)
	return D
end

-- breadth-first path through the room graph; returns a list of world positions
function World.path(D, fromPos, toPos)
	local ax, ay = D.roomOf(fromPos)
	local bx, by = D.roomOf(toPos)
	local start, goal = ax .. "," .. ay, bx .. "," .. by
	local prev = { [start] = start }
	local queue = { start }
	local head = 1
	while head <= #queue do
		local cur = queue[head]
		head += 1
		if cur == goal then
			break
		end
		for nxt in pairs(D.graph[cur] or {}) do
			if not prev[nxt] then
				prev[nxt] = cur
				table.insert(queue, nxt)
			end
		end
	end
	if not prev[goal] or start == goal then
		return { toPos }
	end
	local rooms = {}
	local cur = goal
	while cur ~= start do
		table.insert(rooms, 1, cur)
		cur = prev[cur]
	end
	local pts = {}
	local last = start
	for _, r in ipairs(rooms) do
		table.insert(pts, D.graph[last][r])
		local gx, gy = string.match(r, "(%d+),(%d+)")
		table.insert(pts, D.roomCenter(tonumber(gx), tonumber(gy)))
		last = r
	end
	pts[#pts] = toPos
	return pts
end

return World

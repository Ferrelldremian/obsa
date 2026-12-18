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

local function light(parentPart, color, range, brightness)
	local l = Instance.new("PointLight")
	l.Color = color
	l.Range = range or 20
	l.Brightness = brightness or 1
	l.Shadows = false
	l.Parent = parentPart
	return l
end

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
	local stone = Color3.fromRGB(58, 52, 66)
	part({ Name = "Floor", Size = Vector3.new(140, 2, 140), Position = Vector3.new(0, -1, 0), Color = Color3.fromRGB(44, 40, 48), Material = Enum.Material.Slate, Parent = f })
	part({ Name = "Carpet", Size = Vector3.new(14, 0.2, 100), Position = Vector3.new(0, 0.1, -10), Color = Color3.fromRGB(110, 24, 30), Material = Enum.Material.Fabric, Parent = f })
	for _, w in ipairs({ { 0, 70, 140, 2 }, { 0, -70, 140, 2 }, { 70, 0, 2, 140 }, { -70, 0, 2, 140 } }) do
		part({ Size = Vector3.new(w[3], 40, w[4]), Position = Vector3.new(w[1], 20, w[2]), Color = stone, Material = Enum.Material.Cobblestone, Parent = f })
	end
	part({ Name = "Roof", Size = Vector3.new(140, 2, 140), Position = Vector3.new(0, 41, 0), Color = Color3.fromRGB(24, 20, 26), Material = Enum.Material.Wood, Parent = f })
	-- pillars with braziers
	for _, x in ipairs({ -22, 22 }) do
		for z = -50, 40, 30 do
			part({ Size = Vector3.new(4, 40, 4), Position = Vector3.new(x, 20, z), Color = stone, Material = Enum.Material.Marble, Parent = f })
			local fire = part({ Size = Vector3.new(1.6, 1.6, 1.6), Position = Vector3.new(x + (x < 0 and 3 or -3), 9, z), Color = Color3.fromRGB(255, 150, 60), Material = Enum.Material.Neon, CanCollide = false, Parent = f })
			light(fire, Color3.fromRGB(255, 170, 90), 34, 2)
			local fl = Instance.new("Fire")
			fl.Size = 3
			fl.Heat = 5
			fl.Parent = fire
		end
	end
	-- banners
	for _, x in ipairs({ -69, 69 }) do
		for z = -40, 40, 40 do
			part({ Size = Vector3.new(0.3, 16, 7), Position = Vector3.new(x + (x < 0 and 0.9 or -0.9), 22, z), Color = Color3.fromRGB(120, 20, 28), Material = Enum.Material.Fabric, CanCollide = false, Parent = f })
			part({ Size = Vector3.new(0.35, 3, 3), Position = Vector3.new(x + (x < 0 and 1 or -1), 24, z), Color = Color3.fromRGB(217, 164, 65), Material = Enum.Material.Metal, CanCollide = false, Parent = f })
		end
	end

	local out = { gates = {} }
	-- merchant stall
	local counter = part({ Name = "Counter", Size = Vector3.new(12, 3.5, 3), Position = Vector3.new(-45, 1.75, 0), Color = Color3.fromRGB(92, 62, 36), Material = Enum.Material.Wood, Parent = f })
	local merchant = part({ Name = "Merchant", Size = Vector3.new(3, 6, 2), Position = Vector3.new(-48, 3, 0), Color = Color3.fromRGB(120, 70, 150), Parent = f })
	part({ Size = Vector3.new(2.2, 2.2, 2.2), Position = Vector3.new(-48, 7.2, 0), Color = Color3.fromRGB(230, 190, 150), Parent = f })
	part({ Size = Vector3.new(3, 1.6, 3), Position = Vector3.new(-48, 8.8, 0), Color = Color3.fromRGB(70, 30, 90), Parent = f })
	World.sign(merchant, "Merchant", Color3.fromRGB(255, 210, 120), 5)
	World.prompt(counter, "Merchant", "Trade", "Merchant", 0, 12)
	light(merchant, Color3.fromRGB(255, 200, 140), 20, 1)
	-- blacksmith and anvil
	local anvil = part({ Name = "Anvil", Size = Vector3.new(4, 2.5, 2), Position = Vector3.new(-45, 1.25, -26), Color = Color3.fromRGB(50, 50, 58), Material = Enum.Material.Metal, Parent = f })
	part({ Size = Vector3.new(5, 0.8, 2.4), Position = Vector3.new(-45, 2.9, -26), Color = Color3.fromRGB(70, 70, 80), Material = Enum.Material.Metal, Parent = f })
	local forge = part({ Size = Vector3.new(6, 5, 5), Position = Vector3.new(-56, 2.5, -26), Color = Color3.fromRGB(60, 40, 36), Material = Enum.Material.Brick, Parent = f })
	local coals = part({ Size = Vector3.new(4, 0.6, 3), Position = Vector3.new(-56, 5.2, -26), Color = Color3.fromRGB(255, 110, 30), Material = Enum.Material.Neon, CanCollide = false, Parent = f })
	local ff = Instance.new("Fire")
	ff.Size = 4
	ff.Heat = 6
	ff.Parent = coals
	light(coals, Color3.fromRGB(255, 140, 60), 30, 2)
	local smith = part({ Size = Vector3.new(3, 6, 2), Position = Vector3.new(-49, 3, -26), Color = Color3.fromRGB(90, 60, 40), Parent = f })
	part({ Size = Vector3.new(2.2, 2.2, 2.2), Position = Vector3.new(-49, 7.2, -26), Color = Color3.fromRGB(210, 160, 120), Parent = f })
	World.sign(smith, "Blacksmith", Color3.fromRGB(255, 170, 90), 5)
	World.prompt(anvil, "Blacksmith", "Craft & upgrade", "Blacksmith", 0, 12)
	_ = forge
	-- stash
	local stash = part({ Name = "Stash", Size = Vector3.new(6, 3.5, 3.5), Position = Vector3.new(-45, 1.75, 24), Color = Color3.fromRGB(150, 105, 45), Material = Enum.Material.Wood, Parent = f })
	part({ Size = Vector3.new(6.2, 0.6, 3.7), Position = Vector3.new(-45, 3.3, 24), Color = Color3.fromRGB(217, 164, 65), Material = Enum.Material.Metal, Parent = f })
	World.sign(stash, "Stash & Gear")
	World.prompt(stash, "Stash", "Open", "Stash", 0, 12)
	-- training dummy
	local dummy = part({ Name = "Dummy", Size = Vector3.new(2.5, 6, 2.5), Position = Vector3.new(45, 3, 20), Color = Color3.fromRGB(180, 150, 100), Material = Enum.Material.Fabric, Parent = f })
	part({ Size = Vector3.new(6, 0.8, 0.8), Position = Vector3.new(45, 4.6, 20), Color = Color3.fromRGB(150, 120, 80), Material = Enum.Material.Wood, Parent = f })
	part({ Size = Vector3.new(2, 2, 2), Position = Vector3.new(45, 7, 20), Color = Color3.fromRGB(200, 170, 120), Material = Enum.Material.Fabric, Shape = Enum.PartType.Ball, Parent = f })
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
		local frame = part({ Size = Vector3.new(16, 22, 3), Position = Vector3.new(x, 11, -66), Color = Color3.fromRGB(40, 36, 44), Material = Enum.Material.Slate, Parent = f })
		local gate = part({ Name = "Gate_" .. d.id, Size = Vector3.new(11, 16, 1), Position = Vector3.new(x, 8.5, -64.2), Color = d.portal, Material = Enum.Material.Neon, Transparency = 0.25, CanCollide = false, Parent = f })
		local tl2 = World.sign(gate, d.name .. (d.fee > 0 and ("  (" .. d.fee .. "g)") or ""), d.portal, 9)
		tl2.TextStrokeTransparency = 0
		light(gate, d.portal, 34, 2)
		local pp = World.prompt(gate, "Gate", "Enter", d.name, 0.6, 12)
		pp:SetAttribute("Dungeon", d.id)
		out.gates[d.id] = gate
		_ = frame
	end
	out.walkPoints = {}
	for _, xz in ipairs({ { -35, -40 }, { -30, 10 }, { -38, 30 }, { 30, 35 }, { 35, 0 }, { 0, -45 }, { 10, 20 }, { -10, -20 }, { 30, -45 }, { -40, -10 } }) do
		table.insert(out.walkPoints, Vector3.new(xz[1], 3, xz[2]))
	end
	return out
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
	local D = { def = def, folder = folder, origin = O, graph = {}, portals = {}, chestSpots = {}, mobSpots = {}, lava = {}, seed = seed, GN = GN, story = opts.story }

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
	local function wall(x0, y0, w, h)
		part({ Size = Vector3.new(w * T, WALL_H, h * T), Position = tileToWorld(x0 + w / 2, y0 + h / 2, WALL_H / 2), Color = def.wall, Material = wallMat, Parent = folder })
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
	part({ Name = "Ceiling", Size = Vector3.new(MW * T, 2, MW * T), Position = tileToWorld(MW / 2, MW / 2, WALL_H + 1), Color = Color3.new(0.05, 0.05, 0.06), Material = wallMat, Parent = folder })

	-- room lights and decorations
	for gy = 0, GN - 1 do
		for gx = 0, GN - 1 do
			local c = D.roomCenter(gx, gy)
			local lamp = part({ Size = Vector3.new(0.8, 0.8, 0.8), Position = c + Vector3.new(0, WALL_H - 1.5, 0), Color = def.light, Material = Enum.Material.Neon, CanCollide = false, CanQuery = false, Parent = folder })
			light(lamp, def.light, 24, 0.9)
			for _ = 1, R:NextInteger(1, 3) do
				local pos = tileToWorld(gx * TS + 1.3 + R:NextNumber() * 4.4, gy * TS + 1.3 + R:NextNumber() * 4.4, 0)
				if (pos - c).Magnitude > 9 then
					if (def.theme or def.id) == "crypt" then
						part({ Size = Vector3.new(3, 2, 6), Position = pos + Vector3.new(0, 1, 0), Color = Color3.fromRGB(50, 46, 54), Material = Enum.Material.Slate, Orientation = Vector3.new(0, R:NextInteger(0, 3) * 90, 0), Parent = folder })
						local candle = part({ Size = Vector3.new(0.3, 0.8, 0.3), Position = pos + Vector3.new(0, 2.4, 0), Color = Color3.fromRGB(255, 220, 150), Material = Enum.Material.Neon, CanCollide = false, CanQuery = false, Parent = folder })
						light(candle, Color3.fromRGB(255, 190, 120), 10, 0.7)
					elseif (def.theme or def.id) == "caves" then
						local h = R:NextInteger(5, 12)
						part({ Size = Vector3.new(3, h, 3), Position = pos + Vector3.new(0, h / 2, 0), Color = def.wall, Material = Enum.Material.Rock, Orientation = Vector3.new(0, R:NextInteger(0, 90), 0), Parent = folder })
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
	part({ Size = Vector3.new(size, 2, size), Position = c + Vector3.new(0, -1, 0), Color = Color3.fromRGB(60, 54, 48), Material = Enum.Material.Cobblestone, Parent = folder })
	part({ Size = Vector3.new(size, 2, size), Position = c + Vector3.new(0, 24, 0), Color = Color3.fromRGB(20, 18, 22), Material = Enum.Material.Wood, Parent = folder })
	for _, w in ipairs({ { 0, size / 2, size, 2 }, { 0, -size / 2, size, 2 }, { size / 2, 0, 2, size }, { -size / 2, 0, 2, size } }) do
		part({ Size = Vector3.new(w[3], 26, w[4]), Position = c + Vector3.new(w[1], 12, w[2]), Color = Color3.fromRGB(80, 70, 64), Material = Enum.Material.Brick, Parent = folder })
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

-- >>> EXTRAS (made by roblox-games/extras/inject.py, don't edit here)
task.spawn(function() -- EXTRAS: levels, daily quests, daily gift, trails and pets. Made in roblox-games/extras, put in by inject.py
	local CFG = { loaded = "Gold", attrs = { Backpack = { up = "Blocks", zero = "Sells" }, MaxDepth = { up = "Metres" }, Treasures = { up = "Treasures" }, Rebirths = { up = "Rebirths" } }, xp = { Blocks = 0.25, Metres = 2, Treasures = 40, Rebirths = 100, Time = 6 },
		quests = { { "Blocks", 200, "Dig 200 blocks", 100 }, { "Sells", 8, "Sell your bag 8 times", 90 }, { "Metres", 20, "Go 20 m deeper than ever", 120 }, { "Time", 10, "Play for 10 minutes", 80 }, { "Blocks", 600, "Dig 600 blocks", 170 }, { "Treasures", 1, "Find a new treasure", 150 } } }
	local Players, RS = game:GetService("Players"), game:GetService("ReplicatedStorage")
	local DSS = game:GetService("DataStoreService")
	local remote = Instance.new("RemoteEvent")
	remote.Name = "Extras"
	local ok1, store = pcall(function() return DSS:GetDataStore("Extras_v1") end) if not ok1 then store = nil end
	local ok2, board = pcall(function() return DSS:GetOrderedDataStore("ExtrasXP_v1") end) if not ok2 then board = nil end
	local TRAILS, PETS = { 2, 4, 6, 9, 12, 16, 20, 25 }, { 3, 5, 7, 10, 14, 18, 22, 30 } -- the level each one needs
	local DAY, MAX = 86400, 50
	local people, top = {}, {}
	local function level(xp) local l, need = 1, 80 while xp >= need and l < MAX do xp -= need l += 1 need += 40 end return l, xp, need end
	local function today(day) local o, n = {}, #CFG.quests for i = 0, 2 do table.insert(o, CFG.quests[(day + (i == 2 and 3 or i)) % n + 1]) end return o end
	local function num(v, max) v = tonumber(v) return v and v == v and math.clamp(math.floor(v), 0, max) or 0 end
	local function send(plr)
		local p = people[plr]
		if not p or not p.ready then return end
		local l, have, need = level(p.xp)
		local q = {}
		for i, t in ipairs(today(p.day)) do q[i] = { t[3], math.min(p.q[i], t[2]), t[2], t[4] } end
		remote:FireClient(plr, "me", { level = l, have = have, need = need, q = q, trail = p.trail, pet = p.pet, days = p.days, hide = CFG.hide or "" })
	end
	local function show(plr)
		local p = people[plr]
		plr:SetAttribute("XLevel", (level(p.xp)))
		plr:SetAttribute("XTrail", p.trail)
		plr:SetAttribute("XPet", p.pet)
	end
	local function xp(plr, n)
		local p = people[plr]
		local was = level(p.xp)
		p.xp = math.min(1e7, p.xp + n)
		local l = level(p.xp)
		if l > was then
			local prize = nil
			for i, at in ipairs(TRAILS) do if at > was and at <= l then prize = "a new trail" if p.trail == 0 then p.trail = i end end end
			for i, at in ipairs(PETS) do if at > was and at <= l then prize = "a new pet" if p.pet == 0 then p.pet = i end end end
			show(plr)
			remote:FireClient(plr, "up", l, prize)
		end
	end
	local function count(plr, what, n) -- something happened: it may give points and may be part of a quest
		local p = people[plr]
		if not p then return end
		if CFG.xp[what] then xp(plr, CFG.xp[what] * math.min(n, 200)) end
		for i, t in ipairs(today(p.day)) do
			if t[1] == what and p.q[i] < t[2] then
				p.q[i] = math.min(t[2], p.q[i] + n)
				if p.q[i] >= t[2] then xp(plr, t[4]) remote:FireClient(plr, "quest", t[3], t[4]) end
			end
		end
		p.dirty = true
	end
	local function newDay(plr)
		local p, day = people[plr], math.floor(os.time() / DAY)
		if p.day >= day then return end
		p.days = p.day == day - 1 and p.days + 1 or 1
		p.day, p.q, p.dirty = day, { 0, 0, 0 }, true
		local n = 40 * math.min(p.days, 7)
		xp(plr, n)
		if p.ready then remote:FireClient(plr, "gift", p.days, n) else p.gift = n end
	end
	local function save(plr)
		local p = people[plr]
		if not p or not p.safe or not store then return end
		local data = { xp = p.xp, day = p.day, days = p.days, q = p.q, trail = p.trail, pet = p.pet }
		if pcall(function() store:SetAsync("u" .. plr.UserId, data) end) and board and p.xp > 0 then pcall(function() board:SetAsync(tostring(plr.UserId), p.xp) end) end
	end
	local function watch(plr) -- notice when the game's own numbers go up
		local wait0 = os.clock()
		while plr.Parent and CFG.loaded and plr:GetAttribute(CFG.loaded) == nil and os.clock() - wait0 < 40 do task.wait(0.5) end
		task.wait(1)
		local ls = plr:FindFirstChild("leaderstats")
		for _, key in ipairs(CFG.stats or {}) do
			local v = ls and ls:FindFirstChild(key)
			if v then local last = v.Value v:GetPropertyChangedSignal("Value"):Connect(function() local d = v.Value - last last = v.Value if d > 0 then count(plr, key, d) end end) end
		end
		for key, as in pairs(CFG.attrs or {}) do
			local last = plr:GetAttribute(key)
			plr:GetAttributeChangedSignal(key):Connect(function()
				local v = plr:GetAttribute(key)
				local old = last
				last = v
				if as.starts then if v and not old then count(plr, as.starts, 1) end -- a switch turning on
				elseif type(v) == "number" then
					local d = v - (tonumber(old) or 0)
					if d > 0 and as.up then count(plr, as.up, d) elseif v == 0 and d < 0 and as.zero then count(plr, as.zero, 1) end
				end
			end)
		end
	end
	local function join(plr)
		if people[plr] then return end
		local data, ok = nil, store == nil
		for try = 1, 3 do if store then ok = pcall(function() data = store:GetAsync("u" .. plr.UserId) end) end if ok then break end task.wait(try) end
		if not plr.Parent or people[plr] then return end
		data = type(data) == "table" and data or {}
		local q = type(data.q) == "table" and data.q or {}
		local p = { xp = num(data.xp, 1e7), day = num(data.day, 1e6), days = num(data.days, 1e6), q = { num(q[1], 1e6), num(q[2], 1e6), num(q[3], 1e6) }, trail = num(data.trail, 8), pet = num(data.pet, 8), safe = ok, at = nil, walked = 0, mins = 0 }
		people[plr] = p
		if ok then newDay(plr) end
		show(plr)
		send(plr)
		watch(plr)
	end
	remote.OnServerEvent:Connect(function(plr, what, n)
		local p = people[plr]
		if not p then return end
		if what == "hello" then
			if p.ready then return end
			p.ready = true
			send(plr)
			remote:FireClient(plr, "top", top)
			if p.gift then remote:FireClient(plr, "gift", p.days, p.gift) p.gift = nil end
		elseif (what == "trail" or what == "pet") and type(n) == "number" and n == math.floor(n) and n >= 0 and n <= 8 then
			if n > 0 and level(p.xp) < (what == "trail" and TRAILS or PETS)[n] then return end
			p[what], p.dirty = n, true
			show(plr)
		end
	end)
	remote.Parent = RS
	Players.PlayerAdded:Connect(join)
	for _, plr in ipairs(Players:GetPlayers()) do task.spawn(join, plr) end
	Players.PlayerRemoving:Connect(function(plr) save(plr) people[plr] = nil end)
	game:BindToClose(function() for plr in pairs(people) do task.spawn(save, plr) end task.wait(2) end)
	local names, ticks = {}, 0
	while true do
		task.wait(1)
		ticks += 1
		for plr, p in pairs(people) do
			local r = plr.Character and plr.Character:FindFirstChild("HumanoidRootPart")
			if r then
				local at = r.Position
				if p.at then local d = (Vector3.new(at.X, 0, at.Z) - Vector3.new(p.at.X, 0, p.at.Z)).Magnitude if d > 1 and d < 120 then p.walked += d if p.walked >= 50 then count(plr, "Studs", math.floor(p.walked)) p.walked = 0 end end end
				p.at = at
			end
			p.mins += 1
			if p.mins >= 60 then p.mins = 0 count(plr, "Time", 1) if p.safe then newDay(plr) end end
			if p.dirty then p.dirty = nil send(plr) end
		end
		if ticks % 150 == 0 then for plr in pairs(people) do task.spawn(save, plr) end end
		if board and ticks % 120 == 5 then task.spawn(function()
			local ok, page = pcall(function() return board:GetSortedAsync(false, 10):GetCurrentPage() end)
			if not ok then return end
			local list = {}
			for i, e in ipairs(page) do
				local id = tonumber(e.key)
				if id and not names[id] then pcall(function() names[id] = Players:GetNameFromUserIdAsync(id) end) end
				list[i] = { names[id] or "A mystery player", (level(e.value)) }
			end
			top = list
			for plr, p in pairs(people) do if p.ready then remote:FireClient(plr, "top", top) end end
		end) end
	end
end)
-- <<< EXTRAS
-- Dig to the Vault: server
-- Builds the map and runs digging, dynamite, drones, Super Dig, selling, upgrades,
-- Robux items, saving, codes, events and the Vault.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local DataStoreService = game:GetService("DataStoreService")
local MarketplaceService = game:GetService("MarketplaceService")
local RunService = game:GetService("RunService")
local Lighting = game:GetService("Lighting")

local Config = require(ReplicatedStorage:WaitForChild("Config"))

local B = Config.BLOCK
local N = Config.SIZE
local MAXD = Config.MAX_DEPTH
local TOP = Config.SURFACE_Y
local HALF = N * B / 2
local rng = Random.new()
local GOLD_COLOR = Color3.fromRGB(255, 215, 70)

--------------------------------------------------------------------------
-- Remotes
--------------------------------------------------------------------------
local Remotes = Instance.new("Folder")
Remotes.Name = "Remotes"
local function makeRemote(name, className)
	local r = Instance.new(className or "RemoteEvent")
	r.Name = name
	r.Parent = Remotes
	return r
end
local MineRE = makeRemote("Mine")
local BuyRE = makeRemote("Buy")
local RebirthRE = makeRemote("Rebirth")
local SurfaceRE = makeRemote("Surface")
local NotifyRE = makeRemote("Notify")
local BannerRE = makeRemote("Banner")
local SoldRE = makeRemote("Sold")
local BlockFXRE = makeRemote("BlockFX")
local ShakeRE = makeRemote("Shake")
local SwingRE = makeRemote("Swing")
local ZapRE = makeRemote("Zap")
local SuperDigRE = makeRemote("SuperDig")
local ThrowRE = makeRemote("ThrowTNT")
local RedeemRF = makeRemote("Redeem", "RemoteFunction")
local PrestigeRE = makeRemote("Prestige")
local PerkRE = makeRemote("BuyPerk")
local SafeRE = makeRemote("Safe")
local ClaimedRE = makeRemote("Claimed") -- "+1 ... claimed!" popups
local GiftRE = makeRemote("ClaimGift")
Remotes.Parent = ReplicatedStorage

--------------------------------------------------------------------------
-- World
--------------------------------------------------------------------------
local function makePart(parent, props)
	local p = Instance.new("Part")
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	for k, v in pairs(props) do
		p[k] = v
	end
	p.Parent = parent
	return p
end

local function addText(part, face, text, color, size)
	local sg = Instance.new("SurfaceGui")
	sg.Face = face
	sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	sg.PixelsPerStud = size or 20
	sg.Parent = part
	local l = Instance.new("TextLabel")
	l.Size = UDim2.fromScale(1, 1)
	l.BackgroundTransparency = 1
	l.Font = Enum.Font.FredokaOne
	l.TextScaled = true
	l.TextColor3 = color or Color3.new(1, 1, 1)
	l.Text = text
	l.Parent = sg
	local s = Instance.new("UIStroke")
	s.Thickness = 3
	s.Parent = l
	return l
end

local function addBillboard(part, text, offset, color)
	local bb = Instance.new("BillboardGui")
	bb.Size = UDim2.fromOffset(220, 70)
	bb.StudsOffset = offset or Vector3.new(0, 6, 0)
	bb.AlwaysOnTop = true
	bb.MaxDistance = 250
	bb.Parent = part
	local l = Instance.new("TextLabel")
	l.Size = UDim2.fromScale(1, 1)
	l.BackgroundTransparency = 1
	l.Font = Enum.Font.FredokaOne
	l.TextScaled = true
	l.TextColor3 = color or Color3.new(1, 1, 1)
	l.Text = text
	l.Parent = bb
	local s = Instance.new("UIStroke")
	s.Thickness = 3
	s.Parent = l
	return bb
end

-- Bright, sunny simulator look
Lighting.ClockTime = 13.5
Lighting.Brightness = 2
Lighting.ExposureCompensation = -0.2
Lighting.Ambient = Color3.fromRGB(70, 70, 80)
Lighting.OutdoorAmbient = Color3.fromRGB(110, 115, 130)
Lighting.EnvironmentDiffuseScale = 0.2
Lighting.EnvironmentSpecularScale = 0.4
Lighting.ShadowSoftness = 0.3
local bloom = Instance.new("BloomEffect")
bloom.Intensity = 0.25
bloom.Size = 24
bloom.Threshold = 2.2
bloom.Parent = Lighting
local cc = Instance.new("ColorCorrectionEffect")
cc.Saturation = 0.15
cc.Contrast = 0.05
cc.Parent = Lighting
local atmo = Instance.new("Atmosphere")
atmo.Density = 0.25
atmo.Offset = 0.1
atmo.Color = Color3.fromRGB(200, 225, 255)
atmo.Decay = Color3.fromRGB(120, 170, 230)
atmo.Glare = 0.2
atmo.Haze = 1
atmo.Parent = Lighting

local World = Instance.new("Folder")
World.Name = "World"
World.Parent = workspace

-- Ground around the shaft
local GROUND = 420
local side = (GROUND - N * B) / 2
local grassColor = Color3.fromRGB(98, 200, 72)
local function ground(size, pos)
	makePart(World, { Name = "Ground", Size = size, Position = pos, Color = grassColor, Material = Enum.Material.SmoothPlastic })
end
ground(Vector3.new(GROUND, 4, side), Vector3.new(0, TOP - 2, HALF + side / 2))
ground(Vector3.new(GROUND, 4, side), Vector3.new(0, TOP - 2, -(HALF + side / 2)))
ground(Vector3.new(side, 4, N * B), Vector3.new(HALF + side / 2, TOP - 2, 0))
ground(Vector3.new(side, 4, N * B), Vector3.new(-(HALF + side / 2), TOP - 2, 0))

local dirs = { { 1, 0 }, { -1, 0 }, { 0, 1 }, { 0, -1 } }

for _, d in ipairs(dirs) do
	local size = d[1] ~= 0 and Vector3.new(2, 80, GROUND) or Vector3.new(GROUND, 80, 2)
	makePart(World, {
		Name = "Border",
		Size = size,
		Position = Vector3.new(d[1] * GROUND / 2, TOP + 40, d[2] * GROUND / 2),
		Transparency = 1,
	})
end

local wallH = (MAXD + 8) * B
for _, d in ipairs(dirs) do
	local size = d[1] ~= 0 and Vector3.new(4, wallH, N * B + 8) or Vector3.new(N * B + 8, wallH, 4)
	makePart(World, {
		Name = "ShaftWall",
		Size = size,
		Position = Vector3.new(d[1] * (HALF + 2), TOP - wallH / 2, d[2] * (HALF + 2)),
		Color = Color3.fromRGB(45, 42, 40),
		Material = Enum.Material.Slate,
	})
end
-- Rim around the hole
for _, d in ipairs(dirs) do
	local size = d[1] ~= 0 and Vector3.new(4, 1.2, N * B + 8) or Vector3.new(N * B + 8, 1.2, 4)
	makePart(World, {
		Name = "Rim",
		Size = size,
		Position = Vector3.new(d[1] * (HALF + 2), TOP + 0.6, d[2] * (HALF + 2)),
		Color = Color3.fromRGB(110, 75, 45),
		Material = Enum.Material.WoodPlanks,
	})
end

local spawn = Instance.new("SpawnLocation")
spawn.Anchored = true
spawn.Size = Vector3.new(12, 1, 12)
spawn.Position = Vector3.new(0, TOP + 0.5, HALF + 40)
spawn.Neutral = true
spawn.Duration = 0
spawn.Color = Color3.fromRGB(240, 240, 240)
spawn.Material = Enum.Material.SmoothPlastic
spawn.TopSurface = Enum.SurfaceType.Smooth
spawn.Parent = World

local sellPad = makePart(World, {
	Name = "SellPad",
	Size = Vector3.new(16, 1, 16),
	Position = Vector3.new(-(HALF + 30), TOP + 0.5, HALF + 30),
	Color = Color3.fromRGB(60, 200, 90),
	Material = Enum.Material.Neon,
})
addBillboard(sellPad, "SELL 💰", Vector3.new(0, 7, 0))

local sign = makePart(World, {
	Name = "Sign",
	Size = Vector3.new(60, 16, 2),
	Position = Vector3.new(0, TOP + 22, -(HALF + 24)),
	Color = Color3.fromRGB(110, 75, 45),
	Material = Enum.Material.Wood,
})
addText(sign, Enum.NormalId.Back, "⛏️ DIG TO THE VAULT ⛏️\nThe Vault waits at " .. MAXD .. "m", Color3.fromRGB(255, 220, 90), 20)
for _, x in ipairs({ -24, 24 }) do
	makePart(World, {
		Name = "SignPost",
		Size = Vector3.new(2, 16, 2),
		Position = Vector3.new(x, TOP + 6, -(HALF + 24)),
		Color = Color3.fromRGB(90, 60, 35),
		Material = Enum.Material.Wood,
	})
end

local howTo = makePart(World, {
	Name = "HowToPlay",
	Size = Vector3.new(22, 14, 1),
	Position = Vector3.new(HALF + 30, TOP + 7, HALF + 30),
	Orientation = Vector3.new(0, 45, 0),
	Color = Color3.fromRGB(60, 50, 45),
	Material = Enum.Material.Wood,
})
addText(howTo, Enum.NormalId.Back, "HOW TO PLAY\n⛏️ Hold click to dig\n💣 E = throw dynamite\n⚡ F = Super Dig\n🤖 Drones dig for you\n💰 Sell, upgrade, go deeper!", Color3.new(1, 1, 1), 18)

--------------------------------------------------------------------------
-- Cartoon surface: grass stripes, paths, terraces, trees, flowers, stage gate
--------------------------------------------------------------------------
local Deco = Instance.new("Folder")
Deco.Name = "Scenery"
Deco.Parent = World
local decoRng = Random.new(7)
local G = GROUND / 2
local HOLE = HALF + 4
local function deco(props)
	props.CanCollide = props.CanCollide == true
	props.CastShadow = props.CastShadow == true
	props.Material = props.Material or Enum.Material.SmoothPlastic
	return makePart(Deco, props)
end

-- lighter mowed stripes across the grass (split around the shaft)
local STRIPE = 16
for i = 0, GROUND / STRIPE - 1, 2 do
	local z0 = -G + i * STRIPE
	local zc = z0 + STRIPE / 2
	local pieces
	if z0 + STRIPE > -HOLE and z0 < HOLE then
		pieces = { { -G, -HOLE }, { HOLE, G } }
	else
		pieces = { { -G, G } }
	end
	for _, pc in ipairs(pieces) do
		deco({
			Name = "Stripe",
			Size = Vector3.new(pc[2] - pc[1], 0.05, STRIPE),
			Position = Vector3.new((pc[1] + pc[2]) / 2, TOP + 0.03, zc),
			Color = Color3.fromRGB(122, 218, 88),
		})
	end
end

-- dirt paths: spawn -> mine, spawn -> sell pad, and around the shaft
local pathColor = Color3.fromRGB(205, 165, 105)
local function path(a, b, w)
	local mid = (a + b) / 2
	local len = (b - a).Magnitude
	deco({
		Name = "Path",
		Size = Vector3.new(w, 0.1, len + w),
		CFrame = CFrame.lookAt(Vector3.new(mid.X, TOP + 0.06, mid.Z), Vector3.new(b.X, TOP + 0.06, b.Z)),
		Color = pathColor,
	})
end
path(Vector3.new(0, 0, HALF + 6), Vector3.new(0, 0, HALF + 110), 12)
path(Vector3.new(-8, 0, HALF + 40), Vector3.new(-(HALF + 30), 0, HALF + 30), 8)
path(Vector3.new(8, 0, HALF + 40), Vector3.new(HALF + 26, 0, HALF + 26), 8)
for _, d in ipairs({ { 1, 0 }, { -1, 0 }, { 0, 1 }, { 0, -1 } }) do
	local size = d[1] ~= 0 and Vector3.new(6, 0.1, HALF * 2 + 20) or Vector3.new(HALF * 2 + 20, 0.1, 6)
	deco({ Name = "Path", Size = size, Position = Vector3.new(d[1] * (HALF + 7), TOP + 0.06, d[2] * (HALF + 7)), Color = pathColor })
end

-- two terrace steps around the edge: brown dirt sides with a grass cap
local dirt = Color3.fromRGB(150, 100, 60)
local function terraceRing(inner, h, grass)
	local w = G - inner
	local function step(size, pos)
		makePart(Deco, { Name = "Terrace", Size = size, Position = pos, Color = dirt, Material = Enum.Material.SmoothPlastic })
		makePart(Deco, {
			Name = "TerraceGrass",
			Size = Vector3.new(size.X + 0.2, 1.4, size.Z + 0.2),
			Position = pos + Vector3.new(0, size.Y / 2 + 0.7, 0),
			Color = grass,
			Material = Enum.Material.SmoothPlastic,
		})
	end
	step(Vector3.new(GROUND, h, w), Vector3.new(0, TOP + h / 2, G - w / 2))
	step(Vector3.new(GROUND, h, w), Vector3.new(0, TOP + h / 2, -(G - w / 2)))
	step(Vector3.new(w, h, GROUND - 2 * w), Vector3.new(G - w / 2, TOP + h / 2, 0))
	step(Vector3.new(w, h, GROUND - 2 * w), Vector3.new(-(G - w / 2), TOP + h / 2, 0))
end
terraceRing(G - 44, 7, Color3.fromRGB(110, 210, 80))
terraceRing(G - 22, 15, Color3.fromRGB(88, 190, 70))

-- keep scenery off the shaft, spawn, leaderboards, pads and paths
local function clearSpot(x, z, r)
	if math.abs(x) < HOLE + 14 + r and math.abs(z) < HOLE + 14 + r then
		return false -- shaft and its ring path
	end
	if math.abs(x) < 26 + r and z > HALF and z < HALF + 115 then
		return false -- spawn, main path, leaderboards
	end
	if math.abs(math.abs(x) - (HALF + 28)) < 16 + r and math.abs(z - (HALF + 28)) < 16 + r then
		return false -- sell pad and how-to board
	end
	if math.abs(x) < 34 + r and z < -HALF and z > -HALF - 34 then
		return false -- big sign
	end
	if math.abs(x - 30) < 8 + r and math.abs(z - (HALF + 50)) < 7 + r then
		return false -- gift chest
	end
	return math.abs(x) < G - 48 - r and math.abs(z) < G - 48 - r
end

local leafColors = {
	Color3.fromRGB(70, 185, 60),
	Color3.fromRGB(95, 205, 70),
	Color3.fromRGB(255, 150, 190), -- blossom
	Color3.fromRGB(255, 190, 70), -- autumn
}
local function tree(x, z)
	local s = decoRng:NextNumber(0.8, 1.3)
	local trunkH = 9 * s
	makePart(Deco, {
		Name = "TreeTrunk",
		Size = Vector3.new(2.4 * s, trunkH, 2.4 * s),
		Position = Vector3.new(x, TOP + trunkH / 2, z),
		Color = Color3.fromRGB(125, 82, 50),
		Material = Enum.Material.SmoothPlastic,
	})
	local leaf = decoRng:NextNumber() < 0.75 and leafColors[decoRng:NextInteger(1, 2)] or leafColors[decoRng:NextInteger(3, 4)]
	local yaw = decoRng:NextNumber(0, math.pi)
	for i, sz in ipairs({ 11, 8, 5 }) do
		makePart(Deco, {
			Name = "TreeLeaves",
			Size = Vector3.new(sz * s, sz * 0.62 * s, sz * s),
			CFrame = CFrame.new(x, TOP + trunkH + (i - 0.6) * 4.2 * s, z) * CFrame.Angles(0, yaw + i * 0.4, 0),
			Color = leaf:Lerp(Color3.new(1, 1, 1), (i - 1) * 0.08),
			Material = Enum.Material.SmoothPlastic,
		})
	end
end
local placed = 0
for _ = 1, 400 do
	if placed >= 46 then
		break
	end
	local x, z = decoRng:NextNumber(-G, G), decoRng:NextNumber(-G, G)
	if clearSpot(x, z, 6) then
		tree(x, z)
		placed += 1
	end
end
-- trees along the terraces
for i = -6, 6 do
	for _, side in ipairs({ { 1, 0 }, { -1, 0 }, { 0, 1 }, { 0, -1 } }) do
		if decoRng:NextNumber() < 0.55 then
			local along = i * 28 + decoRng:NextNumber(-6, 6)
			local x = side[1] ~= 0 and side[1] * (G - 11) or along
			local z = side[2] ~= 0 and side[2] * (G - 11) or along
			local s = decoRng:NextNumber(0.9, 1.4)
			local base = TOP + 16.4
			makePart(Deco, { Name = "TreeTrunk", Size = Vector3.new(2.6 * s, 9 * s, 2.6 * s), Position = Vector3.new(x, base + 4.5 * s, z), Color = Color3.fromRGB(125, 82, 50), Material = Enum.Material.SmoothPlastic })
			makePart(Deco, { Name = "TreeLeaves", Size = Vector3.new(12 * s, 8 * s, 12 * s), Position = Vector3.new(x, base + 12 * s, z), Color = leafColors[decoRng:NextInteger(1, 2)], Material = Enum.Material.SmoothPlastic })
			makePart(Deco, { Name = "TreeLeaves", Size = Vector3.new(7 * s, 5 * s, 7 * s), Position = Vector3.new(x, base + 18 * s, z), Color = leafColors[2]:Lerp(Color3.new(1, 1, 1), 0.1), Material = Enum.Material.SmoothPlastic })
		end
	end
end

-- flowers and bushes
local flowerColors = {
	Color3.fromRGB(255, 90, 110), Color3.fromRGB(255, 220, 70), Color3.fromRGB(170, 110, 255),
	Color3.fromRGB(255, 255, 255), Color3.fromRGB(90, 170, 255),
}
for _ = 1, 260 do
	local x, z = decoRng:NextNumber(-G, G), decoRng:NextNumber(-G, G)
	if clearSpot(x, z, 1) then
		if decoRng:NextNumber() < 0.25 then
			local b = decoRng:NextNumber(3, 6)
			deco({ Name = "Bush", Size = Vector3.new(b, b * 0.7, b), Position = Vector3.new(x, TOP + b * 0.35, z), Color = Color3.fromRGB(80, 175, 60), CanCollide = true })
		else
			deco({ Name = "FlowerStem", Size = Vector3.new(0.3, 1.4, 0.3), Position = Vector3.new(x, TOP + 0.7, z), Color = Color3.fromRGB(60, 150, 50) })
			deco({ Name = "Flower", Size = Vector3.new(1.1, 0.5, 1.1), Position = Vector3.new(x, TOP + 1.5, z), Color = flowerColors[decoRng:NextInteger(1, #flowerColors)] })
		end
	end
end

-- STAGE 1 gate between the spawn and the mine
local GATE_Z = HALF + 20
for _, x in ipairs({ -15, 15 }) do
	makePart(Deco, { Name = "GatePillar", Size = Vector3.new(4, 20, 4), Position = Vector3.new(x, TOP + 10, GATE_Z), Color = Color3.fromRGB(150, 150, 165), Material = Enum.Material.SmoothPlastic })
	makePart(Deco, { Name = "GateCap", Size = Vector3.new(5.5, 1.5, 5.5), Position = Vector3.new(x, TOP + 20.75, GATE_Z), Color = Color3.fromRGB(255, 200, 60), Material = Enum.Material.SmoothPlastic })
end
local gateBeam = makePart(Deco, {
	Name = "GateSign",
	Size = Vector3.new(38, 7, 3),
	Position = Vector3.new(0, TOP + 17, GATE_Z),
	Color = Color3.fromRGB(60, 140, 255),
	Material = Enum.Material.SmoothPlastic,
})
addText(gateBeam, Enum.NormalId.Back, "STAGE 1 ⛏️ THE MINE", Color3.new(1, 1, 1), 40)
addText(gateBeam, Enum.NormalId.Front, "⬇️ DIG DEEPER ⬇️", Color3.new(1, 1, 1), 40)

--------------------------------------------------------------------------
-- Free gift chest: CLAIM ME every few minutes
--------------------------------------------------------------------------
local GIFT_POS = Vector3.new(30, TOP, HALF + 50)
local giftModel = Instance.new("Model")
giftModel.Name = "GiftChest"
local giftBase = makePart(giftModel, { Name = "Base", Size = Vector3.new(7, 4, 5), Position = GIFT_POS + Vector3.new(0, 2, 0), Color = Color3.fromRGB(150, 90, 45), Material = Enum.Material.SmoothPlastic })
makePart(giftModel, { Name = "Lid", Size = Vector3.new(7.3, 2, 5.3), Position = GIFT_POS + Vector3.new(0, 5, 0), Color = Color3.fromRGB(170, 105, 55), Material = Enum.Material.SmoothPlastic })
makePart(giftModel, { Name = "Band", Size = Vector3.new(1.2, 6.2, 5.5), Position = GIFT_POS + Vector3.new(0, 3, 0), Color = Color3.fromRGB(255, 205, 60), Material = Enum.Material.Neon })
makePart(giftModel, { Name = "Lock", Size = Vector3.new(1.4, 1.6, 0.6), Position = GIFT_POS + Vector3.new(0, 3.8, -2.8), Color = Color3.fromRGB(255, 230, 120), Material = Enum.Material.Neon })
makePart(giftModel, { Name = "Pad", Size = Vector3.new(12, 0.4, 10), Position = GIFT_POS + Vector3.new(0, 0.2, 0), Color = Color3.fromRGB(255, 120, 200), Material = Enum.Material.SmoothPlastic })
giftModel.PrimaryPart = giftBase
giftModel.Parent = World
local giftGlow = Instance.new("PointLight")
giftGlow.Range = 14
giftGlow.Brightness = 1.5
giftGlow.Color = Color3.fromRGB(255, 210, 90)
giftGlow.Parent = giftBase
local giftPrompt = Instance.new("ProximityPrompt")
giftPrompt.ActionText = "Claim gift"
giftPrompt.ObjectText = "Free Chest"
giftPrompt.HoldDuration = 0.3
giftPrompt.MaxActivationDistance = 14
giftPrompt.RequiresLineOfSight = false
giftPrompt.Parent = giftBase

-- The Vault door
local vaultDoor = makePart(World, {
	Name = "VaultDoor",
	Size = Vector3.new(N * B, B, N * B),
	Position = Vector3.new(0, TOP - (MAXD + 0.5) * B, 0),
	Color = Color3.fromRGB(230, 180, 40),
	Material = Enum.Material.DiamondPlate,
})
local vaultLabel = addText(vaultDoor, Enum.NormalId.Top, "", Color3.new(1, 1, 1), 6)
local vaultLight = Instance.new("PointLight")
vaultLight.Range = 40
vaultLight.Brightness = 2
vaultLight.Color = Color3.fromRGB(255, 210, 90)
vaultLight.Parent = vaultDoor

local floor = makePart(World, {
	Name = "VaultFloor",
	Size = Vector3.new(N * B, B, N * B),
	Position = Vector3.new(0, TOP - (MAXD + 7.5) * B, 0),
	Color = Color3.fromRGB(200, 160, 50),
	Material = Enum.Material.Metal,
})
local floorLight = Instance.new("PointLight")
floorLight.Range = 60
floorLight.Brightness = 3
floorLight.Color = Color3.fromRGB(255, 200, 80)
floorLight.Parent = floor
local floorTop = TOP - (MAXD + 7) * B
for _ = 1, 30 do
	local h = rng:NextInteger(2, 6)
	makePart(World, {
		Name = "GoldPile",
		Size = Vector3.new(rng:NextInteger(3, 7), h, rng:NextInteger(3, 7)),
		Position = Vector3.new(rng:NextNumber(-HALF + 6, HALF - 6), floorTop + h / 2, rng:NextNumber(-HALF + 6, HALF - 6)),
		Color = Color3.fromRGB(255, 205, 50),
		Material = Enum.Material.Neon,
		CanCollide = false,
	})
end

--------------------------------------------------------------------------
-- Mine blocks (only blocks next to open space exist, so it stays fast)
--------------------------------------------------------------------------
local MineFolder = Instance.new("Folder")
MineFolder.Name = "Mine"
MineFolder.Parent = workspace

local generated = {}
local blocks = {}

local function key(x, y, z)
	return (y * N + x) * N + z
end

local function inBounds(x, y, z)
	return x >= 0 and x < N and z >= 0 and z < N and y >= 0 and y < MAXD
end

local function blockPos(x, y, z)
	return Vector3.new((x - N / 2 + 0.5) * B, TOP - (y + 0.5) * B, (z - N / 2 + 0.5) * B)
end

local function blockCoords(pos)
	return math.floor(pos.X / B + N / 2), math.floor((TOP - pos.Y) / B), math.floor(pos.Z / B + N / 2)
end

local function layerFor(depth)
	for _, layer in ipairs(Config.Layers) do
		if depth >= layer.from and depth <= layer.to then
			return layer
		end
	end
	return Config.Layers[#Config.Layers]
end

local function luck()
	return (workspace:GetAttribute("LuckUntil") or 0) > workspace:GetServerTimeNow() and 3 or 1
end

local function roll(depth)
	local L = luck()
	if depth >= Config.SAFE_MIN_DEPTH and rng:NextNumber() < Config.SAFE_CHANCE * L then
		return "safe", nil
	end
	for _, t in ipairs(Config.Treasures) do
		if depth >= t.minDepth and depth <= t.maxDepth and rng:NextNumber() < t.chance * L then
			return "treasure", t
		end
	end
	for _, o in ipairs(Config.Ores) do
		if depth >= o.minDepth and depth <= o.maxDepth and rng:NextNumber() < o.chance * L then
			return "ore", o
		end
	end
	return "base", nil
end

local function spawnBlock(x, y, z)
	if not inBounds(x, y, z) then
		return
	end
	local k = key(x, y, z)
	if generated[k] then
		return
	end
	generated[k] = true

	local layer = layerFor(y)
	local kind, info = roll(y)
	local p = Instance.new("Part")
	p.Size = Vector3.new(B, B, B)
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.Position = blockPos(x, y, z)

	local hp, value, name
	if kind == "base" then
		name, hp, value = layer.name, layer.hp, layer.value
		if y == 0 then
			p.Color = grassColor
			p.Material = Enum.Material.Grass
		else
			p.Color = layer.color
			p.Material = layer.material
		end
	elseif kind == "safe" then
		name, hp, value = "Locked Safe", layer.hp * 2, Config.safeValue(y)
		p.Color = Color3.fromRGB(55, 60, 72)
		p.Material = Enum.Material.DiamondPlate
		for _, face in ipairs({ Enum.NormalId.Front, Enum.NormalId.Back, Enum.NormalId.Left, Enum.NormalId.Right, Enum.NormalId.Top }) do
			local sg = Instance.new("SurfaceGui")
			sg.Face = face
			sg.CanvasSize = Vector2.new(100, 100)
			local t = Instance.new("TextLabel")
			t.BackgroundTransparency = 1
			t.Size = UDim2.fromScale(1, 1)
			t.Text = "🔒"
			t.TextScaled = true
			t.Parent = sg
			sg.Parent = p
		end
		local light = Instance.new("PointLight")
		light.Range = 12
		light.Color = Color3.fromRGB(120, 200, 255)
		light.Parent = p
	elseif kind == "ore" then
		name, hp, value = info.name, math.ceil(layer.hp * 1.5), info.value
		p.Color = info.color
		p.Material = info.material
		if info.value >= 500 then
			local light = Instance.new("PointLight")
			light.Range = 10
			light.Brightness = 1
			light.Color = info.color
			light.Parent = p
		end
	else
		name, hp, value = info.name, layer.hp * 2, info.value
		p.Color = Color3.fromRGB(255, 220, 60)
		p.Material = Enum.Material.Neon
		local sp = Instance.new("Sparkles")
		sp.SparkleColor = Color3.fromRGB(255, 240, 150)
		sp.Parent = p
		local light = Instance.new("PointLight")
		light.Range = 16
		light.Color = Color3.fromRGB(255, 220, 100)
		light.Parent = p
	end

	p.Name = name
	p:SetAttribute("Kind", kind)
	p:SetAttribute("HP", hp)
	p:SetAttribute("MaxHP", hp)
	p:SetAttribute("Value", value)
	p:SetAttribute("X", x)
	p:SetAttribute("Y", y)
	p:SetAttribute("Z", z)
	p.Parent = MineFolder
	blocks[k] = p
end

-- Returns the block at a spot, creating it first if it was still hidden solid rock
local function forceBlockAt(x, y, z)
	if not inBounds(x, y, z) then
		return nil
	end
	local k = key(x, y, z)
	if not generated[k] then
		spawnBlock(x, y, z)
	end
	return blocks[k]
end

local function surfacePlayer(player, toSell)
	local char = player.Character
	if not char or not char.PrimaryPart then
		return
	end
	local target = toSell and sellPad.Position or spawn.Position
	char:PivotTo(CFrame.new(target + Vector3.new(0, 5, 0)))
end

--------------------------------------------------------------------------
-- Player data
--------------------------------------------------------------------------
local store
pcall(function()
	store = DataStoreService:GetDataStore("DigToTheVault_v1")
end)

local DEFAULT = {
	Gold = 0,
	Drill = 1,
	Pack = 1,
	Drone = 0,
	TNT = Config.TNT.starter,
	Charge = 0,
	Rebirths = 0,
	MaxDepth = 0,
	Backpack = 0,
	BackpackValue = 0,
	VaultsOpened = 0,
	LastDaily = 0,
	Treasures = {},
	Codes = {},
	Receipts = {},
	Prestige = 0,
	Tokens = 0,
	Perks = {},
	TotalEarned = 0,
	Level = 1,
	XP = 0,
	Quest = 1,
	QuestProgress = 0,
	LastGift = 0,
	BlocksDug = 0,
}

-- Prestige perk helpers
local function perk(d, k)
	return (d and d.Perks and d.Perks[k]) or 0
end
local function startDrill(d)
	return math.min(1 + perk(d, "StartPick"), #Config.Drills)
end
local function startPack(d)
	return math.min(1 + perk(d, "StartBag"), #Config.Packs)
end

local data = {}
local canSave = {}
local dirty = {}
local fxQueue = {}
local lastHit, lastFullMsg, lastSell, lastSurface, lastThrow = {}, {}, {}, {}, {}
local droneTimers = {}

local function loadData(player)
	local d, ok = nil, true
	if store then
		local success, result = pcall(function()
			return store:GetAsync("u" .. player.UserId)
		end)
		if success then
			d = result
		else
			ok = false
			warn("Load failed for", player.Name, result)
		end
	end
	d = type(d) == "table" and d or {}
	for k, v in pairs(DEFAULT) do
		if d[k] == nil then
			d[k] = type(v) == "table" and {} or v
		end
	end
	return d, ok
end

local function saveData(player)
	local d = data[player]
	if not d or not store or not canSave[player] then
		return
	end
	local success, err = pcall(function()
		store:SetAsync("u" .. player.UserId, d)
	end)
	if not success then
		warn("Save failed for", player.Name, err)
	end
end

local function countKeys(t)
	local n = 0
	for _ in pairs(t) do
		n += 1
	end
	return n
end

local function hasPass(player, k)
	return player:GetAttribute("Pass_" .. k) == true
end

local function multiplier(player, d)
	local m = Config.multiplier(d.Rebirths) + Config.TREASURE_BONUS * countKeys(d.Treasures)
	m *= (1 + Config.PRESTIGE_BONUS * (d.Prestige or 0)) * (1 + 0.25 * perk(d, "GoldBoost"))
	if hasPass(player, "VIP") then
		m *= 2
	end
	m *= 1 + 0.1 * (player:GetAttribute("FriendsHere") or 0) -- +10% per friend in the server (max 3)
	if player.MembershipType == Enum.MembershipType.Premium then
		m *= 1.1
	end
	return m
end

local function capacity(player, d)
	return Config.Packs[d.Pack].capacity * (hasPass(player, "BigPack") and 3 or 1)
end

local function droneSlots(player)
	return hasPass(player, "ExtraDrone") and 2 or 1
end

local function digInterval(player, d)
	return Config.Drills[d.Drill].interval * (hasPass(player, "FastDig") and 0.7 or 1)
end

local function sync(player)
	local d = data[player]
	if not d then
		return
	end
	player:SetAttribute("Gold", d.Gold)
	player:SetAttribute("Drill", d.Drill)
	player:SetAttribute("Pack", d.Pack)
	player:SetAttribute("Drone", d.Drone)
	player:SetAttribute("TNT", d.TNT)
	player:SetAttribute("Charge", d.Charge)
	player:SetAttribute("Rebirths", d.Rebirths)
	player:SetAttribute("MaxDepth", d.MaxDepth)
	player:SetAttribute("Backpack", d.Backpack)
	player:SetAttribute("BackpackMax", capacity(player, d))
	player:SetAttribute("Treasures", countKeys(d.Treasures))
	player:SetAttribute("VaultsOpened", d.VaultsOpened)
	player:SetAttribute("Prestige", d.Prestige)
	player:SetAttribute("Tokens", d.Tokens)
	for _, pk in ipairs(Config.PrestigePerks) do
		player:SetAttribute("Perk_" .. pk.key, perk(d, pk.key))
	end
	-- count every bit of gold gained, for the leaderboard
	local lastGold = player:GetAttribute("LastGold")
	if lastGold and d.Gold > lastGold then
		d.TotalEarned += d.Gold - lastGold
	end
	player:SetAttribute("LastGold", d.Gold)
	player:SetAttribute("TotalEarned", d.TotalEarned)
	player:SetAttribute("Level", d.Level)
	player:SetAttribute("XP", d.XP)
	player:SetAttribute("XPNext", Config.xpForLevel(d.Level))
	player:SetAttribute("Quest", d.Quest)
	player:SetAttribute("QuestProgress", d.QuestProgress)
	player:SetAttribute("NextGift", d.LastGift + Config.GIFT_MINUTES * 60)
	player:SetAttribute("BlocksDug", d.BlocksDug)
	player:SetAttribute("Multiplier", math.floor(multiplier(player, d) * 100 + 0.5) / 100)
	local ls = player:FindFirstChild("leaderstats")
	if ls then
		ls.Gold.Value = Config.fmt(d.Gold)
		ls.Depth.Value = d.MaxDepth
		ls.Rebirths.Value = d.Rebirths
		local pv = ls:FindFirstChild("Prestige")
		if pv then
			pv.Value = d.Prestige
		end
	end
end

local function markDirty(player)
	dirty[player] = true
end

local function notify(player, msg, kind)
	NotifyRE:FireClient(player, msg, kind or "info")
end

local function queueFX(player, pos, text, color, big)
	local q = fxQueue[player]
	if not q then
		q = {}
		fxQueue[player] = q
	end
	if #q < 30 then
		table.insert(q, { pos, text, color, big == true })
	end
end

RunService.Heartbeat:Connect(function()
	for player in pairs(dirty) do
		if player.Parent then
			sync(player)
		end
	end
	dirty = {}
	for player, q in pairs(fxQueue) do
		if player.Parent then
			BlockFXRE:FireClient(player, q)
		end
	end
	fxQueue = {}
end)

--------------------------------------------------------------------------
-- Levels and quests (simulator style)
--------------------------------------------------------------------------
local function addXP(player, d, amount)
	if d.Level >= Config.MAX_LEVEL then
		return
	end
	d.XP += amount
	local need = Config.xpForLevel(d.Level)
	while d.XP >= need and d.Level < Config.MAX_LEVEL do
		d.XP -= need
		d.Level += 1
		local gold = math.floor(Config.levelReward(d.Level) * multiplier(player, d))
		d.Gold += gold
		ClaimedRE:FireClient(player, "⛏️ MINER RANK " .. d.Level .. "!", "+" .. Config.fmt(gold) .. " gold", "level")
		need = Config.xpForLevel(d.Level)
	end
	markDirty(player)
end

local function questEvent(player, d, kind, amount)
	local q = Config.questInfo(d.Quest)
	if q.kind ~= kind then
		return
	end
	if kind == "depth" then
		d.QuestProgress = math.max(d.QuestProgress, amount)
	else
		d.QuestProgress += amount
	end
	if d.QuestProgress >= q.goal then
		local gold = math.floor(q.gold * multiplier(player, d))
		d.Gold += gold
		d.Quest += 1
		d.QuestProgress = 0
		ClaimedRE:FireClient(player, "✅ QUEST COMPLETE!", "+" .. Config.fmt(gold) .. " gold  •  +" .. q.xp .. " XP", "quest")
		addXP(player, d, q.xp)
		-- a new depth quest may already be done
		local nq = Config.questInfo(d.Quest)
		if nq.kind == "depth" then
			task.defer(questEvent, player, d, "depth", d.MaxDepth)
		end
	end
	markDirty(player)
end

local function sell(player)
	local d = data[player]
	if not d or d.Backpack <= 0 then
		return 0
	end
	local gold = math.floor(d.BackpackValue * multiplier(player, d))
	d.Gold += gold
	d.Backpack = 0
	d.BackpackValue = 0
	markDirty(player)
	SoldRE:FireClient(player, gold)
	questEvent(player, d, "sell", 1)
	questEvent(player, d, "gold", gold)
	return gold
end

--------------------------------------------------------------------------
-- Character visuals: pickaxe, drones, lamp, VIP tag
--------------------------------------------------------------------------
local function buildPickaxe(char, tier)
	local old = char:FindFirstChild("Pickaxe")
	if old then
		old:Destroy()
	end
	local hand = char:FindFirstChild("RightHand") or char:FindFirstChild("Right Arm")
	if not hand then
		return
	end
	local drill = Config.Drills[tier] or Config.Drills[1]
	local model = Instance.new("Model")
	model.Name = "Pickaxe"
	local handY = -hand.Size.Y / 2 + 0.2
	local function piece(size, offset, color, material)
		local p = Instance.new("Part")
		p.Size = size
		p.Color = color
		p.Material = material
		p.CanCollide = false
		p.CanQuery = false
		p.CanTouch = false
		p.Massless = true
		p.CFrame = hand.CFrame * offset
		local w = Instance.new("Weld")
		w.Part0 = hand
		w.Part1 = p
		w.C0 = offset
		w.Parent = p
		p.Parent = model
		return p
	end
	piece(Vector3.new(0.3, 0.3, 4.2), CFrame.new(0, handY, -1.6), Color3.fromRGB(110, 75, 45), Enum.Material.Wood)
	local head = piece(Vector3.new(0.45, 2.8, 0.55), CFrame.new(0, handY, -3.5), drill.color, drill.material)
	piece(Vector3.new(0.3, 0.6, 0.3), CFrame.new(0, handY + 1.5, -3.5) * CFrame.Angles(0, 0, 0), drill.color, drill.material)
	-- Swing trail (switched on by each client only while the pick is swinging)
	local a0 = Instance.new("Attachment")
	a0.Position = Vector3.new(0, 1.3, 0)
	a0.Parent = head
	local a1 = Instance.new("Attachment")
	a1.Position = Vector3.new(0, -1.3, 0)
	a1.Parent = head
	local trail = Instance.new("Trail")
	trail.Name = "SwingTrail"
	trail.Attachment0 = a0
	trail.Attachment1 = a1
	trail.Lifetime = 0.2
	trail.Color = ColorSequence.new(drill.color)
	trail.Transparency = NumberSequence.new(0.3, 1)
	trail.LightEmission = 0.7
	trail.Enabled = false
	trail.Parent = head
	if drill.material == Enum.Material.Neon or drill.radius > 0 then
		local light = Instance.new("PointLight")
		light.Range = 10
		light.Color = drill.color
		light.Parent = head
	end
	model.Parent = char
end

local function buildDrones(player)
	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart")
	if not root then
		return
	end
	for _, c in ipairs(char:GetChildren()) do
		if c.Name == "Drone" then
			c:Destroy()
		end
	end
	local d = data[player]
	if not d or d.Drone <= 0 then
		return
	end
	local info = Config.Drones[d.Drone]
	for i = 1, droneSlots(player) do
		local model = Instance.new("Model")
		model.Name = "Drone"
		model:SetAttribute("Slot", i)
		local sideX = i == 1 and 2.8 or -2.8
		local offset = Vector3.new(sideX, 2.6, 1.2)

		local body = Instance.new("Part")
		body.Name = "Body"
		body.Shape = Enum.PartType.Ball
		body.Size = Vector3.new(1.7, 1.7, 1.7)
		body.Color = info.color
		body.Material = Enum.Material.Metal
		body.CanCollide = false
		body.CanQuery = false
		body.CanTouch = false
		body.Massless = true
		body.CFrame = root.CFrame * CFrame.new(offset)
		local w = Instance.new("Weld")
		w.Name = "DroneWeld"
		w.Part0 = root
		w.Part1 = body
		w.C0 = CFrame.new(offset)
		w:SetAttribute("Base", offset)
		w.Parent = body
		body.Parent = model

		local function attach(name, size, cf, color, material)
			local p = Instance.new("Part")
			p.Name = name
			p.Size = size
			p.Color = color
			p.Material = material
			p.CanCollide = false
			p.CanQuery = false
			p.CanTouch = false
			p.Massless = true
			p.CFrame = body.CFrame * cf
			local pw = Instance.new("Weld")
			pw.Name = "PartWeld"
			pw.Part0 = body
			pw.Part1 = p
			pw.C0 = cf
			pw.Parent = p
			p.Parent = model
			return p
		end
		attach("Eye", Vector3.new(0.7, 0.45, 0.3), CFrame.new(0, 0.1, -0.8), Color3.fromRGB(120, 255, 255), Enum.Material.Neon)
		attach("Rotor", Vector3.new(2.6, 0.12, 0.35), CFrame.new(0, 1, 0), Color3.fromRGB(40, 40, 45), Enum.Material.Metal)
		attach("Mast", Vector3.new(0.2, 0.4, 0.2), CFrame.new(0, 0.8, 0), Color3.fromRGB(40, 40, 45), Enum.Material.Metal)
		local light = Instance.new("PointLight")
		light.Range = 12
		light.Color = info.color
		light.Parent = body
		model.PrimaryPart = body
		model.Parent = char
	end
end

local function vipTag(char)
	local head = char and char:FindFirstChild("Head")
	if not head or head:FindFirstChild("VIPTag") then
		return
	end
	local bb = Instance.new("BillboardGui")
	bb.Name = "VIPTag"
	bb.Size = UDim2.fromOffset(120, 34)
	bb.StudsOffset = Vector3.new(0, 2.6, 0)
	bb.MaxDistance = 120
	bb.Parent = head
	local l = Instance.new("TextLabel")
	l.Size = UDim2.fromScale(1, 1)
	l.BackgroundTransparency = 1
	l.Font = Enum.Font.FredokaOne
	l.TextScaled = true
	l.Text = "⭐ VIP ⭐"
	l.TextColor3 = GOLD_COLOR
	l.Parent = bb
	local s = Instance.new("UIStroke")
	s.Thickness = 2
	s.Parent = l
end

--------------------------------------------------------------------------
-- Vault
--------------------------------------------------------------------------
local vaultHP = Config.VAULT_HP
local vaultContrib = {}
local vaultOpen = false
local resetMine -- defined below

local function updateVaultLabel()
	vaultDoor:SetAttribute("HP", math.max(vaultHP, 0))
	vaultDoor:SetAttribute("MaxHP", Config.VAULT_HP)
	vaultLabel.Text = "🏆 THE VAULT 🏆\n" .. Config.fmt(math.max(vaultHP, 0)) .. " / " .. Config.fmt(Config.VAULT_HP) .. " HP\nDig it together!"
end
updateVaultLabel()

local function openVault()
	vaultOpen = true
	vaultDoor.Transparency = 0.85
	vaultDoor.CanCollide = false
	ShakeRE:FireAllClients(vaultDoor.Position, 6)
	BannerRE:FireAllClients("🏆 THE VAULT HAS BEEN OPENED! 🏆", GOLD_COLOR, "vault")
	for userId, dmg in pairs(vaultContrib) do
		local plr = Players:GetPlayerByUserId(userId)
		local d = plr and data[plr]
		if d then
			local share = math.clamp(dmg / Config.VAULT_HP, 0, 1)
			local reward = math.floor((Config.VAULT_BASE_REWARD + Config.VAULT_SHARE_REWARD * share) * multiplier(plr, d))
			d.Gold += reward
			d.VaultsOpened += 1
			markDirty(plr)
			SoldRE:FireClient(plr, reward)
		end
	end
	task.delay(25, function()
		vaultHP = Config.VAULT_HP
		vaultContrib = {}
		vaultDoor.Transparency = 0
		vaultDoor.CanCollide = true
		vaultOpen = false
		updateVaultLabel()
		resetMine()
	end)
end

local function damageVault(player, dmg)
	if vaultOpen then
		return
	end
	vaultHP -= dmg
	vaultContrib[player.UserId] = (vaultContrib[player.UserId] or 0) + dmg
	updateVaultLabel()
	if vaultHP <= 0 then
		openVault()
	end
end

--------------------------------------------------------------------------
-- Breaking blocks and collecting loot
--------------------------------------------------------------------------
local neighbours = { { 1, 0, 0 }, { -1, 0, 0 }, { 0, 1, 0 }, { 0, -1, 0 }, { 0, 0, 1 }, { 0, 0, -1 } }

-- Depth milestones: bonus gold every MILESTONE_EVERY metres (paid again after each prestige)
local function checkMilestones(player, d, before, after)
	local step = Config.MILESTONE_EVERY
	for m = (before // step + 1) * step, after, step do
		if m > 0 then
			local gold = math.floor(Config.milestoneReward(m) * multiplier(player, d))
			d.Gold += gold
			SoldRE:FireClient(player, gold)
			notify(player, "🏁 " .. m .. "m reached! +" .. Config.fmt(gold) .. " gold", "gold")
			if m >= MAXD then
				BannerRE:FireAllClients("👑 " .. player.DisplayName .. " reached the BOTTOM! 👑", Color3.fromRGB(255, 120, 220), "rebirth")
				notify(player, "👑 You can PRESTIGE now! Open the PRESTIGE menu.", "treasure")
			end
		end
	end
end

-- Lucky Finds: per-player bonus payouts that grow with prestige and the Lucky Finds perk
local function luckyChance(d)
	return 0.005 * ((d.Prestige or 0) + perk(d, "LuckyFinds"))
end

-- Locked safes: a code-cracking puzzle (see Config.SAFE_*)
local safes = {} -- [player] = { code = {..}, tries = n, value = gold, expires = t }
local function newCode()
	local c = {}
	for i = 1, Config.SAFE_LENGTH do
		c[i] = rng:NextInteger(1, Config.SAFE_DIGITS)
	end
	return c
end
local function scoreGuess(code, guess)
	local exact, near = 0, 0
	local codeLeft, guessLeft = {}, {}
	for i = 1, #code do
		if guess[i] == code[i] then
			exact += 1
		else
			codeLeft[code[i]] = (codeLeft[code[i]] or 0) + 1
			guessLeft[guess[i]] = (guessLeft[guess[i]] or 0) + 1
		end
	end
	for digit, n in pairs(guessLeft) do
		near += math.min(n, codeLeft[digit] or 0)
	end
	return exact, near
end
local function openSafe(player, d, value, pos)
	local s = safes[player]
	if s and os.clock() < s.expires then
		-- already cracking one: this one just pays out its gold
		local gold = math.floor(value * 0.5 * multiplier(player, d))
		d.Gold += gold
		queueFX(player, pos, "🔓 +" .. Config.fmt(gold), Color3.fromRGB(120, 200, 255), true)
		return
	end
	safes[player] = { code = newCode(), tries = Config.SAFE_TRIES, value = value, expires = os.clock() + Config.SAFE_SECONDS }
	SafeRE:FireClient(player, "open", Config.fmt(value), Config.SAFE_LENGTH, Config.SAFE_DIGITS, Config.SAFE_TRIES, Config.SAFE_SECONDS)
	notify(player, "🔒 You found a LOCKED SAFE! Crack the code for gold.", "treasure")
end
SafeRE.OnServerEvent:Connect(function(player, cmd, guess)
	local s = safes[player]
	local d = data[player]
	if not s or not d then
		return
	end
	if cmd == "giveup" or os.clock() > s.expires then
		safes[player] = nil
		local gold = math.floor(s.value * 0.1 * multiplier(player, d))
		d.Gold += gold
		markDirty(player)
		SafeRE:FireClient(player, "fail", table.concat(s.code, ""), Config.fmt(gold))
		return
	end
	if cmd ~= "guess" or type(guess) ~= "table" or #guess ~= Config.SAFE_LENGTH then
		return
	end
	local clean = {}
	for i = 1, Config.SAFE_LENGTH do
		local g = tonumber(guess[i])
		if not g or g < 1 or g > Config.SAFE_DIGITS or g % 1 ~= 0 then
			return
		end
		clean[i] = g
	end
	s.tries -= 1
	local exact, near = scoreGuess(s.code, clean)
	if exact == Config.SAFE_LENGTH then
		safes[player] = nil
		-- every try you had left adds 40%
		local gold = math.floor(s.value * (1 + 0.4 * s.tries) * multiplier(player, d))
		d.Gold += gold
		markDirty(player)
		SafeRE:FireClient(player, "win", table.concat(clean, ""), Config.fmt(gold), Config.SAFE_TRIES - s.tries)
		BannerRE:FireAllClients("🔓 " .. player.DisplayName .. " cracked a safe in " .. (Config.SAFE_TRIES - s.tries) .. " tries! +" .. Config.fmt(gold), GOLD_COLOR, "treasure")
	elseif s.tries <= 0 then
		safes[player] = nil
		local gold = math.floor(s.value * 0.1 * multiplier(player, d))
		d.Gold += gold
		markDirty(player)
		SafeRE:FireClient(player, "fail", table.concat(s.code, ""), Config.fmt(gold))
	else
		SafeRE:FireClient(player, "result", table.concat(clean, ""), exact, near, s.tries)
	end
end)
Players.PlayerRemoving:Connect(function(player)
	safes[player] = nil
end)

-- direct = loot goes straight to gold (nuke); fromPick = charges Super Dig
local function collect(player, d, kind, value, item, y, pos, color, direct, fromPick)
	if kind == "safe" then
		openSafe(player, d, value, pos)
	elseif kind == "treasure" then
		local gold = math.floor(value * multiplier(player, d))
		d.Gold += gold
		local isNew = not d.Treasures[item]
		d.Treasures[item] = true
		BannerRE:FireAllClients("✨ " .. player.DisplayName .. " found a " .. item .. "! ✨", GOLD_COLOR, "treasure")
		queueFX(player, pos, "+" .. Config.fmt(gold) .. " ✨", GOLD_COLOR, true)
		if isNew then
			notify(player, "📖 New treasure! +10% gold forever (" .. countKeys(d.Treasures) .. "/" .. #Config.Treasures .. ")", "treasure")
		end
	else
		if workspace:GetAttribute("HotOre") == item then
			value *= 3
		end
		if direct then
			local gold = math.floor(value * multiplier(player, d))
			d.Gold += gold
			queueFX(player, pos, "+" .. Config.fmt(gold), color, false)
		else
			local cap = capacity(player, d)
			if d.Backpack >= cap and hasPass(player, "AutoSell") then
				sell(player)
			end
			if d.Backpack < cap then
				d.Backpack += 1
				d.BackpackValue += value
				queueFX(player, pos, "+" .. Config.fmt(value), color, kind == "ore" and value >= 200)
			else
				local now = os.clock()
				if not lastFullMsg[player] or now - lastFullMsg[player] > 4 then
					lastFullMsg[player] = now
					notify(player, "🎒 Backpack full! Press SURFACE and step on SELL.", "warn")
				end
			end
		end
	end
	if kind ~= "treasure" and kind ~= "safe" and not direct and rng:NextNumber() < luckyChance(d) then
		local gold = math.floor(math.max(value * 25, (y + 1) * 10) * multiplier(player, d))
		d.Gold += gold
		queueFX(player, pos, "🍀 LUCKY +" .. Config.fmt(gold), Color3.fromRGB(120, 255, 120), true)
	end
	if fromPick then
		d.Charge = math.min(d.Charge + 1, Config.SUPER_DIG_COST)
	end
	d.BlocksDug += 1
	addXP(player, d, (kind == "ore" or kind == "treasure" or kind == "safe") and 3 or 1)
	questEvent(player, d, "blocks", 1)
	if kind == "ore" then
		questEvent(player, d, "ores", 1)
	end
	if y + 1 > d.MaxDepth then
		local before = d.MaxDepth
		d.MaxDepth = y + 1
		checkMilestones(player, d, before, d.MaxDepth)
		questEvent(player, d, "depth", d.MaxDepth)
	end
	markDirty(player)
end

local function breakBlock(player, p, direct, fromPick)
	local x, y, z = p:GetAttribute("X"), p:GetAttribute("Y"), p:GetAttribute("Z")
	local kind, value, item = p:GetAttribute("Kind"), p:GetAttribute("Value"), p.Name
	local pos, color = p.Position, p.Color
	blocks[key(x, y, z)] = nil
	p:Destroy()
	for _, n in ipairs(neighbours) do
		spawnBlock(x + n[1], y + n[2], z + n[3])
	end
	local d = player and data[player]
	if d then
		collect(player, d, kind, value, item, y, pos, color, direct, fromPick)
	end
end

local function damageBlock(player, p, dmg, direct, fromPick)
	if not p.Parent then
		return
	end
	local hp = (p:GetAttribute("HP") or 1) - dmg
	if hp > 0 then
		p:SetAttribute("HP", hp)
	else
		breakBlock(player, p, direct, fromPick)
	end
end

local function explode(player, pos, radius, damage, direct)
	local ex = Instance.new("Explosion")
	ex.Position = pos
	ex.BlastRadius = radius * B
	ex.BlastPressure = 0
	ex.DestroyJointRadiusPercent = 0
	ex.ExplosionType = Enum.ExplosionType.NoCraters
	ex.Parent = workspace
	ShakeRE:FireAllClients(pos, radius)
	local cx, cy, cz = blockCoords(pos)
	local r = math.ceil(radius)
	for dy = -r, r do
		for dx = -r, r do
			for dz = -r, r do
				if dx * dx + dy * dy + dz * dz <= radius * radius then
					local p = forceBlockAt(cx + dx, cy + dy, cz + dz)
					if p then
						damageBlock(player, p, damage, direct, false)
					end
				end
			end
		end
	end
	if math.abs(pos.Y - vaultDoor.Position.Y) <= radius * B + 4 then
		damageVault(player, damage * 3)
	end
end

function resetMine()
	MineFolder:ClearAllChildren()
	generated = {}
	blocks = {}
	for x = 0, N - 1 do
		for z = 0, N - 1 do
			spawnBlock(x, 0, z)
		end
	end
	for _, plr in ipairs(Players:GetPlayers()) do
		local char = plr.Character
		if char and char.PrimaryPart and char.PrimaryPart.Position.Y < TOP - 2 then
			surfacePlayer(plr, false)
		end
	end
	workspace:SetAttribute("NextReset", workspace:GetServerTimeNow() + Config.MINE_RESET_SECONDS)
	NotifyRE:FireAllClients("⛏️ The mine has been reset! Fresh ores everywhere!", "info")
end

--------------------------------------------------------------------------
-- Way 1: pickaxe
--------------------------------------------------------------------------
MineRE.OnServerEvent:Connect(function(player, target)
	local d = data[player]
	if not d or typeof(target) ~= "Instance" or not target:IsA("BasePart") then
		return
	end
	local isVault = target == vaultDoor
	if not isVault and target.Parent ~= MineFolder then
		return
	end
	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart")
	if not root then
		return
	end
	local drill = Config.Drills[d.Drill]
	local interval = digInterval(player, d)
	local now = os.clock()
	if lastHit[player] and now - lastHit[player] < interval * 0.8 then
		return
	end
	lastHit[player] = now
	SwingRE:FireAllClients(player, interval)

	if isVault then
		if math.abs(root.Position.Y - vaultDoor.Position.Y) <= 16 then
			damageVault(player, drill.damage)
		end
		return
	end
	if (root.Position - target.Position).Magnitude > Config.REACH + 4 then
		return
	end

	if drill.radius > 0 then
		local x, y, z = target:GetAttribute("X"), target:GetAttribute("Y"), target:GetAttribute("Z")
		local r = drill.radius
		local hits = {}
		for dx = -r, r do
			for dy = -r, r do
				for dz = -r, r do
					if inBounds(x + dx, y + dy, z + dz) then
						local p = blocks[key(x + dx, y + dy, z + dz)]
						if p then
							table.insert(hits, p)
						end
					end
				end
			end
		end
		for _, p in ipairs(hits) do
			damageBlock(player, p, drill.damage, false, true)
		end
	else
		damageBlock(player, target, drill.damage, false, true)
	end
end)

--------------------------------------------------------------------------
-- Way 2: dynamite
-- True if this spot is solid rock (a block or still-hidden rock), so dynamite
-- can never fall through the inside of the mine.
local function insideRock(pos)
	local x, y, z = blockCoords(pos)
	if not inBounds(x, y, z) then
		return false
	end
	local k = key(x, y, z)
	return blocks[k] ~= nil or not generated[k]
end

-- Start the throw in front of the player, but never inside a wall
local function safeThrowStart(root, dir)
	local want = root.Position + dir * 3 + Vector3.new(0, 1.5, 0)
	local rp = RaycastParams.new()
	rp.FilterType = Enum.RaycastFilterType.Include
	rp.FilterDescendantsInstances = { MineFolder, World }
	local offset = want - root.Position
	local hit = workspace:Raycast(root.Position, offset, rp)
	if hit then
		return hit.Position - offset.Unit
	end
	return want
end
--------------------------------------------------------------------------
ThrowRE.OnServerEvent:Connect(function(player, dir)
	local d = data[player]
	if not d or typeof(dir) ~= "Vector3" then
		return
	end
	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart")
	if not root then
		return
	end
	if d.TNT <= 0 then
		notify(player, "💣 No dynamite! Buy more in the SHOP.", "warn")
		return
	end
	local now = os.clock()
	if lastThrow[player] and now - lastThrow[player] < 0.7 then
		return
	end
	lastThrow[player] = now
	dir = dir.Magnitude > 0.01 and dir.Unit or Vector3.new(0, -1, 0)
	d.TNT -= 1
	markDirty(player)
	questEvent(player, d, "tnt", 1)

	local tnt = Instance.new("Part")
	tnt.Name = "TNT"
	tnt.Size = Vector3.new(1.2, 1.8, 1.2)
	tnt.Color = Color3.fromRGB(210, 40, 40)
	tnt.Material = Enum.Material.SmoothPlastic
	tnt.CanQuery = false
	tnt.CFrame = CFrame.new(safeThrowStart(root, dir))
	local fuse = Instance.new("Part")
	fuse.Size = Vector3.new(0.25, 0.6, 0.25)
	fuse.Color = Color3.fromRGB(255, 220, 80)
	fuse.Material = Enum.Material.Neon
	fuse.CanCollide = false
	fuse.CanQuery = false
	fuse.Massless = true
	fuse.CFrame = tnt.CFrame * CFrame.new(0, 1.2, 0)
	local w = Instance.new("WeldConstraint")
	w.Part0 = tnt
	w.Part1 = fuse
	w.Parent = tnt
	local sp = Instance.new("Sparkles")
	sp.SparkleColor = Color3.fromRGB(255, 200, 80)
	sp.Parent = fuse
	fuse.Parent = tnt
	tnt.Parent = workspace
	tnt:SetNetworkOwner(nil)
	tnt.AssemblyLinearVelocity = dir * 55 + Vector3.new(0, 20, 0)
	tnt.AssemblyAngularVelocity = Vector3.new(rng:NextNumber(-8, 8), rng:NextNumber(-8, 8), rng:NextNumber(-8, 8))

	task.spawn(function()
		for i = 1, 40 do
			if not tnt.Parent then
				return
			end
			-- stop the dynamite the moment it hits solid rock
			if insideRock(tnt.Position) then
				break
			end
			if i % 4 == 0 then
				tnt.Color = (i / 4) % 2 == 0 and Color3.new(1, 1, 1) or Color3.fromRGB(210, 40, 40)
			end
			task.wait(Config.TNT.fuse / 40)
		end
		if tnt.Parent then
			local pos = tnt.Position
			tnt:Destroy()
			explode(player, pos, Config.TNT.radius, Config.TNT.damage, false)
		end
	end)
end)

--------------------------------------------------------------------------
-- Way 3: Super Dig (charged by pickaxe digging)
--------------------------------------------------------------------------
SuperDigRE.OnServerEvent:Connect(function(player)
	local d = data[player]
	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart")
	if not d or not root then
		return
	end
	if d.Charge < Config.SUPER_DIG_COST then
		notify(player, "⚡ Super Dig is charging: dig more blocks!", "warn")
		return
	end
	local cx, cy, cz = blockCoords(root.Position - Vector3.new(0, 3.5, 0))
	if cx < 0 or cx >= N or cz < 0 or cz >= N or cy < 0 or cy >= MAXD then
		notify(player, "⚡ Stand inside the mine to Super Dig!", "warn")
		return
	end
	d.Charge = 0
	markDirty(player)
	questEvent(player, d, "super", 1)
	SuperDigRE:FireAllClients(root.Position, Config.SUPER_DIG_DEPTH * B)
	ShakeRE:FireAllClients(root.Position, 2)
	task.spawn(function()
		for layer = 0, Config.SUPER_DIG_DEPTH - 1 do
			for dx = -1, 1 do
				for dz = -1, 1 do
					local p = forceBlockAt(cx + dx, cy + layer, cz + dz)
					if p then
						breakBlock(player, p, false, false)
					end
				end
			end
			task.wait(0.04)
		end
	end)
end)

--------------------------------------------------------------------------
-- Way 4: drones dig near you by themselves
--------------------------------------------------------------------------
local function nearbyBlocks(pos, maxDist)
	local cx, cy, cz = blockCoords(pos)
	local found = {}
	local r = math.ceil(maxDist / B)
	for dy = -r, r do
		for dx = -r, r do
			for dz = -r, r do
				if inBounds(cx + dx, cy + dy, cz + dz) then
					local p = blocks[key(cx + dx, cy + dy, cz + dz)]
					if p then
						local dist = (p.Position - pos).Magnitude
						if dist <= maxDist then
							table.insert(found, { p, dist })
						end
					end
				end
			end
		end
	end
	table.sort(found, function(a, b)
		return a[2] < b[2]
	end)
	return found
end

task.spawn(function()
	while true do
		local dt = task.wait(0.1)
		for player, d in pairs(data) do
			if d.Drone > 0 then
				local char = player.Character
				local root = char and char:FindFirstChild("HumanoidRootPart")
				if root then
					local info = Config.Drones[d.Drone]
					local timers = droneTimers[player]
					if not timers then
						timers = {}
						droneTimers[player] = timers
					end
					local list = nil
					for slot = 1, droneSlots(player) do
						timers[slot] = (timers[slot] or 0) + dt
						if timers[slot] >= info.interval then
							timers[slot] = 0
							list = list or nearbyBlocks(root.Position, 18)
							local body
							for _, m in ipairs(char:GetChildren()) do
								if m.Name == "Drone" and m:GetAttribute("Slot") == slot then
									body = m.PrimaryPart
								end
							end
							local pick = list[slot] or list[1]
							if pick and pick[1].Parent then
								ZapRE:FireAllClients(body, pick[1].Position, info.color)
								damageBlock(player, pick[1], info.damage, false, false)
							elseif not vaultOpen and math.abs(root.Position.Y - vaultDoor.Position.Y) < 16 then
								ZapRE:FireAllClients(body, root.Position - Vector3.new(0, 3, 0), info.color)
								damageVault(player, info.damage)
							end
						end
					end
				end
			end
		end
	end
end)

--------------------------------------------------------------------------
-- Selling, surface, shop, rebirth, codes
--------------------------------------------------------------------------
sellPad.Touched:Connect(function(hit)
	local plr = Players:GetPlayerFromCharacter(hit.Parent)
	if not plr then
		return
	end
	local now = os.clock()
	if lastSell[plr] and now - lastSell[plr] < 1 then
		return
	end
	lastSell[plr] = now
	sell(plr)
end)

SurfaceRE.OnServerEvent:Connect(function(player)
	local now = os.clock()
	if lastSurface[player] and now - lastSurface[player] < 2 then
		return
	end
	lastSurface[player] = now
	surfacePlayer(player, true)
end)

BuyRE.OnServerEvent:Connect(function(player, kind, index)
	local d = data[player]
	if not d then
		return
	end
	if kind == "TNT" then
		local price = Config.tntPrice(d.MaxDepth) * Config.TNT.packSize
		if d.Gold < price then
			notify(player, "Not enough gold!", "warn")
			return
		end
		d.Gold -= price
		d.TNT += Config.TNT.packSize
		markDirty(player)
		questEvent(player, d, "buy", 1)
		notify(player, "💣 +" .. Config.TNT.packSize .. " dynamite! Press E to throw.", "gold")
		return
	end
	if type(index) ~= "number" then
		return
	end
	local list, field
	if kind == "Drill" then
		list, field = Config.Drills, "Drill"
	elseif kind == "Pack" then
		list, field = Config.Packs, "Pack"
	elseif kind == "Drone" then
		list, field = Config.Drones, "Drone"
	else
		return
	end
	local item = list[index]
	if not item or index <= d[field] then
		return
	end
	if d.Gold < item.price then
		notify(player, "Not enough gold!", "warn")
		return
	end
	d.Gold -= item.price
	d[field] = index
	markDirty(player)
	questEvent(player, d, "buy", 1)
	notify(player, "✅ You got the " .. item.name .. "!", "gold")
	if kind == "Drill" and player.Character then
		buildPickaxe(player.Character, d.Drill)
	elseif kind == "Drone" then
		buildDrones(player)
	end
end)

RebirthRE.OnServerEvent:Connect(function(player)
	local d = data[player]
	if not d then
		return
	end
	local cost = Config.rebirthCost(d.Rebirths)
	if d.Gold < cost then
		notify(player, "You need " .. Config.fmt(cost) .. " gold to rebirth.", "warn")
		return
	end
	d.Gold = 0
	d.Drill = startDrill(d)
	d.Pack = startPack(d)
	d.Backpack = 0
	d.BackpackValue = 0
	d.Rebirths += 1
	d.TNT += 5 * perk(d, "TNTStart")
	markDirty(player)
	surfacePlayer(player, false)
	if player.Character then
		buildPickaxe(player.Character, d.Drill)
	end
	BannerRE:FireAllClients("🌟 " .. player.DisplayName .. " reached REBIRTH " .. d.Rebirths .. "! 🌟", Color3.fromRGB(200, 150, 255), "rebirth")
end)

RedeemRF.OnServerInvoke = function(player, text)
	local d = data[player]
	if not d or type(text) ~= "string" then
		return "Try again in a moment."
	end
	local code = string.upper((text:gsub("%s", "")))
	local reward = Config.Codes[code]
	if not reward then
		return "❌ That code doesn't exist."
	end
	if d.Codes[code] then
		return "You already used this code."
	end
	d.Codes[code] = true
	d.Gold += reward.gold
	markDirty(player)
	SoldRE:FireClient(player, reward.gold)
	return "✅ +" .. Config.fmt(reward.gold) .. " gold!"
end

--------------------------------------------------------------------------
-- Robux: game passes and developer products
--------------------------------------------------------------------------
local passById, productById = {}, {}
for _, gp in ipairs(Config.GamePasses) do
	if gp.id > 0 then
		passById[gp.id] = gp
	end
end
for _, pr in ipairs(Config.Products) do
	if pr.id > 0 then
		productById[pr.id] = pr
	end
end

local function applyPass(player, gp)
	player:SetAttribute("Pass_" .. gp.key, true)
	if gp.key == "VIP" and player.Character then
		vipTag(player.Character)
	elseif gp.key == "ExtraDrone" then
		buildDrones(player)
	end
	markDirty(player)
end

MarketplaceService.PromptGamePassPurchaseFinished:Connect(function(player, passId, purchased)
	local gp = passById[passId]
	if purchased and gp then
		applyPass(player, gp)
		BannerRE:FireClient(player, "🎉 " .. gp.name .. " unlocked! Thank you! 🎉", GOLD_COLOR, "treasure")
	end
end)

local function nuke(player)
	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart")
	local pos
	if root and math.abs(root.Position.X) < HALF and math.abs(root.Position.Z) < HALF and root.Position.Y < TOP + 6 then
		pos = root.Position - Vector3.new(0, 8, 0)
	else
		pos = Vector3.new(0, TOP - 4 * B, 0)
	end
	BannerRE:FireAllClients("☢️ " .. player.DisplayName .. " launched a MEGA NUKE! ☢️", Color3.fromRGB(120, 255, 90), "nuke")
	task.delay(1.5, function()
		explode(player, pos, Config.NUKE_RADIUS, 1e9, true)
		for p, dd in pairs(data) do
			if p ~= player then
				local bonus = math.floor(500 * multiplier(p, dd))
				dd.Gold += bonus
				markDirty(p)
				notify(p, "☢️ Nuke bonus from " .. player.DisplayName .. ": +" .. Config.fmt(bonus) .. " gold!", "gold")
			end
		end
	end)
end

local function grantProduct(player, d, k)
	if k == "Gold1" or k == "Gold2" then
		local nextPrice = Config.Drills[math.min(d.Drill + 1, #Config.Drills)].price
		local amount = k == "Gold1" and math.max(500, nextPrice * 0.3) or math.max(5000, nextPrice * 1.2)
		amount = math.floor(amount)
		d.Gold += amount
		SoldRE:FireClient(player, amount)
	elseif k == "TNT10" then
		d.TNT += 10
		notify(player, "💣 +10 dynamite! Press E to throw.", "gold")
	elseif k == "Luck" then
		local now = workspace:GetServerTimeNow()
		local current = math.max(workspace:GetAttribute("LuckUntil") or 0, now)
		workspace:SetAttribute("LuckUntil", current + Config.LUCK_MINUTES * 60)
		BannerRE:FireAllClients("🍀 " .. player.DisplayName .. " turned on SERVER LUCK x3! 🍀", Color3.fromRGB(110, 255, 120), "treasure")
	elseif k == "Nuke" then
		nuke(player)
	end
	markDirty(player)
end

MarketplaceService.ProcessReceipt = function(info)
	local player = Players:GetPlayerByUserId(info.PlayerId)
	local d = player and data[player]
	local product = productById[info.ProductId]
	if not d or not product then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
	if table.find(d.Receipts, info.PurchaseId) then
		return Enum.ProductPurchaseDecision.PurchaseGranted
	end
	grantProduct(player, d, product.key)
	table.insert(d.Receipts, info.PurchaseId)
	while #d.Receipts > 50 do
		table.remove(d.Receipts, 1)
	end
	saveData(player)
	return Enum.ProductPurchaseDecision.PurchaseGranted
end

--------------------------------------------------------------------------
-- Join / leave
--------------------------------------------------------------------------
local function onCharacter(player, char)
	local root = char:WaitForChild("HumanoidRootPart", 10)
	char:WaitForChild("Humanoid", 10)
	task.wait(0.2)
	if not root or not char.Parent then
		return
	end
	local light = Instance.new("PointLight")
	light.Name = "MinerLamp"
	light.Range = 36
	light.Brightness = 1.6
	light.Color = Color3.fromRGB(255, 235, 200)
	light.Parent = root
	local d = data[player]
	buildPickaxe(char, d and d.Drill or 1)
	buildDrones(player)
	if hasPass(player, "VIP") then
		vipTag(char)
	end
end

-- Free gift chest
local function claimGift(player)
	local d = data[player]
	if not d then
		return
	end
	local now = os.time()
	local waitLeft = d.LastGift + Config.GIFT_MINUTES * 60 - now
	if waitLeft > 0 then
		notify(player, string.format("🎁 Next free gift in %d:%02d", waitLeft // 60, waitLeft % 60), "warn")
		return
	end
	d.LastGift = now
	local gold = math.floor(Config.giftReward(d.Level, d.Rebirths) * multiplier(player, d))
	d.Gold += gold
	local tnt = 2
	d.TNT += tnt
	ClaimedRE:FireClient(player, "🎁 FREE GIFT CLAIMED!", "+" .. Config.fmt(gold) .. " gold  •  +" .. tnt .. " 💣", "gift")
	SoldRE:FireClient(player, gold)
	addXP(player, d, 15)
	markDirty(player)
end
giftPrompt.Triggered:Connect(claimGift)
GiftRE.OnServerEvent:Connect(claimGift)

local function onPlayerAdded(player)
	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	local g = Instance.new("StringValue")
	g.Name = "Gold"
	g.Parent = ls
	local dep = Instance.new("IntValue")
	dep.Name = "Depth"
	dep.Parent = ls
	local rb = Instance.new("IntValue")
	rb.Name = "Rebirths"
	local pv = Instance.new("IntValue")
	pv.Name = "Prestige"
	pv.Parent = ls
	rb.Parent = ls
	ls.Parent = player

	local d, ok = loadData(player)
	if not player.Parent then
		return
	end
	data[player] = d
	canSave[player] = ok
	sync(player)

	for _, gp in ipairs(Config.GamePasses) do
		if gp.id > 0 then
			task.spawn(function()
				local owns = false
				pcall(function()
					owns = MarketplaceService:UserOwnsGamePassAsync(player.UserId, gp.id)
				end)
				if owns and player.Parent then
					applyPass(player, gp)
				end
			end)
		end
	end

	player.CharacterAdded:Connect(function(char)
		onCharacter(player, char)
	end)
	if player.Character then
		task.spawn(onCharacter, player, player.Character)
	end

	task.delay(4, function()
		if not data[player] then
			return
		end
		notify(player, "⛏️ Hold click / hold your finger on a block to dig!", "info")
		local now = os.time()
		if now - d.LastDaily >= Config.DAILY_HOURS * 3600 then
			d.LastDaily = now
			local reward = math.floor((100 + Config.Drills[d.Drill].price * 0.1) * multiplier(player, d))
			d.Gold += reward
			markDirty(player)
			BannerRE:FireClient(player, "🎁 DAILY REWARD: +" .. Config.fmt(reward) .. " gold!", GOLD_COLOR, "treasure")
			SoldRE:FireClient(player, reward)
		end
	end)
end

Players.PlayerAdded:Connect(onPlayerAdded)
for _, p in ipairs(Players:GetPlayers()) do
	task.spawn(onPlayerAdded, p)
end

Players.PlayerRemoving:Connect(function(player)
	saveData(player)
	data[player] = nil
	canSave[player] = nil
	for _, t in ipairs({ lastHit, lastFullMsg, lastSell, lastSurface, lastThrow, droneTimers, dirty, fxQueue }) do
		t[player] = nil
	end
end)

game:BindToClose(function()
	for _, p in ipairs(Players:GetPlayers()) do
		saveData(p)
	end
end)

task.spawn(function()
	while true do
		task.wait(90)
		for _, p in ipairs(Players:GetPlayers()) do
			saveData(p)
		end
	end
end)

--------------------------------------------------------------------------
-- Events: mine reset and Hot Ore
--------------------------------------------------------------------------
resetMine()
task.spawn(function()
	while true do
		task.wait(1)
		local nextReset = workspace:GetAttribute("NextReset") or 0
		if not vaultOpen and workspace:GetServerTimeNow() >= nextReset then
			resetMine()
		end
	end
end)

task.spawn(function()
	while true do
		local ore = Config.Ores[rng:NextInteger(1, #Config.Ores)]
		workspace:SetAttribute("HotOre", ore.name)
		workspace:SetAttribute("HotOreUntil", workspace:GetServerTimeNow() + Config.HOT_ORE_SECONDS)
		BannerRE:FireAllClients("🔥 HOT ORE: " .. ore.name .. " sells x3 for 5 minutes! 🔥", Color3.fromRGB(255, 140, 50), "info")
		task.wait(Config.HOT_ORE_SECONDS)
	end
end)

--------------------------------------------------------------------------
-- Prestige: reach the bottom, then restart with permanent bonuses
--------------------------------------------------------------------------
PrestigeRE.OnServerEvent:Connect(function(player)
	local d = data[player]
	if not d then
		return
	end
	if d.MaxDepth < MAXD then
		notify(player, "👑 Reach " .. MAXD .. "m to prestige! (best " .. d.MaxDepth .. "m)", "warn")
		return
	end
	local tokens = Config.prestigeTokens(d.Rebirths)
	d.Prestige += 1
	d.Tokens += tokens
	d.Gold = 0
	d.Rebirths = 0
	d.MaxDepth = 0
	d.Backpack = 0
	d.BackpackValue = 0
	d.Charge = 0
	d.Drill = startDrill(d)
	d.Pack = startPack(d)
	if perk(d, "KeepDrone") == 0 then
		d.Drone = 0
	end
	d.TNT = math.max(d.TNT, Config.TNT.starter) + 5 * perk(d, "TNTStart")
	markDirty(player)
	surfacePlayer(player, false)
	if player.Character then
		buildPickaxe(player.Character, d.Drill)
	end
	buildDrones(player)
	task.spawn(saveData, player)
	BannerRE:FireAllClients("👑 " .. player.DisplayName .. " reached PRESTIGE " .. d.Prestige .. "! 👑", Color3.fromRGB(255, 120, 220), "vault")
	notify(player, "💎 +" .. tokens .. " Prestige Tokens! Spend them in the PRESTIGE menu.", "gold")
end)

PerkRE.OnServerEvent:Connect(function(player, k)
	local d = data[player]
	if not d or type(k) ~= "string" then
		return
	end
	local pk
	for _, p in ipairs(Config.PrestigePerks) do
		if p.key == k then
			pk = p
		end
	end
	if not pk then
		return
	end
	local level = perk(d, k)
	if level >= pk.max then
		notify(player, "That perk is maxed!", "warn")
		return
	end
	local cost = Config.perkCost(pk, level)
	if d.Tokens < cost then
		notify(player, "💎 You need " .. cost .. " Prestige Tokens.", "warn")
		return
	end
	d.Tokens -= cost
	d.Perks[k] = level + 1
	if k == "StartPick" and d.Drill < startDrill(d) then
		d.Drill = startDrill(d)
		if player.Character then
			buildPickaxe(player.Character, d.Drill)
		end
	elseif k == "StartBag" and d.Pack < startPack(d) then
		d.Pack = startPack(d)
	end
	markDirty(player)
	notify(player, "✅ " .. pk.name .. " is now level " .. (level + 1) .. "!", "gold")
end)

--------------------------------------------------------------------------
-- Global leaderboards at spawn (they fill in once the game is published)
--------------------------------------------------------------------------
local function makeBoard(title, x, color, storeName)
	local part = makePart(World, {
		Name = "Leaderboard",
		Size = Vector3.new(22, 26, 1),
		Position = Vector3.new(x, TOP + 14, HALF + 72),
		Color = Color3.fromRGB(45, 35, 30),
		Material = Enum.Material.Wood,
	})
	local sg = Instance.new("SurfaceGui")
	sg.Face = Enum.NormalId.Front
	sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	sg.PixelsPerStud = 20
	sg.Parent = part
	local layout = Instance.new("UIListLayout")
	layout.Padding = UDim.new(0, 4)
	layout.Parent = sg
	local function line(text, h, c)
		local l = Instance.new("TextLabel")
		l.Size = UDim2.new(1, 0, 0, h)
		l.BackgroundTransparency = 1
		l.Font = Enum.Font.FredokaOne
		l.TextScaled = true
		l.TextColor3 = c or Color3.new(1, 1, 1)
		l.Text = text
		l.Parent = sg
		local s = Instance.new("UIStroke")
		s.Thickness = 2
		s.Parent = l
		return l
	end
	line(title, 60, color)
	local front = {}
	for i = 1, 10 do
		front[i] = line("", 40)
		front[i].LayoutOrder = i
	end
	-- copy the board onto the back too, so it reads from both sides
	local sg2 = sg:Clone()
	sg2.Face = Enum.NormalId.Back
	sg2.Parent = part
	local back = {}
	for _, l in ipairs(sg2:GetChildren()) do
		if l:IsA("TextLabel") and l.LayoutOrder > 0 then
			back[l.LayoutOrder] = l
		end
	end
	local rows = {}
	for i = 1, 10 do
		rows[i] = setmetatable({}, {
			__newindex = function(_, k, v)
				front[i][k] = v
				if back[i] then
					back[i][k] = v
				end
			end,
		})
	end
	local ods
	pcall(function()
		ods = DataStoreService:GetOrderedDataStore(storeName)
	end)
	return { store = ods, rows = rows }
end

local prestigeBoard = makeBoard("👑 TOP PRESTIGE", 14, Color3.fromRGB(255, 140, 230), "DTV_Prestige_v1")
local richBoard = makeBoard("💰 MOST GOLD EARNED", -14, GOLD_COLOR, "DTV_Earned_v1")

local nameCache = {}
local function nameOf(userId)
	if not nameCache[userId] then
		local ok, n = pcall(function()
			return Players:GetNameFromUserIdAsync(userId)
		end)
		nameCache[userId] = ok and n or "Player"
	end
	return nameCache[userId]
end

local function refreshBoard(board, score, show)
	if not board.store then
		board.rows[1].Text = "Publish the game to see top players!"
		return
	end
	for _, p in ipairs(Players:GetPlayers()) do
		local d = data[p]
		if d and canSave[p] then
			pcall(function()
				board.store:SetAsync("u" .. p.UserId, math.floor(score(d)))
			end)
		end
	end
	local ok, pages = pcall(function()
		return board.store:GetSortedAsync(false, 10)
	end)
	if not ok then
		board.rows[1].Text = "Loads in the live game"
		return
	end
	for i, entry in ipairs(pages:GetCurrentPage()) do
		local id = tonumber(string.sub(entry.key, 2)) or 0
		board.rows[i].Text = i .. ". " .. nameOf(id) .. "  -  " .. show(entry.value)
	end
end

task.spawn(function()
	while true do
		refreshBoard(prestigeBoard, function(d)
			return d.Prestige * 1000 + d.MaxDepth
		end, function(v)
			return "👑 " .. (v // 1000) .. "  •  " .. (v % 1000) .. "m"
		end)
		refreshBoard(richBoard, function(d)
			return d.TotalEarned
		end, Config.fmt)
		task.wait(120)
	end
end)

--------------------------------------------------------------------------
-- Growth: invite rewards and a gold bonus for playing with friends
--------------------------------------------------------------------------
local INVITE_REWARD = 1000

local function giveBonus(player, amount, why)
	local d = data[player]
	if not d then
		return
	end
	local gold = math.floor(amount * multiplier(player, d))
	d.Gold += gold
	markDirty(player)
	SoldRE:FireClient(player, gold)
	notify(player, "🤝 " .. why .. " +" .. Config.fmt(gold) .. " gold!", "gold")
end

-- A player who joins from a friend's invite gets a one-time reward, and so does the inviter if they're here
Players.PlayerAdded:Connect(function(player)
	task.delay(6, function()
		local d = data[player]
		if not d or d.InvitedBonus then
			return
		end
		local ok, joinData = pcall(function()
			return player:GetJoinData()
		end)
		local ref = ok and joinData and joinData.ReferredByPlayerId or 0
		if ref and ref > 0 and ref ~= player.UserId then
			d.InvitedBonus = true
			giveBonus(player, INVITE_REWARD, "Thanks for joining from an invite!")
			local inviter = Players:GetPlayerByUserId(ref)
			if inviter then
				giveBonus(inviter, INVITE_REWARD, player.DisplayName .. " joined from your invite!")
			end
		end
	end)
end)

-- +10% gold for each friend in the same server (up to 3)
local friendCache = {}
local function areFriends(a, b)
	local k = math.min(a.UserId, b.UserId) .. "_" .. math.max(a.UserId, b.UserId)
	if friendCache[k] == nil then
		local ok, result = pcall(function()
			return a:IsFriendsWith(b.UserId)
		end)
		friendCache[k] = ok and result or false
	end
	return friendCache[k]
end

task.spawn(function()
	while true do
		local list = Players:GetPlayers()
		for _, p in ipairs(list) do
			local n = 0
			for _, q in ipairs(list) do
				if q ~= p and areFriends(p, q) then
					n += 1
				end
			end
			n = math.min(n, 3)
			if (p:GetAttribute("FriendsHere") or 0) ~= n then
				p:SetAttribute("FriendsHere", n)
				markDirty(p)
				if n > 0 then
					notify(p, "👥 Playing with friends: +" .. n * 10 .. "% gold!", "gold")
				end
			end
		end
		task.wait(20)
	end
end)

--------------------------------------------------------------------------
-- Sister game: trips to Vaultbreakers, and a welcome bonus for players coming from it
--------------------------------------------------------------------------
local TeleportService = game:GetService("TeleportService")
local VAULTBREAKERS_PLACE = 98578764390774
local GoVBRE = makeRemote("GoVaultbreakers")

GoVBRE.OnServerEvent:Connect(function(player)
	saveData(player)
	local opts = Instance.new("TeleportOptions")
	opts:SetTeleportData({ from = "DigToTheVault" })
	local ok, err = pcall(function()
		TeleportService:TeleportAsync(VAULTBREAKERS_PLACE, { player }, opts)
	end)
	if not ok then
		warn("Teleport to Vaultbreakers failed:", err)
		notify(player, "Couldn't open Vaultbreakers right now. Try again soon.", "warn")
	end
end)

Players.PlayerAdded:Connect(function(player)
	task.delay(7, function()
		local d = data[player]
		if not d or d.SisterBonus then
			return
		end
		local ok, joinData = pcall(function()
			return player:GetJoinData()
		end)
		local td = ok and joinData and joinData.TeleportData
		if type(td) == "table" and td.from == "Vaultbreakers" then
			d.SisterBonus = true
			giveBonus(player, 500, "Welcome from Vaultbreakers!")
		end
	end)
end)

---------------------------------------------------------------------
-- ADMIN POWERS (owner only): open with the red ADMIN button or chat ;commands
---------------------------------------------------------------------
task.spawn(function()
	local FIELDS = { "Gold", "TNT", "Tokens", "Rebirths", "Prestige", "Drill", "Pack", "Drone" }
	local ADAPTER = { game = "Dig to the Vault", stats = FIELDS, items = {} }
	function ADAPTER.get(p, s)
		local d = data[p]
		return d and tonumber(d[s]) or 0
	end
	local function clampField(s, n)
		n = math.max(0, math.floor(n))
		if s == "Drill" then n = math.clamp(n, 1, #Config.Drills) end
		if s == "Pack" then n = math.clamp(n, 1, #Config.Packs) end
		if s == "Drone" then n = math.clamp(n, 0, #Config.Drones) end
		return n
	end
	function ADAPTER.set(p, s, n)
		local d = data[p]
		if not d then return end
		d[s] = clampField(s, n)
		if s == "Gold" then p:SetAttribute("LastGold", d.Gold) end -- admin gold doesn't count as "earned"
		sync(p)
		markDirty(p)
	end
	function ADAPTER.resetAll(p)
		local d = data[p]
		if not d then return end
		for k, v in pairs(DEFAULT) do
			d[k] = type(v) == "table" and {} or v
		end
		p:SetAttribute("LastGold", d.Gold)
		sync(p)
		markDirty(p)
	end
	if store then
		ADAPTER.offline = { store = store, key = function(id) return "u" .. id end, set = function(d, s, n) d[s] = clampField(s, n) end }
	end

	-------------------------------------------------------------- shared admin core
	-- Only the game owner (and admins the owner adds) can use any of this.
	-- Every command is checked here on the server by UserId, so nobody can unlock it from their own device.
	local OWNER_ID = 2554475170 -- Drexsterdreboy

	local A_Players = game:GetService("Players")
	local A_Replicated = game:GetService("ReplicatedStorage")
	local A_DataStores = game:GetService("DataStoreService")
	local A_Run = game:GetService("RunService")

	local adminStore
	pcall(function() adminStore = A_DataStores:GetDataStore("AdminList_v1") end)
	local extraAdmins = {} -- [userId] = name
	if adminStore then
		local ok, saved = pcall(function() return adminStore:GetAsync("admins") end)
		if ok and type(saved) == "table" then
			for id, name in pairs(saved) do extraAdmins[tonumber(id)] = name end
		end
	end
	local function saveAdmins()
		if not adminStore then return end
		local t = {}
		for id, name in pairs(extraAdmins) do t[tostring(id)] = name end
		pcall(function() adminStore:SetAsync("admins", t) end)
	end

	local function isOwner(p) return p.UserId == OWNER_ID or (game.CreatorType == Enum.CreatorType.User and p.UserId == game.CreatorId) end
	local function isAdmin(p) return isOwner(p) or extraAdmins[p.UserId] ~= nil end

	local cmdRemote = Instance.new("RemoteFunction")
	cmdRemote.Name = "AdminCmd"
	cmdRemote.Parent = A_Replicated
	local msgRemote = Instance.new("RemoteEvent")
	msgRemote.Name = "AdminMsg"
	msgRemote.Parent = A_Replicated

	local function markAdmin(p)
		p:SetAttribute("IsAdmin", isAdmin(p) or nil)
		p:SetAttribute("IsOwner", isOwner(p) or nil)
	end
	A_Players.PlayerAdded:Connect(markAdmin)
	for _, p in ipairs(A_Players:GetPlayers()) do markAdmin(p) end

	------------------------------------------------------------ helpers
	local function humOf(p) return p.Character and p.Character:FindFirstChildOfClass("Humanoid") end
	local function rootOf(p) return p.Character and p.Character:FindFirstChild("HumanoidRootPart") end

	-- "me", "all", "others" or the start of a name / display name
	local function findPlayers(caller, who)
		who = tostring(who or "me"):lower()
		local list = {}
		if who == "me" or who == "" then return { caller } end
		for _, p in ipairs(A_Players:GetPlayers()) do
			if who == "all" or (who == "others" and p ~= caller)
				or p.Name:lower():sub(1, #who) == who or p.DisplayName:lower():sub(1, #who) == who then
				table.insert(list, p)
			end
		end
		return list
	end

	-- God mode: huge health that refills, plus an invisible force field (blocks explosions)
	local gods = {}
	local function applyGod(p)
		local hum, char = humOf(p), p.Character
		if not hum or not char then return end
		if hum.MaxHealth < 1e9 then hum.MaxHealth = 1e9 end
		if hum.Health < hum.MaxHealth then hum.Health = hum.MaxHealth end
		if not char:FindFirstChild("AdminGodField") then
			local ff = Instance.new("ForceField")
			ff.Name = "AdminGodField"
			ff.Visible = false
			ff.Parent = char
		end
	end
	local function setGod(p, on)
		gods[p] = on or nil
		p:SetAttribute("AdminGod", on or nil)
		if on then
			applyGod(p)
		else
			local char = p.Character
			local ff = char and char:FindFirstChild("AdminGodField")
			if ff then ff:Destroy() end
			local hum = humOf(p)
			if hum and hum.MaxHealth >= 1e9 then hum.MaxHealth = 100; hum.Health = 100 end
		end
	end
	A_Run.Heartbeat:Connect(function()
		for p in pairs(gods) do
			if p.Parent then applyGod(p) else gods[p] = nil end
		end
	end)
	A_Players.PlayerAdded:Connect(function(p)
		p.CharacterAdded:Connect(function()
			if gods[p] then task.wait(0.5); applyGod(p) end
			local speed = p:GetAttribute("AdminSpeed")
			if speed then task.wait(0.5); local h = humOf(p); if h then h.WalkSpeed = speed end end
		end)
	end)
	for _, p in ipairs(A_Players:GetPlayers()) do
		p.CharacterAdded:Connect(function()
			if gods[p] then task.wait(0.5); applyGod(p) end
		end)
	end
	A_Players.PlayerRemoving:Connect(function(p) gods[p] = nil end)

	local function userIdFromName(name)
		for _, p in ipairs(A_Players:GetPlayers()) do
			if p.Name:lower() == tostring(name):lower() then return p.UserId, p end
		end
		local ok, id = pcall(function() return A_Players:GetUserIdFromNameAsync(name) end)
		if ok and id then return id, nil end
		return nil, nil
	end

	local function statOk(stat)
		for _, s in ipairs(ADAPTER.stats) do
			if s:lower() == tostring(stat):lower() then return s end
		end
		return nil
	end

	------------------------------------------------------------ commands
	-- Each returns a message for the admin.
	local COMMANDS = {}
	local function each(caller, who, fn)
		local list = findPlayers(caller, who)
		if #list == 0 then return "No player matches '" .. tostring(who) .. "'" end
		local names = {}
		for _, p in ipairs(list) do
			local ok, err = pcall(fn, p)
			if ok then table.insert(names, p.DisplayName) else warn("Admin command failed: " .. tostring(err)) end
		end
		return table.concat(names, ", ")
	end

	COMMANDS.god = function(c, who) return "God mode ON: " .. each(c, who, function(p) setGod(p, true) end) end
	COMMANDS.ungod = function(c, who) return "God mode OFF: " .. each(c, who, function(p) setGod(p, false) end) end
	COMMANDS.heal = function(c, who) return "Healed: " .. each(c, who, function(p) local h = humOf(p); if h then h.Health = h.MaxHealth end end) end
	COMMANDS.kill = function(c, who) return "Killed: " .. each(c, who, function(p) setGod(p, false); local h = humOf(p); if h then h.Health = 0 end end) end
	COMMANDS.respawn = function(c, who) return "Respawned: " .. each(c, who, function(p) p:LoadCharacter() end) end
	COMMANDS.speed = function(c, who, n)
		n = math.clamp(tonumber(n) or 16, 0, 250)
		return "Speed " .. n .. ": " .. each(c, who, function(p)
			p:SetAttribute("AdminSpeed", n ~= 16 and n or nil)
			local h = humOf(p); if h then h.WalkSpeed = n end
		end)
	end
	COMMANDS.fly = function(c, who) return "Fly ON: " .. each(c, who, function(p) p:SetAttribute("AdminFly", true) end) end
	COMMANDS.unfly = function(c, who) return "Fly OFF: " .. each(c, who, function(p) p:SetAttribute("AdminFly", nil) end) end
	COMMANDS.bring = function(c, who)
		local r = rootOf(c)
		if not r then return "You need a character" end
		return "Brought: " .. each(c, who, function(p)
			if p ~= c and p.Character then p.Character:PivotTo(r.CFrame * CFrame.new(0, 0, -5)) end
		end)
	end
	COMMANDS["goto"] = function(c, who)
		local target = findPlayers(c, who)[1]
		local r = target and rootOf(target)
		if not r or not c.Character then return "Can't find them" end
		c.Character:PivotTo(r.CFrame * CFrame.new(0, 0, 5))
		return "Teleported to " .. target.DisplayName
	end
	COMMANDS.kick = function(c, who, reason)
		return "Kicked: " .. each(c, who, function(p)
			if isOwner(p) then return end
			p:Kick(reason and reason ~= "" and reason or "Kicked by an admin")
		end)
	end
	COMMANDS.ban = function(c, who, reason)
		local id, p = userIdFromName(who)
		if not id then return "No Roblox user called " .. tostring(who) end
		if id == OWNER_ID then return "You can't ban the owner" end
		local ok, err = pcall(function()
			A_Players:BanAsync({ UserIds = { id }, ApplyToUniverse = true, Duration = -1, DisplayReason = (reason and reason ~= "") and reason or "Banned by an admin", PrivateReason = "Banned by " .. c.Name, ExcludeAltAccounts = false })
		end)
		if not ok then return "Ban failed: " .. tostring(err) end
		return "Banned " .. tostring(who) .. " from this game"
	end
	COMMANDS.unban = function(c, who)
		local id = userIdFromName(who)
		if not id then return "No Roblox user called " .. tostring(who) end
		local ok, err = pcall(function() A_Players:UnbanAsync({ UserIds = { id }, ApplyToUniverse = true }) end)
		return ok and ("Unbanned " .. tostring(who)) or ("Unban failed: " .. tostring(err))
	end
	COMMANDS.announce = function(c, text)
		text = tostring(text or "")
		if text == "" then return "Type a message first" end
		msgRemote:FireAllClients("announce", text, c.DisplayName)
		return "Announced"
	end

	-- stats (online players)
	COMMANDS.set = function(c, who, stat, n)
		local s = statOk(stat)
		n = tonumber(n)
		if not s or not n then return "Use: set <player> <" .. table.concat(ADAPTER.stats, "/") .. "> <number>" end
		return s .. " = " .. n .. ": " .. each(c, who, function(p) ADAPTER.set(p, s, n) end)
	end
	COMMANDS.add = function(c, who, stat, n)
		local s = statOk(stat)
		n = tonumber(n)
		if not s or not n then return "Use: add <player> <stat> <number>" end
		return s .. " +" .. n .. ": " .. each(c, who, function(p) ADAPTER.set(p, s, (ADAPTER.get(p, s) or 0) + n) end)
	end
	COMMANDS.reset = function(c, who)
		if not ADAPTER.resetAll then return "Reset isn't available in this game" end
		return "Progress reset: " .. each(c, who, function(p) ADAPTER.resetAll(p) end)
	end
	COMMANDS.give = function(c, who, item)
		if not ADAPTER.give then return "This game has no items to give" end
		local found
		for _, it in ipairs(ADAPTER.items or {}) do
			if it:lower() == tostring(item):lower() then found = it end
		end
		if not found then return "No item called " .. tostring(item) end
		return "Gave " .. found .. ": " .. each(c, who, function(p) ADAPTER.give(p, found) end)
	end

	-- stats for someone who isn't in this server (saved data)
	COMMANDS.setoffline = function(c, name, stat, n)
		if not ADAPTER.offline then return "Offline edits aren't available in this game" end
		local s = statOk(stat)
		n = tonumber(n)
		if not s or not n then return "Use: setoffline <username> <stat> <number>" end
		local id, online = userIdFromName(name)
		if not id then return "No Roblox user called " .. tostring(name) end
		if online then ADAPTER.set(online, s, n) return "They're here - set " .. s .. " to " .. n end
		local o = ADAPTER.offline
		local ok, err = pcall(function()
			o.store:UpdateAsync(o.key(id), function(d)
				d = type(d) == "table" and d or {}
				o.set(d, s, n)
				return d
			end)
		end)
		return ok and ("Saved: " .. name .. "'s " .. s .. " is now " .. n .. " (if they're in another server right now, that server may overwrite it)") or ("Failed: " .. tostring(err))
	end
	COMMANDS.resetoffline = function(c, name)
		if not ADAPTER.offline then return "Offline edits aren't available in this game" end
		local id, online = userIdFromName(name)
		if not id then return "No Roblox user called " .. tostring(name) end
		if id == OWNER_ID and c.UserId ~= OWNER_ID then return "You can't reset the owner" end
		if online then
			if ADAPTER.resetAll then ADAPTER.resetAll(online) end
			return "They're here - progress reset"
		end
		local ok, err = pcall(function() ADAPTER.offline.store:RemoveAsync(ADAPTER.offline.key(id)) end)
		return ok and ("Wiped all saved progress for " .. name) or ("Failed: " .. tostring(err))
	end

	-- owner only: add / remove admins (saved, for this game)
	COMMANDS.addadmin = function(c, name)
		if not isOwner(c) then return "Only the owner can add admins" end
		local id, online = userIdFromName(name)
		if not id then return "No Roblox user called " .. tostring(name) end
		extraAdmins[id] = name
		saveAdmins()
		if online then markAdmin(online) end
		return name .. " is now an admin in this game"
	end
	COMMANDS.removeadmin = function(c, name)
		if not isOwner(c) then return "Only the owner can remove admins" end
		local id, online = userIdFromName(name)
		if not id or not extraAdmins[id] then return tostring(name) .. " isn't an admin" end
		extraAdmins[id] = nil
		saveAdmins()
		if online then markAdmin(online); setGod(online, false); online:SetAttribute("AdminFly", nil) end
		return name .. " is no longer an admin"
	end
	COMMANDS.admins = function()
		local names = { "Owner" }
		for _, n in pairs(extraAdmins) do table.insert(names, n) end
		return "Admins: " .. table.concat(names, ", ")
	end

	local function run(caller, cmd, ...)
		if not isAdmin(caller) then return "Not allowed" end
		local f = COMMANDS[tostring(cmd):lower()]
		if not f then return "Unknown command: " .. tostring(cmd) end
		local ok, res = pcall(f, caller, ...)
		if not ok then warn("Admin error: " .. tostring(res)) return "Error: " .. tostring(res) end
		return res
	end

	cmdRemote.OnServerInvoke = function(player, cmd, a, b, c)
		if cmd == "info" then
			if not isAdmin(player) then return nil end
			return { game = ADAPTER.game, stats = ADAPTER.stats, items = ADAPTER.items or {}, owner = isOwner(player), canReset = ADAPTER.resetAll ~= nil, offline = ADAPTER.offline ~= nil }
		end
		return run(player, cmd, a, b, c)
	end

	-- chat commands, e.g.  ;god me   ;speed all 50   ;set bob Gold 1000   ;give me Ray Gun
	local function onChat(p, text)
		if not isAdmin(p) or text:sub(1, 1) ~= ";" then return end
		local words = string.split(text:sub(2), " ")
		local cmd = table.remove(words, 1)
		local reply
		if cmd == "announce" then
			reply = run(p, cmd, table.concat(words, " "))
		elseif cmd == "give" then
			reply = run(p, cmd, words[1], table.concat(words, " ", 2))
		elseif cmd == "kick" or cmd == "ban" then
			reply = run(p, cmd, words[1], table.concat(words, " ", 2))
		else
			reply = run(p, cmd, words[1], words[2], words[3])
		end
		msgRemote:FireClient(p, "reply", reply)
	end
	local function hookChat(p) p.Chatted:Connect(function(t) onChat(p, t) end) end
	A_Players.PlayerAdded:Connect(hookChat)
	for _, p in ipairs(A_Players:GetPlayers()) do hookChat(p) end
end)

-- >>> EXTRAS (made by roblox-games/extras/inject.py, don't edit here)
task.spawn(function() -- EXTRAS: levels, daily quests, daily gift, trails and pets. Made in roblox-games/extras, put in by inject.py
	local CFG = { loaded = "FDLoaded", hide = "FDRole", stats = { "Wins" }, attrs = { FDRole = { starts = "Rounds" } }, xp = { Wins = 40, Rounds = 20, Time = 12 },
		quests = { { "Rounds", 2, "Play 2 game modes", 110 }, { "Time", 10, "Play for 10 minutes", 80 }, { "Studs", 4000, "Travel 4,000 studs", 80 }, { "Wins", 1, "Win a game mode", 130 }, { "Time", 20, "Play for 20 minutes", 140 }, { "Studs", 10000, "Travel 10,000 studs", 130 } } }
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
-- Original job: remove the editing helper UI
pcall(function()
	workspace.TempStorage.HelperGUI:Destroy()
end)

-- Shared between the sections below (spawn menu, game modes, builder, world)
local FDShared = { roundActive = false, roundMode = nil }

---------------------------------------------------------------------
-- SPAWN MENU TEMPLATES: copy every vehicle, weapon and building on the map now, before
-- anyone touches them, so spawned copies start fresh. Then every parked vehicle (and the
-- old car / jeep / plane spawner pads) is REMOVED from the map: vehicles only come from
-- the spawn menu now.
---------------------------------------------------------------------
do
	local ServerStorage = game:GetService("ServerStorage")
	local folder = Instance.new("Folder")
	folder.Name = "FDSpawnTemplates"
	folder.Parent = ServerStorage
	FDShared.templates = folder

	local skip = { GeneratedWorld = true, PlayerBuilds = true, SpawnedStuff = true, Camera = true, Terrain = true }

	local function top(name, needChild)
		for _, child in ipairs(workspace:GetChildren()) do
			if child.Name == name and child:IsA("Model") and (not needChild or child:FindFirstChild(needChild)) then
				return child
			end
		end
	end
	local function deep(name)
		local t = top(name)
		if t then return t end
		for _, child in ipairs(workspace:GetChildren()) do
			if not skip[child.Name] then
				local found = child:FindFirstChild(name, true)
				if found and found:IsA("Model") then return found end
			end
		end
	end
	local function topModelWith(childName) -- an unnamed "Model" holding something
		for _, child in ipairs(workspace:GetChildren()) do
			if child.Name == "Model" and child:IsA("Model") and child:FindFirstChild(childName) then return child end
		end
	end

	-- { menu name, category, finder }
	local WANTED = {
		{ "Car", "Vehicles", function() return top("Car", "DriverSeat") end },
		{ "Dodge Charger", "Vehicles", function() return top("2017 Dodge Charger 3.6L") end },
		{ "Corvette C8", "Vehicles", function() return top("C8") end },
		{ "Camaro", "Vehicles", function() return top("lsnov camaro") end },
		{ "Police Victoria", "Vehicles", function() return top("Victoria5") end },
		{ "Tahoe", "Vehicles", function() return top("Tahoe") end },
		{ "Jeep", "Vehicles", function() return top("Jeep", "Wheel_FrontLeft") end },
		{ "Thruster Jeep", "Vehicles", function() return top("Jeep", "Thruster") end },
		{ "Ferrari F8", "Vehicles", function() return deep("DA Ferra F8 [AC6.42]") end },
		{ "Lamborghini", "Vehicles", function() return deep("Lamborghini by Shov_blaze") end },
		{ "Sedan", "Vehicles", function() return deep("Sedan") end },
		{ "Red Hatchback", "Vehicles", function() return deep("CarRed") end },
		{ "Black Hatchback", "Vehicles", function() return deep("CarBlack") end },
		{ "White Hatchback", "Vehicles", function() return deep("CarWhite") end },
		{ "Buggy", "Vehicles", function() return topModelWith("FlipButton") end },
		{ "Helicopter", "Aircraft", function() return top("Helicopter") end },
		{ "F-14 Jet", "Aircraft", function() local f = workspace:FindFirstChild("F-14") return f and f:FindFirstChild("Plane") end },
		{ "Small Plane", "Aircraft", function() local m = topModelWith("Regenerate") return m and m:FindFirstChild("Plane") end },
		{ "Bus Stop", "Props", function() return deep("Bus_Stop_01_A") end },
		{ "Bench", "Props", function() return deep("parkBench_A") end },
		{ "Trash Can", "Props", function() return deep("trashCan_a") end },
		{ "Hydrant", "Props", function() return deep("hydrant") end },
		{ "Mailbox", "Props", function() return deep("mailBox") end },
		{ "Newspaper Stand", "Props", function() return deep("newPaperStand") end },
		{ "Street Lamp", "Props", function() return deep("StreetLamp_A") end },
		{ "Kiosk", "Props", function() return deep("Kiosk") end },
		{ "Tree", "Props", function() return deep("BeechwoodTree_Var02") end },
		{ "Pink Tree", "Props", function() return deep("DogwoodTree_Var01") end },
		{ "Maple Tree", "Props", function() return deep("MapleLeafTreeVar01") end },
		{ "Boulder", "Props", function() return deep("MediumMossBoulder01") end },
	}

	local order = 0
	local function add(src, name, category)
		order += 1
		local ok, err = pcall(function()
			local copy = src:Clone()
			copy.Name = name
			copy:SetAttribute("Category", category)
			copy:SetAttribute("Order", order)
			copy.Parent = folder
		end)
		if not ok then warn("Spawn template failed for " .. name .. ": " .. tostring(err)) end
	end

	for _, w in ipairs(WANTED) do
		local ok, m = pcall(w[3])
		if ok and m then add(m, w[1], w[2]) end
	end

	-- Weapons: the guns and swords from the givers on the map (the givers stay too)
	local WEAPONS = {
		{ "ClassicSword", "Classic Sword" },
		{ "Minecraft Diamond Sword", "Diamond Sword" },
		{ "AssaultRifle", "Assault Rifle" },
		{ "MP5K", "MP5K" },
		{ "Butts Pwnage", "Machine Gun" },
		{ "HyperlaserGun", "Hyperlaser Gun" },
	}
	local function findTool(name)
		local sp = game:GetService("StarterPack"):FindFirstChild(name)
		if sp and sp:IsA("Tool") then return sp end
		for _, d in ipairs(workspace:GetDescendants()) do
			if d:IsA("Tool") and d.Name == name then return d end
		end
	end
	for _, w in ipairs(WEAPONS) do
		local t = findTool(w[1])
		if t then add(t, w[2], "Weapons") end
	end

	-- Buildings: one of each city building (not too huge), plus the prefab buildings
	local seen, buildings = {}, {}
	local function countParts(m)
		local n = 0
		for _, d in ipairs(m:GetDescendants()) do
			if d:IsA("BasePart") then n += 1 end
		end
		return n
	end
	local function consider(m, label)
		if not m:IsA("Model") or seen[label] then return end
		local n = countParts(m)
		if n < 20 or n > 450 then return end
		seen[label] = true
		table.insert(buildings, { m = m, label = label, num = tonumber(m.Name:match("^(%d+)")) or 1000 })
	end
	local city = workspace:FindFirstChild("City_Template")
	local cityBuildings = city and city:FindFirstChild("CityTemplateBuildings")
	if cityBuildings then
		for _, m in ipairs(cityBuildings:GetChildren()) do
			local n = m.Name:match("^(%d+)_[Bb][Ll][Dd][Gg]$")
			if n then consider(m, "Building " .. n) end
		end
	end
	for _, m in ipairs(workspace:GetChildren()) do
		local n = m.Name:match("^(%d+)_[Bb][Ll][Dd][Gg]$")
		if n then consider(m, "Building " .. n) end
	end
	local endorsed = workspace:FindFirstChild("Endorsed Models")
	local prefabs = endorsed and endorsed:FindFirstChild("PrefabBuildings")
	if prefabs then
		for _, m in ipairs(prefabs:GetChildren()) do consider(m, "Prefab " .. m.Name) end
	end
	table.sort(buildings, function(a, b)
		if a.num ~= b.num then return a.num < b.num end
		return a.label < b.label
	end)
	for i, b in ipairs(buildings) do
		if i > 30 then break end
		add(b.m, b.label, "Buildings")
	end

	-- Remove every parked vehicle and the old vehicle spawner pads from the map
	local removed = 0
	for _, child in ipairs(workspace:GetChildren()) do
		if not skip[child.Name] and (child:IsA("Model") or child:IsA("Folder")) then
			if child.Name:find("Car Parking") then
				-- keep the car park itself, take the cars and their respawn button away
				for _, n in ipairs({ "CarRed", "CarWhite", "CarBlack", "Spawner" }) do
					local c = child:FindFirstChild(n)
					if c then c:Destroy() removed += 1 end
				end
			elseif child:FindFirstChildWhichIsA("VehicleSeat", true) or child:FindFirstChildWhichIsA("HopperBin", true) then
				child:Destroy()
				removed += 1
			end
		end
	end
	print("FD's Game: removed " .. removed .. " parked vehicles - use the spawn menu (G)")
end

---------------------------------------------------------------------
-- FD's Game upgrade (server side)
--   * day / night cycle
--   * saved "Minutes" played on the leaderboard
--   * safe teleports for the menu on the left of the screen
---------------------------------------------------------------------
local Players = game:GetService("Players")
local Lighting = game:GetService("Lighting")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local DataStoreService = game:GetService("DataStoreService")

-- Day / night: one full day every 12 minutes.
-- The TimeChanger pads still work: the cycle carries on from the time they set.
local DAY_LENGTH = 12 * 60
task.spawn(function()
	while true do
		local dt = task.wait(1)
		Lighting.ClockTime = (Lighting.ClockTime + 24 * dt / DAY_LENGTH) % 24
	end
end)

-- Saved play time
local okStore, store = pcall(function()
	return DataStoreService:GetDataStore("FDsGame_v1")
end)
if not okStore then store = nil end

local joinedAt = {}

local function onJoin(player)
	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	local minutes = Instance.new("IntValue")
	minutes.Name = "Minutes"
	minutes.Parent = ls
	local wins = Instance.new("IntValue")
	wins.Name = "Wins"
	wins.Parent = ls
	ls.Parent = player
	joinedAt[player] = os.clock()

	if store then
		local ok, saved = pcall(function()
			return store:GetAsync("p_" .. player.UserId)
		end)
		if ok and type(saved) == "table" then
			minutes.Value = tonumber(saved.Minutes) or 0
			wins.Value = tonumber(saved.Wins) or 0
		end
	end
	player:SetAttribute("FDLoaded", true)
end

local function save(player)
	if not store or not player:GetAttribute("FDLoaded") then return end
	local ls = player:FindFirstChild("leaderstats")
	if not ls then return end
	pcall(function()
		store:SetAsync("p_" .. player.UserId, { Minutes = ls.Minutes.Value, Wins = ls:FindFirstChild("Wins") and ls.Wins.Value or 0 })
	end)
end

Players.PlayerAdded:Connect(onJoin)
for _, p in ipairs(Players:GetPlayers()) do task.spawn(onJoin, p) end
Players.PlayerRemoving:Connect(function(p)
	save(p)
	joinedAt[p] = nil
end)
game:BindToClose(function()
	for _, p in ipairs(Players:GetPlayers()) do save(p) end
end)

task.spawn(function()
	while true do
		task.wait(60)
		for _, p in ipairs(Players:GetPlayers()) do
			local ls = p:FindFirstChild("leaderstats")
			if ls and ls:FindFirstChild("Minutes") then
				ls.Minutes.Value += 1
			end
		end
	end
end)

-- Teleports. Only these names can be used, so players can't teleport anywhere else.
local DESTINATIONS = {
	{ label = "Spawn", find = { "SpawnLocation" } },
	{ label = "Weapons", find = { "Weapon Spawner!", "Machine Gun Spawn", "Lazer Gun Giver", "Sword Giver" } },
	{ label = "City", find = { "City_Template" } },
	{ label = "Become Small", find = { "Become small" } },
}

local function findTarget(names)
	for _, name in ipairs(names) do
		local obj = workspace:FindFirstChild(name, name == "SpawnLocation")
		if obj then return obj end
	end
	return nil
end

local function standingSpotNear(obj)
	local cf, size
	if obj:IsA("Model") then
		cf, size = obj:GetBoundingBox()
	elseif obj:IsA("BasePart") then
		cf, size = obj.CFrame, obj.Size
	else
		return nil
	end
	-- Stand just outside the object (not inside it), then drop onto the ground
	local side = cf.Position + Vector3.new(size.X / 2 + 6, 0, 0)
	if size.Magnitude > 300 then side = cf.Position end -- big areas like the city: land in the middle
	local params = RaycastParams.new()
	params.FilterType = Enum.RaycastFilterType.Exclude
	local chars = {}
	for _, p in ipairs(Players:GetPlayers()) do
		if p.Character then table.insert(chars, p.Character) end
	end
	params.FilterDescendantsInstances = chars
	local hit = workspace:Raycast(side + Vector3.new(0, 300, 0), Vector3.new(0, -800, 0), params)
	return (hit and hit.Position or side) + Vector3.new(0, 4, 0)
end

local teleportEvent = Instance.new("RemoteEvent")
teleportEvent.Name = "FDTeleport"
teleportEvent.Parent = ReplicatedStorage

local labels = Instance.new("StringValue")
labels.Name = "FDTeleportList"
local names = {}
for _, d in ipairs(DESTINATIONS) do
	if findTarget(d.find) then table.insert(names, d.label) end
end
labels.Value = table.concat(names, "|")
labels.Parent = ReplicatedStorage

local lastUse = {}
teleportEvent.OnServerEvent:Connect(function(player, label)
	if type(label) ~= "string" then return end
	if FDShared.roundActive then return end -- no teleporting away during a game mode
	if lastUse[player] and os.clock() - lastUse[player] < 2 then return end
	lastUse[player] = os.clock()

	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart")
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	if not root or not hum or hum.Health <= 0 then return end
	if hum.SeatPart then hum.Sit = false; task.wait(0.1) end

	for _, d in ipairs(DESTINATIONS) do
		if d.label == label then
			local target = findTarget(d.find)
			local spot = target and standingSpotNear(target)
			if spot then
				char:PivotTo(CFrame.new(spot))
			end
			return
		end
	end
end)
Players.PlayerRemoving:Connect(function(p) lastUse[p] = nil end)

---------------------------------------------------------------------
-- BRICK BUILDER (Brick Rigs style)
--   Players place blocks, wedges, wheels, seats, thrusters and bombs.
--   "Drive" welds the build together and lets it move:
--     wheels become motors driven by the seat (W/S + A/D),
--     thrusters push while you hold W, X blows up your bombs.
--   Hard crashes and explosions break parts off.
---------------------------------------------------------------------
do
	local Players = game:GetService("Players")
	local ReplicatedStorage = game:GetService("ReplicatedStorage")
	local RunService = game:GetService("RunService")
	local Debris = game:GetService("Debris")

	local MAX_PARTS = 300
	local MAX_DISTANCE = 120
	local GRID = 1

	local remote = Instance.new("RemoteEvent")
	remote.Name = "BrickBuild"
	remote.Parent = ReplicatedStorage

	local buildsFolder = Instance.new("Folder")
	buildsFolder.Name = "PlayerBuilds"
	buildsFolder.Parent = workspace

	local KINDS = {
		Block = { size = Vector3.new(4, 1, 2), material = Enum.Material.SmoothPlastic },
		BigBlock = { size = Vector3.new(4, 4, 4), material = Enum.Material.SmoothPlastic },
		Plate = { size = Vector3.new(8, 0.4, 8), material = Enum.Material.DiamondPlate },
		Wedge = { size = Vector3.new(4, 2, 4), material = Enum.Material.SmoothPlastic },
		Wheel = { size = Vector3.new(1.2, 3, 3), material = Enum.Material.Rubber },
		BigWheel = { size = Vector3.new(2, 6, 6), material = Enum.Material.Rubber },
		Seat = { size = Vector3.new(2, 1, 2), material = Enum.Material.Fabric },
		Thruster = { size = Vector3.new(1.5, 1.5, 3), material = Enum.Material.Metal },
		Bomb = { size = Vector3.new(2, 2, 2), material = Enum.Material.Neon },
	}

	local builds = {} -- [player] = { model, driving, lastPlace }

	local function getBuild(player)
		local b = builds[player]
		if not b or not b.model.Parent then
			local m = Instance.new("Model")
			m.Name = player.Name .. "'s build"
			m.Parent = buildsFolder
			b = { model = m, driving = false, lastPlace = 0, count = 0 }
			builds[player] = b
		end
		return b
	end

	local function countParts(model)
		local n = 0
		for _, d in ipairs(model:GetChildren()) do
			if d:IsA("BasePart") then n += 1 end
		end
		return n
	end

	local function makePart(kind, cf, color)
		local def = KINDS[kind]
		local p
		if kind == "Wedge" then
			p = Instance.new("WedgePart")
		elseif kind == "Seat" then
			p = Instance.new("VehicleSeat")
			p.MaxSpeed = 0 -- we drive the wheels ourselves
			p.Torque = 0
			p.TurnSpeed = 0
		else
			p = Instance.new("Part")
		end
		if kind == "Wheel" or kind == "BigWheel" then
			p.Shape = Enum.PartType.Cylinder
			color = Color3.fromRGB(30, 30, 30)
		elseif kind == "Bomb" then
			p.Shape = Enum.PartType.Ball
			color = Color3.fromRGB(255, 60, 40)
		elseif kind == "Thruster" then
			local glow = Instance.new("SurfaceLight")
			glow.Face = Enum.NormalId.Back
			glow.Color = Color3.fromRGB(255, 150, 60)
			glow.Brightness = 0
			glow.Range = 10
			glow.Parent = p
		end
		p.Name = kind
		p.Size = def.size
		p.Material = def.material
		p.Color = color
		p.Anchored = true
		p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
		p.CFrame = cf
		p:SetAttribute("BuildCF", cf)
		p:SetAttribute("Kind", kind)
		return p
	end

	local function snap(v)
		return Vector3.new(math.round(v.X / GRID) * GRID, math.round(v.Y / GRID * 2) / 2 * GRID, math.round(v.Z / GRID) * GRID)
	end

	local function nearPlayer(player, pos)
		local root = player.Character and player.Character:FindFirstChild("HumanoidRootPart")
		return root and (root.Position - pos).Magnitude <= MAX_DISTANCE
	end

	------------------------------------------------------------ freeze / drive
	local function clearJoints(model)
		for _, d in ipairs(model:GetDescendants()) do
			if d:IsA("WeldConstraint") or d:IsA("HingeConstraint") or d:IsA("VectorForce") or d:IsA("Attachment") then
				d:Destroy()
			end
		end
	end

	local function freeze(b)
		b.driving = false
		clearJoints(b.model)
		for _, p in ipairs(b.model:GetChildren()) do
			if p:IsA("BasePart") then
				if p:IsA("VehicleSeat") and p.Occupant then
					p.Occupant.Sit = false
				end
				p.Anchored = true
				p.AssemblyLinearVelocity = Vector3.zero
				p.AssemblyAngularVelocity = Vector3.zero
				local cf = p:GetAttribute("BuildCF")
				if cf then p.CFrame = cf end
			end
		end
	end

	local function touching(a, b)
		-- small overlap test using bounding boxes (works for any rotation well enough)
		local rel = a.CFrame:PointToObjectSpace(b.Position)
		local half = a.Size / 2 + b.Size / 2 + Vector3.new(0.15, 0.15, 0.15)
		return math.abs(rel.X) <= half.X and math.abs(rel.Y) <= half.Y and math.abs(rel.Z) <= half.Z
	end

	local function isWheel(p)
		local k = p:GetAttribute("Kind")
		return k == "Wheel" or k == "BigWheel"
	end

	local function drive(b)
		local parts = {}
		for _, p in ipairs(b.model:GetChildren()) do
			if p:IsA("BasePart") then table.insert(parts, p) end
		end
		clearJoints(b.model)

		-- weld every non-wheel part to the non-wheel parts it touches
		for i = 1, #parts do
			local a = parts[i]
			if not isWheel(a) then
				for j = i + 1, #parts do
					local c = parts[j]
					if not isWheel(c) and touching(a, c) then
						local w = Instance.new("WeldConstraint")
						w.Part0, w.Part1 = a, c
						w.Parent = a
					end
				end
			end
		end

		-- wheels: a motor hinge to the nearest touching block
		for _, wheel in ipairs(parts) do
			if isWheel(wheel) then
				local best, bestD = nil, math.huge
				for _, c in ipairs(parts) do
					if c ~= wheel and not isWheel(c) and touching(wheel, c) then
						local d = (c.Position - wheel.Position).Magnitude
						if d < bestD then best, bestD = c, d end
					end
				end
				if best then
					local a0 = Instance.new("Attachment")
					a0.Parent = wheel -- wheel axle is its X axis
					local a1 = Instance.new("Attachment")
					a1.CFrame = best.CFrame:ToObjectSpace(wheel.CFrame)
					a1.Parent = best
					local h = Instance.new("HingeConstraint")
					h.Attachment0, h.Attachment1 = a1, a0
					h.ActuatorType = Enum.ActuatorType.Motor
					h.MotorMaxTorque = wheel:GetAttribute("Kind") == "BigWheel" and 40000 or 15000
					h.MotorMaxAcceleration = 60
					h.AngularVelocity = 0
					h.Name = "Axle"
					h.Parent = wheel
				end
			end
		end

		-- thrusters
		for _, t in ipairs(parts) do
			if t:GetAttribute("Kind") == "Thruster" then
				local a = Instance.new("Attachment")
				a.Parent = t
				local f = Instance.new("VectorForce")
				f.Attachment0 = a
				f.RelativeTo = Enum.ActuatorRelativeTo.Attachment0
				f.Force = Vector3.zero
				f.ApplyAtCenterOfMass = false
				f.Name = "Thrust"
				f.Parent = t
			end
		end

		for _, p in ipairs(parts) do
			p.Anchored = false
		end
		b.driving = true
	end

	------------------------------------------------------------ destruction
	local function breakPart(p)
		for _, d in ipairs(p:GetChildren()) do
			if d:IsA("WeldConstraint") or d:IsA("HingeConstraint") then d:Destroy() end
		end
		-- welds owned by other parts
		for _, other in ipairs(p.Parent and p.Parent:GetChildren() or {}) do
			for _, w in ipairs(other:GetChildren()) do
				if w:IsA("WeldConstraint") and (w.Part0 == p or w.Part1 == p) then w:Destroy() end
			end
		end
	end

	local function explode(pos, owner)
		local e = Instance.new("Explosion")
		e.Position = pos
		e.BlastRadius = 10
		e.BlastPressure = 600000
		e.DestroyJointRadiusPercent = 1
		e.Parent = workspace
		for _, p in ipairs(workspace:GetPartBoundsInRadius(pos, 10)) do
			if p:IsDescendantOf(buildsFolder) then
				breakPart(p)
				if p.Anchored and not p:GetAttribute("Kind") then continue end
				p.Anchored = false
				p.AssemblyLinearVelocity += (p.Position - pos).Unit * 60 + Vector3.new(0, 30, 0)
			end
		end
	end

	------------------------------------------------------------ requests
	remote.OnServerEvent:Connect(function(player, cmd, a, b2, c)
		if FDShared.roundActive and (cmd == "drive" or cmd == "detonate" or (cmd == "place" and not FDShared.allowBuild)) then
			remote:FireClient(player, "msg", "Building is off during " .. tostring(FDShared.roundMode))
			return
		end
		local b = getBuild(player)
		if cmd == "place" then
			local kind, cf, color = a, b2, c
			if typeof(cf) ~= "CFrame" or typeof(color) ~= "Color3" or not KINDS[kind] then return end
			if b.driving then freeze(b) end
			if os.clock() - b.lastPlace < 0.06 then return end
			b.lastPlace = os.clock()
			if countParts(b.model) >= MAX_PARTS then
				remote:FireClient(player, "msg", "Part limit reached (" .. MAX_PARTS .. ")")
				return
			end
			local pos = snap(cf.Position)
			if not nearPlayer(player, pos) then return end
			local p = makePart(kind, CFrame.new(pos) * cf.Rotation, color)
			p.Parent = b.model
		elseif cmd == "delete" then
			local part = a
			if typeof(part) == "Instance" and part:IsA("BasePart") and part.Parent == b.model then
				if b.driving then freeze(b) end
				part:Destroy()
			end
		elseif cmd == "paint" then
			local part, color = a, b2
			if typeof(part) == "Instance" and part:IsA("BasePart") and part.Parent == b.model and typeof(color) == "Color3" then
				part.Color = color
			end
		elseif cmd == "drive" then
			if b.driving then freeze(b) else drive(b) end
			remote:FireClient(player, "mode", b.driving)
		elseif cmd == "clear" then
			b.model:Destroy()
			builds[player] = nil
			remote:FireClient(player, "mode", false)
		elseif cmd == "detonate" then
			for _, p in ipairs(b.model:GetChildren()) do
				if p:GetAttribute("Kind") == "Bomb" then
					local pos = p.Position
					p:Destroy()
					explode(pos, player)
				end
			end
		end
	end)

	Players.PlayerRemoving:Connect(function(player)
		local b = builds[player]
		if b then b.model:Destroy() end
		builds[player] = nil
	end)

	------------------------------------------------------------ ready-made creations (spawn menu)
	-- Parts are { kind, x, y, z } with y measured from the ground; the seat faces -Z (forward).
	local function kart(extra)
		local parts = {
			{ "Plate", 0, 1.5, 0 }, { "Seat", 0, 2.2, 0.8 }, { "Block", 0, 2.2, -3.5 },
			{ "Wheel", -4.6, 1.5, -3 }, { "Wheel", 4.6, 1.5, -3 }, { "Wheel", -4.6, 1.5, 3 }, { "Wheel", 4.6, 1.5, 3 },
		}
		for _, e in ipairs(extra or {}) do table.insert(parts, e) end
		return parts
	end
	local CREATIONS = {
		["Go-Kart"] = { color = Color3.fromRGB(60, 140, 240), parts = kart() },
		["Rocket Kart"] = { color = Color3.fromRGB(240, 70, 60), parts = kart({ { "Thruster", -2, 2.45, 3.5 }, { "Thruster", 2, 2.45, 3.5 } }) },
		["Bomb Buggy"] = { color = Color3.fromRGB(250, 200, 50), parts = kart({ { "Bomb", -2.5, 2.7, -1.8 }, { "Bomb", 2.5, 2.7, -1.8 } }) },
		["Monster Truck"] = { color = Color3.fromRGB(70, 190, 90), parts = {
			{ "Plate", 0, 3, 0 }, { "BigBlock", 0, 5.2, 1.5 }, { "Seat", 0, 3.7, -2.5 },
			{ "BigWheel", -5, 3, -3 }, { "BigWheel", 5, 3, -3 }, { "BigWheel", -5, 3, 3 }, { "BigWheel", 5, 3, 3 },
		} },
		["Long Bus"] = { color = Color3.fromRGB(255, 170, 40), parts = {
			{ "Plate", 0, 1.5, -4 }, { "Plate", 0, 1.5, 4 }, { "Seat", 0, 2.2, -5.5 },
			{ "BigBlock", -2, 3.7, 0 }, { "BigBlock", 2, 3.7, 0 }, { "BigBlock", -2, 3.7, 4 }, { "BigBlock", 2, 3.7, 4 },
			{ "Wheel", -4.6, 1.5, -6.5 }, { "Wheel", 4.6, 1.5, -6.5 }, { "Wheel", -4.6, 1.5, 0 }, { "Wheel", 4.6, 1.5, 0 },
			{ "Wheel", -4.6, 1.5, 6.5 }, { "Wheel", 4.6, 1.5, 6.5 },
		} },
		["Rocket Sled"] = { color = Color3.fromRGB(150, 90, 220), parts = {
			{ "Plate", 0, 0.8, 0 }, { "Seat", 0, 1.5, 0 },
			{ "Thruster", -3, 1.75, 3 }, { "Thruster", 0, 1.75, 3.5 }, { "Thruster", 3, 1.75, 3 },
		} },
	}
	local names = {}
	for n in pairs(CREATIONS) do table.insert(names, n) end
	table.sort(names)
	FDShared.creationNames = names

	-- Replaces the player's current build with a ready-made creation and starts it driving.
	FDShared.spawnCreation = function(player, name, baseCF)
		local def = CREATIONS[name]
		if not def then return false end
		local old = builds[player]
		if old then
			if old.driving then freeze(old) end
			old.model:Destroy()
			builds[player] = nil
		end
		local b = getBuild(player)
		for _, p in ipairs(def.parts) do
			local part = makePart(p[1], baseCF * CFrame.new(p[2], p[3], p[4]), def.color)
			part.Parent = b.model
		end
		drive(b)
		remote:FireClient(player, "mode", true)
		return true
	end

	-- A still copy of a creation, for the spawn menu's pictures
	FDShared.makeCreationPreview = function(name)
		local def = CREATIONS[name]
		if not def then return nil end
		local m = Instance.new("Model")
		m.Name = name
		for _, p in ipairs(def.parts) do
			makePart(p[1], CFrame.new(p[2], p[3], p[4]), def.color).Parent = m
		end
		return m
	end

	------------------------------------------------------------ driving loop
	local SPEED = 25 -- wheel spin (radians per second) at full throttle
	RunService.Heartbeat:Connect(function()
		for player, b in pairs(builds) do
			if b.driving and b.model.Parent then
				local seat
				for _, p in ipairs(b.model:GetChildren()) do
					if p:IsA("VehicleSeat") and p.Occupant then seat = p break end
				end
				local throttle = seat and seat.ThrottleFloat or 0
				local steer = seat and seat.SteerFloat or 0
				for _, p in ipairs(b.model:GetChildren()) do
					local axle = p:FindFirstChild("Axle")
					if axle and seat then
						-- which side of the seat is this wheel on, and which way does its axle point
						local side = seat.CFrame:PointToObjectSpace(p.Position).X >= 0 and 1 or -1
						local axisSign = p.CFrame.RightVector:Dot(seat.CFrame.RightVector) >= 0 and 1 or -1
						local spin = (-throttle - steer * side * 0.8) * SPEED * axisSign
						axle.AngularVelocity = spin
					elseif axle then
						axle.AngularVelocity = 0
					end
					local thrust = p:FindFirstChild("Thrust")
					if thrust then
						local on = throttle > 0
						thrust.Force = on and Vector3.new(0, 0, -9000) or Vector3.zero
						local light = p:FindFirstChildOfClass("SurfaceLight")
						if light then light.Brightness = on and 8 or 0 end
					end
				end
			end
		end
	end)

	-- Crashes: a part hitting something very hard breaks off
	buildsFolder.DescendantAdded:Connect(function(p)
		if not p:IsA("BasePart") then return end
		local lastBreak = 0
		p.Touched:Connect(function(other)
			if p.Anchored or other:IsDescendantOf(p.Parent) then return end
			local speed = (p.AssemblyLinearVelocity - other.AssemblyLinearVelocity).Magnitude
			if speed > 85 and os.clock() - lastBreak > 0.5 then
				lastBreak = os.clock()
				breakPart(p)
			end
		end)
	end)
end

---------------------------------------------------------------------
-- ENDLESS WORLD: new random land keeps generating around the original map
--   * City   - copies of the buildings already in this game (City_Template etc.)
--   * War zone - desert with walls, crates, towers and explosive barrels (Battles style)
--   * Park   - grass and trees
--   * Stunt field - ramps and loops for builds and cars
--   * Any models put in ServerStorage > MapPieces (e.g. the Battles arenas) get placed too
-- Every server gets a new random layout. Chunks load near players and unload when empty.
---------------------------------------------------------------------
do
	local Players = game:GetService("Players")
	local ServerStorage = game:GetService("ServerStorage")

	local CHUNK = 256
	local ROAD = 24
	local LOAD_RADIUS = 2      -- chunks around each player
	local UNLOAD_RADIUS = 4
	local SEED = math.random(1, 1000000)

	local world = Instance.new("Folder")
	world.Name = "GeneratedWorld"
	world.Parent = workspace

	------------------------------------------------------------ the original map
	local skip = { GeneratedWorld = true, PlayerBuilds = true, Camera = true }
	local minV, maxV = Vector3.new(math.huge, math.huge, math.huge), Vector3.new(-math.huge, -math.huge, -math.huge)
	local groundY, bestArea = nil, 0
	for _, child in ipairs(workspace:GetChildren()) do
		if not skip[child.Name] and not child:IsA("Terrain") then
			local parts = child:IsA("BasePart") and { child } or child:GetDescendants()
			for _, p in ipairs(parts) do
				if p:IsA("BasePart") and p.Anchored then
					local area = p.Size.X * p.Size.Z
					if area > bestArea and p.Size.Y < 50 then
						bestArea = area
						groundY = p.Position.Y + p.Size.Y / 2
					end
					local half = p.Size / 2
					minV = Vector3.new(math.min(minV.X, p.Position.X - half.X), math.min(minV.Y, p.Position.Y), math.min(minV.Z, p.Position.Z - half.Z))
					maxV = Vector3.new(math.max(maxV.X, p.Position.X + half.X), math.max(maxV.Y, p.Position.Y), math.max(maxV.Z, p.Position.Z + half.Z))
				end
			end
		end
	end
	groundY = groundY or 0
	if minV.X == math.huge then minV, maxV = Vector3.zero, Vector3.zero end
	-- grid lined up with the original map so the new land fits around it
	local originX, originZ = minV.X, minV.Z
	FDShared.mapMin, FDShared.mapMax, FDShared.groundY = minV, maxV, groundY

	local function chunkOverlapsOriginal(cx, cz)
		local x0, z0 = originX + cx * CHUNK, originZ + cz * CHUNK
		return x0 < maxV.X + 10 and x0 + CHUNK > minV.X - 10 and z0 < maxV.Z + 10 and z0 + CHUNK > minV.Z - 10
	end

	------------------------------------------------------------ building templates
	local buildingTemplates = {}
	local function addTemplate(m)
		if m:IsA("Model") then
			local size = m:GetExtentsSize()
			if size.X > 8 and size.Z > 8 and size.X < CHUNK / 2 - ROAD and size.Z < CHUNK / 2 - ROAD then
				local clone = m:Clone()
				for _, d in ipairs(clone:GetDescendants()) do
					if d:IsA("BaseScript") then d:Destroy() end -- decoration only, no extra scripts
				end
				table.insert(buildingTemplates, clone)
			end
		end
	end
	local cityFolder = workspace:FindFirstChild("City_Template")
	local cityBuildings = cityFolder and cityFolder:FindFirstChild("CityTemplateBuildings")
	if cityBuildings then
		for _, m in ipairs(cityBuildings:GetChildren()) do addTemplate(m) end
	end
	for _, m in ipairs(workspace:GetChildren()) do
		if m.Name:lower():match("^%d+_bldg$") then addTemplate(m) end
	end

	local extraPieces = {}
	local piecesFolder = ServerStorage:FindFirstChild("MapPieces")
	if piecesFolder then
		for _, m in ipairs(piecesFolder:GetChildren()) do
			if m:IsA("Model") then table.insert(extraPieces, m) end
		end
	end

	------------------------------------------------------------ helpers
	local function part(parent, size, cf, color, material, shape)
		local p = Instance.new(shape == "Wedge" and "WedgePart" or "Part")
		if shape and shape ~= "Wedge" then p.Shape = shape end
		p.Anchored = true
		p.Size = size
		p.CFrame = cf
		p.Color = color
		p.Material = material or Enum.Material.SmoothPlastic
		p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
		p.Parent = parent
		return p
	end

	local function placeModel(template, parent, center, rng)
		local m = template:Clone()
		local cf, size = m:GetBoundingBox()
		local rot = CFrame.Angles(0, math.rad(90 * rng:NextInteger(0, 3)), 0)
		local pivotOffset = cf:ToObjectSpace(m:GetPivot())
		local target = CFrame.new(center.X, groundY + size.Y / 2 + 0.05, center.Z) * rot
		m:PivotTo(target * pivotOffset)
		m.Parent = parent
		return m
	end

	local function tree(parent, pos, rng)
		local h = rng:NextNumber(10, 18)
		part(parent, Vector3.new(1.6, h, 1.6), CFrame.new(pos + Vector3.new(0, h / 2, 0)), Color3.fromRGB(105, 70, 45), Enum.Material.Wood)
		local r = rng:NextNumber(8, 13)
		part(parent, Vector3.new(r, r, r), CFrame.new(pos + Vector3.new(0, h + r / 3, 0)), Color3.fromRGB(60, rng:NextInteger(120, 160), 55), Enum.Material.Grass, Enum.PartType.Ball)
	end

	local function barrel(parent, pos)
		local b = part(parent, Vector3.new(4, 3, 3), CFrame.new(pos + Vector3.new(0, 2, 0)) * CFrame.Angles(0, 0, math.rad(90)), Color3.fromRGB(190, 40, 30), Enum.Material.Metal, Enum.PartType.Cylinder)
		b.Name = "ExplosiveBarrel"
		b.Touched:Connect(function(other)
			if not b.Parent then return end
			local speed = (other.AssemblyLinearVelocity).Magnitude
			if speed > 45 or other.Name == "Paintball" then
				local e = Instance.new("Explosion")
				e.Position = b.Position
				e.BlastRadius = 14
				e.Parent = workspace
				b:Destroy()
			end
		end)
	end

	------------------------------------------------------------ biomes
	local BIOMES = {}

	BIOMES.City = function(parent, x0, z0, rng)
		part(parent, Vector3.new(CHUNK - ROAD, 1, CHUNK - ROAD), CFrame.new(x0 + ROAD + (CHUNK - ROAD) / 2, groundY - 0.3, z0 + ROAD + (CHUNK - ROAD) / 2), Color3.fromRGB(160, 160, 160), Enum.Material.Concrete)
		if #buildingTemplates == 0 then return end
		local lot = (CHUNK - ROAD) / 2
		for i = 0, 1 do
			for j = 0, 1 do
				if rng:NextNumber() < 0.85 then
					local center = Vector3.new(x0 + ROAD + lot * i + lot / 2, 0, z0 + ROAD + lot * j + lot / 2)
					placeModel(buildingTemplates[rng:NextInteger(1, #buildingTemplates)], parent, center, rng)
				end
			end
		end
	end

	BIOMES.WarZone = function(parent, x0, z0, rng)
		local sand = Color3.fromRGB(205, 180, 130)
		part(parent, Vector3.new(CHUNK - ROAD, 1, CHUNK - ROAD), CFrame.new(x0 + ROAD + (CHUNK - ROAD) / 2, groundY - 0.3, z0 + ROAD + (CHUNK - ROAD) / 2), sand, Enum.Material.Sand)
		local function rp() return Vector3.new(x0 + ROAD + rng:NextNumber(10, CHUNK - ROAD - 10), groundY, z0 + ROAD + rng:NextNumber(10, CHUNK - ROAD - 10)) end
		for _ = 1, rng:NextInteger(5, 9) do -- sandbag / concrete walls
			local p = rp()
			local len = rng:NextNumber(12, 30)
			part(parent, Vector3.new(len, rng:NextNumber(4, 8), 2), CFrame.new(p + Vector3.new(0, 3, 0)) * CFrame.Angles(0, rng:NextNumber(0, math.pi), 0), Color3.fromRGB(170, 150, 110), Enum.Material.Concrete)
		end
		for _ = 1, rng:NextInteger(6, 12) do -- crates
			local s = rng:NextNumber(3, 6)
			part(parent, Vector3.new(s, s, s), CFrame.new(rp() + Vector3.new(0, s / 2, 0)) * CFrame.Angles(0, rng:NextNumber(0, math.pi), 0), Color3.fromRGB(140, 100, 55), Enum.Material.WoodPlanks)
		end
		for _ = 1, rng:NextInteger(1, 2) do -- watchtower
			local p = rp()
			for _, o in ipairs({ Vector3.new(-5, 0, -5), Vector3.new(5, 0, -5), Vector3.new(-5, 0, 5), Vector3.new(5, 0, 5) }) do
				part(parent, Vector3.new(1.5, 24, 1.5), CFrame.new(p + o + Vector3.new(0, 12, 0)), Color3.fromRGB(110, 85, 60), Enum.Material.Wood)
			end
			part(parent, Vector3.new(13, 1, 13), CFrame.new(p + Vector3.new(0, 24, 0)), Color3.fromRGB(120, 95, 65), Enum.Material.WoodPlanks)
			local t = Instance.new("TrussPart")
			t.Anchored = true
			t.Size = Vector3.new(2, 24, 2)
			t.CFrame = CFrame.new(p + Vector3.new(0, 12, 7.5))
			t.Parent = parent
		end
		for _ = 1, rng:NextInteger(4, 8) do barrel(parent, rp()) end
	end

	BIOMES.Park = function(parent, x0, z0, rng)
		part(parent, Vector3.new(CHUNK - ROAD, 1, CHUNK - ROAD), CFrame.new(x0 + ROAD + (CHUNK - ROAD) / 2, groundY - 0.3, z0 + ROAD + (CHUNK - ROAD) / 2), Color3.fromRGB(80, 150, 70), Enum.Material.Grass)
		for _ = 1, rng:NextInteger(12, 25) do
			tree(parent, Vector3.new(x0 + ROAD + rng:NextNumber(6, CHUNK - ROAD - 6), groundY, z0 + ROAD + rng:NextNumber(6, CHUNK - ROAD - 6)), rng)
		end
		if rng:NextNumber() < 0.5 then -- pond
			part(parent, Vector3.new(50, 0.4, 50), CFrame.new(x0 + CHUNK / 2 + 12, groundY + 0.25, z0 + CHUNK / 2 + 12), Color3.fromRGB(60, 130, 200), Enum.Material.Glass, Enum.PartType.Cylinder).CFrame = CFrame.new(x0 + CHUNK / 2 + 12, groundY + 0.25, z0 + CHUNK / 2 + 12) * CFrame.Angles(0, 0, math.rad(90))
		end
	end

	BIOMES.Stunts = function(parent, x0, z0, rng)
		part(parent, Vector3.new(CHUNK - ROAD, 1, CHUNK - ROAD), CFrame.new(x0 + ROAD + (CHUNK - ROAD) / 2, groundY - 0.3, z0 + ROAD + (CHUNK - ROAD) / 2), Color3.fromRGB(70, 70, 80), Enum.Material.Asphalt)
		for _ = 1, rng:NextInteger(3, 6) do
			local w, h, l = rng:NextNumber(16, 30), rng:NextNumber(6, 20), rng:NextNumber(30, 60)
			local p = Vector3.new(x0 + ROAD + rng:NextNumber(30, CHUNK - ROAD - 30), groundY + h / 2, z0 + ROAD + rng:NextNumber(30, CHUNK - ROAD - 30))
			local colors = { Color3.fromRGB(255, 170, 40), Color3.fromRGB(60, 160, 255), Color3.fromRGB(240, 70, 90) }
			part(parent, Vector3.new(w, h, l), CFrame.new(p) * CFrame.Angles(0, math.rad(90 * rng:NextInteger(0, 3)), 0), colors[rng:NextInteger(1, 3)], Enum.Material.SmoothPlastic, "Wedge")
		end
		for _ = 1, rng:NextInteger(2, 5) do barrel(parent, Vector3.new(x0 + ROAD + rng:NextNumber(10, CHUNK - ROAD - 10), groundY, z0 + ROAD + rng:NextNumber(10, CHUNK - ROAD - 10))) end
	end

	BIOMES.Piece = function(parent, x0, z0, rng)
		BIOMES.WarZone(parent, x0, z0, rng)
		local piece = extraPieces[rng:NextInteger(1, #extraPieces)]
		placeModel(piece, parent, Vector3.new(x0 + ROAD + (CHUNK - ROAD) / 2, 0, z0 + ROAD + (CHUNK - ROAD) / 2), rng)
	end

	local function biomeFor(cx, cz, rng)
		if #extraPieces > 0 and rng:NextNumber() < 0.12 then return "Piece" end
		local n = math.noise(cx * 0.18, cz * 0.18, SEED % 1000 + 0.5)
		if n < -0.22 then return "WarZone" end
		if n < 0.2 then return "City" end
		if n < 0.4 then return "Park" end
		return "Stunts"
	end

	------------------------------------------------------------ chunks
	local loaded = {}

	local function generate(cx, cz)
		local key = cx .. "," .. cz
		if loaded[key] then return end
		if chunkOverlapsOriginal(cx, cz) then
			-- fill the part of this chunk the original map doesn't cover, so there are no holes
			local folder = Instance.new("Folder")
			folder.Name = key
			local x0, z0 = originX + cx * CHUNK, originZ + cz * CHUNK
			local x1, z1 = x0 + CHUNK, z0 + CHUNK
			local bx0, bx1 = math.max(x0, minV.X - 10), math.min(x1, maxV.X + 10)
			local bz0, bz1 = math.max(z0, minV.Z - 10), math.min(z1, maxV.Z + 10)
			local grass = Color3.fromRGB(85, 150, 70)
			local function fill(ax, az, bx, bz)
				if bx - ax > 0.5 and bz - az > 0.5 then
					part(folder, Vector3.new(bx - ax, 1, bz - az), CFrame.new((ax + bx) / 2, groundY - 0.6, (az + bz) / 2), grass, Enum.Material.Grass)
				end
			end
			fill(x0, z0, bx0, z1)
			fill(bx1, z0, x1, z1)
			fill(bx0, z0, bx1, bz0)
			fill(bx0, bz1, bx1, z1)
			folder.Parent = world
			loaded[key] = folder
			return
		end
		local rng = Random.new(SEED + cx * 73856 + cz * 19349)
		local folder = Instance.new("Folder")
		folder.Name = key
		local x0, z0 = originX + cx * CHUNK, originZ + cz * CHUNK
		-- roads along two edges join up into one grid
		local roadColor = Color3.fromRGB(45, 45, 50)
		part(folder, Vector3.new(CHUNK, 1, ROAD), CFrame.new(x0 + CHUNK / 2, groundY - 0.3, z0 + ROAD / 2), roadColor, Enum.Material.Asphalt)
		part(folder, Vector3.new(ROAD, 1, CHUNK - ROAD), CFrame.new(x0 + ROAD / 2, groundY - 0.3, z0 + ROAD + (CHUNK - ROAD) / 2), roadColor, Enum.Material.Asphalt)
		local biome = biomeFor(cx, cz, rng)
		local ok, err = pcall(BIOMES[biome], folder, x0, z0, rng)
		if not ok then warn("World chunk failed: " .. tostring(err)) end
		folder:SetAttribute("Biome", biome)
		folder.Parent = world
		loaded[key] = folder
	end

	local function chunkOf(pos)
		return math.floor((pos.X - originX) / CHUNK), math.floor((pos.Z - originZ) / CHUNK)
	end

	task.spawn(function()
		while true do
			local wanted = {}
			for _, p in ipairs(Players:GetPlayers()) do
				local root = p.Character and p.Character:FindFirstChild("HumanoidRootPart")
				if root then
					local cx, cz = chunkOf(root.Position)
					for dx = -UNLOAD_RADIUS, UNLOAD_RADIUS do
						for dz = -UNLOAD_RADIUS, UNLOAD_RADIUS do
							wanted[(cx + dx) .. "," .. (cz + dz)] = true
						end
					end
					for dx = -LOAD_RADIUS, LOAD_RADIUS do
						for dz = -LOAD_RADIUS, LOAD_RADIUS do
							generate(cx + dx, cz + dz)
							task.wait()
						end
					end
				end
			end
			for key, folder in pairs(loaded) do
				if not wanted[key] then
					folder:Destroy()
					loaded[key] = nil
				end
			end
			task.wait(1.5)
		end
	end)

	-- teleport menu: "Explore" goes to the edge of the original map
	local list = game:GetService("ReplicatedStorage"):FindFirstChild("FDTeleportList")
	local tpEvent = game:GetService("ReplicatedStorage"):FindFirstChild("FDTeleport")
	if list and tpEvent then
		list.Value = list.Value .. "|Explore"
		tpEvent.OnServerEvent:Connect(function(player, label)
			if label ~= "Explore" or FDShared.roundActive then return end
			local char = player.Character
			if char then
				local dest = Vector3.new(maxV.X + CHUNK * 0.6, groundY + 6, (minV.Z + maxV.Z) / 2)
				local cx, cz = chunkOf(dest)
				generate(cx, cz) -- make sure there is ground before landing
				char:PivotTo(CFrame.new(dest))
			end
		end)
	end
end

---------------------------------------------------------------------
-- SPAWN MENU (Brick Rigs style)  -- press G or tap "Spawn"
--   Every item has a 3D picture; pick one to see it turning, then press SPAWN.
--   Vehicles / Aircraft : every car, helicopter and jet that used to be parked on the map
--   Creations           : ready-made builder vehicles (drive straight away)
--   Weapons             : the swords and guns from the map + Ray Gun
--   Buildings           : the city's buildings, placed in front of you
--   Props               : ramps, crates, barrels, trampolines, speed pads + street props from the map
--   Tools               : Delete Tool
-- Limits: 3 vehicles, 2 buildings and 30 props per player. Your stuff is removed when you leave.
---------------------------------------------------------------------
task.spawn(function()
	local Players = game:GetService("Players")
	local ReplicatedStorage = game:GetService("ReplicatedStorage")
	local Debris = game:GetService("Debris")
	local templates = FDShared.templates

	local MAX_VEHICLES, MAX_PROPS, MAX_BUILDINGS, MAX_TOTAL = 3, 30, 2, 150

	local spawned = Instance.new("Folder")
	spawned.Name = "SpawnedStuff"
	spawned.Parent = workspace

	local remote = Instance.new("RemoteEvent")
	remote.Name = "FDSpawn"
	remote.Parent = ReplicatedStorage

	------------------------------------------------------------ helpers
	local function launch(part, velocity, duration)
		local root = part.AssemblyRootPart or part
		if root.Anchored then return end
		local a = Instance.new("Attachment")
		a.Parent = root
		local lv = Instance.new("LinearVelocity")
		lv.Attachment0 = a
		lv.RelativeTo = Enum.ActuatorRelativeTo.World
		lv.MaxForce = math.huge
		lv.VectorVelocity = velocity
		lv.Parent = root
		Debris:AddItem(lv, duration or 0.15)
		Debris:AddItem(a, duration or 0.15)
	end
	FDShared.launch = launch

	local function newPart(parent, size, cf, color, material, shape, anchored)
		local p = Instance.new(shape == "Wedge" and "WedgePart" or "Part")
		if shape and shape ~= "Wedge" then p.Shape = shape end
		p.Size = size
		p.CFrame = cf
		p.Color = color
		p.Material = material or Enum.Material.SmoothPlastic
		p.Anchored = anchored ~= false
		p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
		p.Parent = parent
		return p
	end

	local function makeBarrel(parent, cf)
		local b = newPart(parent, Vector3.new(4, 3, 3), cf * CFrame.new(0, 2, 0) * CFrame.Angles(0, 0, math.rad(90)), Color3.fromRGB(200, 40, 30), Enum.Material.Metal, Enum.PartType.Cylinder, false)
		b.Name = "ExplosiveBarrel"
		local armed = false
		task.delay(1, function() armed = true end) -- don't blow up while landing
		b.Touched:Connect(function(other)
			if not armed or not b.Parent then return end
			local speed = (b.AssemblyLinearVelocity - other.AssemblyLinearVelocity).Magnitude
			if speed > 40 or other.Name == "Paintball" or other.Name == "RayBolt" then
				local e = Instance.new("Explosion")
				e.Position = b.Position
				e.BlastRadius = 14
				e.Parent = workspace
				b:Destroy()
			end
		end)
		return b
	end

	-- Props made from parts. build(model, cf) where cf = ground spot facing away from the player.
	local GENERATED = {
		{ name = "Ramp", icon = "📐", build = function(m, cf)
			newPart(m, Vector3.new(12, 5, 18), cf * CFrame.new(0, 2.5, 0) * CFrame.Angles(0, math.pi, 0), Color3.fromRGB(255, 170, 40), nil, "Wedge")
		end },
		{ name = "Big Ramp", icon = "⛰", build = function(m, cf)
			newPart(m, Vector3.new(18, 14, 44), cf * CFrame.new(0, 7, 10) * CFrame.Angles(0, math.pi, 0), Color3.fromRGB(60, 160, 255), nil, "Wedge")
		end },
		{ name = "Crate", icon = "📦", build = function(m, cf)
			newPart(m, Vector3.new(5, 5, 5), cf * CFrame.new(0, 2.5, 0), Color3.fromRGB(150, 105, 60), Enum.Material.WoodPlanks, nil, false)
		end },
		{ name = "Crate Stack", icon = "🏗", build = function(m, cf)
			local rows = { { -5.2, 0, 5.2 }, { -2.6, 2.6 }, { 0 } }
			for level, xs in ipairs(rows) do
				for _, x in ipairs(xs) do
					newPart(m, Vector3.new(5, 5, 5), cf * CFrame.new(x, 2.5 + (level - 1) * 5.05, 0), Color3.fromRGB(150, 105, 60), Enum.Material.WoodPlanks, nil, false)
				end
			end
		end },
		{ name = "Explosive Barrel", icon = "🛢", build = function(m, cf) makeBarrel(m, cf) end },
		{ name = "Trampoline", icon = "🤸", build = function(m, cf)
			newPart(m, Vector3.new(10, 1, 10), cf * CFrame.new(0, 0.5, 0), Color3.fromRGB(30, 30, 35), Enum.Material.Metal)
			local pad = newPart(m, Vector3.new(9, 0.4, 9), cf * CFrame.new(0, 1.2, 0), Color3.fromRGB(60, 200, 255), Enum.Material.Neon)
			local last = {}
			pad.Touched:Connect(function(hit)
				local root = hit.AssemblyRootPart
				if not root or root.Anchored then return end
				if last[root] and os.clock() - last[root] < 0.4 then return end
				last[root] = os.clock()
				launch(root, Vector3.new(root.AssemblyLinearVelocity.X, 120, root.AssemblyLinearVelocity.Z), 0.12)
			end)
		end },
		{ name = "Speed Pad", icon = "⚡", build = function(m, cf)
			local pad = newPart(m, Vector3.new(10, 0.4, 14), cf * CFrame.new(0, 0.2, 0), Color3.fromRGB(255, 230, 60), Enum.Material.Neon)
			local dir = cf.LookVector
			local last = {}
			pad.Touched:Connect(function(hit)
				local root = hit.AssemblyRootPart
				if not root or root.Anchored then return end
				if last[root] and os.clock() - last[root] < 0.6 then return end
				last[root] = os.clock()
				launch(root, dir * 160 + Vector3.new(0, 10, 0), 0.2)
			end)
		end },
		{ name = "Brick Wall", icon = "🧱", build = function(m, cf)
			for y = 0, 3 do
				for x = -3, 3 do
					newPart(m, Vector3.new(4, 2, 2), cf * CFrame.new(x * 4 + (y % 2) * 2, 1 + y * 2, 0), Color3.fromRGB(170, 75, 55), Enum.Material.Brick, nil, false)
				end
			end
		end },
		{ name = "Bowling Pins", icon = "🎳", build = function(m, cf)
			local n = 0
			for row = 0, 3 do
				for i = 0, row do
					n += 1
					local p = newPart(m, Vector3.new(4, 1.4, 1.4), cf * CFrame.new((i - row / 2) * 3, 2, -row * 2.6) * CFrame.Angles(0, 0, math.rad(90)), Color3.fromRGB(245, 245, 245), nil, Enum.PartType.Cylinder, false)
					p.Name = "Pin"
				end
			end
			newPart(m, Vector3.new(4, 4, 4), cf * CFrame.new(0, 2, 22), Color3.fromRGB(40, 40, 120), Enum.Material.Glass, Enum.PartType.Ball, false)
		end },
		{ name = "Traffic Cones", icon = "🚧", build = function(m, cf)
			for i = -2, 2 do
				newPart(m, Vector3.new(2.4, 1.6, 1.6), cf * CFrame.new(i * 5, 1.2, 0) * CFrame.Angles(0, 0, math.rad(90)), Color3.fromRGB(255, 120, 20), nil, Enum.PartType.Cylinder, false)
			end
		end },
		{ name = "Platform", icon = "⬜", build = function(m, cf)
			newPart(m, Vector3.new(30, 1, 30), cf * CFrame.new(0, 12, 0), Color3.fromRGB(200, 200, 210), Enum.Material.DiamondPlate)
			local t = Instance.new("TrussPart")
			t.Anchored = true
			t.Size = Vector3.new(2, 12, 2)
			t.CFrame = cf * CFrame.new(0, 6, 16)
			t.Parent = m
		end },
	}
	local generatedByName = {}
	for _, g in ipairs(GENERATED) do generatedByName[g.name] = g end

	-- Tools
	local TOOLS = { ["Ray Gun"] = "🔫", ["Delete Tool"] = "🧽" } -- made by script, not copied from the map
	local function makeTool(name)
		local tool = Instance.new("Tool")
		tool.Name = name
		tool.CanBeDropped = false
		local handle = Instance.new("Part")
		handle.Name = "Handle"
		handle.Size = Vector3.new(0.6, 0.8, 2.4)
		handle.Color = name == "Ray Gun" and Color3.fromRGB(80, 200, 255) or Color3.fromRGB(240, 80, 80)
		handle.Material = Enum.Material.Neon
		handle.CanCollide = false
		handle.Massless = true
		handle.Parent = tool
		if name == "Ray Gun" then
			tool:SetAttribute("FDGun", "Ray Gun")
			tool.ToolTip = "Click to shoot"
		else
			tool:SetAttribute("FDDelete", true)
			tool.ToolTip = "Click things you spawned to remove them"
		end
		return tool
	end
	FDShared.makeTool = makeTool

	------------------------------------------------------------ catalog for the menu
	local ICONS = {
		Car = "🚗", ["Dodge Charger"] = "🚘", ["Corvette C8"] = "🏎", Camaro = "🏎", ["Police Victoria"] = "🚓", Tahoe = "🚙",
		Jeep = "🚙", ["Ferrari F8"] = "🏎", Lamborghini = "🏎", Sedan = "🚗", ["Red Hatchback"] = "🚗", ["Black Hatchback"] = "🚗",
		["White Hatchback"] = "🚗", Helicopter = "🚁", ["F-14 Jet"] = "✈", ["Small Plane"] = "🛩", ["Bus Stop"] = "🚏", Bench = "🪑",
		["Trash Can"] = "🗑", Hydrant = "🚒", Mailbox = "📫", ["Newspaper Stand"] = "📰", ["Street Lamp"] = "💡", Kiosk = "🏪",
		Tree = "🌳", ["Pink Tree"] = "🌸", Boulder = "🪨",
		["Go-Kart"] = "🏁", ["Rocket Kart"] = "🚀", ["Bomb Buggy"] = "💣", ["Monster Truck"] = "🛻", ["Long Bus"] = "🚌", ["Rocket Sled"] = "🛷",
	}
	ICONS["Thruster Jeep"] = "🚙"; ICONS.Buggy = "🏁"; ICONS["Maple Tree"] = "🍁"
	ICONS["Classic Sword"] = "🗡"; ICONS["Diamond Sword"] = "💎"; ICONS["Assault Rifle"] = "🔫"; ICONS.MP5K = "🔫"
	ICONS["Machine Gun"] = "🔫"; ICONS["Hyperlaser Gun"] = "⚡"
	local lines = {}
	local list = {}
	for _, t in ipairs(templates:GetChildren()) do table.insert(list, t) end
	table.sort(list, function(a, b) return (a:GetAttribute("Order") or 0) < (b:GetAttribute("Order") or 0) end)
	for _, t in ipairs(list) do
		local cat = t:GetAttribute("Category")
		local icon = ICONS[t.Name] or (cat == "Buildings" and "🏢") or "📦"
		table.insert(lines, cat .. "|" .. t.Name .. "|" .. icon)
	end
	for _, n in ipairs(FDShared.creationNames or {}) do
		table.insert(lines, "Creations|" .. n .. "|" .. (ICONS[n] or "🔧"))
	end
	for _, g in ipairs(GENERATED) do
		table.insert(lines, "Props|" .. g.name .. "|" .. g.icon)
	end
	table.insert(lines, "Weapons|Ray Gun|" .. TOOLS["Ray Gun"])
	table.insert(lines, "Tools|Delete Tool|" .. TOOLS["Delete Tool"])

	------------------------------------------------------------ 3D pictures for the menu
	-- Still, script-free copies in ReplicatedStorage so every player's menu can show them.
	local previews = Instance.new("Folder")
	previews.Name = "FDSpawnPreviews"
	local STRIP = { "LuaSourceContainer", "Sound", "ParticleEmitter", "Fire", "Smoke", "Sparkles", "Light", "Beam",
		"Trail", "ProximityPrompt", "ClickDetector", "LayerCollector", "Humanoid", "Explosion", "ForceField", "JointInstance",
		"Constraint", "BodyMover", "Attachment", "ValueBase", "Configuration", "RemoteEvent", "RemoteFunction",
		"BindableEvent", "Animation", "Camera" }
	local function makePreview(src, name, budget)
		local ok, m = pcall(function()
			local c = src:Clone()
			local model = c
			if not c:IsA("Model") then -- tools and folders become a plain model
				model = Instance.new("Model")
				for _, ch in ipairs(c:GetChildren()) do ch.Parent = model end
				c:Destroy()
			end
			for _, d in ipairs(model:GetDescendants()) do
				for _, cls in ipairs(STRIP) do
					if d:IsA(cls) then d:Destroy() break end
				end
			end
			local parts = {}
			for _, d in ipairs(model:GetDescendants()) do
				if d:IsA("BasePart") then
					d.Anchored = true
					d.CanCollide, d.CanTouch, d.CanQuery = false, false, false
					if d.Transparency < 1 then table.insert(parts, d) else d:Destroy() end
				end
			end
			if #parts == 0 then model:Destroy() return nil end
			if #parts > budget then -- keep the biggest pieces so big things still load fast
				table.sort(parts, function(a, b) return a.Size.X * a.Size.Y * a.Size.Z > b.Size.X * b.Size.Y * b.Size.Z end)
				for i = budget + 1, #parts do parts[i]:Destroy() end
			end
			model.Name = name
			return model
		end)
		if ok and m then m.Parent = previews end
	end
	for _, t in ipairs(list) do
		local cat = t:GetAttribute("Category")
		makePreview(t, t.Name, cat == "Buildings" and 160 or 220)
	end
	for _, n in ipairs(FDShared.creationNames or {}) do
		local m = FDShared.makeCreationPreview and FDShared.makeCreationPreview(n)
		if m then makePreview(m, n, 100) m:Destroy() end
	end
	for _, g in ipairs(GENERATED) do
		local m = Instance.new("Model")
		if pcall(g.build, m, CFrame.new()) then makePreview(m, g.name, 100) end
		m:Destroy()
	end
	for n in pairs(TOOLS) do
		local tool = makeTool(n)
		makePreview(tool, n, 10)
		tool:Destroy()
	end
	previews.Parent = ReplicatedStorage

	local catalog = Instance.new("StringValue")
	catalog.Name = "FDSpawnCatalog"
	catalog.Value = table.concat(lines, "\n")
	catalog.Parent = ReplicatedStorage

	------------------------------------------------------------ placing things
	local function groundSpot(player, distance)
		local char = player.Character
		local root = char and char:FindFirstChild("HumanoidRootPart")
		if not root then return nil end
		local look = root.CFrame.LookVector
		local flat = Vector3.new(look.X, 0, look.Z)
		flat = flat.Magnitude > 0.1 and flat.Unit or Vector3.new(0, 0, -1)
		local pos = root.Position + flat * distance
		local params = RaycastParams.new()
		params.FilterType = Enum.RaycastFilterType.Exclude
		params.FilterDescendantsInstances = { char, spawned }
		local hit = workspace:Raycast(pos + Vector3.new(0, 40, 0), Vector3.new(0, -200, 0), params)
		local y = hit and hit.Position.Y or (root.Position.Y - 3)
		local at = Vector3.new(pos.X, y, pos.Z)
		return CFrame.lookAt(at, at + flat)
	end

	local function owned(player, kind)
		local n = {}
		for _, m in ipairs(spawned:GetChildren()) do
			if m:GetAttribute("Owner") == player.UserId and (not kind or m:GetAttribute("Kind") == kind) then
				table.insert(n, m)
			end
		end
		table.sort(n, function(a, b) return (a:GetAttribute("At") or 0) < (b:GetAttribute("At") or 0) end)
		return n
	end

	local function tag(m, player, kind)
		m:SetAttribute("Owner", player.UserId)
		m:SetAttribute("OwnerName", player.DisplayName)
		m:SetAttribute("Kind", kind)
		m:SetAttribute("At", os.clock())
	end

	local function placeTemplate(t, player)
		local copy = t:Clone()
		local bbCF, size = copy:GetBoundingBox()
		local dist = math.max(size.X, size.Z) / 2 + 6
		local spot = groundSpot(player, dist)
		if not spot then copy:Destroy() return nil end
		local pivotOffset = bbCF:ToObjectSpace(copy:GetPivot())
		-- the model's bounding box ends up standing on the ground, facing where the player looks
		local target = spot * CFrame.new(0, size.Y / 2 + 0.6, 0)
		copy:PivotTo(target * pivotOffset)
		return copy
	end

	local function say(player, text) remote:FireClient(player, "msg", text) end

	local lastUse = {}
	remote.OnServerEvent:Connect(function(player, cmd, a)
		if lastUse[player] and os.clock() - lastUse[player] < 0.4 then return end
		lastUse[player] = os.clock()

		if cmd == "spawn" and type(a) == "string" then
			if FDShared.roundActive then say(player, "Spawning is off during " .. tostring(FDShared.roundMode)) return end
			local hum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
			if not hum or hum.Health <= 0 then return end

			-- tools and weapons go in your backpack (one of each)
			local weapon = templates:FindFirstChild(a)
			if weapon and weapon:GetAttribute("Category") ~= "Weapons" then weapon = nil end
			if TOOLS[a] or weapon then
				local backpack = player:FindFirstChild("Backpack")
				if not backpack then return end
				for _, holder in ipairs({ backpack, player.Character }) do
					for _, t in ipairs(holder:GetChildren()) do
						if t:IsA("Tool") and t:GetAttribute("FDItem") == a then
							say(player, "You already have the " .. a)
							return
						end
					end
				end
				local tool = weapon and weapon:Clone() or makeTool(a)
				tool:SetAttribute("FDItem", a)
				tool.Parent = backpack
				say(player, a .. " added to your backpack")
				return
			end

			-- builder creations
			if table.find(FDShared.creationNames or {}, a) and FDShared.spawnCreation then
				local spot = groundSpot(player, 14)
				if spot and FDShared.spawnCreation(player, a, spot) then
					say(player, a .. " spawned - sit in the seat to drive (W/S, A/D)")
				end
				return
			end

			if #spawned:GetChildren() >= MAX_TOTAL then say(player, "The server is full of stuff - clear some first") return end

			local template = templates:FindFirstChild(a)
			local gen = generatedByName[a]
			if not template and not gen then return end
			local cat = template and template:GetAttribute("Category")
			local kind = (cat == "Vehicles" or cat == "Aircraft") and "vehicle" or (cat == "Buildings" and "building") or "prop"

			-- over the limit: remove your oldest one
			local mine = owned(player, kind)
			local limit = (kind == "vehicle" and MAX_VEHICLES) or (kind == "building" and MAX_BUILDINGS) or MAX_PROPS
			if #mine >= limit then mine[1]:Destroy() end

			local model
			if template then
				model = placeTemplate(template, player)
			else
				local spot = groundSpot(player, 12)
				if spot then
					model = Instance.new("Model")
					model.Name = gen.name
					local ok, err = pcall(gen.build, model, spot)
					if not ok then warn("Prop failed: " .. tostring(err)) model:Destroy() model = nil end
				end
			end
			if model then
				model.Name = player.Name .. " - " .. a
				tag(model, player, kind)
				model.Parent = spawned
			end
		elseif cmd == "undo" then
			local mine = owned(player)
			if #mine > 0 then mine[#mine]:Destroy() end
		elseif cmd == "clear" then
			for _, m in ipairs(owned(player)) do m:Destroy() end
		elseif cmd == "delete" and typeof(a) == "Instance" then
			-- remove one of your own things (or a build part, handled by the builder)
			local m = a
			while m and m.Parent ~= spawned do m = m.Parent end
			if m and m:GetAttribute("Owner") == player.UserId then m:Destroy() end
		end
	end)

	Players.PlayerRemoving:Connect(function(player)
		for _, m in ipairs(owned(player)) do m:Destroy() end
		lastUse[player] = nil
	end)

	-- Anything that falls out of the world is cleaned up
	task.spawn(function()
		while true do
			task.wait(10)
			for _, m in ipairs(spawned:GetChildren()) do
				local ok, pivot = pcall(function() return m:GetPivot() end)
				if ok and pivot.Position.Y < (FDShared.groundY or 0) - 300 then m:Destroy() end
			end
		end
	end)

	------------------------------------------------------------ guns (Ray Gun, and the game-mode guns)
	local gunRemote = Instance.new("RemoteEvent")
	gunRemote.Name = "FDGunFire"
	gunRemote.Parent = ReplicatedStorage

	local GUNS = {
		["Ray Gun"] = { damage = 20, cooldown = 0.35, color = Color3.fromRGB(80, 200, 255) },
		["Hunter Rifle"] = { damage = 34, cooldown = 0.6, color = Color3.fromRGB(255, 60, 60) },
		["Prop Gun"] = { damage = 25, cooldown = 0.45, color = Color3.fromRGB(255, 200, 60), missPenalty = 4 },
		["Zombie Blaster"] = { damage = 25, cooldown = 0.4, color = Color3.fromRGB(120, 255, 120) },
		["Sheriff Revolver"] = { damage = 100, cooldown = 1.4, color = Color3.fromRGB(255, 215, 80) },
	}
	FDShared.GUNS = GUNS

	local function humanoidOf(inst)
		local m = inst
		while m and m ~= workspace do
			if m:IsA("Model") then
				local h = m:FindFirstChildOfClass("Humanoid")
				if h then return h end
			end
			m = m.Parent
		end
		return nil
	end
	FDShared.humanoidOf = humanoidOf

	local lastShot = {}
	gunRemote.OnServerEvent:Connect(function(player, aim)
		if typeof(aim) ~= "Vector3" then return end
		local char = player.Character
		local tool = char and char:FindFirstChildOfClass("Tool")
		local gunName = tool and tool:GetAttribute("FDGun")
		local gun = gunName and GUNS[gunName]
		local head = char and char:FindFirstChild("Head")
		local hum = char and char:FindFirstChildOfClass("Humanoid")
		if not gun or not head or not hum or hum.Health <= 0 then return end
		if lastShot[player] and os.clock() - lastShot[player] < gun.cooldown * 0.9 then return end
		lastShot[player] = os.clock()

		local origin = head.Position
		local dir = aim - origin
		if dir.Magnitude < 0.5 then return end
		dir = dir.Unit * 500
		local params = RaycastParams.new()
		params.FilterType = Enum.RaycastFilterType.Exclude
		params.FilterDescendantsInstances = { char }
		local r = workspace:Raycast(origin, dir, params)
		local hitPos = r and r.Position or origin + dir

		local bolt = Instance.new("Part")
		bolt.Name = "RayBolt"
		bolt.Anchored, bolt.CanCollide, bolt.CanQuery = true, false, false
		bolt.Material = Enum.Material.Neon
		bolt.Color = gun.color
		local len = (hitPos - origin).Magnitude
		bolt.Size = Vector3.new(0.25, 0.25, len)
		bolt.CFrame = CFrame.lookAt(origin, hitPos) * CFrame.new(0, 0, -len / 2)
		bolt.Parent = workspace
		Debris:AddItem(bolt, 0.08)

		if not r then return end
		-- barrels go off when shot
		if r.Instance.Name == "ExplosiveBarrel" then
			local e = Instance.new("Explosion")
			e.Position = r.Instance.Position
			e.BlastRadius = 14
			e.Parent = workspace
			r.Instance:Destroy()
			return
		end
		local victim = humanoidOf(r.Instance)
		if victim and victim ~= hum and victim.Health > 0 then
			local allowed = true
			if FDShared.canDamage then allowed = FDShared.canDamage(player, victim, gunName) end
			if allowed then
				local tagValue = Instance.new("ObjectValue")
				tagValue.Name = "creator"
				tagValue.Value = player
				tagValue.Parent = victim
				Debris:AddItem(tagValue, 3)
				victim:TakeDamage(gun.damage)
			end
		elseif gun.missPenalty then
			hum:TakeDamage(gun.missPenalty) -- Prop Hunt: shooting the wrong thing hurts
		end
	end)
	Players.PlayerRemoving:Connect(function(p) lastShot[p] = nil end)
end)

---------------------------------------------------------------------
-- GAME MODES  -- tap "Modes", pick one, everyone votes.
--   Alone or together: Zombie Night, Star Hunt, Floor is Lava. 2+ players: Hide and Seek, Prop Hunt, Hunter, Zombie Infection, Floor is Lava, Tag
-- During a mode: no teleports, no spawning, builder only in Floor is Lava.
-- Rounds are played on the original map (the endless world is off limits).
---------------------------------------------------------------------
task.spawn(function()
	local Players = game:GetService("Players")
	local ReplicatedStorage = game:GetService("ReplicatedStorage")
	local RunService = game:GetService("RunService")

	local remote = Instance.new("RemoteEvent")
	remote.Name = "FDMode"
	remote.Parent = ReplicatedStorage

	local statusValue = Instance.new("StringValue")
	statusValue.Name = "FDModeStatus"
	statusValue.Parent = ReplicatedStorage

	-- min: how many players it needs (2 if it doesn't say)
	local MODES = {
		{ name = "Zombie Night", icon = "🌙", time = 270, hide = 5, min = 1, desc = "Alone or together. Blast 6 waves of zombies. Each wave is bigger." },
		{ name = "Star Hunt", icon = "⭐", time = 120, hide = 0, min = 1, desc = "Alone or together. Stars are hidden all over the map. Grab them before time runs out!" },
		{ name = "Hide and Seek", icon = "🙈", time = 180, hide = 30, desc = "2+ players. Seekers count to 30, then find everyone. Found hiders join the seekers." },
		{ name = "Prop Hunt", icon = "🗑", time = 180, hide = 30, desc = "2+ players. Hiders turn into props. Hunters shoot props - but missing hurts." },
		{ name = "Hunter", icon = "🎯", time = 150, hide = 10, desc = "2+ players. One hunter with a rifle. Everyone else runs and hides." },
		{ name = "Zombie Infection", icon = "🧟", time = 180, hide = 8, desc = "2+ players. Zombies infect by touch. Humans have blasters. Survive!" },
		{ name = "Floor is Lava", icon = "🌋", time = 150, hide = 0, min = 1, desc = "Alone or together. The lava rises. Climb buildings or build up to survive." },
		{ name = "Tag", icon = "🏃", time = 120, hide = 3, desc = "2+ players. Don't be IT. Whoever was IT the least time wins." },
		{ name = "Murder Mystery", icon = "🔪", time = 180, hide = 6, desc = "2+ players. One secret Murderer, one secret Sheriff. Act innocent, read people, don't shoot the wrong one." },
	}
	local byName = {}
	local menu = {}
	for _, m in ipairs(MODES) do
		byName[m.name] = m
		table.insert(menu, m.name .. "|" .. m.icon .. "|" .. m.desc)
	end
	local menuValue = Instance.new("StringValue")
	menuValue.Name = "FDModeList"
	menuValue.Value = table.concat(menu, "\n")
	menuValue.Parent = ReplicatedStorage

	------------------------------------------------------------ helpers
	local function rootOf(p)
		return p.Character and p.Character:FindFirstChild("HumanoidRootPart")
	end
	local function humOf(p)
		return p.Character and p.Character:FindFirstChildOfClass("Humanoid")
	end
	local function alive(p)
		local h = humOf(p)
		return h and h.Health > 0 and rootOf(p) ~= nil
	end
	local function setRole(p, role)
		p:SetAttribute("FDRole", role)
	end
	local function role(p)
		return p:GetAttribute("FDRole")
	end
	local function announce(text, color)
		remote:FireAllClients("banner", text, color)
	end
	local function tell(p, text, color)
		remote:FireClient(p, "banner", text, color)
	end
	local function shuffled(list)
		local t = table.clone(list)
		for i = #t, 2, -1 do
			local j = math.random(1, i)
			t[i], t[j] = t[j], t[i]
		end
		return t
	end
	local function highlight(p, color)
		local char = p.Character
		if not char then return end
		local old = char:FindFirstChild("FDHighlight")
		if old then old:Destroy() end
		if not color then return end
		local h = Instance.new("Highlight")
		h.Name = "FDHighlight"
		h.FillColor = color
		h.OutlineColor = color
		h.FillTransparency = 0.6
		h.DepthMode = Enum.HighlightDepthMode.Occluded
		h.Parent = char
	end
	local function setSpeed(p, speed)
		local h = humOf(p)
		if h then h.WalkSpeed = speed end
	end
	local function freeze(p, on)
		local r = rootOf(p)
		if r then r.Anchored = on end
		p:SetAttribute("FDBlind", on or nil)
	end
	local function giveGun(p, name)
		if not FDShared.makeTool then return end
		local tool = FDShared.makeTool("Ray Gun")
		tool.Name = name
		tool:SetAttribute("FDGun", name)
		tool.Parent = p:FindFirstChild("Backpack")
	end
	local function addWin(p)
		local ls = p:FindFirstChild("leaderstats")
		if ls and ls:FindFirstChild("Wins") then ls.Wins.Value += 1 end
	end

	-- the play area is the original map
	local function inArea(pos)
		local mn, mx = FDShared.mapMin, FDShared.mapMax
		if not mn then return true end
		return pos.X > mn.X - 40 and pos.X < mx.X + 40 and pos.Z > mn.Z - 40 and pos.Z < mx.Z + 40
	end
	local function spawnSpot()
		local s = workspace:FindFirstChild("SpawnLocation", true)
		if s and s:IsA("BasePart") then return s.CFrame + Vector3.new(0, 5, 0) end
		return CFrame.new(0, (FDShared.groundY or 0) + 6, 0)
	end

	-- spectator box above the map for players who are out
	local box
	local function makeBox()
		local mn, mx = FDShared.mapMin or Vector3.zero, FDShared.mapMax or Vector3.zero
		local c = Vector3.new((mn.X + mx.X) / 2, mx.Y + 80, (mn.Z + mx.Z) / 2)
		box = Instance.new("Model")
		box.Name = "SpectatorBox"
		local function wall(size, off, transparent)
			local p = Instance.new("Part")
			p.Anchored = true
			p.Size = size
			p.CFrame = CFrame.new(c + off)
			p.Material = transparent and Enum.Material.Glass or Enum.Material.SmoothPlastic
			p.Transparency = transparent and 0.7 or 0
			p.Color = Color3.fromRGB(40, 40, 50)
			p.Parent = box
		end
		wall(Vector3.new(40, 1, 40), Vector3.zero)
		wall(Vector3.new(40, 10, 1), Vector3.new(0, 5, 20), true)
		wall(Vector3.new(40, 10, 1), Vector3.new(0, 5, -20), true)
		wall(Vector3.new(1, 10, 40), Vector3.new(20, 5, 0), true)
		wall(Vector3.new(1, 10, 40), Vector3.new(-20, 5, 0), true)
		box.Parent = workspace
		return CFrame.new(c + Vector3.new(0, 4, 0))
	end
	local boxSpot
	local function sendOut(p, why)
		setRole(p, "Out")
		freeze(p, false)
		highlight(p, nil)
		if why then tell(p, why, Color3.fromRGB(255, 120, 120)) end
		local char = p.Character
		if char and boxSpot then char:PivotTo(boxSpot) end
	end

	------------------------------------------------------------ prop hunt disguises
	local propChoices = {}
	local function buildPropChoices()
		propChoices = {}
		local t = FDShared.templates
		if t then
			for _, m in ipairs(t:GetChildren()) do
				if m:GetAttribute("Category") == "Props" then
					local ok, size = pcall(function() return m:GetExtentsSize() end)
					if ok and size.Magnitude < 16 then table.insert(propChoices, m) end
				end
			end
		end
		-- simple made-up props so there are always some
		local function simple(name, size, color, material, shape)
			local m = Instance.new("Model")
			m.Name = name
			local p = Instance.new("Part")
			p.Size = size
			p.Color = color
			p.Material = material
			if shape then p.Shape = shape end
			p.Parent = m
			m.PrimaryPart = p
			table.insert(propChoices, m)
		end
		simple("Crate", Vector3.new(4, 4, 4), Color3.fromRGB(150, 105, 60), Enum.Material.WoodPlanks)
		simple("Barrel", Vector3.new(3, 4, 3), Color3.fromRGB(200, 40, 30), Enum.Material.Metal)
		simple("Ball", Vector3.new(4, 4, 4), Color3.fromRGB(240, 200, 60), Enum.Material.SmoothPlastic, Enum.PartType.Ball)
		simple("Rock", Vector3.new(5, 3, 4), Color3.fromRGB(110, 110, 110), Enum.Material.Slate)
	end

	local function disguise(p)
		local char = p.Character
		local root = rootOf(p)
		local hum = humOf(p)
		if not char or not root or not hum or #propChoices == 0 then return end
		local old = char:FindFirstChild("FDDisguise")
		if old then old:Destroy() end
		for _, d in ipairs(char:GetDescendants()) do
			if d:IsA("BasePart") and d ~= root then
				d.Transparency = 1
			elseif d:IsA("Decal") then
				d.Transparency = 1
			end
		end
		hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
		local template = propChoices[math.random(1, #propChoices)]
		local prop = template:Clone()
		prop.Name = "FDDisguise"
		for _, d in ipairs(prop:GetDescendants()) do
			if d:IsA("BaseScript") then d:Destroy() end
		end
		local bbCF, size = prop:GetBoundingBox()
		local groundOffset = hum.HipHeight + root.Size.Y / 2
		local yaw = CFrame.new(root.Position) * CFrame.Angles(0, select(2, root.CFrame:ToEulerAnglesYXZ()), 0)
		local target = yaw * CFrame.new(0, -groundOffset + size.Y / 2, 0)
		prop:PivotTo(target * bbCF:ToObjectSpace(prop:GetPivot()))
		for _, d in ipairs(prop:GetDescendants()) do
			if d:IsA("BasePart") then
				d.Anchored = false
				d.CanCollide = false
				d.Massless = true
				d.CanQuery = true
				local w = Instance.new("WeldConstraint")
				w.Part0, w.Part1 = root, d
				w.Parent = d
			end
		end
		prop.Parent = char
		p:SetAttribute("FDProp", template.Name)
	end

	------------------------------------------------------------ round state
	local round = nil -- { mode, endsAt, hideUntil, started, data }
	local watchDeath -- set below
	local vote = nil  -- { mode, yes = {}, no = {}, endsAt }

	local function participants()
		local t = {}
		for _, p in ipairs(Players:GetPlayers()) do
			if role(p) and role(p) ~= "Out" then table.insert(t, p) end
		end
		return t
	end
	local function withRole(r)
		local t = {}
		for _, p in ipairs(Players:GetPlayers()) do
			if role(p) == r and alive(p) then table.insert(t, p) end
		end
		return t
	end

	-- who can shoot whom with the mode guns
	FDShared.canDamage = function(attacker, victimHum, gunName)
		if not round then return true end
		local victim = Players:GetPlayerFromCharacter(victimHum.Parent)
		if not victim then return true end
		local a, v = role(attacker), role(victim)
		if round.mode == "Prop Hunt" then return a == "Hunter" and v == "Prop" end
		if round.mode == "Hunter" then return a == "Hunter" and v == "Runner" end
		if round.mode == "Zombie Infection" then return a == "Human" and v == "Zombie" end
		if round.mode == "Murder Mystery" and gunName == "Sheriff Revolver" then
			local secret = round.data.secret or {}
			if secret[victim] ~= "Murderer" then
				-- shot an innocent: the shooter goes down too
				task.defer(function()
					local h = humOf(attacker)
					if h then h.Health = 0 end
					tell(attacker, "You shot an innocent! You're out.", Color3.fromRGB(255, 90, 90))
				end)
			end
			return true
		end
		return false
	end

	-- what each mode does: setup(players), onTick() -> result text or nil, onCharacter(p)
	local LOGIC = {}

	local armMurderMystery -- Murder Mystery: gives the knife / revolver (defined below)
	local function applyRole(p)
		local r = role(p)
		if r == "Seeker" then
			highlight(p, Color3.fromRGB(255, 80, 80)); setSpeed(p, 20)
		elseif r == "Hider" or r == "Runner" or r == "Human" then
			highlight(p, nil); setSpeed(p, r == "Runner" and 18 or 16)
		elseif r == "Hunter" then
			highlight(p, Color3.fromRGB(255, 60, 60)); setSpeed(p, 20)
			local gunName = round and round.mode == "Prop Hunt" and "Prop Gun" or "Hunter Rifle"
			local bp = p:FindFirstChild("Backpack")
			if bp and not bp:FindFirstChild(gunName) and not (p.Character and p.Character:FindFirstChild(gunName)) then giveGun(p, gunName) end
		elseif r == "Prop" then
			setSpeed(p, 16); disguise(p)
		elseif r == "Zombie" then
			highlight(p, Color3.fromRGB(90, 255, 90)); setSpeed(p, 21)
			local h = humOf(p)
			if h then h.MaxHealth = 200; h.Health = 200 end
			for _, d in ipairs(p.Character and p.Character:GetChildren() or {}) do
				if d:IsA("BasePart") and d.Name ~= "HumanoidRootPart" then d.Color = Color3.fromRGB(110, 170, 90) end
			end
		elseif r == "It" then
			highlight(p, Color3.fromRGB(255, 120, 0)); setSpeed(p, 20)
		elseif r == "Player" then
			highlight(p, nil); setSpeed(p, 16)
			if round and round.mode == "Murder Mystery" then armMurderMystery(p) end
		end
		if r == "Human" then
			local bp = p:FindFirstChild("Backpack")
			if bp and not bp:FindFirstChild("Zombie Blaster") and not (p.Character and p.Character:FindFirstChild("Zombie Blaster")) then giveGun(p, "Zombie Blaster") end
		end
	end

	local function pickSome(list, ratio)
		local n = math.max(1, math.floor(#list / ratio))
		local s = shuffled(list)
		local chosen = {}
		for i = 1, n do chosen[s[i]] = true end
		return chosen
	end

	local function nearby(a, b, dist)
		local ra, rb = rootOf(a), rootOf(b)
		return ra and rb and (ra.Position - rb.Position).Magnitude <= dist
	end

	-- Zombie Night: computer zombies, so one player is enough ------------
	local function groundAt(x, z, fromY) -- the first solid thing under a point
		local params = RaycastParams.new()
		params.FilterType = Enum.RaycastFilterType.Exclude
		params.FilterDescendantsInstances = { box }
		return workspace:Raycast(Vector3.new(x, fromY, z), Vector3.new(0, -400, 0), params)
	end
	local function makeZombie(at, hp, speed, big)
		local m = Instance.new("Model")
		m.Name = big and "Big Zombie" or "Zombie"
		local k = big and 1.6 or 1
		local root = Instance.new("Part")
		root.Name, root.Size, root.Transparency = "HumanoidRootPart", Vector3.new(2, 2, 1) * k, 1
		root.CFrame = CFrame.new(at + Vector3.new(0, 3 * k, 0))
		root.Parent = m
		local function limb(name, size, off, color)
			local p = Instance.new("Part")
			p.Name, p.Size, p.Color, p.Material = name, size * k, color, Enum.Material.SmoothPlastic
			p.CanCollide, p.Massless = false, true
			p.CFrame = root.CFrame * CFrame.new(off * k)
			local w = Instance.new("WeldConstraint")
			w.Part0, w.Part1, w.Parent = root, p, p
			p.Parent = m
			return p
		end
		local skin, shirt, jeans = Color3.fromRGB(110, 170, 90), Color3.fromRGB(90, 70, 110), Color3.fromRGB(50, 60, 90)
		limb("Torso", Vector3.new(2, 2, 1), Vector3.zero, shirt)
		local head = limb("Head", Vector3.new(1.3, 1.3, 1.3), Vector3.new(0, 1.65, 0), skin)
		for _, s in ipairs({ -1, 1 }) do
			limb("Arm", Vector3.new(0.9, 0.9, 2.2), Vector3.new(s * 1.45, 0.5, -1), skin)
			limb("Leg", Vector3.new(0.95, 2, 1), Vector3.new(s * 0.5, -2, 0), jeans)
			limb("Eye", Vector3.new(0.3, 0.3, 0.1), Vector3.new(s * 0.3, 1.75, -0.67), Color3.fromRGB(255, 60, 60)).Material = Enum.Material.Neon
		end
		local hum = Instance.new("Humanoid")
		hum.RigType, hum.HipHeight, hum.RequiresNeck, hum.BreakJointsOnDeath = Enum.HumanoidRigType.R15, 2 * k, false, false
		hum.MaxHealth, hum.Health, hum.WalkSpeed = hp, hp, speed
		hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
		hum.Parent = m
		m.PrimaryPart = root
		-- a health bar over the head
		local bar = Instance.new("BillboardGui")
		bar.Size, bar.StudsOffset, bar.MaxDistance = UDim2.fromScale(3 * k, 0.35), Vector3.new(0, 1.6 * k, 0), 120
		bar.Parent = head
		local back = Instance.new("Frame")
		back.Size, back.BackgroundColor3, back.BorderSizePixel = UDim2.fromScale(1, 1), Color3.fromRGB(30, 30, 30), 0
		back.Parent = bar
		local fill = Instance.new("Frame")
		fill.Size, fill.BackgroundColor3, fill.BorderSizePixel = UDim2.fromScale(1, 1), Color3.fromRGB(110, 230, 90), 0
		fill.Parent = back
		hum.HealthChanged:Connect(function(h) fill.Size = UDim2.fromScale(math.clamp(h / hp, 0, 1), 1) end)
		m.Parent = workspace
		pcall(function() root:SetNetworkOwner(nil) end)
		return { m = m, root = root, hum = hum, big = big, stuck = 0, last = at, bite = 0, pathAt = 0 }
	end
	local WAVES = 6
	local function spawnZombie(d)
		local list = withRole("Human")
		if #list == 0 then return end
		local p = rootOf(list[math.random(1, #list)]).Position
		local floor = FDShared.groundY or 0
		local at = spawnSpot().Position - Vector3.new(0, 5, 0)
		for _ = 1, 14 do -- on the street, not on a roof, and not right on top of anyone
			local a, far = math.random() * 6.283, math.random(38, 75)
			local x, z = p.X + math.cos(a) * far, p.Z + math.sin(a) * far
			if inArea(Vector3.new(x, 0, z)) then
				local hit = groundAt(x, z, math.max(p.Y, floor) + 60)
				if hit and math.abs(hit.Position.Y - floor) < 5 then at = hit.Position break end
			end
		end
		local big = d.wave % 3 == 0 and d.toCome == 1
		local z = makeZombie(at, big and 250 + 60 * round.count or 30 + d.wave * 8, big and 9 or 8 + d.wave, big)
		d.zombies[z] = true
	end
	LOGIC["Zombie Night"] = {
		setup = function(list)
			for _, p in ipairs(list) do setRole(p, "Human") end
			round.data = { zombies = {}, wave = 0, toCome = 0, nextAt = 0, kos = {} }
		end,
		tick = function()
			local d, now = round.data, os.clock()
			local people = withRole("Human")
			if #people == 0 then
				for _, p in ipairs(Players:GetPlayers()) do if role(p) == "Human" then return nil end end -- still coming back
				return LOGIC["Zombie Night"].allOut(), nil
			end
			if now < round.hideUntil then d.note = "Get ready!" return nil end
			local left = 0
			for z in pairs(d.zombies) do
				if z.hum.Health <= 0 or not z.root.Parent or z.root.Position.Y < (FDShared.groundY or 0) - 60 then
					d.zombies[z] = nil
					if z.root.Parent then
						for _, p in ipairs(z.m:GetDescendants()) do if p:IsA("BasePart") and p ~= z.root then p.Color = Color3.fromRGB(60, 90, 55) p.Transparency = 0.4 end end
						z.root.CanCollide = false
					end
					game:GetService("Debris"):AddItem(z.m, 0.6)
				else left += 1 end
			end
			if d.toCome == 0 and left == 0 then
				if d.wave >= WAVES then return "🌙 You survived all " .. WAVES .. " waves!", "Human" end
				d.wave += 1
				d.toCome = 3 + math.floor(d.wave * 1.6) + (round.count - 1) * 2
				d.nextAt = now + (d.wave == 1 and 0 or 4)
				for _, p in ipairs(people) do local h = humOf(p) h.Health = math.min(h.MaxHealth, h.Health + 40) end
				announce("🌙 WAVE " .. d.wave .. (d.wave % 3 == 0 and "  -  a BIG one is coming!" or ""), Color3.fromRGB(150, 255, 130))
			end
			if d.toCome > 0 and now >= d.nextAt and left < 12 then
				spawnZombie(d)
				d.toCome -= 1
				d.nextAt = now + 0.7
			end
			for z in pairs(d.zombies) do
				local me = z.root.Position
				local best, far = nil, math.huge
				for _, p in ipairs(people) do local q = (rootOf(p).Position - me).Magnitude if q < far then best, far = p, q end end
				if best then
					local goal = rootOf(best).Position
					if far > 12 and now > z.pathAt then -- walk round buildings
						z.pathAt = now + 1 + math.random() * 0.5
						task.spawn(function()
							local path = game:GetService("PathfindingService"):CreatePath({ AgentRadius = 2, AgentHeight = 5, AgentCanJump = true })
							local ok = pcall(function() path:ComputeAsync(me, goal) end)
							z.path = ok and path.Status == Enum.PathStatus.Success and path:GetWaypoints() or nil
							z.step = 2
						end)
					end
					local go = goal
					if far > 12 and z.path and z.path[z.step] then
						local q = z.path[z.step]
						if (Vector3.new(q.Position.X, me.Y, q.Position.Z) - me).Magnitude < 4 then z.step += 1 q = z.path[z.step] end
						if q then go = q.Position if q.Action == Enum.PathWaypointAction.Jump then z.hum.Jump = true end end
					end
					z.hum:MoveTo(go)
					if (me - z.last).Magnitude < 0.4 and far > 6 then z.stuck += 1 if z.stuck > 4 then z.stuck = 0 z.hum.Jump = true end else z.stuck = 0 end
					z.last = me
					if far < (z.big and 7.5 or 5) and now > z.bite then
						z.bite = now + 1.2
						humOf(best):TakeDamage(z.big and 25 or 10)
					end
				end
			end
			d.note = "Wave " .. d.wave .. " of " .. WAVES .. "  Zombies: " .. left + d.toCome
			return nil
		end,
		timeUp = function() return "Morning came on wave " .. round.data.wave .. " of " .. WAVES .. ". So close!", nil end,
		died = function() return "The zombies got you!" end,
		allOut = function() return "The zombies win on wave " .. math.max(1, round.data.wave) .. " of " .. WAVES end,
		cleanup = function() for z in pairs(round.data.zombies or {}) do z.m:Destroy() end end,
	}

	-- Star Hunt ----------------------------------------------------------
	LOGIC["Star Hunt"] = {
		setup = function(list)
			for _, p in ipairs(list) do setRole(p, "Player") end
			local mn, mx = FDShared.mapMin or Vector3.new(-200, 0, -200), FDShared.mapMax or Vector3.new(200, 0, 200)
			local floor, c = FDShared.groundY or 0, spawnSpot().Position
			local d = { stars = {}, got = {}, total = 12 + (#list - 1) * 4 }
			round.data = d
			for i = 1, d.total do
				local at
				for _ = 1, 20 do -- near enough to run to, and somewhere you can stand
					local a, far = math.random() * 6.283, 20 + math.random() * 160
					local x, z = math.clamp(c.X + math.cos(a) * far, mn.X + 5, mx.X - 5), math.clamp(c.Z + math.sin(a) * far, mn.Z + 5, mx.Z - 5)
					local hit = groundAt(x, z, floor + 45)
					if hit and hit.Position.Y > floor - 6 and hit.Position.Y < floor + 22 and hit.Normal.Y > 0.7 then at = hit.Position break end
				end
				at = at or c + Vector3.new(i * 3 - 18, -4, 12)
				local s = Instance.new("Part")
				s.Name, s.Shape, s.Size, s.Material, s.Color = "Star", Enum.PartType.Ball, Vector3.new(3, 3, 3), Enum.Material.Neon, Color3.fromRGB(255, 215, 60)
				s.Anchored, s.CanCollide, s.CanQuery = true, false, false
				s.CFrame = CFrame.new(at + Vector3.new(0, 3, 0))
				local glow = Instance.new("PointLight")
				glow.Color, glow.Range, glow.Brightness = s.Color, 14, 3
				glow.Parent = s
				local tag = Instance.new("BillboardGui") -- seen through walls, so nobody is stuck on the last one
				tag.Size, tag.AlwaysOnTop, tag.MaxDistance = UDim2.fromOffset(26, 26), true, 110
				tag.Parent = s
				local t = Instance.new("TextLabel")
				t.Size, t.BackgroundTransparency, t.TextScaled, t.Text = UDim2.fromScale(1, 1), 1, true, "⭐"
				t.Parent = tag
				s.Parent = workspace
				d.stars[s] = true
			end
		end,
		tick = function()
			local d, left = round.data, 0
			for s in pairs(d.stars) do
				local taken
				for _, p in ipairs(withRole("Player")) do if (rootOf(p).Position - s.Position).Magnitude < 6 then taken = p break end end
				if taken then
					d.stars[s] = nil
					s:Destroy()
					d.got[taken] = (d.got[taken] or 0) + 1
					tell(taken, "⭐ " .. d.got[taken] .. (d.got[taken] == 1 and " star" or " stars"), Color3.fromRGB(255, 220, 80))
				else left += 1 end
			end
			d.note = "Stars left: " .. left
			if left == 0 then return LOGIC["Star Hunt"].best("All the stars are found! ", true) end
			return nil
		end,
		best = function(text, all)
			local d, top, n = round.data, nil, 0
			for p, k in pairs(d.got) do if p.Parent == Players and k > n then top, n = p, k end end
			if not top then return text .. "Nobody found a star.", nil end
			if round.count < 2 then -- alone, you have to find every one to win
				if all then addWin(top) return "⭐ You found all " .. d.total .. " stars in " .. math.floor(os.clock() - round.started) .. " seconds!", nil end
				return text .. "You found " .. n .. " of " .. d.total .. ".", nil
			end
			addWin(top)
			return text .. top.DisplayName .. " wins with " .. n .. "!", nil
		end,
		timeUp = function() return LOGIC["Star Hunt"].best("Time's up! ", false) end,
		cleanup = function() for s in pairs(round.data.stars or {}) do s:Destroy() end end,
	}

	-- Hide and Seek -----------------------------------------------------
	LOGIC["Hide and Seek"] = {
		setup = function(list)
			local seekers = pickSome(list, 5)
			for _, p in ipairs(list) do setRole(p, seekers[p] and "Seeker" or "Hider") end
		end,
		tick = function()
			if os.clock() < round.hideUntil then return nil end
			for _, s in ipairs(withRole("Seeker")) do
				for _, h in ipairs(withRole("Hider")) do
					if nearby(s, h, 6) then
						setRole(h, "Seeker")
						applyRole(h)
						announce(h.DisplayName .. " was found by " .. s.DisplayName, Color3.fromRGB(255, 200, 80))
					end
				end
			end
			if #withRole("Hider") == 0 then return "Seekers found everyone!", "Seeker" end
			return nil
		end,
		timeUp = function() return "Hiders win!", "Hider" end,
	}

	-- Prop Hunt ----------------------------------------------------------
	LOGIC["Prop Hunt"] = {
		setup = function(list)
			buildPropChoices()
			local hunters = pickSome(list, 4)
			for _, p in ipairs(list) do setRole(p, hunters[p] and "Hunter" or "Prop") end
		end,
		tick = function()
			if #withRole("Prop") == 0 then return "Hunters found every prop!", "Hunter" end
			if #withRole("Hunter") == 0 then return "The hunters are gone - props win!", "Prop" end
			return nil
		end,
		timeUp = function() return "Props win!", "Prop" end,
		died = function(p)
			if role(p) == "Prop" then return "You were found!" end
			return nil -- hunters respawn
		end,
	}

	-- Hunter -------------------------------------------------------------
	LOGIC["Hunter"] = {
		setup = function(list)
			local hunters = pickSome(list, 6)
			for _, p in ipairs(list) do setRole(p, hunters[p] and "Hunter" or "Runner") end
		end,
		tick = function()
			if #withRole("Runner") == 0 then return "The hunter got everyone!", "Hunter" end
			return nil
		end,
		timeUp = function() return "Runners survived!", "Runner" end,
		died = function(p)
			if role(p) == "Runner" then return "The hunter got you!" end
			return nil
		end,
	}

	-- Zombie Infection ---------------------------------------------------
	LOGIC["Zombie Infection"] = {
		setup = function(list)
			local zombies = pickSome(list, 6)
			for _, p in ipairs(list) do setRole(p, zombies[p] and "Zombie" or "Human") end
		end,
		tick = function()
			if os.clock() < round.hideUntil then return nil end
			for _, z in ipairs(withRole("Zombie")) do
				for _, h in ipairs(withRole("Human")) do
					if nearby(z, h, 5) then
						setRole(h, "Zombie")
						local bp = h:FindFirstChild("Backpack")
						for _, c in ipairs({ bp, h.Character }) do
							local g = c and c:FindFirstChild("Zombie Blaster")
							if g then g:Destroy() end
						end
						applyRole(h)
						announce("🧟 " .. h.DisplayName .. " was infected!", Color3.fromRGB(120, 255, 120))
					end
				end
			end
			if #withRole("Human") == 0 and #withRole("Zombie") > 0 then return "Everyone is a zombie!", "Zombie" end
			return nil
		end,
		timeUp = function() return "Humans survived!", "Human" end,
		died = function() return nil end, -- zombies and humans both respawn as what they were
	}

	-- Floor is Lava ------------------------------------------------------
	LOGIC["Floor is Lava"] = {
		setup = function(list)
			for _, p in ipairs(list) do setRole(p, "Player") end
			local mn, mx = FDShared.mapMin or Vector3.new(-500, 0, -500), FDShared.mapMax or Vector3.new(500, 0, 500)
			local lava = Instance.new("Part")
			lava.Name = "Lava"
			lava.Anchored = true
			lava.CanCollide = false
			lava.Material = Enum.Material.Neon
			lava.Color = Color3.fromRGB(255, 90, 20)
			lava.Transparency = 0.15
			lava.Parent = workspace
			round.data.lava = lava
			round.data.base = (FDShared.groundY or 0) - 30
			round.data.sizeXZ = Vector3.new(mx.X - mn.X + 400, 0, mx.Z - mn.Z + 400)
			round.data.center = Vector3.new((mn.X + mx.X) / 2, 0, (mn.Z + mx.Z) / 2)
			FDShared.allowBuild = true
		end,
		tick = function()
			local d = round.data
			local t = os.clock() - round.started
			local top = (FDShared.groundY or 0) - 2 + math.max(0, t - 10) * 0.75 -- starts after 10s, then rises
			local h = top - d.base
			d.lava.Size = Vector3.new(d.sizeXZ.X, math.max(1, h), d.sizeXZ.Z)
			d.lava.CFrame = CFrame.new(d.center.X, d.base + h / 2, d.center.Z)
			for _, p in ipairs(withRole("Player")) do
				local r = rootOf(p)
				if r and r.Position.Y - 2.5 < top and inArea(r.Position) then
					local hum = humOf(p)
					if hum then hum.Health = 0 end
				end
			end
			local left = withRole("Player")
			if #left == 1 and round.count > 1 then return left[1].DisplayName .. " is the last one standing!", "Player" end
			if #left == 0 then return "The lava got everyone!", nil end
			return nil
		end,
		timeUp = function() return "Survivors win!", "Player" end,
		died = function() return "You fell in the lava!" end,
		allOut = function() return "The lava got everyone!" end,
		cleanup = function()
			if round.data.lava then round.data.lava:Destroy() end
			FDShared.allowBuild = false
		end,
	}

	-- Tag ----------------------------------------------------------------
	LOGIC["Tag"] = {
		setup = function(list)
			round.data.itTime = {}
			round.data.safeUntil = {}
			local first = list[math.random(1, #list)]
			for _, p in ipairs(list) do setRole(p, p == first and "It" or "Player") end
		end,
		tick = function(dt)
			local d = round.data
			for _, it in ipairs(withRole("It")) do
				d.itTime[it] = (d.itTime[it] or 0) + dt
				if os.clock() > round.hideUntil and (d.safeUntil[it] or 0) < os.clock() then
					for _, p in ipairs(withRole("Player")) do
						if nearby(it, p, 5) then
							setRole(it, "Player"); applyRole(it)
							setRole(p, "It"); applyRole(p)
							d.safeUntil[p] = os.clock() + 3 -- no tag-backs for 3 seconds
							announce(p.DisplayName .. " is IT!", Color3.fromRGB(255, 150, 40))
							break
						end
					end
				end
			end
			return nil
		end,
		timeUp = function()
			local best, bestT = nil, math.huge
			for _, p in ipairs(participants()) do
				local t = round.data.itTime[p] or 0
				if t < bestT then best, bestT = p, t end
			end
			if best then
				addWin(best)
				return best.DisplayName .. " wins - only " .. math.floor(bestT) .. "s as IT!", nil
			end
			return "Time's up!", nil
		end,
	}

	-- Murder Mystery -----------------------------------------------------
	-- Everyone looks the same and is a "Player". Only the server (and each player
	-- for themselves) knows who the Murderer and the Sheriff are.
	local function makeKnife()
		local tool = Instance.new("Tool")
		tool.Name = "Knife"
		tool.CanBeDropped = false
		tool.ToolTip = "Get close and click"
		local handle = Instance.new("Part")
		handle.Name = "Handle"
		handle.Size = Vector3.new(0.3, 0.3, 2.2)
		handle.Color = Color3.fromRGB(200, 205, 215)
		handle.Material = Enum.Material.Metal
		handle.CanCollide = false
		handle.Parent = tool
		tool.GripForward = Vector3.new(0, -1, 0)
		tool.GripUp = Vector3.new(0, 0, 1)
		tool.GripPos = Vector3.new(0, 0, -0.6)
		local lastStab = 0
		tool.Activated:Connect(function()
			if not round or round.mode ~= "Murder Mystery" or os.clock() < (round.hideUntil or 0) then return end
			if os.clock() - lastStab < 0.8 then return end
			lastStab = os.clock()
			local owner = Players:GetPlayerFromCharacter(tool.Parent)
			local secret = round.data.secret or {}
			if not owner or secret[owner] ~= "Murderer" then return end
			local best, bestD = nil, 7
			for _, p in ipairs(withRole("Player")) do
				if p ~= owner then
					local ra, rb = rootOf(owner), rootOf(p)
					local d = ra and rb and (ra.Position - rb.Position).Magnitude
					if d and d < bestD then best, bestD = p, d end
				end
			end
			if best then
				local h = humOf(best)
				if h then
					local tag = Instance.new("ObjectValue")
					tag.Name = "creator"
					tag.Value = owner
					tag.Parent = h
					h.Health = 0
				end
			end
		end)
		return tool
	end
	local function hasTool(p, name)
		local bp = p:FindFirstChild("Backpack")
		return (bp and bp:FindFirstChild(name)) or (p.Character and p.Character:FindFirstChild(name))
	end
	armMurderMystery = function(p)
		local secret = round and round.data.secret
		if not secret then return end
		local bp = p:FindFirstChild("Backpack")
		if not bp then return end
		if secret[p] == "Murderer" and not hasTool(p, "Knife") then
			makeKnife().Parent = bp
		elseif secret[p] == "Sheriff" and not hasTool(p, "Sheriff Revolver") then
			giveGun(p, "Sheriff Revolver")
		end
	end
	local function murdererOf()
		for p, r in pairs(round.data.secret or {}) do
			if r == "Murderer" then return p end
		end
		return nil
	end

	LOGIC["Murder Mystery"] = {
		setup = function(list)
			local s = shuffled(list)
			round.data.secret = {}
			for i, p in ipairs(s) do
				round.data.secret[p] = (i == 1 and "Murderer") or (i == 2 and "Sheriff") or "Innocent"
				setRole(p, "Player")
			end
		end,
		reveal = function(p)
			local r = round.data.secret[p]
			if r == "Murderer" then
				tell(p, "🔪 You are the MURDERER. Act normal. Get close and stab.", Color3.fromRGB(255, 70, 70))
			elseif r == "Sheriff" then
				tell(p, "🔫 You are the SHERIFF. One shot - make sure it's the Murderer.", Color3.fromRGB(90, 170, 255))
			else
				tell(p, "🙂 You are INNOCENT. Watch everyone. Who's acting weird?", Color3.fromRGB(150, 255, 150))
			end
		end,
		tick = function()
			local m = murdererOf()
			if not m or m.Parent ~= Players or role(m) ~= "Player" or not alive(m) then
				return "The Murderer (" .. (m and m.DisplayName or "?") .. ") was stopped! Innocents win", "Player"
			end
			local others = 0
			for _, p in ipairs(withRole("Player")) do
				if p ~= m then others += 1 end
			end
			if others == 0 then return "🔪 " .. m.DisplayName .. " the Murderer got everyone!", "Player" end
			return nil
		end,
		timeUp = function()
			local m = murdererOf()
			if m then setRole(m, "Out") end
			return "⏰ Innocents survived! The Murderer was " .. (m and m.DisplayName or "?"), "Player"
		end,
		died = function(p)
			local secret = round.data.secret
			if secret[p] == "Sheriff" then
				-- someone innocent secretly picks the revolver up
				local candidates = {}
				for _, q in ipairs(withRole("Player")) do
					if q ~= p and secret[q] == "Innocent" then table.insert(candidates, q) end
				end
				if #candidates > 0 then
					local heir = candidates[math.random(1, #candidates)]
					secret[heir] = "Sheriff"
					secret[p] = "Innocent"
					armMurderMystery(heir)
					tell(heir, "🔫 You picked up the Sheriff's revolver! You're the Sheriff now.", Color3.fromRGB(90, 170, 255))
					announce("🔫 The Sheriff is down... someone picked up the revolver", Color3.fromRGB(255, 215, 80))
				end
			end
			return "You were taken out! Watch from the box."
		end,
	}

	------------------------------------------------------------ running a round
	local function respawnAll()
		for _, p in ipairs(Players:GetPlayers()) do
			task.spawn(function()
				pcall(function() p:LoadCharacter() end)
			end)
		end
		task.wait(1.5)
	end

	local function endRound(text, winnerRole)
		if not round then return end
		local logic = LOGIC[round.mode]
		if winnerRole then
			for _, p in ipairs(Players:GetPlayers()) do
				if role(p) == winnerRole then addWin(p) end
			end
		end
		announce("🏁 " .. text, Color3.fromRGB(255, 215, 70))
		statusValue.Value = round.mode:upper() .. "  ·  " .. text
		if logic.cleanup then pcall(logic.cleanup) end
		task.wait(5)
		round = nil
		FDShared.roundActive, FDShared.roundMode = false, nil
		FDShared.allowBuild = false
		for _, p in ipairs(Players:GetPlayers()) do
			p:SetAttribute("FDRole", nil)
			p:SetAttribute("FDBlind", nil)
			p:SetAttribute("FDProp", nil)
		end
		if box then box:Destroy(); box = nil end
		statusValue.Value = ""
		respawnAll()
		announce("Back to free play!", Color3.fromRGB(150, 220, 255))
	end

	local function startRound(modeName)
		local mode = byName[modeName]
		if not mode or round then return end
		FDShared.roundActive, FDShared.roundMode = true, modeName
		round = { mode = modeName, data = {}, started = os.clock() }
		boxSpot = makeBox()
		respawnAll()

		local list = {}
		for _, p in ipairs(Players:GetPlayers()) do
			if p.Character then table.insert(list, p) end
		end
		round.count = #list
		if #list < (mode.min or 2) then
			announce("Not enough players for " .. modeName, Color3.fromRGB(255, 120, 120))
			round = nil
			FDShared.roundActive, FDShared.roundMode = false, nil
			if box then box:Destroy(); box = nil end
			return
		end

		local logic = LOGIC[modeName]
		local ok, err = pcall(logic.setup, list)
		if not ok then
			warn("Mode setup failed: " .. tostring(err))
			endRound("Something went wrong - mode cancelled", nil)
			return
		end
		round.ready = true
		round.started = os.clock()
		round.hideUntil = os.clock() + mode.hide
		round.endsAt = round.hideUntil + mode.time
		for _, p in ipairs(list) do
			applyRole(p)
			if p.Character then watchDeath(p, p.Character) end
			if logic.reveal then
				logic.reveal(p)
			else
				tell(p, mode.icon .. " " .. modeName:upper() .. " - you are " .. (role(p) == "Player" and "playing" or ("a " .. role(p))), Color3.fromRGB(255, 215, 70))
			end
		end
		-- seekers / hunters / zombies wait with their eyes closed
		if mode.hide > 0 then
			for _, p in ipairs(list) do
				local r = role(p)
				if r == "Seeker" or r == "Hunter" or r == "Zombie" or r == "It" then freeze(p, true) end
			end
			task.delay(mode.hide, function()
				for _, p in ipairs(Players:GetPlayers()) do
					if p:GetAttribute("FDBlind") then freeze(p, false) end
				end
				if round then announce("Ready or not, here they come!", Color3.fromRGB(255, 100, 100)) end
			end)
		end

		-- main loop
		local last = os.clock()
		while round and round.mode == modeName do
			task.wait(0.2)
			local now = os.clock()
			local dt = now - last
			last = now
			-- keep everyone on the map
			for _, p in ipairs(participants()) do
				local r = rootOf(p)
				if r and not inArea(r.Position) then
					p.Character:PivotTo(spawnSpot())
					tell(p, "Stay on the map during " .. modeName)
				end
			end
			local okTick, result, winnerRole = pcall(logic.tick, dt)
			if not okTick then warn("Mode tick failed: " .. tostring(result)) end
			-- status line
			local hiding = now < round.hideUntil
			local left = math.max(0, math.ceil((hiding and round.hideUntil or round.endsAt) - now))
			local counts = {}
			local seen = {}
			for _, p in ipairs(participants()) do
				local r = role(p)
				if r and not seen[r] then seen[r] = 0; table.insert(counts, r) end
				if r then seen[r] += 1 end
			end
			local parts = {}
			for _, r in ipairs(counts) do table.insert(parts, r .. "s: " .. seen[r]) end
			statusValue.Value = ("%s %s  ·  %s %d:%02d  ·  %s"):format(mode.icon, modeName:upper(), hiding and (mode.min and "Starts in" or "Hiding") or "Time", left // 60, left % 60, round.data.note or table.concat(parts, "  "))

			if okTick and result then
				endRound(result, winnerRole)
				return
			end
			if now >= round.endsAt then
				local text, wr = logic.timeUp()
				endRound(text, wr)
				return
			end
			if #participants() < 1 then
				endRound(logic.allOut and logic.allOut() or "Everyone left", nil)
				return
			end
		end
	end

	-- deaths and respawns during a round
	local function onCharacter(p, char)
		if not round or not round.ready then return end
		local hum = char:WaitForChild("Humanoid", 5)
		task.wait(0.2)
		local r = role(p)
		if r == nil then
			-- joined during the round: watch from the box
			sendOut(p, "A " .. round.mode .. " round is on - you'll join the next one")
		elseif r == "Out" then
			if boxSpot then char:PivotTo(boxSpot) end
		else
			applyRole(p)
		end
		watchDeath(p, char)
	end
	watchDeath = function(p, char)
		local hum = char:FindFirstChildOfClass("Humanoid")
		if not hum or hum:GetAttribute("FDWatched") then return end
		hum:SetAttribute("FDWatched", true)
		hum.Died:Connect(function()
			if not round or role(p) == "Out" or role(p) == nil then return end
			local logic = LOGIC[round.mode]
			local why = logic.died and logic.died(p)
			if why then
				setRole(p, "Out")
				tell(p, why, Color3.fromRGB(255, 120, 120))
			end
			task.wait(3)
			if p.Parent == Players and round then pcall(function() p:LoadCharacter() end) end
		end)
	end
	local function hook(p)
		p.CharacterAdded:Connect(function(char) onCharacter(p, char) end)
	end
	Players.PlayerAdded:Connect(hook)
	for _, p in ipairs(Players:GetPlayers()) do hook(p) end

	------------------------------------------------------------ voting
	local lastProposal = {}
	local function finishVote()
		if not vote then return end
		local v = vote
		vote = nil
		local yes, no = 0, 0
		for _ in pairs(v.yes) do yes += 1 end
		for _ in pairs(v.no) do no += 1 end
		remote:FireAllClients("voteEnd")
		if yes > no then
			announce(v.mode .. " starts now! (" .. yes .. " yes, " .. no .. " no)", Color3.fromRGB(120, 255, 120))
			task.wait(2)
			startRound(v.mode)
		else
			announce("Vote failed for " .. v.mode .. " (" .. yes .. " yes, " .. no .. " no)", Color3.fromRGB(255, 120, 120))
		end
	end

	remote.OnServerEvent:Connect(function(player, cmd, a)
		if cmd == "propose" and type(a) == "string" and byName[a] then
			if round then tell(player, "A round is already running") return end
			if vote then tell(player, "A vote is already happening") return end
			if #Players:GetPlayers() < (byName[a].min or 2) then tell(player, a .. " needs 2 players. Alone, try Zombie Night, Star Hunt or Floor is Lava!") return end
			if #Players:GetPlayers() > 1 and lastProposal[player] and os.clock() - lastProposal[player] < 45 then tell(player, "Wait a bit before starting another vote") return end
			lastProposal[player] = os.clock()
			vote = { mode = a, yes = { [player] = true }, no = {}, endsAt = os.clock() + 15 }
			remote:FireAllClients("vote", a, player.DisplayName, 15, byName[a].desc)
			local myVote = vote
			task.spawn(function()
				while vote == myVote and os.clock() < myVote.endsAt do
					local total = 0
					for _ in pairs(myVote.yes) do total += 1 end
					for _ in pairs(myVote.no) do total += 1 end
					if total >= #Players:GetPlayers() then break end
					task.wait(0.25)
				end
				if vote == myVote then finishVote() end
			end)
		elseif cmd == "vote" and vote then
			vote.yes[player], vote.no[player] = nil, nil
			if a == true then vote.yes[player] = true else vote.no[player] = true end
		elseif cmd == "changeProp" and round and round.mode == "Prop Hunt" and role(player) == "Prop" then
			local last = player:GetAttribute("FDPropChanged") or 0
			if os.clock() - last >= 4 then
				player:SetAttribute("FDPropChanged", os.clock())
				disguise(player)
			end
		end
	end)
	Players.PlayerRemoving:Connect(function(p)
		lastProposal[p] = nil
		if vote then vote.yes[p], vote.no[p] = nil, nil end
	end)
end)

---------------------------------------------------------------------
-- ADMIN POWERS (owner only): open with the red ADMIN button or chat ;commands
---------------------------------------------------------------------
task.spawn(function()
	local ADAPTER = {
		game = "FD's Game",
		stats = { "Minutes", "Wins" },
		items = { "Ray Gun", "Hunter Rifle", "Prop Gun", "Zombie Blaster", "Delete Tool" },
	}
	function ADAPTER.get(p, s)
		local ls = p:FindFirstChild("leaderstats")
		return ls and ls:FindFirstChild(s) and ls[s].Value or 0
	end
	function ADAPTER.set(p, s, n)
		local ls = p:FindFirstChild("leaderstats")
		if ls and ls:FindFirstChild(s) then ls[s].Value = math.max(0, math.floor(n)) end
	end
	function ADAPTER.resetAll(p)
		for _, s in ipairs(ADAPTER.stats) do ADAPTER.set(p, s, 0) end
	end
	if store then
		ADAPTER.offline = { store = store, key = function(id) return "p_" .. id end, set = function(d, s, n) d[s] = math.max(0, math.floor(n)) end }
	end
	function ADAPTER.give(p, item)
		if not FDShared.makeTool then return end
		local t = FDShared.makeTool(item == "Delete Tool" and "Delete Tool" or "Ray Gun")
		if item ~= "Delete Tool" then
			t.Name = item
			t:SetAttribute("FDGun", item)
		end
		t.Parent = p:FindFirstChild("Backpack")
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

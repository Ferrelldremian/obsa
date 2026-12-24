-- >>> EXTRAS (made by roblox-games/extras/inject.py, don't edit here)
task.spawn(function() -- EXTRAS: levels, daily quests, daily gift, trails and pets. Made in roblox-games/extras, put in by inject.py
	local CFG = { loaded = "StatsLoaded", stats = { "Coins", "Wins", "Kills" }, attrs = { InMatch = { starts = "Matches" } }, xp = { Coins = 1, Wins = 30, Matches = 15, Time = 6 },
		quests = { { "Matches", 3, "Play 3 matches", 100 }, { "Coins", 60, "Earn 60 coins", 100 }, { "Time", 10, "Play for 10 minutes", 80 }, { "Studs", 3000, "Run 3,000 studs", 80 }, { "Matches", 6, "Play 6 matches", 150 }, { "Coins", 150, "Earn 150 coins", 160 } } }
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
-- Shared with the admin tools further down
local BattlesShared = {}

---------------------------------------------------------------------
-- ARSENAL: random weapons + abilities for every player each match
-- (PlayerManager calls Events.GiveLoadout when a player spawns in the arena)
---------------------------------------------------------------------
do
	local ServerStorage = game:GetService("ServerStorage")
	local ReplicatedStorage = game:GetService("ReplicatedStorage")
	local Players = game:GetService("Players")
	local Debris = game:GetService("Debris")

	local events = ServerStorage:WaitForChild("Events")
	local giveLoadout = Instance.new("BindableFunction")
	giveLoadout.Name = "GiveLoadout"
	giveLoadout.Parent = events

	local action = Instance.new("RemoteEvent")
	action.Name = "BattleAction"
	action.Parent = ReplicatedStorage

	local function feed()
		return ReplicatedStorage:FindFirstChild("BattleFeed")
	end

	-------------------------------------------------------------- helpers
	local function tagAndDamage(attacker, humanoid, amount)
		if not humanoid or humanoid.Health <= 0 then return end
		if humanoid.Parent == attacker.Character then return end
		if humanoid.Parent:FindFirstChildOfClass("ForceField") then return end
		-- no friendly fire in team modes
		local victim = Players:GetPlayerFromCharacter(humanoid.Parent)
		local myTeam = attacker:GetAttribute("BTeam")
		if victim and myTeam and victim:GetAttribute("BTeam") == myTeam then return end
		-- Traitor mode: traitors can't hurt each other (the list lives in ServerStorage, hidden from players)
		local traitorSet = ServerStorage:FindFirstChild("TraitorSet")
		if victim and traitorSet and traitorSet:FindFirstChild(tostring(attacker.UserId)) and traitorSet:FindFirstChild(tostring(victim.UserId)) then return end
		for _, v in ipairs(humanoid:GetChildren()) do
			if v.Name == "creator" then v:Destroy() end
		end
		local tag = Instance.new("ObjectValue")
		tag.Name = "creator"
		tag.Value = attacker
		tag.Parent = humanoid
		Debris:AddItem(tag, 3)
		humanoid:TakeDamage(amount)
	end

	local function humanoidFrom(part)
		local model = part and part:FindFirstAncestorOfClass("Model")
		return model and model:FindFirstChildOfClass("Humanoid")
	end

	local function knock(humanoid, velocity)
		local p = Players:GetPlayerFromCharacter(humanoid.Parent)
		if p then
			action:FireClient(p, "knock", velocity)
		else
			local root = humanoid.Parent:FindFirstChild("HumanoidRootPart")
			if root then root.AssemblyLinearVelocity += velocity end
		end
	end

	local function rayParams(char)
		local params = RaycastParams.new()
		params.FilterType = Enum.RaycastFilterType.Exclude
		params.FilterDescendantsInstances = { char }
		return params
	end

	local function beam(from, to, color, width, life)
		local dist = (to - from).Magnitude
		local p = Instance.new("Part")
		p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch = true, false, false, false
		p.Material = Enum.Material.Neon
		p.Color = color
		p.Size = Vector3.new(width, width, dist)
		p.CFrame = CFrame.lookAt(from, to) * CFrame.new(0, 0, -dist / 2)
		p.Parent = workspace
		Debris:AddItem(p, life or 0.08)
	end

	local function boom(pos, radius, maxDamage, attacker, color)
		local fx = Instance.new("Part")
		fx.Shape = Enum.PartType.Ball
		fx.Anchored, fx.CanCollide, fx.CanQuery, fx.CanTouch = true, false, false, false
		fx.Material = Enum.Material.Neon
		fx.Color = color or Color3.fromRGB(255, 140, 40)
		fx.Transparency = 0.3
		fx.Size = Vector3.new(radius * 2, radius * 2, radius * 2)
		fx.Position = pos
		fx.Parent = workspace
		Debris:AddItem(fx, 0.15)
		local hit = {}
		for _, part in ipairs(workspace:GetPartBoundsInRadius(pos, radius)) do
			local hum = humanoidFrom(part)
			if hum and not hit[hum] then
				hit[hum] = true
				local root = hum.Parent:FindFirstChild("HumanoidRootPart")
				local d = root and (root.Position - pos).Magnitude or radius
				local dmg = maxDamage * math.clamp(1 - d / radius, 0.3, 1)
				if hum.Parent == attacker.Character then dmg = dmg * 0.35 end -- self damage is lower
				if hum.Parent == attacker.Character then
					hum:TakeDamage(dmg)
				else
					tagAndDamage(attacker, hum, dmg)
				end
				if root then
					knock(hum, ((root.Position - pos).Unit + Vector3.new(0, 0.8, 0)) * 60)
				end
			end
		end
	end

	-------------------------------------------------------------- weapons
	-- fire(player, char, origin, target) is called when the player clicks
	local WEAPONS = {
		Blaster = {
			color = Color3.fromRGB(80, 200, 255), cooldown = 0.3,
			desc = "Fast laser shots",
			fire = function(player, char, origin, target)
				local dir = (target - origin).Unit * 300
				local r = workspace:Raycast(origin, dir, rayParams(char))
				local endPos = r and r.Position or origin + dir
				beam(origin, endPos, Color3.fromRGB(80, 200, 255), 0.25)
				if r then tagAndDamage(player, humanoidFrom(r.Instance), 18) end
			end,
		},
		Shotgun = {
			color = Color3.fromRGB(160, 110, 60), cooldown = 1.0,
			desc = "Huge damage up close",
			fire = function(player, char, origin, target)
				local base = (target - origin).Unit
				for i = 1, 7 do
					local spread = CFrame.lookAt(Vector3.zero, base) * CFrame.Angles(math.rad(math.random(-7, 7)), math.rad(math.random(-7, 7)), 0)
					local dir = spread.LookVector * 70
					local r = workspace:Raycast(origin, dir, rayParams(char))
					beam(origin, r and r.Position or origin + dir, Color3.fromRGB(255, 220, 120), 0.12)
					if r then tagAndDamage(player, humanoidFrom(r.Instance), 9) end
				end
			end,
		},
		Sniper = {
			color = Color3.fromRGB(40, 40, 50), cooldown = 2.2,
			desc = "One big long-range hit",
			fire = function(player, char, origin, target)
				local dir = (target - origin).Unit * 900
				local r = workspace:Raycast(origin, dir, rayParams(char))
				beam(origin, r and r.Position or origin + dir, Color3.fromRGB(255, 60, 60), 0.35, 0.25)
				if r then
					local hum = humanoidFrom(r.Instance)
					local dmg = (r.Instance.Name == "Head") and 100 or 65
					tagAndDamage(player, hum, dmg)
				end
			end,
		},
		["Grenade Launcher"] = {
			color = Color3.fromRGB(60, 120, 60), cooldown = 2.0,
			desc = "Bouncy explosive grenades",
			fire = function(player, char, origin, target)
				local g = Instance.new("Part")
				g.Shape = Enum.PartType.Ball
				g.Size = Vector3.new(1.2, 1.2, 1.2)
				g.Color = Color3.fromRGB(50, 90, 40)
				g.CFrame = CFrame.new(origin + (target - origin).Unit * 3)
				g.CanCollide = true
				g.Parent = workspace
				g:SetNetworkOwner(nil)
				local dir = (target - origin).Unit
				g.AssemblyLinearVelocity = dir * 90 + Vector3.new(0, 25, 0)
				task.delay(1.6, function()
					if g.Parent then
						local pos = g.Position
						g:Destroy()
						boom(pos, 13, 55, player)
					end
				end)
			end,
		},
		["Freeze Ray"] = {
			color = Color3.fromRGB(170, 240, 255), cooldown = 1.1,
			desc = "Slows enemies down",
			fire = function(player, char, origin, target)
				local dir = (target - origin).Unit * 120
				local r = workspace:Raycast(origin, dir, rayParams(char))
				beam(origin, r and r.Position or origin + dir, Color3.fromRGB(170, 240, 255), 0.4, 0.15)
				local hum = r and humanoidFrom(r.Instance)
				if hum and hum.Parent ~= char then
					tagAndDamage(player, hum, 12)
					hum.WalkSpeed = 6
					hum:SetAttribute("FrozenUntil", os.clock() + 2.5)
					task.delay(2.5, function()
						if hum.Parent and (hum:GetAttribute("FrozenUntil") or 0) <= os.clock() + 0.05 then
							hum.WalkSpeed = 16
						end
					end)
				end
			end,
		},
		Flamethrower = {
			color = Color3.fromRGB(200, 60, 20), cooldown = 0.15,
			desc = "Short range, burns fast",
			fire = function(player, char, origin, target)
				local dir = (target - origin).Unit
				local tip = origin + dir * 16
				beam(origin, tip, Color3.fromRGB(255, math.random(80, 160), 20), 1.4, 0.1)
				for _, part in ipairs(workspace:GetPartBoundsInRadius(origin + dir * 9, 7)) do
					local hum = humanoidFrom(part)
					if hum and hum.Parent ~= char then
						tagAndDamage(player, hum, 2)
					end
				end
			end,
		},
		["Knockback Hammer"] = {
			color = Color3.fromRGB(150, 150, 160), cooldown = 0.9,
			desc = "Smash players into the air",
			fire = function(player, char, origin, target)
				local root = char:FindFirstChild("HumanoidRootPart")
				if not root then return end
				local front = root.Position + root.CFrame.LookVector * 4
				local done = {}
				for _, part in ipairs(workspace:GetPartBoundsInRadius(front, 5)) do
					local hum = humanoidFrom(part)
					if hum and hum.Parent ~= char and not done[hum] then
						done[hum] = true
						tagAndDamage(player, hum, 22)
						knock(hum, root.CFrame.LookVector * 90 + Vector3.new(0, 70, 0))
					end
				end
			end,
		},
	}
	local WEAPON_NAMES = {}
	for name in pairs(WEAPONS) do table.insert(WEAPON_NAMES, name) end
	table.sort(WEAPON_NAMES)

	local CLASSICS = { "Weapon", "Weapon2", "ClassicRocketLauncher", "ClassicTrowel" }

	local function makeTool(name)
		local def = WEAPONS[name]
		local tool = Instance.new("Tool")
		tool.Name = name
		tool.ToolTip = def.desc
		tool.CanBeDropped = false
		tool:SetAttribute("BWeapon", name)
		local handle = Instance.new("Part")
		handle.Name = "Handle"
		handle.Size = name == "Knockback Hammer" and Vector3.new(1, 4, 1) or Vector3.new(0.6, 0.8, 2.6)
		handle.Color = def.color
		handle.Material = Enum.Material.SmoothPlastic
		handle.CanCollide = false
		handle.Massless = true
		handle.Parent = tool
		if name == "Knockback Hammer" then
			tool.GripPos = Vector3.new(0, -1, 0)
			local head = Instance.new("Part")
			head.Size = Vector3.new(2.4, 1.4, 1.4)
			head.Color = Color3.fromRGB(110, 110, 120)
			head.Material = Enum.Material.Metal
			head.CanCollide, head.Massless = false, true
			head.CFrame = handle.CFrame * CFrame.new(0, 2.3, 0)
			head.Parent = tool
			local w = Instance.new("WeldConstraint")
			w.Part0, w.Part1 = handle, head
			w.Parent = head
		else
			local glow = Instance.new("Part")
			glow.Size = Vector3.new(0.3, 0.3, 0.3)
			glow.Material = Enum.Material.Neon
			glow.Color = def.color
			glow.CanCollide, glow.Massless = false, true
			glow.CFrame = handle.CFrame * CFrame.new(0, 0, -1.4)
			glow.Name = "Tip"
			glow.Parent = tool
			local w = Instance.new("WeldConstraint")
			w.Part0, w.Part1 = handle, glow
			w.Parent = glow
		end
		return tool
	end

	-------------------------------------------------------------- abilities
	local ABILITIES = {
		Dash = { cooldown = 5, desc = "Burst forward", run = function(player, char, hum, root, aim)
			action:FireClient(player, "dash")
		end },
		Blink = { cooldown = 8, desc = "Teleport where you aim (max 35 studs)", run = function(player, char, hum, root, aim)
			local dir = aim - root.Position
			if dir.Magnitude > 35 then dir = dir.Unit * 35 end
			local r = workspace:Raycast(root.Position, dir, rayParams(char))
			local dest = r and (r.Position - dir.Unit * 3) or (root.Position + dir)
			char:PivotTo(CFrame.new(dest + Vector3.new(0, 2, 0)) * root.CFrame.Rotation)
		end },
		Heal = { cooldown = 14, desc = "Heal 45 health", run = function(player, char, hum)
			hum.Health = math.min(hum.MaxHealth, hum.Health + 45)
		end },
		Shield = { cooldown = 15, desc = "3 seconds of no damage", run = function(player, char)
			local ff = Instance.new("ForceField")
			ff.Parent = char
			Debris:AddItem(ff, 3)
		end },
		["Speed Boost"] = { cooldown = 12, desc = "Run super fast for 5s", run = function(player, char, hum)
			hum.WalkSpeed = 34
			task.delay(5, function() if hum.Parent then hum.WalkSpeed = 16 end end)
		end },
		["Ground Slam"] = { cooldown = 10, desc = "Damage and launch everyone near you", run = function(player, char, hum, root)
			boom(root.Position - Vector3.new(0, 2, 0), 15, 30, player, Color3.fromRGB(200, 170, 120))
		end },
		Invisibility = { cooldown = 15, desc = "Almost invisible for 4s", run = function(player, char)
			for _, d in ipairs(char:GetDescendants()) do
				if d:IsA("BasePart") and d.Name ~= "HumanoidRootPart" then
					d:SetAttribute("OldT", d.Transparency)
					d.Transparency = 0.93
				elseif d:IsA("Decal") then
					d.Transparency = 1
				end
			end
			task.delay(4, function()
				for _, d in ipairs(char:GetDescendants()) do
					if d:IsA("BasePart") and d:GetAttribute("OldT") then
						d.Transparency = d:GetAttribute("OldT")
					elseif d:IsA("Decal") then
						d.Transparency = 0
					end
				end
			end)
		end },
		["Super Jump"] = { cooldown = 6, desc = "Jump really high", run = function(player)
			action:FireClient(player, "superjump")
		end },
	}
	local ABILITY_NAMES = {}
	for name in pairs(ABILITIES) do table.insert(ABILITY_NAMES, name) end
	table.sort(ABILITY_NAMES)

	-------------------------------------------------------------- loadouts
	-- A shuffled "bag" so players in the same match get different things
	local weaponBag, abilityBag = {}, {}
	local function draw(bag, source)
		if #bag == 0 then
			for _, v in ipairs(source) do table.insert(bag, v) end
			for i = #bag, 2, -1 do
				local j = math.random(1, i)
				bag[i], bag[j] = bag[j], bag[i]
			end
		end
		return table.remove(bag)
	end

	local state = {} -- [player] = { weapon, ability, lastFire, lastAbility }

	-- opts (from the game mode): weapon = fixed weapon, extra = a second weapon,
	-- noClassic = skip the classic Roblox weapon, ability = fixed ability
	giveLoadout.OnInvoke = function(player, character, opts)
		opts = type(opts) == "table" and opts or {}
		local weaponName = (opts.weapon and WEAPONS[opts.weapon]) and opts.weapon or draw(weaponBag, WEAPON_NAMES)
		local abilityName = (opts.ability and ABILITIES[opts.ability]) and opts.ability or draw(abilityBag, ABILITY_NAMES)
		local tool = makeTool(weaponName)
		tool.Parent = player:FindFirstChild("Backpack") or character
		if opts.extra and WEAPONS[opts.extra] then
			local second = makeTool(opts.extra)
			second.Parent = player:FindFirstChild("Backpack") or character
		end

		if not opts.noClassic then
			local classicName = CLASSICS[math.random(1, #CLASSICS)]
			local classic = ServerStorage:FindFirstChild(classicName)
			if classic then classic:Clone().Parent = player:FindFirstChild("Backpack") or character end
		end

		state[player] = { weapon = weaponName, extra = opts.extra, ability = abilityName, lastFire = 0, lastAbility = -100 }
		player:SetAttribute("WeaponName", weaponName)
		player:SetAttribute("WeaponDesc", WEAPONS[weaponName].desc)
		player:SetAttribute("Ability", abilityName)
		player:SetAttribute("AbilityDesc", ABILITIES[abilityName].desc)
		player:SetAttribute("AbilityCooldown", ABILITIES[abilityName].cooldown)
		player:SetAttribute("InMatch", true)
		action:FireClient(player, "loadout", weaponName, WEAPONS[weaponName].desc, abilityName, ABILITIES[abilityName].desc, ABILITIES[abilityName].cooldown)
		return weaponName, abilityName
	end

	Players.PlayerRemoving:Connect(function(p) state[p] = nil end)

	-- Admin: hand out any arsenal weapon (works in the lobby too)
	BattlesShared.weaponNames = WEAPON_NAMES
	BattlesShared.giveWeapon = function(player, name)
		if not WEAPONS[name] then return end
		local s = state[player]
		if not s then
			s = { weapon = name, ability = ABILITY_NAMES[1], lastFire = 0, lastAbility = -100 }
			state[player] = s
		end
		s.adminWeapons = s.adminWeapons or {}
		s.adminWeapons[name] = true
		player:SetAttribute("AdminArmed", true)
		makeTool(name).Parent = player:FindFirstChild("Backpack")
	end

	action.OnServerEvent:Connect(function(player, kind, aim)
		local s = state[player]
		local char = player.Character
		local hum = char and char:FindFirstChildOfClass("Humanoid")
		local root = char and char:FindFirstChild("HumanoidRootPart")
		if not s or not hum or hum.Health <= 0 or not root then return end
		if not player:GetAttribute("InMatch") and not player:GetAttribute("AdminArmed") then return end
		if typeof(aim) ~= "Vector3" then return end

		if kind == "fire" then
			local tool = char:FindFirstChildOfClass("Tool")
			local held = tool and tool:GetAttribute("BWeapon")
			if not held or (held ~= s.weapon and held ~= s.extra and not (s.adminWeapons and s.adminWeapons[held])) then return end
			local def = WEAPONS[held]
			local now = os.clock()
			if now - s.lastFire < def.cooldown * 0.9 then return end
			s.lastFire = now
			local head = char:FindFirstChild("Head")
			local origin = head and head.Position or root.Position
			if (aim - origin).Magnitude < 0.5 then aim = origin + root.CFrame.LookVector * 50 end
			def.fire(player, char, origin, aim)
		elseif kind == "ability" then
			local def = ABILITIES[s.ability]
			local now = os.clock()
			if now - s.lastAbility < def.cooldown then return end
			s.lastAbility = now
			def.run(player, char, hum, root, aim)
			action:FireClient(player, "abilityUsed", def.cooldown)
		end
	end)
end

-- Services
-- Load ServerStorage service where the ModuleScripts are located
local ServerStorage = game:GetService("ServerStorage")
-- Load Players service which is needed to check the player count during intermission 
local Players = game:GetService("Players")


-- Module Scripts
local moduleScripts = ServerStorage:WaitForChild("ModuleScripts")
local matchManager = require(moduleScripts:WaitForChild("MatchManager"))
local gameSettings = require(moduleScripts:WaitForChild("GameSettings"))
local displayManager = require(moduleScripts:WaitForChild("DisplayManager"))

-- Events
local events = ServerStorage:WaitForChild("Events")
local matchEnd = events:WaitForChild("MatchEnd")



---------------------------------------------------------------------
-- ADMIN POWERS (owner only): open with the red ADMIN button or chat ;commands
---------------------------------------------------------------------
task.spawn(function()
	local ADAPTER = {
		game = "Battles",
		stats = { "Kills", "Wins", "Coins" },
		items = BattlesShared.weaponNames or {},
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
	local okS, statsStore = pcall(function() return game:GetService("DataStoreService"):GetDataStore("BattlesStats_v1") end)
	if okS and statsStore then
		ADAPTER.offline = { store = statsStore, key = function(id) return "p_" .. id end, set = function(d, s, n) d[s] = math.max(0, math.floor(n)) end }
	end
	function ADAPTER.give(p, item)
		if BattlesShared.giveWeapon then BattlesShared.giveWeapon(p, item) end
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

-- Mode voting: 3 random modes are offered during every intermission
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local playerManager = require(moduleScripts:WaitForChild("PlayerManager"))

local voteOptions = Instance.new("StringValue")
voteOptions.Name = "BattleVoteOptions" -- "name|icon|desc" lines, empty when no vote is open
voteOptions.Parent = ReplicatedStorage
local voteCounts = Instance.new("StringValue")
voteCounts.Name = "BattleVoteCounts" -- "2,0,1"
voteCounts.Parent = ReplicatedStorage
local voteRemote = Instance.new("RemoteEvent")
voteRemote.Name = "BattleVote"
voteRemote.Parent = ReplicatedStorage

local currentOptions = {}
local votes = {} -- [player] = option index

local function refreshCounts()
	local c = {}
	for i = 1, #currentOptions do c[i] = 0 end
	for p, i in pairs(votes) do
		if p.Parent == Players and c[i] then c[i] += 1 end
	end
	voteCounts.Value = table.concat(c, ",")
	return c
end

voteRemote.OnServerEvent:Connect(function(player, index)
	if type(index) ~= "number" or not currentOptions[index] then return end
	votes[player] = index
	refreshCounts()
end)
Players.PlayerRemoving:Connect(function(p)
	votes[p] = nil
	refreshCounts()
end)

local function openVote()
	local pool = {}
	local n = #Players:GetPlayers()
	for _, m in ipairs(gameSettings.modes) do
		if n >= (m.minPlayers or 0) then table.insert(pool, m) end
	end
	for i = #pool, 2, -1 do
		local j = math.random(1, i)
		pool[i], pool[j] = pool[j], pool[i]
	end
	currentOptions = { pool[1], pool[2], pool[3] }
	votes = {}
	local lines = {}
	for _, m in ipairs(currentOptions) do
		table.insert(lines, m.name .. "|" .. m.icon .. "|" .. m.desc)
	end
	voteOptions.Value = table.concat(lines, "\n")
	refreshCounts()
end

local function closeVote()
	local c = refreshCounts()
	local best, bestN = {}, -1
	for i, n in ipairs(c) do
		if n > bestN then best, bestN = { i }, n elseif n == bestN then table.insert(best, i) end
	end
	local chosen = currentOptions[best[math.random(1, #best)]] or gameSettings.modes[1]
	voteOptions.Value = ""
	currentOptions = {}
	votes = {}
	return chosen
end

-- Main game loop
while true do
	-- Wait until there are enough players
	while #Players:GetPlayers() < gameSettings.minimumPlayers do
		displayManager.updateStatus(("Waiting for players (%d/%d) - invite a friend!"):format(#Players:GetPlayers(), gameSettings.minimumPlayers))
		task.wait(1)
	end

	-- Intermission countdown + vote for the next mode
	openVote()
	for t = gameSettings.intermissionDuration, 1, -1 do
		if #Players:GetPlayers() < gameSettings.minimumPlayers then break end
		displayManager.updateStatus(("Vote for the next mode!  Battle in %d"):format(t))
		task.wait(1)
	end
	local chosen = closeVote()

	if #Players:GetPlayers() < gameSettings.minimumPlayers then
		continue
	end

	playerManager.setMode(chosen)
	if #Players:GetPlayers() < (chosen.minPlayers or 0) then
		for _, q in ipairs(gameSettings.modes) do if q.bots then chosen = q break end end
	end -- somebody left during the vote
	displayManager.updateStatus(chosen.icon .. " " .. chosen.name .. " - get ready!")
	print("Intermission over. Mode: " .. chosen.name)
	task.wait(gameSettings.transitionTime)
	matchManager.prepareGame()

	-- wait for the match to end
	local endState = matchEnd.Event:Wait()
	local endStatus = matchManager.getEndStatus(endState)
	displayManager.updateStatus(endStatus)

	matchManager.cleanupMatch()
	task.wait(gameSettings.transitionTime)

	matchManager.resetMatch()
end

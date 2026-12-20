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

	action.OnServerEvent:Connect(function(player, kind, aim)
		local s = state[player]
		local char = player.Character
		local hum = char and char:FindFirstChildOfClass("Humanoid")
		local root = char and char:FindFirstChild("HumanoidRootPart")
		if not s or not hum or hum.Health <= 0 or not root then return end
		if not player:GetAttribute("InMatch") then return end
		if typeof(aim) ~= "Vector3" then return end

		if kind == "fire" then
			local tool = char:FindFirstChildOfClass("Tool")
			local held = tool and tool:GetAttribute("BWeapon")
			if not held or (held ~= s.weapon and held ~= s.extra) then return end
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

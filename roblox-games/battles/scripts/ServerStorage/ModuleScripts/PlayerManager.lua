local PlayerManager = {}

-- Services
local Players = game:GetService("Players")
local ServerStorage = game:GetService("ServerStorage")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local DataStoreService = game:GetService("DataStoreService")

-- Modules
local moduleScripts = ServerStorage:WaitForChild("ModuleScripts")
local gameSettings = require(moduleScripts:WaitForChild("GameSettings"))

-- Events
local events = ServerStorage:WaitForChild("Events")
local matchEnd = events:WaitForChild("MatchEnd")

-- Kill feed / announcements for every player's screen
local battleFeed = ReplicatedStorage:FindFirstChild("BattleFeed")
if not battleFeed then
	battleFeed = Instance.new("RemoteEvent")
	battleFeed.Name = "BattleFeed"
	battleFeed.Parent = ReplicatedStorage
end
PlayerManager.feed = battleFeed

-- Live score line for the current mode (shown under the timer)
local modeInfo = ReplicatedStorage:FindFirstChild("BattleModeInfo")
if not modeInfo then
	modeInfo = Instance.new("StringValue")
	modeInfo.Name = "BattleModeInfo"
	modeInfo.Parent = ReplicatedStorage
end

-- Lobby Spawn
local lobbySpawn = game.Workspace.Lobby.SpawnLocation

-- All arena maps
local allArenas = {
	game.Workspace.Arena,
	game.Workspace.Arena2,
	game.Workspace.Arena3,
	game.Workspace.Arena4
}

-- Values
local displayValues = ReplicatedStorage:WaitForChild("DisplayValues")
local playersLeft = displayValues:WaitForChild("PlayersLeft")

-- Players Variables
local activePlayers = {}   -- everyone still in the match
local matchKills = {}
local matchRunning = false
local lastWinner = nil

-- Mode state
local mode = gameSettings.modes[1]   -- the mode being played
local arenaSpawns = {}
local score = {}           -- [player or team name] = points
local gunLevel = {}        -- Gun Game: [player] = ladder index
local result = nil         -- { text = "...", winners = { players } } once someone has won
local hill = nil           -- King of the Hill zone part
local juggernaut = nil
local secret = {}          -- Traitor mode: [player] = "Traitor" | "Innocent" | "Detective" (server only)

-- Traitor list the weapon code can read; ServerStorage never reaches players
local traitorSet = ServerStorage:FindFirstChild("TraitorSet")
if not traitorSet then
	traitorSet = Instance.new("Folder")
	traitorSet.Name = "TraitorSet"
	traitorSet.Parent = ServerStorage
end

-- All weapons from ServerStorage
local allWeapons = {
	ServerStorage:WaitForChild("Weapon"),
	ServerStorage:WaitForChild("Weapon2"),
	ServerStorage:WaitForChild("ClassicRocketLauncher"),
	ServerStorage:WaitForChild("ClassicTrowel")
}

---------------------------------------------------------------------
-- Saved stats (Kills, Wins, Coins)
---------------------------------------------------------------------
local okStore, statsStore = pcall(function()
	return DataStoreService:GetDataStore("BattlesStats_v1")
end)
if not okStore then statsStore = nil end

local STAT_NAMES = { "Kills", "Wins", "Coins" }

local function loadStats(player)
	local leaderstats = Instance.new("Folder")
	leaderstats.Name = "leaderstats"
	for _, name in ipairs(STAT_NAMES) do
		local v = Instance.new("IntValue")
		v.Name = name
		v.Parent = leaderstats
	end
	leaderstats.Parent = player

	if statsStore then
		local ok, data = pcall(function()
			return statsStore:GetAsync("p_" .. player.UserId)
		end)
		if ok and type(data) == "table" then
			for _, name in ipairs(STAT_NAMES) do
				leaderstats[name].Value = tonumber(data[name]) or 0
			end
		end
	end
	player:SetAttribute("StatsLoaded", true)
end

local function saveStats(player)
	if not statsStore or not player:GetAttribute("StatsLoaded") then return end
	local leaderstats = player:FindFirstChild("leaderstats")
	if not leaderstats then return end
	local data = {}
	for _, name in ipairs(STAT_NAMES) do
		data[name] = leaderstats[name].Value
	end
	pcall(function()
		statsStore:SetAsync("p_" .. player.UserId, data)
	end)
end

local function addStat(player, name, amount)
	local leaderstats = player and player:FindFirstChild("leaderstats")
	if leaderstats and leaderstats:FindFirstChild(name) then
		leaderstats[name].Value += amount
	end
end

---------------------------------------------------------------------
-- Helpers
---------------------------------------------------------------------
local TEAM_COLORS = {
	Red = Color3.fromRGB(235, 70, 70),
	Blue = Color3.fromRGB(70, 140, 255),
	Zombie = Color3.fromRGB(90, 230, 90),
	Juggernaut = Color3.fromRGB(255, 170, 30),
	Detective = Color3.fromRGB(80, 170, 255),
}

local function isActive(player)
	return table.find(activePlayers, player) ~= nil
end

local function teamOf(player)
	return player:GetAttribute("BTeam")
end

local function setTeam(player, team)
	player:SetAttribute("BTeam", team)
end

local function decorate(character, player)
	local old = character:FindFirstChild("BTeamGlow")
	if old then old:Destroy() end
	local team = teamOf(player)
	local color = team and TEAM_COLORS[team]
	if color then
		local h = Instance.new("Highlight")
		h.Name = "BTeamGlow"
		h.FillColor = color
		h.OutlineColor = color
		h.FillTransparency = 0.7
		h.DepthMode = Enum.HighlightDepthMode.Occluded
		h.Parent = character
	end
end

local function randomSpawn()
	if #arenaSpawns == 0 then return lobbySpawn end
	return arenaSpawns[math.random(1, #arenaSpawns)]
end

local function respawnPlayerInLobby(player)
	if player.Parent ~= Players then return end
	player.RespawnLocation = lobbySpawn
	player:LoadCharacter()
end

local function getKiller(humanoid)
	local tag = humanoid:FindFirstChild("creator")
	if tag and tag.Value and tag.Value:IsA("Player") then
		return tag.Value
	end
	return nil
end

local function finish(text, winners)
	if result or not matchRunning then return end
	result = { text = text, winners = winners or {} }
	matchEnd:Fire(gameSettings.endStates.ModeWin)
end

local function countTeam(team)
	local n = 0
	for _, p in ipairs(activePlayers) do
		if teamOf(p) == team then n += 1 end
	end
	return n
end

local function playersOnTeam(team)
	local t = {}
	for _, p in ipairs(activePlayers) do
		if teamOf(p) == team then table.insert(t, p) end
	end
	return t
end

local function secretCount(wantTraitor)
	local n = 0
	for _, p in ipairs(activePlayers) do
		if (secret[p] == "Traitor") == wantTraitor then n += 1 end
	end
	return n
end

local function traitorsInGame()
	local t = {}
	for p, r in pairs(secret) do
		if r == "Traitor" and p.Parent == Players then table.insert(t, p) end
	end
	return t
end

local function traitorNames()
	local names = {}
	for _, p in ipairs(traitorsInGame()) do table.insert(names, p.DisplayName) end
	return table.concat(names, ", ")
end

local function innocentsLeft()
	local t = {}
	for _, p in ipairs(activePlayers) do
		if secret[p] ~= "Traitor" then table.insert(t, p) end
	end
	return t
end

local function refreshInfo()
	if not matchRunning then return end
	local m = mode.name
	if m == "Team Deathmatch" then
		modeInfo.Value = ("🔴 %d  -  %d 🔵   (first to %d)"):format(score.Red or 0, score.Blue or 0, mode.target)
	elseif m == "King of the Hill" then
		local best, bestN = nil, -1
		for _, p in ipairs(activePlayers) do
			if (score[p] or 0) > bestN then best, bestN = p, score[p] or 0 end
		end
		modeInfo.Value = best and ("👑 Leader: %s %d/%d"):format(best.DisplayName, bestN, mode.target) or "👑 Stand alone on the hill!"
	elseif m == "Gun Game" then
		local best, bestN = nil, 0
		for _, p in ipairs(activePlayers) do
			if (gunLevel[p] or 1) > bestN then best, bestN = p, gunLevel[p] or 1 end
		end
		modeInfo.Value = best and ("🔫 Leader: %s  weapon %d/%d"):format(best.DisplayName, bestN, #gameSettings.gunLadder) or ""
	elseif m == "Juggernaut" then
		modeInfo.Value = juggernaut and ("🛡 Juggernaut: %s - take them down!"):format(juggernaut.DisplayName) or ""
	elseif m == "Infection" then
		modeInfo.Value = ("🧟 Zombies %d  vs  %d Survivors"):format(countTeam("Zombie"), countTeam("Survivor"))
	elseif m == "Traitor" then
		modeInfo.Value = ("🕵 %d alive  ·  trust nobody"):format(#activePlayers)
	else
		modeInfo.Value = ("⚔ %d fighters left"):format(#activePlayers)
	end
end

---------------------------------------------------------------------
-- Players joining / leaving
---------------------------------------------------------------------
local function checkPlayerCount()
	if not matchRunning then return end
	if #activePlayers == 0 then
		matchEnd:Fire(gameSettings.endStates.NoPlayers)
		return
	end
	local m = mode.name
	if m == "Free For All" then
		if #activePlayers == 1 then matchEnd:Fire(gameSettings.endStates.FoundWinner) end
	elseif m == "Team Deathmatch" then
		if countTeam("Red") == 0 then finish("Blue team wins!", playersOnTeam("Blue"))
		elseif countTeam("Blue") == 0 then finish("Red team wins!", playersOnTeam("Red")) end
	elseif m == "Infection" then
		if countTeam("Survivor") == 0 then finish("The zombies took over!", playersOnTeam("Zombie"))
		elseif countTeam("Zombie") == 0 then finish("The survivors cured everyone!", playersOnTeam("Survivor")) end
	elseif m == "Traitor" then
		if secretCount(true) == 0 then
			finish("🕵 Every Traitor is out - the innocents win!", innocentsLeft())
		elseif secretCount(false) == 0 then
			finish("🔪 The Traitors win! (" .. traitorNames() .. ")", traitorsInGame())
		end
	elseif m == "Juggernaut" then
		if juggernaut and not isActive(juggernaut) then
			finish("The Juggernaut left - nobody wins", {})
		elseif #activePlayers == 1 then
			finish(activePlayers[1].DisplayName .. " wins!", { activePlayers[1] })
		end
	elseif #activePlayers == 1 then
		finish(activePlayers[1].DisplayName .. " wins - everyone else left!", { activePlayers[1] })
	end
	refreshInfo()
end

local function removeActivePlayer(player)
	player:SetAttribute("InMatch", false)
	local i = table.find(activePlayers, player)
	if i then
		table.remove(activePlayers, i)
		playersLeft.Value = #activePlayers
		checkPlayerCount()
	end
end

local function onPlayerJoin(player)
	player.RespawnLocation = lobbySpawn
	task.spawn(loadStats, player)
end

local function onPlayerLeave(player)
	removeActivePlayer(player)
	saveStats(player)
	gunLevel[player], score[player] = nil, nil
end

---------------------------------------------------------------------
-- Spawning into the arena with the right gear for the mode
---------------------------------------------------------------------
local preparePlayer -- defined below (needs onDeath)

local function loadoutOptions(player)
	local m = mode.name
	local team = teamOf(player)
	if m == "Gun Game" then
		return { weapon = gameSettings.gunLadder[gunLevel[player] or 1], noClassic = true }
	elseif m == "Team Deathmatch" then
		return { noClassic = true }
	elseif m == "Juggernaut" and team == "Juggernaut" then
		return { weapon = "Knockback Hammer", extra = "Shotgun", noClassic = true, ability = "Ground Slam" }
	elseif m == "Infection" and team == "Zombie" then
		return { weapon = "Knockback Hammer", noClassic = true, ability = "Dash" }
	elseif m == "Traitor" then
		-- everyone gets the same kind of kit so weapons give nobody away
		if secret[player] == "Detective" then return { weapon = "Sniper", noClassic = true } end
		return { noClassic = true }
	end
	return {}
end

local function onDeath(player, humanoid)
	if not matchRunning or not isActive(player) then return end
	local m = mode.name
	local killer = getKiller(humanoid)
	if killer == player then killer = nil end

	if killer then
		addStat(killer, "Kills", 1)
		addStat(killer, "Coins", gameSettings.coinsPerKill)
		matchKills[killer] = (matchKills[killer] or 0) + 1
		battleFeed:FireAllClients("kill", killer.DisplayName, player.DisplayName)
	else
		battleFeed:FireAllClients("kill", nil, player.DisplayName)
	end

	if m == "Traitor" then
		local wasTraitor = secret[player] == "Traitor"
		battleFeed:FireAllClients("note", wasTraitor and ("🔪 " .. player.DisplayName .. " was a TRAITOR!") or ("🙂 " .. player.DisplayName .. " was innocent" .. (secret[player] == "Detective" and " (the Detective)" or "")))
		-- killing an innocent as an innocent costs you health
		if killer and secret[killer] ~= "Traitor" and not wasTraitor then
			local kh = killer.Character and killer.Character:FindFirstChildOfClass("Humanoid")
			if kh and kh.Health > 0 then
				kh:TakeDamage(gameSettings.traitorKarma)
				battleFeed:FireClient(killer, "note", "💔 That was an innocent! -" .. gameSettings.traitorKarma .. " HP")
			end
		end
		removeActivePlayer(player)
		task.wait(2)
		respawnPlayerInLobby(player)
		return
	end

	if m == "Free For All" then
		removeActivePlayer(player)
		task.wait(2)
		respawnPlayerInLobby(player)
		return
	end

	if m == "Team Deathmatch" and killer and teamOf(killer) ~= teamOf(player) then
		local t = teamOf(killer)
		score[t] = (score[t] or 0) + 1
		if score[t] >= mode.target then
			finish(t .. " team wins " .. score[t] .. " kills!", playersOnTeam(t))
		end
	elseif m == "Gun Game" and killer and isActive(killer) then
		local lvl = (gunLevel[killer] or 1) + 1
		if lvl > #gameSettings.gunLadder then
			finish(killer.DisplayName .. " finished the Gun Game!", { killer })
		else
			gunLevel[killer] = lvl
			battleFeed:FireAllClients("note", killer.DisplayName .. " → " .. gameSettings.gunLadder[lvl])
			-- swap the killer's weapon right away
			local giveLoadout = events:FindFirstChild("GiveLoadout")
			if giveLoadout and killer.Character then
				for _, c in ipairs({ killer.Character, killer:FindFirstChild("Backpack") }) do
					for _, t in ipairs(c and c:GetChildren() or {}) do
						if t:IsA("Tool") then t:Destroy() end
					end
				end
				pcall(function() giveLoadout:Invoke(killer, killer.Character, loadoutOptions(killer)) end)
			end
		end
	elseif m == "Juggernaut" then
		if player == juggernaut then
			local winners = killer and { killer } or {}
			finish(killer and (killer.DisplayName .. " took down the Juggernaut!") or "The Juggernaut fell!", winners)
			return
		end
	elseif m == "Infection" then
		if teamOf(player) == "Survivor" then
			setTeam(player, "Zombie")
			battleFeed:FireAllClients("note", "🧟 " .. player.DisplayName .. " was infected!")
			if countTeam("Survivor") == 0 then
				finish("The zombies took over!", playersOnTeam("Zombie"))
				return
			end
		end
	end
	refreshInfo()

	-- everyone else respawns in the arena after a short wait
	task.wait(gameSettings.respawnTime)
	if matchRunning and isActive(player) and player.Parent == Players then
		preparePlayer(player, randomSpawn())
	end
end

preparePlayer = function(player, whichSpawn)
	player.RespawnLocation = whichSpawn
	player:LoadCharacter()

	local character = player.Character or player.CharacterAdded:Wait()
	decorate(character, player)

	-- Short force field so nobody is killed the moment they land
	local shield = Instance.new("ForceField")
	shield.Parent = character
	task.delay(gameSettings.spawnProtection, function()
		if shield.Parent then shield:Destroy() end
	end)

	-- Weapon + ability for this player (see the ARSENAL in GameManager)
	local giveLoadout = events:FindFirstChild("GiveLoadout")
	if giveLoadout then
		local ok, err = pcall(function()
			giveLoadout:Invoke(player, character, loadoutOptions(player))
		end)
		if not ok then warn("Loadout failed: " .. tostring(err)) end
	else
		for _, weaponTemplate in ipairs(allWeapons) do
			weaponTemplate:Clone().Parent = character
		end
	end

	local humanoid = character:WaitForChild("Humanoid")
	local team = teamOf(player)
	if mode.name == "Juggernaut" and team == "Juggernaut" then
		local n = math.max(1, #activePlayers - 1)
		humanoid.MaxHealth = 300 + 150 * n
		humanoid.Health = humanoid.MaxHealth
		humanoid.WalkSpeed = 18
	elseif mode.name == "Infection" and team == "Zombie" then
		humanoid.MaxHealth = 150
		humanoid.Health = 150
		humanoid.WalkSpeed = 22
	end
	humanoid.Died:Connect(function()
		onDeath(player, humanoid)
	end)
end

local function removePlayerWeapon(whichPlayer)
	if not whichPlayer then return end

	local function destroyAllTools(container)
		if not container then return end
		for _, item in ipairs(container:GetChildren()) do
			if item:IsA("Tool") then
				item:Destroy()
			end
		end
	end

	destroyAllTools(whichPlayer.Character)
	destroyAllTools(whichPlayer:FindFirstChild("Backpack"))
end

---------------------------------------------------------------------
-- King of the Hill zone
---------------------------------------------------------------------
local function makeHill()
	if #arenaSpawns == 0 then return nil end
	local sum = Vector3.zero
	for _, s in ipairs(arenaSpawns) do sum += s.Position end
	local center = sum / #arenaSpawns
	-- drop onto the floor in the middle of the arena
	local params = RaycastParams.new()
	params.FilterType = Enum.RaycastFilterType.Exclude
	params.FilterDescendantsInstances = arenaSpawns
	local hit = workspace:Raycast(center + Vector3.new(0, 60, 0), Vector3.new(0, -200, 0), params)
	local y = hit and hit.Position.Y or center.Y
	local p = Instance.new("Part")
	p.Name = "Hill"
	p.Shape = Enum.PartType.Cylinder
	p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch = true, false, false, false
	p.Material = Enum.Material.Neon
	p.Color = Color3.fromRGB(255, 215, 70)
	p.Transparency = 0.55
	p.Size = Vector3.new(0.4, 26, 26)
	p.CFrame = CFrame.new(center.X, y + 0.25, center.Z) * CFrame.Angles(0, 0, math.rad(90))
	p.Parent = workspace
	local beam = p:Clone()
	beam.Size = Vector3.new(60, 2, 2)
	beam.Transparency = 0.7
	beam.CFrame = CFrame.new(center.X, y + 30, center.Z) * CFrame.Angles(0, 0, math.rad(90))
	beam.Parent = p
	return p
end

local function onHill(player)
	local root = player.Character and player.Character:FindFirstChild("HumanoidRootPart")
	local hum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
	if not root or not hum or hum.Health <= 0 or not hill then return false end
	local d = root.Position - hill.Position
	return Vector3.new(d.X, 0, d.Z).Magnitude <= 13 and math.abs(d.Y) < 12
end

-- runs once a second while a match is on
local function modeTick()
	if not matchRunning or result then return end
	if mode.name == "King of the Hill" then
		local on = {}
		for _, p in ipairs(activePlayers) do
			if onHill(p) then table.insert(on, p) end
		end
		if hill then
			hill.Color = (#on == 1) and Color3.fromRGB(80, 255, 120) or ((#on > 1) and Color3.fromRGB(255, 80, 80) or Color3.fromRGB(255, 215, 70))
		end
		if #on == 1 then
			local p = on[1]
			score[p] = (score[p] or 0) + 1
			if score[p] >= mode.target then
				finish(p.DisplayName .. " is King of the Hill!", { p })
			end
		end
	end
	refreshInfo()
end

---------------------------------------------------------------------
-- Module functions
---------------------------------------------------------------------
function PlayerManager.setMode(newMode)
	mode = newMode or gameSettings.modes[1]
end

function PlayerManager.getMode()
	return mode
end

function PlayerManager.sendPlayersToMatch()
	local randomArena = allArenas[math.random(1, #allArenas)]

	local spawnFolder = randomArena:FindFirstChild("SpawnLocations") or randomArena:FindFirstChildWhichIsA("Folder")
	if not spawnFolder then
		warn("No SpawnLocations folder found in " .. randomArena.Name)
		return
	end

	local allSpawns = {}
	for _, s in ipairs(spawnFolder:GetChildren()) do
		if s:IsA("BasePart") then table.insert(allSpawns, s) end
	end
	if #allSpawns == 0 then
		warn("No spawn points found in " .. randomArena.Name)
		return
	end
	arenaSpawns = allSpawns

	activePlayers = {}
	matchKills = {}
	score = {}
	gunLevel = {}
	result = nil
	juggernaut = nil
	secret = {}
	traitorSet:ClearAllChildren()
	matchRunning = true

	local everyone = Players:GetPlayers()
	-- shuffle so teams and special roles are random
	for i = #everyone, 2, -1 do
		local j = math.random(1, i)
		everyone[i], everyone[j] = everyone[j], everyone[i]
	end

	-- teams / roles
	local m = mode.name
	for i, player in ipairs(everyone) do
		if m == "Team Deathmatch" then
			setTeam(player, (i % 2 == 0) and "Blue" or "Red")
		elseif m == "Juggernaut" then
			if i == 1 then juggernaut = player end
			setTeam(player, i == 1 and "Juggernaut" or "Hunters")
		elseif m == "Infection" then
			local zombies = math.max(1, math.floor(#everyone / 5))
			setTeam(player, i <= zombies and "Zombie" or "Survivor")
		else
			setTeam(player, nil)
		end
		gunLevel[player] = 1
	end

	if m == "King of the Hill" then hill = makeHill() end

	if m == "Traitor" then
		local traitors = math.max(1, math.floor(#everyone / 4))
		for i, player in ipairs(everyone) do
			if i <= traitors then
				secret[player] = "Traitor"
				local tag = Instance.new("ObjectValue")
				tag.Name = tostring(player.UserId)
				tag.Value = player
				tag.Parent = traitorSet
			elseif i == traitors + 1 and #everyone >= 4 then
				secret[player] = "Detective"
				setTeam(player, "Detective")
			else
				secret[player] = "Innocent"
			end
		end
	end

	battleFeed:FireAllClients("start", mode.icon .. " " .. m:upper() .. "  ·  " .. randomArena.Name, mode.desc)

	local availableSpawns = table.clone(allSpawns)
	for _, player in ipairs(everyone) do
		-- More players than spawn points: start reusing them
		if #availableSpawns == 0 then
			availableSpawns = table.clone(allSpawns)
		end
		local spawnLocation = table.remove(availableSpawns, math.random(1, #availableSpawns))

		table.insert(activePlayers, player)
		addStat(player, "Coins", gameSettings.coinsForPlaying)
		task.spawn(preparePlayer, player, spawnLocation)
	end

	playersLeft.Value = #activePlayers
	refreshInfo()

	-- tell each player their secret role (only they see it)
	if m == "Traitor" then
		for _, player in ipairs(everyone) do
			local r = secret[player]
			local partners = {}
			if r == "Traitor" then
				for _, other in ipairs(everyone) do
					if other ~= player and secret[other] == "Traitor" then table.insert(partners, other.Name) end
				end
			end
			battleFeed:FireClient(player, "role", r, table.concat(partners, ","))
		end
	end

	task.spawn(function()
		while matchRunning do
			pcall(modeTick)
			task.wait(1)
		end
	end)
end

-- Called when the match ended because a mode rule found a winner
function PlayerManager.getModeResult()
	matchRunning = false
	local r = result or { text = "Match over", winners = {} }
	for _, p in ipairs(r.winners) do
		addStat(p, "Wins", 1)
		addStat(p, "Coins", gameSettings.coinsPerWin)
	end
	local first = r.winners[1]
	battleFeed:FireAllClients("winner", r.text, first and (matchKills[first] or 0) or 0, true)
	return r.text
end

function PlayerManager.getWinnerName()
	matchRunning = false
	local winner = activePlayers[1]
	if winner then
		lastWinner = winner
		addStat(winner, "Wins", 1)
		addStat(winner, "Coins", gameSettings.coinsPerWin)
		battleFeed:FireAllClients("winner", winner.DisplayName, matchKills[winner] or 0)
		return winner.DisplayName
	end
	return "nobody"
end

function PlayerManager.timeUp()
	matchRunning = false
	local m = mode.name
	local winners, text = {}, nil
	if m == "Team Deathmatch" then
		local r, b = score.Red or 0, score.Blue or 0
		if r ~= b then
			local t = r > b and "Red" or "Blue"
			winners = playersOnTeam(t)
			text = t .. " team wins " .. math.max(r, b) .. "-" .. math.min(r, b)
		else
			text = "It's a draw!"
		end
	elseif m == "Traitor" then
		winners = innocentsLeft()
		text = "⏰ Time's up - the Traitors failed! (" .. traitorNames() .. ")"
	elseif m == "Juggernaut" then
		if juggernaut and isActive(juggernaut) then
			winners = { juggernaut }
			text = "The Juggernaut survived!"
		end
	elseif m == "Infection" then
		winners = playersOnTeam("Survivor")
		text = #winners > 0 and (#winners .. " survivor(s) made it!") or "The zombies took over!"
		if #winners == 0 then winners = playersOnTeam("Zombie") end
	elseif m == "King of the Hill" then
		local best, bestN = nil, 0
		for _, p in ipairs(activePlayers) do
			if (score[p] or 0) > bestN then best, bestN = p, score[p] or 0 end
		end
		if best then winners = { best }; text = best.DisplayName .. " held the hill longest (" .. bestN .. "s)" end
	elseif m == "Gun Game" then
		local best, bestN = nil, 0
		for _, p in ipairs(activePlayers) do
			if (gunLevel[p] or 1) > bestN then best, bestN = p, gunLevel[p] or 1 end
		end
		if best and bestN > 1 then winners = { best }; text = best.DisplayName .. " got furthest (weapon " .. bestN .. ")" end
	else
		-- Free For All: most kills among survivors wins
		local best, bestKills = nil, -1
		for _, p in ipairs(activePlayers) do
			local k = matchKills[p] or 0
			if k > bestKills then best, bestKills = p, k end
		end
		if best and #activePlayers > 1 then
			winners = { best }
			text = best.DisplayName .. " wins on kills"
		end
	end
	for _, p in ipairs(winners) do
		addStat(p, "Wins", 1)
		addStat(p, "Coins", gameSettings.coinsPerWin)
	end
	if text then
		battleFeed:FireAllClients("winner", text, 0, true)
	else
		battleFeed:FireAllClients("timeup")
	end
	return text
end

function PlayerManager.stopMatch()
	matchRunning = false
end

function PlayerManager.removeAllWeapons()
	for _, player in ipairs(Players:GetPlayers()) do
		removePlayerWeapon(player)
	end
end

function PlayerManager.resetPlayers()
	matchRunning = false
	if hill then hill:Destroy(); hill = nil end
	secret = {}
	traitorSet:ClearAllChildren()
	modeInfo.Value = ""
	for _, player in ipairs(Players:GetPlayers()) do
		player:SetAttribute("InMatch", false)
		player:SetAttribute("BTeam", nil)
	end
	for _, player in ipairs(activePlayers) do
		respawnPlayerInLobby(player)
	end
	activePlayers = {}
	playersLeft.Value = 0
	for _, player in ipairs(Players:GetPlayers()) do
		task.spawn(saveStats, player)
	end
end

-- Events
Players.PlayerAdded:Connect(onPlayerJoin)
Players.PlayerRemoving:Connect(onPlayerLeave)
for _, player in ipairs(Players:GetPlayers()) do
	onPlayerJoin(player)
end

game:BindToClose(function()
	for _, player in ipairs(Players:GetPlayers()) do
		saveStats(player)
	end
end)

return PlayerManager

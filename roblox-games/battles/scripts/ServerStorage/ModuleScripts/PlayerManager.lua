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
local activePlayers = {}
local matchKills = {}
local matchRunning = false
local lastWinner = nil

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
-- Players joining / leaving
---------------------------------------------------------------------
local function isActive(player)
	return table.find(activePlayers, player) ~= nil
end

local function checkPlayerCount()
	if not matchRunning then return end
	if #activePlayers == 1 then
		matchEnd:Fire(gameSettings.endStates.FoundWinner)
	elseif #activePlayers == 0 then
		matchEnd:Fire(gameSettings.endStates.NoPlayers)
	end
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

local function preparePlayer(player, whichSpawn)
	player.RespawnLocation = whichSpawn
	player:LoadCharacter()

	local character = player.Character or player.CharacterAdded:Wait()

	-- Short force field so nobody is killed the moment they land
	local shield = Instance.new("ForceField")
	shield.Parent = character
	task.delay(gameSettings.spawnProtection, function()
		if shield.Parent then shield:Destroy() end
	end)

	-- Random weapon + ability for this player (see the ARSENAL in GameManager)
	local giveLoadout = events:FindFirstChild("GiveLoadout")
	if giveLoadout then
		local ok, err = pcall(function()
			giveLoadout:Invoke(player, character)
		end)
		if not ok then warn("Loadout failed: " .. tostring(err)) end
	else
		for _, weaponTemplate in ipairs(allWeapons) do
			weaponTemplate:Clone().Parent = character
		end
	end

	local humanoid = character:WaitForChild("Humanoid")
	humanoid.Died:Connect(function()
		if not matchRunning or not isActive(player) then return end

		local killer = getKiller(humanoid)
		if killer and killer ~= player then
			addStat(killer, "Kills", 1)
			addStat(killer, "Coins", gameSettings.coinsPerKill)
			matchKills[killer] = (matchKills[killer] or 0) + 1
			battleFeed:FireAllClients("kill", killer.DisplayName, player.DisplayName)
		else
			battleFeed:FireAllClients("kill", nil, player.DisplayName)
		end

		removeActivePlayer(player)
		task.wait(2)
		respawnPlayerInLobby(player)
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
-- Module functions
---------------------------------------------------------------------
function PlayerManager.sendPlayersToMatch()
	local randomArena = allArenas[math.random(1, #allArenas)]

	local spawnFolder = randomArena:FindFirstChild("SpawnLocations") or randomArena:FindFirstChildWhichIsA("Folder")
	if not spawnFolder then
		warn("No SpawnLocations folder found in " .. randomArena.Name)
		return
	end

	local allSpawns = spawnFolder:GetChildren()
	if #allSpawns == 0 then
		warn("No spawn points found in " .. randomArena.Name)
		return
	end

	activePlayers = {}
	matchKills = {}
	matchRunning = true
	battleFeed:FireAllClients("start", randomArena.Name)

	local availableSpawns = table.clone(allSpawns)
	for _, player in ipairs(Players:GetPlayers()) do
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
	-- Most kills among survivors wins when time runs out
	local best, bestKills = nil, -1
	for _, p in ipairs(activePlayers) do
		local k = matchKills[p] or 0
		if k > bestKills then best, bestKills = p, k end
	end
	if best and #activePlayers > 1 then
		addStat(best, "Wins", 1)
		addStat(best, "Coins", gameSettings.coinsPerWin)
		battleFeed:FireAllClients("winner", best.DisplayName, bestKills)
		return best.DisplayName
	end
	battleFeed:FireAllClients("timeup")
	return nil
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
	for _, player in ipairs(Players:GetPlayers()) do
		player:SetAttribute("InMatch", false)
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

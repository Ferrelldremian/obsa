local PlayerManager = {}

-- Services
local Players = game:GetService("Players")
local ServerStorage = game:GetService("ServerStorage")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- Modules
local moduleScripts = ServerStorage:WaitForChild("ModuleScripts")
local gameSettings = require(moduleScripts:WaitForChild("GameSettings"))

-- Events
local events = ServerStorage:WaitForChild("Events")
local matcheEnd = events:WaitForChild("MatchEnd")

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

-- All weapons from ServerStorage
local allWeapons = {
	ServerStorage:WaitForChild("Weapon"),
	ServerStorage:WaitForChild("Weapon2"),
	ServerStorage:WaitForChild("ClassicRocketLauncher"),
	ServerStorage:WaitForChild("ClassicTrowel")
}

-- This will hold the chosen spawn locations for this match
local availableSpawns = {}

-- On player join, send them to lobby
local function onPlayerJoin(player)
	player.RespawnLocation = lobbySpawn
end

local function checkPlayerCount()
	if #activePlayers == 1 then
		matcheEnd:Fire(gameSettings.endStates.FoundWinner)
	end
end

local function removeActivePlayer(player)
	for i, p in pairs(activePlayers) do
		if p == player then
			table.remove(activePlayers, i)
			playersLeft.Value = #activePlayers
			checkPlayerCount()
			break
		end
	end
end

local function respawnPlayerInLobby(player)
	player.RespawnLocation = lobbySpawn
	player:LoadCharacter()
end

local function preparePlayer(player, whichSpawn)
	player.RespawnLocation = whichSpawn
	player:LoadCharacter()

	local character = player.Character or player.CharacterAdded:Wait()

	-- Give all weapons
	for _, weaponTemplate in ipairs(allWeapons) do
		local weapon = weaponTemplate:Clone()
		weapon.Parent = character
	end

	local humanoid = character:WaitForChild("Humanoid")
	humanoid.Died:Connect(function()
		respawnPlayerInLobby(player)
		removeActivePlayer(player)
	end)
end

local function removePlayerWeapon(whichPlayer)
	if not whichPlayer then return end

	local function destroyAllTools(container)
		for _, item in ipairs(container:GetChildren()) do
			if item:IsA("Tool") then
				item:Destroy()
			end
		end
	end

	if whichPlayer.Character then
		destroyAllTools(whichPlayer.Character)
	end
	destroyAllTools(whichPlayer.Backpack)
end

-- Module functions
function PlayerManager.sendPlayersToMatch()
	local randomArena = allArenas[math.random(1, #allArenas)]

	local spawnFolder = randomArena:FindFirstChild("SpawnLocations") or randomArena:FindFirstChildWhichIsA("Folder")
	if not spawnFolder then
		warn("No SpawnLocations folder found in selected arena!")
		return
	end

	availableSpawns = spawnFolder:GetChildren()
	if #availableSpawns == 0 then
		warn("No spawn points found in selected arena!")
		return
	end

	for _, player in ipairs(Players:GetPlayers()) do
		table.insert(activePlayers, player)

		local spawnIndex = math.random(1, #availableSpawns)
		local spawnLocation = table.remove(availableSpawns, spawnIndex)

		preparePlayer(player, spawnLocation)
	end

	playersLeft.Value = #activePlayers
end

function PlayerManager.getWinnerName()
	if activePlayers[1] then
		return activePlayers[1].Name
	else
		return "Error: No winning player found"
	end
end

function PlayerManager.removeAllWeapons()
	for _, player in pairs(activePlayers) do
		removePlayerWeapon(player)
	end
end

function PlayerManager.resetPlayers()
	for _, player in pairs(activePlayers) do
		respawnPlayerInLobby(player)
	end
	activePlayers = {}
end

-- Events
Players.PlayerAdded:Connect(onPlayerJoin)

return PlayerManager

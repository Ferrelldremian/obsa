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


-- Main game loop
while true do
	-- Wait until there are enough players
	while #Players:GetPlayers() < gameSettings.minimumPlayers do
		displayManager.updateStatus(("Waiting for players (%d/%d) - invite a friend!"):format(#Players:GetPlayers(), gameSettings.minimumPlayers))
		task.wait(1)
	end

	-- Intermission countdown
	for t = gameSettings.intermissionDuration, 1, -1 do
		if #Players:GetPlayers() < gameSettings.minimumPlayers then break end
		displayManager.updateStatus(("Next battle in %d"):format(t))
		task.wait(1)
	end

	if #Players:GetPlayers() < gameSettings.minimumPlayers then
		continue
	end

	displayManager.updateStatus("Get ready!")
	print("Intermission over.")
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
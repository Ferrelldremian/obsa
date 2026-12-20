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
	displayManager.updateStatus("Waiting for Players")
	
	repeat
		print("Starting intermission")
		task.wait(gameSettings.intermissionDuration)
	until #Players:GetPlayers() >= gameSettings.minimumPlayers
	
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
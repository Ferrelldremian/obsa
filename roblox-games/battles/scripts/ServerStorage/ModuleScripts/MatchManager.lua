local MatchManager = {}

-- Services
-- Load ServerStorage Service where the ModuleScripts are located
local ServerStorage = game:GetService("ServerStorage")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- ModuleScripts
local moduleScripts = ServerStorage:WaitForChild("ModuleScripts")
local playerManager = require(moduleScripts:WaitForChild("PlayerManager"))
local gameSettings = require(moduleScripts:WaitForChild("GameSettings"))
local timer = require(moduleScripts:WaitForChild("Timer"))

-- Events
local events = ServerStorage:WaitForChild("Events")
local matchStart = events:WaitForChild("MatchStart")
local matchEnd = events:WaitForChild("MatchEnd")

-- Values
local displayValues = ReplicatedStorage:WaitForChild("DisplayValues")
local timeLeft = displayValues:WaitForChild("TimeLeft")

-- Creates a new timer object to be used to keep track of match time
local myTimer = timer.new()
local matchOver = false

-- Local functions
local function stopTimer()
	matchOver = true
	myTimer:stop()
end

local function timeUp(completed)
	-- completed is false when the timer was stopped early (someone already won)
	if completed and not matchOver then
		matchEnd:Fire(gameSettings.endStates.TimerUp)
	end
end
-- Connect once (connecting every match made the old version fire several times)
myTimer.finished:Connect(timeUp)

local function startTimer()
	print("Timer started")
	matchOver = false
	local m = playerManager.getMode()
	myTimer:start((m and m.time) or gameSettings.matchDuration)

	while myTimer:isRunning() do
		-- Adding +1 makes sure the timer display ends at 1 instead of 0
		timeLeft.Value = math.floor((myTimer:getTimeLeft() or 0) + 1)
		task.wait(0.2)
	end
end

-- Starts the game by transitioning players into the match
function MatchManager.prepareGame()
	playerManager.sendPlayersToMatch()
	matchStart:Fire()
end

function MatchManager.getEndStatus(endState)
	local statusToReturn
	
	if endState == gameSettings.endStates.FoundWinner then
		local winnerName = playerManager.getWinnerName()
		statusToReturn = "Winner: " .. winnerName .. "!"
	elseif endState == gameSettings.endStates.TimerUp then
		local text = playerManager.timeUp()
		statusToReturn = text and ("Time's up! " .. text) or "Time ran out!"
	elseif endState == gameSettings.endStates.ModeWin then
		statusToReturn = playerManager.getModeResult()
	elseif endState == gameSettings.endStates.NoPlayers then
		playerManager.stopMatch()
		statusToReturn = "Everyone left the arena"
	else 
	    statusToReturn = "Error found"
	end
	
	return statusToReturn
end

function MatchManager.cleanupMatch()
	playerManager.removeAllWeapons()
end

function MatchManager.resetMatch()
	playerManager.resetPlayers()
end

matchStart.Event:Connect(startTimer)
matchEnd.Event:Connect(stopTimer)

return MatchManager

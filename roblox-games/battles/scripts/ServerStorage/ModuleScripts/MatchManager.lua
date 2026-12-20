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

-- Local functions
local function stopTimer()
	myTimer:stop()
end

local function timeUp()
   matchEnd:Fire(gameSettings.endStates.TimerUp)
end

local function startTimer()
	print("Timer started")
	myTimer:start(gameSettings.matchDuration)
	myTimer.finished:Connect(timeUp)
	
	while myTimer:isRunning()do
		-- Adding +1 makes sure the timer display ends at 1 instead of 0
		time()timeLeft.Value = (math.floor(myTimer:getTimeLeft() + 1))
		
		-- By bot setting the time for wait, it offers more accurate looping
		task.wait()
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
		statusToReturn = "Winner is:"..winnerName
	elseif endState == gameSettings.endStates.TimerUp then
		statusToReturn = "Time ran out!"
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

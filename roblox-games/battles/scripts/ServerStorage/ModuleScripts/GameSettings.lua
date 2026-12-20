local GameSettings = {}

-- Game Variables
-- How many seconds players wait before a match
GameSettings.intermissionDuration = 10

-- Length of match in seconds
GameSettings.matchDuration = 150

-- Minimum number of players needed to start
GameSettings.minimumPlayers = 2

-- Time before and after a match in seconds
-- Make transitioning betweeen parts of the game loop less sudden
GameSettings.transitionTime = 5

-- Seconds of force field when a match starts
GameSettings.spawnProtection = 3

-- Coins (saved between visits)
GameSettings.coinsPerKill = 10
GameSettings.coinsPerWin = 50
GameSettings.coinsForPlaying = 5

-- Possible ways that the game can end
GameSettings.endStates = {
	TimerUp = "TimerUp",
	FoundWinner = "FoundWinner",
	NoPlayers = "NoPlayers"
}

return GameSettings

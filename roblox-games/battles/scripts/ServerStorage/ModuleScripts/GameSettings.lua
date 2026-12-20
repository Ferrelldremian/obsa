local GameSettings = {}

-- Game Variables
-- How many seconds players wait before a match
GameSettings.intermissionDuration = 4

-- Length of match in seconds
GameSettings.matchDuration = 60

-- Minimum number of players needed to start
GameSettings.minimumPlayers = 2

-- Time before and after a match in seconds
-- Make transitioning betweeen parts of the game loop less sudden
GameSettings.transitionTime = 5

-- Possible ways that the game can end
GameSettings.endStates = {
	TimerUp = "TimerUp",
	FoundWinner = "FoundWinner"
}

return GameSettings

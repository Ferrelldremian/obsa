local GameSettings = {}

-- Game Variables
-- How many seconds players wait (and vote for the next mode) before a match
GameSettings.intermissionDuration = 15

-- Length of a Free For All match in seconds (other modes set their own time below)
GameSettings.matchDuration = 150

-- Minimum number of players needed to start
-- (one is enough: a player alone gets the bot modes)
GameSettings.minimumPlayers = 1

-- Time before and after a match in seconds
-- Make transitioning betweeen parts of the game loop less sudden
GameSettings.transitionTime = 5

-- Seconds of force field when a match starts or you respawn
GameSettings.spawnProtection = 3

-- Seconds before you come back in modes with respawns (keep under 5)
GameSettings.respawnTime = 3

-- Coins (saved between visits)
GameSettings.coinsPerKill = 10
GameSettings.coinsPerWin = 50
GameSettings.coinsForPlaying = 5
GameSettings.coinsPerBot = 3        -- bots give fewer coins and don't count as Kills

-- Game modes. Players vote for one of three before every match.
--   time   = match length in seconds
--   target = score needed to win early (where the mode has a score)
GameSettings.modes = {
	{ name = "Free For All", icon = "⚔", time = 150, minPlayers = 2, desc = "One life each. Last one standing wins." },
	{ name = "Team Deathmatch", icon = "🔴", time = 180, minPlayers = 2, target = 20, desc = "Red vs Blue with respawns. First team to 20 kills." },
	{ name = "King of the Hill", icon = "👑", time = 180, minPlayers = 2, target = 45, desc = "Stand alone on the glowing hill to score. First to 45." },
	{ name = "Gun Game", icon = "🔫", time = 210, minPlayers = 2, desc = "Every kill gives you the next weapon. Finish the list to win." },
	{ name = "Juggernaut", icon = "🛡", time = 120, minPlayers = 2, desc = "One huge-health Juggernaut vs everyone. Take it down!" },
	{ name = "Infection", icon = "🧟", time = 150, minPlayers = 2, desc = "Zombies with hammers. Anyone they kill turns. Survive!" },
	-- bots = everyone in the server fights together against computer fighters. target = bots to beat, for each player
	{ name = "Bot Brawl", icon = "🤖", time = 180, target = 12, bots = "brawl", desc = "Everyone vs the bots, with respawns. Beat them all before time runs out." },
	{ name = "Bot Survival", icon = "🌊", time = 300, bots = "waves", desc = "One life. Bots come in bigger and bigger waves. How far can you get?" },
	{ name = "Boss Bot", icon = "🦾", time = 150, target = 1, bots = "boss", desc = "One giant bot. Take it down together. You can respawn." },
	-- minPlayers = only offered in the vote when this many are in the server
	{ name = "Traitor", icon = "🕵", time = 210, minPlayers = 3, desc = "Someone here is a secret Traitor. Bluff, accuse, find them. One life." },
}

-- Traitor mode: damage you take for killing someone who was innocent
GameSettings.traitorKarma = 50

-- Gun Game weapon order (names from the ARSENAL in GameManager)
GameSettings.gunLadder = { "Blaster", "Shotgun", "Flamethrower", "Freeze Ray", "Grenade Launcher", "Sniper", "Knockback Hammer" }

-- Possible ways that the game can end
GameSettings.endStates = {
	TimerUp = "TimerUp",
	FoundWinner = "FoundWinner",
	NoPlayers = "NoPlayers",
	ModeWin = "ModeWin",
}

return GameSettings

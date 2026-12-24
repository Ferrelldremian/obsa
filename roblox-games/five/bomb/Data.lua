-- Pass the Bomb: the playgrounds, the power-ups and the numbers
local D = { R = 58, STAND = 12, BREAK = 12, CROWD = 8, FUSE = 20, REACH = 5.6 }
-- things in the way: { x, z, radius, kind }
D.MAPS = {
	{ n = "THE PLAYGROUND", d = "Trees and a roundabout", floor = "8ddc6a", rim = "ffb52e", things = { { 0, 0, 8, "round" }, { 26, 18, 5, "tree" }, { -26, 20, 5, "tree" }, { 24, -24, 6, "box" }, { -28, -20, 6, "box" }, { 0, 36, 4, "tree" }, { 2, -36, 4, "tree" }, { 42, -4, 5, "box" }, { -44, 0, 5, "box" } } },
	{ n = "BIRTHDAY PARTY", d = "Run around the giant cake", floor = "ffc4e2", rim = "a05cff", things = { { 0, 0, 11, "cake" }, { 30, 0, 5, "gift" }, { -30, 0, 5, "gift" }, { 0, 32, 5, "gift" }, { 0, -32, 5, "gift" }, { 34, 34, 4, "candle" }, { -34, 34, 4, "candle" }, { 34, -34, 4, "candle" }, { -34, -34, 4, "candle" } } },
	{ n = "THE MOON", d = "Low gravity, high jumps", gravity = 70, floor = "c9ccd8", rim = "4bb3ff", things = { { 14, 10, 7, "rock" }, { -20, 14, 6, "rock" }, { -8, -22, 8, "rock" }, { 32, -18, 5, "rock" }, { -40, -10, 5, "rock" }, { 10, 40, 5, "rocket" } } },
	{ n = "BOMB STORM", d = "More bombs, shorter fuses!", floor = "ffb07a", rim = "ff4b3f", storm = true, things = { { 0, 0, 7, "rock" }, { 30, 10, 6, "box" }, { -30, -10, 6, "box" }, { 10, -32, 6, "box" }, { -10, 32, 6, "box" } } },
	{ n = "SPEED PARK", d = "Everybody is super fast", floor = "7fd8c0", rim = "4b8dff", fast = 1.35, things = { { 0, 0, 8, "round" }, { 34, 0, 5, "tree" }, { -34, 0, 5, "tree" }, { 0, 34, 5, "tree" }, { 0, -34, 5, "tree" }, { 26, 26, 4, "gift" }, { -26, -26, 4, "gift" } } },
}
D.BOTS = { { "Fizzle", "ff5f6f" }, { "Sparky", "3f7fff" }, { "Kaboomer", "ffc92f" }, { "Tick Tock", "5fc24a" }, { "Wick", "ff8ac4" }, { "Dudley", "9a5fff" }, { "Smokey", "8a92a8" }, { "Popper", "3fd0b0" } }
D.POWERS = { shoes = { n = "SPEED SHOES!", d = "Run, run, run!", c = "4bd0ff" }, shield = { n = "BOMB BLOCKER!", d = "The next bomb bounces off you", c = "8dff7a" } }
D.CFG = {
	store = "Bomb_v1", music = { 1840082532, 1836405813 }, title = "PASS THE BOMB!", how = "Got the bomb? Touch somebody, quick! No bomb? RUN! The last one standing wins.", gift = 60, star = 30000, starName = "BOOM MASTER: start again with an empty wallet", board = "Wins", show = { "Wins", "Passes", "Stars" },
	upgrades = {
		{ id = "feet", n = "Fast feet", d = "Run a little faster", icon = "🏃", max = 10, cost = 50, grow = 1.6 }, { id = "dash", n = "Quick dash", d = "Dash again sooner", icon = "💨", max = 8, cost = 70, grow = 1.7 },
		{ id = "arm", n = "Long arms", d = "Pass the bomb from further away", icon = "🦾", max = 5, cost = 120, grow = 2 }, { id = "start", n = "Lucky start", d = "Begin some rounds with a Bomb Blocker", icon = "🍀", max = 5, cost = 150, grow = 2 }, { id = "pay", n = "Danger money", d = "15% more coins", icon = "💰", max = 25, cost = 60, grow = 1.45 },
	},
	looks = {
		{ n = "Red spark", c = "ff4b5f", c2 = "ffe45c", price = 0, d = "The colour of your ring and your dash" }, { n = "Blue spark", c = "2f7fff", c2 = "9ae0ff", price = 200, d = "Cool under pressure" }, { n = "Slime spark", c = "6adc2f", c2 = "e0ff9a", price = 600, d = "A bit sticky" }, { n = "Candy spark", c = "ff5fb8", c2 = "ffffff", price = 1500, d = "Sweet and dangerous" },
		{ n = "Midnight spark", c = "5a3fd0", c2 = "c0a0ff", price = 4000, d = "Hard to see coming" }, { n = "Gold spark", c = "ffc02f", c2 = "fff0a0", price = 15000, d = "For winners" },
	},
	quests = { { "pass", 8, "Pass the bomb 8 times", 130 }, { "live", 5, "Survive 5 explosions", 150 }, { "power", 5, "Pick up 5 power-ups", 120 }, { "play", 3, "Finish 3 rounds", 130 }, { "win", 1, "Win a round", 220 }, { "late", 2, "Pass the bomb in its last 3 seconds, twice", 240 }, { "help", 4, "Drop 4 gifts from the stands", 140 } },
}
return D

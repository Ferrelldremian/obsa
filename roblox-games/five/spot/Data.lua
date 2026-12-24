-- Spot the Human!: the robot factory, the jobs and the numbers
local D = { X = 74, Z = 54, UP = 18, ROUND = 150, BREAK = 14, BODIES = 26, WALK = 9, JOBS = 4, NEAR = 5.5, WORK = 2.6, ZAP = 18, HIDERS = 4 }
-- charging points: x, z
D.SPOTS = { { -60, -40 }, { -20, -42 }, { 20, -42 }, { 60, -40 }, { -62, 0 }, { 62, 0 }, { -60, 40 }, { -20, 42 }, { 20, 42 }, { 60, 40 }, { 0, 0 } }
-- things that stand in the way: x, z, half width, half depth
D.BOXES = { { -34, -14, 7, 7 }, { 34, 14, 7, 7 }, { -34, 18, 7, 5 }, { 34, -18, 7, 5 }, { 0, -20, 10, 3 }, { 0, 20, 10, 3 } }
D.BOTS = { { "Agent Beans", "ff8a4b" }, { "Mr. Normal", "4bb3ff" }, { "Totally Robot", "8dff7a" }, { "Kevin", "ff8ac4" }, { "Undercover Uma", "ffd23f" } }
D.CMD = { freeze = { n = "ROBOTS: FREEZE!", d = "Don't move a muscle", c = "4bd0ff" }, dance = { n = "ROBOTS: DANCE!", d = "Press DANCE, quick!", c = "ff7ae0" } }
D.DAYS = { { n = "NORMAL DAY", d = "Everything as usual" }, { n = "DISCO DAY", d = "Twice as many orders", orders = 0.5 }, { n = "LIGHTS OUT", d = "It is dark. The robots' eyes glow", clock = 0 }, { n = "DOUBLE TROUBLE", d = "Two Inspectors, one extra job", hunters = 2, jobs = 5 }, { n = "BUSY FACTORY", d = "Many more robots", bodies = 38 } }
D.CFG = {
	store = "Spot_v1", music = { 1840082532, 1836405813 }, title = "SPOT THE HUMAN!", how = "Everybody looks like a robot. Some of them are people! Hide by acting like a robot, or be the Inspector and find them.", gift = 60, star = 30000, starName = "MASTER OF DISGUISE: start again as a new model", board = "Points", show = { "Points", "Caught", "Escapes" },
	upgrades = {
		{ id = "zap", n = "Bigger battery", d = "Inspector: more zaps", icon = "🔋", max = 4, cost = 120, grow = 2 }, { id = "boots", n = "Inspector boots", d = "Inspector: walk faster", icon = "🥾", max = 8, cost = 60, grow = 1.6 },
		{ id = "hack", n = "Quick fingers", d = "Hiding: finish jobs faster", icon = "💻", max = 6, cost = 80, grow = 1.8 }, { id = "chip", n = "Spare chip", d = "Hiding: the first zap doesn't work on you", icon = "🛡", max = 1, cost = 2500, grow = 2 }, { id = "pay", n = "Overtime", d = "15% more coins", icon = "💰", max = 25, cost = 60, grow = 1.45 },
	},
	looks = {
		{ n = "Red Inspector", c = "ff4b5f", c2 = "ffe45c", price = 0, d = "The hat and the beam when you're the Inspector" }, { n = "Blue Inspector", c = "2f7fff", c2 = "9ae0ff", price = 200, d = "Police style" }, { n = "Green Inspector", c = "3fcf5f", c2 = "d8ff9a", price = 600, d = "Smells like mint" }, { n = "Pink Inspector", c = "ff5fb8", c2 = "ffd0ea", price = 1500, d = "Nobody escapes the pink" },
		{ n = "Night Inspector", c = "3a2f7a", c2 = "b0a0ff", price = 4000, d = "Works late" }, { n = "Golden Inspector", c = "ffc02f", c2 = "fff0a0", price = 15000, d = "Employee of the year" },
	},
	quests = { { "job", 8, "Finish 8 secret jobs", 130 }, { "catch", 4, "Catch 4 humans", 170 }, { "free", 2, "Escape twice", 200 }, { "play", 3, "Finish 3 rounds", 130 }, { "obey", 6, "Follow 6 robot orders while hiding", 130 }, { "live", 3, "Don't get caught in 3 rounds", 190 } },
}
return D

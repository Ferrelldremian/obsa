-- Storm Train: the train, the lands it crosses, what goes wrong and the numbers
local D = { FLOOR = 4, CAR = 28, STOP = 900, SEE = 340, STUDS = 1.8 } -- a station every 900 m; one metre is 1.8 studs of scenery
D.WAGONS = { "Engine", "Coal wagon", "Workshop", "Diner", "Lookout", "Gold wagon" }
function D.mid(i) return -(i - 1) * D.CAR end -- the middle of wagon i, along Z (the front is +Z)
-- places on the train where you can do something: x, z, how close, words
D.SPOTS = {
	coal = { x = 0, z = -30, r = 9, n = "TAKE COAL" }, fire = { x = 0, z = -2.6, r = 8, n = "FEED THE FIRE" }, balls = { x = 4.6, z = -46, r = 7, n = "TAKE A CANNONBALL" },
	cannon = { x = 0, z = 11, r = 7.5, n = "LOAD THE CANNON" }, lever = { x = 5.4, z = -9, r = 6, n = "PULL THE LEVER" }, whistle = { x = -5.4, z = -9, r = 6, n = "TOOT!" }, food = { x = 4.6, z = -84, r = 8, n = "EAT A PIE", car = 4 },
}
-- where trouble can start: wagon, x, z
D.SLOTS = {}
for w = 1, #D.WAGONS do for _, q in ipairs(w == 1 and { { -5.6, 5 }, { 5.6, 5 }, { -4.6, -6 }, { 2, -11 } } or { { -5, 9 }, { 5, 9 }, { -5, -9 }, { 5, -10 }, { -5, 0 } }) do table.insert(D.SLOTS, { w, q[1], D.mid(w) + q[2] }) end end
D.TROUBLE = {
	fire = { n = "FIRE!", act = "STAMP IT OUT", hits = 3, c = "ff7a2f" }, leak = { n = "STEAM LEAK!", act = "TAPE THE LEAK", hits = 3, c = "dff6ff" },
	wheel = { n = "LOOSE WHEEL!", act = "HAMMER IT", hits = 4, c = "ffd23f" }, crow = { n = "THIEF CROW!", act = "SHOO!", hits = 1, c = "c9b0ff" },
}
-- the lands: ground, sky feeling and what stands beside the track (name, how many, shapes)
local function tree(a, b, t) return { { "c", 0, 5, 0, 2, 10, 2, t or "6b4a33", 0, 0, 0, "w" }, { "k", 0, 13, 0, 14, 12, 14, a }, { "k", 0, 20, 0, 10, 10, 10, b } } end
D.LANDS = {
	{ n = "Sunny Meadows", g = "6cbf52", mat = "g", fog = "cfe6ff", t = 14, props = { { 10, tree("3f8f4a", "4ea75a") }, { 7, { { "s", 0, 2, 0, 9, 6, 8, "4a9a45" }, { "s", 3, 3, 1, 1.4, 1.4, 1.4, "ff7ac4" }, { "s", -2, 4, 2, 1.4, 1.4, 1.4, "ffe45c" } } }, { 4, { { "b", 0, 6, 0, 14, 12, 12, "f2e2c4" }, { "k", 0, 16, 0, 18, 9, 16, "d0503f" }, { "b", 0, 4, 6.2, 3, 7, 0.4, "7a5033" }, { "b", 4, 7, 6.2, 2.6, 2.6, 0.4, "ffe9a0", 0, 0, 0, "n" } } }, { 4, { { "s", 0, -4, 0, 60, 34, 44, "5aad4a" } } } } },
	{ n = "Dusty Desert", g = "e0b26a", mat = "a", fog = "ffe0b0", t = 15.5, props = { { 9, { { "c", 0, 6, 0, 3, 12, 3, "3f8f55" }, { "c", 3, 7, 0, 2, 6, 2, "3f8f55" }, { "c", -3, 8, 0, 2, 5, 2, "3f8f55" }, { "s", 0, 12.4, 0, 2, 2, 2, "ff7ab8" } } }, { 7, { { "b", 0, 14, 0, 18, 28, 16, "c9703f", 0, 0.4 }, { "b", 0, 29, 0, 22, 5, 19, "d98550", 0, 0.4 } } }, { 6, { { "s", 0, 1, 0, 9, 5, 7, "b0764a" }, { "s", 4, 1, 2, 5, 3, 5, "9c6640" } } }, { 3, { { "k", 0, 18, 0, 46, 38, 46, "eac47e" } } } } },
	{ n = "Frozen Peaks", g = "e8f2ff", mat = "g", fog = "e6f0ff", t = 11, props = { { 12, tree("dcecff", "ffffff", "5a4538") }, { 6, { { "k", 0, 22, 0, 50, 46, 46, "8a9ab8" }, { "k", 0, 37, 0, 20, 18, 19, "ffffff" } } }, { 4, { { "s", 0, 3, 0, 7, 6.4, 7, "ffffff" }, { "s", 0, 8, 0, 5, 5, 5, "ffffff" }, { "s", 0, 12, 0, 3.6, 3.6, 3.6, "ffffff" }, { "k", 0, 12, 2.4, 0.9, 2, 0.9, "ff8a2f", math.pi / 2 }, { "c", 0, 14.4, 0, 3.4, 2.4, 3.4, "2b2f3a" } } }, { 6, { { "k", 0, 5, 0, 5, 12, 5, "9fe0ff", 0.1, 0, 0.1, "i" } } } } },
	{ n = "Candy Valley", g = "ffb0d4", mat = "a", fog = "ffe0f2", t = 13, props = { { 9, { { "c", 0, 7, 0, 1.2, 14, 1.2, "ffffff" }, { "c", 0, 17, 0, 11, 2, 11, "ff5f8a", math.pi / 2 }, { "c", 0, 17, 0, 6, 2.2, 6, "ffffff", math.pi / 2 }, { "c", 0, 17, 0, 2.6, 2.4, 2.6, "ff5f8a", math.pi / 2 } } }, { 6, { { "k", 0, 8, 0, 11, 17, 11, "d99a5a", math.pi }, { "s", 0, 18, 0, 14, 12, 14, "9ff0d8" }, { "s", 0, 25, 0, 9, 8, 9, "fff0c0" } } }, { 5, { { "s", 0, 0, 0, 40, 26, 34, "ff8fc0" } } }, { 6, { { "c", 0, 3, 0, 8, 6, 8, "7a4630" }, { "c", 0, 6.4, 0, 8.6, 1.4, 8.6, "ffe0f0" }, { "s", 0, 8, 0, 2.4, 2.4, 2.4, "ff2f4f" } } } } },
	{ n = "Ghost Swamp", g = "4a5a44", mat = "g", fog = "8f9ab0", t = 6.7, props = { { 11, { { "c", 0, 7, 0, 2, 14, 2, "3a3038", 0.1, 0, 0.1, "w" }, { "c", 3, 12, 0, 0.9, 9, 0.9, "3a3038", 0, 0, -0.9, "w" }, { "c", -3, 10, 0, 0.9, 8, 0.9, "3a3038", 0, 0, 0.9, "w" } } }, { 7, { { "c", 0, 2.6, 0, 1.6, 5.2, 1.6, "e8e0d0" }, { "s", 0, 6, 0, 8, 5, 8, "7d5cff" }, { "s", 2, 7.6, 1, 1.4, 1, 1.4, "8dffb0", 0, 0, 0, "n" }, { "s", -2, 7.4, 2, 1.2, 1, 1.2, "8dffb0", 0, 0, 0, "n" } } }, { 6, { { "b", 0, 3, 0, 4, 6, 1.4, "8a90a0", 0.1 }, { "s", 0, 6, 0, 4, 4, 1.4, "8a90a0" } } }, { 5, { { "s", 0, 0.1, 0, 34, 0.6, 26, "3f8a6a", 0, 0, 0, "l" } } } } },
	{ n = "Fire Mountains", g = "4a3030", mat = "o", fog = "ff9a6a", t = 17.2, props = { { 5, { { "k", 0, 24, 0, 56, 52, 56, "5a3a34" }, { "b", 0, 38, 0, 15, 2, 15, "ff7a1f", 0, 0, 0, "n" }, { "b", 11, 20, 14, 2.4, 32, 2, "ff8a2f", 0.5, 0, -0.3, "n" } } }, { 7, { { "s", 0, 0.2, 0, 26, 0.8, 16, "ff6a1f", 0, 0, 0, "n" } } }, { 10, { { "k", 0, 7, 0, 8, 17, 8, "3a2628", 0.1, 0, 0.1 } } }, { 5, { { "s", 0, 3, 0, 10, 8, 9, "6a4a44" } } } } },
	{ n = "Star Road", g = "2b2158", mat = "l", fog = "2b2160", t = 0, props = { { 7, { { "s", 0, 26, 0, 22, 22, 22, "ff9a5a" }, { "c", 0, 26, 0, 40, 0.8, 40, "ffe0a0", 0.35, 0, 0.2, "l" } } }, { 9, { { "s", 0, 16, 0, 4, 4, 4, "ffe45c", 0, 0, 0, "n" } } }, { 6, { { "s", 0, 12, 0, 13, 10, 12, "7a6a88" } } }, { 5, { { "s", 0, 34, 0, 26, 26, 26, "b0a8ff" } } } } },
}
function D.land(stop) return (stop % #D.LANDS) + 1 end
function D.speed(heat, wheels) return (10 + heat * 0.3) * (1 - math.min(0.5, wheels * 0.13)) end -- metres each second
function D.storm(dist) return 19 + dist / 1000 * 1.5 end
D.CFG = {
	store = "Train_v1", music = { 1835450977, 1842175759 }, title = "STORM TRAIN", how = "Feed the fire to outrun the storm. Fix everything that breaks. Work together!", gift = 60, star = 25000, starName = "GOLDEN TICKET: ride again from zero", board = "Best", show = { "Best", "Stations", "Stars" },
	upgrades = {
		{ id = "arms", n = "Big shovel", d = "Each load of coal burns hotter", icon = "🔥", max = 15, cost = 40, grow = 1.45 }, { id = "feet", n = "Quick feet", d = "You run faster", icon = "🏃", max = 12, cost = 40, grow = 1.5 },
		{ id = "tools", n = "Better tools", d = "Fix things with fewer hits", icon = "🔧", max = 3, cost = 250, grow = 3.4 }, { id = "pay", n = "Ticket seller", d = "15% more pay at every station", icon = "🎫", max = 25, cost = 60, grow = 1.45 },
		{ id = "boom", n = "Lucky cannon", d = "Smashed rocks drop more gold", icon = "💣", max = 10, cost = 80, grow = 1.6 }, { id = "pie", n = "Huge pies", d = "Pies make you fast for longer", icon = "🥧", max = 8, cost = 70, grow = 1.7 },
	},
	looks = {
		{ n = "Driver's cap", c = "2f5fd0", c2 = "ffd23f", price = 0, d = "Every driver starts here" }, { n = "Red cap", c = "e0302f", c2 = "ffffff", price = 250, d = "Fast and bright" }, { n = "Mint cap", c = "3fd0a0", c2 = "ffffff", price = 700, d = "Fresh from the diner" }, { n = "Miner's helmet", c = "ffc21f", c2 = "fff6b0", price = 1800, d = "With a lamp that glows", lamp = true },
		{ n = "Top hat", c = "2b2140", c2 = "ff4b5f", price = 4500, d = "For the owner of the railway", tall = true }, { n = "Storm hat", c = "7d5cff", c2 = "9ff0ff", price = 11000, d = "Made from real cloud", lamp = true, tall = true }, { n = "Golden top hat", c = "ffc21f", c2 = "ffffff", price = 30000, d = "Very, very shiny", tall = true, lamp = true },
	},
	quests = { { "coal", 30, "Feed the fire 30 times", 120 }, { "fix", 15, "Fix 15 things", 140 }, { "rock", 4, "Smash 4 rocks", 160 }, { "station", 3, "Reach 3 stations", 200 }, { "lever", 3, "Take the right track 3 times", 150 }, { "coal", 80, "Feed the fire 80 times", 280 }, { "crow", 5, "Chase away 5 thief crows", 130 } },
}
return D

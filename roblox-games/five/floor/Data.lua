-- One More Floor: every kind of floor, what's in it, and the numbers
local D = { LIFTS = 4, W = 92, H = 26, GAP = 900 }
-- wall, wall 2, floor, floor look, light. props: which furniture. bad: what is out to get you
D.THEME = {
	{ id = "office", n = "The Office", d = "Boring. Too boring.", wall = "c9d3e0", trim = "5b6fd9", floor = "8d99a8", look = "f", light = "ffffff", props = "office", bad = { "chaser" }, loot = "7fd8ff", from = 1 },
	{ id = "bank", n = "Bank Vault", d = "Mind the red lasers", wall = "8d99a8", trim = "ffd23f", floor = "5a6478", look = "m", light = "fff0c0", props = "vault", bad = { "laser" }, loot = "ffd23f", from = 1 },
	{ id = "kitchen", n = "Giant Kitchen", d = "The floor tiles get hot!", wall = "f0d8b8", trim = "e0483f", floor = "d3dae4", look = "o", light = "fff6e0", props = "kitchen", bad = { "tiles" }, loot = "ff8f3a", from = 1 },
	{ id = "jungle", n = "The Jungle", d = "Something is stomping about", wall = "3f7f4a", trim = "2f5f3a", floor = "58a04c", look = "g", light = "d8ffd0", props = "jungle", bad = { "chaser", "roll" }, loot = "8dff7a", from = 2 },
	{ id = "freezer", n = "Freezer", d = "Slippery! Mind the icicles", wall = "bfe4ff", trim = "4bb3ff", floor = "d8f0ff", look = "i", light = "d8f0ff", props = "ice", bad = { "drop" }, loot = "bff4ff", from = 2, slip = true },
	{ id = "toys", n = "Toy Room", d = "The toys are awake", wall = "ffd0e4", trim = "b06bff", floor = "ffe08a", look = "f", light = "ffffff", props = "toys", bad = { "chaser", "chaser" }, loot = "ff6bf2", from = 3 },
	{ id = "space", n = "Space Station", d = "Low gravity. Jump high!", wall = "3a4470", trim = "2dffab", floor = "23284a", look = "m", light = "b8c4ff", props = "space", bad = { "laser", "drop" }, loot = "2dffab", from = 4, gravity = 62 },
	{ id = "haunted", n = "Lights Out", d = "Dark, and not empty", wall = "4a3f5c", trim = "8a5cf0", floor = "3a3048", look = "w", light = "6a5a9a", props = "haunted", bad = { "chaser" }, loot = "c9a8ff", from = 4, dark = true },
	{ id = "lava", n = "Boiler Room", d = "The floor is lava!", wall = "6b3a2a", trim = "ff7a1f", floor = "ff5a1f", look = "n", light = "ffb080", props = "steps", bad = { "lava" }, loot = "ffb52e", from = 5 },
	{ id = "disco", n = "Disco", d = "Dance around the lasers", wall = "2b1f4a", trim = "ff4fd8", floor = "4a2f8a", look = "o", light = "ff9bf0", props = "disco", bad = { "laser", "tiles" }, loot = "ff8ac4", from = 6 },
	{ id = "candy", n = "Candy Factory", d = "Giant gobstoppers!", wall = "ffc9e6", trim = "ff5f9f", floor = "f0d4e4", look = "o", light = "ffffff", props = "candy", bad = { "roll", "roll" }, loot = "ff5f9f", from = 6 },
	{ id = "museum", n = "Museum at Night", d = "The guard never sleeps", wall = "e8dcc8", trim = "8a5a3c", floor = "a8703f", look = "w", light = "c8c0e8", props = "museum", bad = { "chaser", "laser" }, loot = "ffc21f", from = 7, dark = true },
	{ id = "party", n = "LUCKY FLOOR", d = "Free stuff! No monsters!", wall = "f0c84a", trim = "ff4b5f", floor = "f2e2a0", look = "o", light = "ffffff", props = "party", bad = {}, loot = "ffd23f", from = 3, lucky = true },
}
-- things to grab: worth and shape
D.LOOT = {
	{ n = "coins", v = 1, m = { { "c", 0, 0, 0, 2.2, 0.5, 2.2, "ffd23f", 1.571, 0, 0, "m" }, { "c", 0, 0, 0, 1.4, 0.6, 1.4, "ffe88a", 1.571, 0, 0, "m" } } },
	{ n = "gem", v = 3, m = { { "k", 0, 0.7, 0, 2, 1.4, 2, "4bd0ff", 0, 0, 0, "l" }, { "k", 0, -0.7, 0, 2, 1.6, 2, "2b9fe0", 3.1416 } } },
	{ n = "trophy", v = 7, m = { { "c", 0, -1, 0, 1.6, 0.5, 1.6, "6b4428" }, { "c", 0, -0.3, 0, 0.5, 1.2, 0.5, "ffc21f", 0, 0, 0, "m" }, { "s", 0, 0.9, 0, 2, 1.9, 2, "ffc21f", 0, 0, 0, "m" }, { "t", 1.1, 0.9, 0, 1.4, 1.4, 0.3, "ffc21f" }, { "t", -1.1, 0.9, 0, 1.4, 1.4, 0.3, "ffc21f" } } },
	{ n = "crown", v = 16, m = { { "c", 0, 0, 0, 2.4, 1, 2.4, "ffc21f", 0, 0, 0, "m" }, { "k", 0.9, 1, 0, 0.7, 1.2, 0.7, "ffc21f" }, { "k", -0.9, 1, 0, 0.7, 1.2, 0.7, "ffc21f" }, { "k", 0, 1, 0.9, 0.7, 1.2, 0.7, "ffc21f" }, { "k", 0, 1, -0.9, 0.7, 1.2, 0.7, "ffc21f" }, { "s", 0, 0.1, -1.2, 0.6, 0.6, 0.4, "ff3b5c" } } },
}
D.CFG = {
	store = "Floor_v1", music = { 1837500112, 1840539535 }, title = "ONE MORE FLOOR", how = "Walk into a lift. Grab loot, and get back before the doors shut!", gift = 60, star = 40000, starName = "Build a new tower", board = "Best floor", show = { "Best floor", "Cashed", "Stars" },
	upgrades = {
		{ id = "legs", n = "Fast legs", d = "Run faster", icon = "👟", max = 15, cost = 40, grow = 1.5 }, { id = "bag", n = "Bigger bag", d = "Carry 4 more things from each floor", icon = "🎒", max = 12, cost = 50, grow = 1.6 },
		{ id = "time", n = "Slow doors", d = "2 more seconds on every floor", icon = "⏱️", max = 10, cost = 80, grow = 1.7 }, { id = "eye", n = "Sharp eyes", d = "Find better loot", icon = "💎", max = 15, cost = 70, grow = 1.55 },
		{ id = "heart", n = "Extra heart", d = "Take one more hit on each trip", icon = "❤️", max = 5, cost = 200, grow = 2.2 }, { id = "safe", n = "Safe pocket", d = "Keep 10% of your bag if you miss the lift", icon = "🧷", max = 6, cost = 250, grow = 2 },
	},
	looks = {
		{ n = "White trail", c = "ffffff", price = 0, d = "Plain and tidy" }, { n = "Gold dust", c = "ffd23f", c2 = "ff9a2f", price = 250, d = "Leave a little behind" }, { n = "Slime", c = "8dff7a", c2 = "2f9f45", price = 600, d = "Sticky shoes" }, { n = "Bubblegum", c = "ff8ac4", c2 = "b06bff", price = 1400, d = "Pop!" },
		{ n = "Electric", c = "4bd0ff", c2 = "2b5fff", price = 3000, d = "Buzzing with energy" }, { n = "Lava", c = "ff5a1f", c2 = "ffd23f", price = 7000, d = "Don't stand still" }, { n = "Ghost", c = "c9b8ff", c2 = "4a3f7a", price = 16000, d = "From the 13th floor" }, { n = "Penthouse", c = "ffc21f", c2 = "ffffff", price = 45000, d = "Only for the top floor" },
	},
	quests = { { "floor", 10, "Visit 10 floors", 120 }, { "cash", 200, "Cash out 200 coins in total", 140 }, { "loot", 40, "Grab 40 things", 130 }, { "deep", 1, "Reach floor 8", 200 }, { "crown", 1, "Find a crown", 180 }, { "floor", 25, "Visit 25 floors", 280 }, { "out", 3, "Cash out 3 times", 150 } },
}
-- dangers. Both sides work out where they are from the time, so nothing has to be sent and everyone sees the same
local function dice(seed, n) return (math.sin(seed * 12.9898 + n * 78.233) * 43758.5453) % 1 end
D.dice = dice
local HALF = D.W / 2
function D.laser(h, t) local k = ((t + h.s) / h.p) % 1 return (k < 0.5 and k * 4 - 1 or 3 - k * 4) * (HALF - 3) end -- how far along the room the beam is
function D.tile(h, t, i, j) -- 0 cold, 1 getting hot, 2 hot
	local n, k = math.floor((t + h.s) / h.p), ((t + h.s) % h.p) / h.p
	if dice(h.s + n, i * 7 + j * 13) > h.many or k > 0.9 then return 0 end
	return k < 0.5 and 1 or 2
end
function D.dropAt(h, t, back) -- the drop that lands in this beat: where, and how long until it lands
	local n = math.floor((t + h.s) / h.p) - (back or 0)
	return Vector3.new((dice(h.s, n) * 2 - 1) * (HALF - 5), 0, (dice(h.s + 5, n) * 2 - 1) * (HALF - 8)), (n + 1) * h.p - h.s - t, n
end
function D.ball(h, t) -- a ball rolling down a lane that changes every time
	local n, k = math.floor((t + h.s) / h.p), ((t + h.s) / h.p) % 1
	local lane = (dice(h.s, n) * 2 - 1) * (HALF - 7)
	local way = dice(h.s + 3, n) < 0.5 and -1 or 1
	return h.turn and Vector3.new(way * (k * 2 - 1) * (HALF - 4), 5, lane) or Vector3.new(lane, 5, way * (k * 2 - 1) * (HALF - 4)), k
end
function D.mult(floor) return 1 + (floor - 1) * 0.35 end
return D

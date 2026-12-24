-- Don't Drop the Cake: the town and all the numbers. Both sides read this, so everybody sees the same cars and balls at the same moment.
local D = { LEN = 180, ROAD = 28, START = -46 }
local P, Y, W, K = "ff8ac4", "ffd23f", "ffffff", "20242e"
D.DIST = {
	{ n = "Maple Street", floor = "8b93a5", side = "6cc04a", sm = "g", wall = { "ffb3a0", "a8d8ff", "ffe08a" }, roof = { "c9504a", "4b6fd6", "8a5a3c" } },
	{ n = "Market Row", floor = "c9a27a", side = "d9b98a", sm = "a", wall = { "fff0d8", "ffd0b0", "d8f0c8" }, roof = { "e0483f", "ff8f3a", "2f8f63" } },
	{ n = "Duck Park", floor = "d9c19a", side = "58b04c", sm = "g", wall = { "f3e6ff", "ffe0ec", "e6fff3" }, roof = { "8a5cf0", "ff6f9f", "2ec4a0" } },
	{ n = "Sandy Beach", floor = "f2dca8", side = "f7e6b8", sm = "a", wall = { "bff0ff", "fff6c8", "ffd0d8" }, roof = { "2ec4e6", "ffb52e", "ff6f6f" } },
	{ n = "The Building Site", floor = "a59a8c", side = "9c7a58", sm = "a", wall = { "d0b090", "c8ccd6", "e8c070" }, roof = { "ff8f1f", "5a6478", "7a5236" } },
	{ n = "Sky Town", floor = "b9c8ee", side = "cdd8f4", sm = nil, wall = { "e6dcff", "d0f4ff", "ffe6f6" }, roof = { "b06bff", "4bb3ff", "ff8ac4" } },
}
-- where every house stands: 3 in each part of town, further away pays more
D.HOUSE = {}
local WHO = { "Granny Plum", "Mr Biscuit", "Tilly", "Captain Bun", "Aunt Olive", "Benny", "Dr Crumb", "Rosie", "The Twins", "Surfer Sam", "Pearl", "Old Finn", "Boss Brick", "Nora Nail", "Big Ted", "Cloudia", "Professor Puff", "Queen Meringue" }
for d = 1, 6 do for n = 1, 3 do local i = (d - 1) * 3 + n D.HOUSE[i] = { d = d, who = WHO[i], x = (n % 2 == 0 and 1 or -1) * 31, z = D.START - (d - 1) * D.LEN - ({ 62, 112, 162 })[n], pay = math.floor(9 * 1.27 ^ (i - 1)) } end end
D.PLACES = D.START - 6 * D.LEN
-- gaps in the road: { district, metres in, how long }. Stones to jump on fill them
D.GAPS = { { 3, 78, 26 }, { 4, 80, 24 }, { 5, 30, 24 }, { 5, 84, 34 }, { 6, 28, 30 }, { 6, 80, 32 }, { 6, 128, 26 } }
-- things that move. kind, district, metres in, how long one trip takes, when it starts, how wide it is, the shape
local car = function(c) return { { "b", 0, 1.9, 0, 9, 2, 4.6, c }, { "b", -0.4, 3.5, 0, 5, 1.6, 4, "dff4ff", 0, 0, 0, "l" }, { "b", -0.4, 4.4, 0, 5.2, 0.3, 4.2, c }, { "c", 2.8, 1, 2.2, 1.9, 0.7, 1.9, K, 1.571 }, { "c", -2.8, 1, 2.2, 1.9, 0.7, 1.9, K, 1.571 }, { "c", 2.8, 1, -2.2, 1.9, 0.7, 1.9, K, 1.571 }, { "c", -2.8, 1, -2.2, 1.9, 0.7, 1.9, K, 1.571 }, { "s", 4.5, 2, 1.5, 0.5, 0.8, 0.8, "fff6c8", 0, 0, 0, "n" }, { "s", 4.5, 2, -1.5, 0.5, 0.8, 0.8, "fff6c8", 0, 0, 0, "n" } } end
local barrel = { { "c", 0, 2, 0, 4, 5, 4, "a8703f", 1.571, 0, 0, "w" }, { "c", 0, 2, 1.6, 4.3, 0.5, 4.3, "5a6478", 1.571, 0, 0, "m" }, { "c", 0, 2, -1.6, 4.3, 0.5, 4.3, "5a6478", 1.571, 0, 0, "m" } }
local dog = { { "s", 0, 1.9, 0, 4.4, 2.2, 2, "d99a4e" }, { "s", 2.4, 3, 0, 2, 2, 1.9, "d99a4e" }, { "s", 3.5, 2.7, 0, 1.1, 0.8, 0.9, "fff0dc" }, { "s", 3.95, 2.9, 0, 0.4, 0.4, 0.4, K }, { "s", 2, 3.2, 1, 0.8, 1.6, 0.4, "8a5a3c" }, { "s", 2, 3.2, -1, 0.8, 1.6, 0.4, "8a5a3c" }, { "s", 3, 3.5, 0.55, 0.35, 0.4, 0.3, K }, { "s", 3, 3.5, -0.55, 0.35, 0.4, 0.3, K }, { "c", 1.4, 0.6, 0.6, 0.6, 1.4, 0.6, "c4823a" }, { "c", 1.4, 0.6, -0.6, 0.6, 1.4, 0.6, "c4823a" }, { "c", -1.4, 0.6, 0.6, 0.6, 1.4, 0.6, "c4823a" }, { "c", -1.4, 0.6, -0.6, 0.6, 1.4, 0.6, "c4823a" }, { "c", -2.4, 2.8, 0, 0.5, 1.8, 0.5, "c4823a", 0, 0, 0.6 } }
local ball = { { "s", 0, 3, 0, 6, 6, 6, W }, { "s", 0, 3, 0, 6.1, 6.1, 2.2, "ff5f4a" }, { "s", 0, 3, 0, 2.2, 6.1, 6.1, "4bb3ff" } }
local crab = { { "s", 0, 1.3, 0, 2.6, 1.6, 4, "ff5f4a" }, { "s", 0.8, 2.6, 0.8, 0.7, 0.7, 0.7, W }, { "s", 0.8, 2.6, -0.8, 0.7, 0.7, 0.7, W }, { "s", 1.1, 2.6, 0.8, 0.35, 0.4, 0.4, K }, { "s", 1.1, 2.6, -0.8, 0.35, 0.4, 0.4, K }, { "s", 1.6, 1.6, 2.4, 1.6, 1.2, 1.2, "ff7a5f" }, { "s", 1.6, 1.6, -2.4, 1.6, 1.2, 1.2, "ff7a5f" } }
local wreck = { { "s", 0, 0, 0, 7, 7, 7, "3a4252", 0, 0, 0, "m" }, { "c", 0, 14, 0, 0.5, 24, 0.5, "5a6478", 0, 0, 0, "m" } }
local bird = { { "s", 0, 4, 0, 3.4, 2.6, 2.6, "7fd8ff" }, { "s", 1.6, 5, 0, 2, 2, 2, "7fd8ff" }, { "k", 2.9, 5, 0, 0.8, 1.1, 0.8, Y, 0, 0, -1.571 }, { "s", 2.2, 5.4, 0.7, 0.4, 0.5, 0.4, K }, { "s", 2.2, 5.4, -0.7, 0.4, 0.5, 0.4, K }, { "s", -0.2, 4.6, 2.2, 1.6, 0.4, 3, "4bb3ff", 0.3 }, { "s", -0.2, 4.6, -2.2, 1.6, 0.4, 3, "4bb3ff", -0.3 } }
D.MOVE = {
	{ "cross", 1, 30, 7, 0, 4.4, car("e0483f") }, { "cross", 1, 86, 6, 2.4, 4.4, car("ffb52e") }, { "cross", 1, 92, 6, 5.2, 4.4, car("4b8dff") }, { "cross", 1, 138, 5.4, 1, 4.4, car("45c97b") },
	{ "cross", 2, 26, 6, 0, 3, barrel }, { "cross", 2, 52, 5, 2, 3, barrel }, { "cross", 2, 90, 5, 0.8, 3, barrel }, { "cross", 2, 98, 5, 3, 3, barrel }, { "cross", 2, 140, 4.4, 1.7, 3, barrel },
	{ "pace", 3, 28, 4.6, 0, 3, dog }, { "pace", 3, 54, 4, 1.4, 3, dog }, { "pace", 3, 128, 3.6, 0.6, 3, dog }, { "pace", 3, 142, 3.8, 2.2, 3, dog },
	{ "pace", 4, 30, 4, 0, 2.6, crab }, { "pace", 4, 40, 3.4, 1, 2.6, crab }, { "cross", 4, 60, 6, 0, 3.6, ball }, { "cross", 4, 126, 5, 2, 3.6, ball }, { "pace", 4, 140, 3, 0.4, 2.6, crab }, { "cross", 4, 150, 5.4, 3.6, 3.6, ball },
	{ "swing", 5, 66, 3.6, 0, 4.2, wreck }, { "swing", 5, 126, 3.2, 1, 4.2, wreck }, { "swing", 5, 146, 3, 0.2, 4.2, wreck }, { "cross", 5, 14, 5, 1, 3, barrel },
	{ "pace", 6, 16, 3.2, 0, 3, bird }, { "pace", 6, 68, 2.8, 1, 3, bird }, { "pace", 6, 120, 2.6, 0.5, 3, bird }, { "swing", 6, 166, 2.8, 0, 4.2, wreck },
}
function D.where(q, t) -- where a moving thing is at time t: a place, and which way it faces
	local z = D.START - (q[2] - 1) * D.LEN - q[3]
	local k = ((t + q[5]) / q[4]) % 1
	if q[1] == "cross" then local way = q[3] % 4 < 2 and 1 or -1 return Vector3.new(way * (k * 2 - 1) * 30, 0, z), way end
	if q[1] == "pace" then local way = k < 0.5 and 1 or -1 return Vector3.new((k < 0.5 and k * 4 - 1 or 3 - k * 4) * 11, 0, z), way end
	local a = math.sin(k * 6.283) return Vector3.new(a * 15, 4 + a * a * 3.4, z), 1
end
D.CFG = {
	store = "Cake_v1", music = { 1835450912, 1835450413 }, title = "DON'T DROP THE CAKE", how = "Take a cake to the glowing house. Turn slowly or it falls!", gift = 60, star = 60000, starName = "Open a new bakery",
	board = "Layers", show = { "Delivered", "Stars" },
	upgrades = {
		{ id = "hands", n = "Steady hands", d = "The cake sways less", icon = "🤲", max = 15, cost = 40, grow = 1.5 },
		{ id = "tray", n = "Taller cakes", d = "One more layer, so more coins", icon = "🎂", max = 12, cost = 60, grow = 1.75 },
		{ id = "shoes", n = "Running shoes", d = "Walk faster", icon = "👟", max = 12, cost = 50, grow = 1.6 },
		{ id = "tips", n = "Nicer smile", d = "Customers pay 15% more", icon = "😊", max = 20, cost = 80, grow = 1.5 },
		{ id = "glue", n = "Sticky icing", d = "Bumps knock off fewer layers", icon = "🍯", max = 5, cost = 250, grow = 2.4 },
		{ id = "gold", n = "Famous bakery", d = "More golden orders, worth 3 times as much", icon = "🌟", max = 8, cost = 200, grow = 2 },
	},
	looks = {
		{ n = "Strawberry", c = "ff8ac4", c2 = "fff6e4", price = 0, d = "Pink and simple" }, { n = "Chocolate", c = "6b4428", c2 = "c98b52", price = 300, d = "Very serious cake" }, { n = "Mint", c = "7fe0c0", c2 = "4a2f1c", price = 700, d = "Tastes like brushing your teeth" },
		{ n = "Blueberry", c = "5b6fd9", c2 = "e6dcff", price = 1500, d = "Turns your tongue blue" }, { n = "Lemon", c = "ffe45c", c2 = "ffffff", price = 3000, d = "Sour then sweet" }, { n = "Dragonfruit", c = "ff3f9f", c2 = "45e07b", price = 7000, d = "Looks dangerous" },
		{ n = "Midnight", c = "241c46", c2 = "8a5cf0", price = 16000, d = "Only sold after dark" }, { n = "Royal gold", c = "ffc21f", c2 = "ffffff", price = 50000, d = "For kings and show-offs" },
	},
	quests = {
		{ "deliver", 6, "Deliver 6 cakes", 120 }, { "layers", 30, "Deliver 30 layers", 150 }, { "perfect", 3, "Deliver 3 cakes with no layer lost", 200 }, { "gold", 1, "Deliver a golden order", 180 },
		{ "far", 3, "Deliver 3 cakes to your 3 furthest houses", 200 }, { "deliver", 12, "Deliver 12 cakes", 260 }, { "fast", 4, "Deliver 4 cakes while they're fresh", 220 },
	},
}
function D.speed(l) return 17 + l * 0.9 end
function D.layers(l) return 3 + l end
return D

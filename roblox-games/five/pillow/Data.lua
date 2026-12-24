-- Pillow War: the bedroom, the teams, the power-ups and the numbers
local D = { X = 86, Z = 46, UP = 16, ROUND = 150, GOAL = 60, BREAK = 12, TEAM = 5, SPEED = 92, DROP = 38, REACH = 3.4, NAP = 3.2, TEDDY = 5 }
D.SIDES = { { n = "PINK", c = "ff6fae", c2 = "ffd6e8", x = -1 }, { n = "BLUE", c = "4b9aff", c2 = "d4e8ff", x = 1 } }
-- things to hide behind: x, z, half width, half depth, height, kind (the other half of the room is the same, mirrored)
D.HALFROOM = { { -20, -26, 8, 3, 7, "book" }, { -24, 20, 4, 9, 6, "cushion" }, { -46, -8, 3, 10, 6, "cushion" }, { -50, 28, 7, 4, 7, "book" }, { -8, 0, 0, 0, 0, "" } }
D.THINGS = {}
for _, q in ipairs(D.HALFROOM) do if q[3] > 0 then table.insert(D.THINGS, q) table.insert(D.THINGS, { -q[1], -q[2], q[3], q[4], q[5], q[6] }) end end
function D.bed(team) return Vector3.new(D.SIDES[team].x * (D.X - 12), 0, 0) end
D.BOTS = { "Snorey", "Fluffy", "Nap King", "Duvet", "Zizi", "Dozer", "Yawny", "Blanket", "Sleepy Sam", "Dreamer" }
D.POWERS = { big = { n = "MEGA PILLOW!", d = "Your next 3 pillows are HUGE", c = "ffd23f" }, triple = { n = "TRIPLE THROW!", d = "Three pillows at once for 8 seconds", c = "a05cff" }, cocoa = { n = "HOT COCOA!", d = "Run faster for 7 seconds", c = "ff8a4b" } }
D.NIGHTS = { { n = "CLASSIC PILLOWS", d = "Aim, throw, sleep" }, { n = "GIANT PILLOWS", d = "Every pillow is HUGE", big = true }, { n = "TRIPLE NIGHT", d = "Everybody throws three at once", triple = true }, { n = "TEDDY NIGHT", d = "The teddy is worth 15 points", teddy = 15 }, { n = "SUGAR RUSH", d = "Fast feet, fast throws", rush = 1.4 } }
D.CFG = {
	store = "Pillow_v1", music = { 1840082532, 1836405813 }, title = "PILLOW WAR!", how = "Pink against Blue! Throw pillows to put the others to sleep. Bring the teddy bear to your bed for 5 extra points.", gift = 60, star = 30000, starName = "DREAM MASTER: start again with a small pillow", board = "Hits", show = { "Hits", "Wins", "Teddies" },
	upgrades = {
		{ id = "arm", n = "Strong arm", d = "Pillows fly faster and further", icon = "💪", max = 8, cost = 60, grow = 1.65 }, { id = "rate", n = "Quick throw", d = "Throw again sooner", icon = "⚡", max = 8, cost = 80, grow = 1.7 }, { id = "feet", n = "Warm slippers", d = "Run a little faster", icon = "🏃", max = 10, cost = 50, grow = 1.6 },
		{ id = "nap", n = "Light sleeper", d = "Wake up sooner", icon = "⏰", max = 6, cost = 90, grow = 1.8 }, { id = "pay", n = "Pocket money", d = "15% more coins", icon = "💰", max = 25, cost = 60, grow = 1.45 },
	},
	looks = {
		{ n = "White pillow", c = "ffffff", c2 = "e8e0f4", price = 0, d = "Clean and soft" }, { n = "Sunny pillow", c = "ffd84b", c2 = "fff4c0", price = 200, d = "Smells like summer" }, { n = "Mint pillow", c = "7fe8c0", c2 = "e8fff6", price = 600, d = "Always cold on both sides" }, { n = "Berry pillow", c = "d05fff", c2 = "f4dcff", price = 1500, d = "With tiny berries" },
		{ n = "Galaxy pillow", c = "3a2f8a", c2 = "c0b0ff", price = 4000, d = "Full of stars" }, { n = "Golden pillow", c = "ffb81f", c2 = "fff0a0", price = 15000, d = "Not soft, but very shiny" },
	},
	quests = { { "hit", 12, "Hit 12 people with pillows", 130 }, { "far", 3, "Hit 3 people from far away", 160 }, { "teddy", 1, "Bring the teddy to your bed", 180 }, { "power", 4, "Pick up 4 power-ups", 120 }, { "play", 3, "Finish 3 rounds", 130 }, { "win", 2, "Win 2 rounds with your team", 220 }, { "row", 1, "Hit 4 people without falling asleep", 200 } },
}
return D

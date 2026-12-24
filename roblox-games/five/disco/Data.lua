-- Disco Drop: the dance floor, the colours and the numbers
local D = { N = 9, CELL = 11, UP = 60, BREAK = 12, CROWD = 10, SHOVE = 8 }
D.HALF = D.N * D.CELL / 2
D.COL = { { n = "RED", c = "ff3f4f" }, { n = "BLUE", c = "2f7fff" }, { n = "YELLOW", c = "ffd92f" }, { n = "GREEN", c = "3fc84f" }, { n = "PINK", c = "ff7ad0" }, { n = "PURPLE", c = "8a4bff" }, { n = "ORANGE", c = "ff8a1f" }, { n = "WHITE", c = "ffffff" } }
D.MODES = { { n = "CLASSIC DISCO", d = "Run to the right colour" }, { n = "MEMORY", d = "The colours disappear. Remember them!", memory = true }, { n = "TRICKY WORDS", d = "The word is right, its colour lies!", trick = true }, { n = "ALMOST NOTHING", d = "Only a few safe spots", few = true }, { n = "ROLLER DISCO", d = "Fast feet, slippery floor", fast = 1.5 } }
function D.cell(x, z) local a, b = math.floor((x + D.HALF) / D.CELL), math.floor((z + D.HALF) / D.CELL) if a < 0 or b < 0 or a >= D.N or b >= D.N then return nil end return b * D.N + a + 1 end
function D.at(c) c -= 1 return Vector3.new((c % D.N + 0.5) * D.CELL - D.HALF, 0, (c // D.N + 0.5) * D.CELL - D.HALF) end
function D.time(k) return math.max(1.4, 5.2 * 0.875 ^ (k - 1)) end -- seconds to find the colour in turn k
D.BOTS = { { "DJ Beep", "ff8a4b" }, { "Moonwalker", "4bb3ff" }, { "Disco Dan", "8dd44a" }, { "Twirly", "ff8ac4" }, { "Boogie", "a05cff" }, { "Glitter", "ffc92f" }, { "Two Left Feet", "ff5f6f" }, { "Groovy Gus", "3fd0b0" }, { "Spinella", "c08aff" }, { "Funky Fred", "8a92a8" } }
D.CFG = {
	store = "Disco_v1", music = { 1840082532, 1836405813 }, title = "DISCO DROP!", how = "A colour is called. Stand on it before the rest of the floor drops! It gets faster and faster. The last dancer wins.", gift = 60, star = 30000, starName = "DISCO LEGEND: start again with two left feet", board = "Best", show = { "Best", "Wins", "Stars" },
	upgrades = {
		{ id = "feet", n = "Dancing shoes", d = "Run a little faster", icon = "🕺", max = 10, cost = 50, grow = 1.6 }, { id = "jump", n = "High jump", d = "Jump a bit higher", icon = "🦘", max = 5, cost = 80, grow = 1.8 }, { id = "wings", n = "Second chance", d = "Float back up once in a round", icon = "🪽", max = 2, cost = 500, grow = 5 },
		{ id = "grip", n = "Strong stance", d = "Shoves move you less", icon = "🧱", max = 6, cost = 70, grow = 1.7 }, { id = "pay", n = "Tip jar", d = "15% more coins", icon = "💰", max = 25, cost = 60, grow = 1.45 },
	},
	looks = {
		{ n = "Red sparkles", c = "ff4b5f", c2 = "ffd0d8", price = 0, d = "They fly up when you dance" }, { n = "Blue sparkles", c = "2f9fff", c2 = "d8f0ff", price = 200, d = "Cool moves" }, { n = "Lime sparkles", c = "8dff3f", c2 = "f0ffd0", price = 600, d = "You can't miss it" }, { n = "Pink sparkles", c = "ff5fd0", c2 = "ffe0f8", price = 1500, d = "Very disco" },
		{ n = "Galaxy sparkles", c = "7d4bff", c2 = "ffd23f", price = 4000, d = "Straight from space" }, { n = "Golden sparkles", c = "ffc02f", c2 = "fff6c8", price = 15000, d = "The king of the floor" },
	},
	quests = { { "safe", 25, "Survive 25 drops", 130 }, { "ten", 2, "Reach drop 10 twice", 170 }, { "shove", 5, "Shove 5 dancers", 130 }, { "play", 3, "Finish 3 rounds", 130 }, { "win", 1, "Win a round", 220 }, { "dance", 8, "Dance on a safe tile 8 times", 110 }, { "last", 3, "Make it with less than half a second left, 3 times", 200 } },
}
return D

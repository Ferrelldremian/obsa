-- Colour Clash: the floor, the colours, the power-ups and the numbers
local D = { N = 60, CELL = 4, ROUND = 150, BREAK = 12, CROWD = 8 } -- 60 x 60 tiles of 4 studs
D.PAPERS = { { n = "White paper", c = "d3d8e6", desk = "b07a4a" }, { n = "Blackboard", c = "2f4a44", desk = "8a5a34" }, { n = "Blueprint", c = "2f5fa8", desk = "c9a06a" }, { n = "Old map", c = "e2c590", desk = "6a4530" }, { n = "Pizza box", c = "d9a878", desk = "c9504a" }, { n = "Night sky", c = "2a2f5f", desk = "5a4a8a" }, { n = "Beach towel", c = "bfeee6", desk = "f2dca8" } }
D.ROUNDS = { { n = "CLASSIC", d = "Leave your land, draw a loop and come home" }, { n = "SPEED PAINTING!", d = "Everybody runs like crazy", fast = 1.35 }, { n = "BOMB PARTY!", d = "Paint bombs everywhere", bombs = true }, { n = "GOLD RUSH!", d = "Your land pays double this round", pay = 2 },
	{ n = "SNIP HUNT!", d = "Every line you cut pays five times as much", snip = 5 }, { n = "POWER PARTY!", d = "Power-ups everywhere", party = true }, { n = "LAND BARONS!", d = "Everybody starts with a huge piece of land", start = 4 } }
D.KING = 150 -- the leader wears a crown from this many tiles; cutting that line pays four times as much
D.HALF = D.N * D.CELL / 2
function D.cell(x, z) local a, b = math.floor((x + D.HALF) / D.CELL), math.floor((z + D.HALF) / D.CELL) if a < 0 or b < 0 or a >= D.N or b >= D.N then return nil end return b * D.N + a + 1 end
function D.at(c) c -= 1 return Vector3.new((c % D.N + 0.5) * D.CELL - D.HALF, 0, (c // D.N + 0.5) * D.CELL - D.HALF) end
D.BOTS = { { "Splotch", "ff5f6f" }, { "Inky", "3f7fff" }, { "Mustard", "ffc92f" }, { "Pea Soup", "5fc24a" }, { "Bubblegum", "ff8ac4" }, { "Grapey", "9a5fff" }, { "Tangerine", "ff8a2f" }, { "Minty", "3fd0b0" }, { "Brownie", "a8704a" } }
D.POWERS = { bomb = { n = "PAINT BOMB!", d = "Everything around you is yours", c = "ff5fd0" }, shoes = { n = "SPEED SHOES!", d = "Run like the wind", c = "4bd0ff" }, star = { n = "SUPER STAR!", d = "Nobody can cut your line", c = "ffe45c" }, roller = { n = "PAINT ROLLER!", d = "A giant cross in your colour", c = "ff8a2f" }, ice = { n = "DEEP FREEZE!", d = "Everybody else is slow for a while", c = "9fe8ff" } }
D.CFG = {
	store = "Clash_v1", music = { 1840082532, 1836405813 }, title = "COLOUR CLASH!", how = "Run out, draw a line and get back home: everything inside is yours. Don't let anyone cross your line!", gift = 60, star = 30000, starName = "MASTER PAINTER: start again with an empty bucket", board = "Best", show = { "Best", "Wins", "Stars" },
	upgrades = {
		{ id = "feet", n = "Fast feet", d = "Run a little faster", icon = "🏃", max = 10, cost = 50, grow = 1.6 }, { id = "home", n = "Bigger start", d = "Begin with more land", icon = "🏠", max = 5, cost = 90, grow = 2.1 },
		{ id = "bomb", n = "Bigger bombs", d = "Paint bombs cover more floor", icon = "💣", max = 6, cost = 80, grow = 1.8 }, { id = "shield", n = "Second chance", d = "Survive being cut, once or twice a round", icon = "🛡", max = 2, cost = 400, grow = 5 },
		{ id = "pay", n = "Art dealer", d = "15% more coins for your land", icon = "🎨", max = 25, cost = 60, grow = 1.45 }, { id = "luck", n = "Lucky brush", d = "Power-ups last longer", icon = "🍀", max = 8, cost = 60, grow = 1.6 },
	},
	looks = {
		{ n = "Red paint", c = "f0323f", c2 = "ff9aa0", price = 0, d = "A classic" }, { n = "Blue paint", c = "2f6fff", c2 = "9ac0ff", price = 200, d = "Deep and cool" }, { n = "Lime paint", c = "7ddc2f", c2 = "d8ff9a", price = 600, d = "Very loud" }, { n = "Hot pink paint", c = "ff2f9a", c2 = "ffb0dc", price = 1500, d = "Nobody will miss it" },
		{ n = "Night paint", c = "3a2f7a", c2 = "b0a0ff", price = 4000, d = "With tiny stars" }, { n = "Lava paint", c = "ff5a1f", c2 = "ffe45c", price = 10000, d = "It glows", glow = true }, { n = "Gold paint", c = "ffb81f", c2 = "fff0a0", price = 28000, d = "The floor is worth millions", glow = true }, { n = "Diamond paint", c = "7fe4ff", c2 = "ffffff", price = 70000, d = "Please wipe your feet", glow = true },
	},
	quests = { { "tiles", 600, "Paint 600 tiles", 130 }, { "cut", 4, "Cut 4 lines", 170 }, { "power", 6, "Pick up 6 power-ups", 120 }, { "play", 3, "Finish 3 rounds", 130 }, { "win", 1, "Win a round", 220 }, { "tiles", 2000, "Paint 2000 tiles", 320 }, { "big", 2, "Paint 80 tiles at once, twice", 200 } },
}
return D

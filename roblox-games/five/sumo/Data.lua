-- Hamster Sumo: the falling floor, the power-ups and the numbers
local D = { N = 13, CELL = 10, UP = 60, BREAK = 12, CROWD = 8, REACH = 10, RING = 6.3 }
D.HALF = D.N * D.CELL / 2
-- how the floor falls: rim = from the outside in, holes = anywhere
D.ROUNDS = { { n = "BUBBLE BATH", d = "The floor falls from the outside in", c = "ff8ac4", c2 = "ffd0e6", holes = 0.12 }, { n = "SWISS CHEESE", d = "Holes appear everywhere!", c = "ffd23f", c2 = "ffe88a", holes = 1 }, { n = "BOUNCY NIGHT", d = "Every bonk is twice as strong", c = "7d6cff", c2 = "a8b4ff", holes = 0.3, power = 1.7 }, { n = "CHILLI PARTY", d = "Chillies everywhere. MEGA BONKS!", c = "ff7a4b", c2 = "ffc09a", holes = 0.2, chilli = true }, { n = "TINY ISLAND", d = "Half the floor is already gone", c = "5fdca0", c2 = "c0ffe0", holes = 0.1, ring = 4.1 }, { n = "MOON HAMSTERS", d = "Low gravity. You fly for ages!", c = "a8b4d8", c2 = "e0e6ff", holes = 0.25, gravity = 80 } }
function D.cell(x, z) local a, b = math.floor((x + D.HALF) / D.CELL), math.floor((z + D.HALF) / D.CELL) if a < 0 or b < 0 or a >= D.N or b >= D.N then return nil end return b * D.N + a + 1 end
function D.at(c) c -= 1 return Vector3.new((c % D.N + 0.5) * D.CELL - D.HALF, 0, (c // D.N + 0.5) * D.CELL - D.HALF) end
D.BOTS = { { "Nibbles", "ff8a4b" }, { "Sir Fluff", "4bb3ff" }, { "Peanut", "e0b070" }, { "Big Cheeks", "8dd44a" }, { "Biscuit", "ff8ac4" }, { "Captain Fur", "a05cff" }, { "Mochi", "f4f0ff" }, { "Turbo", "ff5f6f" } }
D.POWERS = { chilli = { n = "HOT CHILLI!", d = "Your next 3 bonks are HUGE", c = "ff4b3f" }, anvil = { n = "HEAVY HAMSTER!", d = "You barely move when you're hit", c = "8a92a8" }, plaster = { n = "ALL BETTER!", d = "Your damage is gone", c = "8dff7a" } }
D.CFG = {
	store = "Sumo_v1", music = { 1840082532, 1836405813 }, title = "HAMSTER SUMO!", how = "Bonk the others off the floor! Every hit makes a hamster fly further. The floor is falling, so keep moving.", gift = 60, star = 30000, starName = "GRAND CHAMPION: start again as a baby hamster", board = "Wins", show = { "Wins", "Bonks", "Stars" },
	upgrades = {
		{ id = "power", n = "Strong paws", d = "Bonk harder", icon = "💪", max = 10, cost = 60, grow = 1.65 }, { id = "feet", n = "Fast feet", d = "Run a little faster", icon = "🏃", max = 8, cost = 50, grow = 1.6 },
		{ id = "fluff", n = "Thick fluff", d = "Take less damage from every hit", icon = "🧸", max = 8, cost = 80, grow = 1.7 }, { id = "jump", n = "Springy legs", d = "Jump higher", icon = "🦘", max = 5, cost = 90, grow = 1.9 }, { id = "pay", n = "Seed collector", d = "15% more coins", icon = "🌻", max = 25, cost = 60, grow = 1.45 },
	},
	looks = {
		{ n = "Orange hamster", c = "ff9a4b", c2 = "fff0dc", price = 0, d = "Classic and round" }, { n = "Blue hamster", c = "4b9aff", c2 = "e0f0ff", price = 200, d = "From the freezer" }, { n = "Mint hamster", c = "5fdca0", c2 = "f0fff6", price = 600, d = "Fresh breath" }, { n = "Pink hamster", c = "ff7ab8", c2 = "ffe8f4", price = 1500, d = "Very fluffy, very angry" },
		{ n = "Shadow hamster", c = "3a3458", c2 = "a090d0", price = 4000, d = "Bonks at night" }, { n = "Golden hamster", c = "ffc02f", c2 = "fff6c8", price = 15000, d = "The legend" },
	},
	quests = { { "bonk", 25, "Bonk 25 hamsters", 130 }, { "off", 5, "Knock 5 hamsters off", 170 }, { "power", 5, "Pick up 5 power-ups", 120 }, { "play", 3, "Finish 3 rounds", 130 }, { "win", 1, "Win a round", 220 }, { "long", 3, "Stay on for 60 seconds, 3 times", 160 } },
}
return D

-- Dragon Thieves: the treasures, the dens and the numbers
local D = { R = 82, NEST = 25, DEN = 62, DENR = 9, UP = 14, ROUND = 180, BREAK = 14, CROWD = 8, WAKE = 100, STEAL = 1.1 }
-- name, worth, weight (slows you down), noise when you lift it, how often it is there
D.LOOT = {
	{ n = "Silver cup", v = 10, slow = 0.95, noise = 5, w = 50, c = "d8e0f4" }, { n = "Golden crown", v = 25, slow = 0.88, noise = 9, w = 28, c = "ffc92f" },
	{ n = "Giant ruby", v = 50, slow = 0.8, noise = 15, w = 14, c = "ff3f5f" }, { n = "Magic lamp", v = 80, slow = 0.74, noise = 20, w = 6, c = "a05cff" }, { n = "DRAGON EGG", v = 150, slow = 0.64, noise = 38, w = 2, c = "3fd0a0" },
}
function D.den(i) local a = (i - 1) / 8 * 2 * math.pi return Vector3.new(math.cos(a) * D.DEN, 0, math.sin(a) * D.DEN) end
function D.slot(i, k) -- the k-th place for treasure inside den i
	local r, a = k <= 6 and 5.4 or 2.6, k * 1.047 + (k > 6 and 0.5 or 0)
	return D.den(i) + Vector3.new(math.cos(a) * r, 0, math.sin(a) * r)
end
D.COL = { "ff4b5f", "3f7fff", "ffc92f", "5fc24a", "ff8ac4", "9a5fff", "ff8a2f", "3fd0b0" }
D.BOTS = { "Sneaky Pete", "Lady Loot", "Fingers", "Magpie", "Mr. Pockets", "Shady Sue", "Quick Nick", "Goldie" }
D.NIGHTS = { { n = "QUIET NIGHT", d = "Steal, sneak, repeat" }, { n = "LIGHT SLEEPER", d = "Noisy floor, but twice the treasure", noise = 1.6, more = 2 }, { n = "GOLD RAIN", d = "Treasure falls everywhere", rain = true }, { n = "EGG HUNT", d = "Dragon eggs all over the nest", eggs = true }, { n = "SLIPPERY FINGERS", d = "Every bonk hits everyone close to you", wide = true } }
D.CFG = {
	store = "Thief_v1", music = { 1840082532, 1836405813 }, title = "DRAGON THIEVES!", how = "Take treasure from the sleeping dragon and carry it to your den. Steal from the others too! But shhh... if the dragon wakes up, RUN!", gift = 60, star = 30000, starName = "KING OF THIEVES: start again with empty pockets", board = "Best", show = { "Best", "Wins", "Steals" },
	upgrades = {
		{ id = "feet", n = "Quiet running", d = "Run a little faster", icon = "🏃", max = 10, cost = 50, grow = 1.6 }, { id = "arms", n = "Strong arms", d = "Treasure slows you down less", icon = "💪", max = 8, cost = 70, grow = 1.7 },
		{ id = "soft", n = "Soft gloves", d = "Make less noise near the dragon", icon = "🧤", max = 8, cost = 80, grow = 1.7 }, { id = "pick", n = "Quick fingers", d = "Steal from dens faster", icon = "🤏", max = 6, cost = 90, grow = 1.8 }, { id = "pay", n = "Good buyer", d = "15% more coins for your loot", icon = "💰", max = 25, cost = 60, grow = 1.45 },
	},
	looks = {
		{ n = "Black mask", c = "2a2c3c", c2 = "ffffff", price = 0, d = "Every thief starts here" }, { n = "Blue mask", c = "2f7fff", c2 = "e0f0ff", price = 200, d = "For cool thieves" }, { n = "Fox mask", c = "ff8a2f", c2 = "fff0dc", price = 600, d = "Very sly" }, { n = "Pink mask", c = "ff5fb8", c2 = "ffe0f0", price = 1500, d = "Stylish and sneaky" },
		{ n = "Shadow mask", c = "4a3a9a", c2 = "c0a8ff", price = 4000, d = "Did you see something?" }, { n = "Golden mask", c = "ffc02f", c2 = "fff6c8", price = 15000, d = "Not sneaky at all" },
	},
	quests = { { "loot", 10, "Bring home 10 treasures", 130 }, { "steal", 4, "Steal 4 treasures from other dens", 170 }, { "bonk", 5, "Make 5 thieves drop their loot", 150 }, { "play", 3, "Finish 3 rounds", 130 }, { "win", 1, "Win a round", 220 }, { "egg", 1, "Bring home a dragon egg", 260 }, { "awake", 2, "Escape from the awake dragon twice", 140 } },
}
return D

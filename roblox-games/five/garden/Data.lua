-- Giant Garden: the seeds, how big things grow, the weather and the numbers
local D = { GARDENS = 8, BEDS = 9, FIRST = 3, MAX = 8, AWAY = 4, WATER = 12, CHEW = 11 }
local V = Vector3.new
function D.origin(h) local r = (h - 1) // 4 return V(((h - 1) % 4 - 1.5) * 92, 0, r == 0 and -64 or 64), r == 0 and 1 or -1 end -- every garden and which way its gate looks (+1: towards +Z)
function D.bed(h, i) local o, f = D.origin(h) return o + V(((i - 1) % 3 - 1) * 24, 0, (((i - 1) // 3) * 23 - 25) * -f) end
D.CROPS = { -- seed price, seconds until ripe, coins when just ripe, kilos when just ripe
	{ n = "Radish", icon = "🌱", cost = 5, t = 14, pay = 13, kg = 1, c = "ff4b7f" }, { n = "Carrot", icon = "🥕", cost = 15, t = 26, pay = 40, kg = 2, c = "ff8a2f" }, { n = "Potato", icon = "🥔", cost = 50, t = 45, pay = 130, kg = 3, c = "c9935a" }, { n = "Tomato", icon = "🍅", cost = 160, t = 70, pay = 410, kg = 4, c = "f0402f" },
	{ n = "Corn", icon = "🌽", cost = 500, t = 100, pay = 1250, kg = 6, c = "ffd23f" }, { n = "Pumpkin", icon = "🎃", cost = 1700, t = 140, pay = 4200, kg = 14, c = "ff8a1f" }, { n = "Watermelon", icon = "🍉", cost = 6000, t = 190, pay = 15000, kg = 18, c = "3f9a45" }, { n = "Pineapple", icon = "🍍", cost = 22000, t = 250, pay = 54000, kg = 12, c = "ffc23f" },
	{ n = "Moon Melon", icon = "🌙", cost = 85000, t = 330, pay = 210000, kg = 30, c = "a07fff" }, { n = "Star Fruit", icon = "⭐", cost = 330000, t = 420, pay = 850000, kg = 25, c = "ffe45c" },
}
D.WILD = { { n = "", x = 1 }, { n = "Golden ", x = 3, c = "ffc21f" }, { n = "Rainbow ", x = 6 }, { n = "Starry ", x = 12, c = "bfe8ff" } }
D.SKY = { { n = "RAIN!", d = "Everything grows much faster", grow = 2.6, tint = "c0cce8" }, { n = "GOLDEN SUN!", d = "Plants may turn to gold (x3)", wild = 2, tint = "ffe8b0" }, { n = "RAINBOW!", d = "Plants may turn rainbow (x6)", wild = 3, tint = "ffe8ff" }, { n = "FALLING STARS!", d = "Plants may turn starry (x12)", wild = 4, tint = "a8a8f0" } }
function D.size(g) if g < 1 then return 0.22 + 0.78 * g end return g ^ 0.56 end
function D.worth(k, g, w) return math.floor(D.CROPS[k].pay * math.max(1, g) ^ 1.25 * D.WILD[w].x) end
function D.kilos(k, g) return D.CROPS[k].kg * D.size(g) ^ 3 end
function D.art(k, w) -- about four studs wide when just ripe; the ground is at 0
	local G, L = "4fae3f", "7fd05a"
	local l
	if k == 1 then l = { { "s", 0, 0.9, 0, 3.4, 3.4, 3.4, "ff4b7f" }, { "s", 0, 0.1, 0, 2.6, 2.4, 2.6, "ffe6ee" }, { "s", 0, 3.4, 0.9, 1, 2.8, 1.6, G, 0.5 }, { "s", 0.8, 3.4, -0.4, 1.6, 2.8, 1, L, 0, 0, -0.5 }, { "s", -0.8, 3.4, -0.4, 1.6, 2.8, 1, G, 0, 0, 0.5 } }
	elseif k == 2 then l = { { "c", 0, 0.6, 0, 2.6, 2.4, 2.6, "ff8a2f" }, { "s", 0, 1.9, 0, 2.6, 1.4, 2.6, "ff9a45" }, { "c", 0, 1.1, 0, 2.7, 0.15, 2.7, "e0701f" }, { "k", 0, 3.6, 0, 0.8, 3.4, 0.8, G }, { "k", 0.7, 3.4, 0.2, 0.7, 3, 0.7, L, 0, 0, -0.4 }, { "k", -0.7, 3.4, 0.2, 0.7, 3, 0.7, L, 0, 0, 0.4 }, { "k", 0, 3.4, -0.7, 0.7, 3, 0.7, G, -0.4 } }
	elseif k == 3 then l = { { "s", 0, 0.8, 0, 4.2, 2.8, 3, "c9935a", 0, 0.3 }, { "s", 1.4, 0.7, 0.9, 2.2, 1.9, 2, "b98048" }, { "s", 1, 1.9, -0.8, 0.4, 0.2, 0.4, "8a5f38" }, { "s", -0.8, 2.1, 0, 0.5, 0.2, 0.5, "8a5f38" }, { "s", 0, 2.8, 0.2, 1, 1.8, 1, G }, { "s", 0.7, 2.9, 0, 1.4, 0.8, 1, L }, { "s", -0.7, 2.9, 0.3, 1.4, 0.8, 1, L }, { "s", 0, 3.7, 0.2, 0.7, 0.5, 0.7, "ffffff" } }
	elseif k == 4 then l = { { "s", 0, 1.6, 0, 4.2, 3.6, 4.2, "f0402f" }, { "s", 1, 2.6, -1.2, 0.8, 0.5, 0.4, "ffb0a0" }, { "c", 0, 3.7, 0, 0.5, 1.2, 0.5, G }, { "b", 0, 3.4, 0, 3, 0.2, 0.6, G, 0, 0.4 }, { "b", 0, 3.4, 0, 3, 0.2, 0.6, G, 0, 1.4 }, { "b", 0, 3.4, 0, 3, 0.2, 0.6, G, 0, 2.5 } }
	elseif k == 5 then l = { { "s", 0, 2.8, 0, 2.6, 6, 2.6, "ffd23f" }, { "s", 1.1, 1.5, 0, 1.6, 4.4, 2.6, L, 0, 0, -0.25 }, { "s", -1.1, 1.5, 0, 1.6, 4.4, 2.6, G, 0, 0, 0.25 }, { "k", 0, 6.2, 0, 0.7, 1.4, 0.7, "fff0b0" } } for i = 0, 3 do table.insert(l, { "c", 0, 2.4 + i * 0.85, 0, 2.62 - i * 0.22, 0.12, 2.62 - i * 0.22, "f0b020" }) end
	elseif k == 6 then l = { { "s", 0, 1.6, 0, 3.2, 3.4, 4.6, "ff8a1f" }, { "c", 0, 3.6, 0, 0.7, 1.4, 0.7, "5f8f3a", 0, 0, 0.25 }, { "s", 1.4, 3.1, 0.4, 2, 0.3, 1.6, G, 0, 0.5, 0.2 } } for i = 0, 4 do local a = i * 1.257 table.insert(l, { "s", math.cos(a) * 1.1, 1.55, math.sin(a) * 1.1, 2.5, 3.2, 2.5, i % 2 == 0 and "ff9a35" or "f07a15" }) end
	elseif k == 7 then l = { { "s", 0, 1.7, 0, 5, 3.8, 4.2, "3f9a45" }, { "s", 0, 1.7, 0, 5.04, 3.86, 0.7, "8fdc6a" }, { "s", 0, 1.7, 1.1, 4.5, 3.4, 0.5, "8fdc6a" }, { "s", 0, 1.7, -1.1, 4.5, 3.4, 0.5, "8fdc6a" }, { "c", 0, 3.7, 0, 0.3, 0.9, 0.3, "6f8f3a", 0, 0, 0.5 }, { "s", 1.2, 3.6, 0.4, 1.6, 0.2, 1.2, L } }
	elseif k == 8 then l = { { "s", 0, 2.1, 0, 3.4, 4.6, 3.4, "ffc23f" } } for i = 0, 7 do local a = i * 0.785 table.insert(l, { "k", math.cos(a) * 1.5, 1.4 + i % 2 * 1.4, math.sin(a) * 1.5, 0.5, 0.6, 0.5, "c98a1f", 0, 0, -math.cos(a) }) end for i = 0, 4 do local a = i * 1.257 table.insert(l, { "k", math.cos(a) * 0.7, 5.2, math.sin(a) * 0.7, 0.8, 2.6, 0.8, i % 2 == 0 and G or L, math.sin(a) * 0.4, 0, -math.cos(a) * 0.4 }) end
	elseif k == 9 then l = { { "s", 0, 1.9, 0, 4.4, 4, 4.4, "a07fff" }, { "s", 0, 1.9, 0, 4.46, 4.06, 0.6, "d8c8ff", 0, 0, 0, "n" }, { "s", 1.3, 2.8, -1.4, 0.9, 0.9, 0.5, "7d5fd0" }, { "s", -1.2, 1.4, -1.8, 1.1, 1.1, 0.5, "7d5fd0" }, { "t", 0, 4.6, 0, 1.6, 1.6, 0, "fff4c8", 0, 0.5, 0, "n" }, { "s", 1.5, 3.8, 0.5, 1.6, 0.3, 1.2, "7ff0d0" } }
	else l = { { "s", 0, 2.4, 0, 2.4, 2.4, 1.6, "ffe45c", 0, 0, 0, "n" }, { "s", 1.7, 0.4, 0.4, 1.6, 0.3, 1.2, G }, { "c", 0, 0.5, 0, 0.4, 1.4, 0.4, G } } for i = 0, 4 do local a = i * 1.257 + 1.571 table.insert(l, { "k", math.cos(a) * 1.7, 2.4 + math.sin(a) * 1.7, 0, 1.7, 2.3, 1.2, "ffd23f", 0, 0, a - 1.571, "n" }) end end
	local W = D.WILD[w or 1]
	if W.c or w == 3 then local R = { "ff4b5f", "ff9a2f", "ffe45c", "5fe06a", "4bb3ff", "a05cff" } for i, s in ipairs(l) do if s[8] ~= G and s[8] ~= L then s[8] = W.c or R[i % 6 + 1] s[12] = "n" end end end
	return l
end
D.CFG = {
	store = "Garden_v1", music = { 1835450413, 1835450977 }, title = "GIANT GARDEN!", how = "Plant a seed, water it, and wait. The longer you wait, the BIGGER it gets... but watch out for moles!", gift = 60, star = 150000, starName = "GREEN THUMB: start again on fresh soil", board = "Heaviest", show = { "Heaviest", "Pulled", "Stars" },
	upgrades = {
		{ id = "beds", n = "More soil", d = "One more bed to plant in", icon = "🟫", max = 6, cost = 150, grow = 3.2 }, { id = "grow", n = "Super fertiliser", d = "Everything grows 7% faster", icon = "💩", max = 20, cost = 80, grow = 1.6 },
		{ id = "arm", n = "Strong arms", d = "Pull giants out with fewer tugs", icon = "💪", max = 10, cost = 70, grow = 1.6 }, { id = "can", n = "Big watering can", d = "Water keeps working longer", icon = "💧", max = 10, cost = 70, grow = 1.6 },
		{ id = "crow", n = "Scary scarecrow", d = "Moles come less often", icon = "🎩", max = 10, cost = 120, grow = 1.75 }, { id = "luck", n = "Four-leaf clover", d = "More gold, rainbow and star plants", icon = "🍀", max = 12, cost = 200, grow = 1.75 },
		{ id = "pay", n = "Market stall", d = "Sell for 10% more", icon = "🧺", max = 25, cost = 100, grow = 1.55 },
	},
	looks = {
		{ n = "White fence", c = "ffffff", c2 = "f0504f", price = 0, d = "Nice and tidy" }, { n = "Berry fence", c = "ff6a9a", c2 = "fff0f6", price = 400, d = "Smells of jam" }, { n = "Sky fence", c = "4bb3ff", c2 = "ffffff", price = 1200, d = "Birds like it" }, { n = "Mint fence", c = "5fe0b0", c2 = "2b6a5a", price = 4000, d = "Very fresh" },
		{ n = "Spooky fence", c = "4a3f6a", c2 = "ff8a2f", price = 12000, d = "Moles hate it. Maybe", glow = true }, { n = "Neon fence", c = "ff3fd0", c2 = "4bffd0", price = 40000, d = "You can see it from space", glow = true }, { n = "Golden fence", c = "ffc21f", c2 = "fff4b0", price = 120000, d = "Farmer of the year", glow = true },
	},
	quests = { { "pull", 12, "Pull out 12 vegetables", 120 }, { "water", 25, "Water plants 25 times", 120 }, { "mole", 4, "Bonk 4 moles", 170 }, { "giant", 2, "Pull out 2 GIANTS (size x3 or more)", 220 }, { "wild", 1, "Grow a golden, rainbow or starry plant", 220 }, { "plant", 15, "Plant 15 seeds", 110 }, { "kilo", 100, "Harvest 100 kilos", 180 } },
}
return D

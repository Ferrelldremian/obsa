-- Goo Tag: the places, the soap and the numbers
local D = { R = 74, UP = 14, BREAK = 12, CROWD = 10, HEAD = 9, ROUND = 110, REACH = 4.3, SOAP = 16 }
D.PLACES = {
	{ n = "THE FARM", d = "Haystacks and a big barn", floor = "8fd06a", rim = "c98a4a", things = { { 0, 0, 10, "barn" }, { 34, 20, 5, "hay" }, { -34, 22, 5, "hay" }, { 30, -30, 5, "hay" }, { -30, -28, 5, "hay" }, { 0, 46, 5, "tree" }, { 0, -46, 5, "tree" }, { 54, -4, 4, "tree" }, { -56, 0, 4, "tree" } } },
	{ n = "THE LAB", d = "Where the goo comes from", floor = "c8d4e8", rim = "4b5f9a", things = { { 0, 0, 8, "tank" }, { 28, 28, 6, "tank" }, { -28, -28, 6, "tank" }, { 32, -26, 5, "crate" }, { -32, 26, 5, "crate" }, { 0, 50, 5, "crate" }, { 0, -50, 5, "crate" }, { 56, 4, 4, "tank" }, { -56, -4, 4, "tank" } } },
	{ n = "TWO MONSTERS", d = "Two goo monsters from the start", floor = "b0a0e0", rim = "6a3fc0", start = 2, things = { { 18, 0, 6, "tree" }, { -18, 0, 6, "tree" }, { 0, 34, 6, "crate" }, { 0, -34, 6, "crate" }, { 46, 30, 5, "hay" }, { -46, -30, 5, "hay" }, { 46, -30, 5, "tank" }, { -46, 30, 5, "tank" } } },
	{ n = "SOAP OPERA", d = "Soap everywhere. Wash them all!", floor = "a8e4f4", rim = "ffffff", soap = 3, things = { { 0, 0, 7, "tank" }, { 36, 0, 6, "crate" }, { -36, 0, 6, "crate" }, { 0, 36, 6, "hay" }, { 0, -36, 6, "hay" } } },
	{ n = "GOO RUSH", d = "Short round, very fast goo", floor = "d8f08a", rim = "3f8a2f", rush = 1.14, secs = 70, things = { { 20, 20, 6, "tree" }, { -20, 20, 6, "tree" }, { 20, -20, 6, "tree" }, { -20, -20, 6, "tree" }, { 52, 0, 5, "hay" }, { -52, 0, 5, "hay" } } },
}
D.GOO = "6ae03f"
D.BOTS = { { "Clean Carl", "4bb3ff" }, { "Bubbles", "ff8ac4" }, { "Sticky Rick", "ff8a4b" }, { "Mop", "a05cff" }, { "Splat", "ffc92f" }, { "Nina No-Goo", "ff5f6f" }, { "Squeaky", "3fd0b0" }, { "Dusty", "a8704a" }, { "Drip", "8a92a8" }, { "Tidy Tim", "c08aff" } }
D.CFG = {
	store = "Goo_v1", music = { 1840082532, 1836405813 }, title = "GOO TAG!", how = "One player is a goo monster. Whoever it touches turns to goo too! Stay clean until the time is up. Soap washes monsters clean.", gift = 60, star = 30000, starName = "CLEANEST PERSON ALIVE: start again very sticky", board = "Clean", show = { "Clean", "Gooed", "Stars" },
	upgrades = {
		{ id = "feet", n = "Clean shoes", d = "Run faster while you're clean", icon = "👟", max = 10, cost = 50, grow = 1.6 }, { id = "goo", n = "Slippery goo", d = "Run faster as a monster", icon = "🟢", max = 8, cost = 60, grow = 1.6 }, { id = "leap", n = "Quick leap", d = "Leap or dash again sooner", icon = "💨", max = 8, cost = 70, grow = 1.7 },
		{ id = "soap", n = "Big soap", d = "Your soap splashes further", icon = "🧼", max = 6, cost = 90, grow = 1.8 }, { id = "pay", n = "Cleaning job", d = "15% more coins", icon = "💰", max = 25, cost = 60, grow = 1.45 },
	},
	looks = {
		{ n = "Yellow raincoat", c = "ffd23f", c2 = "ffffff", price = 0, d = "Keeps the goo out. Mostly" }, { n = "Blue raincoat", c = "2f8fff", c2 = "d8ecff", price = 200, d = "For rainy days" }, { n = "Red raincoat", c = "ff4b4b", c2 = "ffe0d8", price = 600, d = "Easy to find" }, { n = "Pink raincoat", c = "ff6fc0", c2 = "ffe4f4", price = 1500, d = "Goo hates pink" },
		{ n = "Night raincoat", c = "3a3470", c2 = "a8a0ff", price = 4000, d = "Sneaky and dry" }, { n = "Golden raincoat", c = "ffb81f", c2 = "fff4c0", price = 15000, d = "Far too nice for goo" },
	},
	quests = { { "goo", 6, "Turn 6 people to goo", 140 }, { "clean", 1, "Stay clean until the end", 200 }, { "wash", 3, "Wash 3 monsters clean", 160 }, { "soap", 4, "Pick up 4 bars of soap", 120 }, { "play", 3, "Finish 3 rounds", 130 }, { "sec", 120, "Stay clean for 120 seconds", 130 } },
}
return D

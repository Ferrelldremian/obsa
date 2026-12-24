-- Monster Hotel: the rooms, the guests, what they ask for and the numbers
local D = { HOTELS = 8, GAP = 74, UP = 13, FIRST = 2, QUEUE = 5, PATIENCE = 45 }
D.LIFT = -23 -- everything inside a hotel is measured from the middle of its front
D.DESK = -7
D.ITEMS = { { n = "Brain jelly", e = "🧠", c = "ff8ac4" }, { n = "Eyeball tea", e = "👀", c = "7ddc9a" }, { n = "Bone snack", e = "🦴", c = "f4ecd8" }, { n = "Spider soup", e = "🕷️", c = "8a5fd0" }, { n = "Coffin pillow", e = "⚰️", c = "a8704a" }, { n = "Scary book", e = "📕", c = "e0403f" } }
D.THING = { -- what they ask for
	{ { "s", 0, 0.7, 0, 1.8, 1.4, 1.5, "ff8ac4" }, { "b", 0, 1.3, 0, 0.14, 0.3, 1.2, "d0508a" }, { "c", 0, 0.1, 0, 2.2, 0.2, 2.2, "ffffff" } }, { { "c", 0, 0.7, 0, 1.5, 1.2, 1.5, "ffffff" }, { "c", 0, 1.3, 0, 1.3, 0.1, 1.3, "7ddc9a" }, { "s", 0.2, 1.5, 0, 0.7, 0.7, 0.7, "ffffff" }, { "s", 0.2, 1.7, -0.25, 0.35, 0.35, 0.2, "2b2140" } },
	{ { "c", 0, 0.5, 0, 0.5, 1.8, 0.5, "f4ecd8", 0, 0, 1.57 }, { "s", 0.9, 0.75, 0, 0.7, 0.7, 0.7, "f4ecd8" }, { "s", 0.9, 0.25, 0, 0.7, 0.7, 0.7, "f4ecd8" }, { "s", -0.9, 0.75, 0, 0.7, 0.7, 0.7, "f4ecd8" }, { "s", -0.9, 0.25, 0, 0.7, 0.7, 0.7, "f4ecd8" } }, { { "s", 0, 0.5, 0, 2.2, 1.2, 2.2, "4a3f6a" }, { "c", 0, 0.95, 0, 1.9, 0.15, 1.9, "a07fe0" }, { "s", 0, 1.2, 0, 0.7, 0.5, 0.8, "2b1a2e" }, { "b", 0, 1.2, 0, 1.6, 0.1, 0.1, "2b1a2e", 0, 0.5 }, { "b", 0, 1.2, 0, 1.6, 0.1, 0.1, "2b1a2e", 0, -0.5 } },
	{ { "b", 0, 0.5, 0, 1.4, 0.8, 2.2, "a8704a" }, { "b", 0, 0.95, 0, 0.9, 0.2, 1.7, "ffffff" }, { "b", 0, 1.08, 0, 0.2, 0.1, 1.1, "ffd23f" } }, { { "b", 0, 0.5, 0, 1.5, 0.5, 2, "e0403f" }, { "b", 0.06, 0.5, 0, 1.5, 0.3, 1.8, "fff4e0" }, { "s", 0, 0.8, 0, 0.7, 0.1, 0.7, "ffe45c" } },
}
function D.origin(h) return Vector3.new((h - (D.HOTELS + 1) / 2) * D.GAP, 0, 0) end
function D.shelf(k) return Vector3.new(1 + (k - 1) * 4.9, 0, 19) end
function D.room(r) local f, c = (r - 1) // 3 + 1, (r - 1) % 3 return Vector3.new(-10.3 + c * 15.3, f * D.UP, 13), f end
function D.blob(r, i) return (D.room(r)) + Vector3.new(({ -4.5, 0.5, 4.5 })[i], 0, ({ -4, -7, -3 })[i]) end
D.GUESTS = { -- pay is a multiplier, at: how famous your hotel must be
	{ n = "Ghost", pay = 1, asks = 2, at = 0, c = "eaf2ff", likes = 5 }, { n = "Zombie", pay = 1.2, asks = 2, at = 0, c = "8fbf6a", likes = 1 }, { n = "Slime", pay = 1.4, asks = 2, at = 1, c = "5fe08a", likes = 2 }, { n = "Skeleton", pay = 1.7, asks = 3, at = 2, c = "f4f0e4", likes = 3 },
	{ n = "Mummy", pay = 2.1, asks = 3, at = 4, c = "e8dcb8", likes = 5 }, { n = "Witch", pay = 2.6, asks = 3, at = 6, c = "8a5fd0", likes = 4 }, { n = "Vampire", pay = 3.3, asks = 3, at = 8, c = "2b2140", likes = 6 }, { n = "Dragon", pay = 4.5, asks = 4, at = 11, c = "e0503f", likes = 1 },
	{ n = "THE INSPECTOR", pay = 9, asks = 4, at = 99, c = "20242e", likes = 6, vip = true },
}
D.CFG = {
	store = "MHotel_v1", music = { 1842248948, 1841105528 }, title = "MONSTER HOTEL!", how = "Stand at the desk to check monsters in. Bring them what they ask for before they get angry!", gift = 60, star = 45000, starName = "NEW CITY: sell the hotel and build a better one", board = "Guests", show = { "Guests", "Rooms", "Stars" },
	upgrades = {
		{ id = "rooms", n = "More rooms", d = "Build one more bedroom", icon = "🚪", max = 10, cost = 70, grow = 1.68 }, { id = "fame", n = "Scary adverts", d = "More guests, and richer monsters", icon = "📣", max = 14, cost = 60, grow = 1.55 },
		{ id = "decor", n = "Spooky furniture", d = "Everybody pays 15% more", icon = "🛏", max = 25, cost = 60, grow = 1.42 }, { id = "tray", n = "Bigger tray", d = "Carry one more thing", icon = "🍽", max = 4, cost = 120, grow = 2.6 },
		{ id = "shoes", n = "Running slippers", d = "Walk faster", icon = "👟", max = 8, cost = 60, grow = 1.6 }, { id = "bell", n = "Ghost at the desk", d = "Checks guests in by himself", icon = "🛎", max = 5, cost = 250, grow = 2 },
		{ id = "maid", n = "Bat with a mop", d = "Cleans dirty rooms for you", icon = "🦇", max = 5, cost = 350, grow = 2 }, { id = "waiter", n = "Octopus waiter", d = "Brings things to guests who wait", icon = "🐙", max = 8, cost = 500, grow = 1.8 },
	},
	looks = {
		{ n = "Haunted purple", c = "6a4fa0", c2 = "ffb52e", price = 0, d = "The classic" }, { n = "Swamp green", c = "4f8a5a", c2 = "d8ff5f", price = 300, d = "Smells like home" }, { n = "Candy pink", c = "ff9ac4", c2 = "ffffff", price = 800, d = "Suspiciously sweet" }, { n = "Deep sea blue", c = "2f6fb0", c2 = "7ff0ff", price = 2000, d = "A little damp" },
		{ n = "Volcano red", c = "a03a30", c2 = "ff8a2f", price = 5000, d = "Heating included", glow = true }, { n = "Black castle", c = "35304a", c2 = "c04bff", price = 13000, d = "Very serious monsters only", glow = true }, { n = "Golden palace", c = "e0a82f", c2 = "ffffff", price = 35000, d = "Five skulls out of five", glow = true },
	},
	quests = { { "serve", 25, "Bring guests 25 things", 140 }, { "check", 15, "Check in 15 guests", 120 }, { "clean", 10, "Clean 10 rooms", 130 }, { "happy", 12, "Serve 12 guests super fast", 170 }, { "leave", 12, "Say goodbye to 12 happy guests", 160 }, { "vip", 1, "Make the Inspector happy", 260 }, { "help", 5, "Help 5 times in a friend's hotel", 150 } },
}
return D

-- Shhh! Sleeping Giant: where everything is, and the numbers
local D = { AT = Vector3.new(0, 0, -150), PLOTS = 8 }
-- treasure: where it sits, how good it is, how heavy, and what it looks like
local COIN = { { "c", 0, 0.4, 0, 3, 0.8, 3, "ffc21f", 0, 0, 0, "m" }, { "c", 0, 1.1, 0, 2.6, 0.7, 2.6, "ffd23f", 0.1, 0, 0, "m" } }
local KEY = { { "t", 0, 1.8, 0, 2.6, 2.6, 0.6, "ffc21f" }, { "b", 0, 0, 0, 0.6, 3, 0.6, "ffc21f", 0, 0, 0, "m" }, { "b", 0.6, -1, 0, 1, 0.5, 0.5, "ffc21f", 0, 0, 0, "m" } }
local GEM = { { "k", 0, 1.6, 0, 3, 1.6, 3, "4bd0ff", 0, 0, 0, "l" }, { "k", 0, 0, 0, 3, 2, 3, "2b9fe0", 3.1416 } }
local RUBY = { { "k", 0, 1.8, 0, 3.4, 2, 3.4, "ff3b5c", 0, 0, 0, "l" }, { "k", 0, 0, 0, 3.4, 2.2, 3.4, "c9203f", 3.1416 } }
local WATCH = { { "c", 0, 1.2, 0, 4.4, 0.8, 4.4, "ffc21f", 1.571, 0, 0, "m" }, { "c", 0, 1.2, -0.3, 3.6, 0.6, 3.6, "ffffff", 1.571 }, { "b", 0, 1.9, -0.7, 0.3, 1.5, 0.2, "20242e" }, { "b", 0.5, 1.2, -0.7, 1.1, 0.3, 0.2, "20242e" } }
local CUP = { { "c", 0, 0, 0, 2.2, 0.6, 2.2, "ffc21f", 0, 0, 0, "m" }, { "c", 0, 1, 0, 0.7, 1.6, 0.7, "ffc21f", 0, 0, 0, "m" }, { "s", 0, 2.6, 0, 3.2, 3, 3.2, "ffd23f", 0, 0, 0, "m" } }
local RING = { { "t", 0, 1.6, 0, 4, 4, 0.8, "ffc21f" }, { "k", 0, 4, 0, 1.6, 1.6, 1.6, "ff6bf2", 0, 0, 0, "n" } }
local CROWN = { { "c", 0, 0.6, 0, 5, 1.8, 5, "ffc21f", 0, 0, 0, "m" }, { "k", 1.9, 2.4, 0, 1.4, 2.2, 1.4, "ffc21f" }, { "k", -1.9, 2.4, 0, 1.4, 2.2, 1.4, "ffc21f" }, { "k", 0, 2.4, 1.9, 1.4, 2.2, 1.4, "ffc21f" }, { "k", 0, 2.4, -1.9, 1.4, 2.2, 1.4, "ffc21f" }, { "s", 0, 0.7, -2.5, 1.2, 1.2, 0.8, "ff3b5c" } }
D.KIND = {
	coin = { n = "Giant coin", v = 6, w = 1, m = COIN }, key = { n = "Shed key", v = 11, w = 1, m = KEY }, gem = { n = "Pocket gem", v = 22, w = 2, m = GEM }, watch = { n = "Pocket watch", v = 38, w = 2, m = WATCH }, ruby = { n = "Belly ruby", v = 60, w = 3, m = RUBY },
	cup = { n = "Golden cup", v = 90, w = 3, m = CUP }, ring = { n = "Ear ring", v = 150, w = 4, m = RING }, crown = { n = "THE CROWN", v = 320, w = 5, m = CROWN },
}
-- { kind, x, y, z, seconds until a new one } measured from the middle of the giant, who lies along x with his head at -x
D.SPOT = {
	{ "coin", 126, 1, 24, 6 }, { "coin", 112, 1, -30, 6 }, { "coin", 134, 1, -8, 6 }, { "coin", 60, 1, 46, 6 }, { "coin", 20, 1, 54, 7 }, { "coin", -40, 1, 60, 7 }, { "key", 100, 31.4, 13, 9 }, { "key", 100, 31.4, -13, 9 }, { "key", 74, 17.6, 14, 10 }, { "key", 60, 17.6, -14, 10 },
	{ "gem", 44, 17.6, 13, 13 }, { "gem", 40, 17.6, -14, 13 }, { "gem", -6, 13.4, 43, 14 }, { "watch", 22, 31.4, 15, 17 }, { "watch", 22, 31.4, -15, 17 }, { "ruby", 0, 40.4, 0, 22 }, { "ruby", -18, 37.4, 14, 22 }, { "cup", -44, 34.4, -10, 26 }, { "cup", -44, 34.4, 14, 26 }, { "ring", -92, 30, 36, 34 }, { "crown", -113, 63.6, 0, 48 },
}
-- places to hide when he wakes: x, z, how wide
D.HIDE = { { 142, 30, 9 }, { 92, 42, 9 }, { 40, 60, 9 }, { -20, 66, 9 }, { -66, 58, 9 }, { 92, -42, 9 }, { 20, -58, 9 }, { -50, -62, 9 }, { -128, 44, 9 }, { -128, -44, 9 } }
-- things that make a noise when you step on them: x, y, z, name
D.LOUD = { { 88, 16.8, 13, "duck" }, { 30, 16.8, -13, "duck" }, { 12, 40, 7, "bell" }, { -12, 40, -9, "bell" }, { -30, 33.4, 2, "duck" }, { 116, 0.5, 6, "leaf" }, { 60, 0.5, 34, "leaf" }, { 0, 0.5, 50, "leaf" }, { -46, 0.5, 46, "leaf" }, { -60, 33.4, 12, "bell" } }
-- the village: treasures brought home, and what gets built
D.BUILD = { { 1, "A tent" }, { 4, "A well" }, { 9, "A cottage" }, { 16, "A garden" }, { 26, "A windmill" }, { 40, "A second cottage" }, { 58, "A bakery" }, { 80, "A clock tower" }, { 110, "A market" }, { 150, "A big house" }, { 200, "A castle gate" }, { 270, "THE CASTLE" } }
D.CFG = {
	store = "Giant_v1", music = { 1842248948, 1837500112 }, title = "SHHH! SLEEPING GIANT", how = "Climb the giant, grab his treasure, take it home. Don't wake him!", gift = 60, star = 55000, starName = "Find a richer giant", board = "Treasures", show = { "Treasures", "Earned", "Stars" },
	upgrades = {
		{ id = "soft", n = "Fluffy slippers", d = "Your steps make less noise", icon = "🧦", max = 15, cost = 40, grow = 1.5 }, { id = "bag", n = "Bigger sack", d = "Carry 2 kilos more", icon = "🎒", max = 12, cost = 60, grow = 1.65 },
		{ id = "legs", n = "Quick feet", d = "Walk and climb faster", icon = "👟", max = 12, cost = 50, grow = 1.55 }, { id = "sell", n = "Treasure expert", d = "Treasure is worth 15% more", icon = "💎", max = 20, cost = 80, grow = 1.5 },
		{ id = "lull", n = "Lullaby", d = "SING to quiet him down more often", icon = "🎵", max = 8, cost = 150, grow = 1.8 }, { id = "hold", n = "Tight grip", d = "Keep 12% of the sack if he catches you", icon = "✊", max = 5, cost = 220, grow = 2.1 },
	},
	looks = {
		{ n = "No lantern", c = "e8d8b8", price = 0, d = "Dark and brave" }, { n = "Candle", c = "ffd98a", c2 = "ff9a2f", price = 250, d = "A small warm light" }, { n = "Firefly jar", c = "c8ff6a", c2 = "3f9f45", price = 700, d = "They're friendly" }, { n = "Moonstone", c = "b8d0ff", c2 = "4b6fd6", price = 1600, d = "A piece of the moon" },
		{ n = "Pink ghost", c = "ff9bd8", c2 = "b06bff", price = 3500, d = "She likes you" }, { n = "Dragon egg", c = "ff5a3c", c2 = "ffd23f", price = 8000, d = "It's still warm" }, { n = "Star in a cage", c = "ffffff", c2 = "8fe8ff", price = 18000, d = "It wished on you" }, { n = "Giant's dream", c = "ffc21f", c2 = "ff6bf2", price = 50000, d = "He'd like it back" },
	},
	quests = { { "take", 10, "Bring 10 treasures home", 130 }, { "gem", 4, "Bring home 4 gems", 150 }, { "hide", 2, "Hide twice while he's awake", 150 }, { "top", 1, "Steal the ear ring or the crown", 260 }, { "worth", 400, "Bring home 400 coins of treasure", 200 }, { "take", 25, "Bring 25 treasures home", 300 }, { "ruby", 2, "Steal 2 rubies", 190 } },
}
function D.plot(i) local a = (i - 4.5) * 0.3 return CFrame.new(math.sin(a) * 150, 0, 40 + math.cos(a) * 62) * CFrame.Angles(0, a, 0) end
return D

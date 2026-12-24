-- Rocket Toilet: the sky from the ground to the Golden Throne, and the numbers
local D = { TOP = 22000, WIDE = 95 }
-- a layer of sky: name, where it starts, what flies about (name of art), how many every 100 studs, colours of the light
D.LAYERS = {
	{ n = "The Sky", at = 0, foes = { "bird", "balloon" }, sky = "bfe2ff", t = 14 }, { n = "The Clouds", at = 450, foes = { "bird", "cow", "storm" }, sky = "e4f0ff", t = 13 },
	{ n = "Plane Street", at = 1500, foes = { "plane", "storm", "kite" }, sky = "8fc4ff", t = 11 }, { n = "The Edge of Space", at = 3500, foes = { "rocket", "plane", "duck" }, sky = "4a6fd0", t = 6.2 },
	{ n = "Space Junk", at = 6500, foes = { "satellite", "sock", "rocket" }, sky = "1c2350", t = 0 }, { n = "The Moon", at = 10000, foes = { "ufo", "cheese", "satellite" }, sky = "2a2a44", t = 0 },
	{ n = "The Candy Planet", at = 14000, foes = { "doughnut", "candy", "ufo" }, sky = "6a2a58", t = 0 }, { n = "The Black Hole", at = 18000, foes = { "eye", "asteroid", "doughnut" }, sky = "1a0a2c", t = 0 },
}
function D.layer(h) local l = 1 for i, q in ipairs(D.LAYERS) do if h >= q.at then l = i end end return l end
D.GOALS = { { 450, "Touch the clouds", 100 }, { 1500, "Fly past the planes", 400 }, { 3500, "Reach the edge of space", 1500 }, { 6500, "Dodge the space junk", 5000 }, { 10000, "LAND A LOO ON THE MOON", 15000 }, { 14000, "Taste the Candy Planet", 40000 }, { 18000, "Look into the Black Hole", 90000 }, { 22000, "SIT ON THE GOLDEN THRONE", 250000 } }
D.ART = {
	bird = { r = 3, l = { { "s", 0, 0, 0, 2, 2, 3.4, "ff7a5f" }, { "s", 0, 1, 1.6, 1.6, 1.6, 1.6, "ff7a5f" }, { "k", 0, 1, 2.8, 0.6, 1.2, 0.6, "ffc92f", math.pi / 2 }, { "b", 2.2, 0.4, 0, 3, 0.3, 1.8, "ffb09a", 0, 0, 0.4 }, { "b", -2.2, 0.4, 0, 3, 0.3, 1.8, "ffb09a", 0, 0, -0.4 } } },
	balloon = { r = 5, l = { { "s", 0, 4, 0, 9, 10, 9, "7d5cff" }, { "s", 0, 4, 0, 9.2, 4, 9.2, "ffd23f" }, { "b", 0, -4, 0, 3, 2.4, 3, "b0764a", 0, 0, 0, "w" }, { "c", 1.2, -1.8, 1.2, 0.2, 3, 0.2, "ffffff" }, { "c", -1.2, -1.8, -1.2, 0.2, 3, 0.2, "ffffff" } } },
	cow = { r = 4.4, l = { { "b", 0, 0, 0, 3, 3, 5.4, "ffffff" }, { "b", 1.55, 0.4, 0.8, 0.1, 1.6, 1.8, "2b2f3a" }, { "b", -1.55, 0, -1, 0.1, 1.6, 1.6, "2b2f3a" }, { "b", 0, 1.4, 3.3, 2.2, 2.2, 2, "ffffff" }, { "b", 0, 1, 4.4, 1.6, 1, 0.5, "ffb0b8" }, { "b", 1, -2.2, 1.8, 0.7, 2, 0.7, "e8e4da" }, { "b", -1, -2.2, 1.8, 0.7, 2, 0.7, "e8e4da" }, { "b", 1, -2.2, -1.8, 0.7, 2, 0.7, "e8e4da" }, { "b", -1, -2.2, -1.8, 0.7, 2, 0.7, "e8e4da" }, { "s", 0, 6, 0, 4, 4, 4, "ff5f8a" }, { "c", 0, 3.2, 0, 0.15, 3, 0.15, "ffffff" } } },
	storm = { r = 6, l = { { "s", 0, 0, 0, 12, 7, 9, "5a6078" }, { "s", 4, 1, 1, 7, 6, 7, "6a7088" }, { "s", -4, 1, -1, 7, 6, 7, "4a5068" }, { "k", 0, -5, 0, 1.6, 5, 1, "ffe45c", math.pi, 0, 0.3, "n" } } },
	plane = { r = 8, l = { { "c", 0, 0, 0, 4, 18, 4, "ffffff", math.pi / 2 }, { "s", 0, 0, 9, 4, 4, 5, "ffffff" }, { "b", 0, 0, 0, 22, 0.6, 4, "4b8dff" }, { "b", 0, 3, -8, 0.6, 5, 3, "ff5f6f" }, { "b", 0, 0.6, -8, 8, 0.4, 2, "4b8dff" }, { "b", 0, 1.2, 9.6, 2.6, 1, 2, "2b2f3a" } } },
	kite = { r = 4, l = { { "b", 0, 0, 0, 5, 5, 0.3, "ff4b8a", 0, 0, 0.78 }, { "b", 0, 0, 0.2, 0.3, 7, 0.2, "ffffff" }, { "b", 0, -5, 0, 1.4, 0.6, 0.3, "ffe45c", 0, 0, 0.3 }, { "b", 0.4, -7, 0, 1.4, 0.6, 0.3, "4bd0ff", 0, 0, -0.3 } } },
	rocket = { r = 5, l = { { "c", 0, 0, 0, 4, 10, 4, "f4f4f8" }, { "k", 0, 7, 0, 4, 4, 4, "ff4b5f" }, { "s", 0, 1.6, 1.8, 1.8, 1.8, 0.8, "4bd0ff" }, { "b", 2.4, -4, 0, 1.6, 3, 0.5, "ff4b5f" }, { "b", -2.4, -4, 0, 1.6, 3, 0.5, "ff4b5f" }, { "k", 0, -7, 0, 2.6, 4, 2.6, "ffb52e", math.pi, 0, 0, "n" } } },
	duck = { r = 4, l = { { "s", 0, 0, 0, 5, 4, 6, "ffd92f" }, { "s", 0, 3, 2, 3.4, 3.4, 3.4, "ffd92f" }, { "b", 0, 2.8, 4, 1.8, 0.6, 1.4, "ff8a2f" }, { "s", 0.9, 3.7, 3.4, 0.6, 0.7, 0.4, "20242e" }, { "s", -0.9, 3.7, 3.4, 0.6, 0.7, 0.4, "20242e" }, { "s", 0, 3.4, 2, 4.4, 4.4, 4.4, "bfe8ff", 0, 0, 0, "l" } } },
	satellite = { r = 7, l = { { "b", 0, 0, 0, 4, 4, 5, "c9ccd8", 0.3 }, { "b", 7, 0, 0, 9, 4, 0.4, "3f6fff", 0.3 }, { "b", -7, 0, 0, 9, 4, 0.4, "3f6fff", 0.3 }, { "s", 0, 3, 0, 4, 2, 4, "ffffff" } } },
	sock = { r = 3.6, l = { { "b", 0, 1.6, 0, 2.4, 5, 2.4, "8dff7a" }, { "b", 0, -1.4, 1.4, 2.4, 2.4, 5, "8dff7a" }, { "b", 0, 3.6, 0, 2.6, 1, 2.6, "ffffff" }, { "b", 0, 1.4, 0, 2.5, 0.7, 2.5, "ff5fa8" } } },
	ufo = { r = 7, l = { { "s", 0, 0, 0, 15, 4, 15, "9fb0c8" }, { "s", 0, 2, 0, 7, 6, 7, "8dffd0", 0, 0, 0, "l" }, { "s", 0, 2, 0, 2.6, 3, 2.6, "5fdc4f" }, { "c", 0, -1.6, 0, 8, 0.6, 8, "4bffb0", 0, 0, 0, "n" } } },
	cheese = { r = 6, l = { { "s", 0, 0, 0, 11, 11, 11, "ffd95c" }, { "s", 3, 2, 4, 3, 3, 2, "e0b63a" }, { "s", -3, -1, 4, 2.4, 2.4, 2, "e0b63a" }, { "s", 1, -3, 4.2, 2, 2, 1.6, "e0b63a" } } },
	doughnut = { r = 6, l = { { "t", 0, 0, 0, 13, 13, 0, "d99a5a" }, { "t", 0, 0, 0.8, 12.6, 12.6, 0, "ff7ab8" } } },
	candy = { r = 5, l = { { "s", 0, 0, 0, 6, 6, 6, "ff4b6f" }, { "k", 4.4, 0, 0, 4, 4, 1, "ffffff", 0, 0, math.pi / 2 }, { "k", -4.4, 0, 0, 4, 4, 1, "ffffff", 0, 0, -math.pi / 2 } } },
	eye = { r = 6, l = { { "s", 0, 0, 0, 10, 10, 10, "ffffff" }, { "s", 0, 0, 3.4, 5, 5, 4, "7d5cff" }, { "s", 0, 0, 4.8, 2.6, 2.6, 2, "14101c" } } },
	asteroid = { r = 7, l = { { "s", 0, 0, 0, 13, 11, 12, "6a5a70" }, { "s", 3, 3, 2, 6, 5, 6, "7a6a80" }, { "s", -3, -2, 3, 5, 5, 4, "5a4a60" } } },
}
function D.power(l) return 95 + l * 17 end -- studs each second going up
function D.fuel(l) return 6 + l * 1.7 end -- seconds of fuel
function D.turn(l) return 42 + l * 7 end
function D.pay(h) return h * 0.12 + (h / 100) ^ 1.55 end
D.CFG = {
	store = "Loo_v1", music = { 1842285773, 1835450912 }, title = "ROCKET TOILET", how = "Hold FLUSH to fly up! Steer into the rings, dodge everything else, then buy a better toilet.", gift = 60, star = 150000, starName = "NEW PLUMBING: start again from the ground", board = "Highest", show = { "Highest", "Flights", "Stars" },
	upgrades = {
		{ id = "fuel", n = "Bigger tank", d = "Fly for longer", icon = "⛽", max = 22, cost = 25, grow = 1.5 }, { id = "power", n = "Hotter curry", d = "Fly up faster", icon = "🌶", max = 22, cost = 30, grow = 1.52 },
		{ id = "turn", n = "Wing flaps", d = "Steer quicker", icon = "🕊", max = 10, cost = 40, grow = 1.6 }, { id = "hull", n = "Hard seat", d = "Survive one more bump", icon = "🛡", max = 5, cost = 120, grow = 2.8 },
		{ id = "magnet", n = "Coin magnet", d = "Pull coins from further away", icon = "🧲", max = 10, cost = 45, grow = 1.6 }, { id = "ring", n = "Super rings", d = "Rings give more speed and fuel", icon = "⭕", max = 12, cost = 60, grow = 1.6 },
	},
	looks = {
		{ n = "Plain white", c = "f4f4f8", c2 = "c9ccd8", price = 0, d = "Clean. For now" }, { n = "Bubblegum", c = "ff8ac4", c2 = "ffffff", price = 300, d = "Smells better" }, { n = "Toxic", c = "5fdc4f", c2 = "2f5a2a", price = 900, d = "Do not lift the lid" }, { n = "Pirate loo", c = "8a5a3c", c2 = "ffd23f", price = 2500, d = "Arrr, engaged!" },
		{ n = "Robot loo", c = "8a94a8", c2 = "4bffd0", price = 7000, d = "It flushes by itself", glow = true }, { n = "Lava loo", c = "3a2628", c2 = "ff6a1f", price = 20000, d = "Hot seat", glow = true }, { n = "Golden loo", c = "ffc21f", c2 = "fff6b0", price = 60000, d = "Fit for a king", glow = true },
	},
	quests = { { "fly", 6, "Fly 6 times", 100 }, { "ring", 40, "Fly through 40 rings", 160 }, { "coin", 80, "Collect 80 coins", 140 }, { "high", 3000, "Fly 3000 m in total", 180 }, { "clean", 3, "3 flights without a bump", 200 }, { "ring", 100, "Fly through 100 rings", 320 }, { "high", 12000, "Fly 12000 m in total", 400 } },
}
return D

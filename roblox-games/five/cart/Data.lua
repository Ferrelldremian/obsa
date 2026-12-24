-- Cart Crash: how a hill is made from one number, what stands on it, the items and the numbers
local D = { LEN = 4600, STEP = 20, W = 22, SEATS = 8, WAIT = 12, MAX = 120 }
local V = Vector3.new
D.PLACES = {
	{ n = "Supermarket Hill", road = "5a5f70", line = "ffffff", side = "7fd06a", rail = "f0504f", rail2 = "ffffff", deco = "town", sky = "d8ecff", tint = "ffffff" },
	{ n = "Snowy Summit", road = "8fb4d0", line = "ffffff", side = "f4f8ff", rail = "4b8dff", rail2 = "ffffff", deco = "snow", sky = "e8f4ff", tint = "e8f0ff" },
	{ n = "Candy Canyon", road = "8a5240", line = "ffd0ec", side = "ffb8e0", rail = "ff5fa8", rail2 = "ffffff", deco = "candy", sky = "ffe0f4", tint = "fff0f8" },
	{ n = "Neon Night", road = "2a2548", line = "4bffd0", side = "1a1636", rail = "ff3fd0", rail2 = "4bd0ff", deco = "neon", sky = "4a3a8a", tint = "c8c0ff", night = true },
}
D.THINGS = { -- half width, height that a hop must clear, what it does
	cone = { w = 1.6, h = 2.6 }, crate = { w = 2.6, h = 4 }, car = { w = 4.2, h = 6 }, oil = { w = 4, h = 0.6, slip = true }, turbo = { w = 4.4, h = 99, boost = true }, ramp = { w = 6, h = 99, ramp = true }, coin = { w = 2.6, h = 99, coin = true }, box = { w = 2.8, h = 99, box = true }, wall = { w = 8, h = 99 },
}
function D.make(seed) -- the same number always gives the same hill, for the server and for everybody's screen
	local r = Random.new(seed)
	local nodes, things = {}, {}
	local p, a, slope = V(0, 0, 0), 0, -0.1
	local turn, tt, ss = 0, 0, -0.1
	for i = 0, D.LEN / D.STEP + 14 do
		nodes[i] = { p = p, a = a, s = slope }
		if tt <= 0 then tt = r:NextInteger(5, 13) turn = i < 6 and 0 or r:NextNumber(-0.075, 0.075) if math.abs(a) > 0.8 then turn = -math.sign(a) * r:NextNumber(0.03, 0.075) end ss = -r:NextNumber(0.05, 0.24) if i * D.STEP > D.LEN - 60 then ss, turn = -0.02, 0 end end
		tt -= 1
		a += turn
		slope += (ss - slope) * 0.3
		p += V(-math.sin(a), slope, -math.cos(a)) * D.STEP
	end
	local s, n, coins = 260, 0, 0
	local function add(k, at, x, m) table.insert(things, { k = k, s = at, x = x, m = m }) if k == "coin" then coins += 1 end end
	while s < D.LEN - 160 do
		n += 1
		local hard = s / D.LEN
		local q = r:NextNumber()
		local side = r:NextInteger(0, 1) * 2 - 1
		if n % 6 == 0 then for i = -1, 1 do add("box", s, i * 12) end s += 90
		elseif q < 0.17 then for i = 0, 6 do add("coin", s + i * 14, math.sin(i * 0.6 + n) * 11) end s += 150
		elseif q < 0.3 then add("ramp", s, side * r:NextNumber(0, 10)) for i = 1, 4 do add("coin", s + 40 + i * 16, things[#things - (i - 1)].x) end s += 200
		elseif q < 0.42 then add("turbo", s, side * r:NextNumber(4, 14)) add("cone", s + 30, -side * 8) s += 110
		elseif q < 0.58 then for i = 0, 2 + math.floor(hard * 2) do add("cone", s + i * 26, (i % 2 * 2 - 1) * side * r:NextNumber(4, 13)) end s += 150
		elseif q < 0.72 then add("crate", s, side * r:NextNumber(2, 14)) add("crate", s + 8, side * r:NextNumber(-14, -4)) s += 105
		elseif q < 0.84 then add("oil", s, side * r:NextNumber(0, 10)) add("coin", s, -side * 14) add("coin", s + 14, -side * 14) s += 95
		elseif q < 0.93 then add("car", s, side * 8, 14) s += 140 -- this one drives from side to side
		else add("wall", s, side * 13) add("turbo", s + 14, -side * 14) s += 130 end
		s += 34 * (1 - hard)
	end
	return { nodes = nodes, things = things, coins = coins }
end
function D.at(t, s) -- the middle of the road after s studs
	local i = math.clamp(s / D.STEP, 0, #t.nodes - 1.001)
	local n = math.floor(i)
	local a, b = t.nodes[n], t.nodes[n + 1]
	local k = i - n
	local p = a.p:Lerp(b.p, k)
	return CFrame.new(p) * CFrame.Angles(0, a.a + (b.a - a.a) * k, 0) * CFrame.Angles(math.atan(a.s + (b.s - a.s) * k), 0, 0)
end
function D.carX(q, now) return q.x + math.sin(now * 1.1 + q.s) * (q.m or 0) end
D.ITEMS = { { n = "Turbo soda", e = "🥤", w = 34 }, { n = "Banana", e = "🍌", w = 28 }, { n = "Tomato", e = "🍅", w = 24 }, { n = "Bubble", e = "🛡️", w = 18 }, { n = "Lightning", e = "⚡", w = 7 } }
D.BOTS = { { "Granny Zoom", "ff8ac4", "ffffff" }, { "Trolley Tom", "4bb3ff", "ffe45c" }, { "Captain Cabbage", "7ddc4f", "2f7a3a" }, { "Sir Squeak", "c9ccd8", "f0323f" }, { "Turbo Tina", "ff7a2f", "2b2140" }, { "Lost Kid", "ffd23f", "4b8dff" }, { "The Manager", "3a3f58", "e0303f" }, { "Bagel Bill", "c98a4a", "fff0d0" } }
D.CFG = {
	store = "Cart_v1", music = { 1842175759, 1840082532 }, title = "CART CRASH!", how = "Steer down the hill, hop over junk, grab boxes and be first to the bottom!", gift = 60, star = 35000, starName = "HILL LEGEND: start again with a squeaky wheel", board = "Wins", show = { "Wins", "Races", "Stars" },
	upgrades = {
		{ id = "speed", n = "Oiled wheels", d = "A little more top speed", icon = "⚙️", max = 15, cost = 60, grow = 1.55 }, { id = "push", n = "Strong push", d = "Get back to full speed faster", icon = "💪", max = 10, cost = 50, grow = 1.6 },
		{ id = "hop", n = "Springy hop", d = "Hop higher and fly further", icon = "🦘", max = 8, cost = 60, grow = 1.65 }, { id = "luck", n = "Lucky boxes", d = "Better things in the boxes", icon = "🍀", max = 8, cost = 90, grow = 1.7 },
		{ id = "tank", n = "Big bottle", d = "Every turbo lasts longer", icon = "🥤", max = 10, cost = 70, grow = 1.6 }, { id = "pay", n = "Prize money", d = "12% more coins for every race", icon = "🏆", max = 20, cost = 70, grow = 1.5 },
	},
	looks = {
		{ n = "Shop cart", c = "c9ccd8", c2 = "f0323f", price = 0, d = "One wheel squeaks" }, { n = "Fire cart", c = "f0323f", c2 = "ffd23f", price = 300, d = "Flames make it faster" }, { n = "Bubblegum cart", c = "ff8ac4", c2 = "ffffff", price = 900, d = "Smells great" }, { n = "Toxic cart", c = "7ddc2f", c2 = "2b2140", price = 2200, d = "Don't touch the handle" },
		{ n = "Ocean cart", c = "2f8fff", c2 = "9ff0ff", price = 6000, d = "It glows under the road lights", glow = true }, { n = "Midnight cart", c = "2b2140", c2 = "ff3fd0", price = 16000, d = "Neon wheels", glow = true }, { n = "Golden cart", c = "ffc21f", c2 = "fff4b0", price = 40000, d = "Shopping for kings", glow = true },
	},
	quests = { { "race", 4, "Finish 4 races", 130 }, { "win", 1, "Win a race", 220 }, { "coin", 60, "Grab 60 coins", 130 }, { "hop", 10, "Do 10 flips in the air", 160 }, { "hit", 4, "Hit 4 racers with things", 180 }, { "top3", 3, "Finish in the top 3 three times", 190 }, { "clean", 1, "Finish without a crash", 230 } },
}
return D

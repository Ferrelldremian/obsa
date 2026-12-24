-- Kitchen Defence: the way the bugs walk, the kitchen machines, the bugs and the numbers
local D = { CAKE = 20, WAIT = 12, LAST = 30 }
local V = Vector3.new
D.HOME = V(-36, 0, 54)
local AIR = { V(-98, 0, -50), V(-26, 0, 54) } -- flies don't care about the path
local function grid(l) local o = {} for _, q in ipairs(l) do table.insert(o, V(q[1], 0, q[2])) end return o end
D.MAPS = { -- every game is played on the next table; each has 24 plates
	{ n = "Kitchen Table", table_ = "e6b980", cloth = "ff8a9c", light = "ffd9d2", tint = "ffffff", way = grid({ { -98, -50 }, { 60, -50 }, { 60, -15 }, { -60, -15 }, { -60, 21 }, { 60, 21 }, { 60, 54 }, { -26, 54 } }),
		pads = grid({ { -45, -32.5 }, { -27, -32.5 }, { -9, -32.5 }, { 9, -32.5 }, { 27, -32.5 }, { 45, -32.5 }, { -45, 3 }, { -27, 3 }, { -9, 3 }, { 9, 3 }, { 27, 3 }, { 45, 3 }, { -45, 37.5 }, { -9, 37.5 }, { 9, 37.5 }, { 27, 37.5 }, { 45, 37.5 }, { -54, -67 }, { -18, -67 }, { 18, -67 }, { 54, -67 }, { 76, -32 }, { -76, 3 }, { -76, 30 } }) },
	{ n = "Picnic Time", table_ = "8fce6a", cloth = "f0504f", light = "fff4ec", tint = "fffbe8", way = grid({ { -98, -50 }, { -60, -50 }, { -60, 21 }, { -24, 21 }, { -24, -50 }, { 12, -50 }, { 12, 21 }, { 48, 21 }, { 48, -50 }, { 78, -50 }, { 78, 54 }, { -26, 54 } }),
		pads = grid({ { -42, -40 }, { -42, -20 }, { -42, 0 }, { -6, -30 }, { -6, -11 }, { -6, 8 }, { -6, 27 }, { 30, -40 }, { 30, -20 }, { 30, 0 }, { 63, -31 }, { 63, -12 }, { 63, 7 }, { 63, 26 }, { -78, -30 }, { -78, -10 }, { -78, 10 }, { 30, 37.5 }, { 12, 37.5 }, { -42, -62 }, { -6, -68 }, { 30, -62 }, { 63, -67 }, { -78, 40 } }) },
	{ n = "Midnight Fridge", table_ = "bcd8ea", cloth = "4b7fd0", light = "e4f4ff", tint = "c4d4ff", way = grid({ { -98, -50 }, { 76, -50 }, { 76, -20 }, { 0, -20 }, { 0, 8 }, { 76, 8 }, { 76, 34 }, { -76, 34 }, { -76, 54 }, { -47, 54 } }),
		pads = grid({ { -66, -32 }, { -44, -32 }, { -22, -32 }, { -66, -8 }, { -44, -8 }, { -22, -8 }, { -66, 16 }, { -44, 16 }, { -22, 16 }, { 19, -35 }, { 38, -35 }, { 57, -35 }, { 19, -6 }, { 38, -6 }, { 57, -6 }, { 19, 21 }, { 38, 21 }, { 57, 21 }, { -40, -67 }, { 0, -67 }, { 40, -67 }, { 93, -20 }, { 0, 52 }, { 30, 52 } }) },
}
local function measure(w) local l = { 0 } for i = 2, #w do l[i] = l[i - 1] + (w[i] - w[i - 1]).Magnitude end return l end
local LW, LA
function D.use(m) -- server and screens switch to the same table
	local q = D.MAPS[m]
	D.MAP, D.WAY, D.AIR, D.PADS = q, q.way, AIR, q.pads
	LW, LA = measure(D.WAY), measure(D.AIR)
	D.LEN, D.LENAIR = LW[#LW], LA[#LA]
end
D.use(1)
function D.along(d, air) local w, l = air and D.AIR or D.WAY, air and LA or LW for i = 2, #w do if d <= l[i] or i == #w then local v = w[i] - w[i - 1] return w[i - 1] + v.Unit * math.clamp(d - l[i - 1], 0, v.Magnitude), v.Unit end end end
D.TOOLS = { -- at: best wave you ever reached to unlock it. ground: can't hit flies
	{ n = "Toaster", d = "Shoots hot toast. Cheap and good", icon = "🍞", c = "ff8a2f", cost = 50, dmg = 6, rate = 0.8, range = 27, at = 0 },
	{ n = "Ketchup", d = "Sticky splash: bugs walk at half speed", icon = "🍅", c = "e8302f", cost = 70, dmg = 2, rate = 1.1, range = 25, splash = 7, slow = 2.2, at = 0, ground = true },
	{ n = "Popcorn pot", d = "Pop pop pop! Super fast", icon = "🍿", c = "ffe07a", cost = 110, dmg = 3, rate = 0.2, range = 23, at = 3 },
	{ n = "Pepper mill", d = "A cloud that hurts everybody near it", icon = "🌶", c = "8a5a3c", cost = 140, dmg = 8, rate = 1.2, range = 20, all = true, at = 6, ground = true },
	{ n = "Freezer", d = "Freezes everything around it", icon = "🧊", c = "7fd8ff", cost = 190, dmg = 5, rate = 3, range = 21, all = true, freeze = 1.1, at = 9 },
	{ n = "Lemon laser", d = "Sees very far and ignores shells", icon = "🍋", c = "ffe92f", cost = 270, dmg = 42, rate = 1.9, range = 52, pierce = true, at = 12 },
	{ n = "Pressure cooker", d = "KABOOM! Launches giant dumplings", icon = "🥟", c = "b0b8cc", cost = 430, dmg = 62, rate = 2.8, range = 38, splash = 12, at = 16, ground = true },
}
function D.power(t, l) return t.dmg * 1.8 ^ (l - 1), t.range + (l - 1) * 3, t.rate * 0.93 ^ (l - 1) end
function D.price(t, l) return l == 1 and t.cost or math.floor(t.cost * (l == 2 and 1.2 or 2.2) / 5) * 5 end -- what level l costs
D.BUGS = { -- pt: how much of a wave it uses up. bite: slices of cake
	{ n = "Ant", hp = 14, speed = 10, pay = 4, pt = 1, from = 1, bite = 1, size = 1, c = "b0402f" }, { n = "Cockroach", hp = 22, speed = 18, pay = 6, pt = 1.6, from = 3, bite = 1, size = 1.1, c = "7a4a24" },
	{ n = "Beetle", hp = 46, speed = 7, pay = 8, pt = 2.2, from = 4, bite = 2, shell = 3, size = 1.4, c = "2f8f6a" }, { n = "Fly", hp = 20, speed = 9, pay = 7, pt = 1.9, from = 6, bite = 1, air = true, size = 1, c = "4a4f6a" },
	{ n = "Caterpillar", hp = 105, speed = 6, pay = 13, pt = 4, from = 8, bite = 3, split = 3, size = 1.3, c = "8fd43f" }, { n = "Spider", hp = 70, speed = 9, pay = 12, pt = 3.6, from = 11, bite = 2, heal = true, size = 1.3, c = "6a3fa0" },
	{ n = "QUEEN ANT", hp = 330, speed = 5, pay = 90, bite = 8, boss = true, lay = 1, size = 3, c = "e0302f" }, { n = "THE MOUSE", hp = 430, speed = 6, pay = 160, bite = 10, boss = true, dash = true, size = 3.2, c = "a0a4b4" }, { n = "THE RAT KING", hp = 640, speed = 4.6, pay = 300, bite = 20, boss = true, lay = 2, dash = true, size = 4, c = "6a5048" },
}
function D.hp(w) return 1.12 ^ (w - 1) end
function D.boss(w) if w % 10 ~= 0 then return nil end return 6 + (w // 10 - 1) % 3 + 1 end
D.CFG = {
	store = "Kitchen_v1", music = { 1842214009, 1842173073 }, title = "KITCHEN DEFENCE!", how = "Bugs want your cake! Walk to a round plate and build machines to stop them.", gift = 60, star = 35000, starName = "HEAD CHEF: start again with an empty kitchen", board = "Best", show = { "Best", "Squashed", "Stars" },
	upgrades = {
		{ id = "power", n = "Hotter machines", d = "All your machines hit 6% harder", icon = "🔥", max = 25, cost = 60, grow = 1.45 }, { id = "start", n = "Full cupboard", d = "Start with 20 more crumbs", icon = "🍪", max = 10, cost = 70, grow = 1.65 },
		{ id = "swat", n = "Heavy spatula", d = "Your own swats hit much harder", icon = "🍳", max = 15, cost = 50, grow = 1.5 }, { id = "crumb", n = "Tidy chef", d = "5% more crumbs for every bug", icon = "🧹", max = 10, cost = 90, grow = 1.7 },
		{ id = "range", n = "Tall shelves", d = "Your machines see further", icon = "👀", max = 8, cost = 100, grow = 1.8 }, { id = "pay", n = "Famous cake", d = "12% more coins for every wave", icon = "🎂", max = 20, cost = 70, grow = 1.5 },
	},
	looks = {
		{ n = "White chef hat", c = "ffffff", c2 = "e0302f", price = 0, d = "Yes, chef!" }, { n = "Strawberry hat", c = "ff4b6f", c2 = "5fc24a", price = 250, d = "Freshly picked" }, { n = "Blueberry hat", c = "4b6fe8", c2 = "c0d0ff", price = 700, d = "A bit squishy" }, { n = "Cheese hat", c = "ffc92f", c2 = "ff9a2f", price = 1800, d = "Mice stare at it" },
		{ n = "Midnight snack hat", c = "3a2f6a", c2 = "ffe45c", price = 4500, d = "Who opened the fridge?", glow = true }, { n = "Golden chef hat", c = "ffc21f", c2 = "ffffff", price = 14000, d = "Five stars", glow = true }, { n = "Rainbow cake hat", c = "ff8ac4", c2 = "4bffd0", price = 32000, d = "Too pretty to eat", glow = true },
	},
	quests = { { "squash", 80, "Squash 80 bugs", 130 }, { "wave", 12, "Clear 12 waves", 160 }, { "build", 10, "Build 10 machines", 110 }, { "up", 8, "Upgrade machines 8 times", 140 }, { "swat", 25, "Squash 25 bugs with your spatula", 170 }, { "boss", 1, "Beat a boss", 230 }, { "clean", 5, "Clear 5 waves without losing cake", 180 } },
}
return D

-- Kitchen Defence: the way the bugs walk, the kitchen machines, the bugs and the numbers
local D = { CAKE = 20, WAIT = 12, LAST = 30 }
local V = Vector3.new
D.WAY = { V(-98, 0, -50), V(60, 0, -50), V(60, 0, -15), V(-60, 0, -15), V(-60, 0, 21), V(60, 0, 21), V(60, 0, 54), V(-26, 0, 54) }
D.AIR = { V(-98, 0, -50), V(-26, 0, 54) } -- flies don't care about the path
D.HOME = V(-36, 0, 54)
D.PADS = {}
for _, z in ipairs({ -32.5, 3, 37.5 }) do for i = 0, 5 do table.insert(D.PADS, V(-45 + i * 18, 0, z)) end end
for _, x in ipairs({ -54, -18, 18, 54 }) do table.insert(D.PADS, V(x, 0, -67)) end
table.insert(D.PADS, V(76, 0, -32)) table.insert(D.PADS, V(-76, 0, 3))
local function measure(w) local l = { 0 } for i = 2, #w do l[i] = l[i - 1] + (w[i] - w[i - 1]).Magnitude end return l end
local LW, LA = measure(D.WAY), measure(D.AIR)
D.LEN, D.LENAIR = LW[#LW], LA[#LA]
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

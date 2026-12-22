-- Magnet for Robots: the rules, prices, names and saving format. Same numbers as the DREX version (games/magnet/core.js).
local R = {}
R.S = 1.6 -- studs for each metre
R.HALF = 22 -- half the canyon's width in metres
R.ZONES = {
	{ name = "Scrapyard", c = "ff9d4d" }, { name = "Diner Drop", c = "ff6f91" }, { name = "Toy Town", c = "ffd23f" },
	{ name = "Sunken Lab", c = "2ec4e6" }, { name = "The Forge", c = "ff4d2e" }, { name = "Star Port", c = "9b6bff" },
}
R.RAR = { { n = "COMMON", c = "dfe6ee", w = 50, v = 1 }, { n = "UNCOMMON", c = "63e06f", w = 28, v = 2.2 }, { n = "RARE", c = "4db5ff", w = 16, v = 5 }, { n = "EPIC", c = "ff6bf2", w = 6, v = 14 } }
local LIST = {
	{ "toaster", "Toastron", "Toas", "tron" }, { "bin", "Binjamin", "Bin", "jamin" }, { "cone", "Conrad", "Con", "rad" }, { "boom", "Boomboxer", "Boom", "boxer" },
	{ "kettle", "Kettlebert", "Kettle", "bert" }, { "donut", "Donutello", "Donu", "tello" }, { "fridge", "Fridgette", "Fridg", "ette" }, { "burger", "Burgatron", "Burga", "patty" },
	{ "blocky", "Blockson", "Block", "son" }, { "duck", "Quackatron", "Quacka", "waddle" }, { "jack", "Jacko Springs", "Jacko", "spring" }, { "rocket", "Rocketta", "Rock", "etta" },
	{ "tank", "Bubbles", "Bubb", "les" }, { "crab", "Clawdia", "Claw", "dia" }, { "diver", "Deepak Sea", "Deep", "sea" }, { "shark", "Sharkimedes", "Shark", "imedes" },
	{ "hammer", "Hammerick", "Hamme", "rick" }, { "furnace", "Furnando", "Furn", "ando" }, { "drill", "Drillbert", "Drill", "bit" }, { "dragon", "Dragomatic", "Drago", "matic" },
	{ "sat", "Satellina", "Sate", "llina" }, { "astro", "Astrobud", "Astro", "bud" }, { "saucer", "Saucerella", "Saucer", "ella" }, { "king", "King Cosmo", "Cosmo", "king" },
}
R.BOTS, R.BY = {}, {}
for i, b in ipairs(LIST) do
	local zone, rar = (i - 1) // 4, (i - 1) % 4 + 1
	local bot = { id = b[1], name = b[2], pre = b[3], suf = b[4], zone = zone, rar = rar, base = 5 ^ zone * R.RAR[rar].v }
	R.BOTS[i] = bot
	R.BY[bot.id] = bot
end
R.SIZES = { { n = "", v = 1, s = 1, w = 74 }, { n = "Big", v = 1.6, s = 1.22, w = 19 }, { n = "Huge", v = 2.6, s = 1.5, w = 6 }, { n = "Giant", v = 5, s = 1.85, w = 1 } }
R.FIN = { { n = "", v = 1, w = 78 }, { n = "Chrome", v = 1.5, w = 14 }, { n = "Gold", v = 3, w = 6 }, { n = "Neon", v = 6, w = 1.7 }, { n = "Rainbow", v = 15, w = 0.3 } }
R.LANES, R.MIX, R.KEEP, R.BAG = 18, 1.75, 25, 12
R.TOTAL = #R.BOTS * #R.BOTS

local short
function R.reachOf(l) return 40 + l * 10 end
function R.radiusOf(l) return 2.7 + l * 0.22 end
function R.luckOf(l) return 1 + l * 0.35 end
function R.gripOf(l) return 1.17 ^ l end
R.UPS = { "reach", "grip", "size", "luck", "slots" }
R.UP = {
	reach = { n = "Reach", d = "Fire further down the canyon", max = 32, cost = function(l) return 55 * 1.78 ^ l end, show = function(l) return R.reachOf(l) .. " m" end, c = "ff8f5a" },
	grip = { n = "Grip", d = "Win the tug of war faster", max = 30, cost = function(l) return 70 * 1.74 ^ l end, show = function(l) return "Power " .. (l + 1) end, c = "ffd23f" },
	size = { n = "Magnet size", d = "A bigger magnet is easier to hit with", max = 10, cost = function(l) return 250 * 4.6 ^ l end, show = function(l) return string.format("%.1f m wide", R.radiusOf(l)) end, c = "ff6b6b" },
	luck = { n = "Luck", d = "More big, gold and rainbow robots", max = 14, cost = function(l) return 400 * 3.5 ^ l end, show = function(l) return string.format("x%.1f", R.luckOf(l)) end, c = "c79bff" },
	slots = { n = "Work spots", d = "More robots earning at once", max = 8, cost = function(l) return 300 * 7 ^ l end, show = function(l) return (4 + l) .. " robots" end, c = "5ad1ff" },
}
function R.laneZ(i) return 20 + (i - 1) * 20 end -- lanes are 1 to 18
function R.zoneOfLane(i) return math.min(5, (i - 1) // 3) end
function R.zoneAt(d) return math.clamp((d - 10) // 60, 0, 5) end
function R.laneDir(i) return i % 2 == 0 and 1 or -1 end
function R.laneSpeed(i) return 3.4 + ((i - 1) % 3) * 1.1 + R.zoneOfLane(i) * 0.35 end
-- where a robot on a belt is, in metres from the middle. Everyone works it out from the server's clock, so all players see the same thing
function R.botX(b, t) local dir = R.laneDir(b.lane) return -dir * (R.HALF + 2) + dir * R.laneSpeed(b.lane) * (t - b.t0) end
function R.botLife(lane) return (R.HALF * 2 + 5) / R.laneSpeed(lane) end
function R.flight(d) return 0.42 + d / 170 end

local function pick(list, r)
	local t = 0
	for _, x in ipairs(list) do t += x.w end
	r *= t
	for i, x in ipairs(list) do r -= x.w if r < 0 then return i end end
	return 1
end
local function lucky(list, k)
	local o = {}
	for i, x in ipairs(list) do o[i] = { w = x.w * (i > 1 and k ^ (0.6 + (i - 1) * 0.3) or 1) } end
	return o
end
function R.spawn(zone, rnd) return R.BOTS[zone * 4 + pick(R.RAR, rnd())].id end
function R.roll(id, luck, rnd) return { a = id, s = pick(lucky(R.SIZES, luck), rnd()), f = pick(lucky(R.FIN, luck), rnd()) } end
function R.income(b) return (R.BY[b.a].base + (b.b and R.BY[b.b].base or 0)) * (b.b and R.MIX or 1) * R.SIZES[b.s].v * R.FIN[b.f].v end
function R.plain(b) return b.b and R.BY[b.a].pre .. R.BY[b.b].suf or R.BY[b.a].name end
function R.name(b)
	local o = {}
	for _, w in ipairs({ R.FIN[b.f].n, R.SIZES[b.s].n, R.plain(b) }) do if w ~= "" then table.insert(o, w) end end
	return table.concat(o, " ")
end
function R.key(b) return b.b and b.a .. "+" .. b.b or b.a end
function R.mix(x, y) return { a = x.a, b = y.a, s = math.max(x.s, y.s), f = math.max(x.f, y.f) } end -- the first gives the head, the second the body
function R.canMix(x, y) return x ~= nil and y ~= nil and x ~= y and not x.b and not y.b and x.a ~= y.a end

function R.fresh() return { v = 1, coins = 0, total = 0, up = { reach = 0, grip = 0, size = 0, luck = 0, slots = 0 }, work = {}, bag = {}, found = {}, caught = 0, missed = 0, best = 0, over = 0, goal = 1, mixes = 0, at = 0 } end
function R.mult(s) return 1 + s.over end
function R.slots(s) return 4 + s.up.slots end
function R.rate(s) local t = 0 for _, b in ipairs(s.work) do t += R.income(b) end return t * R.mult(s) end
function R.mixCost(s, x, y) return math.ceil((R.income(x) + R.income(y)) * 30) * R.mult(s) end
function R.upCost(s, k) local l = s.up[k] return l >= R.UP[k].max and math.huge or math.ceil(R.UP[k].cost(l)) end
function R.price(s, b) return math.ceil(R.income(b) * R.KEEP * R.mult(s)) end
function R.earn(s, n) s.coins += n s.total += n end
function R.canOver(s) return s.up.reach >= R.UP.reach.max end
function R.away(s, secs) return R.rate(s) * math.clamp(secs, 0, 4 * 3600) * 0.5 end -- half pay while you're gone, up to 4 hours
function R.count(t) local n = 0 for _ in pairs(t) do n += 1 end return n end
function R.lowest(s) local j for i, b in ipairs(s.work) do if not j or R.income(b) < R.income(s.work[j]) then j = i end end return j end
function R.overdrive(s)
	local n = R.fresh()
	for _, k in ipairs({ "found", "caught", "missed", "best", "goal", "mixes", "total" }) do n[k] = s[k] end
	n.over = s.over + 1
	return n
end

-- tug of war: hold to pull, let go before the rope snaps. p = how close it is, s = strain
function R.ratio(zone, grip) return math.clamp(1.95 ^ zone / R.gripOf(grip), 0.12, 2.6) end
function R.tug(ratio, rnd) return { p = 0.14, s = 0.1, yank = 0, next = 0.9 + rnd() * 0.9, t = 0, r = ratio } end
function R.pullTime(r) return 0.86 * (0.55 + 0.6 * r) / 0.62 end -- the fastest a pull can be won
function R.tugStep(g, hold, dt, rnd)
	g.t += dt
	g.next -= dt
	if g.yank > 0 then g.yank -= dt elseif g.next <= 0 then g.yank = 0.34 + math.min(0.3, g.r * 0.16) g.next = g.yank + 1 + rnd() * 1.1 end
	local y = g.yank > 0
	if hold then
		g.p += dt * 0.62 / (0.55 + 0.6 * g.r) * (y and 0.25 or 1)
		g.s += dt * (0.3 + 0.3 * g.r) * (y and 3 or 1)
	else
		g.s -= dt * 1.15
		g.p -= dt * (y and 0.1 or 0.035) * math.min(1.5, 0.6 + g.r)
	end
	g.s = math.max(0, g.s)
	return g.s >= 1 and "snap" or g.p <= 0 and "lost" or g.p >= 1 and "won" or nil
end

local function reach(s) return R.reachOf(s.up.reach + s.over * 32) end
R.GOALS = {
	{ t = "Catch a robot", n = function(s) return s.caught end, to = 1, pay = 20 }, { t = "Boost your Reach", n = function(s) return s.up.reach + s.over * 32 end, to = 1, pay = 30 },
	{ t = "Catch 5 robots", n = function(s) return s.caught end, to = 5, pay = 60 }, { t = "Mix two robots together", n = function(s) return s.mixes end, to = 1, pay = 120 },
	{ t = "Reach the Diner Drop (80 m)", n = reach, to = 80, pay = 250 }, { t = "Discover 8 robots", n = function(s) return R.count(s.found) end, to = 8, pay = 500 },
	{ t = "Reach Toy Town (140 m)", n = reach, to = 140, pay = 2500 }, { t = "Mix 5 robots", n = function(s) return s.mixes end, to = 5, pay = 6000 },
	{ t = "Reach the Sunken Lab (200 m)", n = reach, to = 200, pay = 3e4 }, { t = "Discover 25 robots", n = function(s) return R.count(s.found) end, to = 25, pay = 1e5 },
	{ t = "Reach The Forge (260 m)", n = reach, to = 260, pay = 4e5 }, { t = "Reach the Star Port (320 m)", n = reach, to = 320, pay = 4e6 },
	{ t = "Go into Overdrive", n = function(s) return s.over end, to = 1, pay = 1000 }, { t = "Discover 100 robots", n = function(s) return R.count(s.found) end, to = 100, pay = 1e6 },
}
local UNITS = { "K", "M", "B", "T", "Qa", "Qi" }
function short(n)
	if n < 1000 then return n < 10 and n % 1 > 0.05 and string.format("%.1f", n) or tostring(math.floor(n)) end
	local i = 0
	while n >= 1000 and i < #UNITS do n /= 1000 i += 1 end
	return (n < 10 and string.format("%.2f", math.floor(n * 100) / 100) or n < 100 and string.format("%.1f", math.floor(n * 10) / 10) or tostring(math.floor(n))) .. UNITS[i]
end
R.short = short
-- a saved game from anywhere, made safe
local function num(x, d) return type(x) == "number" and x == x and x >= 0 and x < math.huge and x or d or 0 end
local function bot(b)
	if type(b) ~= "table" or not R.BY[b.a] or (b.b ~= nil and (not R.BY[b.b] or b.b == b.a)) then return nil end
	return { a = b.a, b = b.b, s = math.clamp(math.floor(num(b.s, 1)), 1, 4), f = math.clamp(math.floor(num(b.f, 1)), 1, 5) }
end
function R.load(j)
	local s = R.fresh()
	if type(j) ~= "table" then return s end
	for _, k in ipairs({ "coins", "total", "caught", "missed", "best", "over", "mixes", "at" }) do s[k] = num(j[k]) end
	s.goal = math.max(1, math.floor(num(j.goal, 1)))
	for k in pairs(s.up) do s.up[k] = math.min(R.UP[k].max, math.floor(num(type(j.up) == "table" and j.up[k]))) end
	for _, q in ipairs({ { "work", R.slots(s) }, { "bag", R.BAG } }) do
		for _, b in ipairs(type(j[q[1]]) == "table" and j[q[1]] or {}) do local g = bot(b) if g and #s[q[1]] < q[2] then table.insert(s[q[1]], g) end end
	end
	for k in pairs(type(j.found) == "table" and j.found or {}) do
		local p = string.split(tostring(k), "+")
		if R.BY[p[1]] and (not p[2] or (R.BY[p[2]] and p[1] ~= p[2])) then s.found[k] = true end
	end
	return s
end
return R

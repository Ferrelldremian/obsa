-- Magnet for Robots: the rules, prices, names and saving format. Started from the DREX version (games/magnet/core.js), with two more areas, training, Volts, quests and daily gifts.
local R = {}
R.S = 1.6 -- studs for each metre
R.HALF = 22 -- half the canyon's width in metres
R.ZONES = {
	{ name = "Scrapyard", c = "ff9d4d" }, { name = "Diner Drop", c = "ff6f91" }, { name = "Toy Town", c = "ffd23f" },
	{ name = "Sunken Lab", c = "2ec4e6" }, { name = "The Forge", c = "ff4d2e" }, { name = "Star Port", c = "9b6bff" },
	{ name = "Haunted Arcade", c = "7dff6a", over = 1 }, { name = "Candy Reactor", c = "ff7ad9", over = 2 }, -- these two open after that many Overdrives
}
R.RAR = { { n = "COMMON", c = "dfe6ee", w = 50, v = 1 }, { n = "UNCOMMON", c = "63e06f", w = 28, v = 2.2 }, { n = "RARE", c = "4db5ff", w = 16, v = 5 }, { n = "EPIC", c = "ff6bf2", w = 6, v = 14 } }
local LIST = {
	{ "toaster", "Toastron", "Toas", "tron" }, { "bin", "Binjamin", "Bin", "jamin" }, { "cone", "Conrad", "Con", "rad" }, { "boom", "Boomboxer", "Boom", "boxer" },
	{ "kettle", "Kettlebert", "Kettle", "bert" }, { "donut", "Donutello", "Donu", "tello" }, { "fridge", "Fridgette", "Fridg", "ette" }, { "burger", "Burgatron", "Burga", "patty" },
	{ "blocky", "Blockson", "Block", "son" }, { "duck", "Quackatron", "Quacka", "waddle" }, { "jack", "Jacko Springs", "Jacko", "spring" }, { "rocket", "Rocketta", "Rock", "etta" },
	{ "tank", "Bubbles", "Bubb", "les" }, { "crab", "Clawdia", "Claw", "dia" }, { "diver", "Deepak Sea", "Deep", "sea" }, { "shark", "Sharkimedes", "Shark", "imedes" },
	{ "hammer", "Hammerick", "Hamme", "rick" }, { "furnace", "Furnando", "Furn", "ando" }, { "drill", "Drillbert", "Drill", "bit" }, { "dragon", "Dragomatic", "Drago", "matic" },
	{ "sat", "Satellina", "Sate", "llina" }, { "astro", "Astrobud", "Astro", "bud" }, { "saucer", "Saucerella", "Saucer", "ella" }, { "king", "King Cosmo", "Cosmo", "king" },
	{ "arcade", "Arcadius", "Arca", "dius" }, { "pumpkin", "Pumpkinator", "Pump", "kinator" }, { "ghost", "Ghostavo", "Ghosta", "boo" }, { "vampire", "Count Voltula", "Volt", "ula" },
	{ "gummy", "Gumbert", "Gum", "mybert" }, { "lolly", "Lolly Popkins", "Lolly", "pop" }, { "cupcake", "Cupcakera", "Cup", "cakera" }, { "queen", "Queen Sugarella", "Sugar", "queen" },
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
-- the Mega Bot: a giant that walks between the first two belts. Everyone fires at it together
R.BOSS = { d = 30, secs = 75, wait = 420, size = 7.4, reach = 5.2 }
R.BOSSES = { { a = "dragon", n = "MEGA DRAGOMATIC" }, { a = "shark", n = "MEGA SHARKIMEDES" }, { a = "king", n = "MEGA COSMO" }, { a = "vampire", n = "MEGA VOLTULA" }, { a = "burger", n = "MEGA BURGATRON" }, { a = "queen", n = "MEGA SUGARELLA" } }
function R.bossX(b, t) return math.sin((t - b.t0) * 0.55) * 6.5 end
function R.bossHp(players) return 14 + 10 * players end
function R.bossPay(s, won) return math.max(won and 400 or 100, math.floor(R.rate(s) * (won and 300 or 60))) end
R.LANES, R.MIX, R.KEEP, R.BAG, R.TOP = 24, 1.75, 25, 12, 60 -- TOP: the highest training level
R.TOTAL = #R.BOTS * #R.BOTS

local short
function R.reachOf(l) return 40 + l * 10 end
function R.radiusOf(l) return 2.7 + l * 0.22 end
-- Luck can never be bought, not even with coins: Roblox counts that as a paid random item. It grows by catching robots
R.LUCKY = { 5, 15, 35, 65, 105, 160, 230, 320, 430, 560, 710, 880, 1080, 1300 }
function R.luckLevel(s) local l = 0 for _, n in ipairs(R.LUCKY) do if s.caught >= n then l += 1 end end return l end
function R.luckOf(s) return 1 + R.luckLevel(s) * 0.35 end
function R.gripOf(l) return 1.17 ^ l end
R.UPS = { "reach", "grip", "size", "slots" }
R.UP = {
	reach = { n = "Reach", d = "Fire further down the canyon", max = 44, cost = function(l) return 55 * 1.78 ^ l end, show = function(l) return R.reachOf(l) .. " m" end, c = "ff8f5a" },
	grip = { n = "Grip", d = "Win the tug of war faster", max = 30, cost = function(l) return 70 * 1.74 ^ l end, show = function(l) return "Power " .. (l + 1) end, c = "ffd23f" },
	size = { n = "Magnet size", d = "A bigger magnet is easier to hit with", max = 10, cost = function(l) return 250 * 4.6 ^ l end, show = function(l) return string.format("%.1f m wide", R.radiusOf(l)) end, c = "ff6b6b" },
	slots = { n = "Work spots", d = "More robots earning at once", max = 8, cost = function(l) return 300 * 7 ^ l end, show = function(l) return (4 + l) .. " robots" end, c = "5ad1ff" },
}
function R.laneZ(i) return 20 + (i - 1) * 20 end -- lanes are 1 to 24
function R.zoneOfLane(i) return math.min(7, (i - 1) // 3) end
R.FAR = 486 -- how far you can look
function R.maxOf(s, k) return k ~= "reach" and R.UP[k].max or s.over >= 2 and 44 or s.over >= 1 and 38 or 32 end
function R.zoneAt(d) return math.clamp((d - 10) // 60, 0, 7) end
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
local lucky
function lucky(list, k)
	local o = {}
	for i, x in ipairs(list) do o[i] = { w = x.w * (i > 1 and k ^ (0.6 + (i - 1) * 0.3) or 1) } end
	return o
end
function R.spawn(zone, rnd) return R.BOTS[zone * 4 + pick(R.RAR, rnd())].id end
function R.roll(id, luck, rnd) return { a = id, s = pick(lucky(R.SIZES, luck), rnd()), f = pick(lucky(R.FIN, luck), rnd()) } end
function R.odds(s) -- the real chances, shown in the robot book
	local o = {}
	for _, l in ipairs({ R.FIN, R.SIZES }) do
		local w, t = lucky(l, R.luckOf(s)), 0
		for _, x in ipairs(w) do t += x.w end
		for i = 2, #l do table.insert(o, l[i].n .. " " .. string.format("%.1f%%", w[i].w / t * 100)) end
	end
	return table.concat(o, ", ") .. ". A perfect shot doubles your luck, and a gold robot is always at least Gold. " .. (R.LUCKY[R.luckLevel(s) + 1] and "Your luck is free and goes up at " .. R.LUCKY[R.luckLevel(s) + 1] .. " catches." or "Your luck is as high as it goes.")
end
function R.income(b) return (R.BY[b.a].base + (b.b and R.BY[b.b].base or 0)) * (b.b and R.MIX or 1) * R.SIZES[b.s].v * R.FIN[b.f].v * (1 + 0.12 * (b.l or 0)) end
function R.trainCost(s, b) local l = b.l or 0 return l >= R.TOP and math.huge or math.ceil(R.income(b) / (1 + 0.12 * l) * 60 * 1.17 ^ l * (1 + s.over)) end
function R.plain(b) return b.b and R.BY[b.a].pre .. R.BY[b.b].suf or R.BY[b.a].name end
function R.name(b)
	local o = {}
	for _, w in ipairs({ R.FIN[b.f].n, R.SIZES[b.s].n, R.plain(b) }) do if w ~= "" then table.insert(o, w) end end
	return table.concat(o, " ")
end
function R.key(b) return b.b and b.a .. "+" .. b.b or b.a end
function R.mix(x, y) return { a = x.a, b = y.a, s = math.max(x.s, y.s), f = math.max(x.f, y.f), l = (x.l or y.l) and math.max(x.l or 0, y.l or 0) or nil } end -- the first gives the head, the second the body
function R.canMix(x, y) return x ~= nil and y ~= nil and x ~= y and not x.b and not y.b and x.a ~= y.a end

function R.fresh() return { v = 1, coins = 0, total = 0, up = { reach = 0, grip = 0, size = 0, slots = 0 }, work = {}, bag = {}, found = {}, caught = 0, missed = 0, best = 0, over = 0, goal = 1, mixes = 0, at = 0, volts = 0, perk = { drone = 0, star = 0, sleep = 0, bag = 0, deal = 0 }, day = 0, streak = 0, quest = {}, x2 = 0, n = 0, own = {}, paid = {}, codes = {}, perfect = 0, sold = 0, trained = 0, gold = 0, boss = 0, skin = "classic", play = { d = 0, n = 0, t = 0 } } end
-- Volts buy permanent perks. They come from Overdrives, quests and the daily gift
R.PERKS = { "drone", "star", "sleep", "bag", "deal" }
R.PERK = {
	drone = { n = "Helper drone", d = "Catches a robot by itself", max = 6, cost = function(l) return 3 + l * 3 end, show = function(l) return l == 0 and "No drone" or "Every " .. R.droneTime(l) .. " s" end, c = "5ad1ff" },
	star = { n = "Star power", d = "All robots earn more", max = 40, cost = function(l) return 2 + l end, show = function(l) return "+" .. l * 25 .. "%" end, c = "ffd23f" },
	sleep = { n = "Long night", d = "Robots keep working while you're away", max = 5, cost = function(l) return 2 + l * 2 end, show = function(l) return (4 + l * 4) .. " hours" end, c = "c79bff" },
	bag = { n = "Bigger bag", d = "Carry more robots", max = 6, cost = function(l) return 2 + l * 2 end, show = function(l) return (R.BAG + l * 6) .. " robots" end, c = "ff8f5a" },
	deal = { n = "Bargains", d = "Boosts cost less", max = 8, cost = function(l) return 3 + l * 2 end, show = function(l) return "-" .. l * 5 .. "%" end, c = "45e07b" },
}
function R.droneTime(l) return 130 - l * 18 end
function R.perkCost(s, k) local l = s.perk[k] return l >= R.PERK[k].max and math.huge or R.PERK[k].cost(l) end
function R.voltsFor(s) return 6 + s.over * 2 + math.floor(R.lvls(s) / 40) end -- what the next Overdrive gives
function R.lvls(s) local n = 0 for _, l in ipairs({ s.work, s.bag }) do for _, b in ipairs(l) do n += b.l or 0 end end return n end
function R.bag(s) return R.BAG + s.perk.bag * 6 end
function R.turbo(s) return s.x2 > os.time() end
function R.mult(s) return (1 + s.over) * (1 + s.n * 0.01) * (1 + s.perk.star * 0.25) * (s.own.double and 2 or 1) * (R.turbo(s) and 2 or 1) end -- each robot in the book adds 1%
function R.slots(s) return 4 + s.up.slots + (s.own.spots and 4 or 0) end
function R.rate(s) local t = 0 for _, b in ipairs(s.work) do t += R.income(b) end return t * R.mult(s) end
function R.mixCost(s, x, y) return math.ceil((R.income(x) + R.income(y)) * 30) * (1 + s.over) end
function R.upCost(s, k) local l = s.up[k] return l >= R.maxOf(s, k) and math.huge or math.ceil(R.UP[k].cost(l) * (1 - 0.05 * s.perk.deal)) end
function R.price(s, b) return math.ceil(R.income(b) * R.KEEP * R.mult(s)) end
function R.earn(s, n) s.coins += n s.total += n end
function R.canOver(s) return s.up.reach >= 32 end
function R.away(s, secs) return R.rate(s) * math.clamp(secs, 0, (4 + s.perk.sleep * 4) * 3600) * (s.own.sleep and 1 or 0.5) end -- half pay while you're gone, up to 4 hours
function R.count(t) local n = 0 for _ in pairs(t) do n += 1 end return n end
function R.lowest(s) local j for i, b in ipairs(s.work) do if not j or R.income(b) < R.income(s.work[j]) then j = i end end return j end
function R.overdrive(s)
	local n = R.fresh()
	for k in pairs(n) do if k ~= "coins" and k ~= "up" and k ~= "work" and k ~= "bag" then n[k] = s[k] end end
	n.volts += R.voltsFor(s)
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
		g.s += dt * (0.3 + 0.3 * g.r) * (y and 3 or 1) * (g.gold and 0.5 or 1) -- the Golden Rope strains half as fast
	else
		g.s -= dt * 1.15
		g.p -= dt * (y and 0.1 or 0.035) * math.min(1.5, 0.6 + g.r)
	end
	g.s = math.max(0, g.s)
	return g.s >= 1 and "snap" or g.p <= 0 and "lost" or g.p >= 1 and "won" or nil
end

-- three small jobs a day, the same for everyone, and a gift that grows for seven days
R.QUESTS = {
	{ k = "caught", t = "Catch %d robots", to = 25 }, { k = "mixes", t = "Mix %d robots", to = 3 }, { k = "perfect", t = "Land %d perfect shots", to = 5 },
	{ k = "trained", t = "Train robots %d times", to = 15 }, { k = "sold", t = "Sell %d robots", to = 8 }, { k = "gold", t = "Catch %d gold, neon or rainbow robots", to = 4 },
}
-- gifts for playing, new every day: after how many seconds, coins as minutes of pay (with a minimum), Volts. The last one pays for the first Helper drone
R.PLAY = { { at = 120, mins = 0.5, min = 100, volts = 0 }, { at = 300, mins = 1, min = 200, volts = 0 }, { at = 480, mins = 1.5, min = 300, volts = 0 }, { at = 600, mins = 3, min = 400, volts = 3 } }
function R.playDay(s) if s.play.d ~= R.today() then s.play = { d = R.today(), n = 0, t = 0 } return true end return false end
function R.playNext(s) return R.PLAY[s.play.n + 1] end
function R.playPay(s, g) return math.max(g.min, math.floor(R.rate(s) * 60 * g.mins)) end
-- free codes: coins are minutes of pay, with a minimum
R.CODES = { ROBOT = { min = 500, mins = 20, volts = 3 }, MAGNET = { min = 300, mins = 10, volts = 2 } }
function R.codePay(s, c) return math.max(c.min, math.floor(R.rate(s) * 60 * c.mins)) end
-- the first few catches are gentle
function R.pullRatio(s, zone) return R.ratio(zone, s.up.grip) * (s.caught < 1 and 0.4 or s.caught < 4 and 0.65 or 1) end
function R.today() return os.time() // 86400 end
function R.questsOf(day) local a = day % 6 return { a + 1, (a + 1 + day // 6 % 2) % 6 + 1, (a + 3 + day // 12 % 2) % 6 + 1 } end
function R.newDay(s) -- quest = { d = day, from = { counters when it started }, got = { claimed } }
	local d = R.today()
	if s.quest.d == d then return false end
	local from, got = {}, {}
	for i, q in ipairs(R.questsOf(d)) do from[i], got[i] = s[R.QUESTS[q].k], false end
	s.quest = { d = d, from = from, got = got }
	return true
end
function R.questAt(s, i) local q = R.QUESTS[R.questsOf(s.quest.d)[i]] return math.clamp(s[q.k] - s.quest.from[i], 0, q.to), q.to, string.format(q.t, q.to) end
function R.questPay(s) return math.max(150, math.floor(R.rate(s) * 300)) end
function R.gift(s) -- today's gift: number of the day (1 to 7), coins, volts
	local n = (s.day == R.today() - 1 and s.streak or 0) % 7 + 1
	return n, math.max(100 * n, math.floor(R.rate(s) * 120 * n)), n == 7 and 5 or n == 4 and 2 or 1
end
local function reach(s) return s.over > 0 and math.max(330, R.reachOf(s.up.reach)) or R.reachOf(s.up.reach) end
R.GOALS = {
	{ t = "Catch a robot", n = function(s) return s.caught end, to = 1, pay = 20 }, { t = "Boost your Reach", n = function(s) return s.up.reach + s.over end, to = 1, pay = 30 },
	{ t = "Catch 5 robots", n = function(s) return s.caught end, to = 5, pay = 60 }, { t = "Mix two robots together", n = function(s) return s.mixes end, to = 1, pay = 120 },
	{ t = "Reach the Diner Drop (80 m)", n = reach, to = 80, pay = 250 }, { t = "Discover 8 robots", n = function(s) return s.n end, to = 8, pay = 500 },
	{ t = "Reach Toy Town (140 m)", n = reach, to = 140, pay = 2500 }, { t = "Mix 5 robots", n = function(s) return s.mixes end, to = 5, pay = 6000 },
	{ t = "Reach the Sunken Lab (200 m)", n = reach, to = 200, pay = 3e4 }, { t = "Discover 25 robots", n = function(s) return s.n end, to = 25, pay = 1e5 },
	{ t = "Reach The Forge (260 m)", n = reach, to = 260, pay = 4e5 }, { t = "Reach the Star Port (320 m)", n = reach, to = 320, pay = 4e6 },
	{ t = "Go into Overdrive", n = function(s) return s.over end, to = 1, pay = 1000 }, { t = "Discover 100 robots", n = function(s) return s.n end, to = 100, pay = 1e6 },
	{ t = "Reach the Haunted Arcade (380 m)", n = function(s) return s.over > 1 and 380 or R.reachOf(s.up.reach) end, to = 380, pay = 1e8 }, { t = "Train one robot to level 20", n = function(s) local m = 0 for _, l in ipairs({ s.work, s.bag }) do for _, b in ipairs(l) do m = math.max(m, b.l or 0) end end return m end, to = 20, pay = 1e8 },
	{ t = "Overdrive twice", n = function(s) return s.over end, to = 2, pay = 1e5 }, { t = "Catch 300 robots", n = function(s) return s.caught end, to = 300, pay = 1e7 },
	{ t = "Reach the Candy Reactor (440 m)", n = function(s) return R.reachOf(s.up.reach) end, to = 440, pay = 1e10 }, { t = "Discover 200 robots", n = function(s) return s.n end, to = 200, pay = 1e10 },
	{ t = "Overdrive 5 times", n = function(s) return s.over end, to = 5, pay = 1e6 }, { t = "Mix 250 robots", n = function(s) return s.mixes end, to = 250, pay = 1e9 },
	{ t = "Discover 400 robots", n = function(s) return s.n end, to = 400, pay = 1e11 }, { t = "Overdrive 10 times", n = function(s) return s.over end, to = 10, pay = 1e7 },
	{ t = "Discover all 1024 robots", n = function(s) return s.n end, to = 1024, pay = 1e15 },
}
-- magnets are only for looks. Every one is earned by playing, never bought
R.SKINS = {
	{ id = "classic", n = "Classic", t = "Yours from the start", to = 0, f = function() return 0 end },
	{ id = "cone", n = "Road Works", t = "Catch 10 robots", to = 10, f = function(s) return s.caught end },
	{ id = "donut", n = "Sprinkles", t = "Discover 12 robots", to = 12, f = function(s) return s.n end },
	{ id = "bee", n = "Buzzy", t = "Land 15 perfect shots", to = 15, f = function(s) return s.perfect end },
	{ id = "shark", n = "Snapper", t = "Reach the Sunken Lab", to = 200, f = reach },
	{ id = "robot", n = "Robo Magnet", t = "Help beat 3 Mega Bots", to = 3, f = function(s) return s.boss end },
	{ id = "lava", n = "Lava", t = "Reach The Forge", to = 260, f = reach },
	{ id = "gold", n = "Solid Gold", t = "Catch 40 gold or better", to = 40, f = function(s) return s.gold end },
	{ id = "space", n = "Galaxy", t = "Go into Overdrive", to = 1, f = function(s) return s.over end },
	{ id = "pixel", n = "Pixel", t = "Overdrive 2 times", to = 2, f = function(s) return s.over end },
	{ id = "candy", n = "Candy Cane", t = "Discover 150 robots", to = 150, f = function(s) return s.n end },
	{ id = "rainbow", n = "Rainbow", t = "Discover 400 robots", to = 400, f = function(s) return s.n end },
	{ id = "crown", n = "Magnet King", t = "Overdrive 8 times", to = 8, f = function(s) return s.over end },
}
R.SKIN = {}
for _, q in ipairs(R.SKINS) do R.SKIN[q.id] = q end
function R.hasSkin(s, id) local q = R.SKIN[id] return q ~= nil and q.f(s) >= q.to end
local UNITS = { "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No" }
function short(n)
	if n == math.huge then return "MAX" end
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
	return { a = b.a, b = b.b, s = math.clamp(math.floor(num(b.s, 1)), 1, 4), f = math.clamp(math.floor(num(b.f, 1)), 1, 5), l = num(b.l) >= 1 and math.min(R.TOP, math.floor(num(b.l))) or nil }
end
function R.load(j)
	local s = R.fresh()
	if type(j) ~= "table" then return s end
	for _, k in ipairs({ "coins", "total", "caught", "missed", "best", "over", "mixes", "at", "volts", "day", "streak", "x2", "perfect", "sold", "trained", "gold", "boss" }) do s[k] = num(j[k]) end
	s.goal = math.max(1, math.floor(num(j.goal, 1)))
	for k in pairs(s.up) do s.up[k] = math.min(R.maxOf(s, k), math.floor(num(type(j.up) == "table" and j.up[k]))) end
	for k in pairs(s.perk) do s.perk[k] = math.min(R.PERK[k].max, math.floor(num(type(j.perk) == "table" and j.perk[k]))) end
	for i, v in ipairs(type(j.paid) == "table" and j.paid or {}) do if type(v) == "string" and i <= 60 then table.insert(s.paid, v) end end
	for k in pairs(type(j.codes) == "table" and j.codes or {}) do if R.CODES[k] then s.codes[k] = true end end
	local q = j.quest
	if type(q) == "table" and type(q.from) == "table" and type(q.got) == "table" and #q.from == 3 and #q.got == 3 then s.quest = { d = num(q.d), from = { num(q.from[1]), num(q.from[2]), num(q.from[3]) }, got = { q.got[1] == true, q.got[2] == true, q.got[3] == true } } end
	if type(j.play) == "table" then s.play = { d = math.floor(num(j.play.d)), n = math.min(#R.PLAY, math.floor(num(j.play.n))), t = num(j.play.t) } end
	for _, q in ipairs({ { "work", R.slots(s) + 4 }, { "bag", R.bag(s) } }) do
		for _, b in ipairs(type(j[q[1]]) == "table" and j[q[1]] or {}) do local g = bot(b) if g and #s[q[1]] < q[2] then table.insert(s[q[1]], g) end end
	end
	for k in pairs(type(j.found) == "table" and j.found or {}) do
		local p = string.split(tostring(k), "+")
		if R.BY[p[1]] and (not p[2] or (R.BY[p[2]] and p[1] ~= p[2])) then s.found[k] = true end
	end
	s.n = R.count(s.found)
	if R.SKIN[j.skin] and R.hasSkin(s, j.skin) then s.skin = j.skin end
	return s
end
return R

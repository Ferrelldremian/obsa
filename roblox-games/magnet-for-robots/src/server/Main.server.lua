-- Magnet for Robots: server. Owns every player's robots and coins, and decides every catch. Players only say what they want to do.
local Players = game:GetService("Players")
local HttpService = game:GetService("HttpService")
local DataStoreService = game:GetService("DataStoreService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Shared = ReplicatedStorage:WaitForChild("Shared")
local Rules = require(Shared:WaitForChild("Rules"))
local World = require(script.Parent:WaitForChild("World"))

local rng = Random.new()
local function rnd() return rng:NextNumber() end
local function now() return workspace:GetServerTimeNow() end

local remote = Instance.new("RemoteEvent")
remote.Name = "Magnet"
World.build()
remote.Parent = ReplicatedStorage

---------------------------------------------------------------- saving
local okStore, store = pcall(function() return DataStoreService:GetDataStore("MagnetForRobots_v1") end)
if not okStore then store = nil end
local people = {} -- player -> { s = save, plot, tug, prize, safe = saving is ok }

local function pack(p) p.s.at = os.time() return p.s end
local function save(plr)
	local p = people[plr]
	if not p or not p.safe or not store then return end
	local data = pack(p)
	for try = 1, 3 do
		local ok = pcall(function() store:SetAsync("u" .. plr.UserId, data) end)
		if ok then return end
		task.wait(try)
	end
end

---------------------------------------------------------------- robots on the belts, shared by everyone
local live, lanes, uid = {}, {}, 0
for i = 1, Rules.LANES do lanes[i] = { bots = {}, wait = rnd() * 2 } end
local rush, rushAt = 0, 0 -- Gold Rush: until when, and when the next one starts

local function topLane()
	local far = 40
	for _, p in pairs(people) do far = math.max(far, Rules.reachOf(p.s.up.reach)) end
	return math.min(Rules.LANES, (far - 20) // 20 + 4)
end
local function spawnBot(lane, t0)
	uid += 1
	local b = { u = uid, id = Rules.spawn(Rules.zoneOfLane(lane), rnd), lane = lane, t0 = t0, f = t0 < rush and 3 or 1 }
	live[uid] = b
	lanes[lane].bots[uid] = b
	return b
end
local function drop(b) live[b.u] = nil lanes[b.lane].bots[b.u] = nil end
local function beltStep(dt)
	local t, new = now(), {}
	local top = topLane()
	for i, L in ipairs(lanes) do
		for _, b in pairs(L.bots) do if t - b.t0 > Rules.botLife(i) then drop(b) end end
		L.wait -= dt
		if i <= top and L.wait <= 0 then
			if L.fresh == nil then -- a belt nobody has used yet starts with robots already on it
				L.fresh = true
				for n = 1, 2 do table.insert(new, spawnBot(i, t - Rules.botLife(i) * (0.25 + 0.3 * n) + rnd())) end
			end
			table.insert(new, spawnBot(i, t))
			L.wait = 6.5 / Rules.laneSpeed(i) + rnd() * 2.6
		end
	end
	if #new > 0 then remote:FireAllClients("spawn", new) end
end

---------------------------------------------------------------- telling players what they have
local function stats(plr)
	local p, ls = people[plr], plr:FindFirstChild("leaderstats")
	if not p or not ls then return end
	ls.Coins.Value = Rules.short(p.s.coins)
	ls.Robots.Value = Rules.count(p.s.found)
	local show = {}
	for i, b in ipairs(p.s.work) do show[i] = { a = b.a, b = b.b, s = b.s, f = b.f } end
	plr:SetAttribute("Work", HttpService:JSONEncode(show))
	plr:SetAttribute("Slots", Rules.slots(p.s))
end
local function push(plr, withFound)
	local p = people[plr]
	if not p then return end
	local s = p.s
	remote:FireClient(plr, "state", { coins = s.coins, up = s.up, work = s.work, bag = s.bag, caught = s.caught, best = s.best, over = s.over, goal = s.goal, mixes = s.mixes, total = s.total, missed = s.missed, found = withFound and s.found or nil })
	stats(plr)
end
local function goals(plr)
	local p = people[plr]
	local g = Rules.GOALS[p.s.goal]
	if g and g.n(p.s) >= g.to then
		Rules.earn(p.s, g.pay)
		p.s.goal += 1
		remote:FireClient(plr, "goal", g.t, g.pay)
		push(plr)
	end
end
local function discover(p, b)
	local k = Rules.key(b)
	local new = not p.s.found[k]
	p.s.found[k] = true
	return new
end
local function prize(plr, b, mixed)
	local p = people[plr]
	local new = discover(p, b)
	p.prize = b
	push(plr)
	remote:FireClient(plr, "prize", b, new, mixed == true)
end
-- if someone leaves with a robot still in their hands, it isn't lost
local function settle(p)
	local b = p.prize
	if not b then return end
	p.prize = nil
	if #p.s.work < Rules.slots(p.s) then table.insert(p.s.work, b) elseif #p.s.bag < Rules.BAG then table.insert(p.s.bag, b) else Rules.earn(p.s, Rules.price(p.s, b)) end
end

---------------------------------------------------------------- what players can ask for
local Do = {}
local function finite(x) return type(x) == "number" and x == x and math.abs(x) < 1e12 end
function Do.fire(plr, p, x, d, t0)
	if p.prize or p.tug or not (finite(x) and finite(d) and finite(t0)) then return end
	local t = now()
	if t < (p.nextShot or 0) then return end
	d = math.clamp(d, 14, Rules.reachOf(p.s.up.reach))
	x = math.clamp(x, -20, 20)
	t0 = math.clamp(t0, t - 0.8, t + 0.1)
	local hit = t0 + Rules.flight(d)
	p.nextShot = hit - 0.05
	local r, best, bd = Rules.radiusOf(p.s.up.size), nil, math.huge
	for _, b in pairs(live) do
		local dz = Rules.laneZ(b.lane) - d
		if math.abs(dz) < r + 1.6 then
			local bx = Rules.botX(b, hit)
			local q = math.sqrt((bx - x) ^ 2 + (dz * 0.85) ^ 2)
			if math.abs(bx) < Rules.HALF and q < r + 0.55 and q < bd then best, bd = b, q end
		end
	end
	for _, o in ipairs(Players:GetPlayers()) do if o ~= plr then remote:FireClient(o, "shot", plr, x, d, t0) end end
	if not best then
		p.s.missed += 1
		remote:FireClient(plr, "miss")
		return
	end
	drop(best)
	local zone = Rules.zoneOfLane(best.lane)
	p.tug = { b = best, at = hit, perfect = bd < r * 0.33, ratio = Rules.ratio(zone, p.s.up.grip) }
	remote:FireAllClients("gone", best.u, plr, hit)
	remote:FireClient(plr, "hit", best, p.tug.perfect, p.tug.ratio)
end
function Do.tug(plr, p, won)
	local g = p.tug
	if not g then return end
	p.tug = nil
	if won == true and now() - g.at >= Rules.pullTime(g.ratio) * 0.8 then
		local gold = g.b.f == 3
		local got = Rules.roll(g.b.id, Rules.luckOf(p.s.up.luck) * (g.perfect and 2 or 1) * (gold and 2 or 1), rnd)
		if gold then got.f = math.max(3, got.f) end
		p.s.caught += 1
		p.s.best = math.max(p.s.best, Rules.laneZ(g.b.lane))
		prize(plr, got)
	else
		p.s.missed += 1
		push(plr)
	end
end
function Do.keep(plr, p, how)
	local b, s = p.prize, p.s
	if not b then return end
	if how == "work" and #s.work < Rules.slots(s) then table.insert(s.work, b)
	elseif how == "swap" and #s.work > 0 then
		local i = Rules.lowest(s)
		local old = s.work[i]
		s.work[i] = b
		if #s.bag < Rules.BAG then table.insert(s.bag, old) else Rules.earn(s, Rules.price(s, old)) end
	elseif how == "bag" and #s.bag < Rules.BAG then table.insert(s.bag, b)
	elseif how == "sell" then Rules.earn(s, Rules.price(s, b))
	else p.prize = b settle(p) end
	p.prize = nil
	push(plr)
end
function Do.buy(plr, p, k)
	if type(k) ~= "string" or not Rules.UP[k] then return end
	local c = Rules.upCost(p.s, k)
	if p.s.coins < c then return end
	p.s.coins -= c
	p.s.up[k] += 1
	push(plr)
end
-- robots are picked by list and number, and must still be the ones the player saw
local function find(p, list, i, key)
	if (list ~= "work" and list ~= "bag") or type(i) ~= "number" then return nil end
	local b = p.s[list][i]
	return b and Rules.key(b) == key and b or nil
end
function Do.move(plr, p, list, i, key)
	local b = find(p, list, i, key)
	if not b then return push(plr) end
	local to = list == "work" and "bag" or "work"
	if #p.s[to] < (to == "bag" and Rules.BAG or Rules.slots(p.s)) then
		table.remove(p.s[list], i)
		table.insert(p.s[to], b)
	end
	push(plr)
end
function Do.sell(plr, p, list, i, key)
	local b = find(p, list, i, key)
	if b then
		table.remove(p.s[list], i)
		Rules.earn(p.s, Rules.price(p.s, b))
	end
	push(plr)
end
function Do.mix(plr, p, l1, i1, k1, l2, i2, k2)
	local x, y = find(p, l1, i1, k1), find(p, l2, i2, k2)
	if p.prize or p.tug or not Rules.canMix(x, y) then return push(plr) end
	local c = Rules.mixCost(p.s, x, y)
	if p.s.coins < c then return end
	p.s.coins -= c
	for _, l in ipairs({ "work", "bag" }) do for i = #p.s[l], 1, -1 do local b = p.s[l][i] if b == x or b == y then table.remove(p.s[l], i) end end end
	p.s.mixes += 1
	prize(plr, Rules.mix(x, y), true)
end
function Do.over(plr, p)
	if not Rules.canOver(p.s) or p.prize or p.tug then return end
	p.s = Rules.overdrive(p.s)
	remote:FireClient(plr, "over", Rules.mult(p.s))
	push(plr)
end
function Do.hello(plr, p) -- the screen is ready: send everything
	if p.hello then return end
	p.hello = true
	local all = {}
	for _, b in pairs(live) do table.insert(all, b) end
	remote:FireClient(plr, "start", p.plot, all, rush, p.away or 0, p.safe)
	push(plr, true)
end
remote.OnServerEvent:Connect(function(plr, what, ...)
	local p = people[plr]
	local f = type(what) == "string" and Do[what]
	if not p or not f then return end
	p.budget -= 1 -- at most about 15 requests a second
	if p.budget < 0 then return end
	f(plr, p, ...)
	if people[plr] then goals(plr) end
end)

---------------------------------------------------------------- joining and leaving
local taken = {}
local function plotLabel(i, text)
	local m = World.plots:FindFirstChild("Plot" .. i)
	local t = m and m:FindFirstChild("Label", true)
	if t then t.Text = text end
end
local function join(plr)
	if people[plr] then return end
	local data, ok = nil, store == nil
	if store then
		for try = 1, 4 do
			ok, data = pcall(function() return store:GetAsync("u" .. plr.UserId) end)
			if ok then break end
			task.wait(try)
		end
	end
	if not plr.Parent then return end
	local s = Rules.load(ok and data or nil)
	local p = { s = s, safe = ok and store ~= nil, plot = 0, budget = 30 }
	if s.at > 0 then
		local n = math.floor(Rules.away(s, os.time() - s.at))
		if n >= 5 then Rules.earn(s, n) p.away = n end
	end
	for i = 1, World.PLOTS do if not taken[i] then taken[i] = plr p.plot = i plotLabel(i, string.upper(plr.DisplayName) .. "'S ROBOTS") break end end
	people[plr] = p
	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	local a, b = Instance.new("StringValue"), Instance.new("IntValue")
	a.Name, b.Name = "Coins", "Robots"
	b.Parent, a.Parent = ls, ls
	ls.Parent = plr
	plr:SetAttribute("Plot", p.plot)
	stats(plr)
	plr:SetAttribute("Ready", true)
end
local function leave(plr)
	local p = people[plr]
	if not p then return end
	settle(p)
	save(plr)
	people[plr] = nil
	for i, who in pairs(taken) do if who == plr then taken[i] = nil plotLabel(i, "EMPTY WORKSHOP") end end
end
Players.PlayerAdded:Connect(join)
Players.PlayerRemoving:Connect(leave)
for _, plr in ipairs(Players:GetPlayers()) do task.spawn(join, plr) end
game:BindToClose(function()
	local n = 0
	for plr, p in pairs(people) do
		settle(p)
		n += 1
		task.spawn(function() save(plr) n -= 1 end)
	end
	local t = os.clock()
	while n > 0 and os.clock() - t < 25 do task.wait(0.2) end
end)

---------------------------------------------------------------- the clock
rushAt = now() + 200
task.spawn(function()
	while true do
		local dt = task.wait(0.25)
		beltStep(dt)
		local t = now()
		if t > rushAt then
			rush, rushAt = t + 25, t + 220 + rnd() * 90
			remote:FireAllClients("rush", rush)
		end
		for plr, p in pairs(people) do
			p.budget = math.min(30, p.budget + dt * 15)
			if p.tug and t - p.tug.at > 45 then p.tug = nil end
		end
	end
end)
task.spawn(function()
	local n = 0
	while true do
		local dt = task.wait(1)
		n += 1
		for plr, p in pairs(people) do
			Rules.earn(p.s, Rules.rate(p.s) * dt)
			goals(plr)
			if n % 4 == 0 then
				plr.leaderstats.Coins.Value = Rules.short(p.s.coins)
				remote:FireClient(plr, "coins", p.s.coins)
			end
		end
		if n % 90 == 0 then for plr in pairs(people) do task.spawn(save, plr) end end
	end
end)

-- Cart Crash: the server picks the hill, drives the robots, hands out the items and writes down who was first
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, W, V = Random.new(), workspace, Vector3.new
do -- a small quiet platform far away, where bodies wait; every screen draws its own hill
	local world = Instance.new("Folder") world.Name = "World"
	Kit.static({ { "b", 0, 498, 400, 60, 2, 60, "5a5f70" } }, CFrame.new(), 1, world, true)
	local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, V(30, 1, 30), CFrame.new(0, 500, 400), 0, world
	world.Parent = W
end
local track, state = nil, "wait"
local carts = {} -- number -> { plr | bot, s, x, y, fl, item, done }
local go = 0
local function slotOf(plr) for i, c in pairs(carts) do if c.plr == plr then return i, c end end end
local function names() local l = {} for i, c in pairs(carts) do l[i] = { c.name, c.c, c.c2, c.plr and c.plr.UserId or 0, c.glow or false } end B.all("who", l) end
local function look(c) local q = D.CFG.looks[c.plr:GetAttribute("Look") or 1] c.c, c.c2, c.glow = q.c, q.c2, q.glow end
local function reset(c, i) c.s, c.x, c.y, c.fl, c.item, c.done, c.stun, c.boost, c.shield, c.crash, c.coins, c.v = 0, ((i - 1) % 4 - 1.5) * 9, 0, 0, nil, nil, 0, 0, 0, 0, 0, 0 c.s = math.max(2, 20 - (i - 1) // 4 * 14) if c.plr then c.plr:SetAttribute("Watch", nil) end end
local function seat(plr)
	if slotOf(plr) then return end
	local i for k = 1, 24 do if not carts[k] then i = k break elseif carts[k].bot and state ~= "race" then i = k break end end
	if not i then return end
	local c = { plr = plr, name = plr.DisplayName }
	look(c) carts[i] = c reset(c, i)
	if state == "race" then c.done = 99 plr:SetAttribute("Watch", true) end -- watches until the next race
	plr:SetAttribute("Cart", i)
	names()
end
local function bots()
	local n = 0 for _, c in pairs(carts) do if c.plr then n += 1 end end
	for i, c in pairs(carts) do if c.bot then carts[i] = nil end end
	local b = rnd:NextInteger(0, 7)
	for i = 1, D.SEATS do if n < D.SEATS and not carts[i] then n += 1 b += 1 local q = D.BOTS[b % #D.BOTS + 1] carts[i] = { bot = true, name = q[1], c = q[2], c2 = q[3], skill = rnd:NextNumber(0.86, 1.0), to = 0 } end end
end
local function newHill()
	local seed = rnd:NextInteger(1, 1e6)
	local place = W:GetAttribute("Place") or 0
	place = place % #D.PLACES + 1
	track = D.make(seed)
	bots()
	for i, c in pairs(carts) do reset(c, i) if c.plr then c.plr:SetAttribute("Item", 0) end end
	W:SetAttribute("Place", place) W:SetAttribute("Seed", seed)
	names()
end
local function freeze(plr) -- your body rides along: every screen puts it in the cart
	local r, h = B.body(plr)
	if not r then return end
	h.WalkSpeed, h.JumpPower, h.JumpHeight = 0, 0, 0
	h.Sit = true
	r.CFrame = CFrame.new(0, 503, 400)
	r.Anchored = true
end
table.insert(B.ready, function(plr)
	seat(plr)
	plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") c:WaitForChild("HumanoidRootPart") task.wait(0.4) freeze(plr) end)
	freeze(plr)
end)
table.insert(B.gone, function(plr) local i = slotOf(plr) if i then carts[i] = nil names() end end)
B.dressed = function(plr) local _, c = slotOf(plr) if c then look(c) names() end end
function B.on.hill(plr) names() end
---------------------------------------------------------------- racing
local function ranks() local l = {} for i, c in pairs(carts) do if not (c.done == 99) then table.insert(l, { i, c }) end end table.sort(l, function(a, b) local x, y = a[2], b[2] if x.done and y.done then return x.done < y.done elseif x.done or y.done then return x.done ~= nil end return x.s > y.s end) return l end
local finished = 0
local function finish(c, i)
	if c.done then return end
	finished += 1
	c.done = finished
	B.all("finish", i, finished)
	if not c.plr then return end
	local k = 1 + 0.12 * B.level(c.plr, "pay")
	local n = B.earn(c.plr, (({ 130, 95, 75, 60, 50, 42, 36, 30 })[finished] or 25) * k + c.coins * 1.5)
	B.count(c.plr, "race") B.add(c.plr, "Races", 1)
	if finished == 1 then B.count(c.plr, "win") B.add(c.plr, "Wins", 1) end
	if finished <= 3 then B.count(c.plr, "top3") end
	if c.crash == 0 then B.count(c.plr, "clean") end
	B.tell(c.plr, "done", finished, n, os.clock() - go, c.coins)
end
function B.on.pos(plr, p, s, x, y, fl, crash, coins)
	local i, c = slotOf(plr)
	if not c or state ~= "race" or c.done or type(s) ~= "number" or type(x) ~= "number" or type(y) ~= "number" or type(fl) ~= "number" or s ~= s or x ~= x or y ~= y then return end
	local t = os.clock()
	local far = (t - (c.t or go)) * 175 + 25 -- nobody rolls faster than this
	c.t = t
	c.s = math.clamp(s, c.s - 5, c.s + far)
	c.x, c.y, c.fl = math.clamp(x, -D.W, D.W), math.clamp(y, 0, 200), math.clamp(math.floor(fl), 0, 31)
	if type(crash) == "number" and crash == crash then c.crash = math.clamp(math.floor(crash), c.crash, 999) end
	if type(coins) == "number" and coins == coins then local n = math.clamp(math.floor(coins), c.coins, math.min(track.coins, c.coins + 8)) if n > c.coins then B.count(plr, "coin", n - c.coins) c.coins = n end end
	if c.s >= D.LEN then finish(c, i) end
end
function B.on.flip(plr, p) local t = os.clock() if t > (p.flipAt or 0) then p.flipAt = t + 0.5 B.count(plr, "hop") B.earn(plr, 3) end end
local drops, dropId = {}, 0
local function roll(c) local luck = c.plr and B.level(c.plr, "luck") or 0 local l = ranks() local place = 1 for i, q in ipairs(l) do if q[2] == c then place = i end end local sum = 0 local w = {} for i, q in ipairs(D.ITEMS) do w[i] = q.w + ((i == 1 or i == 5) and (place - 1) * 3 + luck * 2 or 0) if i == 5 and place == 1 then w[i] = 0 end sum += w[i] end local x = rnd:NextNumber() * sum for i, v in ipairs(w) do x -= v if x <= 0 then return i end end return 1 end
local function give(c) if c.item then return end c.item = roll(c) if c.plr then c.plr:SetAttribute("Item", c.item) end end
function B.on.box(plr, p) local _, c = slotOf(plr) local t = os.clock() if c and state == "race" and t > (p.boxAt or 0) then p.boxAt = t + 0.6 give(c) end end
local function bonk(i, why, by) -- somebody is hit
	local c = carts[i]
	if not c or c.done then return end
	if os.clock() < c.shield then c.shield = 0 B.all("pop", i) return end
	if c.plr then B.tell(c.plr, "bonk", why) else c.stun = os.clock() + 1.1 end
	B.all("hit", i, why)
	if by and by.plr and by ~= c then B.count(by.plr, "hit") B.tell(by.plr, "gotcha", c.name) end
end
local function use(i, c)
	local k = c.item
	if not k or c.done then return end
	c.item = nil
	if c.plr then c.plr:SetAttribute("Item", 0) end
	if k == 1 then c.boost = os.clock() + 2 if c.plr then B.tell(c.plr, "turbo", 1.7) end B.all("used", i, 1)
	elseif k == 2 then dropId += 1 drops[dropId] = { s = c.s - 9, x = c.x, by = c, t = os.clock() } B.all("drop", dropId, c.s - 9, c.x)
	elseif k == 3 then
		local best, bd for j, o in pairs(carts) do if o ~= c and not o.done and o.s > c.s and (not bd or o.s < bd) then best, bd = j, o.s end end
		if best then B.all("throw", i, best) task.delay(0.8, function() bonk(best, "tomato", c) end) end
	elseif k == 4 then c.shield = os.clock() + 9 B.all("used", i, 4)
	else B.all("used", i, 5) for j, o in pairs(carts) do if o ~= c and o.s > c.s then bonk(j, "zap", c) end end end
end
function B.on.use(plr) local i, c = slotOf(plr) if c and state == "race" then use(i, c) end end
function B.on.peel(plr, p, id) local i, c = slotOf(plr) local q = drops[id] if c and q and math.abs(q.s - c.s) < 60 then drops[id] = nil B.all("undrop", id) bonk(i, "banana", q.by) end end
local function drive(i, c, dt, t) -- a robot looks ahead and steers round things
	if c.done then return end
	local lead = 0 for _, o in pairs(carts) do if o.plr and not o.done then lead = math.max(lead, o.s) end end
	local top = 88 * c.skill * (t < c.boost and 1.4 or 1) * (lead > 0 and math.clamp(1 + (lead - c.s) / 2600, 0.9, 1.1) or 1)
	if t < c.stun then top = 14 end
	c.v += (top - c.v) * math.min(1, dt * (t < c.stun and 8 or 0.8))
	c.s += c.v * dt
	local now = W:GetServerTimeNow()
	if t > (c.think or 0) then
		c.think = t + 0.25
		c.to += rnd:NextNumber(-2, 2)
		for _, q in ipairs(track.things) do
			local d = q.s - c.s
			if d > 0 and d < 75 then
				local w = D.THINGS[q.k]
				local x = q.k == "car" and D.carX(q, now + d / 85) or q.x
				if w.box or w.boost then if d > 30 and rnd:NextNumber() < 0.3 * c.skill then c.to = x end
				elseif not w.coin and not w.ramp and math.abs(x - c.to) < w.w + 3 then c.to = x + (x > 0 and -1 or 1) * (w.w + rnd:NextNumber(3.5, 7)) end
			end
		end
		c.to = math.clamp(c.to, -18, 18)
		if c.item and rnd:NextNumber() < 0.07 then use(i, c) end
	end
	c.x += math.clamp(c.to - c.x, -24 * dt, 24 * dt)
	for n = c.next or 1, #track.things do
		local q = track.things[n]
		if q.s > c.s + 2 then break end
		c.next = n + 1
		local w = D.THINGS[q.k]
		local x = q.k == "car" and D.carX(q, now) or q.x
		if math.abs(x - c.x) < w.w + 0.6 and c.s - q.s < 12 then if w.box then give(c) elseif w.boost then c.boost = t + 1.2 elseif w.ramp then c.jump = t elseif not w.coin and not w.slip and rnd:NextNumber() < 0.7 then c.stun = t + 0.7 B.all("hit", i, q.k) end end
	end
	for id, q in pairs(drops) do if q.by ~= c and math.abs(q.s - c.s) < 3 and math.abs(q.x - c.x) < 3 then drops[id] = nil B.all("undrop", id) bonk(i, "banana", q.by) end end
	c.y = c.jump and t - c.jump < 1.3 and math.sin((t - c.jump) / 1.3 * math.pi) * 13 or 0
	c.fl = (t < c.boost and 1 or 0) + (t < c.stun and 2 or 0)
	if c.s >= D.LEN then finish(c, i) end
end
task.spawn(function()
	local last, bt = os.clock(), 0
	while true do
		task.wait(0.05)
		local t = os.clock()
		local dt = math.min(0.2, t - last)
		last = t
		if state == "race" then for i, c in pairs(carts) do if c.bot then drive(i, c, dt, t) end end end
		if t > bt and track then
			bt = t + 0.1
			local l = {}
			for i, c in pairs(carts) do if c.done ~= 99 then table.insert(l, { i, math.floor(c.s * 10) / 10, math.floor(c.x * 10) / 10, math.floor(c.y * 10) / 10, c.fl + (t < c.shield and 8 or 0), c.done or 0 }) end end
			B.all("carts", l)
		end
	end
end)
task.spawn(function()
	while true do
		state = "wait" W:SetAttribute("State", "wait")
		newHill()
		local e = os.clock() + D.WAIT
		W:SetAttribute("Ends", W:GetServerTimeNow() + D.WAIT)
		while os.clock() < e or not next(B.people) do task.wait(0.1) if not next(B.people) then e = os.clock() + 7 W:SetAttribute("Ends", W:GetServerTimeNow() + 7) end end
		finished, drops = 0, {}
		for i, c in pairs(carts) do reset(c, i) c.next, c.t, c.to, c.think, c.jump = nil, nil, c.x, nil, nil end
		go = os.clock()
		state = "race" W:SetAttribute("Go", W:GetServerTimeNow()) W:SetAttribute("State", "race")
		B.all("go")
		local slow = nil
		while os.clock() < go + D.MAX do
			task.wait(0.1)
			local n, left = 0, 0
			for _, c in pairs(carts) do if c.plr and c.done ~= 99 then n += 1 if not c.done then left += 1 end end end
			if n == 0 or left == 0 then break end
			if finished >= 3 and not slow then slow = os.clock() + 25 W:SetAttribute("Ends", W:GetServerTimeNow() + 25) B.all("hurry") end
			if slow and os.clock() > slow then break end
		end
		for _, q in ipairs(ranks()) do if not q[2].done then finish(q[2], q[1]) end end
		state = "end" W:SetAttribute("State", "end")
		local l = {} for k, q in ipairs(ranks()) do if k <= 8 then l[k] = q[1] end end
		B.all("over", l)
		task.wait(7)
	end
end)
B.start(D.CFG)

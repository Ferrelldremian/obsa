-- Storm Train: the server drives. It knows the heat, the speed, the storm, what is broken and what is ahead
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, hex, F = Random.new(), Kit.hex, D.FLOOR
local world = Instance.new("Folder")
world.Name = "Train"
local function put(l, cf, solid, parent) return Kit.static(l, cf or CFrame.new(), 1, parent or world, solid ~= false) end
local function wall(x, y, z, w, h, d, parent) local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanQuery, p.Size, p.CFrame, p.Parent = true, 1, false, Vector3.new(w, h, d), CFrame.new(x, y, z), parent or world return p end
---------------------------------------------------------------- the train, wagon by wagon
local function base(m, c, c2) -- floor, rails, wheels' boxes and invisible sides
	put({ { "b", 0, F - 0.5, m, 15, 1, 26, c, 0, 0, 0, "w" }, { "b", 0, F - 1.6, m, 13, 1.4, 25, "2b2f3a" }, { "b", 7.2, F + 1.4, m, 0.6, 0.5, 26, c2 }, { "b", -7.2, F + 1.4, m, 0.6, 0.5, 26, c2 }, { "b", 0, F - 0.4, m - 14, 7, 0.8, 4, "4a4f5c", 0, 0, 0, "m" } })
	for i = -2, 2 do put({ { "b", 7.2, F + 0.6, m + i * 6, 0.6, 1.4, 0.6, c2 }, { "b", -7.2, F + 0.6, m + i * 6, 0.6, 1.4, 0.6, c2 } }) end
	wall(7.8, F + 20, m, 1, 44, 28) wall(-7.8, F + 20, m, 1, 44, 28)
end
base(D.mid(1), "7a4f33", "ffd23f")
put({ -- the engine: cab at the back, boiler, cannon deck in front
	{ "c", 0, F + 3.6, 3.6, 6.4, 9.6, 6.4, "d8322f", math.pi / 2 }, { "c", 0, F + 3.6, 8.6, 6.8, 0.6, 6.8, "ffd23f", math.pi / 2 }, { "c", 0, F + 3.6, 3, 6.7, 0.7, 6.7, "ffd23f", math.pi / 2 }, { "c", 0, F + 8.4, 6, 2, 4.4, 2, "2b2f3a" }, { "c", 0, F + 10.8, 6, 3, 1, 3, "ffd23f" }, { "s", 0, F + 7, 1.6, 2.6, 2.4, 2.6, "ffd23f" },
	{ "b", 0, F + 3.4, -1.4, 7.4, 6.8, 1, "8f2420" }, { "b", 0, F + 2, -2, 3.6, 2.8, 0.6, "2b2f3a" }, { "b", 0, F + 2, -2.35, 2.6, 1.9, 0.2, "ff8a2f", 0, 0, 0, "n" },
	{ "b", 0, F + 11, -7, 15.6, 0.7, 13, "8f2420" }, { "b", 7, F + 5.5, -13, 0.8, 11, 0.8, "8f2420" }, { "b", -7, F + 5.5, -13, 0.8, 11, 0.8, "8f2420" }, { "b", 7, F + 5.5, -1.2, 0.8, 11, 0.8, "8f2420" }, { "b", -7, F + 5.5, -1.2, 0.8, 11, 0.8, "8f2420" },
	{ "b", 5.4, F + 0.5, -9, 1.4, 1, 2, "4a4f5c", 0, 0, 0, "m" }, { "c", -5.4, F + 2.2, -9, 0.5, 4.4, 0.5, "c9a24a" }, { "s", -5.4, F + 4.7, -9, 1.3, 1.3, 1.3, "ffd23f" },
	{ "k", 0, F - 1.4, 15, 9, 6, 4, "2b2f3a", math.pi / 2 }, { "c", 0, F + 1, 11, 4, 1.2, 4, "4a4f5c" },
})
wall(0, F + 10, 13.6, 16, 30, 1) -- nobody falls off the front
base(D.mid(2), "4a3f38", "8f5f2f")
do local m = D.mid(2)
	put({ { "b", 0, F + 1.2, m - 2, 5, 2.4, 11, "2a2628" }, { "s", 0, F + 2, m - 2, 5.6, 5, 11, "1f1c22" }, { "s", 0.7, F + 3.4, m, 3, 3, 4, "34303a" }, { "s", -0.7, F + 3.2, m - 4, 3, 3, 4, "2a2630" } })
end
base(D.mid(3), "8a5f3f", "4bb3ff")
do local m = D.mid(3)
	put({ { "b", 4.6, F + 1, m + 10, 4, 2, 4, "6b4229", 0, 0, 0, "w" }, { "b", -4.4, F + 1.6, m - 2, 3.4, 0.5, 8, "b0764a", 0, 0, 0, "w" }, { "b", -4.4, F + 0.7, m - 5, 2.6, 1.4, 0.6, "8a5a3c" }, { "b", -4.4, F + 0.7, m + 1, 2.6, 1.4, 0.6, "8a5a3c" }, { "b", -4.4, F + 2.2, m - 3, 1, 0.8, 2, "e0302f" }, { "b", 0, F + 11, m, 15.4, 0.6, 26, "2f6fb0" }, { "b", 7, F + 5.4, m + 12, 0.7, 11, 0.7, "2f6fb0" }, { "b", -7, F + 5.4, m + 12, 0.7, 11, 0.7, "2f6fb0" }, { "b", 7, F + 5.4, m - 12, 0.7, 11, 0.7, "2f6fb0" }, { "b", -7, F + 5.4, m - 12, 0.7, 11, 0.7, "2f6fb0" } })
	for i = 0, 5 do put({ { "s", 3.8 + i % 3 * 0.9, F + 2.4 + math.floor(i / 3) * 0.3, m + 9.4 + math.floor(i / 3) * 1.1, 1.2, 1.2, 1.2, "20242e" } }, nil, false) end
end
local extra = {} -- wagons that join later wait far below
local function later(i, build)
	local keep = world
	world = Instance.new("Folder")
	world.Name = "Wagon" .. i
	build(D.mid(i))
	extra[i], world = world, keep
end
later(4, function(m) base(m, "c98a5a", "ff7ab8")
	put({ { "b", 5, F + 1.7, m, 2.4, 3.4, 12, "ff9ac8" }, { "b", 5, F + 3.6, m, 3, 0.4, 12.6, "ffffff" }, { "c", 5, F + 4.1, m + 3, 1.8, 0.6, 1.8, "d99a4a" }, { "c", 5, F + 4.1, m, 1.8, 0.6, 1.8, "d99a4a" }, { "c", 5, F + 4.1, m - 3, 1.8, 0.6, 1.8, "d99a4a" }, { "b", 0, F + 11, m, 15.4, 0.6, 26, "ff7ab8" }, { "b", 0, F + 11.4, m, 15.6, 0.3, 4, "ffffff" }, { "b", 7, F + 5.4, m + 12, 0.7, 11, 0.7, "ffffff" }, { "b", -7, F + 5.4, m + 12, 0.7, 11, 0.7, "ffffff" }, { "b", 7, F + 5.4, m - 12, 0.7, 11, 0.7, "ffffff" }, { "b", -7, F + 5.4, m - 12, 0.7, 11, 0.7, "ffffff" }, { "c", -4.4, F + 1.4, m + 5, 1.8, 0.4, 1.8, "ff5f8a" }, { "c", -4.4, F + 0.7, m + 5, 0.5, 1.4, 0.5, "ffffff" }, { "c", -4.4, F + 1.4, m - 5, 1.8, 0.4, 1.8, "ff5f8a" }, { "c", -4.4, F + 0.7, m - 5, 0.5, 1.4, 0.5, "ffffff" } }) end)
later(5, function(m) base(m, "5f7a8a", "8dff7a")
	put({ { "b", 0, F + 2.4, m - 4, 6, 4.8, 6, "4f9a5a" }, { "b", 0, F + 1.2, m + 1, 5, 0.6, 5, "8dff7a", 0.75 }, { "b", 0, F + 5, m - 4, 7, 0.5, 7, "8dff7a" }, { "c", 0, F + 7, m - 5.5, 0.4, 4, 0.4, "ffffff" }, { "c", 0, F + 8.6, m - 5.2, 1.2, 3, 1.2, "4b8dff", 1.2 } }) end)
later(6, function(m) base(m, "7a5a2f", "ffd23f")
	put({ { "b", 0, F + 1.4, m + 4, 5, 2.8, 4, "6b4229", 0, 0, 0, "w" }, { "s", 0, F + 3, m + 4, 4.6, 2.4, 3.6, "ffd23f" }, { "b", 0, F + 1.4, m - 5, 5, 2.8, 4, "6b4229", 0, 0, 0, "w" }, { "s", 0, F + 3, m - 5, 4.6, 2.4, 3.6, "ffd23f" }, { "b", 0, F + 11, m, 15.4, 0.6, 26, "c9962a" }, { "b", 7, F + 5.4, m + 12, 0.7, 11, 0.7, "ffd23f" }, { "b", -7, F + 5.4, m + 12, 0.7, 11, 0.7, "ffd23f" }, { "b", 7, F + 5.4, m - 12, 0.7, 11, 0.7, "ffd23f" }, { "b", -7, F + 5.4, m - 12, 0.7, 11, 0.7, "ffd23f" } }) end)
local back = wall(0, F + 10, 0, 16, 30, 1) -- the end of the last wagon
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(6, 1, 8), CFrame.new(0, F + 0.6, D.mid(3)) * CFrame.Angles(0, math.pi, 0), 0, world end
B.boardAt(world, CFrame.new(0, F + 11, D.mid(3) + 6), "LONGEST RIDES IN THE WORLD")
world.Parent = workspace
---------------------------------------------------------------- the ride
local W = workspace
local S -- everything about this ride
local function set(k, v) if W:GetAttribute(k) ~= v then W:SetAttribute(k, v) end end
local function crew() local n = 0 for plr in pairs(B.people) do if plr.Parent then n += 1 end end return n end
local function cars(n) S.cars = n set("Cars", n) for i, f in pairs(extra) do f.Parent = i <= n and world or nil end back.CFrame = CFrame.new(0, F + 10, D.mid(n) - 13.6) end
local function news() local l = {} for id, h in pairs(S.bad) do table.insert(l, { id, h.kind, h.slot, h.hits }) end B.all("bad", l) end
local function home(plr) local r = B.body(plr) if r then r.CFrame = CFrame.new(rnd:NextNumber(-2, 2), F + 4, D.mid(3) - 4) * CFrame.Angles(0, math.pi, 0) r.AssemblyLinearVelocity = Vector3.zero end end
local function walk(plr) local p, _, h = B.people[plr], B.body(plr) if p and h then h.WalkSpeed = (20 + B.level(plr, "feet") * 1.2) * (os.clock() < (p.fast or 0) and 1.5 or 1) end end
local function hold(plr, what) local p = B.people[plr] if p then p.hold = what plr:SetAttribute("Hold", what or "") end end
local function fresh()
	S = { dist = 0, heat = 45, hp = 100, gap = 300, stop = 0, pot = 0, bad = {}, id = 0, nextBad = os.clock() + 9, nextRoad = os.clock() + 16, ahead = nil, side = 1, state = "ride", bots = {} }
	cars(3)
	set("Land", 1) set("State", "ride") set("Stop", 0) set("Side", 1)
	B.all("ahead") news()
	for plr in pairs(B.people) do hold(plr) home(plr) end
end
local function hurt(n, why) if S.state ~= "ride" then return end S.hp = math.max(0, S.hp - n) if why then B.all("ouch", why, n) end end
local function gain(n) S.pot += n end
local function trouble(kind)
	local free, used, n = {}, {}, 0
	for _, h in pairs(S.bad) do used[h.slot] = true n += 1 end
	if n >= 4 + S.cars then return end
	for i, q in ipairs(D.SLOTS) do if q[1] <= S.cars and not used[i] and (kind ~= "leak" or q[1] == 1 and i <= 2) then table.insert(free, i) end end
	if #free == 0 then return end
	S.id += 1
	S.bad[S.id] = { kind = kind, slot = free[rnd:NextInteger(1, #free)], hits = D.TROUBLE[kind].hits, at = os.clock() }
	news()
	B.all("trouble", S.id, kind, S.bad[S.id].slot)
end
local function fixed(id, plr)
	local h = S.bad[id]
	S.bad[id] = nil
	gain(6 + S.stop * 2)
	news()
	B.all("fixed", id, h.kind, h.slot, plr)
	if plr then B.earn(plr, 3 + S.stop) B.count(plr, "fix") if h.kind == "crow" then B.count(plr, "crow") end end
end
local function near(plr, x, z, r) local b = B.body(plr) return b and math.abs(b.Position.X - x) < r + 2 and math.abs(b.Position.Z - z) < r + 3 end
local function feed(n) S.heat = math.min(112, S.heat + n) B.all("fed") end
function B.on.use(plr, p, what, id)
	if S.state == "over" or os.clock() < (p.busy or 0) then return end
	p.busy = os.clock() + 0.16
	if what == "bad" then
		local h = type(id) == "number" and S.bad[id]
		local q = h and D.SLOTS[h.slot]
		if not h or not near(plr, q[2], q[3], 7) then return end
		h.hits -= 1 + (h.hits > 1 and B.level(plr, "tools") * 0.5 or 0)
		if h.hits <= 0 then fixed(id, plr) else B.all("hit", id, plr) end
		return
	end
	local q = type(what) == "string" and D.SPOTS[what]
	if not q or not near(plr, q.x, q.z, q.r) or (q.car or 1) > S.cars then return end
	if what == "coal" then hold(plr, "coal")
	elseif what == "fire" and p.hold == "coal" then hold(plr) feed(10 + B.level(plr, "arms") * 0.6) B.count(plr, "coal") B.earn(plr, 1) gain(1)
	elseif what == "balls" then hold(plr, "ball")
	elseif what == "cannon" and p.hold == "ball" then
		hold(plr)
		local a = S.ahead
		if a and a.kind == "rock" then
			S.ahead = nil
			S.nextRoad = os.clock() + rnd:NextNumber(9, 16)
			local n = (18 + S.stop * 8) * (1 + 0.25 * B.level(plr, "boom"))
			gain(n)
			B.earn(plr, 8 + S.stop * 3) B.count(plr, "rock")
			B.all("boom", true, a.at, plr, math.floor(n))
		else B.all("boom", false, nil, plr) end
	elseif what == "lever" then S.side = 3 - S.side set("Side", S.side) B.all("lever", plr)
	elseif what == "whistle" then
		if os.clock() < (S.toot or 0) then return end
		S.toot = os.clock() + 5
		B.all("toot", plr)
		for i, h in pairs(S.bad) do if h.kind == "crow" then fixed(i, plr) end end
	elseif what == "food" then p.fast = os.clock() + 20 + B.level(plr, "pie") * 5 walk(plr) B.tell(plr, "yum", p.fast - os.clock()) task.delay(p.fast - os.clock() + 0.1, walk, plr) end
end
function B.on.home(plr) home(plr) end
local function station()
	S.state = "stop"
	S.stop += 1
	S.ahead = nil
	S.bad = {}
	news() B.all("ahead")
	set("State", "stop") set("Stop", S.stop)
	local pay = math.floor(60 + S.stop * 35 + S.pot)
	for plr in pairs(B.people) do
		local n = B.earn(plr, pay * (1 + 0.15 * B.level(plr, "pay")))
		B.add(plr, "Stations", 1) B.count(plr, "station") B.best(plr, "Best", math.floor(S.dist))
		B.tell(plr, "paid", n, S.stop)
	end
	S.pot = 0
	S.hp = math.min(100, S.hp + 45)
	S.heat = math.max(S.heat, 50)
	local ride = S
	task.wait(4)
	if S ~= ride then return end
	if S.cars < #D.WAGONS then cars(S.cars + 1) B.all("wagon", S.cars) end
	task.wait(9)
	if S ~= ride then return end
	set("Land", D.land(S.stop))
	S.gap = math.min(420, S.gap + 160)
	S.state = "ride"
	S.nextBad, S.nextRoad = os.clock() + 7, os.clock() + 15
	set("State", "ride")
	B.all("go", S.stop)
end
local function over(why)
	S.state = "over"
	set("State", "over")
	for plr in pairs(B.people) do
		local n = B.earn(plr, (S.pot * 0.5 + S.dist * 0.05) * (1 + 0.15 * B.level(plr, "pay")))
		local best = B.best(plr, "Best", math.floor(S.dist))
		B.tell(plr, "over", why, math.floor(S.dist), n, best)
	end
	task.wait(9)
	fresh()
	B.all("again")
end
fresh()
table.insert(B.ready, function(plr)
	plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") task.wait(0.2) hold(plr) walk(plr) B.dressed(plr) end)
	hold(plr) walk(plr) B.dressed(plr)
	local l = {} for id, h in pairs(S.bad) do table.insert(l, { id, h.kind, h.slot, h.hits }) end
	B.tell(plr, "bad", l)
	if S.ahead then B.tell(plr, "ahead", S.ahead.kind, S.ahead.at, S.ahead.want) end
end)
B.bought = function(plr) walk(plr) end
B.dressed = function(plr) -- everybody wears a railway hat
	local _, _, c = B.body(plr)
	local head = c and c:FindFirstChild("Head")
	if not head then return end
	local old = c:FindFirstChild("Cap") if old then old:Destroy() end
	local q = D.CFG.looks[plr:GetAttribute("Look") or 1]
	local f = Instance.new("Folder") f.Name = "Cap"
	local k = math.clamp(head.Size.Y / 1.2, 0.7, 1.6)
	local l = q.tall and { { "c", 0, 0.05, 0, 2.3, 0.18, 2.3, q.c }, { "c", 0, 0.9, 0, 1.5, 1.6, 1.5, q.c }, { "c", 0, 0.35, 0, 1.56, 0.35, 1.56, q.c2 } } or { { "c", 0, 0.2, 0, 1.5, 0.6, 1.5, q.c }, { "c", 0, 0.55, 0, 1.75, 0.28, 1.75, q.c }, { "b", 0, 0.02, -0.75, 1.3, 0.14, 0.8, "20242e" }, { "b", 0, 0.3, -0.74, 0.5, 0.3, 0.1, q.c2 } }
	if q.lamp then table.insert(l, { "s", 0, 0.45, -0.85, 0.5, 0.5, 0.4, "fff6b0", 0, 0, 0, "n" }) end
	Kit.stick(l, head, CFrame.new(0, head.Size.Y * 0.5 - 0.05, 0), k, f)
	f.Parent = c
end
---------------------------------------------------------------- time passes
local last = os.clock()
task.spawn(function()
	while true do
		task.wait(0.1)
		local t = os.clock()
		local dt = math.min(0.4, t - last)
		last = t
		local n = crew()
		if n == 0 then if S.dist > 0 then fresh() end S.nextBad, S.nextRoad = t + 9, t + 16 continue end
		for plr in pairs(B.people) do local r = B.body(plr) if r and (r.Position.Y < F - 3 or math.abs(r.Position.X) > 12) then home(plr) end end
		local bad, wheels = { fire = 0, leak = 0, wheel = 0, crow = 0 }, 0
		for _, h in pairs(S.bad) do bad[h.kind] += 1 end
		if S.state == "ride" then
			local k = 0.75 + 0.25 * math.min(n, 6)
			S.heat = math.max(0, S.heat - dt * (0.9 + S.heat * 0.019 + bad.leak * 0.6) * k)
			if S.heat > 100 then hurt(dt * 3) end
			hurt(dt * bad.fire * 0.75)
			if bad.crow > 0 then S.pot = math.max(0, S.pot * (1 - dt * 0.025 * bad.crow)) end
			local v = D.speed(math.min(100, S.heat), bad.wheel)
			S.v = v
			S.dist += v * dt
			S.pot += v * dt * (0.05 + S.stop * 0.012)
			S.gap = math.min(420, S.gap + (v - D.storm(S.dist)) * dt)
			-- robots fill in for missing friends
			for i = 1, 3 - math.min(3, n) do
				local b = S.bots[i] or { at = t + 4 + i * 3 }
				S.bots[i] = b
				if t > b.at then
					b.at = t + 6.4
					local old for id, h in pairs(S.bad) do if t - h.at > 13 and (not old or h.at < S.bad[old].at) then old = id end end
					if old then fixed(old) else feed(5) end
				end
			end
			if t > S.nextBad then
				S.nextBad = t + math.max(3.2, 12 - S.stop * 0.9) / k * rnd:NextNumber(0.75, 1.25)
				local list = S.stop == 0 and { "fire", "crow", "leak" } or { "fire", "fire", "crow", "leak", "wheel", "wheel" }
				trouble(list[rnd:NextInteger(1, #list)])
			end
			if not S.ahead and t > S.nextRoad and S.dist % D.STOP < D.STOP - D.SEE - 60 then
				S.ahead = { kind = rnd:NextNumber() < 0.6 and "rock" or "fork", at = S.dist + D.SEE, want = rnd:NextInteger(1, 2) }
				B.all("ahead", S.ahead.kind, S.ahead.at, S.ahead.want)
			end
			local a = S.ahead
			if a and S.dist >= a.at then
				S.ahead = nil
				S.nextRoad = t + rnd:NextNumber(9, 17)
				if a.kind == "rock" then B.all("crash", a.at) hurt(22, "CRASH! Shoot the rocks") S.gap -= 30
				elseif a.want == S.side then gain(25 + S.stop * 8) B.all("track", true) for plr in pairs(B.people) do B.count(plr, "lever") end
				else hurt(14, "Wrong track!") S.gap -= 60 B.all("track", false) end
			elseif not a and S.nextRoad < t - 20 then S.nextRoad = t end
			if S.dist >= (S.stop + 1) * D.STOP then S.dist = (S.stop + 1) * D.STOP S.v = 0 task.spawn(station)
			elseif S.gap <= 0 then task.spawn(over, "The storm swallowed the train!")
			elseif S.hp <= 0 then task.spawn(over, "The train fell to pieces!") end
		else S.v = 0 end
		set("Dist", math.floor(S.dist * 10) / 10) set("V", math.floor((S.v or 0) * 10) / 10) set("Heat", math.floor(S.heat)) set("HP", math.ceil(S.hp)) set("Gap", math.floor(S.gap)) set("Pot", math.floor(S.pot)) set("Bots", math.max(0, 3 - n))
	end
end)
if Run:IsStudio() then W:GetAttributeChangedSignal("TestDist"):Connect(function() S.dist = W:GetAttribute("TestDist") S.gap = 300 S.hp = 100 end) W:GetAttributeChangedSignal("TestBad"):Connect(function() trouble(W:GetAttribute("TestBad")) end) end -- for testing in Studio only
B.start(D.CFG)

-- Spot the Human!: robots walk about, people walk among them, and only the server knows who is who
local RS, Players, Run, PS = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService"), game:GetService("PhysicsService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local S = require(Shared:WaitForChild("Arena")).server(B, D)
local rnd, W, FLAT = Random.new(), workspace, Vector3.new(1, 0, 1)
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid) return Kit.static(l, cf or CFrame.new(), 1, world, solid ~= false) end
local X, Z = D.X, D.Z
---------------------------------------------------------------- the factory
put({ { "b", 0, -2, 0, X * 2 + 4, 4, Z * 2 + 4, "aeb8d4" } })
for i = -4, 4 do for j = -3, 3 do if (i + j) % 2 == 0 then put({ { "b", i * 16, 0.02, j * 15, 16, 0.1, 15, "9aa6c8" } }, nil, false) end end end
for _, q in ipairs({ { 0, Z + 1, X * 2 + 4, 2 }, { 0, -Z - 1, X * 2 + 4, 2 }, { X + 1, 0, 2, Z * 2 + 4 }, { -X - 1, 0, 2, Z * 2 + 4 } }) do
	put({ { "b", q[1], 4, q[2], q[3], 8, q[4], "6a78b0" }, { "b", q[1], 8.4, q[2], q[3] + 0.6, 0.8, q[4] + 0.6, "ffd23f" } })
	local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(q[3], 60, q[4]), CFrame.new(q[1], 30, q[2]), world
end
for _, q in ipairs({ { 0, Z + 14, X * 2 + 52, 24 }, { 0, -Z - 14, X * 2 + 52, 24 }, { X + 14, 0, 24, Z * 2 + 4 }, { -X - 14, 0, 24, Z * 2 + 4 } }) do put({ { "b", q[1], D.UP - 1, q[2], q[3], 2, q[4], "f0e4ff" }, { "b", q[1], D.UP / 2 - 3, q[2], q[3] - 6, D.UP + 2, q[4] - 6, "5a5f98" } }) end -- the balcony for people who are watching
for i, b in ipairs(D.BOXES) do -- machines
	local c = ({ "ff8a4b", "4bb3ff", "8dd44a", "ff7ab8", "ffc92f", "a05cff" })[i]
	put({ { "b", b[1], 3, b[2], b[3] * 2, 6, b[4] * 2, c }, { "b", b[1], 6.4, b[2], b[3] * 2 + 0.8, 0.8, b[4] * 2 + 0.8, "f4f6ff" } })
	put({ { "c", b[1] - 2, 8.5, b[2], 2, 4, 2, "8a92a8" }, { "s", b[1] - 2, 11, b[2], 2.4, 2.4, 2.4, "ff4b5f", 0, 0, 0, "n" }, { "t", b[1] + 3, 7.8, b[2], 3.4, 3.4, 1, "5a5f78" }, { "b", b[1], 3.4, b[2] - b[4] - 0.1, b[3], 2.4, 0.3, "20243c" }, { "b", b[1], 3.4, b[2] + b[4] + 0.1, b[3], 2.4, 0.3, "20243c" } }, nil, false)
end
for _, s in ipairs(D.SPOTS) do put({ { "c", s[1], 0.15, s[2], 9, 0.3, 9, "ffe45c" }, { "c", s[1], 0.2, s[2], 7.6, 0.34, 7.6, "3a3f68" }, { "c", s[1], 0.24, s[2], 2, 0.36, 2, "4bd0ff", 0, 0, 0, "n" } }, nil, false) end
for i = -1, 1 do put({ { "b", i * 44, 34, 0, 3, 3, Z * 2 + 60, "5a5f98" }, { "b", i * 44, 31.6, 0, 1.6, 0.6, Z * 2 - 20, "fff6d0", 0, 0, 0, "n" } }, nil, false) end
B.boardAt(world, CFrame.new(0, D.UP + 2, -Z - 24) * CFrame.Angles(0, math.pi, 0), "BEST SPIES IN THE WORLD")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(60, 1, 12), CFrame.new(0, D.UP + 0.6, Z + 12), 0, world end
world.Parent = W
pcall(function() PS:RegisterCollisionGroup("People") PS:CollisionGroupSetCollidable("People", "People", false) end) -- bumping into somebody would give them away
---------------------------------------------------------------- bodies: robots, and people inside robots
local bodies, hunters, cmd, cmdAt, zapId = {}, {}, nil, 0, 0
local function now() return os.clock() end
local function inBox(x, z, m) for _, b in ipairs(D.BOXES) do if math.abs(x - b[1]) < b[3] + m and math.abs(z - b[2]) < b[4] + m then return b end end end
local function anywhere() for _ = 1, 40 do local x, z = rnd:NextNumber(-X + 4, X - 4), rnd:NextNumber(-Z + 4, Z - 4) if not inBox(x, z, 2) then return x, z end end return 0, 0 end
local function where(b) if b.plr then local r = B.body(b.plr) if r then b.x, b.z = r.Position.X, r.Position.Z end end return Vector3.new(b.x, 0, b.z) end
local function balcony(plr) S.put(plr, CFrame.new(rnd:NextNumber(-50, 50), D.UP + 4, (rnd:NextInteger(0, 1) * 2 - 1) * (Z + 12))) end
local function show(plr, role) -- role: hide, hunt or nil. People who hide have no name, level or pet to give them away
	plr:SetAttribute("Role", role)
	local _, h, c = B.body(plr)
	if not c then return end
	h.WalkSpeed = role == "hide" and D.WALK or role == "hunt" and 15 + B.level(plr, "boots") * 0.5 or 20
	h.UseJumpPower = true
	h.JumpPower = role and 0 or 50
	h.DisplayDistanceType = role == "hide" and Enum.HumanoidDisplayDistanceType.None or Enum.HumanoidDisplayDistanceType.Viewer
	for _, p in ipairs(c:GetDescendants()) do if p:IsA("BasePart") then p.CollisionGroup = "People" end end
	local g = c:FindFirstChild("LevelTag", true) if g then g.Enabled = role ~= "hide" end
	local s = B.people[plr] and B.people[plr].s
	plr:SetAttribute("Pet", role == "hide" and 0 or s and s.pet or 0)
	local old = c:FindFirstChild("Gear") if old then old:Destroy() end
	if role == "hunt" then
		local q = D.CFG.looks[plr:GetAttribute("Look") or 1]
		local f = Instance.new("Folder") f.Name = "Gear"
		Kit.stick({ { "c", 0, 0.95, 0, 2.4, 0.3, 2.4, q.c }, { "c", 0, 1.5, 0, 1.7, 1, 1.7, q.c }, { "c", 0, 1.15, 0, 1.8, 0.3, 1.8, q.c2 }, { "s", 0, 2.2, 0, 0.6, 0.6, 0.6, "ff4b5f", 0, 0, 0, "n" } }, c.Head, CFrame.new(), 1, f)
		f.Parent = c
	end
end
local function mine(plr) for _, b in pairs(bodies) do if b.plr == plr then return b end end end
local function hunter(plr) for _, h in ipairs(hunters) do if h.plr == plr then return h end end end
local function people() local n = 0 for _, b in pairs(bodies) do if b.human then n += 1 end end return n end
local function tellHunt(h) if h.plr then B.tell(h.plr, "zaps", h.zaps, h.max) end end
local function job(b) local s = b.job repeat s = rnd:NextInteger(1, #D.SPOTS) until s ~= b.job b.job, b.work = s, 0 if b.plr then B.tell(b.plr, "job", s, b.jobs) end end
local function score() B.all("left", people(), S.caught or 0, S.escaped or 0) end
local function escape(b)
	S.escaped += 1
	b.human = false
	if b.plr then
		local plr = b.plr
		b.plr = nil -- the body walks on as a real robot
		show(plr, nil) balcony(plr)
		B.count(plr, "free") B.count(plr, "live") B.add(plr, "Escapes", 1) B.add(plr, "Points", 5)
		B.tell(plr, "escaped", B.earn(plr, 90 * (1 + 0.15 * B.level(plr, "pay"))))
	end
	b.goal, b.wait = nil, now() + 1
	B.all("news", b.name .. " finished every job and escaped!", "8dff7a")
	score()
end
local function zap(h, b)
	if h.zaps <= 0 or now() < h.zapAt or b.down then return end
	h.zapAt = now() + 1.3
	local at, from = where(b), h.plr and B.body(h.plr) and B.body(h.plr).Position or Vector3.new(h.x, 3, h.z)
	if (at - from * FLAT).Magnitude > D.ZAP + 3 then return end
	h.zaps -= 1
	if b.chip then b.chip = false B.all("zap", from, at, h.c, 2) if b.plr then B.tell(b.plr, "spared") end
	elseif b.human then
		h.zaps = math.min(h.max, h.zaps + 1)
		b.human, b.down = false, true
		S.caught += 1
		B.all("zap", from, at, h.c, 1)
		B.all("news", h.name .. " caught " .. b.name .. "!", "ffb52e")
		if h.plr then B.count(h.plr, "catch") B.add(h.plr, "Caught", 1) B.add(h.plr, "Points", 3) B.tell(h.plr, "caught", b.name, B.earn(h.plr, 45 * (1 + 0.15 * B.level(h.plr, "pay")))) end
		if b.plr then local plr = b.plr b.plr = nil show(plr, nil) balcony(plr) B.tell(plr, "found", h.name) end
		score()
	else b.down = true B.all("zap", from, at, h.c, 0) if h.plr then B.tell(h.plr, "wrong") end end
	if h.zaps < h.max and not h.fill then h.fill = now() + 14 end
	tellHunt(h)
end
function B.on.zap(plr, _, id) local h = hunter(plr) local b = type(id) == "number" and bodies[id] if S.state == "play" and h and b and not h.out then zap(h, b) end end
function B.on.dance(plr) local b = mine(plr) if S.state == "play" and b then b.dance = now() + 2.6 local _, h = B.body(plr) if h then h.WalkSpeed = 0 task.delay(2.6, function() if mine(plr) == b and h.Parent and b.dance <= now() + 0.05 then h.WalkSpeed = D.WALK end end) end end end
---------------------------------------------------------------- how a robot moves (bots that pretend to be people inside robots move nearly the same)
local function around(b, to) -- a point to walk to that doesn't go through a machine
	local at = Vector3.new(b.x, 0, b.z)
	for i = 1, 12 do
		local v = at:Lerp(to, i / 12)
		local q = inBox(v.X, v.Z, 1.4)
		if q then
			local best, bd
			for _, c in ipairs({ { -1, -1 }, { 1, -1 }, { -1, 1 }, { 1, 1 } }) do
				local p = Vector3.new(q[1] + c[1] * (q[3] + 3), 0, q[2] + c[2] * (q[4] + 3))
				local d = (p - at).Magnitude + (p - to).Magnitude
				if (p - at).Magnitude > 1.5 then
					for k = 1, 8 do local u = at:Lerp(p, k / 8) if inBox(u.X, u.Z, 1.2) then d += 400 break end end
					if not bd or d < bd then best, bd = p, d end
				end
			end
			return best or to
		end
	end
	return to
end
local function walk(b, to, speed, dt)
	local via = around(b, to)
	local v = (via - Vector3.new(b.x, 0, b.z)) * FLAT
	local s = speed * dt
	if v.Magnitude <= s then b.x, b.z = via.X, via.Z return via == to end
	v = v.Unit * s
	b.x += v.X b.z += v.Z
end
local function think(b, dt)
	local t = now()
	if b.down then return end
	if cmd and t > cmdAt + b.react and t < cmdAt + b.react + 3 then if cmd == "dance" then b.dance = math.max(b.dance, math.min(t + 0.3, cmdAt + b.react + 3)) end return end
	if t < b.wait or t < b.dance then return end
	if not b.goal then
		if b.human then local s = D.SPOTS[b.job] b.goal = Vector3.new(s[1] + rnd:NextNumber(-3, 3), 0, s[2] + rnd:NextNumber(-3, 3)) b.spot = true
		else b.spot = rnd:NextNumber() < 0.45 if b.spot then local s = D.SPOTS[rnd:NextInteger(1, #D.SPOTS)] b.goal = Vector3.new(s[1] + rnd:NextNumber(-3, 3), 0, s[2] + rnd:NextNumber(-3, 3)) else local x, z = anywhere() b.goal = Vector3.new(x, 0, z) end end
	end
	if walk(b, b.goal, D.WALK, dt) then b.goal = nil b.wait = t + (b.spot and rnd:NextNumber(2.4, 5) or rnd:NextNumber(0.4, 2.6)) end
end
-- strange things that a careful Inspector would notice
local function watch(b, dt)
	local t, at = now(), where(b)
	local v = b.was and (at - b.was).Magnitude / dt or 0
	b.was = at
	b.sus = math.max(0, b.sus - dt * 0.05)
	if cmd and t > cmdAt + 1.25 and t < cmdAt + 2.8 then
		if cmd == "freeze" and v > 2 or cmd == "dance" and t > b.dance then b.sus += dt * 1.3 b.bad = true end
	end
end
local function workAt(b, dt) -- secret jobs: stand on your charging point
	local s = D.SPOTS[b.job]
	local d = (where(b) - Vector3.new(s[1], 0, s[2])).Magnitude
	if d < D.NEAR then
		b.work += dt * (b.plr and 1 + 0.12 * B.level(b.plr, "hack") or 0.8)
		if b.work >= D.WORK then
			b.jobs += 1
			if b.plr then B.count(b.plr, "job") B.add(b.plr, "Points", 1) B.tell(b.plr, "jobdone", b.jobs, B.earn(b.plr, 18 * (1 + 0.15 * B.level(b.plr, "pay")))) end
			if b.jobs >= (W:GetAttribute("Jobs") or D.JOBS) then escape(b) else job(b) end
		end
	else b.work = math.max(0, b.work - dt) end
end
local function hunt(h, dt) -- a bot Inspector: walks around, stares, and zaps whoever acts strangely
	local t = now()
	if not h.prey or h.prey.down or not bodies[h.prey.id] or t > h.think then
		h.think = t + rnd:NextNumber(5, 9)
		local best, bs
		for _, b in pairs(bodies) do if not b.down then local s = b.sus * 4 + rnd:NextNumber(0, 1) - (where(b) - Vector3.new(h.x, 0, h.z)).Magnitude / 160 if not bs or s > bs then best, bs = b, s end end end
		h.prey, h.sure = best, best and (best.sus > 0.4 or rnd:NextNumber() < 0.2)
	end
	if not h.prey then return end
	local at = where(h.prey)
	if (at - Vector3.new(h.x, 0, h.z)).Magnitude > 9 then walk(h, at, 13, dt) elseif h.sure and h.zaps > 0 then zap(h, h.prey) h.prey = nil end
end
---------------------------------------------------------------- rounds
local function tellHunters() local l = {} for i, h in ipairs(hunters) do l[i] = { h.name, h.c, h.plr and h.plr.UserId or 0 } end B.all("hunters", l) end
table.insert(B.ready, function(plr) plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") c:WaitForChild("HumanoidRootPart") task.wait(0.3) local b, h = mine(plr), hunter(plr) if b then b.plr, b.human = nil, false score() elseif h then S.put(plr, CFrame.new(0, 4, 0)) end show(plr, h and S.state == "play" and "hunt" or nil) end) show(plr, nil) end)
table.insert(B.gone, function(plr) local b, h = mine(plr), hunter(plr) if b then b.plr, b.human = nil, false score() end if h then h.plr, h.out = nil, true end end)
function B.on.late(plr, s) if s.asked and now() - s.asked < 3 then return end s.asked = now() tellHunters() score() end
B.start(D.CFG)
S.caught, S.escaped = 0, 0
task.spawn(function() -- everybody's place, robots and people alike, ten times a second
	while true do
		task.wait(0.1)
		local l, t = {}, now()
		for id, b in pairs(bodies) do local v = where(b) table.insert(l, id * 4 + (b.down and 2 or t < b.dance and 1 or 0)) table.insert(l, math.floor(v.X * 10)) table.insert(l, math.floor(v.Z * 10)) end
		local g = {}
		for i, h in ipairs(hunters) do if h.bot then for _, n in ipairs({ i, math.floor(h.x * 10), 0, math.floor(h.z * 10) }) do table.insert(g, n) end end end
		B.all("crowd", l) B.all("pos", g)
	end
end)
local day = D.DAYS[1]
S.quiet = true -- no emojis here: they would give people away
local turns = {} -- who was the Inspector, and when
local played = 0
while true do
	day = D.DAYS[S.pause(D.BREAK, D.DAYS)]
	game:GetService("Lighting").ClockTime = day.clock or 13
	W:SetAttribute("Jobs", day.jobs or D.JOBS)
	played += 1
	bodies, hunters, cmd = {}, {}, nil
	S.caught, S.escaped = 0, 0
	local list = S.ready()
	local inIt = table.clone(list)
	table.sort(list, function(a, b) return (turns[a.UserId] or 0) < (turns[b.UserId] or 0) end)
	local want = math.max(day.hunters and math.min(2, #list - 1) or 1, math.floor(#list / 5))
	if #list == 1 and played % 2 == 0 then want = 0 end -- alone: hide in one round, hunt in the next
	for i = 1, want do
		local plr = table.remove(list, 1)
		if plr then turns[plr.UserId] = played local n = 5 + B.level(plr, "zap") table.insert(hunters, { plr = plr, name = plr.DisplayName, c = D.CFG.looks[plr:GetAttribute("Look") or 1].c, zaps = n, max = n, zapAt = 0 }) end
	end
	for _ = #hunters + 1, day.hunters or 1 do table.insert(hunters, { bot = true, name = "Inspector Bolt", c = "ff4b5f", x = rnd:NextNumber(-20, 20), z = -30, zaps = 6, max = 6, zapAt = now() + 12, think = 0 }) end
	local ids = {} for i = 1, day.bodies or D.BODIES do ids[i] = i end
	for i = #ids, 2, -1 do local j = rnd:NextInteger(1, i) ids[i], ids[j] = ids[j], ids[i] end
	for i, id in ipairs(ids) do
		local x, z = anywhere()
		local plr = list[i]
		local bot = not plr and i <= D.HIDERS and D.BOTS[i]
		local b = { id = id, x = x, z = z, wait = now() + rnd:NextNumber(0, 3), dance = 0, sus = 0, react = rnd:NextNumber(0.2, 0.9), jobs = 0, work = 0, plr = plr, human = plr ~= nil or bot ~= nil and bot ~= false, name = plr and plr.DisplayName or bot and bot[1] or "a robot" }
		bodies[id] = b
		if plr then b.chip = B.level(plr, "chip") > 0 S.put(plr, CFrame.new(x, 4, z)) show(plr, "hide") B.tell(plr, "role", "hide", id) end
		if b.human then job(b) if not plr then b.react = rnd:NextNumber(0.4, 1) b.slip = rnd:NextNumber(0.15, 0.45) end end
	end
	for _, h in ipairs(hunters) do if h.plr then S.put(h.plr, CFrame.new(0, 4, 8)) show(h.plr, "hunt") B.tell(h.plr, "role", "hunt", 0) tellHunt(h) end end
	S.total = people()
	tellHunters() score()
	S.set("play", D.ROUND)
	B.all("start")
	local last, e, nextCmd = now(), now() + D.ROUND, now() + 13
	while now() < e and people() > 0 and next(B.people) do
		task.wait(0.05)
		local t = now()
		local dt = math.max(0.01, math.min(0.2, t - last))
		last = t
		for _, b in pairs(bodies) do
			if not b.plr then think(b, dt) end
			if b.human then watch(b, dt) workAt(b, dt) end
		end
		for _, h in ipairs(hunters) do if h.bot then hunt(h, dt) end if h.fill and t > h.fill then h.fill = nil h.zaps = math.min(h.max, h.zaps + 1) if h.zaps < h.max then h.fill = t + 14 end tellHunt(h) end end
		if cmd and t > cmdAt + 4.2 then
			for _, b in pairs(bodies) do if b.plr and not b.bad then B.count(b.plr, "obey") end end
			cmd = nil
		end
		if t > nextCmd then
			nextCmd = t + rnd:NextNumber(14, 20) * (day.orders or 1)
			cmd, cmdAt = rnd:NextNumber() < 0.5 and "freeze" or "dance", t
			for _, b in pairs(bodies) do b.bad = nil b.react = rnd:NextNumber(0.2, 0.9) + (b.slip and rnd:NextNumber() < b.slip and 1.6 or 0) end -- pretend people are sometimes too slow
			B.all("cmd", cmd)
		end
	end
	S.set("end")
	local hiders, n = people(), math.max(1, S.total)
	for _, b in pairs(bodies) do if b.plr and b.human then local plr = b.plr B.count(plr, "live") B.add(plr, "Points", 2) B.tell(plr, "done", "hide", B.earn(plr, 45 * (1 + 0.15 * B.level(plr, "pay")))) end end
	for _, h in ipairs(hunters) do if h.plr then B.tell(h.plr, "done", "hunt", B.earn(h.plr, (20 + 60 * S.caught / n) * (1 + 0.15 * B.level(h.plr, "pay"))), S.caught, n) end end
	for _, plr in ipairs(inIt) do B.count(plr, "play") end
	local l = {} for id, b in pairs(bodies) do if b.human then table.insert(l, { id, b.name }) end end
	B.all("over", S.caught >= S.escaped + hiders, l, S.caught, n)
	task.wait(7)
	for _, b in pairs(bodies) do b.plr = nil end
	bodies, hunters = {}, {}
	for plr in pairs(B.people) do show(plr, nil) local r = B.body(plr) if r and r.Position.Y < D.UP then balcony(plr) end end
end

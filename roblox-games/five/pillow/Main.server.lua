-- Pillow War: the server flies every pillow, puts people to sleep and counts the points
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local S = require(Shared:WaitForChild("Arena")).server(B, D)
local rnd, W, who, FLAT = Random.new(), workspace, S.who, Vector3.new(1, 0, 1)
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid) return Kit.static(l, cf or CFrame.new(), 1, world, solid ~= false) end
local X, Z = D.X, D.Z
---------------------------------------------------------------- a giant bedroom
put({ { "b", 0, -2, 0, X * 2 + 60, 4, Z * 2 + 70, "d9a066", 0, 0, 0, "w" } })
put({ { "b", 0, 0.05, 0, X * 2 - 30, 0.3, Z * 2 - 8, "8f7fd8", 0, 0, 0, "f" }, { "b", 0, 0.1, 0, X * 2 - 38, 0.32, Z * 2 - 16, "b3a6ec", 0, 0, 0, "f" }, { "c", 0, 0.15, 0, 26, 0.34, 26, "ffd84b", 0, 0, 0, "f" }, { "c", 0, 0.2, 0, 20, 0.36, 20, "fff4d0", 0, 0, 0, "f" } }, nil, false)
for i = -1, 1, 2 do
	local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(X * 2 + 4, 60, 2), CFrame.new(0, 30, i * (Z + 1)), world
	local v = w:Clone() v.Size, v.CFrame, v.Parent = Vector3.new(2, 60, Z * 2 + 4), CFrame.new(i * (X + 1), 30, 0), world
	put({ { "b", 0, D.UP / 2 - 1, i * (Z + 14), X * 2 + 60, D.UP, 20, i == 1 and "a8743f" or "9c6a38", 0, 0, 0, "w" }, { "b", 0, D.UP - 0.4, i * (Z + 14), X * 2 + 62, 1.2, 22, "fff4e0" }, { "b", 0, 44, i * (Z + 34), X * 2 + 80, 100, 4, "7fc4e8" } })
	for k = -3, 3 do put({ { "s", k * 30 + i * 8, 58 + (k % 2) * 14, i * (Z + 31.6), 14, 8, 1, "ffffff" }, { "s", k * 30 + 7 + i * 8, 56 + (k % 2) * 14, i * (Z + 31.6), 10, 6, 1, "ffffff" } }, nil, false) end
end
for i, q in ipairs(D.SIDES) do -- the beds: that's home
	local x = D.bed(i).X
	put({ { "b", x + q.x * 11, 9, 0, 3, 22, 52, "8a5a34", 0, 0, 0, "w" }, { "b", x + q.x * 9, 17, 0, 1.4, 8, 40, q.c } })
	put({ { "b", x, 0.6, 0, 20, 1.2, 46, q.c }, { "b", x - q.x * 2, 0.9, 0, 15, 1.2, 46.6, q.c2 }, { "b", x + q.x * 6, 2.2, 12, 7, 3, 16, "ffffff" }, { "b", x + q.x * 6, 2.2, -12, 7, 3, 16, "ffffff" } })
end
for _, t in ipairs(D.THINGS) do
	if t[6] == "book" then put({ { "b", t[1], 1.2, t[2], t[3] * 2, 2.4, t[4] * 2, "ff5f6f" }, { "b", t[1], 3.5, t[2], t[3] * 2 - 1, 2.2, t[4] * 2 - 0.4, "3fbf7f" }, { "b", t[1], 5.8, t[2], t[3] * 2, 2.4, t[4] * 2, "4b7fff" } })
	else put({ { "b", t[1], t[5] / 2, t[2], t[3] * 2, t[5], t[4] * 2, "ffb84b", 0, 0, 0, "f" }, { "b", t[1], t[5] / 2, t[2], t[3] * 2 + 0.3, 1, t[4] * 2 + 0.3, "ff8a4b" } }) end
end
put({ { "s", 60, 24, -Z - 14, 14, 14, 14, "ff5f6f" }, { "c", 60, 24, -Z - 14, 14.4, 2, 14.4, "ffffff", 0.4 }, { "b", -60, 20, Z + 14, 8, 8, 8, "4bb3ff", 0, 0.4 }, { "b", -50, 20, Z + 16, 8, 8, 8, "ffd23f", 0, -0.3 }, { "b", -55, 28, Z + 15, 8, 8, 8, "ff7ab8", 0, 0.2 } })
B.boardAt(world, CFrame.new(0, D.UP + 2, -Z - 22) * CFrame.Angles(0, math.pi, 0), "BEST THROWERS IN THE WORLD")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(60, 1, 12), CFrame.new(0, D.UP + 0.8, Z + 13), 0, world end
world.Parent = W
---------------------------------------------------------------- players
local night = D.NIGHTS[1]
local points, pillows, pillowId, powers, powerId = { 0, 0 }, {}, 0, {}, 0
local teddy = { at = Vector3.zero } -- by: who carries it
local function now() return os.clock() end
local function hitBox(x, z, m, y) for _, t in ipairs(D.THINGS) do if math.abs(x - t[1]) < t[3] + m and math.abs(z - t[2]) < t[4] + m and (y or 0) < t[5] then return t end end end
local function speed(p) if now() < p.sleep then return 0 end return (p.plr and 20 + B.level(p.plr, "feet") * 0.5 or p.base) * (night.rush or 1) * (now() < p.fast and 1.4 or 1) * (teddy.by == p and 0.78 or 1) end
local function pace(p) if p.plr then local _, h = B.body(p.plr) if h then h.WalkSpeed = speed(p) h.UseJumpPower = true h.JumpPower = now() < p.sleep and 0 or 50 end end end
local function total() B.all("points", points[1], points[2], D.GOAL) end
local function tellTeddy() B.all("teddy", teddy.by and teddy.by.id or 0, teddy.at) end
local function home(p) local b, s = D.bed(p.team), D.SIDES[p.team].x p.x, p.z = b.X - s * 9, rnd:NextNumber(-18, 18) if p.plr then S.put(p.plr, CFrame.lookAt(Vector3.new(p.x, 5, p.z), Vector3.new(0, 5, p.z))) pace(p) end end
local function letGo(p) if teddy.by == p then teddy.by, teddy.free, teddy.at = nil, now() + 0.8, (S.pos(p) or teddy.at) * FLAT tellTeddy() pace(p) end end
local function knock(p, by, dir, far)
	if now() < p.safe or now() < p.sleep then return end
	letGo(p)
	p.sleep = now() + D.NAP * (p.plr and 0.92 ^ B.level(p.plr, "nap") or 1)
	p.safe = p.sleep + 1.6
	p.row = 0
	points[by.team] += 1
	by.hits += 1 by.row += 1
	B.all("hit", by.id, p.id, p.sleep - now())
	total() pace(p)
	if p.plr then B.tell(p.plr, "asleep", by.name, p.sleep - now(), dir * 30 + Vector3.new(0, 20, 0)) else p.vx, p.vz = dir.X * 30, dir.Z * 30 end
	if by.plr then
		B.count(by.plr, "hit") B.add(by.plr, "Hits", 1) if far then B.count(by.plr, "far") end if by.row == 4 then B.count(by.plr, "row") end
		B.tell(by.plr, "scored", p.name, by.row, B.earn(by.plr, (6 + math.min(6, by.row)) * (1 + 0.15 * B.level(by.plr, "pay"))))
	end
	task.delay(p.sleep - now() + 0.05, function() if who[p.id] == p and S.state == "play" then home(p) end end)
end
---------------------------------------------------------------- pillows
local function launch(p, dir)
	local at = S.pos(p)
	if not at then return end
	local big = p.big > 0 or night.big == true
	if p.big > 0 then p.big -= 1 end
	local v = D.SPEED * (p.plr and 1 + 0.04 * B.level(p.plr, "arm") or 0.92)
	local n = (night.triple or now() < p.triple) and 1 or 0
	for i = -n, n do
		local a = i * 0.17
		local d = Vector3.new(dir.X * math.cos(a) - dir.Z * math.sin(a), dir.Y, dir.X * math.sin(a) + dir.Z * math.cos(a))
		pillowId += 1
		local q = { id = pillowId, p = p, from = at, at = at + Vector3.new(0, 3.6, 0) + d * 2, v = d * v + Vector3.new(0, 9, 0), till = now() + 1.6, big = big }
		pillows[q.id] = q
		B.all("fly", q.id, p.id, q.at, q.v, big, p.plr and p.plr:GetAttribute("Look") or 1)
	end
end
local function aim(p, dir) -- a little help: the nearest awake enemy close to where you look
	local at = S.pos(p)
	local best, bd
	for _, q in pairs(who) do
		if q.team ~= p.team and now() > q.safe then
			local v = S.pos(q)
			local d = v and v - at
			if d and d.Magnitude > 1 and d.Magnitude < 75 then local k = (d * FLAT).Unit:Dot(dir) if k > 0.93 then local s = d.Magnitude * (2 - k) if not bd or s < bd then best, bd = d, s end end end
		end
	end
	if not best then return dir end
	local t = best.Magnitude / D.SPEED
	return ((best * FLAT).Unit + Vector3.new(0, math.clamp((best.Y - 1.4 - 9 * t + D.DROP / 2 * t * t) / math.max(6, best.Magnitude), -0.4, 0.6), 0))
end
function B.on.throw(plr, _, v)
	local p = S.me(plr)
	if S.state ~= "play" or not p or typeof(v) ~= "Vector3" or v.Magnitude ~= v.Magnitude or now() < p.sleep or now() < p.next then return end
	v *= FLAT
	if v.Magnitude < 0.1 or not B.body(plr) then return end
	p.next = now() + 0.8 / (night.rush or 1) * 0.93 ^ B.level(plr, "rate") - 0.08
	launch(p, aim(p, v.Unit))
end
local function flyAll(dt)
	for id, q in pairs(pillows) do
		local a = q.at
		q.v -= Vector3.new(0, D.DROP * dt, 0)
		q.at += q.v * dt
		local done = now() > q.till or q.at.Y < 0.4 or math.abs(q.at.X) > X or math.abs(q.at.Z) > Z
		local r = q.big and 6 or D.REACH
		for k = 1, 3 do
			local m = a:Lerp(q.at, k / 3)
			if not done and hitBox(m.X, m.Z, 0.4, m.Y) then done = true end
			if not done then for _, p in pairs(who) do if p.team ~= q.p.team then local v = S.pos(p) if v and (v + Vector3.new(0, 3, 0) - m).Magnitude < r and now() > p.safe and now() > p.sleep then knock(p, q.p, (q.v * FLAT).Unit, (v - q.from).Magnitude > 45) if not q.big then done = true break end end end end end
			if done then break end
		end
		if done then pillows[id] = nil B.all("land", id, q.at) end
	end
end
---------------------------------------------------------------- power-ups
local function drop() local x, z repeat x, z = rnd:NextNumber(-X + 26, X - 26), rnd:NextNumber(-Z + 5, Z - 5) until not hitBox(x, z, 3) powerId += 1 local q = { id = powerId, k = ({ "big", "triple", "cocoa" })[rnd:NextInteger(1, 3)], at = Vector3.new(x, 0, z) } powers[q.id] = q B.all("power", q.id, q.k, q.at) end
local function take(p, q)
	powers[q.id] = nil
	B.all("took", q.id)
	if q.k == "big" then p.big = 3 elseif q.k == "triple" then p.triple = now() + 8 else p.fast = now() + 7 pace(p) task.delay(7.05, pace, p) end
	if p.plr then B.count(p.plr, "power") B.tell(p.plr, "have", q.k) end
end
---------------------------------------------------------------- bots
local function see(a, b) for i = 1, 9 do local m = a:Lerp(b, i / 10) if hitBox(m.X, m.Z, 0.3) then return false end end return true end
local function think(p, dt)
	local t = now()
	local drag = math.min(1, dt * 5)
	p.vx, p.vz = p.vx * (1 - drag), p.vz * (1 - drag)
	local go = Vector3.zero
	if t > p.sleep then
		local at = Vector3.new(p.x, 0, p.z)
		if t > p.turn then
			p.turn = t + rnd:NextNumber(0.7, 1.8)
			p.prey = nil
			local bd for _, q in pairs(who) do if q.team ~= p.team and t > q.safe then local v = S.pos(q) if v then local d = (v - at).Magnitude + rnd:NextNumber(0, 24) - (teddy.by == q and 30 or 0) if not bd or d < bd then p.prey, bd = q, d end end end end
			local r = rnd:NextNumber()
			if teddy.by == p then p.goal = D.bed(p.team)
			elseif not teddy.by and r < p.nerve * 0.5 then p.goal = teddy.at
			else
				local v = p.prey and S.pos(p.prey)
				for _, q in pairs(powers) do if (q.at - at).Magnitude < 26 and r < 0.8 then v = nil p.goal = q.at end end
				if v then local away = (at - v) * FLAT away = away.Magnitude > 0.1 and away.Unit or Vector3.new(1, 0, 0) p.goal = v * FLAT + away * p.keep + Vector3.new(rnd:NextNumber(-14, 14), 0, rnd:NextNumber(-14, 14)) end
			end
			if p.goal then p.goal = Vector3.new(math.clamp(p.goal.X, -X + 4, X - 4), 0, math.clamp(p.goal.Z, -Z + 3, Z - 3)) end
		end
		if p.goal then local d = p.goal - at if d.Magnitude > 1.5 then go = d.Unit end end
		if t > p.next and p.prey and t > p.prey.safe and teddy.by ~= p then
			local v = S.pos(p.prey)
			local d = v and v - at
			if d and d.Magnitude < 58 and d.Magnitude > 1 and see(at, v) then
				p.next = t + (p.rate + rnd:NextNumber(0, 0.9)) / (night.rush or 1)
				local dir = aim(p, (d * FLAT).Unit)
				local off = rnd:NextNumber(-1, 1) * p.miss
				launch(p, Vector3.new(dir.X - dir.Z * off, dir.Y, dir.Z + dir.X * off))
			end
		end
	end
	local s = speed(p)
	local nx, nz = p.x + (go.X * s + p.vx) * dt, p.z + (go.Z * s + p.vz) * dt
	if hitBox(nx, nz, 1.3) then -- slide along it, round the nearest corner
		if not hitBox(nx, p.z, 1.3) then nz = p.z + (go.Z >= 0 and 0 or 0) elseif not hitBox(p.x, nz, 1.3) then nx = p.x else nx, nz = p.x, p.z end
		if math.abs(nx - p.x) + math.abs(nz - p.z) < s * dt * 0.3 then p.goal = Vector3.new(p.x, 0, p.z) + Vector3.new(rnd:NextNumber(-16, 16), 0, rnd:NextNumber(-16, 16)) p.turn = t + 0.5 end
	end
	p.x, p.z = math.clamp(nx, -X + 2, X - 2), math.clamp(nz, -Z + 2, Z - 2)
end
---------------------------------------------------------------- one step
local function step(dt)
	local t = now()
	for _, p in pairs(who) do
		if p.bot then think(p, dt) end
		local at = S.pos(p)
		if at and p.plr and at.Y < -14 then home(p) at = nil end
		if at and t > p.sleep then
			for _, q in pairs(powers) do if ((q.at - at) * FLAT).Magnitude < 4.5 then take(p, q) break end end
			if not teddy.by and t > (teddy.free or 0) and ((teddy.at - at) * FLAT).Magnitude < 4 then teddy.by = p tellTeddy() pace(p) B.all("news", p.name .. " has the teddy!", D.SIDES[p.team].c) end
			if teddy.by == p and math.abs(at.X - D.bed(p.team).X) < 10 and math.abs(at.Z) < 23 then
				teddy.by, teddy.at, teddy.free = nil, Vector3.zero, t + 6
				points[p.team] += night.teddy or D.TEDDY
				p.hits += 2
				tellTeddy() total() pace(p)
				B.all("news", D.SIDES[p.team].n .. " put the teddy to bed! +" .. (night.teddy or D.TEDDY), D.SIDES[p.team].c)
				if p.plr then B.count(p.plr, "teddy") B.add(p.plr, "Teddies", 1) B.tell(p.plr, "teddyhome", B.earn(p.plr, 60 * (1 + 0.15 * B.level(p.plr, "pay")))) end
			end
		end
	end
	flyAll(dt)
end
---------------------------------------------------------------- rounds
local function count(team) local n, bots = 0, 0 for _, p in pairs(who) do if p.team == team then if p.bot then bots += 1 else n += 1 end end end return n, bots end
local function cap(plr, team) -- a nightcap and a vest in the team's colour, so everybody sees who is who
	local _, _, c = B.body(plr)
	if not c or not c:FindFirstChild("Head") then return end
	local old = c:FindFirstChild("Team") if old then old:Destroy() end
	local q = D.SIDES[team]
	if not q then return end
	local f = Instance.new("Folder") f.Name = "Team"
	Kit.stick({ { "c", 0, 0.62, 0, 1.7, 0.5, 1.7, "ffffff" }, { "k", 0.1, 1.6, 0.1, 1.5, 1.8, 1.5, q.c, 0.1, 0, -0.25 }, { "s", 0.65, 2.5, 0.25, 0.6, 0.6, 0.6, "ffffff" } }, c.Head, CFrame.new(), 1, f)
	Kit.stick({ { "b", 0, 0, 0, 2.2, 1.5, 1.25, q.c } }, c.HumanoidRootPart, CFrame.new(), 1, f)
	f.Parent = c
end
local function enter(plr, team, i)
	local id = S.free()
	local p = { id = id, team = team, plr = plr, bot = plr == nil, name = plr and plr.DisplayName or D.BOTS[i], c = D.SIDES[team].c, sleep = 0, safe = now() + 2, next = now() + 2, fast = 0, triple = 0, big = 0, hits = 0, row = 0, vx = 0, vz = 0, turn = 0, x = 0, z = 0, base = rnd:NextNumber(15, 18.5), nerve = rnd:NextNumber(0.2, 0.9), keep = rnd:NextNumber(14, 34), rate = rnd:NextNumber(1.5, 2.6), miss = rnd:NextNumber(0.05, 0.22) }
	who[id] = p
	if plr then plr:SetAttribute("Me", id) plr:SetAttribute("Side", team) cap(plr, team) end
	home(p)
	return p
end
local function balcony(plr) S.put(plr, CFrame.new(rnd:NextNumber(-50, 50), D.UP + 5, Z + 13)) local _, h = B.body(plr) if h then h.WalkSpeed = 20 h.JumpPower = 50 end plr:SetAttribute("Side", 0) cap(plr, 0) end
table.insert(B.ready, function(plr)
	plr:SetAttribute("Me", 0) plr:SetAttribute("Side", 0)
	plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") c:WaitForChild("HumanoidRootPart") task.wait(0.3) local p = S.me(plr) if p and S.state == "play" then c:WaitForChild("Head") cap(plr, p.team) home(p) end end)
	if S.state == "play" and not S.me(plr) and B.body(plr) then -- join the smaller team, a bot goes home
		local a, b = count(1), count(2)
		local team = a <= b and 1 or 2
		for id, p in pairs(who) do if p.bot and p.team == team then letGo(p) who[id] = nil break end end
		enter(plr, team)
	end
	S.name()
end)
table.insert(B.gone, function(plr) local p = S.me(plr) if p then letGo(p) p.plr, p.bot, p.name = nil, true, D.BOTS[(p.id - 1) % #D.BOTS + 1] if S.state == "play" then home(p) end S.name() end end)
function B.on.late(plr, s) if s.asked and now() - s.asked < 3 then return end s.asked = now() S.name() B.tell(plr, "points", points[1], points[2], D.GOAL) B.tell(plr, "teddy", teddy.by and teddy.by.id or 0, teddy.at) for _, q in pairs(powers) do B.tell(plr, "power", q.id, q.k, q.at) end end
B.start(D.CFG)
task.spawn(function() while true do task.wait(0.1) B.all("pos", S.places()) end end)
while true do
	night = D.NIGHTS[S.pause(D.BREAK, D.NIGHTS)]
	W:SetAttribute("Teddy", night.teddy or D.TEDDY)
	for id in pairs(who) do who[id] = nil end
	for _, q in pairs(powers) do B.all("took", q.id) end
	points, pillows, powers, teddy = { 0, 0 }, {}, {}, { at = Vector3.zero }
	local list = S.ready()
	for i = #list, 2, -1 do local j = rnd:NextInteger(1, i) list[i], list[j] = list[j], list[i] end -- new teams every round
	S.state = "play"
	for i, plr in ipairs(list) do enter(plr, i % 2 + 1) end
	for team = 1, 2 do for i = count(team) + 1, math.max(D.TEAM, math.ceil(#list / 2)) do enter(nil, team, (team - 1) * 5 + (i - 1) % 5 + 1) end end
	S.name() total() tellTeddy()
	S.set("play", D.ROUND)
	B.all("start")
	local last, gift, e = now(), now() + 6, now() + D.ROUND
	while now() < e and next(B.people) and points[1] < D.GOAL and points[2] < D.GOAL do
		task.wait(0.05)
		local t = now()
		step(math.min(0.15, t - last))
		last = t
		if t > gift then gift = t + rnd:NextNumber(6, 10) local k = 0 for _ in pairs(powers) do k += 1 end if k < 4 then drop() end end
	end
	S.set("end")
	local win = points[1] == points[2] and 0 or points[1] > points[2] and 1 or 2
	local best for _, p in pairs(who) do if not best or p.hits > best.hits then best = p end end
	for _, p in pairs(who) do
		if p.plr and B.people[p.plr] then
			local c = B.earn(p.plr, (25 + p.hits * 4 + (p.team == win and 70 or 0) + (p == best and 40 or 0)) * (1 + 0.15 * B.level(p.plr, "pay")))
			B.count(p.plr, "play") if p.team == win then B.count(p.plr, "win") B.add(p.plr, "Wins", 1) end
			B.tell(p.plr, "done", win == 0 and 0 or p.team == win and 1 or 2, p.hits, c)
		end
	end
	B.all("over", win, best and best.name or "Nobody", best and best.hits or 0)
	task.wait(6)
	for _, p in pairs(who) do if p.plr then balcony(p.plr) end end
	for id in pairs(who) do who[id] = nil end
end

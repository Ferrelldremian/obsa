-- Colour Clash: the server knows who owns every tile, fills the loops and hands out the prizes
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, W, N, H = Random.new(), workspace, D.N, D.HALF
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid) return Kit.static(l, cf or CFrame.new(), 1, world, solid ~= false) end
---------------------------------------------------------------- a giant sheet of paper on a desk
local paper = put({ { "b", 0, -2, 0, H * 2 + 6, 4, H * 2 + 6, "d3d8e6" } }):GetChildren()[1]
local desk = put({ { "b", 0, -9, 0, 620, 10, 620, "b07a4a", 0, 0, 0, "w" } }):GetChildren()[1]
local played, twist = 0, D.ROUNDS[1]
for i = 0, 3 do local a = i * math.pi / 2 local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanQuery, p.Size, p.CFrame, p.Parent = true, 1, false, Vector3.new(H * 2 + 8, 60, 2), CFrame.Angles(0, a, 0) * CFrame.new(0, 28, H + 1), world put({ { "b", 0, 0.8, H + 2, H * 2 + 8, 2.4, 2.4, "ffd23f" } }, CFrame.Angles(0, a, 0)) end
local pens = { "ff5f6f", "4bb3ff", "8dd44a", "ffb52e", "b06bff", "ff8ac4" }
for i, c in ipairs(pens) do -- pencils and paint pots around the paper
	local x = -150 + i * 44
	put({ { "c", x, 3, 176, 12, 90, 12, c, math.pi / 2, 0.1 * i }, { "k", x + 1, 3, 226, 11, 18, 11, "f0d0a0", math.pi / 2 } }, nil, false)
	put({ { "c", x, 12, -190, 30, 32, 30, "e8ecf4" }, { "c", x, 28, -190, 32, 2, 32, "c9ccd8" }, { "c", x, 28.6, -190, 27, 2, 27, c }, { "b", x + 8, 18, -174.6, 6, 20, 1, c } }, nil, false)
end
put({ { "b", 190, 6, 0, 46, 22, 90, "ff8ac4", 0, 0.1 }, { "b", 190, 6, 34, 47, 23, 24, "4bb3ff", 0, 0.1 }, { "b", -192, 1, 0, 24, 6, 240, "ffe08a", 0, 0.04 } }, nil, false)
for i = 0, 22 do put({ { "b", -183, 4.2, -112 + i * 10, i % 5 == 0 and 14 or 8, 0.4, 0.8, "5a4a2f", 0, 0.04 } }, nil, false) end
B.boardAt(world, CFrame.new(0, 4, -H - 14) * CFrame.Angles(0, math.pi, 0), "BIGGEST PAINTINGS IN THE WORLD")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(60, 1, 60), CFrame.new(0, 0.6, 0), 0, world end
world.Parent = W
---------------------------------------------------------------- the floor
local own, line = table.create(N * N, 0), table.create(N * N, 0) -- who owns a tile, whose unfinished line is on it
local who = {} -- number -> painter { id, plr | bot, tiles, line = {}, out }
local state = "break"
local dirty = {}
local function mark(c) dirty[c] = true end
local function flush() local l = {} for c in pairs(dirty) do table.insert(l, c * 1024 + own[c] * 32 + line[c]) end if #l > 0 then dirty = {} B.all("tiles", l) end end
local function set(c, id) local o = own[c] if o == id then return false end if who[o] then who[o].tiles -= 1 end own[c] = id if who[id] then who[id].tiles += 1 end mark(c) return true end
local function wipeLine(p) for _, c in ipairs(p.line) do if line[c] == p.id then line[c] = 0 mark(c) end end p.line = {} end
local function disc(p, c0, r) local a, b, n = (c0 - 1) % N, (c0 - 1) // N, 0 for y = math.max(0, b - r), math.min(N - 1, b + r) do for x = math.max(0, a - r), math.min(N - 1, a + r) do if (x - a) ^ 2 + (y - b) ^ 2 <= (r + 0.4) ^ 2 then local c = y * N + x + 1 if set(c, p.id) then n += 1 end end end end return n end
local function names() local l = {} for id, p in pairs(who) do l[id] = { p.name, p.c, p.c2, p.plr and p.plr.UserId or 0 } end B.all("who", l) end
local function pos(p) if p.plr then local r = B.body(p.plr) return r and r.Position end return Vector3.new(p.x, 3, p.z) end
local function speed(p) return (p.plr and 22 + B.level(p.plr, "feet") * 0.7 or 21.5) * (twist.fast or 1) * (os.clock() < p.fast and 1.45 or 1) * (os.clock() < (p.slow or 0) and 0.55 or 1) end
local function pace(p, after) -- set the walking speed now, and again when a power-up is over
	local _, h = B.body(p.plr)
	if not h then return end
	h.WalkSpeed = speed(p)
	task.delay(after + 0.1, function() if h.Parent and who[p.id] == p and not p.dead then h.WalkSpeed = speed(p) end end)
end
local function place(p) -- a free corner of paper and a little land to begin with
	local best, bd
	for _ = 1, 24 do
		local c = D.cell(rnd:NextNumber(-H + 24, H - 24), rnd:NextNumber(-H + 24, H - 24))
		local at, d = D.at(c), 1e9
		for _, q in pairs(who) do if q ~= p and not q.dead then local v = pos(q) if v then d = math.min(d, (v - at).Magnitude) end end end
		if own[c] ~= 0 then d -= 60 end
		if not bd or d > bd then best, bd = c, d end
	end
	p.line, p.out, p.dead, p.fast, p.slow, p.safe = {}, false, false, 0, 0, os.clock() + 2.5
	local at = D.at(best)
	if p.plr then
		local r, h = B.body(p.plr)
		if r then r.CFrame = CFrame.new(at + Vector3.new(0, 4, 0)) r.AssemblyLinearVelocity = Vector3.zero h.WalkSpeed = speed(p) end
	else p.x, p.z, p.goal, p.plan = at.X, at.Z, nil, nil end
	disc(p, best, 2 + (twist.start or 0) + (p.plr and B.level(p.plr, "home") // 2 or 0))
	p.last = best
end
local king = 0 -- who is in front
local function lose(p, by) -- somebody crossed the line
	if p.dead or os.clock() < p.safe then return end
	local t = os.clock()
	if p.plr and (p.lives or 0) > 0 then p.lives -= 1 p.safe = t + 2 wipeLine(p) p.out = false B.tell(p.plr, "saved") return end
	wipeLine(p)
	p.dead = true
	for c = 1, N * N do if own[c] == p.id then own[c] = by and by.id or 0 mark(c) if by then by.tiles += 1 end end end
	p.tiles = 0
	local at = pos(p) or Vector3.zero
	B.all("splat", p.id, at, by and by.id or 0)
	if by and by.plr then local crown = p.id == king local n = B.earn(by.plr, 15 * (twist.snip or 1) * (crown and 4 or 1)) B.count(by.plr, "cut") B.tell(by.plr, "cut", p.name, n, crown) end
	if p.id == king then king = 0 end
	if p.plr then B.tell(p.plr, "lost", by and by.name or nil) local _, h = B.body(p.plr) if h then h.WalkSpeed = 0 end end
	task.delay(2.2, function() if who[p.id] == p and state == "play" then place(p) end end)
end
local seen = table.create(N * N, 0)
local stamp = 0
local function close(p) -- home again: fill everything the line goes around
	stamp += 1
	local before = p.tiles
	for _, c in ipairs(p.line) do if line[c] == p.id then line[c] = 0 mark(c) end set(c, p.id) end
	p.line = {}
	local stack = {}
	local function push(c) if own[c] ~= p.id and seen[c] ~= stamp then seen[c] = stamp table.insert(stack, c) end end
	for i = 0, N - 1 do push(i + 1) push((N - 1) * N + i + 1) push(i * N + 1) push(i * N + N) end
	while #stack > 0 do
		local c = table.remove(stack)
		local x = (c - 1) % N
		if x > 0 then push(c - 1) end if x < N - 1 then push(c + 1) end if c > N then push(c - N) end if c <= N * (N - 1) then push(c + N) end
	end
	for c = 1, N * N do if own[c] ~= p.id and seen[c] ~= stamp then set(c, p.id) end end
	local got = p.tiles - before
	if got > 0 then
		B.all("filled", p.id, got)
		if p.plr then
			B.count(p.plr, "tiles", got) if got >= 80 then B.count(p.plr, "big") end
			local n = B.earn(p.plr, got * 0.12 * (twist.pay or 1) * (1 + 0.15 * B.level(p.plr, "pay")))
			B.tell(p.plr, "got", got, n)
		end
	end
end
---------------------------------------------------------------- power-ups lie on the paper
local powers, powerId = {}, 0
local function drop() powerId += 1 local kinds = twist.bombs and { "bomb" } or { "bomb", "bomb", "shoes", "star", "roller", "ice" } local q = { id = powerId, k = kinds[rnd:NextInteger(1, #kinds)], at = D.at(rnd:NextInteger(1, N * N)) } powers[q.id] = q B.all("power", q.id, q.k, q.at) end
local function take(p, q)
	powers[q.id] = nil
	B.all("took", q.id, p.id)
	local more = p.plr and 1 + 0.15 * B.level(p.plr, "luck") or 1
	if q.k == "bomb" then
		local c = D.cell(q.at.X, q.at.Z)
		local n = disc(p, c, 4 + (p.plr and B.level(p.plr, "bomb") or 0))
		B.all("boom", q.at, p.id, 4 + (p.plr and B.level(p.plr, "bomb") or 0))
		if p.plr then B.count(p.plr, "tiles", n) end
	elseif q.k == "shoes" then p.fast = os.clock() + 7 * more if p.plr then pace(p, 7 * more) end
	elseif q.k == "roller" then -- two long stripes that cross where you stand
		local c, far, n = D.cell(q.at.X, q.at.Z), 13 + (p.plr and B.level(p.plr, "bomb") or 0), 0
		local x0, z0 = (c - 1) % N, (c - 1) // N
		for i = -far, far do
			if x0 + i >= 0 and x0 + i < N and set(z0 * N + x0 + i + 1, p.id) then n += 1 end
			if z0 + i >= 0 and z0 + i < N and set((z0 + i) * N + x0 + 1, p.id) then n += 1 end
		end
		B.all("roll", q.at, p.id, far)
		if p.plr then B.count(p.plr, "tiles", n) end
	elseif q.k == "ice" then
		local t = os.clock()
		for _, o in pairs(who) do if o ~= p and not o.dead and t > o.safe then
			o.slow = t + 4 * more
			if o.plr then pace(o, 4 * more) B.tell(o.plr, "iced", p.name) end
		end end
		B.all("ice", q.at)
	else p.safe = os.clock() + 9 * more end
	if p.plr then B.count(p.plr, "power") B.tell(p.plr, "have", q.k, (q.k == "star" and 9 or q.k == "ice" and 4 or 7) * more) end
end
---------------------------------------------------------------- one step of one painter
local function step(p)
	if p.dead then return end
	local at = pos(p)
	if not at then return end
	local c = D.cell(at.X, at.Z)
	if not c then return end
	for _, q in pairs(powers) do if (q.at - at * Vector3.new(1, 0, 1)).Magnitude < 5 then take(p, q) end end
	if c == p.last and not (p.out and line[c] == 0) then return end
	-- walk tile by tile so that fast feet leave no holes
	local a, b = D.at(p.last or c), D.at(c)
	local steps = math.max(math.abs(a.X - b.X), math.abs(a.Z - b.Z)) / D.CELL
	if steps > 8 then steps = 0 end
	for i = 1, math.max(1, steps) do
		local v = steps == 0 and b or a:Lerp(b, i / steps)
		local k = D.cell(v.X, v.Z) or c
		local l = line[k]
		if l ~= 0 and l ~= p.id and who[l] then lose(who[l], p) end
		if own[k] == p.id then if p.out then p.out = false close(p) end
		else p.out = true if line[k] ~= p.id then if line[k] ~= 0 then line[k] = 0 end line[k] = p.id table.insert(p.line, k) mark(k) end end
	end
	p.last = c
end
local function think(p, dt) -- how a bot paints: out, along, and home again; now and then it hunts
	if p.dead then return end
	local at = Vector3.new(p.x, 0, p.z)
	if not p.plan or #p.plan == 0 then
		if p.out then -- straight home to the nearest own tile
			local best, bd for _ = 1, 60 do local c = rnd:NextInteger(1, N * N) if own[c] == p.id then local d = (D.at(c) - at).Magnitude if not bd or d < bd then best, bd = c, d end end end
			if not best then for c = 1, N * N do if own[c] == p.id then best = c break end end end
			p.plan = { best and D.at(best) or Vector3.zero }
		else
			local hunt
			if rnd:NextNumber() < p.nerve * 0.45 then for _, q in pairs(who) do if q ~= p and not q.dead and #q.line > 5 then local v = D.at(q.line[rnd:NextInteger(1, #q.line)]) if (v - at).Magnitude < 55 and (not hunt or rnd:NextNumber() < 0.4) then hunt = v end end end end
			local f = rnd:NextInteger(0, 3) * math.pi / 2
			local s = rnd:NextInteger(0, 1) * 2 - 1
			local a, b = rnd:NextInteger(5, 8 + math.floor(p.nerve * 8)) * D.CELL, rnd:NextInteger(4, 7 + math.floor(p.nerve * 6)) * D.CELL
			local d1, d2 = Vector3.new(math.cos(f), 0, math.sin(f)), Vector3.new(-math.sin(f) * s, 0, math.cos(f) * s)
			local function inside(v) return Vector3.new(math.clamp(v.X, -H + 3, H - 3), 0, math.clamp(v.Z, -H + 3, H - 3)) end
			p.plan = hunt and { hunt, inside(at) } or { inside(at + d1 * a), inside(at + d1 * a + d2 * b), inside(at + d2 * b), inside(at) }
			for _, q in pairs(powers) do if (q.at - at).Magnitude < 40 and rnd:NextNumber() < 0.6 then p.plan = { q.at, inside(at) } break end end
		end
	end
	local g = p.plan[1]
	local v = (g - at) * Vector3.new(1, 0, 1)
	local s = speed(p) * dt
	if v.Magnitude <= s + 0.5 then p.x, p.z = g.X, g.Z table.remove(p.plan, 1) else v = v.Unit * s p.x += v.X p.z += v.Z end
end
---------------------------------------------------------------- rounds
local function shares() local l = {} for id, p in pairs(who) do table.insert(l, { id, p.tiles }) end table.sort(l, function(a, b) return a[2] > b[2] end) return l end
local function newId() for i = 1, 31 do if not who[i] then return i end end end
local function enter(plr)
	local q = D.CFG.looks[plr:GetAttribute("Look") or 1]
	local c, c2 = q.c, q.c2
	for _, p in pairs(who) do if p.c == c then c, c2 = c2, c end end
	local id = newId()
	if not id then return end
	local p = { id = id, plr = plr, name = plr.DisplayName, c = c, c2 = c2, tiles = 0, line = {}, fast = 0, safe = 0, lives = B.level(plr, "shield") }
	who[id] = p
	plr:SetAttribute("Me", id)
	return p
end
local function me(plr) for _, p in pairs(who) do if p.plr == plr then return p end end end
table.insert(B.ready, function(plr)
	plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") c:WaitForChild("HumanoidRootPart") task.wait(0.2) local p = me(plr) if p and state == "play" then wipeLine(p) place(p) end end)
	if state == "play" and not me(plr) then
		for id, p in pairs(who) do if p.bot then wipeLine(p) for c = 1, N * N do if own[c] == id then own[c] = 0 mark(c) end end who[id] = nil break end end -- a bot makes room
		local p = enter(plr) if p then place(p) end
	end
	names()
end)
table.insert(B.gone, function(plr) local p = me(plr) if p then wipeLine(p) for c = 1, N * N do if own[c] == p.id then own[c] = 0 mark(c) end end who[p.id] = nil names() end end)
function B.on.floor(plr, p) if p.asked and os.clock() - p.asked < 3 then return end p.asked = os.clock() local l = {} for c = 1, N * N do if own[c] ~= 0 or line[c] ~= 0 then table.insert(l, c * 1024 + own[c] * 32 + line[c]) end end B.tell(plr, "tiles", l, true) for _, q in pairs(powers) do B.tell(plr, "power", q.id, q.k, q.at) end names() end
task.spawn(function()
	local last, bt, st, pt = os.clock(), 0, 0, 0
	while true do
		task.wait(0.05)
		local t = os.clock()
		local dt = math.min(0.2, t - last)
		last = t
		if state == "play" then
			for _, p in pairs(who) do if p.bot then think(p, dt) end step(p) end
			for _, p in pairs(who) do if p.plr and not p.dead then local r = B.body(p.plr) if r and r.Position.Y < -20 then place(p) end end end
			if t > pt then pt = t + ((twist.bombs or twist.party) and rnd:NextNumber(1, 2.2) or rnd:NextNumber(5, 9)) local n = 0 for _ in pairs(powers) do n += 1 end if n < ((twist.bombs or twist.party) and 14 or 6) then drop() end end
		end
		if t > bt then bt = t + 0.1 local l = {} for id, p in pairs(who) do if p.bot and not p.dead then table.insert(l, { id, math.floor(p.x * 10) / 10, math.floor(p.z * 10) / 10 }) end end B.all("bots", l) flush() end
		if t > st then st = t + 0.6 local l = shares() king = state == "play" and l[1] and l[1][2] >= D.KING and l[1][1] or 0 B.all("score", l, king) local s = {} for id, p in pairs(who) do if t < p.safe and state == "play" then table.insert(s, id) end end B.all("safe", s) end
	end
end)
task.spawn(function()
	while true do
		state = "break" W:SetAttribute("State", "break")
		local e = os.clock() + D.BREAK
		W:SetAttribute("Ends", W:GetServerTimeNow() + D.BREAK)
		while os.clock() < e or not next(B.people) do task.wait(0.2) if not next(B.people) then e = os.clock() + 4 W:SetAttribute("Ends", W:GetServerTimeNow() + 4) end end
		who, powers = {}, {}
		for c = 1, N * N do own[c], line[c] = 0, 0 end
		dirty = {}
		B.all("clear")
		played += 1
		local sheet = D.PAPERS[(played - 1) % #D.PAPERS + 1]
		paper.Color, desk.Color = Kit.hex(sheet.c), Kit.hex(sheet.desk)
		local k = played % 2 == 1 and 1 or rnd:NextInteger(2, #D.ROUNDS) -- every second round is a special one
		twist = D.ROUNDS[k]
		local n = 0
		for plr in pairs(B.people) do if B.body(plr) then enter(plr) n += 1 end end
		local used = {} for _, p in pairs(who) do used[p.c] = true end
		for i = 1, math.max(0, D.CROWD - n) do local q = D.BOTS[(i - 1) % #D.BOTS + 1] local id = newId() who[id] = { id = id, bot = true, name = q[1], c = q[2], c2 = q[2], tiles = 0, line = {}, fast = 0, safe = 0, nerve = rnd:NextNumber(0.1, 0.9) } end
		names()
		for _, p in pairs(who) do place(p) end
		flush()
		state = "play" W:SetAttribute("State", "play") W:SetAttribute("Ends", W:GetServerTimeNow() + D.ROUND)
		B.all("start", k)
		for _ = 1, (twist.bombs or twist.party) and 10 or 3 do drop() end
		e = os.clock() + D.ROUND
		while os.clock() < e and next(B.people) do task.wait(0.1) end
		state = "end" W:SetAttribute("State", "end")
		local l = shares()
		for place_, q in ipairs(l) do
			local p = who[q[1]]
			if p and p.plr and B.people[p.plr] then
				local pc = q[2] / (N * N) * 100
				local win = place_ == 1
				local c = B.earn(p.plr, (20 + pc * 6 * (twist.pay or 1) + (win and 80 or math.max(0, 40 - place_ * 8))) * (1 + 0.15 * B.level(p.plr, "pay")))
				B.count(p.plr, "play") if win then B.count(p.plr, "win") B.add(p.plr, "Wins", 1) end
				local rec = B.best(p.plr, "Best", q[2])
				B.tell(p.plr, "done", place_, math.floor(pc * 10) / 10, c, rec)
			end
		end
		B.all("over", l[1] and who[l[1][1]] and who[l[1][1]].name or "Nobody", l[1] and l[1][1] or 0)
		for _, p in pairs(who) do if p.plr then local _, h = B.body(p.plr) if h then h.WalkSpeed = 22 end end end
		task.wait(5)
	end
end)
if Run:IsStudio() then W:GetAttributeChangedSignal("TestCut"):Connect(function() for _, p in pairs(who) do if p.plr then lose(p, nil) end end end) end -- for testing in Studio only
B.start(D.CFG)

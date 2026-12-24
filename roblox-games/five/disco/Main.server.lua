-- Disco Drop: the server mixes the colours, calls one, and drops the rest of the floor
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local S = require(Shared:WaitForChild("Arena")).server(B, D)
local rnd, W, who, FLAT = Random.new(), workspace, S.who, Vector3.new(1, 0, 1)
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid) return Kit.static(l, cf or CFrame.new(), 1, world, solid ~= false) end
---------------------------------------------------------------- the club
put({ { "b", 0, -1, 0, 300, 2, 300, "2a1f4a" } }, nil, false)
for i = 0, 3 do
	local cf = CFrame.Angles(0, i * math.pi / 2, 0)
	put({ { "b", 0, 50, 120, 244, 160, 4, i % 2 == 0 and "3a2a66" or "33255c" } }, cf)
	for k = -4, 4 do put({ { "b", k * 25, 74, 117.4, 3, 90, 0.6, ({ "ff3f8f", "4bd0ff", "ffd92f", "8dff7a" })[(k + i) % 4 + 1], 0, 0, 0, "n" } }, cf, false) end
	put({ { "b", 0, D.UP + 3, D.HALF + 26, D.HALF * 2 + 72, 3, 20, "5a3fa0" }, { "b", 0, D.UP + 4.7, D.HALF + 17, D.HALF * 2 + 54, 0.6, 1.4, "ff7ad0", 0, 0, 0, "n" } }, cf)
	local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(D.HALF * 2 + 40, 30, 1.4), cf * CFrame.new(0, D.UP + 18, D.HALF + 16), world
	put({ { "b", 88, D.UP + 16, 88, 14, 26, 12, "1f1838" }, { "c", 85, D.UP + 22, 83, 8, 1, 8, "4a4070", math.pi / 2, 0, -0.8 }, { "c", 85, D.UP + 11, 83, 10, 1, 10, "4a4070", math.pi / 2, 0, -0.8 } }, cf, false)
end
put({ { "c", 0, 122, 0, 1, 26, 1, "c9ccd8" }, { "s", 0, 104, 0, 18, 18, 18, "e8f0ff", 0, 0, 0, "m" } }, nil, false)
for i = 1, 40 do local a, b = i * 2.4, math.acos(1 - 2 * i / 41) put({ { "b", math.sin(b) * math.cos(a) * 9, 104 + math.cos(b) * 9, math.sin(b) * math.sin(a) * 9, 1.6, 1.6, 1.6, ({ "ff7ad0", "4bd0ff", "ffe45c", "ffffff" })[i % 4 + 1], a, b, 0, "n" } }, nil, false) end
B.boardAt(world, CFrame.new(0, D.UP + 6, -D.HALF - 35) * CFrame.Angles(0, math.pi, 0), "MOST DROPS SURVIVED")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(60, 1, 12), CFrame.new(0, D.UP + 5.2, D.HALF + 27), 0, world end
local tiles = {}
for c = 1, D.N * D.N do
	local at = D.at(c)
	local p = Instance.new("Part") p.Anchored, p.Size, p.Material, p.TopSurface, p.CFrame, p.Name, p.Parent = true, Vector3.new(D.CELL - 0.2, 3, D.CELL - 0.2), Enum.Material.SmoothPlastic, Enum.SurfaceType.Smooth, CFrame.new(at.X, D.UP - 1.5, at.Z), "T" .. c, world
	tiles[c] = { p = p, up = true, k = 1 }
end
world.Parent = W
---------------------------------------------------------------- dancers
local mode, call, phase, turn, deadline = D.MODES[1], 0, "wait", 0, 0
local function now() return os.clock() end
local function count() local n = 0 for _, p in pairs(who) do if not p.out then n += 1 end end return n end
local function under(v) local c = D.cell(v.X, v.Z) return c and tiles[c].up and tiles[c] or nil end
local function pace(p) if p.plr then local _, h = B.body(p.plr) if h then h.WalkSpeed = (20 + B.level(p.plr, "feet") * 0.5) * (mode.fast or 1) h.UseJumpPower = true h.JumpPower = 50 + B.level(p.plr, "jump") * 3 end end end
local function balcony(plr) local a = rnd:NextInteger(0, 3) * math.pi / 2 local at = CFrame.Angles(0, a, 0) * CFrame.new(rnd:NextNumber(-40, 40), D.UP + 8, D.HALF + 27) local h = S.put(plr, CFrame.lookAt(at.Position, Vector3.new(0, D.UP + 8, 0))) if h then h.WalkSpeed = 20 h.JumpPower = 50 end end
local function out(p)
	if p.out then return end
	p.place = count() p.out = true
	B.all("fell", p.id, S.pos(p) or Vector3.zero)
	if p.plr then B.best(p.plr, "Best", turn - 1) balcony(p.plr) B.tell(p.plr, "outof", p.place, turn - 1) end
end
function B.on.shove(plr)
	local p, t = S.me(plr), now()
	if S.state ~= "play" or not p or p.out or t < p.shoveAt then return end
	p.shoveAt = t + 2.4
	local at, best, bd = S.pos(p), nil, nil
	if not at then return end
	for _, q in pairs(who) do if q ~= p and not q.out and t > q.safe then local v = S.pos(q) local d = v and (v - at).Magnitude if d and d < D.SHOVE and (not bd or d < bd) then best, bd = q, d end end end
	if not best then return end
	local d = (S.pos(best) - at) * FLAT d = d.Magnitude > 0.1 and d.Unit or Vector3.new(1, 0, 0)
	best.safe = t + 2.6
	if best.plr then B.tell(best.plr, "knock", (d * 42 + Vector3.new(0, 20, 0)) * 0.9 ^ B.level(best.plr, "grip")) else best.vx, best.vz = d.X * 36, d.Z * 36 end
	B.count(plr, "shove") B.earn(plr, 2)
	B.all("shoved", p.id, best.id)
end
function B.on.dance(plr) local p = S.me(plr) if S.state == "play" and p and not p.out and now() > (p.danceAt or 0) then p.danceAt = now() + 3 local v = S.pos(p) local q = v and under(v) if phase == "call" and q and q.k == call then B.count(plr, "dance") B.earn(plr, 2) end B.all("dances", p.id) end end
---------------------------------------------------------------- the floor
local function show(hide) for _, q in ipairs(tiles) do q.p.Color = hide and Kit.hex("5a5478") or Kit.hex(D.COL[q.k].c) end end
local function mix()
	local n = math.min(#D.COL, 4 + turn // 3)
	for _, q in ipairs(tiles) do q.up = true q.p.CanCollide, q.p.Transparency = true, 0 q.k = rnd:NextInteger(1, n) end
	call = rnd:NextInteger(1, n)
	local want, have = mode.few and math.max(2, 5 - turn // 4) or math.max(4, 13 - turn), {}
	for c, q in ipairs(tiles) do if q.k == call then table.insert(have, c) end end
	while #have > want do local q = tiles[table.remove(have, rnd:NextInteger(1, #have))] repeat q.k = rnd:NextInteger(1, n) until q.k ~= call end
	while #have < math.min(want, mode.few and want or 4) do local c = rnd:NextInteger(1, #tiles) if tiles[c].k ~= call then tiles[c].k = call table.insert(have, c) end end
	show(false)
end
local function pickSpot(p) -- where a bot runs: the nearest right tile, unless it gets confused
	local at, best, bd = Vector3.new(p.x, 0, p.z), nil, nil
	local wrong = rnd:NextNumber() < p.muddle + turn * 0.011 + (mode.memory and 0.05 or 0) + (mode.trick and 0.04 or 0)
	for c, q in ipairs(tiles) do if (q.k == call) ~= wrong then local v = D.at(c) local d = (v - at).Magnitude + rnd:NextNumber(0, wrong and 60 or 9) if not bd or d < bd then best, bd = v, d end end end
	p.goal = best and best + Vector3.new(rnd:NextNumber(-3.4, 3.4), 0, rnd:NextNumber(-3.4, 3.4))
end
local function think(p, dt)
	local t = now()
	local at = Vector3.new(p.x, p.y, p.z)
	if p.y < D.UP - 0.1 or not under(at) then p.vy -= 120 * dt p.y += p.vy * dt else p.y, p.vy = D.UP, 0 end
	local drag = math.min(1, dt * (mode.fast and 2.4 or 5))
	p.vx, p.vz = p.vx * (1 - drag), p.vz * (1 - drag)
	local go = Vector3.zero
	if p.y > D.UP - 1 then
		if phase == "call" and t > p.react then if p.seen ~= turn then p.seen = turn pickSpot(p) end
		elseif phase ~= "call" and t > p.turn and phase ~= "drop" then p.turn = t + rnd:NextNumber(0.5, 1.6) p.goal = Vector3.new(rnd:NextNumber(-D.HALF + 6, D.HALF - 6), 0, rnd:NextNumber(-D.HALF + 6, D.HALF - 6)) end
		if p.goal and phase ~= "drop" then local d = (p.goal - at) * FLAT if d.Magnitude > 1 then go = d.Unit end end
	end
	local s = p.base * (mode.fast or 1)
	p.x = math.clamp(p.x + (go.X * s + p.vx) * dt, -D.HALF - 6, D.HALF + 6)
	p.z = math.clamp(p.z + (go.Z * s + p.vz) * dt, -D.HALF - 6, D.HALF + 6)
end
local function step(dt)
	for _, p in pairs(who) do
		if not p.out then
			if p.bot then think(p, dt) elseif not B.body(p.plr) then out(p) end
			local v = not p.out and S.pos(p)
			if v and v.Y < D.UP - 18 then
				if p.plr and p.wings > 0 then
					p.wings -= 1
					local c = 41 for i, q in ipairs(tiles) do if q.up then c = i if q.k == call then break end end end
					S.put(p.plr, CFrame.new(D.at(c) + Vector3.new(0, D.UP + 6, 0))) B.tell(p.plr, "wings")
				else out(p) end
			end
		end
	end
end
---------------------------------------------------------------- rounds
local function enter(plr, bot) local id = S.free() local p = { id = id, plr = plr, bot = plr == nil, name = plr and plr.DisplayName or bot[1], c = plr and D.CFG.looks[plr:GetAttribute("Look") or 1].c or bot[2], shoveAt = 0, safe = 0, wings = plr and B.level(plr, "wings") or 0, x = 0, y = D.UP, z = 0, vx = 0, vy = 0, vz = 0, turn = 0, react = 0, base = rnd:NextNumber(17, 20.5), slow = rnd:NextNumber(0.25, 0.95), muddle = rnd:NextNumber(0, 0.05) } who[id] = p if plr then plr:SetAttribute("Me", id) end return p end
table.insert(B.ready, function(plr) plr:SetAttribute("Me", 0) S.name() end)
table.insert(B.gone, function(plr) local p = S.me(plr) if p then p.place, p.out, p.plr = count(), true, nil S.name() end end)
function B.on.late(plr, s) if s.asked and now() - s.asked < 3 then return end s.asked = now() S.name() local l = {} for id, p in pairs(who) do if p.out then table.insert(l, id) end end B.tell(plr, "outs", l) end
for c, q in ipairs(tiles) do q.k = c % #D.COL + 1 end show(false)
B.start(D.CFG)
task.spawn(function() while true do task.wait(0.1) B.all("pos", S.places()) end end)
local function run(secs) -- keep everything moving for a while
	local last, e = now(), now() + secs
	while now() < e and next(B.people) do task.wait(0.05) local t = now() step(math.min(0.1, t - last)) last = t end
end
while true do
	mode = D.MODES[S.pause(D.BREAK, D.MODES)]
	for id in pairs(who) do who[id] = nil end
	turn, phase = 0, "wait"
	for c, q in ipairs(tiles) do q.up, q.p.CanCollide, q.p.Transparency, q.k = true, true, 0, c % #D.COL + 1 end show(false)
	local list = S.ready()
	for _, plr in ipairs(list) do enter(plr) end
	for i = 1, D.CROWD - #list do enter(nil, D.BOTS[i]) end
	local n, i = count(), 0
	for _, p in pairs(who) do i += 1 local a = i / n * 6.283 local x, z = math.cos(a) * 26, math.sin(a) * 26 if p.plr then S.put(p.plr, CFrame.lookAt(Vector3.new(x, D.UP + 4, z), Vector3.new(0, D.UP + 4, 0))) pace(p) else p.x, p.z = x, z end end
	S.name()
	S.set("play", 0)
	W:SetAttribute("Call", 0)
	B.all("start", mode.n, mode.d)
	run(3)
	while count() > 1 and next(B.people) and turn < 40 do
		turn += 1
		mix()
		W:SetAttribute("Turn", turn)
		phase = "look" W:SetAttribute("Call", 0)
		run(mode.memory and 2.6 or 1.1) -- look at the floor first
		local secs = D.time(turn) + (mode.few and 0.8 or 0) + (mode.memory and 0.6 or 0)
		phase, deadline = "call", now() + secs
		if mode.memory then show(true) end
		local lie = call if mode.trick then repeat lie = rnd:NextInteger(1, #D.COL) until lie ~= call end
		for _, p in pairs(who) do p.react = now() + p.slow * math.min(1, secs / 3) end
		W:SetAttribute("Call", call)
		B.all("call", call, lie, secs)
		-- who only just makes it?
		local late = {}
		run(math.max(0, secs - 0.5))
		for _, p in pairs(who) do if p.plr and not p.out then local v = S.pos(p) local q = v and under(v) late[p] = not (q and q.k == call) end end
		run(math.min(0.5, secs))
		phase = "drop"
		show(false)
		for _, q in ipairs(tiles) do if q.k ~= call then q.up = false q.p.CanCollide, q.p.Transparency = false, 1 end end
		B.all("drop", call)
		run(2.1)
		for _, p in pairs(who) do if p.plr and not p.out then B.count(p.plr, "safe") if late[p] then B.count(p.plr, "last") end if turn == 10 then B.count(p.plr, "ten") end B.earn(p.plr, (3 + turn * 0.5) * (1 + 0.15 * B.level(p.plr, "pay"))) B.best(p.plr, "Best", turn) end end
		B.all("safe", turn, count())
	end
	local win, tie for _, p in pairs(who) do if not p.out then if win then tie = true end win = win or p end end
	if not win then for _, p in pairs(who) do if p.place and (not win or p.place < win.place) then win = p end end end
	S.set("end") W:SetAttribute("Call", 0)
	for _, q in ipairs(tiles) do q.up = true q.p.CanCollide, q.p.Transparency = true, 0 end
	phase = "wait"
	for _, p in pairs(who) do
		if p.plr and B.people[p.plr] then
			local place = (p == win or not p.out) and 1 or p.place or 2
			local c = B.earn(p.plr, (22 + (n - place) * 6 + (place == 1 and 90 or 0)) * (1 + 0.15 * B.level(p.plr, "pay")))
			B.count(p.plr, "play") if place == 1 then B.count(p.plr, "win") B.add(p.plr, "Wins", 1) S.win(p.plr) end
			B.tell(p.plr, "done", place, c)
		end
	end
	B.all("over", win and win.name or "Nobody", win and win.id or 0)
	run(5)
	for _, p in pairs(who) do if p.plr and not p.out then balcony(p.plr) end p.out = true end
end

-- Goo Tag: the server knows who is goo, who touched whom and who has the soap
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local S = require(Shared:WaitForChild("Arena")).server(B, D)
local rnd, W, who, FLAT = Random.new(), workspace, nil, Vector3.new(1, 0, 1)
local world, arena = Instance.new("Folder"), nil
world.Name = "World"
local function put(l, cf, solid, to) return Kit.static(l, cf or CFrame.new(), 1, to or world, solid ~= false) end
---------------------------------------------------------------- the stands around the arena
local floor = put({ { "c", 0, -2, 0, D.R * 2, 4, D.R * 2, "8ddc6a" } }):GetChildren()[1]
put({ { "c", 0, -26, 0, 420, 40, 420, "5a6fb8" } })
local rims = {}
for i = 0, 39 do
	local cf = CFrame.Angles(0, i * math.pi / 20, 0)
	table.insert(rims, put({ { "b", 0, 1.6, D.R + 0.6, 12.2, 3.2, 1.6, "ffb52e" } }, cf):GetChildren()[1])
	local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(12.6, 60, 1.4), cf * CFrame.new(0, 30, D.R + 0.6), world
	put({ { "b", 0, D.UP - 1, D.R + 18, 17.2, 2, 24, i % 2 == 0 and "ff7a8a" or "fff4e0" }, { "b", 0, D.UP / 2 - 7, D.R + 7, 14.4, D.UP + 14, 2, "6a4fc0" }, { "b", 0, D.UP + 2, D.R + 30, 19, 6, 1.5, "6a4fc0" }, { "c", 0, D.UP + 9, D.R + 30, 0.5, 10, 0.5, "ffffff" }, { "b", 1.8, D.UP + 12.5, D.R + 30, 3.4, 2.4, 0.2, ({ "ffd23f", "4bd0ff", "8dff7a", "ff8ac4" })[i % 4 + 1], 0, 0, 0, "f" } }, cf)
end
B.boardAt(world, CFrame.new(0, D.UP + 6, -D.R - 32) * CFrame.Angles(0, math.pi, 0), "CLEANEST PEOPLE IN THE WORLD")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(40, 1, 12), CFrame.new(0, D.UP + 0.6, D.R + 18), 0, world end
world.Parent = W
local ART = {
	tree = { { "c", 0, 5, 0, 5, 10, 5, "9a6a42" }, { "s", 0, 13, 0, 15, 12, 15, "4fb85a" }, { "s", 4, 17, 2, 9, 8, 9, "6ad06f" }, { "s", 3, 12, -6.4, 1.6, 1.6, 1.6, "ff5f6f" }, { "s", -5, 14, -5, 1.6, 1.6, 1.6, "ff5f6f" } },
	hay = { { "c", 0, 4, 0, 9, 9, 9, "f0c04b", math.pi / 2, 0.6 }, { "c", 0, 4, 0, 6, 9.3, 6, "d8a030", math.pi / 2, 0.6 }, { "c", 0, 4, 0, 3, 9.5, 3, "f0c04b", math.pi / 2, 0.6 } },
	barn = { { "b", 0, 6, 0, 17, 12, 15, "d8453f" }, { "b", 4.6, 14, 0, 11, 1.2, 17, "6a4a5a", 0, 0, -0.6 }, { "b", -4.6, 14, 0, 11, 1.2, 17, "6a4a5a", 0, 0, 0.6 }, { "b", 0, 4, -7.6, 7, 8, 0.4, "fff4e0" }, { "b", 0, 4, -7.8, 0.6, 9, 0.3, "d8453f", 0, 0, 0.7 }, { "b", 0, 4, -7.8, 0.6, 9, 0.3, "d8453f", 0, 0, -0.7 } },
	tank = { { "c", 0, 1, 0, 11, 2, 11, "4b5f9a" }, { "c", 0, 7, 0, 9, 10, 9, "6ae03f", 0, 0, 0, "l" }, { "c", 0, 13, 0, 11, 2, 11, "4b5f9a" }, { "s", 1, 6, -1, 3, 3, 3, "b0ff8a" }, { "s", -1.6, 9, 1, 2, 2, 2, "b0ff8a" } },
	crate = { { "b", 0, 4, 0, 8, 8, 8, "c98a4a", 0, 0.4, 0, "w" }, { "b", 0, 4, 0, 8.4, 1, 8.4, "8a5a34", 0, 0.4 }, { "b", 1, 9.6, 0, 5, 3.4, 5, "e0a860", 0, 1, 0, "w" } },
}
local map, played = D.PLACES[1], 0
local function build(m)
	map = m
	if arena then arena:Destroy() end
	arena = Instance.new("Folder") arena.Name = "Things"
	floor.Color = Kit.hex(m.floor)
	for i, r in ipairs(rims) do r.Color = i % 2 == 0 and Kit.hex(m.rim) or Kit.hex("ffffff") end
	for _, t in ipairs(m.things) do
		put(ART[t[4]], CFrame.new(t[1], 0, t[2]), false, arena)
		local w = Instance.new("Part") w.Shape, w.Anchored, w.Transparency, w.Size, w.CFrame, w.Parent = Enum.PartType.Cylinder, true, 1, Vector3.new(40, t[3] * 2, t[3] * 2), CFrame.new(t[1], 20, t[2]) * CFrame.Angles(0, 0, math.pi / 2), arena -- one smooth thing to bump into
	end
	arena.Parent = W
end
build(map)
---------------------------------------------------------------- players
local monsters = 1 -- one alone is quick; the more there are, the slower they get, or the round is over in no time
local soaps, soapId, ends = {}, 0, 0
local function now() return os.clock() end
local function clean() local n = 0 for _, p in pairs(who) do if not p.goo and not p.out then n += 1 end end return n end
local function speed(p)
	local t, v = now(), nil
	if t < p.stuck then return 0 end
	if p.goo then v = ((p.plr and 20.3 + B.level(p.plr, "goo") * 0.5 or p.base) + math.max(-1.7, 1.9 - 0.62 * (monsters - 1))) * (map.rush or 1) * (t > ends - 20 and 1.1 or 1) else v = p.plr and 20.5 + B.level(p.plr, "feet") * 0.45 or p.base end
	return v * (t < p.dash and 2.3 or 1)
end
local function pace(p) if p.plr then local _, h = B.body(p.plr) if h then h.WalkSpeed = speed(p) end end end
local function inside(x, z)
	local d = math.sqrt(x * x + z * z)
	if d > D.R - 2 then x, z = x / d * (D.R - 2), z / d * (D.R - 2) end
	for _, t in ipairs(map.things) do local a, b = x - t[1], z - t[2] local m, r = math.sqrt(a * a + b * b), t[3] + 1.3 if m < r then if m < 0.05 then a, b, m = 1, 0, 1 end x, z = t[1] + a / m * r, t[2] + b / m * r end end
	return x, z
end
local function spot() for _ = 1, 40 do local a, r = rnd:NextNumber(0, 6.283), rnd:NextNumber(14, D.R - 8) local x, z = math.cos(a) * r, math.sin(a) * r local u, v = inside(x, z) if u == x and v == z then return x, z end end return 0, D.R - 8 end
local function stands(plr) local a = rnd:NextNumber(0, 6.283) local h = S.put(plr, CFrame.lookAt(Vector3.new(math.cos(a) * (D.R + 14), D.UP + 4, math.sin(a) * (D.R + 14)), Vector3.new(0, D.UP + 4, 0))) if h then h.WalkSpeed = 20 end end
local function dress(p) -- a raincoat when you're clean, slime all over when you're not
	if not p.plr then return end
	local _, _, c = B.body(p.plr)
	if not c or not c:FindFirstChild("Head") then return end
	local old = c:FindFirstChild("Coat") if old then old:Destroy() end
	local f = Instance.new("Folder") f.Name = "Coat"
	if p.goo then
		Kit.stick({ { "s", 0, 0.1, 0, 3.2, 3, 2.4, D.GOO }, { "s", 1.3, -1, 0.2, 1.2, 1.8, 1.2, "8dff5f" }, { "s", -1.2, -1.3, -0.2, 1, 2.2, 1, "8dff5f" }, { "s", 0.7, 0.9, -0.9, 0.9, 0.9, 0.6, "c0ff9a" } }, c.HumanoidRootPart, CFrame.new(), 1, f)
		Kit.stick({ { "s", 0, 0.5, 0.1, 1.9, 1.3, 1.8, D.GOO }, { "s", 0.6, -0.1, 0.3, 0.6, 1.3, 0.7, "8dff5f" }, { "s", -0.7, 0, 0, 0.5, 1.1, 0.6, "8dff5f" } }, c.Head, CFrame.new(), 1, f)
	else
		local q = D.CFG.looks[p.plr:GetAttribute("Look") or 1]
		Kit.stick({ { "b", 0, -0.1, 0, 2.2, 2.4, 1.3, q.c }, { "b", 0, -0.1, -0.68, 0.2, 2.2, 0.1, q.c2 } }, c.HumanoidRootPart, CFrame.new(), 1, f)
		Kit.stick({ { "c", 0, 0.5, 0, 2.2, 0.2, 2.2, q.c }, { "s", 0, 0.6, 0, 1.5, 1.2, 1.5, q.c } }, c.Head, CFrame.new(), 1, f)
	end
	f.Parent = c
end
local function goos() local l = {} for id, p in pairs(who) do if p.goo then table.insert(l, id) end end monsters = math.max(1, #l) for _, p in pairs(who) do if p.goo then pace(p) end end B.all("goos", l) end
local function infect(p, by)
	p.goo, p.soap, p.stuck, p.gooAt = true, nil, now() + (by and 2.6 or 0), now()
	p.c = D.GOO
	dress(p) S.name() goos() pace(p) task.delay(2.65, pace, p)
	B.all("gooed", p.id, by and by.id or 0)
	if p.plr then B.tell(p.plr, "youare", true, by and by.name or nil) end
	if by and by.plr then B.count(by.plr, "goo") B.add(by.plr, "Gooed", 1) by.hits += 1 B.tell(by.plr, "got", p.name, B.earn(by.plr, 14 * (1 + 0.15 * B.level(by.plr, "pay")))) end
end
local function wash(p, by)
	p.goo, p.safe, p.stuck = false, now() + 3, now() + 0.4
	p.c = p.c0
	dress(p) S.name() goos() pace(p) task.delay(0.45, pace, p)
	if p.plr then B.tell(p.plr, "youare", false, by.name) end
end
local function drop() soapId += 1 local x, z = spot() local q = { id = soapId, at = Vector3.new(x, 0, z) } soaps[q.id] = q B.all("soap", q.id, q.at) end
local function useSoap(p)
	if not p.soap or p.goo or p.out then return end
	local at = S.pos(p)
	if not at then return end
	p.soap = nil
	local r, n = D.SOAP + (p.plr and B.level(p.plr, "soap") * 1.2 or 0), 0
	local left = 0 for _, q in pairs(who) do if q.goo then left += 1 end end
	for _, q in pairs(who) do if q.goo and left > 1 and now() > q.gooAt + 1.5 then local v = S.pos(q) if v and (v - at).Magnitude < r then wash(q, p) n += 1 left -= 1 end end end -- one monster always stays
	for _, q in pairs(who) do if q.goo then local v = S.pos(q) if v and (v - at).Magnitude < r then q.stuck = now() + 2.2 pace(q) task.delay(2.25, pace, q) end end end
	B.all("splash", at, r, p.id)
	if p.plr then B.count(p.plr, "wash", n) if n > 0 then B.earn(p.plr, n * 18 * (1 + 0.15 * B.level(p.plr, "pay"))) end B.tell(p.plr, "washed", n) end
end
function B.on.leap(plr) local p = S.me(plr) if S.state ~= "play" or not p or p.out or now() < p.dashAt or now() < p.stuck then return end p.dashAt = now() + (p.goo and 4 or 6) * 0.92 ^ B.level(plr, "leap") - 0.2 p.dash = now() + 0.4 pace(p) task.delay(0.42, pace, p) B.all("dashed", p.id) end
function B.on.wash(plr) local p = S.me(plr) if S.state == "play" and p then useSoap(p) end end
---------------------------------------------------------------- bots
local function think(p, dt)
	local t, at, go = now(), Vector3.new(p.x, 0, p.z), Vector3.zero
	if p.goo then
		local best, bd
		for _, q in pairs(who) do if not q.goo and not q.out and t > q.safe then local v = S.pos(q) if v then local d = ((v - at) * FLAT).Magnitude + (q == p.prey and -8 or 0) if not bd or d < bd then best, bd = q, d end end end end
		p.prey = best
		if best then go = (S.pos(best) - at) * FLAT if bd < 15 and t > p.dashAt and rnd:NextNumber() < dt * 0.8 then p.dash, p.dashAt = t + 0.3, t + 8 B.all("dashed", p.id) end end
	else
		local near, n = 99, 0
		for _, q in pairs(who) do if q.goo then local v = S.pos(q) if v then local d = (at - v) * FLAT local m = math.max(1, d.Magnitude) near = math.min(near, m) if m < 12 then n += 1 end if m < p.fear then go += d / m * (p.fear - m) / p.fear * 3 end end end end
		if p.soap and near < 8 and rnd:NextNumber() < dt * (2 + n * 2) then useSoap(p) end
		if near < 10 and t > p.dashAt and rnd:NextNumber() < dt then p.dash, p.dashAt = t + 0.35, t + 8 B.all("dashed", p.id) end
		for _, q in pairs(soaps) do local d = q.at - at if d.Magnitude < 30 and not p.soap then go += d.Unit * 1.1 end end
		if t > p.turn then p.turn = t + rnd:NextNumber(0.8, 2.4) local a = rnd:NextNumber(0, 6.283) p.way = Vector3.new(math.cos(a), 0, math.sin(a)) end
		go += p.way * 0.8
		local m = at.Magnitude if m > D.R - 18 then go -= at / m * (m - D.R + 18) / 5 end
	end
	for _, q in ipairs(map.things) do
		local d = at - Vector3.new(q[1], 0, q[2]) local m = d.Magnitude - q[3]
		if m < 6 and go.Magnitude > 0 and d:Dot(go) < 0 then local side = Vector3.new(-d.Z, 0, d.X) if side:Dot(go) < 0 then side = -side end go = go.Unit * 0.5 + side.Unit * (1.2 - m / 6) end
	end
	local s = go.Magnitude > 0.15 and go.Unit * speed(p) or Vector3.zero
	p.x, p.z = inside(p.x + s.X * dt, p.z + s.Z * dt)
end
local function step(dt)
	local t = now()
	for _, p in pairs(who) do
		if not p.out then
			if p.bot then think(p, dt) end
			local v = S.pos(p)
			if p.plr and v and v.Y < -12 then local x, z = spot() S.put(p.plr, CFrame.new(x, 5, z)) end
			if v and not p.goo then
				p.secs += dt
				if not p.soap then for _, q in pairs(soaps) do if ((q.at - v) * FLAT).Magnitude < 4.5 then soaps[q.id] = nil p.soap = true B.all("took", q.id) if p.plr then B.count(p.plr, "soap") B.tell(p.plr, "havesoap") end break end end end
			elseif v and t > p.stuck then
				for _, q in pairs(who) do if not q.goo and not q.out and t > q.safe then local u = S.pos(q) if u and (u - v).Magnitude < D.REACH then infect(q, p) break end end end
			end
		end
	end
end
---------------------------------------------------------------- rounds
who = S.who
local function enter(plr, bot) local id = S.free() local c = plr and D.CFG.looks[plr:GetAttribute("Look") or 1].c or bot[2] local p = { id = id, plr = plr, bot = plr == nil, name = plr and plr.DisplayName or bot[1], c = c, c0 = c, dash = 0, dashAt = 0, safe = 0, stuck = 0, gooAt = 0, secs = 0, hits = 0, x = 0, z = 0, turn = 0, base = rnd:NextNumber(17.5, 20), fear = rnd:NextNumber(20, 40), way = Vector3.zero } who[id] = p if plr then plr:SetAttribute("Me", id) dress(p) end return p end
table.insert(B.ready, function(plr)
	plr:SetAttribute("Me", 0)
	plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") c:WaitForChild("HumanoidRootPart") c:WaitForChild("Head") task.wait(0.3) local p = S.me(plr) if p and S.state == "play" then dress(p) local x, z = spot() S.put(plr, CFrame.new(x, 4, z)) pace(p) end end)
	if S.state == "play" and not S.me(plr) and B.body(plr) then -- a late guest starts as goo, so nobody has to wait
		local p = enter(plr) local x, z = spot() S.put(plr, CFrame.new(x, 4, z)) infect(p)
	end
	S.name()
end)
local function keep() -- there must always be a monster
	for _, p in pairs(who) do if p.goo and not p.out then return end end
	local l = {} for _, p in pairs(who) do if not p.out then table.insert(l, p) end end
	if #l > 1 then infect(l[rnd:NextInteger(1, #l)]) end
end
table.insert(B.gone, function(plr) local p = S.me(plr) if p then p.plr, p.out, p.goo = nil, true, false who[p.id] = nil S.name() goos() end end)
function B.on.late(plr, s) if s.asked and now() - s.asked < 3 then return end s.asked = now() S.name() goos() for _, q in pairs(soaps) do B.tell(plr, "soap", q.id, q.at) end end
B.start(D.CFG)
task.spawn(function() while true do task.wait(0.1) B.all("pos", S.places()) end end)
local turns = {} -- who was the first monster, and when
while true do
	local pick = S.pause(D.BREAK, D.PLACES)
	for id in pairs(who) do who[id] = nil end
	for _, q in pairs(soaps) do B.all("took", q.id) end
	soaps = {}
	played += 1
	build(D.PLACES[pick])
	local list = S.ready()
	for _, plr in ipairs(list) do enter(plr) end
	for i = 1, D.CROWD - #list do enter(nil, D.BOTS[i]) end
	local n, i = clean(), 0
	for _, p in pairs(who) do i += 1 local a = i / n * 6.283 local x, z = inside(math.cos(a) * 30, math.sin(a) * 30) if p.plr then S.put(p.plr, CFrame.new(x, 4, z)) else p.x, p.z = x, z end pace(p) end
	S.name() goos()
	local secs = map.secs or D.ROUND
	ends = now() + D.HEAD + secs
	S.set("play", D.HEAD + secs)
	B.all("start", map.n)
	local last, chosen, gift, began = now(), now() + D.HEAD, now() + 6, now()
	while now() < ends and next(B.people) do
		task.wait(0.05)
		local t = now()
		step(math.min(0.2, t - last))
		last = t
		if chosen and t > chosen then -- the first monsters: people who haven't been one for the longest time go first
			chosen = nil
			local l = {} for _, p in pairs(who) do if not p.out then table.insert(l, p) end end
			for k = #l, 2, -1 do local j = rnd:NextInteger(1, k) l[k], l[j] = l[j], l[k] end
			table.sort(l, function(a, b) return (turns[a.name] or 0) < (turns[b.name] or 0) end)
			for k = 1, math.min(#l - 1, (map.start or 1) + (n > 9 and 1 or 0)) do turns[l[k].name] = played infect(l[k]) end
		elseif not chosen then keep() if clean() == 0 then break end end
		if t > gift then gift = t + rnd:NextNumber(7, 11) / (map.soap or 1) local k = 0 for _ in pairs(soaps) do k += 1 end if k < 2 * (map.soap or 1) then drop() end end
	end
	S.set("end")
	local left = clean()
	for _, p in pairs(who) do
		if p.plr and B.people[p.plr] then
			local ok = not p.goo
			local c = B.earn(p.plr, (18 + p.secs * 0.6 + p.hits * 6 + (ok and 80 or 0)) * (1 + 0.15 * B.level(p.plr, "pay")))
			B.count(p.plr, "play") B.count(p.plr, "sec", math.floor(p.secs))
			if ok then B.count(p.plr, "clean") B.add(p.plr, "Clean", 1) S.win(p.plr) end
			B.tell(p.plr, "done", ok, math.floor(p.secs), p.hits, c)
			local _, h = B.body(p.plr) if h then h.WalkSpeed = 20 end
		end
	end
	B.all("over", left)
	task.wait(6)
	for _, p in pairs(who) do if p.plr then p.goo = false dress(p) stands(p.plr) end p.out = true end
end

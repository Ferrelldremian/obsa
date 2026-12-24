-- Pass the Bomb: the server holds the bombs, decides who touched whom and when it goes BOOM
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
for i = 0, 31 do
	local cf = CFrame.Angles(0, i * math.pi / 16, 0)
	table.insert(rims, put({ { "b", 0, 1.6, D.R + 0.6, 12.2, 3.2, 1.6, "ffb52e" } }, cf):GetChildren()[1])
	local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(12.6, 60, 1.4), cf * CFrame.new(0, 30, D.R + 0.6), world
	put({ { "b", 0, D.STAND - 1, D.R + 18, 17.2, 2, 24, i % 2 == 0 and "ff7a8a" or "fff4e0" }, { "b", 0, D.STAND / 2 - 7, D.R + 7, 14.4, D.STAND + 14, 2, "6a4fc0" }, { "b", 0, D.STAND + 2, D.R + 30, 19, 6, 1.5, "6a4fc0" }, { "c", 0, D.STAND + 9, D.R + 30, 0.5, 10, 0.5, "ffffff" }, { "b", 1.8, D.STAND + 12.5, D.R + 30, 3.4, 2.4, 0.2, ({ "ffd23f", "4bd0ff", "8dff7a", "ff8ac4" })[i % 4 + 1], 0, 0, 0, "f" } }, cf)
end
B.boardAt(world, CFrame.new(0, D.STAND + 6, -D.R - 32) * CFrame.Angles(0, math.pi, 0), "MOST WINS IN THE WORLD")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(40, 1, 12), CFrame.new(0, D.STAND + 0.6, D.R + 18), 0, world end
world.Parent = W
local ART = {
	round = { { "c", 0, 1, 0, 16, 2, 16, "ff5f6f" }, { "c", 0, 2.2, 0, 13, 0.5, 13, "fff4e0" }, { "c", 0, 6, 0, 1.4, 8, 1.4, "ffd23f" }, { "s", 0, 10.6, 0, 3, 3, 3, "4bd0ff" }, { "t", 0, 7, 0, 12, 12, 1, "8dff7a", math.pi / 2 } },
	tree = { { "c", 0, 5, 0, 5, 10, 5, "9a6a42" }, { "s", 0, 13, 0, 15, 12, 15, "4fb85a" }, { "s", 4, 17, 2, 9, 8, 9, "6ad06f" }, { "s", 3, 12, -6.4, 1.6, 1.6, 1.6, "ff5f6f" }, { "s", -5, 14, -5, 1.6, 1.6, 1.6, "ff5f6f" } },
	box = { { "b", 0, 4, 0, 9, 8, 9, "c98a4a", 0, 0.4, 0, "w" }, { "b", 1, 9.6, 0, 5, 3.4, 5, "e0a860", 0, 1, 0, "w" }, { "b", 0, 4, 0, 9.4, 1, 9.4, "8a5a34", 0, 0.4 } },
	cake = { { "c", 0, 3, 0, 22, 6, 22, "fff4e0" }, { "c", 0, 6.4, 0, 22.8, 1.4, 22.8, "ff7ab8" }, { "c", 0, 9.5, 0, 14, 6, 14, "fff4e0" }, { "c", 0, 12.7, 0, 14.8, 1.4, 14.8, "ff7ab8" }, { "c", 0, 16, 0, 1.4, 6, 1.4, "4bd0ff" }, { "s", 0, 20, 0, 1.4, 2.4, 1.4, "ffd23f", 0, 0, 0, "n" } },
	gift = { { "b", 0, 4, 0, 7.5, 8, 7.5, "4b8dff" }, { "b", 0, 4.1, 0, 7.8, 8.1, 1.6, "ffd23f" }, { "b", 0, 4.1, 0, 1.6, 8.1, 7.8, "ffd23f" }, { "s", 1.6, 9, 0, 3.4, 2, 1.6, "ffd23f" }, { "s", -1.6, 9, 0, 3.4, 2, 1.6, "ffd23f" } },
	candle = { { "c", 0, 6, 0, 7, 12, 7, "8dff7a" }, { "c", 0, 9, 0, 7.3, 2, 7.3, "ffffff" }, { "c", 0, 4, 0, 7.3, 2, 7.3, "ffffff" }, { "s", 0, 14.4, 0, 2.4, 4.4, 2.4, "ffb52e", 0, 0, 0, "n" } },
	rock = { { "s", 0, 3, 0, 13, 12, 12, "9aa0b4" }, { "s", 3, 2, 3, 8, 8, 8, "858ba0" }, { "s", -2, 8, -2, 4, 2, 4, "b0b6c8" } },
	rocket = { { "c", 0, 9, 0, 7, 14, 7, "f4f6ff" }, { "k", 0, 19.5, 0, 6.6, 7, 6.6, "ff5f6f" }, { "s", 0, 11, -3.3, 3, 3, 1, "4bd0ff" }, { "b", 4.4, 3.5, 0, 3, 6, 0.8, "ff5f6f" }, { "b", -4.4, 3.5, 0, 3, 6, 0.8, "ff5f6f" }, { "b", 0, 3.5, 4.4, 0.8, 6, 3, "ff5f6f" } },
}
local map, played = D.MAPS[1], 0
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
local bombs, powers, powerId, fuse, alive = {}, {}, 0, D.FUSE, 0
local function now() return os.clock() end
local function count() local n = 0 for _, p in pairs(who) do if not p.out then n += 1 end end return n end
local function has(p) for _, b in ipairs(bombs) do if b.p == p then return b end end end
local function speed(p) local v = p.plr and 20 + B.level(p.plr, "feet") * 0.5 or p.base local t = now() return v * (map.fast or 1) * (has(p) and 1.2 or 1) * (t < p.fast and 1.35 or 1) * (t < p.dash and 2.3 or 1) end
local function pace(p) if p.plr then local _, h = B.body(p.plr) if h then h.WalkSpeed = speed(p) end end end
local function inside(x, z) -- keep a bot in the arena and out of the trees
	local d = math.sqrt(x * x + z * z)
	if d > D.R - 2 then x, z = x / d * (D.R - 2), z / d * (D.R - 2) end
	for _, t in ipairs(map.things) do local a, b = x - t[1], z - t[2] local m, r = math.sqrt(a * a + b * b), t[3] + 1.3 if m < r then if m < 0.05 then a, b, m = 1, 0, 1 end x, z = t[1] + a / m * r, t[2] + b / m * r end end
	return x, z
end
local function spot() for _ = 1, 40 do local a, r = rnd:NextNumber(0, 6.283), rnd:NextNumber(12, D.R - 8) local x, z = math.cos(a) * r, math.sin(a) * r local u, v = inside(x, z) if u == x and v == z then return x, z end end return 0, D.R - 8 end
local function stands(plr) local a = rnd:NextNumber(0, 6.283) local h = S.put(plr, CFrame.lookAt(Vector3.new(math.cos(a) * (D.R + 14), D.STAND + 4, math.sin(a) * (D.R + 14)), Vector3.new(0, D.STAND + 4, 0))) if h then h.WalkSpeed = 20 end end
local function tellBombs() local l = {} for i, b in ipairs(bombs) do l[i] = { b.p.id, b.ends } end B.all("bombs", l) end
local function give(b, p, from)
	b.p, b.got = p, now()
	if from then from.safe = now() + 1.3 pace(from) end
	pace(p)
	tellBombs()
	if p.plr then B.tell(p.plr, "got", from and from.name or nil) end
end
local function out(p, place)
	if p.out then return end
	p.out, p.place = true, place
	if p.plr then stands(p.plr) B.tell(p.plr, "outof", place) end
	B.all("isout", p.id)
end
local function light() -- new bombs for the people who are left
	bombs = {}
	local l = {} for _, p in pairs(who) do if not p.out and S.pos(p) then table.insert(l, p) end end
	if #l < 2 then return end
	for i = 1, math.max(1, math.min(#l - 1, math.ceil(#l / (map.storm and 3 or 7)))) do local p = table.remove(l, rnd:NextInteger(1, #l)) table.insert(bombs, { p = p, ends = W:GetServerTimeNow() + fuse + (i - 1) * 2, got = now() }) end
	for _, b in ipairs(bombs) do pace(b.p) if b.p.plr then B.tell(b.p.plr, "got") end end
	tellBombs()
	fuse = math.max(map.storm and 7 or 9, fuse - (map.storm and 3 or 1.6))
end
local function boom(b)
	local p = b.p
	local at = S.pos(p) or Vector3.zero
	table.remove(bombs, table.find(bombs, b))
	local n = count()
	B.all("boom", at, p.id)
	out(p, n)
	for _, q in pairs(who) do
		if not q.out then
			local v = S.pos(q)
			if q.plr then B.count(q.plr, "live") B.earn(q.plr, 8 * (1 + 0.15 * B.level(q.plr, "pay"))) end
			if v and (v - at).Magnitude < 20 then
				local d = (v - at) * FLAT
				d = d.Magnitude > 0.1 and d.Unit or Vector3.new(1, 0, 0)
				if q.plr then B.tell(q.plr, "knock", d * 46 + Vector3.new(0, 34, 0)) else q.vx, q.vz = d.X * 46, d.Z * 46 end
			end
		end
	end
	tellBombs()
end
---------------------------------------------------------------- power-ups
local function drop(x, z) powerId += 1 if not x then x, z = spot() end local q = { id = powerId, k = rnd:NextNumber() < 0.55 and "shoes" or "shield", at = Vector3.new(x, 0, z) } powers[q.id] = q B.all("power", q.id, q.k, q.at) end
local function take(p, q)
	powers[q.id] = nil
	B.all("took", q.id)
	if q.k == "shoes" then p.fast = now() + 6 pace(p) task.delay(6.05, pace, p) else p.shield = true B.all("shield", p.id, true) end
	if p.plr then B.count(p.plr, "power") B.tell(p.plr, "have", q.k) end
end
function B.on.dash(plr) local p = S.me(plr) if S.state ~= "play" or not p or p.out or now() < p.dashAt then return end p.dashAt = now() + 5 * 0.92 ^ B.level(plr, "dash") - 0.2 p.dash = now() + 0.4 pace(p) task.delay(0.42, pace, p) B.all("dashed", p.id) end
function B.on.help(plr, s) local p = S.me(plr) if S.state ~= "play" or not p or not p.out or now() < (s.helpAt or 0) then return end s.helpAt = now() + 9 drop() B.count(plr, "help") B.earn(plr, 3) end
---------------------------------------------------------------- bots
local function think(p, dt)
	local at = Vector3.new(p.x, 0, p.z)
	local b = has(p)
	local go = Vector3.zero
	if b then
		local best, bd
		for _, q in pairs(who) do if q ~= p and not q.out and not has(q) and now() > q.safe then local v = S.pos(q) if v then local d = ((v - at) * FLAT).Magnitude + (q == p.prey and -6 or 0) if not bd or d < bd then best, bd = q, d end end end end
		p.prey = best
		if best then go = (S.pos(best) - at) * FLAT if bd < 16 and now() > p.dashAt and rnd:NextNumber() < dt * 1.5 then p.dash, p.dashAt = now() + 0.4, now() + 6 B.all("dashed", p.id) end end
	else
		for _, q in ipairs(bombs) do local v = S.pos(q.p) if v then local d = (at - v) * FLAT local m = math.max(1, d.Magnitude) if m < p.fear then go += d / m * (p.fear - m) / p.fear * 3 end end end
		for _, q in pairs(powers) do local d = q.at - at if d.Magnitude < 24 then go += d.Unit * 0.9 end end
		if now() > (p.turn or 0) then p.turn = now() + rnd:NextNumber(0.8, 2.4) local a = rnd:NextNumber(0, 6.283) p.way = Vector3.new(math.cos(a), 0, math.sin(a)) end
		go += p.way * 0.8
		local m = at.Magnitude if m > D.R - 16 then go -= at / m * (m - D.R + 16) / 5 end -- not into a corner
	end
	for _, t in ipairs(map.things) do -- walk around things
		local d = at - Vector3.new(t[1], 0, t[2]) local m = d.Magnitude - t[3]
		if m < 6 and go.Magnitude > 0 and d:Dot(go) < 0 then local side = Vector3.new(-d.Z, 0, d.X) if side:Dot(go) < 0 then side = -side end go = go.Unit * 0.5 + side.Unit * (1.2 - m / 6) end
	end
	local s = go.Magnitude > 0.15 and go.Unit * speed(p) or Vector3.zero
	p.vx, p.vz = p.vx * (1 - math.min(1, dt * 4)), p.vz * (1 - math.min(1, dt * 4))
	p.x, p.z = inside(p.x + (s.X + p.vx) * dt, p.z + (s.Z + p.vz) * dt)
end
---------------------------------------------------------------- one step of the round
local function step(dt)
	local t = now()
	for _, p in pairs(who) do
		if not p.out then
			if p.bot then think(p, dt) elseif not B.body(p.plr) then p.lostAt = p.lostAt or t if t - p.lostAt > 1 then out(p, count()) end else p.lostAt = nil end
			local v = S.pos(p)
			if p.plr and v and v.Y < -12 then local x, z = spot() S.put(p.plr, CFrame.new(x, 5, z)) end
			if v and not p.out then for _, q in pairs(powers) do if ((q.at - v) * FLAT).Magnitude < 4.5 then take(p, q) break end end end
		end
	end
	for _, b in ipairs(table.clone(bombs)) do
		local p = b.p
		if p.out then table.remove(bombs, table.find(bombs, b)) tellBombs()
		elseif W:GetServerTimeNow() >= b.ends then boom(b)
		elseif t - b.got > 0.45 then
			local at = S.pos(p)
			local reach = D.REACH + (p.plr and B.level(p.plr, "arm") * 0.35 or 0)
			local best, bd
			if at then for _, q in pairs(who) do if q ~= p and not q.out and not has(q) and t > q.safe then local v = S.pos(q) local d = v and (v - at).Magnitude if d and d < reach and (not bd or d < bd) then best, bd = q, d end end end end
			if best and best.shield then
				best.shield = false best.safe = t + 2 B.all("shield", best.id, false) B.all("block", best.id)
			elseif best then
				if p.plr then
					B.count(p.plr, "pass") B.add(p.plr, "Passes", 1) if b.ends - W:GetServerTimeNow() < 3 then B.count(p.plr, "late") end
					B.tell(p.plr, "passed", best.name, B.earn(p.plr, 5 * (1 + 0.15 * B.level(p.plr, "pay"))))
				end
				B.all("pass", p.id, best.id)
				give(b, best, p)
			end
		end
	end
end
---------------------------------------------------------------- rounds
who = S.who
local function reset() for id in pairs(who) do who[id] = nil end end
local function enter(plr, bot) local id = S.free() local q = plr and D.CFG.looks[plr:GetAttribute("Look") or 1] local p = { id = id, plr = plr, bot = plr == nil, name = plr and plr.DisplayName or bot[1], c = plr and q.c or bot[2], fast = 0, dash = 0, dashAt = 0, safe = 0, vx = 0, vz = 0, x = 0, z = 0, base = rnd:NextNumber(18, 20.5), fear = rnd:NextNumber(18, 34), way = Vector3.zero } who[id] = p if plr then plr:SetAttribute("Me", id) end return p end
table.insert(B.ready, function(plr) plr:SetAttribute("Me", 0) S.name() end)
table.insert(B.gone, function(plr) local p = S.me(plr) if p then if S.state == "play" and not p.out then out(p, count()) end p.plr, p.out = nil, true if S.state ~= "play" then who[p.id] = nil end S.name() end end)
function B.on.late(plr, s) if s.asked and now() - s.asked < 3 then return end s.asked = now() S.name() for _, q in pairs(powers) do B.tell(plr, "power", q.id, q.k, q.at) end local l = {} for id, p in pairs(who) do if p.out then table.insert(l, id) end end B.tell(plr, "outs", l) tellBombs() end
B.start(D.CFG)
task.spawn(function() while true do task.wait(0.1) B.all("pos", S.places()) end end)
while true do
	local pick = S.pause(D.BREAK, D.MAPS)
	reset()
	played += 1
	build(D.MAPS[pick])
	W.Gravity = map.gravity or 196.2
	for _, q in pairs(powers) do B.all("took", q.id) end
	powers, bombs, fuse = {}, {}, D.FUSE
	local list = S.ready()
	for _, plr in ipairs(list) do enter(plr) end
	for i = 1, D.CROWD - #list do enter(nil, D.BOTS[i]) end
	local n, i = count(), 0
	for _, p in pairs(who) do -- everybody starts in a ring
		i += 1
		local a = i / n * 6.283
		local x, z = inside(math.cos(a) * 46, math.sin(a) * 46)
		if p.plr then S.put(p.plr, CFrame.lookAt(Vector3.new(x, 4, z), Vector3.new(0, 4, 0))) if rnd:NextNumber() < B.level(p.plr, "start") * 0.15 then p.shield = true end else p.x, p.z = x, z end
	end
	S.name()
	S.set("play", 0)
	B.all("start", map.n)
	for _, p in pairs(who) do pace(p) if p.shield then B.all("shield", p.id, true) end end
	local last, lit, gift, began = now(), now() + 3, now() + 5, now()
	while count() > 1 and next(B.people) and now() - began < 300 do
		task.wait(0.05)
		local t = now()
		step(math.min(0.2, t - last))
		last = t
		if #bombs > 0 then lit = nil elseif not lit then lit = t + 2.6 elseif t >= lit then light() end
		if t > gift then gift = t + rnd:NextNumber(6, 10) local k = 0 for _ in pairs(powers) do k += 1 end if k < 4 then drop() end end
	end
	local win for _, p in pairs(who) do if not p.out then win = p break end end
	bombs = {} tellBombs()
	S.set("end") W.Gravity = 196.2
	for _, p in pairs(who) do
		if p.plr and B.people[p.plr] then
			local place = p == win and 1 or p.place or n
			local c = B.earn(p.plr, (25 + (n - place) * 8 + (place == 1 and 90 or 0)) * (1 + 0.15 * B.level(p.plr, "pay")))
			B.count(p.plr, "play") if place == 1 then B.count(p.plr, "win") B.add(p.plr, "Wins", 1) S.win(p.plr) end
			B.tell(p.plr, "done", place, c)
			local _, h = B.body(p.plr) if h then h.WalkSpeed = 20 end
		end
	end
	B.all("over", win and win.name or "Nobody", win and win.id or 0)
	task.wait(5)
	for _, p in pairs(who) do if p.plr and not p.out then stands(p.plr) end p.out = true end
end

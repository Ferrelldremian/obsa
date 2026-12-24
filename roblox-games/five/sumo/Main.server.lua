-- Hamster Sumo: the server drops the floor, counts the damage and decides how far everybody flies
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local S = require(Shared:WaitForChild("Arena")).server(B, D)
local rnd, W, who, FLAT = Random.new(), workspace, S.who, Vector3.new(1, 0, 1)
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid) return Kit.static(l, cf or CFrame.new(), 1, world, solid ~= false) end
---------------------------------------------------------------- a giant bath with a floor of sponge above it
put({ { "b", 0, 0, 0, 260, 4, 260, "4fc3f0" }, { "b", 0, -8, 0, 300, 12, 300, "e8f2ff" } }, nil, false)
for i = 0, 3 do put({ { "b", 0, 8, 136, 290, 30, 12, "ffffff" }, { "b", 0, 23.5, 136, 292, 3, 15, "cfe0ff" } }, CFrame.Angles(0, i * math.pi / 2, 0)) end
for i = 1, 46 do local a, r, s = rnd:NextNumber(0, 6.283), rnd:NextNumber(20, 122), rnd:NextNumber(6, 20) put({ { "s", math.cos(a) * r, 2 + s * 0.1, math.sin(a) * r, s, s, s, i % 4 == 0 and "ffe0f2" or "ffffff" } }, nil, false) end
put({ { "s", 84, 12, 60, 34, 26, 26, "ffd23f" }, { "s", 96, 30, 60, 20, 20, 20, "ffd23f" }, { "k", 107, 29, 60, 8, 8, 5, "ff8a2f", 0, 0, -1.57 }, { "s", 102, 33, 52, 2.6, 3.4, 2, "20242e" }, { "s", 102, 33, 68, 2.6, 3.4, 2, "20242e" } }, nil, false) -- the rubber duck
put({ { "c", -128, 40, 0, 7, 40, 7, "c9d2e6" }, { "c", -112, 58, 0, 7, 34, 7, "c9d2e6", 0, 0, math.pi / 2 }, { "c", -96, 53, 0, 8, 8, 8, "c9d2e6" }, { "s", -128, 24, 16, 9, 9, 9, "ff5f6f" }, { "s", -128, 24, -16, 9, 9, 9, "4b8dff" } }, nil, false)
local SIDE = D.HALF + 26 -- the shelf where everybody waits and watches
put({ { "b", 0, D.UP + 5, SIDE + 6, 120, 3, 26, "ffb86a", 0, 0, 0, "w" }, { "b", 0, D.UP + 9, SIDE + 19, 120, 6, 1.6, "ff8ac4" }, { "b", 0, D.UP - 24, SIDE + 6, 10, 56, 10, "ffffff" } })
do local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(124, 30, 1.5), CFrame.new(0, D.UP + 20, SIDE - 7.6), world for i = -1, 1, 2 do local v = w:Clone() v.Size, v.CFrame, v.Parent = Vector3.new(1.5, 30, 28), CFrame.new(i * 60.6, D.UP + 20, SIDE + 6), world end end
B.boardAt(world, CFrame.new(0, D.UP + 8, SIDE + 22), "MOST WINS IN THE WORLD")
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(70, 1, 12), CFrame.new(0, D.UP + 7.2, SIDE + 6), 0, world end
local tiles, order = {}, {} -- cell -> { part, up, fall }
for c = 1, D.N * D.N do
	local at = D.at(c)
	if at.Magnitude / D.CELL <= D.RING then
		local p = Instance.new("Part") p.Anchored, p.Size, p.Material, p.TopSurface, p.CFrame, p.Name, p.Parent = true, Vector3.new(D.CELL - 0.15, 4, D.CELL - 0.15), Enum.Material.SmoothPlastic, Enum.SurfaceType.Smooth, CFrame.new(at.X, D.UP - 2, at.Z), "T" .. c, world
		tiles[c] = { p = p, up = true, c = c, d = at.Magnitude }
		table.insert(order, tiles[c])
	end
end
world.Parent = W
---------------------------------------------------------------- hamsters
local rule, powers, powerId, played = D.ROUNDS[1], {}, 0, 0
local function now() return os.clock() end
local function count() local n = 0 for _, p in pairs(who) do if not p.out then n += 1 end end return n end
local function under(v) local c = D.cell(v.X, v.Z) return c and tiles[c] and tiles[c].up and tiles[c] end
local function shelf(plr) local h = S.put(plr, CFrame.new(rnd:NextNumber(-45, 45), D.UP + 11, SIDE + 6)) if h then h.WalkSpeed = 20 h.UseJumpPower = true h.JumpPower = 50 end end
local function dress(plr)
	local _, _, c = B.body(plr)
	if not c or not c:FindFirstChild("Head") then return end
	local old = c:FindFirstChild("Fluff") if old then old:Destroy() end
	local q = D.CFG.looks[plr:GetAttribute("Look") or 1]
	local f = Instance.new("Folder") f.Name = "Fluff"
	Kit.stick({ { "s", 0, -0.3, 0.1, 4.6, 4.2, 4.4, q.c }, { "s", 0, -0.4, -1.1, 3.2, 3.2, 2.6, q.c2 }, { "s", 0, -0.6, 2.2, 1, 1, 1, q.c2 } }, c.HumanoidRootPart, CFrame.new(), 1, f)
	Kit.stick({ { "s", 0.8, 0.75, 0, 0.9, 0.9, 0.4, q.c }, { "s", -0.8, 0.75, 0, 0.9, 0.9, 0.4, q.c }, { "s", 0.8, 0.75, -0.12, 0.55, 0.55, 0.3, "ffb0c8" }, { "s", -0.8, 0.75, -0.12, 0.55, 0.55, 0.3, "ffb0c8" } }, c.Head, CFrame.new(), 1, f)
	f.Parent = c
end
function B.dressed(plr) dress(plr) end
local function out(p)
	if p.out then return end
	p.place = count()
	p.out = true
	local by = p.by and now() - p.byAt < 6 and who[p.by] == p.byWho and p.byWho or nil
	if by and by.plr and B.people[by.plr] then B.count(by.plr, "off") B.tell(by.plr, "off", p.name, B.earn(by.plr, 25 * (1 + 0.15 * B.level(by.plr, "pay")))) end
	B.all("splash", p.id, S.pos(p) or Vector3.zero, by and by.name or nil)
	if p.plr then if now() - (S.began or now()) >= 60 then B.count(p.plr, "long") end shelf(p.plr) B.tell(p.plr, "outof", p.place, by and by.name or nil) end
end
local function pct() local l = {} for id, p in pairs(who) do table.insert(l, { id, math.floor(p.hurt), p.out == true }) end B.all("hurt", l) end
local function bonk(p, face) -- everybody in front flies away
	local t = now()
	if p.out or t < p.bonkAt then return end
	p.bonkAt = t + (p.plr and 0.85 or 1.1)
	local at = S.pos(p)
	if not at then return end
	local hot = p.hot > 0
	local hit = false
	for _, q in pairs(who) do
		if q ~= p and not q.out then
			local v = S.pos(q)
			local d = v and v - at
			if d and d.Magnitude < D.REACH + (hot and 3 or 0) and math.abs(d.Y) < 7 then
				d *= FLAT
				d = d.Magnitude > 0.1 and d.Unit or face
				if d:Dot(face) > 0.15 then
					hit = true
					local more = (p.plr and 1 + 0.03 * B.level(p.plr, "power") or 0.95) * (rule.power or 1) * (hot and 1.8 or 1)
					local dmg = 13 * (q.plr and 1 - 0.05 * B.level(q.plr, "fluff") or 1) * (hot and 1.6 or 1)
					q.hurt = math.min(300, q.hurt + dmg)
					local k = (26 + q.hurt * 0.62) * more * (t < q.heavy and 0.35 or 1)
					local push = d * k + Vector3.new(0, math.min(62, 22 + k * 0.28), 0)
					q.by, q.byWho, q.byAt = p.id, p, t
					if q.plr then B.tell(q.plr, "knock", push) else q.vx, q.vy, q.vz, q.air, q.daze = push.X, push.Y, push.Z, true, t + 0.5 end
					if p.plr then B.count(p.plr, "bonk") B.add(p.plr, "Bonks", 1) end
					B.all("hit", p.id, q.id, v, hot)
				end
			end
		end
	end
	if hit and hot then p.hot -= 1 end
	if hit then pct() else B.all("swing", p.id) end
end
function B.on.bonk(plr, _, v) local p = S.me(plr) if S.state == "play" and p and typeof(v) == "Vector3" and v.Magnitude == v.Magnitude then v *= FLAT if v.Magnitude > 0.1 then bonk(p, v.Unit) end end end
---------------------------------------------------------------- power-ups
local function drop() local l = {} for _, q in ipairs(order) do if q.up and not q.fall then table.insert(l, q) end end if #l == 0 then return end powerId += 1 local c = l[rnd:NextInteger(1, #l)].c local q = { id = powerId, k = rule.chilli and "chilli" or ({ "chilli", "chilli", "anvil", "plaster" })[rnd:NextInteger(1, 4)], at = D.at(c) + Vector3.new(0, D.UP, 0), c = c } powers[q.id] = q B.all("power", q.id, q.k, q.at) end
local function take(p, q)
	powers[q.id] = nil
	B.all("took", q.id)
	if q.k == "chilli" then p.hot = 3 elseif q.k == "anvil" then p.heavy = now() + 10 else p.hurt = 0 pct() end
	if p.plr then B.count(p.plr, "power") B.tell(p.plr, "have", q.k) end
end
---------------------------------------------------------------- bots
local function think(p, dt)
	local t = now()
	local at = Vector3.new(p.x, p.y, p.z)
	local here = under(at)
	if p.air or not here then
		p.vy -= (rule.gravity and 60 or 110) * dt
		p.y += p.vy * dt
		if here and p.y <= D.UP and p.y > D.UP - 5 and p.vy < 0 then p.y, p.vy, p.air = D.UP, 0, false else p.air = true end
	end
	local drag = math.min(1, dt * (p.air and 0.8 or 5))
	p.vx, p.vz = p.vx * (1 - drag), p.vz * (1 - drag)
	local go = Vector3.zero
	if t > p.daze and p.y > D.UP - 4 then
		if here and here.fall or t > p.turn then -- pick somewhere safe to go
			p.turn = t + rnd:NextNumber(0.5, 1.4)
			local best, bs
			for _, q in ipairs(order) do if q.up and not q.fall then local v = D.at(q.c) local d = (v - at * FLAT).Magnitude if d < 34 then local s = -d * 0.4 - q.d * 0.5 + rnd:NextNumber(0, 14) for _, w in pairs(powers) do if w.c == q.c then s += 16 end end if not bs or s > bs then best, bs = v, s end end end end
			p.goal = best
			p.prey = nil
			if not (here and here.fall) and rnd:NextNumber() < p.nerve then local bd for _, q in pairs(who) do if q ~= p and not q.out then local v = S.pos(q) local d = v and (v - at).Magnitude + rnd:NextNumber(0, 14) if d and v.Y > D.UP - 3 and (not bd or d < bd) then p.prey, bd = q, d end end end end
		end
		local v = p.prey and not p.prey.out and S.pos(p.prey)
		if v then
			local d = (v - at) * FLAT
			if d.Magnitude < 7.5 and t > p.bonkAt and rnd:NextNumber() < dt * 5 then bonk(p, d.Magnitude > 0.1 and d.Unit or Vector3.xAxis) end
			if d.Magnitude > 5 then go = d.Unit end
		elseif p.goal then local d = (p.goal - at) * FLAT if d.Magnitude > 2 then go = d.Unit end end
		if go.Magnitude > 0 and not p.air then local n = under(at + go * 6) if not n then go = -at * FLAT if go.Magnitude > 1 then go = go.Unit end if not under(at + go * 6) then if here and here.fall then p.vy, p.air = 46, true go *= 1.2 else go = Vector3.zero end end end end -- don't walk off the edge
	end
	local s = p.base
	p.x += (go.X * s + p.vx) * dt
	p.z += (go.Z * s + p.vz) * dt
end
local function step(dt)
	for _, p in pairs(who) do
		if not p.out then
			if p.bot then think(p, dt) elseif not B.body(p.plr) then out(p) end
			if not p.out then
				local v = S.pos(p)
				if v and v.Y < D.UP - 22 then out(p) elseif v then for _, q in pairs(powers) do if (q.at - v).Magnitude < 5.5 then take(p, q) break end end end
			end
		end
	end
end
---------------------------------------------------------------- the floor
local function shine() for _, q in ipairs(order) do local on = not rule.ring or q.d / D.CELL <= rule.ring q.up, q.fall = on, nil q.p.CanCollide, q.p.Transparency = on, on and 0 or 1 local a, b = (q.c - 1) % D.N, (q.c - 1) // D.N q.p.Color = Kit.hex((a + b) % 2 == 0 and rule.c or rule.c2) end B.all("floor") end
local function crumble()
	local l = {} for _, q in ipairs(order) do if q.up and not q.fall then table.insert(l, q) end end
	if #l <= 1 then return end
	local pick
	if rnd:NextNumber() < rule.holes then pick = l[rnd:NextInteger(1, #l)] if rule.holes == 1 and #l < 12 then pick = nil end end
	if not pick then for _, q in ipairs(l) do if not pick or q.d + rnd:NextNumber(0, 9) > pick.d + 4 then pick = q end end end
	pick.fall = now() + 1.6
	B.all("shake", pick.c)
	task.delay(1.6, function() if pick.fall then pick.up, pick.fall = false, nil pick.p.CanCollide, pick.p.Transparency = false, 1 for _, w in pairs(powers) do if w.c == pick.c then powers[w.id] = nil B.all("took", w.id) end end end end)
end
---------------------------------------------------------------- rounds
local function enter(plr, bot) local id = S.free() local q = plr and D.CFG.looks[plr:GetAttribute("Look") or 1] local p = { id = id, plr = plr, bot = plr == nil, name = plr and plr.DisplayName or bot[1], c = plr and q.c or bot[2], hurt = 0, hot = 0, heavy = 0, bonkAt = 0, x = 0, y = D.UP, z = 0, vx = 0, vy = 0, vz = 0, daze = 0, turn = 0, base = rnd:NextNumber(14, 18), nerve = rnd:NextNumber(0.35, 0.85) } who[id] = p if plr then plr:SetAttribute("Me", id) end return p end
table.insert(B.ready, function(plr) plr:SetAttribute("Me", 0) plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") c:WaitForChild("HumanoidRootPart") c:WaitForChild("Head") task.wait(0.3) dress(plr) end) dress(plr) S.name() end)
table.insert(B.gone, function(plr) local p = S.me(plr) if p then p.place, p.out, p.plr = count(), true, nil S.name() pct() end end)
function B.on.late(plr, s) if s.asked and now() - s.asked < 3 then return end s.asked = now() S.name() pct() for _, q in pairs(powers) do B.tell(plr, "power", q.id, q.k, q.at) end end
rule = D.ROUNDS[1] shine()
B.start(D.CFG)
task.spawn(function() while true do task.wait(0.1) B.all("pos", S.places()) end end)
while true do
	local pick = S.pause(D.BREAK, D.ROUNDS)
	for id in pairs(who) do who[id] = nil end
	for _, q in pairs(powers) do B.all("took", q.id) end
	powers = {}
	played += 1
	rule = D.ROUNDS[pick]
	W.Gravity = rule.gravity or 196.2
	shine()
	local list = S.ready()
	for _, plr in ipairs(list) do enter(plr) end
	for i = 1, D.CROWD - #list do enter(nil, D.BOTS[i]) end
	local n, i = count(), 0
	for _, p in pairs(who) do
		i += 1
		local a = i / n * 6.283
		local x, z = math.cos(a) * (rule.ring and 28 or 38), math.sin(a) * (rule.ring and 28 or 38)
		if p.plr then local h = S.put(p.plr, CFrame.lookAt(Vector3.new(x, D.UP + 4, z), Vector3.new(0, D.UP + 4, 0))) if h then h.WalkSpeed = 19 + B.level(p.plr, "feet") * 0.4 h.UseJumpPower = true h.JumpPower = 52 + B.level(p.plr, "jump") * 4 end else p.x, p.z = x, z end
	end
	S.name() pct()
	S.set("play", 0)
	B.all("start", pick)
	S.began = now()
	local last, fall, gift, e = now(), now() + 9, now() + 5, now() + 240
	while count() > 1 and next(B.people) and now() < e do
		task.wait(0.05)
		local t = now()
		step(math.min(0.1, t - last))
		last = t
		if t > fall then fall = t + math.max(0.35, 1.7 - (t - S.began) * 0.016) crumble() end
		if t > gift then gift = t + rnd:NextNumber(6, 10) * (rule.chilli and 0.3 or 1) local k = 0 for _ in pairs(powers) do k += 1 end if k < (rule.chilli and 9 or 4) then drop() end end
	end
	local win, bh for _, p in pairs(who) do if not p.out and (not bh or p.hurt < bh) then win, bh = p, p.hurt end end
	S.set("end") W.Gravity = 196.2
	for _, q in ipairs(order) do q.fall = nil end
	for _, p in pairs(who) do
		if p.plr and B.people[p.plr] then
			local place = p == win and 1 or p.place or 2
			local c = B.earn(p.plr, (25 + (n - place) * 8 + (place == 1 and 90 or 0)) * (1 + 0.15 * B.level(p.plr, "pay")))
			B.count(p.plr, "play") if place == 1 then B.count(p.plr, "win") B.add(p.plr, "Wins", 1) S.win(p.plr) end
			if not p.out and now() - S.began >= 60 then B.count(p.plr, "long") end
			B.tell(p.plr, "done", place, c)
		end
	end
	B.all("over", win and win.name or "Nobody", win and win.id or 0)
	task.wait(5)
	for _, p in pairs(who) do if p.plr and not p.out then shelf(p.plr) end p.out = true end
end

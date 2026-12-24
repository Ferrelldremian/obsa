-- Slime Rising: the server builds the tower, lifts the slime and knows how high everybody is
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local S = require(Shared:WaitForChild("Arena")).server(B, D)
local rnd, W, who, FLAT = Random.new(), workspace, S.who, Vector3.new(1, 0, 1)
local world, tower = Instance.new("Folder"), nil
world.Name = "World"
local function put(l, cf, solid, to) return Kit.static(l, cf or CFrame.new(), 1, to or world, solid ~= false) end
---------------------------------------------------------------- a giant pot of slime, a pole in the middle, a balcony on top
put({ { "c", 0, -2, 0, D.R * 2 + 34, 4, D.R * 2 + 34, "8a7fb8" }, { "c", 0, D.TOP / 2, 0, 9, D.TOP, 9, "fff4e0" } })
for i = 0, math.floor(D.TOP / 24) do put({ { "c", 0, i * 24 + 12, 0, 9.6, 10, 9.6, i % 2 == 0 and "ff8ac4" or "7fd8ff" } }, nil, false) end
for i = 0, 15 do
	local cf = CFrame.Angles(0, i * math.pi / 8, 0)
	put({ { "b", 0, 5, D.R + 16, 23.6, 14, 3, i % 2 == 0 and "6a5fa8" or "7d70c0" }, { "b", 0, 12.4, D.R + 16, 24, 1.4, 4.4, "ffd23f" } }, cf)
	local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(23.6, D.TOP + 60, 1.4), cf * CFrame.new(0, D.TOP / 2 + 26, D.R + 15), world
end
local TOP = D.TOP + 0.2
put({ { "c", 0, TOP - 1, 0, 34, 2, 34, "ffd23f" }, { "c", 0, TOP - 0.8, 0, 30, 2, 30, "fff4e0" }, { "c", 0, TOP + 1, 0, 6, 2, 6, "ff5f6f" }, { "c", 0, TOP + 3.4, 0, 1.6, 3, 1.6, "ffc92f" }, { "s", 0, TOP + 7, 0, 6, 6, 6, "ffc92f" }, { "t", 3.6, TOP + 7, 0, 3.4, 3.4, 1, "ffc92f" }, { "t", -3.6, TOP + 7, 0, 3.4, 3.4, 1, "ffc92f" } })
local LOBBY = Vector3.new(0, D.TOP + 34, 0) -- a cloud above everything where people wait and watch
for i = 1, 14 do local a = i * 0.449 put({ { "s", math.cos(a) * 33, LOBBY.Y - 5, math.sin(a) * 33, 26, 12, 26, i % 2 == 0 and "ffffff" or "eef4ff" } }, nil, false) end
do
	for i = 0, 13 do local cf = CFrame.new(LOBBY) * CFrame.Angles(0, i * 0.4488, 0) local p = Instance.new("Part") p.Anchored, p.Size, p.CFrame, p.Material, p.Color, p.Parent = true, Vector3.new(17, 2, 18), cf * CFrame.new(0, -1, 33), Enum.Material.SmoothPlastic, Color3.new(1, 1, 1), world for k = -1, 1, 2 do local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(20, 24, 1), cf * CFrame.new(0, 11, 33 + k * 9), world end end
	local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(12, 1, 12), CFrame.new(LOBBY + Vector3.new(0, 0.6, 33)), 0, world
end
B.boardAt(world, CFrame.new(LOBBY + Vector3.new(0, 4, -46)) * CFrame.Angles(0, math.pi, 0), "HIGHEST CLIMBERS IN THE WORLD")
local slime = Instance.new("Part") slime.Name, slime.Shape, slime.Anchored, slime.CanCollide, slime.CanQuery, slime.Transparency, slime.Size, slime.CFrame, slime.Parent = "Slime", Enum.PartType.Cylinder, true, false, false, 1, Vector3.new(1, D.R * 2 + 30, D.R * 2 + 30), CFrame.new(0, -6, 0) * CFrame.Angles(0, 0, math.pi / 2), world -- only a mark; every screen draws the slime itself
world.Parent = W
---------------------------------------------------------------- the tower of this round
local steps, gifts, style, played, level = {}, {}, D.TOWERS[1], 0, -6
local function build(seed)
	if tower then tower:Destroy() end
	tower = Instance.new("Folder") tower.Name = "Tower"
	steps, gifts = D.make(seed, style), {}
	for n, s in ipairs(steps) do
		local p = Instance.new("Part")
		p.Anchored, p.Size, p.CFrame, p.Material, p.TopSurface, p.Name = true, s.size, CFrame.new(s.at - Vector3.new(0, s.size.Y / 2, 0)) * CFrame.Angles(0, s.turn, 0), Enum.Material.SmoothPlastic, Enum.SurfaceType.Smooth, "S" .. n
		p.Color = Kit.hex(s.kind == 2 and "c9b8a0" or s.kind == 3 and "ff4b8a" or style.c[(s.i + s.lane) % #style.c + 1])
		if s.kind == 3 then p.Material = Enum.Material.Neon end
		p.Parent = tower
		s.p, s.up = p, true
		if s.kind == 5 then table.insert(gifts, { id = #gifts + 1, at = s.at, on = true }) end
	end
	tower.Parent = W
end
local function crumble(n) local s = steps[n] if s.kind ~= 2 or s.fall or not s.up then return end s.fall = true B.all("crack", n) task.delay(0.9, function() if steps[n] ~= s then return end s.up, s.p.CanCollide, s.p.Transparency = false, false, 1 task.delay(2.6, function() if steps[n] ~= s then return end s.up, s.fall, s.p.CanCollide, s.p.Transparency = true, nil, true, 0 end) end) end
---------------------------------------------------------------- climbers
local function now() return os.clock() end
local function high(p) return math.clamp(math.floor(p.best / D.RISE + 0.3), 0, D.STEPS) end
local function cloud(plr) local a = rnd:NextNumber(0, 6.283) local h = S.put(plr, CFrame.lookAt(LOBBY + Vector3.new(math.cos(a) * 33, 4, math.sin(a) * 33), LOBBY + Vector3.new(0, 4, 0))) if h then h.WalkSpeed = 20 h.UseJumpPower = true h.JumpPower = 50 end end
local function left() local n = 0 for _, p in pairs(who) do if not p.out then n += 1 end end return n end
local ends = {}
local function finish(p, top)
	if p.out then return end
	p.out, p.top = true, top
	if top then table.insert(ends, p) p.place = #ends end
	B.all(top and "attop" or "slimed", p.id, S.pos(p) or Vector3.zero, p.place or 0)
	if p.plr then
		local h = high(p)
		if h >= D.STEPS / 2 then B.count(p.plr, "half") end
		if top then B.count(p.plr, "top") B.add(p.plr, "Tops", 1) end
		B.best(p.plr, "Best", top and D.STEPS or h)
		task.delay(top and 4 or 0, function() if p.plr and p.plr.Parent then cloud(p.plr) end end)
		B.tell(p.plr, "ended", top == true, p.place or 0, h)
	end
end
local function pop(p) -- the bubble lifts you to a step above the slime
	local best for _, s in ipairs(steps) do if s.up and s.at.Y > level + 9 and s.kind ~= 2 and s.kind ~= 4 and (not best or s.at.Y < best.at.Y) then best = s end end
	if not best then return false end
	p.bubbles -= 1
	S.put(p.plr, CFrame.new(best.at + Vector3.new(0, 5, 0)))
	B.tell(p.plr, "bubble", p.bubbles)
	return true
end
function B.on.shove(plr)
	local p, t = S.me(plr), now()
	if S.state ~= "play" or not p or p.out or t < p.shoveAt then return end
	p.shoveAt = t + 2.8
	local at, best, bd = S.pos(p), nil, nil
	if not at then return end
	for _, q in pairs(who) do if q ~= p and not q.out and t > q.safe then local v = S.pos(q) local d = v and (v - at).Magnitude if d and d < D.SHOVE and (not bd or d < bd) then best, bd = q, d end end end
	if not best then B.all("swing", p.id) return end
	local d = (S.pos(best) - at) * FLAT d = d.Magnitude > 0.1 and d.Unit or Vector3.new(1, 0, 0)
	best.safe = t + 3
	if best.plr then B.tell(best.plr, "knock", (d * 34 + Vector3.new(0, 20, 0)) * 0.9 ^ B.level(best.plr, "grip")) else best.dazed = t + 1.3 if rnd:NextNumber() < 0.45 and best.n then best.n = math.max(1, best.n - 4) best.hop = nil end end
	B.count(plr, "shove") B.earn(plr, 3)
	B.all("shoved", p.id, best.id)
end
---------------------------------------------------------------- bots hop from step to step
local function index(lane, i) return lane * D.STEPS + i end
local function think(p, dt)
	local t = now()
	if t < p.dazed then return end
	if not p.hop then
		local i = p.n + 1
		local from = Vector3.new(p.x, p.y, p.z)
		if i > D.STEPS then p.hop = { a = from, b = Vector3.new(rnd:NextNumber(-9, 9), TOP, rnd:NextNumber(-9, 9)), t = t, len = 0.9, top = true } return end
		local s = steps[index(p.lane, i)]
		if not s.up then p.dazed = t + 0.3 return end -- wait until it is back
		local slip = rnd:NextNumber() < p.clumsy and i > 3
		p.hop = { a = from, b = s.at + Vector3.new(rnd:NextNumber(-1.2, 1.2), 0, rnd:NextNumber(-1.2, 1.2)), t = t, len = rnd:NextNumber(0.62, 0.78), slip = slip, n = i }
	end
	local h = p.hop
	local k = math.min(1, (t - h.t) / h.len)
	local v = h.a:Lerp(h.b, k)
	p.x, p.y, p.z = v.X, v.Y + math.sin(k * math.pi) * 3.4, v.Z
	if k >= 1 then
		p.hop = nil
		if h.top then p.best = D.TOP finish(p, true) return end
		if h.slip then local d = math.max(1, h.n - rnd:NextInteger(2, 5)) p.n = d local s = steps[index(p.lane, d)] p.hop = { a = h.b, b = s.at, t = t, len = 0.5, n = d } p.dazed = 0 return end
		p.n = h.n
		p.best = math.max(p.best, v.Y)
		p.dazed = t + p.rest * rnd:NextNumber(0.4, 1.4)
	end
end
---------------------------------------------------------------- one step
local function step(dt)
	local t = now()
	for _, p in pairs(who) do
		if not p.out then
			if p.bot then think(p, dt) end
			local at = not p.out and S.pos(p)
			if at then
				p.lost = nil
				if p.plr then
					local _, h = B.body(p.plr)
					if h.FloorMaterial ~= Enum.Material.Air then
						local was = high(p)
						if at.Y < TOP + 3 then p.best = math.max(p.best, at.Y) end
						local more = high(p) - was
						if more > 0 then B.count(p.plr, "step", more) B.earn(p.plr, more * 0.8 * (1 + 0.15 * B.level(p.plr, "pay"))) end
					end
					for n, s in ipairs(steps) do if s.kind == 2 and s.up and not s.fall and math.abs(at.Y - s.at.Y) < 1.2 and ((s.at - at) * FLAT).Magnitude < s.size.Z * 0.62 then crumble(n) end end
					if at.Y > TOP - 1.5 and (at * FLAT).Magnitude < 18 then finish(p, true) end
					for _, g in ipairs(gifts) do if g.on and (g.at - at).Magnitude < 5 then g.on = false B.all("opened", g.id) B.count(p.plr, "gift") B.tell(p.plr, "gifted", B.earn(p.plr, 14 * (1 + 0.15 * B.level(p.plr, "pay")))) end end
				end
				if not p.out and at.Y < level then if not (p.plr and p.bubbles > 0 and pop(p)) then finish(p, false) end end
			elseif not p.out then p.lost = p.lost or t if t - p.lost > 1 then finish(p, false) end end
		end
	end
end
---------------------------------------------------------------- rounds
table.insert(B.ready, function(plr) plr:SetAttribute("Me", 0) S.name() end)
table.insert(B.gone, function(plr) local p = S.me(plr) if p then p.out, p.plr = true, nil S.name() end end)
function B.on.late(plr, s) if s.asked and now() - s.asked < 3 then return end s.asked = now() S.name() local l = {} for _, g in ipairs(gifts) do if g.on then table.insert(l, { g.id, g.at }) end end B.tell(plr, "gifts", l) end
build(1)
B.start(D.CFG)
task.spawn(function() while true do task.wait(0.1) B.all("pos", S.places()) end end)
task.spawn(function() while true do task.wait(0.5) local l = {} for id, p in pairs(who) do table.insert(l, { id, high(p), p.out == true, p.top == true }) end table.sort(l, function(a, b) if a[2] ~= b[2] then return a[2] > b[2] end return a[1] < b[1] end) B.all("high", l) end end)
while true do
	W:SetAttribute("Slime", -6) W:SetAttribute("SlimeV", 0)
	local pick = S.pause(D.BREAK, D.TOWERS)
	for id in pairs(who) do who[id] = nil end
	played += 1
	ends, level = {}, -6
	style = D.TOWERS[pick]
	W:SetAttribute("Tower", pick)
	game:GetService("Lighting").ClockTime = style.clock or 14
	build(rnd:NextInteger(1, 1000000))
	local list = S.ready()
	local n = math.max(D.CROWD, #list)
	for i = 1, n do
		local plr = list[i]
		local b = not plr and D.BOTS[(i - 1) % #D.BOTS + 1]
		local id = S.free()
		local lane = i % 2
		local s = steps[index(lane, 1)]
		local a = math.atan2(s.at.Z, s.at.X) - 0.35 - (i // 2) * 0.07
		local x, z = math.cos(a) * (D.R - 8), math.sin(a) * (D.R - 8)
		local p = { id = id, plr = plr, bot = plr == nil, name = plr and plr.DisplayName or b[1], c = plr and D.CFG.looks[plr:GetAttribute("Look") or 1].c or b[2], best = 0, shoveAt = 0, safe = 0, bubbles = plr and B.level(plr, "bubble") or 0, lane = lane, n = 0, x = x, y = 0, z = z, dazed = now() + rnd:NextNumber(3.2, 4.4), rest = rnd:NextNumber(0.16, 0.6), clumsy = rnd:NextNumber(0.01, 0.07) }
		who[id] = p
		if plr then plr:SetAttribute("Me", id) local h = S.put(plr, CFrame.lookAt(Vector3.new(x, 4, z), Vector3.new(s.at.X, 4, s.at.Z))) if h then h.WalkSpeed = 0 h.UseJumpPower = true h.JumpPower = 0 end end
	end
	S.name()
	S.set("play", 0)
	B.all("start", pick)
	local l = {} for _, g in ipairs(gifts) do table.insert(l, { g.id, g.at }) end B.all("gifts", l)
	task.wait(3)
	for _, p in pairs(who) do if p.plr then local _, h = B.body(p.plr) if h then h.WalkSpeed = 20 + B.level(p.plr, "feet") * 0.4 h.JumpPower = 58 + B.level(p.plr, "jump") * 1.6 end end end
	B.all("go")
	local last, began, sent = now(), now(), 0
	while left() > 0 and next(B.people) and now() - began < D.MAX do
		task.wait(0.05)
		local t = now()
		local dt = math.min(0.2, t - last)
		last = t
		local v = t - began > D.WAIT and math.min(4.6, 1.1 + (t - began - D.WAIT) * 0.034) * (style.rush or 1) or 0
		level += v * dt
		if t > sent then sent = t + 0.25 W:SetAttribute("Slime", level) W:SetAttribute("SlimeV", v) end
		step(dt)
		local people = 0 for _, p in pairs(who) do if p.plr and not p.out then people += 1 end end
		if people == 0 and #list > 0 and t - began > 4 then for _, p in pairs(who) do if p.bot and not p.out then p.rest = 0.02 p.clumsy = 0 end end if not S.hurry then S.hurry = t end if t - S.hurry > 8 then break end else S.hurry = nil end -- nobody left to wait for: end soon
	end
	S.hurry = nil
	W:SetAttribute("SlimeV", 0)
	S.set("end")
	local order = {} for _, p in pairs(who) do table.insert(order, p) end
	table.sort(order, function(a, b) if (a.place or 99) ~= (b.place or 99) then return (a.place or 99) < (b.place or 99) end if a.best ~= b.best then return a.best > b.best end return a.id < b.id end)
	for place, p in ipairs(order) do
		if p.plr and B.people[p.plr] then
			local c = B.earn(p.plr, (20 + high(p) * 0.9 + (p.top and 60 or 0) + (place == 1 and 80 or math.max(0, 36 - place * 6))) * (1 + 0.15 * B.level(p.plr, "pay")))
			B.count(p.plr, "play") if place == 1 then B.count(p.plr, "win") B.add(p.plr, "Wins", 1) S.win(p.plr) end
			B.tell(p.plr, "done", place, high(p), c)
		end
	end
	B.all("over", order[1] and order[1].name or "Nobody", order[1] and order[1].id or 0)
	task.wait(6)
	for _, p in pairs(who) do if p.plr and not p.out then cloud(p.plr) end p.out = true end
end

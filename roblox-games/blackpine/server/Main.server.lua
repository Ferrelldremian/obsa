-- Blackpine, the server: it decides every hit, every coin and every arrest. Screens only ask
local Players, RS, Run = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, M, C = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Make")), require(Shared:WaitForChild("Cars"))
local Guns = require(Shared:WaitForChild("Guns"))
local G, Save = require(script.Parent:WaitForChild("World")), require(script.Parent:WaitForChild("Save"))
local W, V, clock, rnd = workspace, Vector3.new, os.clock, Random.new()
local net, flow = Instance.new("RemoteEvent"), Instance.new("RemoteEvent")
net.Name, flow.Name = "Net", "Flow" net.Parent = RS flow.Parent = RS
local wreck, foes, carOf
local hooks, fires, smokes = {}, {}, {} -- what else happens when something explodes; burning ground; smoke
local garage = Instance.new("Folder") garage.Name = "Cars" garage.Parent = W
G.build()
local P, F, N, cars, on, bank = {}, {}, {}, {}, {}, { st = "idle", till = 0, taken = {} }
local ids, tills, step, start, K = 0, {}, {}, nil, {}
local function flat(v) return V(v.X, 0, v.Z) end
local function real(n) return type(n) == "number" and n == n and math.abs(n) < 1e6 end
local function newId() ids = ids % 60000 + 1 return ids end
local function tell(plr, ...) if plr and plr.Parent then net:FireClient(plr, ...) end end
local function all(...) net:FireAllClients(...) end
local function body(plr) local c = plr.Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h, c end end
local solid = RaycastParams.new() solid.IgnoreWater = true solid.FilterType = Enum.RaycastFilterType.Include solid.FilterDescendantsInstances = { G.folder, W.Terrain }
local function clear(a, b) return W:Raycast(a, b - a, solid) == nil end
local function sees(a, b) -- eyes, for the police: walls and smoke are in the way
	for _, s in ipairs(smokes) do local d = b - a local k = math.clamp((s.at - a):Dot(d) / math.max(1, d:Dot(d)), 0, 1) if (a + d * k - s.at).Magnitude < s.r then return false end end
	return clear(a, b)
end
local function floorAt(x, z, y) local h = W:Raycast(V(x, (y or G.H(x, z)) + 14, z), V(0, -60, 0), solid) return h and h.Position.Y or G.H(x, z) end
local LOOP = D.line(D.ROADS[1])
local function lane(i, side) -- a place on the big road: point number (may be a fraction), lane left or right
	local n = #LOOP
	local a, b = LOOP[math.floor(i - 1) % n + 1], LOOP[math.floor(i) % n + 1]
	local p, look = a:Lerp(b, i % 1), (b - a).Unit
	return p + look:Cross(Vector3.yAxis) * side, look
end
---------------------------------------------------------------- what a player has
local function push(plr)
	local p = P[plr]
	if not p or p.soon then return end
	p.soon = true
	task.delay(0.1, function()
		p.soon = nil
		if not P[plr] then return end
		local s = p.s
		local guns = {} for i in ipairs(D.GUNS) do guns[i] = s.guns[i] == true or p.lend == i end
		tell(plr, "me", { cash = s.cash, carry = s.carry, rep = s.rep, story = s.story, guns = guns, gun = p.gun, items = s.items, pines = s.pines, odd = s.odd, cars = s.cars, up = s.up, role = p.role, stars = p.stars, jail = p.jail and math.max(0, p.jail - clock()) or nil, best = s.best, jobs = s.jobs, seen = s.seen, busy = p.q ~= nil })
		local _, name = D.rank(s.rep)
		p.ls.Rank.Value, p.ls.Cash.Value = name, s.cash
	end)
end
local function gain(plr, n, where) -- loose money: safe only after it is stashed
	local p = P[plr] if not p then return end
	n = math.floor(n * (1 + 0.12 * p.s.up.bag) + 0.5)
	p.s.carry += n tell(plr, "cash", n, where) push(plr)
end
local function pay(plr, n, rep) local p = P[plr] if not p then return end p.s.cash += n if n > 0 then tell(plr, "cash", n) end
	if rep and rep > 0 then local a = D.rank(p.s.rep) p.s.rep += rep local b, name = D.rank(p.s.rep) if b > a then tell(plr, "rank", name) end end
	push(plr)
end
local function star(plr, n, add) -- at least n stars, or n more
	local p = P[plr]
	if not p or p.role ~= "outlaw" or p.jail then return end
	local t = p.q and p.q.m.steps[p.q.n]
	local most = t and t.k ~= "lose" and t.k ~= "hunt" and (t.stars or 2) or 5 -- while a job keeps you in one place it doesn't get worse
	local v = math.max(p.stars, math.clamp(add and p.stars + n or math.max(p.stars, n), 0, most))
	p.seen = clock() local b = body(plr) if b then p.spot = b.Position end
	if v ~= p.stars then if v > p.stars then tell(plr, "stars", v) end p.stars = v plr:SetAttribute("Stars", v) push(plr) end
end
local function calm(plr) local p = P[plr] if p and p.stars > 0 then p.stars = 0 plr:SetAttribute("Stars", 0) tell(plr, "stars", 0) push(plr) end end
---------------------------------------------------------------- real cars
local dent
local function boom(at, r, dmg, by) -- by: whose explosion. It never hurts players who are not in a fight with him
	all("boom", at, r)
	for plr in pairs(P) do if not by or plr == by or foes(by, plr) then local b, h = body(plr) if b then local d = (b.Position - at).Magnitude if d < r then P[plr].hurtAt = clock() h:TakeDamage(dmg * (1 - d / r * 0.6) * (plr == by and 0.5 or 1)) tell(plr, "hurt", at) end end end end
	for _, f in pairs(F) do local d = (f.pos - at).Magnitude if d < r and not f.dead then step.hit(f, dmg * 2.2 * (1 - d / r * 0.5), by) end end
	if not by then return end
	for _, n in pairs(N) do local d = (n.pos - at).Magnitude if d < r + 7 and not n.dead then if n.hp then n.hp -= dmg * 2 * (1 - d / (r + 7) * 0.5) if n.kind == "cop" or n.kind == "air" then star(by, 2) end if n.hp <= 0 then wreck(n, by) end elseif n.kind == "traffic" then n.scared = clock() + 14 star(by, 1) end end end
	for _, c in pairs(cars) do local d = (c.root.Position - at).Magnitude local o = c.own if d < r + 5 and (not o or o == by or foes(by, o)) then dent(c, dmg * 1.6 * (1 - d / (r + 5) * 0.5), by) end end
	for _, f in ipairs(hooks) do f(at, r, by) end
end
local function scrap(c, bang)
	if c.gone then return end
	c.gone = true cars[c.id] = nil
	if c.own and P[c.own] and P[c.own].car == c then P[c.own].car = nil end
	if bang then
		local at = c.root.Position
		for _, s in ipairs(c.model:GetChildren()) do if s:IsA("Seat") or s:IsA("VehicleSeat") then local h = s.Occupant if h then h.Sit = false h:TakeDamage(45) end end end
		boom(at, 18, 55)
	end
	for plr, p in pairs(P) do if p.q and p.q.car == c then step.fail(plr, bang and "The car is wrecked" or "The car is gone") end end
	task.delay(bang and 0.05 or 0, function() c.model:Destroy() end)
end
function dent(c, n, by) if c.gone then return end c.hp -= n c.model:SetAttribute("HP", math.max(0, c.hp / c.max)) if by then c.by = by end if c.hp <= 0 then scrap(c, true) end end
local function driverOf(c) local s = c.model:FindFirstChild("Drive") local h = s and s.Occupant return h and Players:GetPlayerFromCharacter(h.Parent) end
local function makeCar(key, paint, x, z, turn, kind, own, y)
	local cf = CFrame.new(x, floorAt(x, z, y) + 2.4, z) * CFrame.Angles(0, turn, 0)
	local model, root = C.build(key, paint, cf, garage, true)
	local id = newId()
	local tough = own and P[own] and P[own].s.up.plate or 0
	local c = { id = id, model = model, root = root, key = key, hp = C.LIST[key].hp * (1 + 0.15 * tough), kind = kind, own = own, idle = clock(), sim = C.new(root, key) }
	c.max = c.hp cars[id] = c
	model:SetAttribute("Id", id) model:SetAttribute("Key", key) model:SetAttribute("Kind", kind) model:SetAttribute("HP", 1) model:SetAttribute("Own", own and own.UserId or 0)
	local seat = model.Drive
	seat:GetPropertyChangedSignal("Occupant"):Connect(function()
		local plr = driverOf(c)
		c.idle = clock()
		if plr then root.Anchored = false pcall(function() root:SetNetworkOwner(plr) end) if P[plr] then P[plr].inCar = c end
		else pcall(function() root:SetNetworkOwner(nil) end) end
	end)
	return c
end
local cast = function(from, dir) local h = W:Raycast(from, dir, solid) if h then return h.Position, h.Normal, h.Distance end end
local function nearCar(at, r) for _, c in pairs(cars) do if (c.root.Position - at).Magnitude < r then return c end end end
function carOf(plr) local _, h = body(plr) local s = h and h.SeatPart if s and s.Parent then return cars[s.Parent:GetAttribute("Id") or 0], s.Name == "Drive" end end
function on.enter(plr, p, id)
	local r, h = body(plr)
	local c = cars[id]
	if not r or not c or p.jail or h.SeatPart or (c.root.Position - r.Position).Magnitude > 22 then return end
	local seat = c.model:FindFirstChild("Drive")
	local mine = c.own == nil or c.own == plr
	if not mine or seat.Occupant or (c.kind == "patrol" and p.role ~= "deputy" and p.role ~= "outlaw") then seat = nil for _, s in ipairs(c.model:GetChildren()) do if s.Name == "Ride" and not s.Occupant then seat = s break end end end
	if not seat then tell(plr, "say", mine and "No free seat" or "This car is locked") return end
	seat:Sit(h)
	if c.kind == "patrol" and p.role == "outlaw" and seat.Name == "Drive" then star(plr, 2) end
end
function on.exit(plr) local r, h = body(plr) local c = r and carOf(plr) if c then local cf = c.root.CFrame h.Sit = false task.delay(0.1, function() if r.Parent then local at = cf * CFrame.new(-7, 1.5, 0) r.CFrame = CFrame.new(at.Position) * CFrame.Angles(0, select(2, cf:ToEulerAnglesYXZ()), 0) end end) end end
function on.crash(plr, p, n) local c, drive = carOf(plr) if c and drive and real(n) and clock() > (p.crashAt or 0) then p.crashAt = clock() + 0.3 dent(c, math.clamp(n, 0, 60)) if C.LOOK[C.LIST[c.key].look].lean and n > 30 then local _, h = body(plr) on.exit(plr) if h then h:TakeDamage(12) end tell(plr, "say", "You fell off") end end end
function on.ram(plr, p, id) -- driving into a car that runs
	local n, c, d = N[id], carOf(plr)
	if not n or not d or not n.hp or n.dead or (n.pos - c.root.Position).Magnitude > 26 or clock() < (p.ramAt or 0) then return end
	p.ramAt = clock() + 0.4
	n.hp -= math.clamp((c.root.AssemblyLinearVelocity - n.look * n.v).Magnitude * 1.3, 15, 130) n.v *= 0.8
	if n.hp <= 0 then wreck(n, plr) end
end
function on.flip(plr) local c, drive = carOf(plr) if c and drive then local _, y = c.root.CFrame:ToEulerAnglesYXZ() c.root.CFrame = CFrame.new(c.root.Position + V(0, 4, 0)) * CFrame.Angles(0, y, 0) end end
local function beside(at) -- a free place on the nearest road
	local _, ro, i = D.near(at.X, at.Z)
	local l = D.line(ro)
	for k = 0, 12 do
		local j = math.clamp(i + (k % 2 == 0 and k or -k) * 2, 1, #l - 1)
		local look = (l[j + 1] - l[j]).Unit
		local q = l[j] + look:Cross(Vector3.yAxis) * (ro.w / 2 - 8)
		if not nearCar(q, 20) then return q, math.atan2(-look.X, -look.Z) end
	end
	return l[i], 0
end
function on.call(plr, p, key) -- have your own car brought to you
	local r = body(plr)
	if not r or p.jail or (p.role == "outlaw" and not p.s.cars[key]) or clock() < (p.callAt or 0) then return end
	if p.role == "deputy" then key = "cruiser" end
	if p.stars > 0 then tell(plr, "say", "Nobody brings you a car while you're wanted") return end
	if p.car and driverOf(p.car) then tell(plr, "say", "You're using it") return end
	p.callAt = clock() + 4
	if p.car then scrap(p.car) end
	local q, a = beside(r.Position)
	p.car = makeCar(key, p.role == "deputy" and nil or C.PAINT[p.s.cars[key]], q.X, q.Z, a, p.role == "deputy" and "patrol" or "own", plr, q.Y)
	tell(plr, "say", "Your " .. C.LIST[key].n .. " is on the road 🚗") tell(plr, "ping", q)
end
---------------------------------------------------------------- guns and hits
local function arm(plr, c)
	local p = P[plr]
	if not p then return end
	local old = c:FindFirstChild("Gun") if old then old:Destroy() end
	if p.jail or p.gun == 0 then return end
	local g = D.GUNS[p.gun]
	local t, h = Instance.new("Tool"), Instance.new("Part")
	t.Name, t.CanBeDropped, t.RequiresHandle = "Gun", false, true
	h.Name, h.Size, h.Color, h.Material, h.Massless, h.CanCollide, h.CanQuery, h.CanTouch = "Handle", V(0.35, 0.9, 0.45), M.hex("17181a"), Enum.Material.SmoothPlastic, true, false, false, false
	h.Parent = t
	Guns.dress(M, h, g.id, g.len, t)
	t.Parent = c
end
function on.gun(plr, p, i) if i ~= 0 and (type(i) ~= "number" or not D.GUNS[i] or not (p.s.guns[i] or p.lend == i)) or p.jail then return end p.gun = i if i > 0 and p.s.guns[i] then p.s.gun = i end plr:SetAttribute("Gun", i) if plr.Character then arm(plr, plr.Character) end push(plr) end
function foes(a, b) local p, q = P[a], P[b] return p and q and a ~= b and p.role ~= q.role and (p.role == "deputy" and q.stars > 0 or q.role == "deputy" and p.stars > 0) and not p.jail and not q.jail end
local function hurt(plr, n, from)
	local r, h = body(plr)
	local p = P[plr]
	if not r or p.jail or clock() < (p.safeTill or 0) then return end
	local c = carOf(plr)
	if c then dent(c, n * 1.5) n *= 0.35 end
	p.hurtAt = clock()
	if p.q and p.q.story and p.q.story == p.lostAt then n *= 0.86 ^ math.min(p.lost, 5) end -- lost this job before: they hit a little softer each time
	h:TakeDamage(n * 0.9 ^ p.s.up.vest) tell(plr, "hurt", from)
end
function wreck(n, by) -- a car that lives as numbers
	if n.dead then return end
	n.dead, n.v = clock(), 0
	all("boom", n.pos, 14)
	if n.kind == "cop" or n.kind == "air" then if by then star(by, 1, true) if n.kind == "air" then gain(by, 400) end end n.goneAt = clock() + 6 elseif n.kind == "truck" then n.goneAt = clock() + 100 n.loot = 3 if by then star(by, 3) end all("say", "The cash truck has been stopped!") else n.goneAt = clock() + 90 end
end
function step.hit(f, n, plr)
	if f.dead or f.safe then return end
	f.hp -= n f.mad = plr
	if f.hp > 0 then return end
	f.dead = true F[f.id] = nil
	all("ko", f.id, f.pos)
	if f.k == "tank" then boom(f.pos + V(0, 2, 0), 26, 80, plr) end
	local p = plr and P[plr]
	if p then
		if f.t.pay > 0 then if p.role == "deputy" then pay(plr, f.t.pay * 2, 4) else gain(plr, f.t.pay, f.pos + V(0, 4, 0)) pay(plr, 0, 3) end end
		if f.t.cop and not f.m and p.role == "outlaw" then p.copKills = (p.copKills or 0) + 1 star(plr, p.copKills % 3 == 0 and 1 or 0, true) end
	end
end
function on.shoot(plr, p, from, to, hits, ammo) -- the screen says what it hit, the server checks that it could be true
	local r, h = body(plr)
	if not r or p.jail or p.gun == 0 or typeof(from) ~= "Vector3" or typeof(to) ~= "Vector3" or type(hits) ~= "table" or not real(to.X + to.Y + to.Z) then return end
	local g, t = D.GUNS[p.gun], clock()
	if t < p.shot then return end
	p.shot = math.max(p.shot + 0.75 / g.rate, t - 0.2 / g.rate + 0.5 / g.rate)
	from = r.Position + V(0, 1.6, 0)
	if (to - from).Magnitude > g.range + 40 then to = from + (to - from).Unit * g.range end
	for o in pairs(P) do if o ~= plr then tell(o, "tr", plr.UserId, to, p.gun) end end
	if g.boom then -- something that flies there and explodes
		local w = W:Raycast(from, to - from, solid) if w then to = w.Position end
		local s = math.clamp((to - from).Magnitude / g.fly, 0.05, 6)
		all("rocket", from, to, s, g.id == "rocket")
		if #hits >= 2 and hits[1] == 2 and N[hits[2]] then local n = N[hits[2]] task.delay(s, function() boom((n.pos - to).Magnitude < 60 and not n.dead and n.pos or to, g.boom, g.dmg, plr) end) else task.delay(s, function() boom(to, g.boom, g.dmg, plr) end) end
		return
	end
	if not g.melee and p.role == "outlaw" and not p.q and p.stars == 0 and not p.told and math.abs(from.X) < 300 and from.Z > 480 and from.Z < 780 then p.told = true task.delay(3.5, function() p.told = nil if P[plr] and not p.q and not p.jail and p.stars == 0 then star(plr, 1) tell(plr, "say", "Somebody in town called the sheriff") end end) end
	if not g.melee then for _, n in pairs(N) do if n.kind == "cop" and (n.pos - from).Magnitude < 160 then star(plr, 1) end end end
	local ray = (to - from).Magnitude > 0.1 and (to - from).Unit or V(0, 0, -1)
	local done, total = 0, 0
	for i = 1, math.min(#hits, g.many * 2), 2 do
		local kind, id = hits[i], hits[i + 1]
		if not real(kind) or not real(id) then break end
		local head = kind > 10 if head then kind -= 10 end
		local at, size, hit
		local dmg = g.dmg * (head and 1.8 or 1)
		if kind == 1 and F[id] then local f = F[id] at, size = f.pos + V(0, 3, 0), 6 hit = function() step.hit(f, dmg, plr) end
		elseif kind == 2 and N[id] then local n = N[id] at, size = n.pos, 13 hit = function() if n.hp and not n.dead then n.hp -= dmg n.by = plr if n.kind == "parked" then star(plr, 1) end if n.kind == "cop" or n.kind == "air" then star(plr, 2) end if n.hp <= 0 then wreck(n, plr) end elseif n.kind == "traffic" then n.scared = t + 12 star(plr, 1) end end
		elseif kind == 3 then local o = Players:GetPlayerByUserId(id) if o and foes(plr, o) then local b = body(o) if b then at, size = b.Position, 9 hit = function() hurt(o, dmg * 0.6, from) P[o].by = plr end end end
		elseif kind == 4 and cars[id] then local c = cars[id] local o = driverOf(c) if o ~= plr and (not c.own or o and foes(plr, o)) then at, size = c.root.Position, 13 hit = function() dent(c, dmg * 0.7, plr) end end end
		if at then
			local far = (at - from).Magnitude
			local off = ((at - from) - ray * (at - from):Dot(ray)).Magnitude
			if far < g.range + 16 and (off < size + far * 0.05 or far < 14) and done < g.many and (kind ~= 1 or clear(from, at + V(0, 1, 0)) or clear(from, at)) then done += 1 total += dmg hit() end
		end
	end
	if total > 0 then tell(plr, "hit", math.floor(total + 0.5)) end
end
function on.throw(plr, p, i, dir) -- a grenade, a firebottle or a smoke can
	local r = body(plr)
	local q, now = D.THROW[i], clock()
	if not r or not q or p.jail or carOf(plr) or now < (p.threw or 0) or typeof(dir) ~= "Vector3" or not real(dir.X + dir.Y + dir.Z) or dir.Magnitude < 0.5 or (p.s.items[q.id] or 0) < 1 then return end
	p.threw = now + 0.6 p.s.items[q.id] -= 1 push(plr)
	local v = dir.Unit * 74 + V(0, 20, 0) + r.AssemblyLinearVelocity * 0.4
	local from = r.Position + V(0, 2, 0) + dir.Unit * 1.5
	local at, s = from, 0
	while s < 4 do local w = v * 0.05 local h = W:Raycast(at, w, solid) if h then at = h.Position + h.Normal * 0.6 break end at += w v -= V(0, 5, 0) s += 0.05 end
	all("toss", i, from, dir.Unit * 74 + V(0, 20, 0) + r.AssemblyLinearVelocity * 0.4, s, at)
	task.delay(q.fuse and math.max(q.fuse, s) or s, function()
		if q.boom then boom(at, q.boom, q.dmg, plr) return end
		local o = { at = at + V(0, q.id == "smoke" and 5 or 0, 0), r = q.r, till = clock() + q.secs, by = plr }
		table.insert(q.id == "fire" and fires or smokes, o) all(q.id == "fire" and "fire" or "smoke", at, q.r, q.secs)
	end)
end
local function burn(dt, now)
	for i = #smokes, 1, -1 do if now > smokes[i].till then table.remove(smokes, i) end end
	for i = #fires, 1, -1 do local o = fires[i]
		if now > o.till then table.remove(fires, i) else
			for _, f in pairs(F) do if not f.dead and (f.pos - o.at).Magnitude < o.r then step.hit(f, 30 * dt, o.by) end end
			for plr in pairs(P) do if plr == o.by or foes(o.by, plr) then local r, h = body(plr) if r and (r.Position - V(0, 3, 0) - o.at).Magnitude < o.r * 0.85 then P[plr].hurtAt = now h:TakeDamage(16 * dt) if now > (P[plr].singe or 0) then P[plr].singe = now + 0.6 tell(plr, "hurt", o.at) end end end end
		end
	end
end
---------------------------------------------------------------- people drawn by the screens
local function person(k, x, z, y)
	local t = D.FOES[k]
	local f = { id = newId(), k = k, t = t, hp = t.hp, max = t.hp, pos = V(x, floorAt(x, z, y), z), a = rnd:NextNumber() * 6, next = clock() + rnd:NextNumber(0.6, 2), side = rnd:NextNumber() < 0.5 and -1 or 1 }
	f.home = f.pos F[f.id] = f
	return f
end
local function spread(k, r0, r1) -- a free place on the open ground of a site
	local p = type(k) == "string" and D.at(k) or k
	for _ = 1, 24 do
		local a, d = rnd:NextNumber() * 6.283, rnd:NextNumber(r0, r1)
		local x, z = p.X + math.cos(a) * d, p.Z + math.sin(a) * d
		local y = floorAt(x, z, p.Y + 20)
		if math.abs(y - G.H(x, z)) < 1.6 and math.abs(y - p.Y) < 9 then return x, z, y end
	end
	return p.X + rnd:NextNumber(-6, 6), p.Z + rnd:NextNumber(-6, 6), p.Y
end
local function crew(plr, list, at, r0, r1) local o = {} local n = 0 for _ in pairs(P) do n += 1 end for k, c in pairs(list) do for _ = 1, c do local x, z, y = spread(at, r0, r1) local f = person(k, x, z, y) f.m = plr f.hp *= 1 + 0.12 * (n - 1) f.max = f.hp table.insert(o, f) end end return o end
local function away(l) for _, f in ipairs(l) do if not f.dead then f.dead = true F[f.id] = nil end end end
local function left(l) local n = 0 for _, f in ipairs(l) do if not f.dead then n += 1 end end return n end
local function think(f, dt, now)
	local t = f.t
	if t.thing then return end
	local best, bd
	for plr, p in pairs(P) do
		local ok = not p.jail and (t.cop and (plr == f.q or f.m == plr) or not t.cop)
		local r, h = body(plr)
		if ok and r then local d = (r.Position - f.pos).Magnitude if not bd or d < bd then best, bd = plr, d end end
	end
	if not best or bd > 330 then return end
	if not t.cop and not f.mad and bd > (t.reach > 200 and 300 or 130) then return end
	local r, h = body(best)
	local p = P[best]
	local eye = f.pos + V(0, 4.4, 0)
	local see = sees(eye, r.Position + V(0, 1, 0))
	local to = flat(r.Position - f.pos)
	local dir = to.Magnitude > 0.1 and to.Unit or V(0, 0, 1)
	f.a = math.atan2(-dir.X, -dir.Z)
	local soft = t.cop and p.stars <= 1 and not f.m -- one star: they only want to arrest you
	local want = Vector3.zero
	if soft then want = bd > 5 and dir or want
	elseif not see or bd > t.reach * 0.85 then want = dir
	elseif bd < t.good * 0.5 then want = -dir
	else want = dir:Cross(Vector3.yAxis) * f.side * (now % 5 < 3 and 0.7 or 0) end
	if rnd:NextNumber() < 0.02 then f.side = -f.side end
	if f.m and not t.cop and flat(f.pos + want * 4 - f.home).Magnitude > 62 then want = flat(f.home - f.pos) want = want.Magnitude > 1 and want.Unit or Vector3.zero end
	for _, o in pairs(F) do if o ~= f then local s = flat(f.pos - o.pos) local d = s.Magnitude if d < 4 and d > 0.05 then want += s.Unit * 0.6 end end end
	if want.Magnitude > 0.05 then
		if want.Magnitude > 1 then want = want.Unit end
		local s = want * t.run * dt
		if W:Raycast(f.pos + V(0, 2.4, 0), want * 3.4, solid) then local o = want:Cross(Vector3.yAxis) * f.side s = o * t.run * dt if W:Raycast(f.pos + V(0, 2.4, 0), o * 3.4, solid) then s = Vector3.zero f.side = -f.side end end
		local x, z = f.pos.X + s.X, f.pos.Z + s.Z
		local y = floorAt(x, z, f.pos.Y - 9)
		if y - f.pos.Y < 3.5 then f.pos = V(x, y, z) end
		f.go = s.Magnitude > 0.01
	else f.go = false end
	if t.cop and p.role == "outlaw" and not f.m then
		if see then p.seen, p.spot = now, r.Position end
		local busy = p.q and p.q.m.steps[p.q.n].k == "hold"
		if bd < 8 and see and not busy and (soft or h.Health < 30) and r.AssemblyLinearVelocity.Magnitude < 13 then if not p.held then tell(best, "say", "They're arresting you. MOVE!") end p.held = (p.held or 0) + dt * (p.heldAt == now and 0 or 1) p.heldAt = now if p.held > 3.2 then step.bust(best) return end end
	end
	if now > f.next and not soft and see and bd < t.reach then
		f.next = now + t.rate * rnd:NextNumber(0.8, 1.3)
		local fire = function()
			if f.dead or not r.Parent then return end
			local speed = flat(r.AssemblyLinearVelocity).Magnitude
			local odds = math.clamp(0.72 - bd / t.reach * 0.38 - speed * 0.009, 0.1, 0.75)
			if (not f.boldAt or now < f.boldAt) then f.boldAt = f.boldAt or now + 1.2 odds *= 0.4 end -- the first shots mostly miss
			local good = rnd:NextNumber() < odds
			local at = r.Position + (good and V(0, 0.5, 0) or V(rnd:NextNumber(-3, 3), rnd:NextNumber(-1, 3), rnd:NextNumber(-3, 3)))
			all("fshot", f.id, at, t.reach > 200)
			if good and clear(eye, r.Position) then hurt(best, t.dmg * (next(P, next(P)) == nil and 0.8 or 1), f.pos) end
		end
		if t.aim then all("aim", f.id, best.UserId, t.aim) task.delay(t.aim, fire) else fire() end
	end
end
---------------------------------------------------------------- cars that live as numbers: traffic, police, the ones that run
local KEYS = {} for k in pairs(C.LIST) do table.insert(KEYS, k) end table.sort(KEYS)
local KI = {} for i, k in ipairs(KEYS) do KI[k] = i end
RS:SetAttribute("Keys", table.concat(KEYS, " "))
local function numCar(kind, key, o) o.id, o.kind, o.key, o.v, o.paint = newId(), kind, key, o.v or 0, o.paint or 0 o.look = V(0, 0, -1) o.pos = o.pos or Vector3.zero N[o.id] = o return o end
local function along(n, dt) -- follows its lane
	n.i += n.v * n.dir * dt / 8
	local p, look = lane(n.i, n.side * n.dir)
	n.pos, n.look = p + V(0, 2.4 + (n.high or 0), 0), look * n.dir
end
local ROUTES = D.routes()
local function ride(n, dt) -- traffic follows its route
	local R = ROUTES[n.route] local m = #R.p
	n.s = (n.s - 1 + n.v * dt / 8) % m + 1
	local i = math.floor(n.s) local a, b = R.p[i], R.p[i % m + 1]
	local k = (b - a).Magnitude > 0.05 and (b - a).Unit or n.look
	n.pos = a:Lerp(b, n.s - i) + k:Cross(Vector3.yAxis) * (n.off or 0) + V(0, 2.4, 0)
	local l = n.look:Lerp(k, math.min(1, dt * 7)) n.look = l.Magnitude > 0.05 and l.Unit or k
end
local function blocked(n, d) -- what is in the way: 1 another driver, 2 a player or his car
	local p, right = n.pos, n.look:Cross(Vector3.yAxis)
	local function ahead(at, w, r) local o = at - p return o.Magnitude < r and o:Dot(n.look) > 0 and math.abs(o:Dot(right)) < w and math.abs(o.Y) < 14 end
	for _, c in pairs(cars) do if ahead(c.root.Position, 7, d) then return 2 end end
	for plr in pairs(P) do local r = body(plr) if r and ahead(r.Position, 5, d) then return 2 end end
	for _, q in pairs(N) do if q ~= n and q.kind == "traffic" and n.look:Dot(q.look) > -0.4 and ahead(q.pos, 5.5, d) then return 1 end end
end
local function traffic(n, dt, now)
	local R = ROUTES[n.route] local m, i = #R.p, math.floor(n.s)
	local stop = blocked(n, 16 + n.v * 0.45)
	local lim = n.cruise for k = 0, 3 do lim = math.min(lim, R.lim[(i + k - 1) % m + 1]) end
	local scared = n.scared and now < n.scared
	local red = false
	if not scared then for k = 1, 2 do local q = R.stop[(i + k - 1) % m + 1] if q and select(q[2], D.signal(q[1], W:GetServerTimeNow())) ~= "g" then red = true end end end
	n.stuck = stop and not red and n.v < 3 and (n.stuck or 0) + dt or 0
	if stop == 2 and n.stuck > 0.8 and now > (n.honk or 0) then n.honk = now + 2.6 + rnd:NextNumber() * 2 all("honk", n.id) end
	if n.stuck > 3.2 then n.stuck, n.round = 0, now + 3.5 end -- waited long enough: drive round it over the shoulder
	local round = n.round and now < n.round
	n.off = (n.off or 0) + ((round and 11 or 0) - (n.off or 0)) * math.min(1, dt * 2)
	local want = red and 0 or round and 16 or stop and not scared and 0 or scared and 84 or lim
	n.v += math.clamp(want - n.v, -70 * dt, 20 * dt)
	ride(n, dt)
end
local function onFoot(plr) local k = 0 for _, f in pairs(F) do if f.t.cop and (f.q == plr or f.m == plr) then k += 1 end end return k end
local function chaser(n, dt, now)
	local r = n.q.Parent and P[n.q] and P[n.q].stars > 0 and body(n.q)
	if not r then n.v = math.max(0, n.v - 60 * dt) n.goneAt = n.goneAt or now + 7 return end
	n.goneAt = nil
	local p = P[n.q]
	local real_ = (r.Position - n.pos).Magnitude
	if real_ < 150 and sees(n.pos + V(0, 5, 0), r.Position + V(0, 2, 0)) then p.seen, p.spot = now, r.Position end
	local known = now - p.seen < 2.5 -- after that they only know where you were last
	local goal = known and r.Position or p.spot or r.Position
	local to = flat(goal - n.pos)
	local d = to.Magnitude
	if real_ > 700 then n.goneAt = now return end
	local target = known and r.AssemblyLinearVelocity.Magnitude or 60
	if not known and d < 40 then n.v = math.max(0, n.v - 60 * dt) return end
	if n.out then -- its men are on foot
		if d > 120 or left(n.out) == 0 and now > n.outAt + 14 then away(n.out) n.out = nil n.rest = now + 3 else n.v = 0 return end
	elseif d < 46 and target < 16 then
		n.v = math.max(0, n.v - 150 * dt)
		if n.v < 6 and now > (n.rest or 0) and onFoot(n.q) < ({ 2, 2, 3, 4, 5 })[p.stars] then n.out = {} n.outAt = now for s = -1, 1, 2 do local at = n.pos + n.look:Cross(Vector3.yAxis) * s * 6 local f = person(p.stars >= 4 and "swat" or "cop", at.X, at.Z, n.pos.Y) f.q = n.q table.insert(n.out, f) end end
		return
	end
	local aim = to
	if d > 80 then -- far away: use the road
		local d1, ro, i = D.near(n.pos.X, n.pos.Z)
		local d2, _, j = D.near(goal.X, goal.Z, table.find(D.ROADS, ro))
		if d1 < 60 and d2 < 90 and i ~= j then
			local l = D.line(ro) local s = j > i and 1 or -1
			if ro.loop and math.abs(j - i) > #l / 2 then s = -s end
			local ahead = (i + s * 5 - 1) % #l + 1 if not ro.loop then ahead = math.clamp(i + s * 5, 1, #l) end
			aim = flat(l[ahead] + (l[ahead] - n.pos).Unit:Cross(Vector3.yAxis) * (n.id % 2 == 0 and 6 or -6) - n.pos)
		end
	else aim = known and to + r.AssemblyLinearVelocity * V(1, 0, 1) * 0.35 or to end
	if aim.Magnitude > 0.5 then
		local a, b = n.look, aim.Unit
		if W:Raycast(n.pos + V(0, 1, 0), a * 18, solid) then b = (b + a:Cross(Vector3.yAxis) * (n.id % 2 == 0 and 1.6 or -1.6)).Unit n.v = math.min(n.v, 34) end
		local turn = math.clamp(math.atan2(a.X * b.Z - a.Z * b.X, a:Dot(b)), -2.5 * dt, 2.5 * dt)
		n.look = V(a.X * math.cos(turn) - a.Z * math.sin(turn), 0, a.X * math.sin(turn) + a.Z * math.cos(turn)).Unit
		local top = 76 + 13 * p.stars -- a fast car can outrun them, an old one has to hide
		local want = math.clamp(d > 60 and top or d < 15 and target or target + 10 + p.stars * 3, 22, top) * math.clamp(n.look:Dot(b), 0.35, 1)
		n.v += math.clamp(want - n.v, -120 * dt, 58 * dt)
	end
	local q = n.pos + n.look * n.v * dt
	for _, o in pairs(N) do if o ~= n and (o.kind == "cop") then local s = flat(q - o.pos) if s.Magnitude < 14 and s.Magnitude > 0.1 then q += s.Unit * 14 * dt end end end
	n.pos = V(q.X, floorAt(q.X, q.Z, n.pos.Y) + 2.4, q.Z)
	if d < 14 and now > (n.ram or 0) then local c = carOf(n.q) if c and math.abs(n.v - target) > 14 then n.ram = now + 1.8 dent(c, 5 + math.abs(n.v - target) * 0.2) end end
end
local function falling(n, dt) if n.pos.Y > floorAt(n.pos.X, n.pos.Z, n.pos.Y) + 3 then n.fall = (n.fall or 0) + 60 * dt n.pos += V(0, -n.fall * dt, 0) + n.look * 20 * dt if n.pos.Y <= floorAt(n.pos.X, n.pos.Z, n.pos.Y) + 3 then all("boom", n.pos, 20) end end end
local function flier(n, dt, now) -- the police helicopter: circles over you, tells the others where you are, shoots at four stars
	local r = n.q.Parent and P[n.q] and P[n.q].stars > 1 and body(n.q)
	if n.dead then falling(n, dt) return end
	if not r then n.goneAt = n.goneAt or now + 5 n.pos += (n.look * 60 + V(0, 14, 0)) * dt return end
	n.goneAt = nil
	local p = P[n.q]
	local seen = (r.Position - n.pos).Magnitude < 260 and sees(n.pos - V(0, 3, 0), r.Position + V(0, 2, 0))
	if seen then p.seen, p.spot = now, r.Position end
	local goal = (seen and r.Position + r.AssemblyLinearVelocity * V(0.6, 0, 0.6) or p.spot or r.Position)
	n.a = (n.a or 0) + dt * 0.45
	local want = goal + V(math.cos(n.a) * 46, 0, math.sin(n.a) * 46)
	want = V(want.X, math.max(floorAt(want.X, want.Z, 700 - 14), goal.Y) + 50, want.Z)
	local to = want - n.pos
	n.vel = (n.vel or Vector3.zero):Lerp(to.Magnitude > 1 and to.Unit * math.min(112, to.Magnitude * 1.4) or Vector3.zero, math.min(1, dt * 1.6))
	n.pos += n.vel * dt n.v = flat(n.vel).Magnitude
	local face = flat(goal - n.pos) if face.Magnitude > 2 then n.look = n.look:Lerp(face.Unit, math.min(1, dt * 2)) n.look = n.look.Magnitude > 0.05 and n.look.Unit or face.Unit end
	if p.stars >= 4 and seen and now > (n.fireAt or 0) and (r.Position - n.pos).Magnitude < 170 then
		n.fireAt = now + 0.5
		local good = rnd:NextNumber() < math.clamp(0.42 - r.AssemblyLinearVelocity.Magnitude * 0.004, 0.1, 0.42)
		all("nshot", n.id, r.Position + (good and V(0, 0.5, 0) or V(rnd:NextNumber(-5, 5), -2, rnd:NextNumber(-5, 5))))
		if good then hurt(n.q, 6, n.pos) end
	end
end
local function runner(n, dt, now)
	if n.dead then if n.high then falling(n, dt) end return end
	local r = n.q and body(n.q)
	local d = r and (r.Position - n.pos).Magnitude or 999
	local base = n.kind == "racer" and n.cruise * (1 + 0.12 * math.sin(now * 0.4 + n.id)) or n.cruise * (d > 420 and 0.55 or d < 70 and 1.12 or 0.9) * (0.6 + 0.4 * (n.hp or 1) / (n.max or 1))
	n.v += math.clamp(base - n.v, -40 * dt, (n.kind == "racer" and 46 or 34) * dt)
	along(n, dt)
	if n.kind == "racer" and (n.i - n.stop) * n.dir > 0 then n.home = true n.v = 0 N[n.id] = nil end
end
local truckAt = clock() + 40
local function cityCars(now)
	local n, truck = 0, false
	for _, q in pairs(N) do if q.kind == "traffic" then n += 1 elseif q.kind == "truck" then truck = true end end
	-- people drive where players are: new cars come from out of sight, the ones far from everybody are taken away
	local players = {} for plr in pairs(P) do local r = body(plr) if r then table.insert(players, r.Position) end end
	if #players == 0 then return end
	local h = D.hour(W:GetServerTimeNow()) local busy = (h < 5 or h > 23) and 0.55 or (h > 6.5 and h < 9.5 or h > 16 and h < 19.5) and 1.2 or 1
	for id, q in pairs(N) do if q.kind == "traffic" then local d = 1e9 for _, p in ipairs(players) do d = math.min(d, (p - q.pos).Magnitude) end if d > 820 then N[id] = nil n -= 1 end end end
	for _ = 1, 3 do if n < math.min(38, (14 + 8 * #players) * busy) then
		local who = players[rnd:NextInteger(1, #players)]
		local ri = rnd:NextInteger(1, #ROUTES) if math.abs(who.X) < 420 and who.Z > 420 and rnd:NextNumber() < 0.45 then ri = rnd:NextInteger(5, 7) end
		local R = ROUTES[ri] local s = rnd:NextInteger(1, #R.p) local at, ok = R.p[s], false
		for try = 1, 14 do local d = (at - who).Magnitude if d > 230 and d < 620 then ok = true break end s = rnd:NextInteger(1, #R.p) at = R.p[s] end
		if ok then for _, p in ipairs(players) do if (p - at).Magnitude < 220 then ok = false end end for _, q in pairs(N) do if (q.pos - at).Magnitude < 34 then ok = false end end end
		if ok then n += 1 local town = ri >= 5 local q = numCar("traffic", C.TRAFFIC[rnd:NextInteger(1, #C.TRAFFIC)], { route = ri, s = s, cruise = town and rnd:NextNumber(26, 34) or rnd:NextNumber(40, 58), v = 24, paint = rnd:NextInteger(1, #C.PAINT) }) if C.LIST[q.key].taxi or q.key == "bus" then q.paint = 0 end ride(q, 0.01) q.look = (R.p[s % #R.p + 1] - at).Unit end
	end end
	-- cars that stand by the road
	for i, k in ipairs(G.parks) do
		local q = k.car
		if q and not N[q.id] and not k.again then k.car, k.again = nil, now + 80 elseif not q and now > (k.again or 0) then
			local free = nearCar(V(k[1], 26, k[2]), 16) == nil if k.again then for _, p in ipairs(players) do if (p - V(k[1], p.Y, k[2])).Magnitude < 140 then free = false end end end
			if free then k.again = nil k.car = numCar("parked", k[4][rnd:NextInteger(1, #k[4])], { hp = 240, max = 240, paint = rnd:NextInteger(1, #C.PAINT), pos = V(k[1], floorAt(k[1], k[2]) + 2.4, k[2]) }) k.car.look = V(-math.sin(k[3]), 0, -math.cos(k[3])) if C.LIST[k.car.key].taxi or C.LIST[k.car.key].police then k.car.paint = 0 end end
		end
	end
	if not truck and now > truckAt and next(P) then numCar("truck", "vault", { i = rnd:NextNumber(1, #LOOP), dir = 1, side = 8, cruise = 50, hp = 700, max = 700 }) all("say", "🚚 A cash truck is on County Road 9") end
end
local function police(now)
	local n = 0 for _, q in pairs(N) do if q.kind == "cop" and not q.dead then n += 1 end end
	for plr, p in pairs(P) do
		local r = body(plr)
		if r and p.stars > 0 and not p.jail and now > (p.nextCop or 0) then
			local mine = 0 for _, q in pairs(N) do if q.kind == "cop" and q.q == plr and not q.dead then mine += 1 end end
			if mine < ({ 1, 2, 2, 3, 4 })[p.stars] and n < 10 then
				p.nextCop = now + 10 - p.stars * 1.2
				local best, bs -- on a road, near but out of sight, better in front than behind
				local v = r.AssemblyLinearVelocity
				local from = p.spot or r.Position -- they come to where you were seen, not to where you hide
				for _, ro in ipairs(D.ROADS) do local l = D.line(ro) for i = 1, #l, 3 do local o = flat(l[i] - from) local d = o.Magnitude if d > 150 and d < 400 and (l[i] - r.Position).Magnitude > 150 then local s = math.abs(d - 230) - (v.Magnitude > 20 and o:Dot(v.Unit) * 0.4 or 0) + rnd:NextNumber(0, 60) if not bs or s < bs then best, bs = l[i], s end end end end
				if best then local q = numCar("cop", p.stars >= 4 and rnd:NextNumber() < 0.5 and "county" or "cruiser", { q = plr, hp = 190, max = 190, pos = best + V(0, 2.4, 0), v = 40 }) q.look = flat(r.Position - best).Unit n += 1 end
			end
		end
		if r and p.stars >= 3 and not p.jail and now > (p.nextAir or 0) and (p.stars >= 4 or (carOf(plr) or {}).key == "heli") then
			local mine = false for _, q in pairs(N) do if q.kind == "air" and q.q == plr then mine = true end end
			if not mine then p.nextAir = now + 40 local a = rnd:NextNumber() * 6.283 local q = numCar("air", "eagle", { q = plr, hp = 380, max = 380, pos = r.Position + V(math.cos(a) * 330, 90, math.sin(a) * 330), v = 60 }) q.look = -V(math.cos(a), 0, math.sin(a)) tell(plr, "say", "🚁 The police helicopter is up. Hide under something, or shoot it down") end
		end
		-- out of sight for long enough: one star less
		if p.stars > 0 and now - p.seen > 7 + p.stars * 2.4 then p.seen = now - 3 p.stars -= 1 plr:SetAttribute("Stars", p.stars) if p.stars == 0 then p.copKills = 0 tell(plr, "stars", 0) end push(plr) end
		if p.held and now - (p.heldAt or 0) > 0.6 then p.held = nil end
	end
end
---------------------------------------------------------------- prison
local function put(plr, cf) local r, h = body(plr) if r then if h.SeatPart then h.Sit = false task.wait(0.12) end if r.Parent then r.CFrame = cf r.AssemblyLinearVelocity = Vector3.zero end end end
function step.home(plr) -- the police that were after this player go home
	for id, n in pairs(N) do if (n.kind == "cop" or n.kind == "air") and n.q == plr then if n.out then away(n.out) end N[id] = nil end end
end
function step.bust(plr, by, story)
	local p = P[plr]
	if not p or p.jail then return end
	local lost = math.floor(p.s.carry / 2)
	if not story then p.s.carry -= lost p.s.busts += 1 end
	local old = p.stars
	p.held = nil calm(plr) task.delay(1.4, step.home, plr)
	if p.q and not story then step.fail(plr, "You were arrested") end
	p.jail = clock() + (story and 1e5 or 45) p.cut = nil
	plr:SetAttribute("Jailed", true)
	tell(plr, "busted", lost, story)
	task.delay(story and 0.2 or 1.4, function() if P[plr] then local _, _, c = body(plr) if c then arm(plr, c) end put(plr, G.cell) push(plr) end end)
	if by and P[by] then pay(by, 300 + old * 250, 25) tell(by, "big", "ARRESTED", plr.DisplayName .. "  ·  +$" .. 300 + old * 250) end
end
local function free(plr, cf) local p = P[plr] if not p or not p.jail then return end p.jail, p.cut = nil, nil plr:SetAttribute("Jailed", nil) put(plr, cf) if plr.Character then arm(plr, plr.Character) end push(plr) end
function on.cuff(plr, p, id)
	local o = real(id) and Players:GetPlayerByUserId(id)
	local a, b = body(plr), o and body(o)
	if p.role ~= "deputy" or not a or not b or not foes(plr, o) or (a.Position - b.Position).Magnitude > 13 or carOf(plr) then return end
	step.bust(o, plr)
end
---------------------------------------------------------------- missions
local function where(at, q) if at == "hunted" then return q.hunted or D.at("town") elseif type(at) == "table" then local x, z = at[1], at[2] return V(x, G.H(x, z), z) end return D.at(at) end
local function show(plr) -- what the screen writes about the task
	local p = P[plr] local q = p and p.q
	if not q then tell(plr, "task") return end
	local s = q.m.steps[q.n]
	tell(plr, "task", { n = q.m.n, text = q.text or s.text, mark = q.mark, have = q.have, need = q.need, left = q.till and math.max(0, q.till - clock()) or nil, icon = s.icon, gates = q.gates, k = s.k, r = s.r })
end
local function next_(plr)
	local p = P[plr] local q = p.q
	if step.stop then step.stop(plr, q) end
	q.n += 1
	local s = q.m.steps[q.n]
	if not s then
		p.q = nil
		p.lend = nil if p.gun > 0 and not p.s.guns[p.gun] then on.gun(plr, p, p.s.gun) end
		if q.finish then q.finish(plr, q) else
			pay(plr, q.m.pay, q.m.rep) p.s.jobs += 1
			if q.story then p.s.story = math.max(p.s.story, q.story + 1) end
			tell(plr, "done", q.m.n, q.m.pay, q.m.rep, q.m.done)
		end
		show(plr) push(plr) return
	end
	local was = q.m.steps[q.n - 1] if was and was.act == "dark" then K.dark(plr) end
	if s.cp then q.cp = q.n end
	q.t0, q.have, q.need, q.till, q.text, q.gates, q.mark = clock(), nil, nil, nil, nil, nil, nil
	if s.say then tell(plr, "talk", s.say) end
	start[s.k](plr, p, q, s)
	if p.q == q then show(plr) end
end
function step.stop(plr, q) if q.men then away(q.men) q.men = nil end q.spots = nil for _, n in ipairs(q.rivals or {}) do N[n.id] = nil end q.rivals = nil end
function step.fail(plr, why)
	local p = P[plr] local q = p and p.q
	if not q or q.failed then return end
	q.failed = true
	step.stop(plr, q) p.q = nil
	if q.run then N[q.run.id] = nil end
	if q.story then p.lost = p.lostAt == q.story and (p.lost or 0) + 1 or 1 p.lostAt = q.story p.retry = { i = q.story, cp = q.cp } end
	p.lend = nil if p.gun > 0 and not p.s.guns[p.gun] then on.gun(plr, p, p.s.gun) end
	tell(plr, "failed", q.m.n, why, q.story and q.cp and q.cp > 1) show(plr) push(plr)
	if q.over then q.over(plr) end
end
local function begin(plr, m, o)
	local p = P[plr]
	if p.q then step.stop(plr, p.q) end
	local q = o or {} q.m, q.n = m, 0
	p.q = q
	if m.lend and not p.s.guns[m.lend] then p.lend = m.lend on.gun(plr, p, m.lend) end
	return q
end
function on.job(plr, p) -- the next story job, or the step where it went wrong
	if p.q or p.jail or p.role ~= "outlaw" then return end
	local i = p.s.story
	local m = D.STORY[i]
	if not m then return end
	local q = begin(plr, m, { story = i })
	local back = p.retry and p.retry.i == i and p.retry.cp
	p.retry = nil
	if back then
		q.n, q.cp = back - 1, back -- start again close to where it happened
		local s = m.steps[back]
		if s.k ~= "hunt" and s.k ~= "waves" and s.at then local a = where(s.at, q) if type(s.at) == "string" and s.k ~= "jail" then local b, t = beside(a) put(plr, CFrame.new(b + V(0, 4, 0))) if not carOf(plr) and s.k ~= "car" and s.k ~= "caught" then p.callAt = 0 end end end
		if s.k == "race" and not s.path then local b, look = lane(s.from * #LOOP - 3, 8) put(plr, CFrame.new(b + V(0, 4, 0))) if p.car then scrap(p.car) end local best = "dart" for _, k in ipairs(C.SHOP) do if p.s.cars[k] and not C.LIST[k].fly then best = k end end p.car = makeCar(best, C.PAINT[p.s.cars[best]], b.X, b.Z, math.atan2(-look.X, -look.Z), "own", plr, b.Y) local c = p.car task.delay(0.3, function() local _, h = body(plr) if h and not h.SeatPart and not c.gone then c.model.Drive:Sit(h) end end) end
	else tell(plr, "talk", m.who .. ": " .. m.call) end
	p.safeTill = clock() + 3
	next_(plr) push(plr)
end
function on.quit(plr, p) if p.q and not p.jail then step.fail(plr, "You gave up") end end
start = {
	go = function(plr, p, q, s) q.mark = where(s.at, q) if s.time then q.till = clock() + s.time end if s.ambush then q.am = clock() + 5 end end,
	car = function(plr, p, q, s) local x, z = s.at[1], s.at[2] if q.car then local old = q.car q.car = nil scrap(old) end local c = makeCar(s.car, s.color, x, z, s.turn or 0, "job", plr) q.wait = c q.mark = c.root.Position end,
	heist = function(plr, p, q, s) K.heists[s.id].reset() p.got[s.id] = 0 q.need, q.have = s.need, 0 local r = body(plr) q.mark, q.text = K.heists[s.id].mark(p, r and r.Position or Vector3.zero) end,
	waves = function(plr, p, q, s) q.wave, q.need, q.have, q.mark = 0, #s.waves, 0, where(s.at, q) end,
	camp = function(plr, p, q, s) q.men = crew(plr, s.foes, s.at, 8, math.min(60, math.max(30, D.PLACES[s.at][4] * 0.62))) q.need, q.have = #q.men, 0 q.mark = D.at(s.at) end,
	blow = function(plr, p, q, s) q.men = {} local c = D.at(s.at) if s.at == "mill" then for _, t in ipairs(G.tanks) do table.insert(q.men, person("tank", c.X + t[1], c.Z + t[2], c.Y)) end else for _ = 1, s.n do local x, z, y = spread(s.at, 16, 48) table.insert(q.men, person("tank", x, z, y)) end end q.goals = table.clone(q.men) for _, f in ipairs(crew(plr, s.foes, s.at, 10, 50)) do table.insert(q.men, f) end q.need, q.have = #q.goals, 0 q.mark = D.at(s.at) end,
	take = function(plr, p, q, s)
		q.spots, q.need, q.have = {}, #s.spots, 0
		for i, o in ipairs(s.spots) do
			local at
			if s.inside == "power" then at = G.powerAt.Position elseif s.inside == "till" then at = G.till[s.at].Position elseif s.inside == "vault" then at = (G.vaultAt * CFrame.new(0, -3, 3.4)).Position if (at - G.pile[2].Position).Magnitude < (G.vaultAt.Position - G.pile[2].Position).Magnitude then at = (G.vaultAt * CFrame.new(0, -3, -3.4)).Position end elseif s.inside == "cash" then at = G.pile[i + 1].Position else local b = where(s.at, q) at = b + V(o[1], 0, o[2]) end
			table.insert(q.spots, { id = "m" .. newId(), pos = at, r = 9, text = s.text, icon = s.icon or "✋", secs = s.secs, mine = true, crack = s.crack })
		end
		q.mark = q.spots[1].pos
	end,
	lose = function(plr, p, q, s) star(plr, s.stars) end,
	hold = function(plr, p, q, s) star(plr, s.stars) q.men = crew(plr, s.cops, s.at, 44, 66) q.left = s.secs q.mark = where(s.at, q) end,
	hunt = function(plr, p, q, s)
		local r = body(plr)
		local _, _, i = D.near(r and r.Position.X or 0, r and r.Position.Z or 560, 1)
		q.run = numCar("runner", s.car, { i = i + 34, dir = 1, side = 8, cruise = s.speed, hp = s.hp, max = s.hp, v = s.speed * 0.6, q = plr, high = s.high })
		q.mark = lane(i + 34, 0) + V(0, s.high or 0, 0)
	end,
	race = function(plr, p, q, s)
		if s.path then q.gates = {} for k, g in ipairs(s.path) do q.gates[k] = V(g[1], G.H(g[1], g[2]) + g[3], g[2]) end q.need, q.have, q.till, q.mark = #q.gates, 0, s.time and clock() + s.time or nil, q.gates[1] return end
		q.gates = {} local n = #LOOP
		for k = 1, s.gates do local i = (s.from + (s.to - s.from) * k / s.gates) * n q.gates[k] = lane(i, 0) end
		q.need, q.have, q.till, q.mark = s.gates, 0, s.time and clock() + s.time + 3 or nil, q.gates[1]
		for id, o in pairs(N) do if o.kind == "traffic" then local d, _, i = D.near(o.pos.X, o.pos.Z, 1) if d < 30 and i > s.from * n - 8 and i < s.to * n + 8 then N[id] = nil end end end -- a free road
		tell(plr, "count") p.go = clock() + 3
		if s.rivals then q.rivals = {} for k = 1, s.rivals do table.insert(q.rivals, numCar("racer", ({ "brawler", "kaido", "sable" })[k], { i = s.from * n - k * 1.6, stop = s.to * n, dir = 1, side = k % 2 == 0 and -8 or 8, cruise = s.speed + k * 5, q = plr, paint = k * 3 })) end end
	end,
	caught = function(plr, p, q, s) end,
	jail = function(plr, p, q, s) if not p.jail then step.bust(plr, nil, true) end q.mark = G.tool.Position end,
}
local function last(plr, q, l, n) -- the marker shows where the last ones hide
	if q.need - n > 2 or n >= q.need or clock() < (q.hint or 0) then return end
	q.hint = clock() + 1.5
	for _, f in ipairs(l) do if not f.dead then q.mark = f.pos show(plr) return end end
end
local tick_ = {
	heist = function(plr, p, q, s, r)
		local n = math.min(q.need, p.got[s.id] or 0)
		local h = K.heists[s.id] if (h.next or 0) > clock() + 25 and not h.on then q.shut = (q.shut or 0) + 0.09 if q.shut > 6 then q.shut = 0 h.reset() end end -- it closed too early: a job never waits for minutes
		local m, text = K.heists[s.id].mark(p, r.Position)
		if n ~= q.have or text ~= q.text or not q.mark or (m - q.mark).Magnitude > 2 then q.have, q.mark, q.text = n, m, text show(plr) end
		return n >= q.need
	end,
	waves = function(plr, p, q, s, r)
		if flat(r.Position - where(s.at, q)).Magnitude > s.r + 60 then if not q.far then q.far = clock() + 12 q.text = "Go back and defend the place!" show(plr) elseif clock() > q.far then step.fail(plr, "You left your post") end return end
		if q.far then q.far, q.text = nil, nil show(plr) end
		if q.men and left(q.men) > 0 then for _, f in ipairs(q.men) do if not f.dead then f.mad, f.home = plr, r.Position end end last(plr, q, q.men, #q.men - left(q.men)) return end
		if q.wave >= #s.waves then return true end
		if not q.nextWave then q.nextWave = clock() + (q.wave == 0 and 4 or 5) tell(plr, "timer", "The next group is here in", q.wave == 0 and 4 or 5) q.have = q.wave show(plr) return end
		if clock() < q.nextWave then return end
		q.nextWave = nil q.wave += 1 q.men = crew(plr, s.waves[q.wave], where(s.at, q), s.r * 0.55, s.r) tell(plr, "say", ("Group %d of %d"):format(q.wave, #s.waves))
	end,
	go = function(plr, p, q, s, r)
		if s.time and q.till and clock() > q.till then step.fail(plr, "Too late") return end
		if s.car then local c, d = carOf(plr) if not d or s.car == true and c ~= q.car then q.text = s.car == true and "Get back in the car" or s.text if s.car == true and q.car then q.mark = q.car.root.Position end if q.said ~= q.text then q.said = q.text show(plr) end return end if q.said then q.said, q.text, q.mark = nil, nil, where(s.at, q) show(plr) end end
		if q.am and clock() > q.am then q.am = nil q.rivals = {} for k = 1, s.ambush do local _, _, i = D.near(r.Position.X, r.Position.Z, 1) table.insert(q.rivals, numCar("racer", k % 2 == 0 and "mule" or "brawler", { i = i - 12 - k * 4, stop = i + 400, dir = 1, side = k % 2 == 0 and -8 or 8, cruise = 96 + k * 6, q = plr, paint = 6 })) end end
		return flat(r.Position - where(s.at, q)).Magnitude < s.r
	end,
	car = function(plr, p, q) local c, d = carOf(plr) if c and c == q.wait and d then q.car = c q.wait = nil return true end if q.wait and q.wait.gone then step.fail(plr, "The car is gone") end end,
	camp = function(plr, p, q) local n = q.need - left(q.men) if n ~= q.have then q.have = n show(plr) end last(plr, q, q.men, n) return n >= q.need end,
	blow = function(plr, p, q) local n = q.need - left(q.goals) if n ~= q.have then q.have = n show(plr) end last(plr, q, q.goals, n) return n >= q.need end,
	take = function(plr, p, q) return q.have >= q.need end,
	lose = function(plr, p, q) return p.stars == 0 and clock() > q.t0 + 1 end,
	hold = function(plr, p, q, s, r, dt) if flat(r.Position - where(s.at, q)).Magnitude > s.r then if not q.out then q.out = true q.text = "Go back to the bank!" show(plr) end return end if q.out then q.out, q.text = nil, nil show(plr) end q.left -= dt local w = math.ceil(q.left / 5) if w ~= q.w then q.w = w q.till = clock() + q.left show(plr) end if q.left <= 0 then bank.st, bank.till = "open", clock() + 90 return true end end,
	hunt = function(plr, p, q) local n = q.run if not n then return end if n.dead then q.hunted = n.high and V(n.pos.X, floorAt(n.pos.X, n.pos.Z), n.pos.Z) or n.pos + V(5, -2.4, 0) q.run = nil return true end q.mark = n.pos if clock() > (q.sent or 0) then q.sent = clock() + 0.5 q.need, q.have = 100, math.floor(100 - n.hp / n.max * 100) show(plr) end end,
	race = function(plr, p, q, s, r)
		if q.till and clock() > q.till then step.fail(plr, "Too slow") return end
		if s.car == "heli" and (carOf(plr) or {}).key ~= "heli" then if not q.lost then q.lost = clock() + 45 q.text = "Get back in the helicopter" if q.car and not q.car.gone then q.mark = q.car.root.Position end show(plr) elseif clock() > q.lost then step.fail(plr, "You lost the helicopter") return end elseif q.lost then q.lost, q.text = nil, nil q.mark = q.gates[q.have + 1] show(plr) end
		if flat(r.Position - q.gates[q.have + 1]).Magnitude < (s.path and 40 or 34) and (not s.path or math.abs(r.Position.Y - q.gates[q.have + 1].Y) < 42) then q.have += 1 tell(plr, "gate") if q.have >= q.need then return true end q.mark = q.gates[q.have + 1] show(plr) end
	end,
	caught = function(plr, p, q) if clock() > q.t0 + 5 then step.bust(plr, nil, true) return true end end,
	jail = function(plr, p, q) q.mark = p.cut and G.fence.Position or G.tool.Position if p.cut and not q.cutSeen then q.cutSeen = true q.text = "Cut the old fence in the east wall" show(plr) end return not p.jail end,
}
---------------------------------------------------------------- things to do with the button
local function rob(plr, id, n, stars) tills[id] = clock() gain(plr, n) pay(plr, 0, 12) star(plr, stars) tell(plr, "big", "+$" .. n, "Now lose the police") end
local SPOTS = {}
local byId = {}
local function spot(id, pos, text, icon, secs, ok, done, o) o = o or {} byId[id] = o o.id, o.pos, o.r, o.text, o.icon, o.secs, o.ok, o.done = id, pos, o.r or 9, text, icon, secs, ok, done table.insert(SPOTS, o) end
local out = function(p) return p.role == "outlaw" and not p.jail end
for _, t in ipairs(D.TILLS) do spot("till_" .. t.id, G.till[t.id].Position, "Rob: " .. t.n, "💵", 4, function(p) return out(p) and not p.q and clock() > (tills[t.id] or -1e4) + t.wait end, function(plr) rob(plr, t.id, t.pay, 2) end) end
for i, q in ipairs({ { "cabin", 0, 26 }, { "diner", 0, 30 }, { "mill", 0, 0 } }) do spot("stash" .. i, D.at(q[1], q[2], q[3]), "Stash your money", "🏠", 1, function(p) return out(p) and p.s.carry > 0 end, function(plr, p) if p.stars > 0 then tell(plr, "say", "Lose the police first") return end local n = p.s.carry p.s.carry = 0 pay(plr, n) tell(plr, "big", "$" .. n .. " IS SAFE", nil) end, { r = 20, car = true, far = true }) end
spot("guns", D.at("guns", 0, 9), "Buy guns", "🔫", 0.2, function(p) return not p.jail end, function(plr) tell(plr, "open", "guns") end, { r = 16 })
spot("cars", D.at("cars", 0, -9), "Buy cars", "🚗", 0.2, out, function(plr) tell(plr, "open", "cars") end, { r = 20 })
spot("tune", D.at("garage", 0, 22), "Tess's workshop", "🔧", 0.2, out, function(plr) local c, d = carOf(plr) if c and d and c.kind == "stolen" then local n = math.floor(math.max(260, (C.LIST[c.key].price or 0) * 0.07)) scrap(c) gain(plr, n) pay(plr, 0, 10) tell(plr, "big", "CAR SOLD  +$" .. n, "Tess buys every stolen car") return end if c and d then c.hp = c.max c.model:SetAttribute("HP", 1) tell(plr, "say", "Your car is as good as new") end tell(plr, "open", "tune") end, { r = 22, car = true })
spot("race", D.at("gas", 8, -58), "Street race: first $1,500", "🏁", 0.6, function(p) return out(p) and not p.q and p.s.story > 1 end, function(plr, p) step.race(plr, p) end, { r = 30, car = true })
spot("drill", V(0, 0, 0), "Drill the vault", "🔩", 3, function(p) return out(p) and not p.q and bank.st == "idle" and clock() > bank.till end, function(plr, p) bank.st, bank.till, bank.by, bank.taken = "drill", clock() + D.BANK.drill, plr, {} RS:SetAttribute("H_bank", -1) K.noise(plr, 4, G.vaultAt.Position, "First County Bank") all("say", "🏦 Somebody is robbing the First County Bank!") tell(plr, "timer", "Drilling", D.BANK.drill) end)
SPOTS[#SPOTS].pos = (G.bankSpot or CFrame.new(D.at("bank"))).Position
for i, q in ipairs(G.pile) do spot("pile" .. i, q.Position, "Grab the cash", "💰", 1, function(p) return out(p) and not p.q and bank.st == "open" and not bank.taken[i] end, function(plr) bank.taken[i] = true gain(plr, D.BANK.pile) pay(plr, 0, 8) K.noise(plr, 4, G.vaultAt.Position) end) end
spot("tool", G.tool.Position, "Take the wire cutter", "✂️", 1.5, function(p) return p.jail and not p.cut end, function(plr, p) p.cut = true tell(plr, "say", "Now to the old fence in the east wall") end)
spot("air", G.till.air.Position, "Buy aircraft", "🚁", 0.2, out, function(plr) tell(plr, "open", "cars") end, { r = 14 })
spot("fence", G.fence.Position, "Cut the fence", "✂️", 3, function(p) return p.jail and p.cut end, function(plr, p) free(plr, G.out) star(plr, 2) tell(plr, "big", "YOU'RE OUT", "Now get away from here") local c = makeCar("cruiser", nil, G.out.X + 16, G.out.Z, 0, "stolen") tell(plr, "ping", c.root.Position) end)
do -- the drill goes on the side of the vault door where the customers are
	local a, b = (G.vaultAt * CFrame.new(0, 0, 3.4)).Position, (G.vaultAt * CFrame.new(0, 0, -3.4)).Position
	local far = G.pile[2].Position
	for _, s in ipairs(SPOTS) do if s.id == "drill" then s.pos = ((a - far).Magnitude > (b - far).Magnitude and a or b) - V(0, 3, 0) end end
end
function step.race(plr, p)
	local q = begin(plr, { n = "Street Race", steps = { { k = "race", from = 0.142, to = 0.545, gates = 11, rivals = 3, speed = 88, text = "Be the first at the lookout" } } }, { finish = function(o, q2) local place = 1 for _, n in ipairs(q2.pack) do if n.home then place += 1 end end local n = ({ 1500, 800, 400, 150 })[place] gain(o, n) pay(o, 0, place == 1 and 40 or 15) tell(o, "big", ({ "FIRST!", "SECOND", "THIRD", "LAST" })[place], "+$" .. n) end })
	next_(plr) q.pack = table.clone(q.rivals)
	push(plr)
end
local start_ = { P = P, F = F, G = G, on = on, step = step, tell = tell, all = all, gain = gain, pay = pay, star = star, body = body, spot = spot, crew = crew, person = person, away = away, spread = spread, floorAt = floorAt, hurt = hurt, boom = boom, hooks = hooks, out = out, rnd = rnd, byId = byId }
for k, v in pairs(start_) do K[k] = v end
require(script.Parent:WaitForChild("Heists"))(K)
table.insert(hooks, function(at, r, by) if by and P[by] and P[by].role == "outlaw" and not P[by].q and bank.st == "idle" and clock() > bank.till and (G.vaultAt.Position - at).Magnitude < 10 then bank.st, bank.till, bank.by, bank.taken = "open", clock() + D.BANK.open, by, {} RS:SetAttribute("H_bank", -1) K.noise(by, 4, G.vaultAt.Position, "First County Bank") all("say", "🏦 Somebody blew the bank vault open!") end end)
local function near(plr, p, s, r) local c = carOf(plr) return (s.car or not c) and (r.Position - s.pos).Magnitude < s.r + 4 end
local function spotsOf(p) local l = {} for _, s in ipairs(SPOTS) do if s.ok(p) then table.insert(l, s) end end if p.q and p.q.spots then for _, s in ipairs(p.q.spots) do if not s.gone then table.insert(l, s) end end end
	for _, n in pairs(N) do if n.kind == "truck" and n.dead and n.loot > 0 and out(p) then table.insert(l, { id = "bag" .. n.id, pos = n.pos + V(0, 0, 0), r = 14, text = "Take a bag of cash", icon = "💰", secs = 1.5, done = function(plr) if n.loot > 0 then n.loot -= 1 gain(plr, 700) pay(plr, 0, 12) star(plr, 3) end end }) end end
	return l end
function on.use(plr, p, id) if type(id) == "string" then p.use = { id = id, t = clock() } end end
function on.slip(plr, p) local u, r = p.use, body(plr) if not u or not r then return end p.use = nil for _, s in ipairs(spotsOf(p)) do if s.id == u.id and s.slip and near(plr, p, s, r) then s.slip(plr, p) return end end end
function on.used(plr, p, id)
	local u = p.use p.use = nil
	local r = body(plr)
	if not u or u.id ~= id or not r then return end
	for _, s in ipairs(spotsOf(p)) do if s.id == id and near(plr, p, s, r) and clock() - u.t > s.secs * 0.85 - 0.1 then if s.mine then s.gone = true p.q.have += 1 tell(plr, "got", s.icon) for _, o in ipairs(p.q.spots) do if not o.gone then p.q.mark = o.pos break end end show(plr) else s.done(plr, p) end push(plr) return end end
end
function on.jack(plr, p, id) -- take a car out of traffic
	local r, h = body(plr)
	local n = N[id]
	if not r or not n or n.dead or n.kind ~= "traffic" and n.kind ~= "parked" or p.jail or p.role ~= "outlaw" or h.SeatPart or (n.pos - r.Position).Magnitude > 22 then return end
	N[id] = nil
	local c = makeCar(n.key, C.PAINT[n.paint], n.pos.X, n.pos.Z, math.atan2(-n.look.X, -n.look.Z), "stolen", nil, n.pos.Y)
	c.model.Drive:Sit(h) if n.kind == "traffic" or n.key == "cruiser" then star(plr, 1) elseif rnd:NextNumber() < 0.35 then task.delay(4, function() if P[plr] then star(plr, 1) tell(plr, "say", "Somebody saw you take it") end end) end tell(plr, "say", "Stolen. Tess pays for cars like this")
end
---------------------------------------------------------------- the phone: buying, codes, sides
function on.buyGun(plr, p, i) local g = type(i) == "number" and D.GUNS[i] if g and not g.prize and not p.s.guns[i] and p.s.cash >= g.price then p.s.cash -= g.price p.s.guns[i] = true tell(plr, "bought", g.n) on.gun(plr, p, i) push(plr) end end
function on.buyThrow(plr, p, i) local q = type(i) == "number" and D.THROW[i] if q and p.s.cash >= q.price and (p.s.items[q.id] or 0) < D.CARRY then p.s.cash -= q.price p.s.items[q.id] = (p.s.items[q.id] or 0) + 1 tell(plr, "bought", q.n) push(plr) end end
function on.buyCar(plr, p, k) local q = type(k) == "string" and C.LIST[k] if q and q.price and not p.s.cars[k] and p.s.cash >= q.price and p.role == "outlaw" then p.s.cash -= q.price p.s.cars[k] = table.find(C.PAINT, q.c) or 1 tell(plr, "bought", q.n) push(plr) p.callAt = 0 on.call(plr, p, k) end end
function on.paint(plr, p, k, i) if type(k) == "string" and p.s.cars[k] and type(i) == "number" and C.PAINT[i] and p.s.cash >= 100 then p.s.cash -= 100 p.s.cars[k] = i push(plr) p.callAt = 0 if not (p.car and driverOf(p.car)) then on.call(plr, p, k) end end end
function on.tune(plr, p, id) for _, t in ipairs(D.TUNE) do if t.id == id then local l = p.s.up[id] local c = D.cost(t, l) if l < t.max and p.s.cash >= c then p.s.cash -= c p.s.up[id] = l + 1 plr:SetAttribute(id, l + 1) local _, h = body(plr) if h and id == "vest" then h.MaxHealth = 100 + 8 * (l + 1) end tell(plr, "bought", t.n) push(plr) end end end end
function on.code(plr, p, c) if type(c) ~= "string" or #c > 20 then return end c = c:upper():gsub("%s", "") local n = D.CODES[c] if not n then tell(plr, "say", "That code doesn't exist") elseif p.s.codes[c] then tell(plr, "say", "You already used that code") else p.s.codes[c] = true pay(plr, n) tell(plr, "big", "+$" .. n, "Code " .. c) end end
function on.role(plr, p, k)
	if (k ~= "outlaw" and k ~= "deputy") or k == p.role or p.jail or clock() < (p.roleAt or 0) then return end
	if p.stars > 0 then tell(plr, "say", "Not while you're wanted") return end
	if p.q then step.fail(plr, "You changed sides") end
	p.roleAt, p.role = clock() + 20, k plr:SetAttribute("Role", k)
	if p.car then scrap(p.car) end
	if k == "deputy" then put(plr, G.spawnCop + V(0, 4, 0)) p.callAt = 0 on.call(plr, p, "cruiser") p.nextCall = clock() + 6 tell(plr, "big", "SHERIFF'S DEPUTY", "Answer calls and arrest wanted players") else tell(plr, "big", "OUTLAW", "Back to work") end
	push(plr)
end
local function dispatch(plr, p, now) -- work for deputies, also when they are alone
	if p.role ~= "deputy" or p.q or now < (p.nextCall or 0) then return end
	local c = D.CALLS[rnd:NextInteger(1, #D.CALLS)]
	local hard = math.min(4, math.floor((p.calls or 0) / 2))
	begin(plr, { n = "Dispatch", steps = { { k = "go", at = c[1], r = 110, text = c[2] }, { k = "camp", at = c[1], foes = { thug = 3 + hard, gunner = 1 + math.floor(hard / 2), heavy = hard >= 3 and 1 or nil }, text = "Stop them" } } }, { finish = function(o) p.calls = (p.calls or 0) + 1 p.nextCall = clock() + 9 pay(o, 500 + 120 * hard, 25) tell(o, "big", "CALL ANSWERED", "+$" .. 500 + 120 * hard) end, over = function() p.nextCall = clock() + 9 end })
	tell(plr, "talk", "Dispatch: " .. c[2] .. ".") next_(plr)
end
-- jobs without end
function on.odd(plr, p, id)
	if p.q or p.jail or p.role ~= "outlaw" or type(id) ~= "string" then return end
	local n = p.s.odd[id] or 0 local hard = math.min(5, math.floor(n / 2))
	local m, sites = nil, { "park", "farm", "quarry", "mill", "look", "air", "cabin" }
	local at = sites[rnd:NextInteger(1, #sites)]
	local name = D.PLACES[at][5]
	if id == "contract" then
		local who = D.TARGETS[rnd:NextInteger(1, #D.TARGETS)]
		m = { n = "Contract: " .. who, pay = 700 + 160 * hard, steps = { { k = "go", at = at, r = D.PLACES[at][4] + 45, text = who .. " is at " .. name }, { k = "camp", at = at, foes = { mark = 1, thug = 2 + hard, gunner = 1 + math.floor(hard / 2), heavy = hard >= 4 and 1 or nil }, text = "Take out " .. who .. " and his friends" } } }
	elseif id == "rush" then
		local ways = { { { 56, 571, -1.57 }, { -1016, -436 }, 52, "the sawmill" }, { { 660, 440, 0.8 }, { -646, 600 }, 42, "the Kessler farm" }, { { -166, 590, 1.57 }, { -20, -800 }, 58, "the lookout" }, { { 220, 548, -1.57 }, { -500, -210 }, 48, "the casino" }, { { 410, 440, 3.1 }, { 14, -960 }, 60, "the radio tower" } }
		local w = ways[rnd:NextInteger(1, #ways)]
		m = { n = "Hot Delivery", pay = 800 + 170 * hard, steps = { { k = "car", car = ({ "kaido", "rally", "brawler", "hornet", "sable" })[rnd:NextInteger(1, 5)], at = { w[1][1], w[1][2] }, turn = w[1][3], text = "Get in the delivery car" }, { k = "go", at = w[2], r = 60, car = true, time = w[3] - hard * 2, text = "Bring it to " .. w[4] } } }
	elseif id == "getaway" then
		m = { n = "Getaway Driver", pay = 750 + 150 * hard, steps = { { k = "go", at = ({ "gas", "store", "guns", "jewel" })[rnd:NextInteger(1, 4)], r = 60, car = "any", text = "Drive to the pick-up" }, { k = "lose", stars = math.min(5, 2 + math.ceil(hard / 2)), text = "They're in! Lose the police", say = "A man with a bag: Drive! DRIVE!" } } }
	elseif id == "wreck" then
		m = { n = "Demolition", pay = 800 + 160 * hard, steps = { { k = "go", at = at, r = D.PLACES[at][4] + 45, text = "Go to " .. name }, { k = "blow", at = at, n = 4, foes = { thug = 1 + hard, gunner = 1 + math.floor(hard / 2) }, text = "Blow up the fuel tanks" } } }
	else return end
	begin(plr, m, { finish = function(o) p.s.odd[id] = n + 1 pay(o, m.pay, 35 + 5 * hard) p.s.jobs += 1 tell(o, "done", m.n, m.pay, 35 + 5 * hard, "Next time it pays more. And it's harder.") end })
	next_(plr) push(plr)
end
function on.seen(plr, p) p.s.seen = true end
function on.hello(plr, p) if p.hello then return end p.hello = true push(plr) show(plr) if p.gift then tell(plr, "big", "DAILY CASH +$" .. p.gift, "Come back tomorrow for more") end end
---------------------------------------------------------------- coming and going
local function home(plr) local p = P[plr] if p.jail then return G.cell elseif p.role == "deputy" then return G.spawnCop + V(0, 4, 0) elseif p.fell then p.fell = nil return CFrame.new(D.at("clinic", rnd:NextNumber(-6, 6), 34) + V(0, 4, 0)) end return CFrame.new(60 + rnd:NextNumber(-8, 8), 28, 594) end
local function born(plr, c)
	local h, r = c:WaitForChild("Humanoid", 8), c:WaitForChild("HumanoidRootPart", 8)
	local p = P[plr]
	if not h or not r or not p then return end
	task.wait(0.2)
	h.MaxHealth = 100 + 8 * p.s.up.vest h.Health = h.MaxHealth
	h.WalkSpeed, h.UseJumpPower, h.JumpPower, h.BreakJointsOnDeath = 19, true, 42, false
	r.CFrame = home(plr) p.safeTill = clock() + 4
	arm(plr, c)
	h.Died:Connect(function()
		step.home(plr)
		task.delay(3, function() if plr.Parent and P[plr] then pcall(function() plr:LoadCharacter() end) end end)
		local wanted, lost = p.stars > 0, math.floor(p.s.carry / 2)
		p.s.carry -= lost p.fell = true
		tell(plr, "dead", lost)
		if p.by and P[p.by] and P[p.by].role == "deputy" and wanted then local b = p.by task.delay(0.1, function() pay(b, 400, 20) tell(b, "big", "WANTED PLAYER STOPPED", "+$400") end) end
		p.by = nil calm(plr) p.copKills = 0
		if p.q then if p.jail then else step.fail(plr, "You went down") end end
		push(plr)
	end)
end
local function join(plr)
	if P[plr] then return end
	local s, good = Save.load(plr)
	if not plr.Parent or P[plr] then return end
	local p = { s = s, got = {}, safe = good, role = "outlaw", stars = 0, seen = 0, gun = s.gun, shot = 0, budget = 60, ls = {} }
	local ls = Instance.new("Folder") ls.Name = "leaderstats"
	p.ls.Rank, p.ls.Cash = Instance.new("StringValue"), Instance.new("IntValue") p.ls.Rank.Name, p.ls.Cash.Name = "Rank", "Cash" p.ls.Rank.Parent, p.ls.Cash.Parent = ls, ls
	P[plr] = p ls.Parent = plr
	plr:SetAttribute("Role", "outlaw") plr:SetAttribute("Stars", 0) plr:SetAttribute("Gun", p.gun)
	for _, t in ipairs(D.TUNE) do plr:SetAttribute(t.id, s.up[t.id]) end
	local day = math.floor(os.time() / 86400)
	if good and s.day < day then s.day = day p.gift = 300 + 50 * s.story s.cash += p.gift end
	if not good then tell(plr, "say", "Saving is down right now. This visit won't be kept.") end
	plr.CharacterAdded:Connect(function(c) born(plr, c) end)
	if plr.Character then task.spawn(born, plr, plr.Character) else pcall(function() plr:LoadCharacter() end) end -- nobody spawns before the ground is there
	push(plr)
end
local function leave(plr) local p = P[plr] if not p then return end if p.q then step.stop(plr, p.q) if p.q.run then N[p.q.run.id] = nil end end for _, c in pairs(cars) do if c.own == plr then scrap(c) end end if p.stars > 0 then p.s.carry = math.floor(p.s.carry / 2) end Save.write(plr, p) P[plr] = nil end
net.OnServerEvent:Connect(function(plr, what, ...) local p = P[plr] if not p or type(what) ~= "string" or not on[what] or p.budget <= 0 then return end p.budget -= 1 on[what](plr, p, ...) end)
Players.PlayerAdded:Connect(join) for _, plr in ipairs(Players:GetPlayers()) do task.spawn(join, plr) end
Players.PlayerRemoving:Connect(leave)
game:BindToClose(function() local n = 0 for plr, p in pairs(P) do n += 1 task.spawn(function() Save.write(plr, p) n -= 1 end) end local e = clock() + 20 while n > 0 and clock() < e do task.wait(0.1) end end)
task.spawn(function() while true do task.wait(90) for plr, p in pairs(P) do Save.write(plr, p) end end end)
---------------------------------------------------------------- the clock of the world
local acc, slow, sig = 0, 0, {}
local function pack()
	local b, n = {}, 0
	for _, f in pairs(F) do n += 1 b[n] = f if n >= 60 then break end end
	local buf = buffer.create(n * 13)
	for i, f in ipairs(b) do local o = (i - 1) * 13 buffer.writeu16(buf, o, f.id) buffer.writeu8(buf, o + 2, table.find(D.KIND, f.k)) buffer.writei16(buf, o + 3, math.round(f.pos.X * 10)) buffer.writei16(buf, o + 5, math.round(f.pos.Y * 10)) buffer.writei16(buf, o + 7, math.round(f.pos.Z * 10)) buffer.writei16(buf, o + 9, math.round((f.a % 6.2832) * 1000)) buffer.writeu8(buf, o + 11, math.clamp(math.ceil(f.hp / f.max * 100), 0, 100)) buffer.writeu8(buf, o + 12, f.go and 1 or 0) end
	local c, m = {}, 0
	for _, q in pairs(N) do m += 1 c[m] = q if m >= 90 then break end end
	local cb = buffer.create(m * 17)
	for i, q in ipairs(c) do local o = (i - 1) * 17 buffer.writeu16(cb, o, q.id) buffer.writeu8(cb, o + 2, KI[q.key]) buffer.writeu8(cb, o + 3, q.paint) buffer.writei16(cb, o + 4, math.round(q.pos.X * 10)) buffer.writei16(cb, o + 6, math.round(q.pos.Y * 10)) buffer.writei16(cb, o + 8, math.round(q.pos.Z * 10)) buffer.writei16(cb, o + 10, math.round(math.atan2(-q.look.X, -q.look.Z) * 1000)) buffer.writei16(cb, o + 12, math.round(q.v * 10)) buffer.writeu8(cb, o + 14, q.kind == "traffic" and 1 or q.kind == "cop" and 2 or q.kind == "truck" and 3 or q.kind == "runner" and 4 or q.kind == "air" and 6 or q.kind == "parked" and 7 or 5) buffer.writeu8(cb, o + 15, q.dead and 0 or q.hp and math.clamp(math.ceil(q.hp / q.max * 100), 1, 100) or 100) buffer.writeu8(cb, o + 16, q.out and 1 or 0) end
	return buf, cb
end
Run.Heartbeat:Connect(function(dt)
	local now = clock()
	for _, c in pairs(cars) do -- cars without a driver roll to a stop and then stand
		if not c.root.Anchored and not c.model.Drive.Occupant then
			C.step(c.sim, dt, 0, 0, true, false, 0, 0, cast)
			if c.root.AssemblyLinearVelocity.Magnitude < 1.2 and c.sim.down >= 3 then c.rest = (c.rest or 0) + dt if c.rest > 0.6 then c.rest = nil c.root.Anchored = true end else c.rest = nil end
			if c.root.Position.Y < -60 then scrap(c) end
		end
	end
	acc += dt
	if acc < 0.09 then return end
	local s = acc acc = 0
	burn(s, now)
	K.tickHeists(now, s)
	for _, f in pairs(F) do think(f, s, now) end
	for id, n in pairs(N) do
		if n.kind == "traffic" then traffic(n, s, now) elseif n.kind == "parked" then n.v = 0 elseif n.kind == "air" then flier(n, s, now) elseif n.dead and not n.high then n.v = 0 elseif n.kind == "cop" then chaser(n, s, now) else runner(n, s, now) end
		if n.goneAt and now >= n.goneAt then if n.out then away(n.out) end if n.kind == "truck" then truckAt = now + 240 end N[id] = nil end
	end
	for plr, p in pairs(P) do
		p.budget = math.min(60, p.budget + 40 * s)
		local r, h = body(plr)
		if r then
			if now - (p.hurtAt or 0) > 4 and h.Health < h.MaxHealth then h.Health = math.min(h.MaxHealth, h.Health + 20 * s) end
			local q = p.q
			if q and now > (p.go or 0) then local t = q.m.steps[q.n] if t and tick_[t.k](plr, p, q, t, r, s) and p.q == q then next_(plr) end end
			if r.Position.Y < -80 then put(plr, home(plr)) end
		end
	end
	local a, b = pack()
	flow:FireAllClients(a, b)
	slow += s
	if slow > 0.45 then
		slow = 0
		police(now) cityCars(now)
		if bank.st == "drill" and now > bank.till then bank.st, bank.till = "open", now + D.BANK.open all("say", "The vault is open!") elseif bank.st == "open" and now > bank.till then bank.st, bank.till = "idle", now + D.BANK.wait RS:SetAttribute("H_bank", W:GetServerTimeNow() + D.BANK.wait) end
		G.vault.CFrame = bank.st == "open" and G.vaultAt * CFrame.new(-10.4, 0, 0) or G.vaultAt
		for i, q in ipairs(G.pile) do q.Transparency = bank.taken[i] and 1 or 0 end
		for plr, p in pairs(P) do
			dispatch(plr, p, now)
			if p.jail and now > p.jail then free(plr, G.spawnCop + V(0, 4, 0)) tell(plr, "big", "YOU'RE FREE", "Time served") end
			local l, t = spotsOf(p), {}
			for i, q in ipairs(l) do t[i] = q.id end
			local k = table.concat(t, ",")
			if sig[plr] ~= k then sig[plr] = k local o = {} for i, q in ipairs(l) do o[i] = { q.id, q.text, q.icon, q.pos, q.r, q.secs, q.car == true, q.mine == true or q.far == true, q.crack } end tell(plr, "spots", o) end
		end
		for _, c in pairs(cars) do
			if c.model.Drive.Occupant then c.idle = now else local close = c.own ~= nil and c.kind ~= "own" for plr in pairs(P) do local r = body(plr) if r and (r.Position - c.root.Position).Magnitude < 160 then close = true end end if close then c.idle = math.max(c.idle, now - 60) elseif now - c.idle > 75 then scrap(c) end end
		end
	end
end)
Players.PlayerRemoving:Connect(function(plr) sig[plr] = nil end)

-- Monster Hotel: the server owns the hotels, the guests, the trays and the money
local RS, Players, Run = game:GetService("ReplicatedStorage"), game:GetService("Players"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd, W, hex = Random.new(), workspace, Kit.hex
local world = Instance.new("Folder")
world.Name = "World"
local function put(l, cf, solid, to) return Kit.static(l, cf or CFrame.new(), 1, to or world, solid ~= false) end
---------------------------------------------------------------- the street
local WIDE = D.HOTELS * D.GAP + 120
put({ { "b", 0, -1, -30, WIDE, 2, 60, "4a4668" }, { "b", 0, -1.3, 40, WIDE, 2, 80, "3f6a4a", 0, 0, 0, "g" }, { "b", 0, 0.05, -8, WIDE, 0.3, 14, "8a86a8" }, { "b", 0, -1.2, -100, WIDE, 2, 90, "35583f", 0, 0, 0, "g" }, { "b", WIDE / 2, 14, -10, 2, 34, 130, "2b2140" }, { "b", -WIDE / 2, 14, -10, 2, 34, 130, "2b2140" } })
for i = -14, 14 do put({ { "b", i * 24, 0.06, -34, 10, 0.1, 1, "ffe45c" } }, nil, false) end
for i = 0, D.HOTELS do local x = (i - D.HOTELS / 2) * D.GAP
	local m = put({ { "c", x, 7, -13, 0.7, 14, 0.7, "2b2140" }, { "b", x, 14, -14, 0.6, 0.6, 3, "2b2140" }, { "s", x, 13, -15.4, 2, 2.4, 2, "ffd88a", 0, 0, 0, "n" }, { "c", x, 4, 30, 1.8, 9, 1.8, "3a2a30" }, { "b", x + 1.6, 9, 30, 4, 0.7, 0.7, "3a2a30", 0, 0, 0.7 }, { "b", x - 1.6, 8, 30, 4, 0.7, 0.7, "3a2a30", 0, 0, -0.7 }, { "s", x + 4, 1.2, -4, 2.8, 2.4, 2.8, "ff8a2f" }, { "c", x + 4, 2.6, -4, 0.4, 0.8, 0.4, "4f8a3a" }, { "s", x + 4.6, 1.5, -5.3, 0.5, 0.6, 0.3, "ffe45c", 0, 0, 0, "n" }, { "s", x + 3.4, 1.5, -5.3, 0.5, 0.6, 0.3, "ffe45c", 0, 0, 0, "n" } }, nil, false)
	local l = Instance.new("PointLight") l.Range, l.Brightness, l.Color, l.Parent = 34, 1.4, hex("ffd88a"), m:GetChildren()[3]
end
for i = 1, 40 do local x, z = rnd:NextNumber(-WIDE / 2, WIDE / 2), rnd:NextNumber(-130, -66) put({ { "b", x, 2, z, 3, 5, 0.9, "8a8aa0", 0, rnd:NextNumber(-0.3, 0.3), rnd:NextNumber(-0.12, 0.12) }, { "s", x, 4.6, z, 3, 2.4, 0.9, "8a8aa0" } }, nil, false) end
local moon = put({ { "s", 120, 120, 330, 60, 60, 60, "fff4c8", 0, 0, 0, "n" } }, nil, false)
do local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanQuery, p.Size, p.CFrame, p.Parent = true, 1, false, Vector3.new(WIDE, 60, 2), CFrame.new(0, 28, -62), world end
do local sp = Instance.new("SpawnLocation") sp.Anchored, sp.Neutral, sp.CanCollide, sp.Transparency, sp.Size, sp.CFrame, sp.Duration, sp.Parent = true, true, false, 1, Vector3.new(30, 1, 6), CFrame.new(0, 0.6, -20), 0, world end
B.boardAt(world, CFrame.new(0, 0, -58) * CFrame.Angles(0, math.pi, 0), "BUSIEST HOTELS IN THE WORLD")
world.Parent = W
---------------------------------------------------------------- hotels
local hotels, nextId = {}, 0
for h = 1, D.HOTELS do hotels[h] = { h = h, at = D.origin(h), guests = {}, rooms = {}, arrive = 0, bell = 0, maid = 0, waiter = 0 } end
local function roomsOf(o) return o.plr and D.FIRST + B.level(o.plr, "rooms") or 0 end
local BEDS = { "8a5fd0", "e0503f", "4bb3ff", "5fc24a", "ff8ac4", "ffb52e" }
local function build(o) -- walls, floors, the lift, the desk and every bedroom you own
	if o.model then o.model:Destroy() end
	local m = Instance.new("Folder")
	m.Name = "Hotel" .. o.h
	local cf = CFrame.new(o.at)
	if not o.plr then
		put({ { "b", 0, 0.3, 11, 58, 0.6, 24, "5a5670" }, { "b", 0, 5, 6, 26, 9, 0.8, "a8704a", 0, 0, 0, "w" }, { "b", 10, 2, 7, 1, 6, 1, "6f452c" }, { "b", -10, 2, 7, 1, 6, 1, "6f452c" } }, cf, true, m)
		B.sign(m, Vector3.new(24, 7, 0.4), cf * CFrame.new(0, 5, 5.4), "ROOM FOR A NEW HOTEL", "ffe45c", "4a2a3a")
		o.model = m m.Parent = world
		return
	end
	local q = D.CFG.looks[o.plr:GetAttribute("Look") or 1]
	local n = roomsOf(o)
	local floors = math.ceil(n / 3)
	local U, dark = D.UP, hex(q.c):Lerp(Color3.new(0, 0, 0), 0.3):ToHex()
	local glow = q.glow and "n" or nil
	for f = 0, floors do
		local y = f * U
		put({ { "b", 0, y - 0.5, 11, 58, 1, 24, f == 0 and "7a5a4a" or dark, 0, 0, 0, f == 0 and "w" or nil }, { "b", 0, y + U / 2, 23, 58, U, 1, q.c }, { "b", 28.5, y + U / 2, 11, 1, U, 24, q.c }, { "b", -28.5, y + U / 2, 11, 1, U, 24, q.c }, { "b", 0, y + U - 0.3, -0.6, 58, 0.8, 0.6, q.c2, 0, 0, 0, glow }, { "b", -18, y + U / 2, 16, 0.8, U, 13, dark }, { "b", D.LIFT, y + 5, 22.2, 8, 10, 0.4, "c9ccd8", 0, 0, 0, "m" }, { "b", D.LIFT, y + 5, 21.9, 0.2, 10, 0.2, "5a6078" }, { "b", D.LIFT, y + 0.1, 11, 8, 0.2, 10, "ffd23f" }, { "b", D.LIFT, y + 0.15, 11, 6.6, 0.2, 8.6, "4a4668" } }, cf, true, m)
		B.sign(m, Vector3.new(4, 2.4, 0.3), cf * CFrame.new(D.LIFT, y + 11.2, 22), f == 0 and "LIFT" or tostring(f), "ffe45c")
		if f > 0 then local w = Instance.new("Part") w.Anchored, w.Transparency, w.CanQuery, w.Size, w.CFrame, w.Parent = true, 1, false, Vector3.new(58, U, 1), cf * CFrame.new(0, y + U / 2, -0.8), m end -- nobody falls out
	end
	local top = (floors + 1) * U
	put({ { "b", 0, top - 0.5, 11, 60, 1, 26, dark }, { "k", 0, top + 5, 11, 64, 11, 28, q.c }, { "b", 20, top + 6, 13, 5, 12, 5, dark }, { "k", 20, top + 14, 13, 7, 5, 7, q.c2, 0, 0, 0, glow }, { "k", -20, top + 9, 13, 9, 14, 9, dark } }, cf, true, m)
	B.sign(m, Vector3.new(42, 5, 0.6), cf * CFrame.new(0, top + 2.6, -1.6), o.plr.DisplayName:upper() .. "'S MONSTER HOTEL", q.c2, "1d1530")
	local function lamp(x, y, z, k) local p = Instance.new("Part") p.Anchored, p.Transparency, p.CanCollide, p.CanQuery, p.Size, p.CFrame = true, 1, false, false, Vector3.one, cf * CFrame.new(x, y, z) local l = Instance.new("PointLight") l.Range, l.Brightness, l.Color, l.Parent = k, 0.75, hex("ffe2b0"), p p.Parent = m end
	lamp(-6, 9, 5, 30) lamp(14, 9, 7, 30)
	for r = 1, n do local v = D.room(r) lamp(v.X, v.Y + 9.5, 6, 17) end
	-- the lobby
	put({ { "b", D.DESK, 1.8, 12, 11, 3.6, 3, "8a4f3a", 0, 0, 0, "w" }, { "b", D.DESK, 3.8, 12, 12, 0.5, 4, q.c2 }, { "s", D.DESK + 3, 4.5, 11.4, 1.4, 1, 1.4, "ffd23f", 0, 0, 0, "m" }, { "b", D.DESK, 0.1, 3, 7, 0.2, 14, "c9303f" }, { "b", 13.5, 2, 21, 30, 4, 2.6, "5a3a30", 0, 0, 0, "w" }, { "b", 13.5, 4.1, 21, 30.6, 0.4, 3, q.c2 }, { "s", 10, 10.6, 8, 3.6, 1, 3.6, "ffe9a0", 0, 0, 0, "n" }, { "c", 10, 11.8, 8, 0.2, 2.4, 0.2, "2b2140" } }, cf, true, m)
	put({ { "b", D.DESK, 0.12, 15.6, 9, 0.2, 3.4, "8dff7a", 0, 0, 0, "n" } }, cf, false, m)
	B.sign(m, Vector3.new(9, 2, 0.3), cf * CFrame.new(D.DESK, 9.6, 22.2), "CHECK-IN", "ffe45c")
	for k, it in ipairs(D.ITEMS) do local s = D.shelf(k)
		put(D.THING[k], cf * CFrame.new(s.X, 4.3, 21) * CFrame.Angles(0, 0.3, 0), false, m)
		put({ { "c", s.X, 0.12, s.Z - 1.4, 4.2, 0.2, 4.2, it.c, 0, 0, 0, "n" } }, cf, false, m)
		B.sign(m, Vector3.new(4, 4, 0.3), cf * CFrame.new(s.X, 7.4, 22.2), it.e, "ffffff", "3a2f5c")
	end
	for r = 1, floors * 3 do -- bedrooms
		local c = D.room(r)
		if r % 3 ~= 0 then put({ { "b", c.X + 7.65, c.Y + D.UP / 2, 17.5, 0.6, D.UP, 10, dark } }, cf, true, m) end
		if r <= n then
			local bed, lvl = BEDS[(r - 1) % 6 + 1], B.level(o.plr, "decor")
			put({ { "b", c.X, c.Y + 1.2, 18.6, 6, 1.4, 7, "5a3a30", 0, 0, 0, "w" }, { "b", c.X, c.Y + 2.2, 18.2, 5.6, 0.8, 6.4, bed, 0, 0, 0, "f" }, { "b", c.X, c.Y + 3.6, 22, 6.6, 5, 0.6, "4a2f28", 0, 0, 0, "w" }, { "b", c.X, c.Y + 2.8, 20.6, 3.6, 0.8, 1.8, "ffffff" }, { "c", c.X, c.Y + 0.05, 9, 9, 0.12, 9, q.c2 } }, cf, false, m)
			if lvl >= 2 then put({ { "c", c.X + 5.6, c.Y + 1.4, 20.6, 0.5, 3, 0.5, "2b2140" }, { "k", c.X + 5.6, c.Y + 3.8, 20.6, 2.2, 1.8, 2.2, "ffd88a", 0, 0, 0, "n" } }, cf, false, m) end
			if lvl >= 5 then put({ { "b", c.X - 4.8, c.Y + 8.4, 22.3, 3.4, 3.8, 0.3, "ffd23f" }, { "b", c.X - 4.8, c.Y + 8.4, 22.1, 2.6, 3, 0.3, "2b2140" }, { "s", c.X - 4.8, c.Y + 8.4, 21.9, 1.6, 1.8, 0.2, "8dff7a" } }, cf, false, m) end
			if lvl >= 9 then put({ { "b", c.X + 4.6, c.Y + 8.4, 22.4, 4, 4.4, 0.2, "9fb0ff", 0, 0, 0, "n" }, { "b", c.X + 4.6, c.Y + 8.4, 22.2, 0.3, 4.4, 0.3, "2b2140" }, { "b", c.X + 4.6, c.Y + 8.4, 22.2, 4, 0.3, 0.3, "2b2140" } }, cf, false, m) end
			if lvl >= 14 then put({ { "c", c.X, c.Y + 11.6, 11, 0.2, 1.6, 0.2, "ffd23f" }, { "t", c.X, c.Y + 10.6, 11, 4, 4, 0, "ffd23f", 1.57 }, { "s", c.X, c.Y + 10.4, 11, 1.6, 1.6, 1.6, "fff0c0", 0, 0, 0, "n" } }, cf, false, m) end
		else
			put({ { "b", c.X, c.Y + 5, 9, 14.6, 1.6, 0.6, "a8704a", 0, 0, 0.35, "w" }, { "b", c.X, c.Y + 5, 9.2, 14.6, 1.6, 0.6, "a8704a", 0, 0, -0.35, "w" } }, cf, false, m)
			B.sign(m, Vector3.new(8, 2.4, 0.3), cf * CFrame.new(c.X, c.Y + 8.4, 8.6), "COMING SOON", "ffe45c")
		end
	end
	o.model = m m.Parent = world
end
local function shown(o, g) B.all("g", o.h, g.id, g.k, g.state, g.place, g.want or 0, g.till or 0, g.asks) end
local function dirt(o, r) B.all("dirt", o.h, r, o.rooms[r] and o.rooms[r].dirt or 0) end
local function hotelOf(plr) for _, o in ipairs(hotels) do if o.plr == plr then return o end end end
local function empty(o) for _, g in pairs(o.guests) do g.state = "gone" shown(o, g) end o.guests, o.rooms = {}, {} B.all("dirt", o.h, 0, 0) end
local function home(plr) local o = hotelOf(plr) or hotels[4] local r, h = B.body(plr) if r then h.WalkSpeed = 24 + B.level(plr, "shoes") * 1.5 r.CFrame = CFrame.new(o.at + Vector3.new(D.DESK + 6, 4, 6)) * CFrame.Angles(0, math.pi, 0) end end
table.insert(B.ready, function(plr)
	for _, i in ipairs({ 4, 5, 3, 6, 2, 7, 1, 8 }) do local o = hotels[i] if o and not o.plr then o.plr = plr empty(o) o.arrive = os.clock() + 2 build(o) plr:SetAttribute("Hotel", o.h) B.best(plr, "Rooms", roomsOf(o)) break end end
	plr:SetAttribute("Tray", "")
	plr.CharacterAdded:Connect(function(c) c:WaitForChild("Humanoid") c:WaitForChild("HumanoidRootPart") task.wait(0.2) home(plr) end)
	home(plr)
	if not hotelOf(plr) then B.say(plr, "All hotels are taken. Help your friends and earn coins!", "ffe45c") end
end)
table.insert(B.gone, function(plr) local o = hotelOf(plr) if o then o.plr = nil empty(o) build(o) end end)
B.dressed = function(plr) local o = hotelOf(plr) if o then build(o) end end
B.bought = function(plr, id)
	local o = hotelOf(plr)
	if o and (id == "rooms" or id == "decor" or id == "star") then if id == "star" then empty(o) end build(o) if id == "rooms" then B.best(plr, "Rooms", roomsOf(o)) end end
	if id == "star" then plr:SetAttribute("Tray", "") home(plr) end
	if id == "shoes" then local _, h = B.body(plr) if h then h.WalkSpeed = 24 + B.level(plr, "shoes") * 1.5 end end
end
function B.on.city(plr, p) if p.asked and os.clock() - p.asked < 2 then return end p.asked = os.clock() for _, o in ipairs(hotels) do for _, g in pairs(o.guests) do B.tell(plr, "g", o.h, g.id, g.k, g.state, g.place, g.want or 0, g.till or 0, g.asks) end for r, q in pairs(o.rooms) do B.tell(plr, "dirt", o.h, r, q.dirt or 0) end end end
local function tray(plr) local l = {} for v in (plr:GetAttribute("Tray") or ""):gmatch("%d+") do table.insert(l, tonumber(v)) end return l end
local function setTray(plr, l) plr:SetAttribute("Tray", table.concat(l, ",")) end
local function pay(o, plr, n) -- whoever did the work is paid; a helper's friend is paid too
	n *= 1 + 0.15 * (o.plr and B.level(o.plr, "decor") or 0)
	if o.plr then B.earn(o.plr, n) end
	if plr and plr ~= o.plr then B.earn(plr, n * 0.6) B.count(plr, "help") end
	return math.floor(n)
end
local moonTill, moonNext = 0, os.clock() + 150
local function isMoon() return os.clock() < moonTill end
---------------------------------------------------------------- what guests do
local function line(o) local l = {} for _, g in pairs(o.guests) do if g.state == "queue" then table.insert(l, g) end end table.sort(l, function(a, b) return a.id < b.id end) return l end
local function closeUp(o) for i, g in ipairs(line(o)) do if g.place ~= i then g.place = i shown(o, g) end end end
local function arrive(o)
	local l = line(o)
	if #l >= D.QUEUE then return end
	local fame, pick = B.level(o.plr, "fame"), {}
	for k, q in ipairs(D.GUESTS) do if q.at <= fame then for _ = 1, 1 + k // 2 do table.insert(pick, k) end end end
	local k = pick[rnd:NextInteger(1, #pick)]
	if fame >= 2 and rnd:NextNumber() < 0.035 then k = 9 B.tell(o.plr, "vip") end
	nextId += 1
	local g = { id = nextId, k = k, q = D.GUESTS[k], state = "queue", place = #l + 1, asks = D.GUESTS[k].asks, since = os.clock() }
	o.guests[g.id] = g
	shown(o, g)
end
local function checkIn(o, plr)
	local l = line(o)
	if not l[1] or os.clock() - l[1].since < 1.6 then return end
	for r = 1, roomsOf(o) do
		if not o.rooms[r] then
			local g = l[1]
			local _, f = D.room(r)
			g.state, g.place, g.next = "room", r, os.clock() + 4.5 + f
			o.rooms[r] = { g = g }
			shown(o, g) closeUp(o)
			if plr then B.count(plr, "check") B.tell(plr, "in", r) end
			return true
		end
	end
	if plr and not o.full then o.full = os.clock() B.tell(plr, "full") task.delay(6, function() o.full = nil end) end
end
local function bye(o, g, happy, plr)
	g.state, g.want = happy and "happy" or "angry", nil
	o.guests[g.id] = nil
	shown(o, g)
	o.rooms[g.place] = { dirt = 3 } dirt(o, g.place)
	if happy and o.plr then
		local n = pay(o, nil, 12 * g.q.pay * (isMoon() and 2 or 1))
		B.add(o.plr, "Guests", 1) B.count(o.plr, "leave")
		B.tell(o.plr, "bill", g.q.n, n)
		if g.q.vip then B.count(o.plr, "vip") B.tell(o.plr, "vipok") end
	elseif o.plr then B.tell(o.plr, "angry", g.q.n) end
end
local function serve(o, g, plr)
	local left = (g.till - W:GetServerTimeNow()) / D.PATIENCE
	local fast = left > 0.6
	local n = pay(o, plr, 5 * g.q.pay * (fast and 1.5 or 1) * (g.want == g.q.likes and 1.3 or 1) * (isMoon() and 2 or 1))
	if plr then B.count(plr, "serve") if fast then B.count(plr, "happy") end end
	B.all("served", o.h, g.id, g.want, n, fast, plr and plr.UserId or 0)
	g.want, g.till = nil, nil
	g.asks -= 1
	g.next = os.clock() + rnd:NextNumber(4, 9) * (isMoon() and 0.5 or 1)
	shown(o, g)
end
local function clean(o, r, plr, all)
	local q = o.rooms[r]
	if not q or not q.dirt then return end
	q.dirt = all and 0 or q.dirt - 1
	if q.dirt <= 0 then o.rooms[r] = nil if plr then B.count(plr, "clean") pay(o, plr, 3) end end
	dirt(o, r)
end
---------------------------------------------------------------- what players do: just walk up to things
function B.on.lift(plr, p, f)
	local r = B.body(plr)
	if not r or type(f) ~= "number" or f ~= math.floor(f) or f < 0 then return end
	for _, o in ipairs(hotels) do
		local v = r.Position - o.at
		if o.plr and math.abs(v.X - D.LIFT) < 6 and v.Z > -2 and v.Z < 24 and f <= math.ceil(roomsOf(o) / 3) then r.CFrame = CFrame.new(o.at + Vector3.new(D.LIFT, f * D.UP + 3.6, 11)) * CFrame.Angles(0, -math.pi / 2, 0) B.tell(plr, "ding") end
	end
end
local function touch(plr, p, t)
	local r = B.body(plr)
	if not r then return end
	for _, o in ipairs(hotels) do
		local v = r.Position - o.at
		if o.plr and math.abs(v.X) < 30 and v.Z > -4 and v.Z < 24 then
			local f = math.floor((v.Y + 1) / D.UP)
			if f == 0 then
				if math.abs(v.X - D.DESK) < 8 and v.Z > 7 and t > (p.deskAt or 0) then if checkIn(o, plr) then p.deskAt = t + 0.6 end end
				for k in ipairs(D.ITEMS) do
					local s = D.shelf(k)
					if math.abs(v.X - s.X) < 2.3 and v.Z > 14.6 then
						if p.shelf ~= k then p.shelf, p.shelfAt = k, t + 0.12 end
						if t >= p.shelfAt then
							p.shelfAt = t + 0.8
							local l, max = tray(plr), 1 + B.level(plr, "tray")
							local same = 0 for _, x in ipairs(l) do if x == k then same += 1 end end
							if #l < max then table.insert(l, k) setTray(plr, l) B.tell(plr, "took", k) elseif same < max then for i, x in ipairs(l) do if x ~= k then table.remove(l, i) break end end table.insert(l, k) setTray(plr, l) B.tell(plr, "took", k) end
						end
						return
					end
				end
				p.shelf = nil
			else
				p.shelf = nil
				for c = 1, 3 do
					local n = (f - 1) * 3 + c
					local q = o.rooms[n]
					if q and math.abs(v.X - D.room(n).X) < 7 then
						if q.g and q.g.want then local l = tray(plr) local i = table.find(l, q.g.want) if i then table.remove(l, i) setTray(plr, l) serve(o, q.g, plr) end end
						if q.dirt and t > (p.mopAt or 0) then local b = D.blob(n, q.dirt) if ((v - b) * Vector3.new(1, 0, 1)).Magnitude < 4.6 then p.mopAt = t + 0.15 clean(o, n, plr) end end
					end
				end
			end
			return
		end
	end
	p.shelf = nil
end
for _, o in ipairs(hotels) do build(o) end
task.spawn(function()
	while true do
		task.wait(0.15)
		local t, now = os.clock(), W:GetServerTimeNow()
		if t > moonNext then moonNext, moonTill = t + 240, t + 40 W:SetAttribute("Moon", now + 40) B.all("moon") end
		for plr, p in pairs(B.people) do touch(plr, p, t) end
		for _, o in ipairs(hotels) do
			local plr = o.plr
			if plr and B.people[plr] then
				local fame = B.level(plr, "fame")
				if t > o.arrive then o.arrive = t + math.max(2, 6.5 - fame * 0.35) * rnd:NextNumber(0.7, 1.3) arrive(o) end
				for _, g in pairs(table.clone(o.guests)) do
					if g.state == "room" then
						if g.want then if now > g.till then bye(o, g, false) end
						elseif t > g.next then
							if g.asks <= 0 then bye(o, g, true) else g.want = rnd:NextNumber() < 0.45 and g.q.likes or rnd:NextInteger(1, #D.ITEMS) g.till = now + D.PATIENCE shown(o, g) end
						end
					end
				end
				local bell, maid, waiter = B.level(plr, "bell"), B.level(plr, "maid"), B.level(plr, "waiter")
				if bell > 0 and t > o.bell then o.bell = t + 6.5 - bell checkIn(o) end
				if maid > 0 and t > o.maid then for r, q in pairs(o.rooms) do if q.dirt then o.maid = t + 13 - maid * 2 clean(o, r, nil, true) B.all("bat", o.h, r) break end end end
				if waiter > 0 and t > o.waiter then
					local best for _, g in pairs(o.guests) do if g.want and now > g.till - D.PATIENCE + 5 and (not best or g.till < best.till) then best = g end end
					if best then o.waiter = t + 13 - waiter * 1.3 B.all("octo", o.h, best.place) serve(o, best) end
				end
			end
		end
	end
end)
if Run:IsStudio() then W:GetAttributeChangedSignal("TestCoins"):Connect(function() for p in pairs(B.people) do B.coins(p, W:GetAttribute("TestCoins")) end end) end -- for testing in Studio only
B.start(D.CFG)

-- Added behind roblox-games/tools/sim/mock.lua: solid ground, solid walls, seats and a rigid body for cars, so that Blackpine can really be played
for _, c in ipairs({ "VehicleSeat", "UIAspectRatioConstraint", "TextButton" }) do CLASSES[c] = true end
PARENT.VehicleSeat = "BasePart"
DEF.VehicleSeat = { ThrottleFloat = 0, SteerFloat = 0, Occupant = false, HeadsUpDisplay = true, MaxSpeed = 0, Torque = 0, TurnSpeed = 0, Disabled = false } DEF.Seat = { Occupant = false, Disabled = false }
DEF.Humanoid.SeatPart = false DEF.Terrain = { WaterColor = c3() } DEF.Weld = { C0 = CFrame.new(), C1 = CFrame.new() } DEF.BillboardGui.StudsOffsetWorldSpace = v3() DEF.BasePart.CanTouch = true
DEF.Lighting = { Technology = 0 } DEF.BillboardGui.Adornee = false DEF.SpotLight = { Enabled = false, Brightness = 1, Range = 8, Color = c3() }
local cl = game:GetService("ReplicatedStorage")
CFrame.fromMatrix = function(p, x, y, z) z = z or x:Cross(y) return cf(p, { x.X, y.X, z.X, x.Y, y.Y, z.Y, x.Z, y.Z, z.Z }) end
---------------- ground: read back from the voxels the game writes
local HF, cell = {}, 4
function meth.WriteVoxels(_, region, res, mats, occ)
	local lo = region.args[1]
	for i = 1, #mats do for k = 1, #mats[1][1] do
		local top = -1e3
		for y = #mats[i], 1, -1 do if occ[i][y][k] > 0 and mats[i][y][k].Name ~= "Water" then top = lo.Y + (y - 1 + occ[i][y][k]) * 4 + 2 break end end
		HF[((lo.X + i * 4 - 2) // 4) * 4096 + ((lo.Z + k * 4 - 2) // 4)] = { top, mats[i], k }
	end end
end
function meth.SetMaterialColor() end function meth.ReplaceMaterial() end Region3 = { new = function(a, b) return { args = { a, b }, ExpandToGrid = function(s) return s end } end }
local function ground(x, z) local fx, fz = (x - 2) / 4, (z - 2) / 4 local i, k = math.floor(fx), math.floor(fz) local u, v = fx - i, fz - k local function g(a, b) local q = HF[a * 4096 + b] return q and q[1] or -1e3 end return (g(i, k) * (1 - u) + g(i + 1, k) * u) * (1 - v) + (g(i, k + 1) * (1 - u) + g(i + 1, k + 1) * u) * v end
GROUND = ground HEIGHTS = HF
local CODE = { Grass = 0, LeafyGrass = 1, Ground = 2, Rock = 3, Snow = 4, Sand = 5 }
function LAND(at) -- the ground around the camera, for the pictures
	local R, o, m = 170, {}, {} local ci, ck = at.X // 4, at.Z // 4
	for i = -R, R, 1 do for k = -R, R, 1 do local q = HF[(ci + i) * 4096 + ck + k] table.insert(o, q and math.floor(q[1] * 4) / 4 or -50) local c = 0 if q then for y = #q[2], 1, -1 do local n = q[2][y][q[3]].Name if n ~= "Air" and n ~= "Water" then c = CODE[n] or 0 break end end end table.insert(m, c) end end
	return '{"n":' .. (R * 2 + 1) .. ',"x":' .. ((ci - R) * 4 + 2) .. ',"z":' .. ((ck - R) * 4 + 2) .. ',"h":[' .. table.concat(o, ",") .. '],"m":[' .. table.concat(m, ",") .. "]}" .. SKYNOW()
end
function SKYNOW() local L = game:GetService("Lighting") local a, t = L:FindFirstChildOfClass("Atmosphere"), L:FindFirstChildOfClass("ColorCorrectionEffect") if not a or not a.p.Color then return "" end
	local function c(q) return ("[%.3f,%.3f,%.3f]"):format(q.R, q.G, q.B) end
	return (',"sky":{"h":%.2f,"c":%s,"d":%s,"o":%s,"b":%.2f,"den":%.2f,"ex":%.2f}'):format(L.ClockTime or 14, c(a.Color), c(a.Decay), c(L.OutdoorAmbient), L.Brightness or 2, a.Density or 0.3, L.ExposureCompensation or 0) end
---------------- walls: parts of the folder World, sorted into squares
local grid, big, made = {}, {}, false
local function index() made = true local w = workspace:FindFirstChild("World") if not w then made = false return end
	for _, p in ipairs(w:GetDescendants()) do if isa(p.class, "BasePart") and p.CanQuery then local s = p.Size local r = s.Magnitude / 2 local c = p.CFrame.P local e = { p = p, r = r } local inv = p.CFrame:Inverse() e.inv, e.h, e.wedge = inv, v3(s.X / 2, s.Y / 2, s.Z / 2), p.class == "WedgePart"
		for a = (c.X - r) // 48, (c.X + r) // 48 do for b = (c.Z - r) // 48, (c.Z + r) // 48 do local k = a * 1000 + b local l = grid[k] if not l then l = {} grid[k] = l end table.insert(l, e) end end end end end
local stamp = 0
local function box(e, o, d, most) -- ray against a turned box
	if e.p.CFrame ~= e.cf then e.cf = e.p.CFrame e.inv = e.cf:Inverse() end
	if e.p.CanQuery == false or e.p.dead then return end
	local a, b = e.inv * o, mv(e.inv.R, d)
	local t0, t1, ax, sg = 0, most, nil, 1
	for _, k in ipairs({ "X", "Y", "Z" }) do local p, q, h = a[k], b[k], e.h[k]
		if math.abs(q) < 1e-9 then if math.abs(p) > h then return end else local u, v = (-h - p) / q, (h - p) / q local s = -1 if u > v then u, v, s = v, u, 1 end if u > t0 then t0, ax, sg = u, k, s end if v < t1 then t1 = v end if t0 > t1 then return end end end
	if not ax then return end
	local n = ax == "X" and v3(sg, 0, 0) or ax == "Y" and v3(0, sg, 0) or v3(0, 0, sg)
	return t0, mv(e.cf.R, n)
end
RAYS = 0
function meth.Raycast(_, o, d, params)
	if not made then index() end
	RAYS += 1
	local L = d.Magnitude if L < 1e-6 then return end
	local u = d / L
	local best, n, what = L, nil, nil
	stamp += 1
	local x0, z0, x1, z1 = o.X, o.Z, o.X + d.X, o.Z + d.Z
	local steps = math.max(1, math.ceil(math.max(math.abs(x1 - x0), math.abs(z1 - z0)) / 24))
	local last
	for i = 0, steps do local k = ((x0 + (x1 - x0) * i / steps) // 48) * 1000 + (z0 + (z1 - z0) * i / steps) // 48 if k ~= last then last = k local l = grid[k] if l then for _, e in ipairs(l) do if e.s ~= stamp then e.s = stamp local t, m = box(e, o, u, best) if t and t < best then best, n, what = t, m, e.p end end end end end end
	-- terrain
	if math.abs(u.X) + math.abs(u.Z) < 0.02 then local g = ground(o.X, o.Z) if u.Y < 0 and o.Y > g and o.Y - g < best then best, n, what = o.Y - g, nil, terrain end
	else local step = 3 local t, was = 0, o.Y - ground(o.X, o.Z) if was > 0 then while t < best do t += step local h = o.Y + u.Y * t - ground(o.X + u.X * t, o.Z + u.Z * t) if h <= 0 then local a, b = t - step, t for _ = 1, 6 do local m = (a + b) / 2 if o.Y + u.Y * m - ground(o.X + u.X * m, o.Z + u.Z * m) > 0 then a = m else b = m end end if b < best then best, n, what = b, nil, terrain end break end end end end
	if not what then return nil end
	local at = o + u * best
	if not n then local e = 2 n = v3(ground(at.X - e, at.Z) - ground(at.X + e, at.Z), 2 * e, ground(at.X, at.Z - e) - ground(at.X, at.Z + e)).Unit end
	return { Position = at, Normal = n, Distance = best, Instance = what }
end
function meth.ViewportPointToRay(c) return { Origin = c.CFrame.P, Direction = c.CFrame.LookVector } end
---------------- seats
function meth.Sit(s, h) if s.p.Occupant then return end s.Occupant = h h.p.SeatPart = s h.p.Sit = true end
local oldNew = IM.__newindex
IM.__newindex = function(s, k, v)
	if k == "Sit" and v == false and s.class == "Humanoid" then local q = s.p.SeatPart s.p.SeatPart = nil s.p.Sit = false if q then q.p.Occupant = false if q.sig.Occupant then q.sig.Occupant:Fire() end end return end
	oldNew(s, k, v)
end
---------------- one rigid body: a car
function meth.GetVelocityAtPosition(s, at) return s.AssemblyLinearVelocity + s.AssemblyAngularVelocity:Cross(at - s.CFrame.P) end
local function mass(s) local z = s.Size return z.X * z.Y * z.Z end
local oldIndex = IM.__index
IM.__index = function(s, k) if k == "AssemblyMass" then return mass(s) end return oldIndex(s, k) end
local function inertia(s, j) local z, m = s.Size, mass(s) local a = mv(tr(s.CFrame.R), j) a = v3(a.X / (m * (z.Y ^ 2 + z.Z ^ 2) / 12), a.Y / (m * (z.X ^ 2 + z.Z ^ 2) / 12), a.Z / (m * (z.X ^ 2 + z.Y ^ 2) / 12)) return mv(s.CFrame.R, a) end
function meth.ApplyImpulse(s, j) if s.Anchored then return end s.p.AssemblyLinearVelocity = s.AssemblyLinearVelocity + j / mass(s) end
function meth.ApplyAngularImpulse(s, j) if s.Anchored then return end s.p.AssemblyAngularVelocity = s.AssemblyAngularVelocity + inertia(s, j) end
function meth.ApplyImpulseAtPosition(s, j, at) s:ApplyImpulse(j) s:ApplyAngularImpulse((at - s.CFrame.P):Cross(j)) end
PHYS = function(dt)
	local f = workspace:FindFirstChild("Cars") if not f then return end
	for _, m in ipairs(f.kids) do local r = m.p.PrimaryPart if r and not r.Anchored and not r.dead then
		local z = r.Size
		local v = r.AssemblyLinearVelocity - v3(0, 196.2 * dt, 0) r.p.AssemblyLinearVelocity = v
		local cfr = r.CFrame
		for sx = -1, 1, 2 do for sy = -1, 1, 2 do for sz = -1, 1 do local c = cfr * v3(sx * z.X / 2, sy * z.Y / 2, sz * z.Z / 2) -- corners against the ground and walls
			local g = ground(c.X, c.Z) if c.Y < g then local pv = r:GetVelocityAtPosition(c) if pv.Y < 0 then r:ApplyImpulseAtPosition(v3(-pv.X * 0.05, -pv.Y * 0.5, -pv.Z * 0.05) * mass(r) / 6, c) end cfr = cfr + v3(0, (g - c.Y) * 0.3, 0) end end end end
		local w = r.AssemblyLinearVelocity
		local sp = w.Magnitude if sp > 3 then local h = workspace:Raycast(cfr.P + v3(0, 0.6, 0), w.Unit * (z.Z / 2 + sp * dt)) if h and h.Normal.Y < 0.5 then local into = w:Dot(h.Normal) if into < 0 then r.p.AssemblyLinearVelocity = w - h.Normal * into * 1.15 WALLHITS = (WALLHITS or 0) + 1 end end end
		local a = r.AssemblyAngularVelocity local q = a.Magnitude * dt
		local rot = cfr.R if q > 1e-6 then local n = a.Unit local c, s, t = math.cos(q), math.sin(q), 1 - math.cos(q) rot = mm({ t * n.X * n.X + c, t * n.X * n.Y - s * n.Z, t * n.X * n.Z + s * n.Y, t * n.X * n.Y + s * n.Z, t * n.Y * n.Y + c, t * n.Y * n.Z - s * n.X, t * n.X * n.Z - s * n.Y, t * n.Y * n.Z + s * n.X, t * n.Z * n.Z + c }, rot)
			local x = v3(rot[1], rot[4], rot[7]).Unit local y = v3(rot[2], rot[5], rot[8]) y = (y - x * x:Dot(y)).Unit local zz = x:Cross(y) rot = { x.X, y.X, zz.X, x.Y, y.Y, zz.Y, x.Z, y.Z, zz.Z } end
		r.p.CFrame = cf(cfr.P + r.AssemblyLinearVelocity * dt, rot)
		for _, s in ipairs(m.kids) do if (s.class == "VehicleSeat" or s.class == "Seat") and s.p.Occupant then local h = s.p.Occupant local hr = h.p.Parent:FindFirstChild("HumanoidRootPart") if hr then hr.p.CFrame = r.CFrame * v3(-1.6, 1.4, 0) + v3() and CFrame.new((r.CFrame * v3(-1.6, 1.4, 0))) hr.p.AssemblyLinearVelocity = r.AssemblyLinearVelocity end end end
	end end
end
---------------- time runs with physics; people stand on the ground
function meth.LoadCharacter(p) if p == ME then task.delay(0.05, SPAWN) end end
FPS = 30
function STEP(secs, each)
	local e = T + secs
	while T < e do
		local dt = 1 / FPS T += dt
		local due, rest = {}, {}
		for _, q in ipairs(queue) do if q.at <= T then table.insert(due, q) else table.insert(rest, q) end end
		queue = rest for i, q in ipairs(due) do q.n = i end table.sort(due, function(a, b) if a.at == b.at then return a.n < b.n end return a.at < b.at end) -- messages of one moment stay in order
		for _, q in ipairs(due) do run(q.co, T - q.from) end
		if ME and ME.Character then
			local r, h = ME.Character:FindFirstChild("HumanoidRootPart"), ME.Character:FindFirstChild("Humanoid")
			if h and h.Health <= 0 and not h.p.gone then h.p.gone = true if h.p.SeatPart then h.Sit = false end h.Died:Fire() end
			if r and h and not h.p.SeatPart then
				if h.p.goal then local v = (h.p.goal - r.Position) * v3(1, 0, 1) local s = h.WalkSpeed * dt if v.Magnitude > s then h.p.MoveDirection = v.Unit r.p.AssemblyLinearVelocity = v.Unit * h.WalkSpeed r.p.CFrame = CFrame.lookAt(r.Position + v.Unit * s, r.Position + v.Unit * (s + 1)) else h.p.MoveDirection = v3() r.p.AssemblyLinearVelocity = v3() h.p.goal = nil end end
				if made then local q = meth.Raycast(nil, r.CFrame.P + v3(0, 1, 0), v3(0, -400, 0)) if q then r.p.CFrame = cf(v3(r.CFrame.P.X, q.Position.Y + 3, r.CFrame.P.Z), r.CFrame.R) end end
			end
		end
		RSv.PreSimulation:Fire(dt)
		PHYS(dt)
		if ME then local c = workspace.p.CurrentCamera local keep, fov = c.p.CFrame, c.p.FieldOfView for _, b in ipairs(table.clone(binds)) do task.spawn(b.f, dt) end if FREECAM then c.p.CFrame, c.p.FieldOfView = keep, fov end RSv.RenderStepped:Fire(dt) end
		RSv.Heartbeat:Fire(dt)
		if each then each(dt) end
	end
end

function WELDS() -- before a picture: put every welded piece where it belongs
	for pass = 1, 3 do for _, o in ipairs(workspace:GetDescendants()) do if o.class == "Weld" and o.p.Part0 and o.p.Part1 then o.p.Part1.p.CFrame = o.p.Part0.CFrame * (o.p.C0 or CFrame.new()) end end end
end

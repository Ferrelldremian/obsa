-- Headwind: builds the desert and the roof, runs the missions, decides every hit
local RS, Run, Players = game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("Players")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local W, V, rnd, hex = workspace, Vector3.new, Random.new(), Kit.hex
local clock = os.clock
local function flat(v) return V(v.X, 0, v.Z) end
local function real(n) return type(n) == "number" and n == n and math.abs(n) < 1e5 end
W.GlobalWind = V(12, 0, 6)
---------------------------------------------------------------- the desert
local world = Instance.new("Folder") world.Name = "World" world.Parent = W
local function dunes()
	local T, C, N = W.Terrain, 64, 16
	T:SetMaterialColor(Enum.Material.Sand, Color3.fromRGB(205, 158, 108)) T:SetMaterialColor(Enum.Material.Sandstone, Color3.fromRGB(158, 98, 66)) T:SetMaterialColor(Enum.Material.Rock, Color3.fromRGB(150, 96, 66))
	local sand, stone, rock, air = Enum.Material.Sand, Enum.Material.Sandstone, Enum.Material.Rock, Enum.Material.Air
	local low, tall = -32, 32 -- 32 cells of 4 studs
	for cx = -6, 5 do for cz = -6, 5 do
		local x0, z0 = cx * C, cz * C
		local m, o = table.create(N), table.create(N)
		for i = 1, N do m[i], o[i] = table.create(tall), table.create(tall) for y = 1, tall do m[i][y], o[i][y] = table.create(N, air), table.create(N, 0) end end
		for i = 1, N do for k = 1, N do
			local x, z = x0 + i * 4 - 2, z0 + k * 4 - 2
			local h = D.h(x, z)
			local r = math.sqrt(x * x + z * z)
			for y = 1, tall do
				local b = low + (y - 1) * 4
				local f = math.clamp((h - b) / 4, 0, 1)
				if f > 0 then
					o[i][y][k] = f
					m[i][y][k] = r > 272 and (math.floor((b + 3 * math.noise(x / 30, z / 30)) / 9) % 3 == 0 and rock or stone) or sand
				end
			end
		end end
		T:WriteVoxels(Region3.new(V(x0, low, z0), V(x0 + C, low + tall * 4, z0 + C)), 4, m, o)
		task.wait()
	end end
end
local NEON = { "4be0ff", "ff4fd0", "ffb02e", "8dff7a", "c77dff" }
local function ruin(i, s)
	local at = CFrame.new(s[1], s.y, s[2]) * CFrame.Angles(0, i * 1.1, 0)
	local r = Random.new(i * 77)
	local wall, trim, glow = ({ "a89a8a", "8f8478", "b5a08a" })[i % 3 + 1], "5a4f48", NEON[i % 5 + 1]
	local l = { { "b", 0, -1, 0, 30, 2.6, 26, "6b6058", 0, 0, 0, "o" } }
	local floors = 2 + i % 3
	for f = 0, floors - 1 do
		local y = f * 11
		for _, q in ipairs({ { -13, -11 }, { 13, -11 }, { -13, 11 }, { 13, 11 } }) do if f < 2 or r:NextNumber() < 0.75 then table.insert(l, { "b", q[1], y + 5.7, q[2], 2.4, 11, 2.4, trim, 0, 0, 0, "o" }) end end
		for side = 1, 4 do if r:NextNumber() < 0.72 then
			local long = side <= 2 local w = long and 9 or 8
			local sgn = side % 2 == 1 and -1 or 1
			local off = r:NextNumber(-6, 6)
			local h = f == floors - 1 and r:NextNumber(3, 7) or 10.5
			table.insert(l, long and { "b", off, y + h / 2 + 0.3, 11 * sgn, w, h, 1.2, wall, 0, 0, 0, "o" } or { "b", 13 * sgn, y + h / 2 + 0.3, off * 0.7, 1.2, h, w, wall, 0, 0, 0, "o" })
			if r:NextNumber() < 0.6 then table.insert(l, long and { "b", off, y + 6, 11.7 * sgn, w * 0.7, 0.35, 0.2, glow, 0, 0, 0, "n" } or { "b", 13.7 * sgn, y + 6, off * 0.7, 0.2, 0.35, w * 0.7, glow, 0, 0, 0, "n" }) end
		end end
		if f > 0 then table.insert(l, { "b", r:NextNumber(-4, 4), y, r:NextNumber(-3, 3), 20, 1.1, 18, trim, 0, 0, 0, "o" }) end
	end
	table.insert(l, { "c", 9, floors * 11 + 5, 6, 0.5, 14, 0.5, "2e323c", 0.08, 0, 0, "m" }) table.insert(l, { "s", 9, floors * 11 + 12, 7, 1.4, 1.4, 1.4, "ff3b4f", 0, 0, 0, "n" })
	for _ = 1, 9 do local a, d, k = r:NextNumber() * 6.28, r:NextNumber(17, 27), r:NextNumber(1.6, 4.5) table.insert(l, { "b", math.cos(a) * d, k * 0.2, math.sin(a) * d, k * 1.5, k, k * 1.2, trim, r:NextNumber(-0.6, 0.6), a, r:NextNumber(-0.5, 0.5), "o" }) end
	table.insert(l, { "b", -18, 2, -4, 5, 4, 5, "7a4a2e", 0, 0.4, 0, "m" }) table.insert(l, { "b", 18, 1.6, 9, 9, 3.2, 2, "8a8078", 0, 1.2, 0, "o" }) table.insert(l, { "b", -8, 1.6, 19, 9, 3.2, 2, "8a8078", 0, 0.2, 0, "o" })
	Kit.static(l, at, 1, world, true)
	local g = Instance.new("Part") g.Anchored, g.CanCollide, g.CanQuery, g.Transparency, g.Size, g.CFrame = true, false, false, 1, V(1, 1, 1), at * CFrame.new(0, 8, 0)
	local p = Instance.new("PointLight") p.Color, p.Range, p.Brightness, p.Parent = hex(glow), 28, 0.55, g g.Parent = world
	B.sign(world, V(11, 2.6, 0.4), at * CFrame.new(0, 9, -12.2), ({ "NOODLES", "WATER", "HOTEL", "RADIO", "CLINIC", "GARAGE", "MOTEL", "DATA" })[i % 8 + 1], glow, "14101c")
end
local function rig()
	local at = D.at(2)
	local l = { { "c", 0, 0.2, 0, 62, 1.6, 62, "5a5560", 0, 0, 0, "o" }, { "c", 0, 1.1, 0, 26, 0.4, 26, "2e323c", 0, 0, 0, "m" }, { "c", 0, 14, 0, 9, 28, 9, "8a5a3a", 0, 0, 0, "m" }, { "c", 0, 29, 0, 14, 3, 14, "4a5060", 0, 0, 0, "m" }, { "c", 0, 14, 0, 9.6, 0.8, 9.6, "4be0ff", 0, 0, 0, "n" }, { "c", 0, 22, 0, 9.6, 0.8, 9.6, "4be0ff", 0, 0, 0, "n" }, { "s", 0, 36, 0, 17, 13, 17, "6fa8c0", 0, 0, 0, "l" }, { "s", 0, 35, 0, 12, 8, 12, "4be0ff", 0, 0, 0, "n" } }
	for i = 0, 3 do local a = i * 1.5708 + 0.785 table.insert(l, { "b", math.cos(a) * 11, 15, math.sin(a) * 11, 1.6, 33, 1.6, "4a5060", math.sin(a) * -0.32, 0, math.cos(a) * 0.32, "m" }) end
	for i = 0, 7 do local a = i * 0.785 table.insert(l, { "b", math.cos(a) * 27, 2.4, math.sin(a) * 27, 8, 3.4, 2, i % 2 == 0 and "8a8078" or "a8703a", 0, -a + 1.5708, 0, "o" }) end
	Kit.static(l, CFrame.new(at), 1, world, true)
end
local function base()
	local at = CFrame.new(D.at(1))
	local l = { { "b", 0, -0.6, 0, 74, 3, 60, "5a5560", 0, 0, 0, "o" }, { "b", 0, 0.95, 0, 40, 0.2, 40, "4a4550", 0, 0, 0, "m" }, { "b", 20.2, 1.1, 0, 0.5, 0.25, 40, "4be0ff", 0, 0, 0, "n" }, { "b", -20.2, 1.1, 0, 0.5, 0.25, 40, "4be0ff", 0, 0, 0, "n" }, { "b", 0, 1.1, 20.2, 40, 0.25, 0.5, "4be0ff", 0, 0, 0, "n" },
		{ "b", -30, 9, 16, 12, 18, 24, "a89a8a", 0, 0, 0, "o" }, { "b", -30, 18.6, 16, 14, 1.4, 26, "5a4f48", 0, 0, 0, "o" }, { "b", 30, 6, 18, 12, 12, 20, "8f8478", 0, 0, 0, "o" }, { "b", 30, 12.5, 18, 14, 1, 22, "7a3f2f", 0, 0, 0, "f" }, { "c", 0, 14, 27, 2, 28, 2, "4a5060", 0, 0, 0, "m" }, { "b", 0, 27, 27, 22, 0.6, 0.6, "4a5060", 0, 0, 0, "m" }, { "s", 0, 29, 27, 3, 3, 3, "ff3b4f", 0, 0, 0, "n" },
		{ "b", 24, 2.4, -20, 7, 4, 5, "a8703a", 0, 0.3, 0, "w" }, { "b", 27, 2, -13, 4, 3.2, 4, "7a4a2e", 0, 0.9, 0, "m" }, { "c", -26, 2.6, -18, 5, 3.6, 5, "2f6a78", 0, 0, 0, "m" }, { "c", -32, 2.6, -15, 5, 3.6, 5, "2f6a78", 0, 0, 0, "m" }, { "c", -29, 5.4, -17, 5, 3.6, 5, "8a4a3a", 0, 0, 0, "m" } }
	for i = -1, 1 do table.insert(l, { "b", -23.9, 5 + (i + 1) * 5, 16 + i * 6, 0.2, 2.4, 3.6, i == 0 and "ffb02e" or "4be0ff", 0, 0, 0, "n" }) end
	Kit.static(l, at, 1, world, true)
	B.sign(world, V(26, 6, 0.6), at * CFrame.new(0, 21, 25.8), "HEADWIND", "ffb02e", "14101c")
	B.sign(world, V(20, 2.4, 0.4), at * CFrame.new(0, 16.6, 25.8), "RAIDERS KEEP OUT", "4be0ff", "14101c")
	B.boardAt(world, at * CFrame.new(-23.6, 1, -6) * CFrame.Angles(0, -math.pi / 2, 0), "MOST RAIDERS BEATEN")
	local s = Instance.new("SpawnLocation") s.Anchored, s.Size, s.CFrame, s.Transparency, s.CanCollide, s.Neutral, s.Duration = true, V(26, 1, 14), at * CFrame.new(0, 1, 6), 1, false, true, 0 s.Parent = world
	-- the city behind the canyon
	local sky = {}
	for i = 0, 40 do local a = i / 41 * 6.283 local d, h, w = 430 + (i * 37 % 90), 130 + (i * 71 % 170), 24 + i * 13 % 26 local x, z = math.cos(a) * d, math.sin(a) * d local c = NEON[i % 5 + 1] table.insert(sky, { "b", x, h / 2 - 30, z, w, h, w, "3a3040", 0, a }) if i % 2 == 0 then table.insert(sky, { "b", x * 0.968, h * 0.62 - 30, z * 0.968, 1.4, h * 0.5, 2.4, c, 0, -a, 0, "n" }) else table.insert(sky, { "b", x * 0.968, h * 0.8 - 30, z * 0.968, 1.4, 3, w * 0.8, c, 0, -a, 0, "n" }) end end
	Kit.static(sky, CFrame.new(), 1, world, false)
	Kit.static({ { "b", 0, 7, 0, 13, 12, 60, "6b4a3a", 0.18, 0.5, 0.25, "m" }, { "b", 9, 8, 14, 44, 1.6, 14, "5a4038", 0.1, 0.5, 0.35, "m" }, { "b", -5, 14, 26, 1.6, 20, 12, "7a5040", 0.2, 0.5, 0.2, "m" }, { "c", 15, 5, -14, 9, 15, 9, "4a3830", 1.4, 0.4, 0, "m" }, { "b", 0, 3, -36, 12, 6, 3, "4a3830", 0.3, 0.9, 0, "m" } }, CFrame.new(D.at(9)), 1, world, true)
end
local function roof()
	local at, l = CFrame.new(D.ROOF), {}
	local function add(...) for _, q in ipairs({ ... }) do table.insert(l, q) end end
	add({ "b", 0, -12, 0, 190, 24, 190, "4a4860", 0, 0, 0, "o" }, { "b", 0, 0.05, 0, 186, 0.2, 186, "77749a", 0, 0, 0, "o" })
	for i = 0, 3 do local a = i * 1.5708 add({ "b", math.sin(a) * 94, 1.8, math.cos(a) * 94, 190, 3.6, 2, "4a4860", 0, a, 0, "o" }, { "b", math.sin(a) * 94, 3.8, math.cos(a) * 94, 190, 0.4, 0.6, NEON[i + 1], 0, a, 0, "n" }) end
	for i, q in ipairs({ { -45, -40 }, { 48, -30 }, { -38, 46 }, { 40, 50 }, { 0, -66 }, { -70, 5 }, { 72, 12 }, { 0, 68 } }) do local h = 5 + i % 3 * 2.5 add({ "b", q[1], h / 2, q[2], 13, h, 9, "565468", 0, i * 0.4, 0, "m" }, { "c", q[1], h + 0.6, q[2], 6, 1.2, 6, "2a2836", 0, 0, 0, "m" }, { "b", q[1], h * 0.7, q[2], 13.4, 0.4, 9.4, NEON[i % 5 + 1], 0, i * 0.4, 0, "n" }) end
	add({ "c", 0, 0.2, 0, 44, 0.3, 44, "ffb02e", 0, 0, 0, "n" }, { "c", 0, 0.3, 0, 41, 0.3, 41, "77749a", 0, 0, 0, "o" }, { "b", 0, 0.5, 0, 4, 0.2, 20, "ffb02e", 0, 0, 0, "n" }, { "b", 7, 0.5, 0, 3, 0.2, 26, "ffb02e", 0, 0, 0, "n" }, { "b", -7, 0.5, 0, 3, 0.2, 26, "ffb02e", 0, 0, 0, "n" })
	Kit.static(l, at, 1, world, true)
	l = {}
	for i = 0, 59 do local a = i * 2.399 local d, h, w = 190 + i * 9, 90 + i * 53 % 260, 34 + i * 11 % 30 local x, z = math.cos(a) * d, math.sin(a) * d add({ "b", x, h / 2 - 190, z, w, h + 180, w, "3a3850", 0, a }) for k = 0, 2 do add({ "b", x * (1 - (w / 2 + 0.4) / d), h - 100 - k * 34, z * (1 - (w / 2 + 0.4) / d), 0.8, k == 0 and 22 or 1.6, k == 0 and 5 or w * 0.8, NEON[(i + k) % 5 + 1], 0, -a, 0, "n" }) end end
	Kit.static(l, at, 1, world, false)
	for i, q in ipairs({ { -46, 14, -40 }, { 46, 14, -30 }, { -40, 14, 46 }, { 42, 14, 50 } }) do local p = Instance.new("Part") p.Anchored, p.CanCollide, p.CanQuery, p.Transparency, p.Size, p.CFrame = true, false, false, 1, V(1, 1, 1), at * CFrame.new(q[1], q[2], q[3]) local g = Instance.new("PointLight") g.Color, g.Range, g.Brightness, g.Parent = hex(NEON[i]):Lerp(Color3.new(1, 1, 1), 0.45), 60, 1.7, p p.Parent = world end
	B.sign(world, V(60, 14, 1), at * CFrame.new(0, 24, 96) , "HEADWIND", "ff4fd0", "14101c") B.sign(world, V(40, 9, 1), at * CFrame.new(-96, 18, 0) * CFrame.Angles(0, -math.pi / 2, 0), "NOODLES 24H", "4be0ff", "14101c")
end
dunes() rig() base() roof()
for i, s in ipairs(D.SITES) do if s[4] == "ruin" then ruin(i, s) end end
---------------------------------------------------------------- the crawler: a deck you stand on, drive and shoot from
local crawler = Instance.new("Model") crawler.Name = "Crawler"
local hull = Instance.new("Part") hull.Name, hull.Size, hull.Color, hull.Material, hull.CustomPhysicalProperties = "Hull", V(22, 1, 34), hex("55504e"), Enum.Material.DiamondPlate, PhysicalProperties.new(4, 0.8, 0)
hull.CFrame = CFrame.new(D.at(1, 0, -62) + V(0, 8, 0)) hull.Parent = crawler
crawler.PrimaryPart = hull
Kit.stick(D.HULL, hull, CFrame.new(0, 0.5, 0), 1, crawler, function(p) p.CanCollide = true end)
local gyro, push = Instance.new("AlignOrientation"), Instance.new("LinearVelocity")
do
	local a = Instance.new("Attachment") a.Parent = hull
	gyro.Mode, gyro.Attachment0, gyro.MaxTorque, gyro.Responsiveness, gyro.CFrame, gyro.Parent = Enum.OrientationAlignmentMode.OneAttachment, a, 1e12, 12, hull.CFrame.Rotation, hull
	push.Attachment0, push.MaxForce, push.VectorVelocity, push.RelativeTo, push.Parent = a, 1e12, Vector3.zero, Enum.ActuatorRelativeTo.World, hull
end
local seat, guns = Instance.new("VehicleSeat"), {}
local function chair(s, cf, c) s.Size, s.Color, s.Material, s.TopSurface = V(2.4, 0.6, 2.4), hex(c), Enum.Material.Fabric, Enum.SurfaceType.Smooth s.CFrame = hull.CFrame * cf local w = Instance.new("Weld") w.Part0, w.Part1, w.C0, w.Parent = hull, s, cf, s s.Parent = crawler end
seat.Name, seat.HeadsUpDisplay = "Drive", false chair(seat, CFrame.new(0, 1.2, -10), "4be0ff")
for i = -1, 1, 2 do local s = Instance.new("Seat") s.Name = "Gun" chair(s, CFrame.new(i * 7.5, 1.2, 1), "ffb02e") table.insert(guns, s) end
crawler.Parent = W
hull:SetNetworkOwner(nil)
local yaw, pace = 0, 0
local function park(at, a) yaw, pace = a, 0 crawler:PivotTo(CFrame.new(at) * CFrame.Angles(0, a, 0)) hull.AssemblyLinearVelocity, hull.AssemblyAngularVelocity = Vector3.zero, Vector3.zero end
Run.Heartbeat:Connect(function(dt)
	local on = seat.Occupant ~= nil
	local go, turn = on and seat.ThrottleFloat or 0, on and seat.SteerFloat or 0
	pace += (go * (go < 0 and 14 or 34) - pace) * math.min(1, dt * 1.6)
	yaw -= turn * dt * 0.9 * (pace < -1 and -1 or 1)
	local p, look = hull.Position, CFrame.Angles(0, yaw, 0).LookVector
	local right = look:Cross(Vector3.yAxis)
	local function h(f, s) return D.h(p.X + look.X * f + right.X * s, p.Z + look.Z * f + right.Z * s) end
	local a, b, c, d = h(15, 0), h(-15, 0), h(0, 10), h(0, -10)
	local v = look * pace
	-- keep out of the ruins, the camp and the canyon wall
	for _, s in ipairs(D.SITES) do local away = V(p.X - s[1], 0, p.Z - s[2]) local need = (s[4] == "ruin" and 34 or s[4] == "rig" and 50 or s[4] == "base" and 40 or 44) if away.Magnitude < need and away.Magnitude > 0.1 then v += away.Unit * (need - away.Magnitude) * 3 end end
	local r = flat(p).Magnitude if r > 258 then v -= flat(p).Unit * (r - 258) * 4 end
	local want = math.max((a + b + c + d) / 4, h(0, 0), math.max(a, b) - 3) + 7.2
	push.VectorVelocity = V(v.X, math.clamp((want - p.Y) * 4, -40, 40), v.Z)
	gyro.CFrame = CFrame.Angles(0, yaw, 0) * CFrame.Angles(math.clamp(math.atan2(a - b, 30), -0.35, 0.35), 0, math.clamp(math.atan2(d - c, 20) * -1, -0.3, 0.3))
end)
---------------------------------------------------------------- players: armour, gun, health
local S = { state = "camp", foes = {}, id = 0, crates = {}, obj = {} } -- what is going on now
local function wear(plr, c)
	local p = B.people[plr]
	if not p then return end
	local q = D.CFG.looks[p.s.look] or D.CFG.looks[1]
	local head, body, root = c:FindFirstChild("Head"), c:FindFirstChild("UpperTorso") or c:FindFirstChild("Torso"), c:FindFirstChild("HumanoidRootPart")
	if not head or not body then return end
	for _, o in ipairs(c:GetChildren()) do if o:IsA("Accessory") then local h = o:FindFirstChild("Handle") if h and h:IsA("BasePart") then h.Transparency = 1 for _, x in ipairs(h:GetDescendants()) do if x:IsA("ParticleEmitter") or x:IsA("Fire") or x:IsA("Light") then x.Enabled = false end end end end end -- big wings would hide the view
	local old = c:FindFirstChild("Armour") if old then old:Destroy() end
	local m = Instance.new("Model") m.Name = "Armour"
	Kit.stick({ { "b", 0, 0.12, 0, 1.45, 1.35, 1.45, q.c, 0, 0, 0, "m" }, { "b", 0, 0.12, -0.72, 1.2, 0.34, 0.16, q.c2, 0, 0, 0, "n" }, { "b", 0, -0.42, -0.6, 0.9, 0.4, 0.45, "1c1a22", 0, 0, 0, "m" }, { "b", 0.78, 0.2, 0.1, 0.2, 0.9, 0.5, "1c1a22", 0, 0, 0, "m" }, { "b", 0.78, 1, 0.3, 0.1, 1, 0.1, q.c2, 0, 0, 0, "n" } }, head, CFrame.new(), 1, m)
	Kit.stick({ { "b", 0, 0.1, -0.1, 2.15, 1.5, 1.35, q.c, 0, 0, 0, "m" }, { "b", 0, 0.3, -0.82, 1.2, 0.8, 0.2, "1c1a22", 0, 0, 0, "m" }, { "b", 0, 0.3, -0.94, 0.5, 0.16, 0.1, q.c2, 0, 0, 0, "n" }, { "b", 0, 0.1, 0.85, 1.6, 1.4, 0.6, "2e323c", 0, 0, 0, "m" }, { "b", 1.45, 0.75, 0, 1.25, 0.6, 1.5, q.c, 0, 0, -0.2, "m" }, { "b", -1.45, 0.75, 0, 1.25, 0.6, 1.5, q.c, 0, 0, 0.2, "m" }, { "b", 1.5, 1.08, 0, 0.9, 0.1, 0.3, q.c2, 0, 0, -0.2, "n" }, { "b", -1.5, 1.08, 0, 0.9, 0.1, 0.3, q.c2, 0, 0, 0.2, "n" } }, body, CFrame.new(), 1, m)
	m.Parent = c
end
local function arm(plr, c) -- a Tool, so the arm points the right way by itself
	local p = B.people[plr]
	if not p then return end
	local g = D.GUNS[p.gun]
	local old = c:FindFirstChild("Gun") if old then old:Destroy() end
	local t, h = Instance.new("Tool"), Instance.new("Part")
	t.Name, t.CanBeDropped, t.RequiresHandle = "Gun", false, true
	h.Name, h.Size, h.Color, h.Material, h.Massless, h.CanCollide, h.CanQuery, h.CanTouch = "Handle", V(0.4, 0.7, 0.5), hex("1c1a22"), Enum.Material.Metal, true, false, false, false
	h.Parent = t
	local n = g.len
	Kit.stick({ { "b", 0, 0.55, -n * 0.2, 0.5, 0.65, n * 0.7, "2e323c", 0, 0, 0, "m" }, { "c", 0, 0.62, -n * 0.72, p.gun == 5 and 0.9 or 0.3, n * 0.5, p.gun == 5 and 0.9 or 0.3, "1c1a22", 1.571, 0, 0, "m" }, { "b", 0, 0.95, -n * 0.2, 0.16, 0.12, n * 0.5, g.c, 0, 0, 0, "n" }, { "b", 0, 0.1, -n * 0.35, 0.35, 0.8, 0.45, "1c1a22", 0.2, 0, 0, "m" }, { "b", 0, 0.45, n * 0.25, 0.4, 0.6, 0.9, "4a5060", 0, 0, 0, "m" }, { "s", 0, 0.62, -n * 0.98, 0.34, 0.34, 0.34, g.c, 0, 0, 0, "n" } }, h, CFrame.new(), 1, t)
	t.Parent = c
end
local function dress(plr) local c = plr.Character if c then wear(plr, c) arm(plr, c) end end
B.dressed = dress
local function place(plr) -- where somebody should stand now
	local r = B.body(plr)
	if not r then return end
	local i = (plr.UserId % 7) - 3
	if S.m and S.m.roof then r.CFrame = CFrame.new(D.ROOF + V(i * 5, 4, 38)) else r.CFrame = CFrame.new(D.at(1, i * 4, S.m and -18 or 4) + V(0, 4.5, 0)) end
	r.AssemblyLinearVelocity = Vector3.zero
end
local function born(plr, c)
	local h = c:WaitForChild("Humanoid", 8)
	c:WaitForChild("HumanoidRootPart", 8) c:WaitForChild("Head", 8)
	if not h then return end
	task.wait(0.4)
	h.MaxHealth = 100 + 15 * B.level(plr, "hp") h.Health = h.MaxHealth
	h.WalkSpeed, h.UseJumpPower, h.JumpPower, h.BreakJointsOnDeath = 21 + B.level(plr, "boots") * 0.9, true, 58, false
	dress(plr)
	plr:SetAttribute("Down", nil)
	if B.people[plr] then B.people[plr].dodge = clock() + 3 end
	if S.m then place(plr) end
	h.Died:Connect(function() plr:SetAttribute("Down", true) B.tell(plr, "down") end)
end
table.insert(B.ready, function(plr, p)
	p.gun = 1 p.shot, p.hurtAt, p.cd = 0, 0, {}
	local g = B.stat(plr, "Gun") if g > 1 and D.GUNS[g] and B.stat(plr, "Own" .. g) > 0 then p.gun = g end
	plr:SetAttribute("Gun", p.gun)
	plr.CharacterAdded:Connect(function(c) born(plr, c) end)
	if plr.Character then task.spawn(born, plr, plr.Character) end
end)
function B.on.sync(plr, p) -- a screen that just started asks what is going on
	if p.synced and clock() < p.synced then return end
	p.synced = clock() + 2
	B.tell(plr, "state", S.state, S.m and S.m.k or 0) B.tell(plr, "obj", S.obj)
	if S.offer then B.tell(plr, "vote", S.offer) end
end
B.bought = function(plr, id) local r, h = B.body(plr) if not h then return end if id == "hp" or id == "star" then h.MaxHealth = 100 + 15 * B.level(plr, "hp") h.Health = math.min(h.Health + 15, h.MaxHealth) end h.WalkSpeed = 21 + B.level(plr, "boots") * 0.9 end
function B.on.gun(plr, p, i)
	local g = type(i) == "number" and D.GUNS[i]
	if not g or not p.gun then return end
	if i > 1 and B.stat(plr, "Own" .. i) == 0 then if p.s.coins < g.price then return end B.coins(plr, -g.price) B.add(plr, "Own" .. i, 1) B.tell(plr, "bought", g.n) end
	p.gun = i p.s.st.Gun = i
	plr:SetAttribute("Gun", i)
	if plr.Character then arm(plr, plr.Character) end
	B.push(plr)
end
local function hurt(plr, n, from)
	local r, h = B.body(plr)
	local p = B.people[plr]
	if not r or not p or clock() < (p.dodge or 0) then return end
	if S.dome and clock() < S.dome.till and (r.Position - S.dome.at).Magnitude < 13 then B.all("ping", r.Position) return end
	if h.SeatPart then n *= 0.55 end
	n *= next(B.people, next(B.people)) == nil and 0.55 or 0.75 -- easier alone
	h:TakeDamage(n) p.hurtAt = clock()
	B.tell(plr, "hurt", n, from)
end
local function crowd() local l = {} for plr in pairs(B.people) do local r, h = B.body(plr) if r and (not S.m or (r.Position.X > 1500) == (S.m.roof == true)) then table.insert(l, { plr = plr, r = r, h = h }) end end return l end
local function count() local n = 0 for _ in pairs(B.people) do n += 1 end return math.max(1, n) end
---------------------------------------------------------------- what players do
local look = RaycastParams.new() look.FilterType = Enum.RaycastFilterType.Include look.FilterDescendantsInstances = { world, W.Terrain }
local function clear(a, b) return W:Raycast(a, b - a, look) == nil end
local function earn(plr, n) return B.earn(plr, n * (1 + 0.12 * B.level(plr, "pay"))) end
local function setObj(l) S.obj = l B.all("obj", l) end
local function dead(f, plr)
	if f.dead then return end
	f.dead = true S.foes[f.id] = nil
	B.all("ko", f.id, f.pos + V(0, 3, 0), f.k)
	if plr and B.people[plr] then
		local pay = earn(plr, f.t.pay)
		B.add(plr, "Kills", 1) B.count(plr, "kill") if f.k == "drone" then B.count(plr, "drone") end
		B.tell(plr, "pay", pay, f.pos + V(0, 5, 0))
	end
end
local function hit(f, n, plr) if f.dead then return end f.hp -= n f.mad = plr if f.hp <= 0 then dead(f, plr) end end
local function boss(i, n, plr) -- i: which weak place
	local b = S.boss
	if not b or b.over or not D.open(b.k, b.w, i) then return false end
	b.w[i] -= n b.by[plr] = (b.by[plr] or 0) + n
	if b.w[i] <= 0 then
		b.w[i] = 0
		B.all("weak", i, D.weak(b.k, b.cf, i)) B.count(plr, "weak") B.tell(plr, "pay", earn(plr, 25), (D.weak(b.k, b.cf, i)))
		local left = 0 for _, h in ipairs(b.w) do left += h end
		if left <= 0 then b.over = true end
	end
	return true
end
local function power(plr) return (1 + 0.08 * B.level(plr, "dmg")) * (1 + 0.02 * math.min(40, plr:GetAttribute("Level") or 1)) end
local function middle(f) return f.pos + V(0, f.t.fly and 0 or 3 * (f.t.big or 1), 0) end
function B.on.shoot(plr, p, x, y, z, hits) -- where it ended and what the screen thinks it hit
	local r, h = B.body(plr)
	if not r or not p.gun or not (real(x) and real(y) and real(z)) or type(hits) ~= "table" then return end
	local g = D.GUNS[p.gun]
	local mount = h.SeatPart and h.SeatPart.Name == "Gun"
	local rate = mount and 3.2 or g.rate
	local t = clock()
	if t < p.shot then return end
	p.shot = math.max(p.shot + 0.8 / rate, t - 0.15 / rate + 0.5 / rate)
	local from, to = r.Position + V(0, 1.5, 0), V(x, y, z)
	local range = mount and 260 or g.range
	if (to - from).Magnitude > range + 30 then to = from + (to - from).Unit * range end
	for o in pairs(B.people) do if o ~= plr then B.tell(o, "tr", plr.UserId, to, mount and 6 or p.gun) end end
	local dmg = (mount and 34 or g.dmg) * power(plr) * (rnd:NextNumber() < 0.12 and 2 or 1)
	local boom = mount and 9 or g.boom
	local total, done, first = 0, 0, nil
	for _, id in ipairs(hits) do
		if done >= (mount and 1 or g.many) then break end
		done += 1
		if type(id) == "number" and id == id then
			local f, at, size = S.foes[id], nil, 0
			if id > 0 and f then at, size = middle(f), f.t.r + 5 elseif id < 0 and S.boss and D.BOSS[S.boss.k].weak[-id] then at, size = D.weak(S.boss.k, S.boss.cf, -id) size += 9 end
			if at then
				local far = (at - from).Magnitude
				local ray = (to - from).Magnitude > 0.1 and (to - from).Unit or V(0, 0, 1)
				local off = ((at - from) - ray * (at - from):Dot(ray)).Magnitude
				if far < range + 12 and (off < size + far * 0.06 or far < 12) and (id < 0 or clear(from, at)) then
					first = first or at
					if id > 0 then hit(f, dmg, plr) total += dmg
						if g.arc and not mount then for _, o in pairs(S.foes) do if o ~= f and (middle(o) - at).Magnitude < 16 then hit(o, dmg * 0.6, plr) B.all("arc", at, middle(o)) break end end end
					elseif boss(-id, dmg * (boom and 1.25 or 1), plr) then total += dmg end
				end
			end
		end
	end
	if boom then local at = first or to for _, f in pairs(S.foes) do local d = (middle(f) - at).Magnitude if d < boom and d > 0.5 then hit(f, dmg * (1 - d / boom * 0.6) * 0.8, plr) end end end
	if total > 0 then B.tell(plr, "hit", math.floor(total + 0.5), first) end
end
local function ready(plr, p, k, secs) if not p.cd or clock() < (p.cd[k] or 0) then return false end p.cd[k] = clock() + secs * 0.94 ^ B.level(plr, "tech") * 0.93 return true end
function B.on.dome(plr, p) local r = B.body(plr) if not r or not ready(plr, p, "dome", 24) then return end S.dome = { at = r.Position, till = clock() + 7 } B.all("dome", r.Position, 7) for _, q in ipairs(crowd()) do if (q.r.Position - r.Position).Magnitude < 13 then q.h.Health = math.min(q.h.MaxHealth, q.h.Health + q.h.MaxHealth * 0.4) end end end
function B.on.emp(plr, p)
	local r = B.body(plr)
	if not r or not ready(plr, p, "emp", 16) then return end
	B.all("emp", r.Position)
	for _, f in pairs(S.foes) do local d = (f.pos - r.Position).Magnitude if d < 42 then f.stun = clock() + 3 hit(f, (f.k == "drone" and 60 or 22) * power(plr), plr) end end
	if S.boss and (S.boss.cf.Position - r.Position).Magnitude < 60 then S.boss.stun = clock() + 1.6 end
end
function B.on.dash(plr, p) if ready(plr, p, "dash", 2.5) then p.dodge = clock() + 0.35 end end
function B.on.vote(plr, p, i) if S.offer and (i == 1 or i == 2 or i == 3) then S.votes[plr] = i local n = { 0, 0, 0 } for o, k in pairs(S.votes) do if o.Parent then n[k] += 1 end end B.all("votes", n) end end
---------------------------------------------------------------- the raiders
local function spawnFoe(k, x, z, near)
	local t = D.FOE[k]
	S.id += 1
	local up = 1 + 0.14 * (count() - 1)
	local f = { id = S.id, k = k, t = t, hp = t.hp * up, max = t.hp * up, pos = V(x, D.ground(x, z) + (t.fly or 0), z), a = 0, next = clock() + 1 + rnd:NextNumber() * 1.5, side = rnd:NextNumber() < 0.5 and -1 or 1, near = near }
	S.foes[f.id] = f
	return f
end
local function pack(list, x, z, spread) for k, n in pairs(list) do for _ = 1, n do local a, d = rnd:NextNumber() * 6.28, rnd:NextNumber(3, spread or 16) spawnFoe(k, x + math.cos(a) * d, z + math.sin(a) * d) end end end
local function many() local n = 0 for _ in pairs(S.foes) do n += 1 end return n end
local function around(d) -- a place about d away from somebody
	local l = crowd()
	local c = #l > 0 and l[rnd:NextInteger(1, #l)].r.Position or S.m.roof and D.ROOF or D.at(2)
	for _ = 1, 8 do
		local a = rnd:NextNumber() * 6.28
		local x, z = c.X + math.cos(a) * d, c.Z + math.sin(a) * d
		if S.m.roof then x, z = math.clamp(x, D.ROOF.X - 84, D.ROOF.X + 84), math.clamp(z, -84, 84) return x, z elseif math.sqrt(x * x + z * z) < 250 and (V(x, 0, z) - flat(D.at(1))).Magnitude > 55 then return x, z end
	end
	return 0, 60
end
local function shoot(from, q, dmg, speed, c, size, miss) -- it flies: whoever steps aside is not hit
	local at = q.r.Position + flat(q.r.AssemblyLinearVelocity) * rnd:NextNumber(0, 0.25) + V(rnd:NextNumber(-1, 1), 0, rnd:NextNumber(-1, 1)) * (miss or 2)
	local time = math.max(0.12, (at - from).Magnitude / speed)
	B.all("bolt", from, at, time, c, size or 1)
	task.delay(time, function() for _, o in ipairs(crowd()) do if (o.r.Position - at).Magnitude < (size and size > 1.5 and size * 2.6 or 3.4) then hurt(o.plr, dmg, from) end end end)
end
local function blast(at, r, time, dmg, c) B.all("mark", at, r, time, c) task.delay(time, function() B.all("boom", at, r) for _, o in ipairs(crowd()) do local d = flat(o.r.Position - at).Magnitude if d < r and math.abs(o.r.Position.Y - at.Y) < 9 then hurt(o.plr, dmg * (1 - d / r * 0.4), at) end end end) end
local function think(f, l, now, dt)
	local best, bd
	for _, q in ipairs(l) do local d = (q.r.Position - f.pos).Magnitude if not bd or d < bd then best, bd = q, d end end
	if not best then return end
	if f.stun and now < f.stun then return end
	local t = f.t
	if f.near and bd > 95 and f.hp >= f.max then return end -- guards wait until somebody comes
	local to = flat(best.r.Position - f.pos)
	local dir = to.Magnitude > 0.1 and to.Unit or V(0, 0, 1)
	f.a = math.atan2(-dir.X, -dir.Z)
	local want
	if S.goal and rnd:NextNumber() < 1 and bd > 40 then local g = flat(S.goal - f.pos) want = g.Magnitude > 24 and g.Unit or Vector3.zero elseif t.melee then want = bd > t.reach - 2 and dir or Vector3.zero else
		local good = math.min(t.reach * 0.55, 60)
		want = bd > t.reach * 0.8 and dir or bd < good * 0.5 and -dir or dir:Cross(Vector3.yAxis) * f.side * 0.6
	end
	if rnd:NextNumber() < 0.01 then f.side = -f.side end
	for _, o in pairs(S.foes) do if o ~= f then local s = flat(f.pos - o.pos) if s.Magnitude < 5 and s.Magnitude > 0.05 then want += s.Unit * 0.7 end end end
	local x, z = f.pos.X, f.pos.Z
	if x < 1500 then for _, s in ipairs(D.SITES) do if s[4] == "ruin" and not t.fly then local away = V(x - s[1], 0, z - s[2]) if away.Magnitude < 19 and away.Magnitude > 0.1 then want += away.Unit * 1.6 end end end end
	if want.Magnitude > 1 then want = want.Unit end
	x += want.X * t.run * dt z += want.Z * t.run * dt
	if x > 1500 then x, z = math.clamp(x, D.ROOF.X - 88, D.ROOF.X + 88), math.clamp(z, -88, 88) end
	f.pos = V(x, D.ground(x, z) + (t.fly and t.fly + math.sin(now * 1.7 + f.id) * 2.5 or 0), z)
	if now > f.next then
		if t.melee then if bd < t.reach + 1.5 then f.next = now + t.rate B.all("swing", f.id) task.delay(0.28, function() if not f.dead and best.r.Parent and (best.r.Position - f.pos).Magnitude < t.reach + 3 then hurt(best.plr, t.dmg, f.pos) end end) end
		elseif bd < t.reach then
			local from = middle(f)
			f.next = now + t.rate * rnd:NextNumber(0.85, 1.25)
			if clear(from, best.r.Position) then
				if t.aim then B.all("aim", f.id, best.plr.UserId, t.aim) task.delay(t.aim, function() if not f.dead and best.r.Parent and clear(from, best.r.Position) then shoot(from, best, t.dmg, t.speed, t.bolt, 1, 1.4) end end)
				else shoot(from, best, t.dmg, t.speed, t.bolt, 1, 1.5 + bd * 0.02) end
			end
		end
	end
end
local acc, sent = 0, 0
Run.Heartbeat:Connect(function(dt)
	acc += dt sent += dt
	if acc < 0.066 then return end
	local step, now = acc, clock()
	acc = 0
	local l = crowd()
	if S.m then for _, f in pairs(S.foes) do think(f, l, now, step) end end
	for _, q in ipairs(l) do
		local p = B.people[q.plr]
		if p.hurtAt and now > p.hurtAt + 5 and q.h.Health < q.h.MaxHealth then q.h.Health = math.min(q.h.MaxHealth, q.h.Health + q.h.MaxHealth * 0.09 * step) end
		if q.r.Position.Y < (q.r.Position.X > 1500 and D.ROOF.Y - 25 or -40) then place(q.plr) hurt(q.plr, 15) end
		if q.h.SeatPart == seat and math.abs(pace) > 5 then p.ride = (p.ride or 0) + step if p.ride >= 5 then p.ride -= 5 B.count(q.plr, "ride", 5) end end
	end
	if sent > 0.099 then
		sent = 0
		local a = {}
		for _, f in pairs(S.foes) do local n = #a a[n + 1], a[n + 2], a[n + 3], a[n + 4], a[n + 5], a[n + 6], a[n + 7] = f.id, table.find({ "raider", "gunner", "brute", "sniper", "drone" }, f.k), math.floor(f.pos.X * 10), math.floor(f.pos.Y * 10), math.floor(f.pos.Z * 10), math.floor(f.a * 50), math.floor(math.clamp(f.hp / f.max, 0, 1) * 100) end
		B.all("foes", a)
		local b = S.boss
		if b then local w = {} for i, h in ipairs(b.w) do w[i] = math.floor(h) end B.all("boss", b.k, b.cf, w, b.max) end
	end
end)
---------------------------------------------------------------- the missions
local function left() return S.ends - clock() end
local function alive() return S.m ~= nil and left() > 0 and next(B.people) ~= nil end
local function bar(t, n, m) W:SetAttribute("Task", t) W:SetAttribute("Now", n or 0) W:SetAttribute("Max", m or 0) end
local function near(at, d) local n, who = 0, {} for _, q in ipairs(crowd()) do if (flat(q.r.Position) - flat(at)).Magnitude < d and math.abs(q.r.Position.Y - at.Y) < 30 then n += 1 table.insert(who, q.plr) end end return n, who end
local PLAY = {}
function PLAY.salvage()
	local sites, crates = {}, {}
	for i, s in ipairs(D.SITES) do if s[4] == "ruin" or s[4] == "wreck" then table.insert(sites, i) end end
	for n = 1, 5 do
		local i = table.remove(sites, rnd:NextInteger(1, #sites))
		local at = D.at(i, D.SITES[i][4] == "wreck" and 26 or 0, D.SITES[i][4] == "wreck" and 6 or 0) + V(0, 0.6, 0)
		crates[n] = { at = at, k = 0 }
		for _, q in ipairs({ { "raider", 3 }, { n % 2 == 0 and "sniper" or "gunner", 1 }, { n > 3 and "brute" or "raider", 1 }, { "drone", n % 2 } }) do for _ = 1, q[2] do local a = rnd:NextNumber() * 6.28 spawnFoe(q[1], at.X + math.cos(a) * 24, at.Z + math.sin(a) * 24, true) end end
	end
	local function show() local l = {} for i, c in ipairs(crates) do if not c.open then table.insert(l, { c.at.X, c.at.Y, c.at.Z, "📦", "ffb02e", 1 }) end end setObj(l) end
	show()
	local got, last, more = 0, clock(), clock() + 40
	while alive() and got < 5 do
		task.wait(0.2)
		local dt = clock() - last last = clock()
		for _, c in ipairs(crates) do if not c.open then
			local n, who = near(c.at, 11)
			if n > 0 then c.k += dt / 3 B.all("work", c.at, c.k) if c.k >= 1 then c.open = true got += 1 B.all("crate", c.at) for _, plr in ipairs(who) do B.count(plr, "crate") B.tell(plr, "pay", earn(plr, 30), c.at + V(0, 5, 0)) end show() end else c.k = math.max(0, c.k - dt) end
		end end
		bar("Crates opened", got, 5)
		if clock() > more and many() < 26 then more = clock() + 28 local x, z = around(75) pack({ raider = 2 + count(), drone = 1 }, x, z, 9) end
	end
	if got < 5 then return false end
	local lift = D.at(2) + V(0, 1, 0)
	setObj({ { lift.X, lift.Y, lift.Z, "🚀", "8dff7a", 2 } })
	B.all("news", "ALL CRATES FOUND!", "Get to the rig in the middle and hold it")
	S.ends = math.max(S.ends, clock() + 110) W:SetAttribute("Ends", W:GetServerTimeNow() + left())
	local hold = 0
	more = 0
	while alive() and hold < 25 do
		task.wait(0.25)
		if near(lift, 30) > 0 then hold += 0.25 end
		bar("Hold the lift", math.floor(hold), 25)
		if clock() > more and many() < 24 then more = clock() + 8 local a = rnd:NextNumber() * 6.28 pack({ raider = 2 + count(), [rnd:NextNumber() < 0.5 and "brute" or "gunner"] = 1 }, lift.X + math.cos(a) * 80, lift.Z + math.sin(a) * 80, 10) end
	end
	return hold >= 25
end
local function newBoss(k, cf)
	local q, w, max = D.BOSS[k], {}, 0
	local up = 1 + 0.55 * (count() - 1)
	for i, x in ipairs(q.weak) do w[i] = q.hp * x[5] * up max += w[i] end
	S.boss = { k = k, cf = cf, w = w, max = max, by = {} }
	B.all("arrive", q.n, q.say)
	return S.boss
end
function PLAY.walker()
	local home = D.at(1)
	local z0, z1 = -205, 160
	local function at(z) local x = 42 * math.sin(z / 62) + (math.abs(z) < 62 and 62 or 62 * math.clamp((150 - math.abs(z)) / 88, 0, 1)) local x2 = 42 * math.sin((z + 6) / 62) + (math.abs(z + 6) < 62 and 62 or 62 * math.clamp((150 - math.abs(z + 6)) / 88, 0, 1)) local y = (D.h(x, z + 17) + D.h(x, z - 17)) / 2 return CFrame.lookAt(V(x, y, z), V(x2, y, z + 6)) end
	local b = newBoss("walker", at(z0))
	local z, last, salvo, more, stomp = z0, clock(), clock() + 5, clock() + 8, 0
	while alive() and not b.over and z < z1 do
		task.wait(0.1)
		local now = clock()
		local dt = now - last last = now
		local broken = 0 for i = 1, 4 do if b.w[i] <= 0 then broken += 1 end end
		local still = b.stun and now < b.stun
		if not still then z += dt * (broken == 4 and 0.35 or 1.75 - broken * 0.24) end
		b.cf = at(z)
		bar("The Colossus reaches the camp", math.floor((z - z0) / (z1 - z0) * 100), 100)
		if not still and now > salvo then
			salvo = now + math.max(2.6, 5 - broken * 0.5)
			local l = crowd()
			for i = 1, math.min(5, 2 + #l) do local q = l[(i - 1) % math.max(1, #l) + 1] if q and (q.r.Position - b.cf.Position).Magnitude < 230 then local p = q.r.Position + V(rnd:NextNumber(-13, 13), 0, rnd:NextNumber(-13, 13)) * (i == 1 and 0.2 or 1) local y = D.h(p.X, p.Z) blast(V(p.X, math.max(y, q.r.Position.Y - 3), p.Z), 11, 1.5 + i * 0.12, 26, "ff5a2e") end end
			B.all("salvo", b.cf)
		end
		if now > stomp then stomp = now + 1.6 for _, q in ipairs(crowd()) do for i = 1, 4 do local w = D.BOSS.walker.weak[i] local foot = b.cf * CFrame.new(w[1], 0, w[3]) if flat(q.r.Position - foot.Position).Magnitude < 9 and q.r.Position.Y < foot.Position.Y + 9 then hurt(q.plr, 30, foot.Position) end end end end
		if now > more and many() < 16 then more = now + 13 pack({ raider = 1 + count(), drone = 2 }, b.cf.Position.X + 24, b.cf.Position.Z + 24, 12) end
	end
	return b.over == true
end
function PLAY.ship()
	local o = D.ROOF
	local b = newBoss("ship", CFrame.new(o + V(0, 80, -200)))
	local a, last, gun, more, bomb, r, hgt = 0, clock(), clock() + 5, clock() + 9, clock() + 8, 200, 80
	local mode, till = "circle", clock() + 14
	while alive() and not b.over do
		task.wait(0.1)
		local now = clock()
		local dt = now - last last = now
		local hurtN = (b.w[1] <= 0 and 1 or 0) + (b.w[2] <= 0 and 1 or 0)
		if not (b.stun and now < b.stun) then a += dt * (mode == "circle" and 0.34 or 0.1) end
		if now > till then mode = mode == "circle" and "hover" or "circle" till = now + (mode == "circle" and 13 or 8) end
		r += ((mode == "circle" and 105 or 74) - r) * dt * 0.8 hgt += ((mode == "circle" and 34 or 19) + math.sin(now) * 3 - hgt) * dt * 0.8
		local p = o + V(math.cos(a) * r, hgt, math.sin(a) * r)
		local to = mode == "circle" and V(-math.sin(a), 0, math.cos(a)) or flat(o - p).Unit
		local want = CFrame.lookAt(p, p + to) * CFrame.Angles(mode == "circle" and -0.06 or -0.12, 0, mode == "circle" and -0.22 or 0)
		b.cf = CFrame.new(p) * b.cf.Rotation:Lerp(want.Rotation, math.min(1, dt * 2))
		bar("Vulture", nil, nil)
		if now > gun then
			gun = now + (mode == "hover" and 0.32 or 0.8)
			local l = crowd() if #l > 0 then local q = l[rnd:NextInteger(1, #l)] shoot((b.cf * CFrame.new(rnd:NextNumber() < 0.5 and 5 or -5, -4.5, -13)).Position, q, 7, 130, "ff4f7a", 1.3, 4) end
		end
		if now > bomb then bomb = now + 7 - hurtN * 1.5 for _, q in ipairs(crowd()) do for i = 0, 2 do local p2 = q.r.Position + flat(to) * (i - 1) * 14 blast(V(p2.X, o.Y, p2.Z), 10, 1.4 + i * 0.22, 24, "ff7a2e") end end end
		if now > more and many() < 9 then more = now + 12 pack({ drone = 2 + count() }, p.X * 0.5 + o.X * 0.5, p.Z * 0.5, 12) end
	end
	return b.over == true
end
function PLAY.king()
	local o = D.ROOF
	local b = newBoss("king", CFrame.new(o + V(0, 0, -50)))
	local last, act, pos, called = clock(), clock() + 3, o + V(0, 0, -50), 0
	while alive() and not b.over do
		task.wait(0.08)
		local now = clock()
		local dt = now - last last = now
		local part = b.w[1] / b.max
		local phase = part > 0.66 and 1 or part > 0.33 and 2 or 3
		local best, bd for _, q in ipairs(crowd()) do local d = flat(q.r.Position - pos).Magnitude if not bd or d < bd then best, bd = q, d end end
		if best and not (b.stun and now < b.stun) then
			local dir = flat(best.r.Position - pos) dir = dir.Magnitude > 0.1 and dir.Unit or V(0, 0, 1)
			if bd > 9 then pos += dir * dt * (13 + phase * 3) end
			b.cf = CFrame.lookAt(V(pos.X, o.Y, pos.Z), V(pos.X, o.Y, pos.Z) + dir)
			if now > act then
				act = now + 3.3 - phase * 0.55
				local pick = rnd:NextInteger(1, 4)
				if pick == 1 or bd < 13 then B.all("slash") task.delay(0.35, function() for _, q in ipairs(crowd()) do if flat(q.r.Position - pos).Magnitude < 15 and q.r.Position.Y < o.Y + 9 then hurt(q.plr, 26, pos) end end end)
				elseif pick == 2 then -- a leap onto somebody
					local at = V(best.r.Position.X, o.Y, best.r.Position.Z) blast(at, 16, 1.05, 34, "ff3b6a")
					local from, s = pos, clock()
					while clock() < s + 1.05 and not b.over do task.wait() local k = (clock() - s) / 1.05 pos = from:Lerp(at, k) b.cf = CFrame.lookAt(pos + V(0, math.sin(k * math.pi) * 24, 0), pos + V(0, math.sin(k * math.pi) * 24, 0) + dir) end last = clock()
				elseif pick == 3 then for i = -phase, phase do local d2 = CFrame.Angles(0, i * 0.2, 0) * dir local a2, b2 = pos + V(0, 5, 0) + d2 * 4, pos + V(0, 3, 0) + d2 * 90 B.all("bolt", a2, b2, 1.1, "ff3b6a", 2.4) task.delay(bd / 80, function() for _, q in ipairs(crowd()) do local rel = flat(q.r.Position - a2) local off = (rel - flat(d2) * rel:Dot(flat(d2))).Magnitude if off < 3.4 and rel:Dot(d2) > 0 then hurt(q.plr, 16, a2) end end end) end
				else for i = 1, 3 + phase do local q = best.r.Position + V(rnd:NextNumber(-22, 22), 0, rnd:NextNumber(-22, 22)) * (i == 1 and 0 or 1) blast(V(q.X, o.Y, q.Z), 9, 1.1 + i * 0.1, 24, "c77dff") end end
			end
		end
		pos = V(math.clamp(pos.X, o.X - 85, o.X + 85), o.Y, math.clamp(pos.Z, -85, 85))
		if phase > called + 1 then called = phase - 1 B.all("news", "GUARDS! TO ME!", nil) pack({ raider = 2 + count(), brute = phase - 1 }, pos.X, pos.Z, 20) end
	end
	return b.over == true
end
function PLAY.rig()
	local at = D.at(2) + V(0, 1, 0)
	S.goal = at
	local hp, last = 100, clock()
	setObj({ { at.X, at.Y + 14, at.Z, "🛡️", "4be0ff", 1 } })
	for w = 1, 6 do
		B.all("news", "WAVE " .. w .. " OF 6", w == 6 and "The last one. Everything they have!" or nil)
		local todo = {}
		local n = count()
		for _ = 1, 4 + w + n * 2 do table.insert(todo, "raider") end for _ = 1, w - 1 do table.insert(todo, "gunner") end for _ = 1, math.floor(w / 2) + (w > 2 and n - 1 or 0) do table.insert(todo, "brute") end for _ = 1, w > 1 and 1 + n or 0 do table.insert(todo, "drone") end if w > 3 then table.insert(todo, "sniper") end
		local a = rnd:NextNumber() * 6.28
		while alive() and (#todo > 0 or many() > 0) and hp > 0 do
			if #todo > 0 and many() < 20 then local k = table.remove(todo, rnd:NextInteger(1, #todo)) local b = a + rnd:NextNumber(-0.6, 0.6) + (w > 3 and #todo % 2 * math.pi or 0) spawnFoe(k, at.X + math.cos(b) * 120, at.Z + math.sin(b) * 120) end
			task.wait(0.35)
			local dt = clock() - last last = clock()
			local c = 0 for _, f in pairs(S.foes) do if flat(f.pos - at).Magnitude < 30 then c += 1 end end
			hp = math.max(0, hp - c * dt * 0.42)
			bar(("Rig  ·  wave %d of 6"):format(w), math.floor(hp), 100)
		end
		if hp <= 0 or not alive() then return false end
		hp = math.min(100, hp + 12)
		if w < 6 then task.wait(4) end last = clock()
	end
	return true
end
---------------------------------------------------------------- camp, vote, mission, results, for ever
B.start(D.CFG)
local lastK = 0
while true do
	S.m, S.boss, S.goal, S.foes, S.dome = nil, nil, nil, {}, nil
	S.state = "camp"
	setObj({}) bar("", 0, 0)
	local l, three = {}, {}
	for k in ipairs(D.MISSIONS) do if k ~= lastK then table.insert(l, k) end end
	while #three < 3 do table.insert(three, table.remove(l, rnd:NextInteger(1, #l))) end
	local force = W:GetAttribute("TestMission") -- Studio only
	if force and Run:IsStudio() then three[1] = force end
	S.offer, S.votes = three, {}
	W:SetAttribute("Ends", W:GetServerTimeNow() + D.LOBBY)
	B.all("state", "camp", 0) B.all("vote", three)
	park(D.at(1, 0, -62) + V(0, 9, 0), 0)
	for plr in pairs(B.people) do local r, h = B.body(plr) if r then h.Sit = false place(plr) end end
	local e = clock() + (force and Run:IsStudio() and 6 or D.LOBBY)
	while clock() < e do task.wait(0.2) if not next(B.people) then e = clock() + D.LOBBY W:SetAttribute("Ends", W:GetServerTimeNow() + D.LOBBY) end end
	local n, best = { 0, 0, 0 }, 1
	for plr, i in pairs(S.votes) do if plr.Parent then n[i] += 1 end end
	for i = 2, 3 do if n[i] > n[best] or n[i] == n[best] and not force and rnd:NextNumber() < 0.4 then best = i end end
	local k = three[best]
	lastK, S.offer = k, nil
	local m = table.clone(D.MISSIONS[k]) m.k = k
	S.m, S.state = m, "raid"
	S.ends = clock() + m.time
	W:SetAttribute("Ends", W:GetServerTimeNow() + m.time)
	B.all("state", "raid", k)
	local here = {} for plr in pairs(B.people) do here[plr] = true place(plr) end
	task.wait(1.5)
	local ok, won = pcall(PLAY[m.id])
	if not ok then warn("mission " .. m.id .. ": " .. tostring(won)) won = false end
	S.state = "over"
	for _, f in pairs(S.foes) do B.all("ko", f.id, f.pos + V(0, 3, 0), f.k) end S.foes = {}
	if S.boss and won then B.all("fall", S.boss.k, S.boss.cf) end
	for plr in pairs(here) do if B.people[plr] then
		local pay = earn(plr, won and m.pay or m.pay * 0.25)
		B.count(plr, "play") if won then B.add(plr, "Wins", 1) B.count(plr, "win") end
		B.tell(plr, "over", won, pay, m.n)
	end end
	task.wait(7)
end

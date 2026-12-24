-- One More Floor: the lobby, the lifts, every floor and everything on it
local RS, Run, TS, Physics = game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("PhysicsService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, B = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(script.Parent:WaitForChild("Base"))
local rnd = Random.new()
local hex, HALF, H = Kit.hex, D.W / 2, D.H
pcall(function() Physics:RegisterCollisionGroup("Things") Physics:RegisterCollisionGroup("Chaser") Physics:CollisionGroupSetCollidable("Things", "Chaser", false) Physics:CollisionGroupSetCollidable("Chaser", "Chaser", false) end)
local function now() return workspace:GetServerTimeNow() end
local function pick(l) return l[rnd:NextInteger(1, #l)] end
---------------------------------------------------------------- the lobby of a grand old hotel
local lobby = Instance.new("Folder")
lobby.Name = "Lobby"
local DOOR = {}
do
	local L = { { "b", 0, -1, 0, 130, 2, 90, "f1e2c8", 0, 0, 0, "o" }, { "b", 0, 0.1, 6, 26, 0.3, 66, "b5304a", 0, 0, 0, "f" }, { "b", 0, 17, -45, 130, 36, 2, "7a3f3a", 0, 0, 0, "w" }, { "b", 0, 17, 45, 130, 36, 2, "e8d0a8" }, { "b", -65, 17, 0, 2, 36, 90, "e8d0a8" }, { "b", 65, 17, 0, 2, 36, 90, "e8d0a8" }, { "b", 0, 35.5, 0, 130, 1, 90, "fff6e4" }, { "b", 0, 3, 30, 34, 6, 6, "7a4a2c", 0, 0, 0, "w" }, { "b", 0, 6.3, 30, 36, 0.7, 7.5, "e8edf3", 0, 0, 0, "o" }, { "s", 6, 7.6, 29, 1.8, 1.8, 1.8, "ffd23f", 0, 0, 0, "m" } }
	for i = -3, 3 do table.insert(L, { "c", i * 20 + (i >= 0 and 1 or -1) * 0, 17, -43, 3, 35, 3, "ffd98a", 0, 0, 0, "o" }) end
	for _, x in ipairs({ -40, 0, 40 }) do for _, q in ipairs({ { "c", x, 32, 4, 0.6, 7, 0.6, "ffc21f", 0, 0, 0, "m" }, { "t", x, 28, 4, 12, 12, 1.4, "ffc21f", 1.571 }, { "s", x, 27.4, 4, 4, 4, 4, "fff0c0", 0, 0, 0, "n" } }) do table.insert(L, q) end end
	for _, x in ipairs({ -54, 54 }) do for _, z in ipairs({ -30, 10, 36 }) do for _, q in ipairs({ { "c", x, 2, z, 5, 4, 5, "c9504a" }, { "s", x, 7, z, 7, 8, 7, "3f9f45" }, { "s", x, 11, z, 5, 5, 5, "58bb55" } }) do table.insert(L, q) end end end
	for _, x in ipairs({ -34, 34 }) do for _, q in ipairs({ { "b", x, 2, 34, 18, 3, 6, "8a3a5a", 0, 0, 0, "f" }, { "b", x, 5, 37, 18, 6, 2, "7a2f4c", 0, 0, 0, "f" } }) do table.insert(L, q) end end
	Kit.static(L, CFrame.new(), 1, lobby, true)
	B.sign(lobby, Vector3.new(50, 7, 0.6), CFrame.new(0, 27, -40.6) * CFrame.Angles(0, math.pi, 0), "ONE MORE FLOOR", "ffd23f", "4a1f2a")
	B.boardAt(lobby, CFrame.new(0, 9, 43.4), "HIGHEST FLOOR")
	for i = 1, D.LIFTS do
		local x = (i - 2.5) * 27
		Kit.static({ { "b", x, 0.4, -34, 15, 0.8, 16, "3a4252", 0, 0, 0, "m" }, { "b", x - 8, 9, -34, 1, 18, 16, "ffc21f", 0, 0, 0, "m" }, { "b", x + 8, 9, -34, 1, 18, 16, "ffc21f", 0, 0, 0, "m" }, { "b", x, 18.4, -34, 17, 1.2, 16, "ffc21f", 0, 0, 0, "m" }, { "b", x, 9, -42.2, 16, 18, 0.6, "c9ced8", 0, 0, 0, "m" }, { "c", x, 0.9, -33, 11, 0.2, 11, "8dff7a", 0, 0, 0, "n" } }, CFrame.new(), 1, lobby, true)
		local l = Instance.new("PointLight") l.Range, l.Brightness, l.Color = 24, 0.8, Color3.fromRGB(255, 236, 190)
		local t, p = B.sign(lobby, Vector3.new(15, 3.4, 0.5), CFrame.new(x, 16.4, -25.8) * CFrame.Angles(0, math.pi, 0), "LIFT " .. i, "8dff7a", "1a1430")
		l.Parent = p
		DOOR[i] = { sign = t, at = Vector3.new(x, 1, -33) }
	end
	local s = Instance.new("SpawnLocation")
	s.Anchored, s.Size, s.CFrame, s.Transparency, s.CanCollide, s.Neutral, s.Duration = true, Vector3.new(24, 1, 10), CFrame.new(0, 0.6, 2), 1, false, true, 0
	s.Parent = lobby
end
lobby.Parent = workspace
---------------------------------------------------------------- furniture, about 11 studs wide at most
local P = {
	office = { { { "b", 0, 2.6, 0, 10, 0.6, 5, "c98b52", 0, 0, 0, "w" }, { "b", -4.4, 1.2, 0, 0.6, 2.4, 4.6, "5a6478" }, { "b", 4.4, 1.2, 0, 0.6, 2.4, 4.6, "5a6478" }, { "b", 0, 4.6, 0.6, 4, 2.8, 0.4, "20242e" }, { "b", 0, 4.6, 0.36, 3.6, 2.4, 0.1, "7fd8ff", 0, 0, 0, "n" }, { "b", 0, 1.8, -4.4, 3, 0.6, 3, "4b6fd6", 0, 0, 0, "f" }, { "b", 0, 3.6, -5.8, 3, 3.4, 0.5, "4b6fd6", 0, 0, 0, "f" } }, { { "b", 0, 4.5, 0, 4, 9, 3.4, "8d99a8", 0, 0, 0, "m" }, { "b", 0, 7.4, -1.8, 1.4, 0.3, 0.2, "20242e" }, { "b", 0, 4.6, -1.8, 1.4, 0.3, 0.2, "20242e" } }, { { "c", 0, 1.8, 0, 3, 3.6, 3, "dfe9f5" }, { "c", 0, 5, 0, 2.6, 3, 2.6, "8fd6ff", 0, 0, 0, "l" } } },
	vault = { { { "b", 0, 1, 0, 8, 2, 6, "ffc21f", 0, 0, 0, "m" }, { "b", 0, 2.8, 0, 6, 1.6, 4.4, "ffd23f", 0, 0, 0, "m" }, { "b", 0, 4.2, 0, 3.6, 1.2, 2.6, "ffc21f", 0, 0, 0, "m" } }, { { "b", 0, 4, 0, 7, 8, 7, "5a6478", 0, 0, 0, "m" }, { "c", 0, 4, -3.6, 5, 0.6, 5, "8d99a8", 1.571, 0, 0, "m" }, { "t", 0, 4, -4.1, 3, 3, 0.4, "ffd23f" } } },
	kitchen = { { { "c", 0, 3.4, 0, 9, 6.8, 9, "e0483f" }, { "c", 0, 7, 0, 9.6, 0.6, 9.6, "20242e" }, { "s", 0, 7.8, 0, 2, 1.6, 2, "20242e" } }, { { "b", 0, 3, 0, 10, 6, 7, "c98b52", 0, 0, 0, "w" }, { "s", -2.4, 7.2, 0, 3, 3, 3, "e0483f" }, { "s", 1.4, 7, 1, 2.6, 2.6, 2.6, "45c97b" } }, { { "c", 0, 5, 0, 4, 10, 4, "ffffff" }, { "k", 0, 11, 0, 4, 2.4, 4, "ff4b4b" } } },
	jungle = { { { "c", 0, 9, 0, 3.6, 18, 3.6, "7a5236", 0, 0, 0, "w" }, { "s", 0, 20, 0, 15, 8, 15, "3f9f45" }, { "s", 3, 23, 2, 9, 6, 9, "58bb55" } }, { { "s", 0, 2.4, 0, 9, 5.4, 8, "7c8a72" }, { "s", 2.6, 4.4, 1, 5, 4, 5, "8d9a84" } }, { { "s", 0, 2, 0, 7, 5, 7, "58bb55" }, { "s", 2.6, 1.8, 2, 5, 4, 5, "3f9f45" }, { "s", -1, 4.4, 1, 1.4, 1.4, 1.4, "ff6f9f" } } },
	ice = { { { "k", 0, 5, 0, 6, 10, 6, "9fdcff", 0, 0, 0, "l" }, { "k", 3, 3, 2, 4, 6, 4, "bfeaff", 0.2, 0, -0.2, "l" } }, { { "b", 0, 3, 0, 9, 6, 7, "bfe4ff", 0, 0, 0, "i" }, { "s", 0, 2.6, -3.4, 4, 2.6, 1.4, "ff8a6f" } }, { { "s", 0, 2.4, 0, 6, 5.6, 6, "ffffff" }, { "s", 0, 6.4, 0, 4.2, 4, 4.2, "ffffff" }, { "k", 0, 6.4, -2.6, 0.7, 2, 0.7, "ff8a3c", -1.571 } } },
	toys = { { { "b", 0, 3, 0, 6, 6, 6, "ff4b5f" }, { "b", 0, 8, 0.6, 4.6, 4.6, 4.6, "4b8dff", 0, 0.4 } }, { { "c", 0, 1.2, 0, 9, 2.4, 9, "ffd23f" }, { "c", 0, 3.4, 0, 7, 2, 7, "45c97b" }, { "c", 0, 5.4, 0, 5, 2, 5, "4b8dff" }, { "s", 0, 7.4, 0, 3, 3, 3, "ff4b5f" } }, { { "s", 0, 4.6, 0, 9, 9, 9, "ff8a3c" }, { "s", 0, 4.6, 0, 9.1, 9.1, 3, "ffffff" } } },
	space = { { { "c", 0, 4, 0, 6, 8, 6, "8d99a8", 0, 0, 0, "m" }, { "s", 0, 8, 0, 6, 5, 6, "8fe8ff", 0, 0, 0, "l" } }, { { "b", 0, 2.4, 0, 9, 4.8, 5, "4a5490", 0, 0, 0, "m" }, { "b", 0, 5, -1.6, 8, 0.5, 2, "2dffab", 0.5, 0, 0, "n" } }, { { "c", 0, 1, 0, 9, 2, 9, "5a6bd9", 0, 0, 0, "m" }, { "c", 0, 2.1, 0, 5, 0.3, 5, "ff6bf2", 0, 0, 0, "n" } } },
	haunted = { { { "b", 0, 3.4, 0, 6, 6.8, 2, "6b6577", 0, 0, 0, "r" }, { "c", 0, 6.8, 0, 6, 2, 6, "6b6577", 1.571, 0, 0, "r" } }, { { "b", 0, 2, 0, 10, 4, 4.6, "5a3020", 0, 0, 0, "w" }, { "b", 0, 4.4, 0.6, 10.4, 0.7, 5, "7a4a30", 0, 0.12, 0, "w" } }, { { "b", 0, 6, 0, 9, 12, 3, "4a2f28", 0, 0, 0, "w" }, { "b", 0, 8, -1.2, 8, 2.4, 1.4, "8a3a4a" }, { "b", 0, 4, -1.2, 8, 2.4, 1.4, "3a5a7a" } } },
	disco = { { { "c", 0, 3, 0, 8, 6, 8, "20242e" }, { "c", 0, 3, 0, 8.2, 1, 8.2, "ff4fd8", 0, 0, 0, "n" } }, { { "b", 0, 5, 0, 6, 10, 5, "20242e" }, { "c", 0, 7, -2.6, 4, 0.4, 4, "5a6478", 1.571 }, { "c", 0, 2.8, -2.6, 4.6, 0.4, 4.6, "5a6478", 1.571 } } },
	candy = { { { "c", 0, 5, 0, 1, 10, 1, "ffffff" }, { "c", 0, 12, 0, 8, 1.6, 8, "ff5f9f", 1.571 }, { "c", 0, 12, 0, 5, 1.8, 5, "ffffff", 1.571 } }, { { "s", 0, 3.6, 0, 8, 7.4, 8, "8dffd9" }, { "s", 0, 7, 0, 3, 2, 3, "ffffff" } }, { { "b", 0, 2.6, 0, 9, 5.2, 7, "6b4428" }, { "b", 0, 5.4, 0, 9.4, 0.8, 7.4, "ffc9e6" } } },
	museum = { { { "b", 0, 1.5, 0, 6, 3, 6, "e8edf3", 0, 0, 0, "o" }, { "c", 0, 5, 0, 3, 4, 3, "c98b52" }, { "s", 0, 7.4, 0, 3.6, 2, 3.6, "4b8dff" } }, { { "b", 0, 1.5, 0, 6, 3, 6, "e8edf3", 0, 0, 0, "o" }, { "s", 0, 7, 0, 4, 4.6, 4, "f3e6d0", 0, 0, 0, "o" }, { "c", 0, 4.4, 0, 2, 2, 2, "f3e6d0", 0, 0, 0, "o" } }, { { "b", 0, 5, 0, 10, 10, 1.4, "5a3020", 0, 0, 0, "w" }, { "b", 0, 5, -0.8, 8, 7, 0.4, "5fb0d9" }, { "s", 1.6, 6.6, -1, 2, 2, 0.4, "ffd23f" }, { "b", 0, 3, -1, 8, 2.6, 0.3, "58bb55" } } },
	party = { { { "s", 0, 9, 0, 5, 6, 5, "ff4b5f" }, { "c", 0, 3, 0, 0.2, 6, 0.2, "ffffff" } }, { { "b", 0, 2.6, 0, 6, 5.2, 6, "4b8dff" }, { "b", 0, 2.7, 0, 1.4, 5.4, 6.2, "ffd23f" }, { "b", 0, 2.7, 0, 6.2, 5.4, 1.4, "ffd23f" } }, { { "s", 0, 9, 0, 5, 6, 5, "45e07b" }, { "c", 0, 3, 0, 0.2, 6, 0.2, "ffffff" } } },
}
-- who runs after you: colours of the body, the head and the eyes
local WHO = { office = { "Mr Overtime", "3a4a7a", "f0b48a", "ff3b3b" }, jungle = { "Bongo", "4a3a30", "6b5242", "ffd23f" }, toys = { "Teddy", "c98b52", "e0a86a", "20242e" }, haunted = { "The Lodger", "c9b8ff", "e6dcff", "ff3b5c" }, museum = { "Night Guard", "2b3f6b", "e8b08a", "ffe45c" } }
local function chaser(id, folder, cf, speed)
	local w = WHO[id] or WHO.office
	local c = Instance.new("Model")
	c.Name = "Chaser"
	local r = Instance.new("Part")
	r.Name, r.Size, r.Transparency, r.CollisionGroup = "HumanoidRootPart", Vector3.new(3, 3, 2.4), 1, "Chaser"
	r.Parent = c
	local h = Instance.new("Humanoid")
	h.RigType, h.HipHeight, h.RequiresNeck, h.BreakJointsOnDeath, h.WalkSpeed, h.DisplayName = Enum.HumanoidRigType.R15, 2.6, false, false, speed, w[1]
	h.Parent = c
	local a, b, e = w[2], w[3], w[4]
	Kit.stick({ { "s", 0, 0.6, 0, 5, 5.4, 4, a }, { "s", 0, 4.4, -0.3, 4.2, 4, 3.8, b }, { "s", 0.95, 4.9, -2, 1.1, 1.3, 0.6, "ffffff" }, { "s", -0.95, 4.9, -2, 1.1, 1.3, 0.6, "ffffff" }, { "s", 0.9, 4.85, -2.3, 0.6, 0.7, 0.3, e, 0, 0, 0, "n" }, { "s", -0.9, 4.85, -2.3, 0.6, 0.7, 0.3, e, 0, 0, 0, "n" }, { "s", 0, 3.4, -2, 2, 0.9, 0.6, "3a1420" }, { "b", 0.5, 3.7, -2.25, 0.4, 0.5, 0.2, "ffffff" }, { "b", -0.5, 3.7, -2.25, 0.4, 0.5, 0.2, "ffffff" }, { "s", 2.8, 1.4, -2, 1.5, 1.5, 4.4, a }, { "s", -2.8, 1.4, -2, 1.5, 1.5, 4.4, a }, { "s", 2.8, 1.4, -4.2, 1.7, 1.7, 1.7, b }, { "s", -2.8, 1.4, -4.2, 1.7, 1.7, 1.7, b }, { "c", 1.2, -2.6, 0, 1.4, 2.6, 1.4, a }, { "c", -1.2, -2.6, 0, 1.4, 2.6, 1.4, a }, { "s", 1.2, -3.8, -0.4, 1.8, 0.9, 2.6, "20242e" }, { "s", -1.2, -3.8, -0.4, 1.8, 0.9, 2.6, "20242e" } }, r, CFrame.new(0, 0, 0), 1, c)
	local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness, l.Parent = hex(e), 14, 1.2, r
	c.PrimaryPart = r
	r.CFrame = cf
	c.Parent = folder
	return { root = r, hum = h, speed = speed, rest = 0 }
end
---------------------------------------------------------------- one lift and its trip
local lifts, riding = {}, {} -- riding[player] = { lift, bag, worth, hearts, got }
local function part(folder, size, cf, c, mat, solid)
	local p = Instance.new("Part")
	p.Anchored, p.Size, p.CFrame, p.Color, p.Material, p.CanCollide = true, size, cf, hex(c), mat or Enum.Material.SmoothPlastic, solid ~= false
	p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
	p.Parent = folder
	return p
end
local LOOK = { f = Enum.Material.Fabric, m = Enum.Material.DiamondPlate, o = Enum.Material.Marble, g = Enum.Material.Grass, i = Enum.Material.Ice, w = Enum.Material.WoodPlanks, n = Enum.Material.Neon }
for i = 1, D.LIFTS do -- the cabin: it stays, the floors change in front of it
	local f = Instance.new("Folder")
	f.Name = "Cabin" .. i
	local O = CFrame.new(i * D.GAP, 400, 0)
	local z = HALF + 9
	part(f, Vector3.new(18, 1, 18), O * CFrame.new(0, -0.5, z), "3a4252", Enum.Material.DiamondPlate)
	part(f, Vector3.new(18, 1, 18), O * CFrame.new(0, 14.5, z), "fff6e4")
	part(f, Vector3.new(1, 15, 18), O * CFrame.new(-9, 7, z), "ffc21f", Enum.Material.Metal)
	part(f, Vector3.new(1, 15, 18), O * CFrame.new(9, 7, z), "ffc21f", Enum.Material.Metal)
	part(f, Vector3.new(18, 15, 1), O * CFrame.new(0, 7, z + 9), "8a3a4a", Enum.Material.Wood)
	local lamp = part(f, Vector3.new(6, 0.3, 6), O * CFrame.new(0, 13.8, z), "fff0c0", Enum.Material.Neon, false)
	local l = Instance.new("PointLight") l.Range, l.Brightness, l.Parent = 24, 1.4, lamp
	local num = B.sign(f, Vector3.new(8, 3.4, 0.4), O * CFrame.new(0, 11, z + 8.4), "1", "ff8f3a", "1a1430")
	local left, right = part(f, Vector3.new(8.6, 14, 0.8), O * CFrame.new(-4.2, 7, HALF + 0.6), "c9ced8", Enum.Material.Metal), part(f, Vector3.new(8.6, 14, 0.8), O * CFrame.new(4.2, 7, HALF + 0.6), "c9ced8", Enum.Material.Metal)
	f.Parent = workspace
	lifts[i] = { i = i, O = O, state = "idle", num = num, doors = { left, right }, floor = 0, sign = DOOR[i].sign, at = DOOR[i].at }
end
local function doors(L, open) for n, p in ipairs(L.doors) do local s = n == 1 and -1 or 1 TS:Create(p, TweenInfo.new(0.7, Enum.EasingStyle.Quad), { CFrame = L.O * CFrame.new(s * (open and 12.4 or 4.2), 7, HALF + 0.6) }):Play() end end
local function riders(L) local o = {} for plr, r in pairs(riding) do if r.lift == L then table.insert(o, plr) end end return o end
local function tellAll(L, ...) for _, plr in ipairs(riders(L)) do B.tell(plr, ...) end end
local function show(plr) local r = riding[plr] plr:SetAttribute("Worth", r and r.worth or 0) plr:SetAttribute("Bag", r and r.got or 0) plr:SetAttribute("Room", 8 + 4 * B.level(plr, "bag")) plr:SetAttribute("Hearts", r and r.hearts or 0) plr:SetAttribute("Floor", r and r.lift.floor or 0) end
local function home(plr)
	riding[plr] = nil
	show(plr)
	plr:SetAttribute("Theme", nil)
	local r, h = B.body(plr)
	if r then r.CFrame = CFrame.new(rnd:NextInteger(-10, 10), 4, 0) r.AssemblyLinearVelocity = Vector3.zero h.WalkSpeed = 20 end
end
local function lose(plr, why)
	local r = riding[plr]
	if not r then return end
	local keep = math.floor(r.worth * 0.1 * B.level(plr, "safe"))
	if keep > 0 then keep = B.earn(plr, keep) end
	B.tell(plr, "lost", why, r.worth, keep, r.lift.floor)
	home(plr)
end
local function cash(plr)
	local r = riding[plr]
	if not r then return end
	local pay = r.worth > 0 and B.earn(plr, r.worth) or 0
	B.add(plr, "Cashed", pay)
	B.count(plr, "cash", pay) B.count(plr, "out", 1)
	B.tell(plr, "cashed", pay, r.lift.floor)
	home(plr)
end
local function inCabin(L, p) local q = L.O:PointToObjectSpace(p) return math.abs(q.X) < 9.4 and q.Z > HALF - 0.4 and q.Z < HALF + 18.5 and q.Y > -3 and q.Y < 16 end
local function theme(n)
	if n >= 3 and rnd:NextNumber() < 0.08 then return D.THEME[#D.THEME] end
	local ok = {}
	for _, t in ipairs(D.THEME) do if not t.lucky and t.from <= n then table.insert(ok, t) end end
	return pick(ok)
end
local function build(L)
	local n = L.floor
	local T
	repeat T = theme(n) until T ~= L.theme or n == 1
	L.theme = T
	if L.room then L.room:Destroy() end
	local f, O = Instance.new("Folder"), L.O
	f.Name = "Floor" .. L.i
	local top = n % 10 == 0 -- every tenth floor is a rich and nasty one
	local fl = part(f, Vector3.new(D.W, 1, D.W), O * CFrame.new(0, -0.5, 0), T.floor, LOOK[T.look])
	if T.slip then fl.CustomPhysicalProperties = PhysicalProperties.new(0.7, 0.03, 0, 100, 1) end
	part(f, Vector3.new(D.W, 1, D.W), O * CFrame.new(0, H + 0.5, 0), T.wall)
	for s = -1, 1, 2 do
		part(f, Vector3.new(1, H, D.W), O * CFrame.new(s * (HALF + 0.5), H / 2, 0), T.wall)
		part(f, Vector3.new(HALF - 9, H, 1), O * CFrame.new(s * (HALF + 9) / 2, H / 2, HALF + 0.5), T.wall)
		part(f, Vector3.new(0.6, 1.4, D.W), O * CFrame.new(s * HALF, 1, 0), T.trim, nil, false)
		for k = -1, 1 do -- windows and lamps
			part(f, Vector3.new(0.4, 9, 13), O * CFrame.new(s * (HALF - 0.1), 14, k * 28), T.trim, nil, false)
			part(f, Vector3.new(0.5, 7.6, 11.6), O * CFrame.new(s * (HALF - 0.2), 14, k * 28), T.dark and "2b2f5a" or "bfe8ff", Enum.Material.Glass, false)
		end
	end
	part(f, Vector3.new(D.W, H, 1), O * CFrame.new(0, H / 2, -HALF - 0.5), T.wall)
	part(f, Vector3.new(18, H - 14, 1), O * CFrame.new(0, 14 + (H - 14) / 2, HALF + 0.5), T.wall)
	part(f, Vector3.new(D.W, 1.4, 0.6), O * CFrame.new(0, 1, -HALF), T.trim, nil, false)
	B.sign(f, Vector3.new(44, 7, 0.5), O * CFrame.new(0, 19, -HALF + 0.4) * CFrame.Angles(0, math.pi, 0), (top and "PENTHOUSE " or "FLOOR ") .. n .. ": " .. T.n, "ffffff", T.trim)
	for x = -1, 1 do for z = -1, 1 do
		local p = part(f, Vector3.new(8, 0.4, 8), O * CFrame.new(x * 29, H - 0.2, z * 29), T.light, Enum.Material.SmoothPlastic, false)
		if (x + z) % 2 == 0 then local l = Instance.new("PointLight") l.Range, l.Brightness, l.Color, l.Parent = 46, T.dark and 0.35 or 0.3, hex(T.light), p end
	end end
	-- furniture on a grid of 5 by 5, loot in the lanes between
	local list = P[T.props]
	for x = -2, 2 do for z = -2, 2 do
		local at = O * CFrame.new(x * 17.4, 0, z * 17.4)
		if T.props == "steps" then
			local h = 1.6 + D.dice(n + x * 3, z + 9) * 3
			part(f, Vector3.new(11.6, h + 1, 11.6), at * CFrame.new(0, h / 2 - 0.5, 0), (x + z) % 2 == 0 and "5a6478" or "4a5264", Enum.Material.DiamondPlate)
		elseif not (x == 0 and z == 2) and rnd:NextNumber() < 0.56 then
			local m = Kit.static(pick(list), at * CFrame.Angles(0, rnd:NextInteger(0, 3) * math.pi / 2, 0), 1, f, true)
			for _, p in ipairs(m:GetDescendants()) do if p:IsA("BasePart") then p.CollisionGroup = "Things" end end
		end
	end end
	if T.props == "steps" then part(f, Vector3.new(18, 2.6, 6), O * CFrame.new(0, 0.3, HALF - 3), "5a6478", Enum.Material.DiamondPlate) end
	local eye = 0
	for _, plr in ipairs(riders(L)) do eye = math.max(eye, B.level(plr, "eye")) end
	L.loot = {}
	local many = (T.lucky and 34 or top and 32 or 24) + math.min(8, #riders(L) * 2)
	local spots = {}
	if T.props == "steps" then for x = -2, 2 do for z = -2, 2 do local h = 1.6 + D.dice(n + x * 3, z + 9) * 3 for _, q in ipairs({ { -3, -3 }, { 3, 3 } }) do table.insert(spots, Vector3.new(x * 17.4 + q[1], h + 2, z * 17.4 + q[2])) end end end
	else for x = -2.5, 2.5 do for z = -2.5, 2 do table.insert(spots, Vector3.new(x * 17 + (rnd:NextNumber() - 0.5) * 2, 2.2, z * 17 + (rnd:NextNumber() - 0.5) * 2)) end end end
	for _ = 1, math.min(many, #spots) do
		local at = table.remove(spots, rnd:NextInteger(1, #spots))
		local luck = rnd:NextNumber() * (1 + eye * 0.035 + n * 0.02) + (HALF - at.Z) / D.W * 0.18 + (T.lucky and 0.25 or top and 0.2 or 0)
		local q = luck > 1.12 and 4 or luck > 0.92 and 3 or luck > 0.55 and 2 or 1
		local m = Kit.static(D.LOOT[q].m, O * CFrame.new(at), 1, f, false)
		m.Name = "Loot"
		m:SetAttribute("At", O * at)
		table.insert(L.loot, { m = m, at = O * at, q = q })
	end
	-- dangers
	L.bad, L.chase = {}, {}
	local kinds = table.clone(T.bad)
	if not T.lucky then
		if n >= 9 then table.insert(kinds, pick({ "laser", "drop", "chaser" })) end
		if n >= 16 then table.insert(kinds, pick({ "laser", "drop", "roll" })) end
		if top then table.insert(kinds, "chaser") end
	end
	local quick = 1 / (1 + math.min(n, 30) * 0.022)
	for i, k in ipairs(kinds) do
		local s = rnd:NextInteger(1, 900)
		if k == "chaser" then table.insert(L.chase, chaser(T.id, f, O * CFrame.new((i % 2 == 0 and 1 or -1) * 26, 4.4, -HALF + 10), math.min(19.5, 11.5 + n * 0.4)))
		elseif k == "laser" then table.insert(L.bad, { k = "laser", s = s, p = 9 * quick, x = i % 2 == 0 }) if n >= 5 then table.insert(L.bad, { k = "laser", s = s + 40, p = 11 * quick, x = i % 2 == 1 }) end
		elseif k == "tiles" then table.insert(L.bad, { k = "tiles", s = s, p = 3.6 * quick + 0.4, many = math.min(0.6, 0.3 + n * 0.015) })
		elseif k == "drop" then for a = 1, n >= 6 and 3 or 2 do table.insert(L.bad, { k = "drop", s = s + a * 31.7, p = 1.9 * quick + 0.3, c = T.id == "space" and "ff8f5a" or "bfeaff" }) end
		elseif k == "roll" then table.insert(L.bad, { k = "roll", s = s, p = 3.6 * quick, turn = i % 2 == 0, c = T.id == "candy" and pick({ "ff5f9f", "8dffd9", "ffd23f" }) or "7c8a72" })
		elseif k == "lava" then table.insert(L.bad, { k = "lava" }) end
	end
	f.Parent = workspace
	for _, c in ipairs(L.chase) do c.root:SetNetworkOwner(nil) end
	L.room = f
	return T
end
local function hurt(plr, L, why)
	local r = riding[plr]
	if not r or now() < (r.safe or 0) then return end
	r.safe = now() + 1.8
	r.hearts -= 1
	show(plr)
	if r.hearts <= 0 then lose(plr, why) else B.tell(plr, "ouch", why, r.hearts) end
end
local function danger(L, dt) -- is anything touching anybody?
	local t = now()
	for _, plr in ipairs(riders(L)) do
		local r = B.body(plr)
		local me = riding[plr]
		if not r then if (me.gone or 0) > 3 then lose(plr, "You fell") else me.gone = (me.gone or 0) + dt end
		elseif not inCabin(L, r.Position) then
			me.gone = 0
			local q = L.O:PointToObjectSpace(r.Position)
			local feet = q.Y - 3
			for _, h in ipairs(L.bad) do
				if h.k == "laser" then local a = D.laser(h, t) if math.abs((h.x and q.X or q.Z) - a) < 1.5 and feet < 2.4 then hurt(plr, L, "Zapped by a laser") end
				elseif h.k == "tiles" then local i, j = math.floor((q.X + HALF) / D.W * 6), math.floor((q.Z + HALF) / D.W * 6) if feet < 1 and D.tile(h, t - 0.1, i, j) == 2 then hurt(plr, L, "Hot feet!") end
				elseif h.k == "drop" then local at, left = D.dropAt(h, t, 1) if left > -0.25 and (Vector3.new(q.X, 0, q.Z) - at).Magnitude < 5 then hurt(plr, L, "Something fell on you") end
				elseif h.k == "roll" then local at = D.ball(h, t) if (q - at).Magnitude < 6.4 then hurt(plr, L, "Flattened!") end
				elseif h.k == "lava" and feet < 0.7 then hurt(plr, L, "Lava!") B.tell(plr, "kick", Vector3.new(0, 74, 0)) end
			end
			for _, c in ipairs(L.chase) do if c.root.Parent and (c.root.Position - r.Position).Magnitude < 5.6 and t > c.rest then c.rest = t + 1.6 hurt(plr, L, "Caught by " .. c.hum.DisplayName) end end
			local bagRoom = 8 + 4 * B.level(plr, "bag")
			for i = #L.loot, 1, -1 do
				local o = L.loot[i]
				if (o.at - r.Position).Magnitude < 5.2 then
					if me.got < bagRoom then
						table.remove(L.loot, i)
						local v = math.max(1, math.floor(D.LOOT[o.q].v * 3 * D.mult(L.floor) + 0.5))
						me.got += 1 me.worth += v
						B.count(plr, "loot", 1) if o.q == 4 then B.count(plr, "crown", 1) end
						B.tell(plr, "got", o.at, v, o.q)
						o.m:Destroy()
						show(plr)
					elseif t > (me.full or 0) then me.full = t + 3 B.say(plr, "Your bag is full! Back to the lift!", "ffb52e") end
				end
			end
		else me.gone = 0 end
	end
	for _, c in ipairs(L.chase) do
		if c.root.Parent then
			local best, bd
			for _, plr in ipairs(riders(L)) do local r = B.body(plr) if r and not inCabin(L, r.Position) then local d = (r.Position - c.root.Position).Magnitude if not bd or d < bd then best, bd = r, d end end end
			c.hum.WalkSpeed = t < c.rest and 0 or c.speed
			if best then c.hum:MoveTo(best.Position) else local a = t * 0.35 + c.speed c.hum:MoveTo((L.O * CFrame.new(math.sin(a) * 28, 0, math.cos(a * 1.3) * 24 - 8)).Position) end
		end
	end
end
local function trip(L)
	L.state, L.floor = "ride", 0
	L.theme = nil
	while true do
		local who = riders(L)
		if #who == 0 then break end
		L.floor += 1
		L.num.Text = tostring(L.floor)
		L.sign.Text = "FLOOR " .. L.floor
		local T = build(L)
		local extra = 0
		for _, plr in ipairs(who) do
			local r, _, _ = B.body(plr)
			riding[plr].got = 0
			show(plr)
			plr:SetAttribute("Theme", T.id)
			extra = math.max(extra, B.level(plr, "time") * 2)
			B.best(plr, "Best floor", L.floor)
			B.count(plr, "floor", 1) if L.floor == 8 then B.count(plr, "deep", 1) end
			local _, h = B.body(plr) if h then h.WalkSpeed = 20 + B.level(plr, "legs") * 0.7 end
		end
		local len = 26 + extra
		tellAll(L, "floor", L.floor, T.n, T.d, len + 1.6, L.i, L.bad, T.id)
		task.wait(1.6)
		doors(L, true)
		local stop = now() + len
		L.till = stop
		while now() < stop and #riders(L) > 0 do danger(L, Run.Heartbeat:Wait()) end
		doors(L, false)
		local grace = now() + 0.6
		while now() < grace do danger(L, Run.Heartbeat:Wait()) end
		for _, plr in ipairs(riders(L)) do local r = B.body(plr) if not r or not inCabin(L, r.Position) then lose(plr, "The doors shut without you") end end
		L.bad, L.chase = {}, {}
		who = riders(L)
		if #who == 0 then break end
		L.votes = {}
		local till = now() + 9
		tellAll(L, "choose", L.floor, 9)
		while now() < till do
			local all = true
			for _, plr in ipairs(riders(L)) do if L.votes[plr] == nil then all = false end end
			if all then break end
			task.wait(0.1)
		end
		for _, plr in ipairs(riders(L)) do if L.votes[plr] ~= "more" then cash(plr) end end
		tellAll(L, "up")
		task.wait(0.8)
	end
	doors(L, false)
	if L.room then L.room:Destroy() L.room = nil end
	L.state, L.wait = "idle", nil
	L.sign.Text = "LIFT " .. L.i
end
function B.on.vote(plr, p, v) local r = riding[plr] if r and r.lift.votes and (v == "more" or v == "cash") then r.lift.votes[plr] = v end end
table.insert(B.gone, function(plr) riding[plr] = nil end)
table.insert(B.ready, function(plr) show(plr) plr.CharacterAdded:Connect(function(c) local h = c:WaitForChild("Humanoid", 5) if h then h.WalkSpeed = 20 end if riding[plr] then task.wait(0.2) lose(plr, "You fell") end end) local _, h = B.body(plr) if h then h.WalkSpeed = 20 end end)
B.start(D.CFG)
while true do
	task.wait(0.25)
	for _, L in ipairs(lifts) do
		if L.state == "idle" then
			local inside = {}
			for plr in pairs(B.people) do local r = B.body(plr) if r and not riding[plr] and math.abs(r.Position.X - L.at.X) < 7.4 and math.abs(r.Position.Z - L.at.Z) < 8 and r.Position.Y < 12 then table.insert(inside, plr) end end
			if #inside == 0 then L.wait = nil L.sign.Text = "LIFT " .. L.i
			else
				L.wait = L.wait or now() + 5
				local s = math.ceil(L.wait - now())
				L.sign.Text = s > 0 and "GOING UP IN " .. s or "GOING UP!"
				if s <= 0 then
					for _, plr in ipairs(inside) do
						local r = B.body(plr)
						riding[plr] = { lift = L, got = 0, worth = 0, hearts = 2 + B.level(plr, "heart") }
						r.CFrame = L.O * CFrame.new(rnd:NextInteger(-5, 5), 3.4, HALF + 9)
						r.AssemblyLinearVelocity = Vector3.zero
					end
					L.state = "ride"
					task.spawn(function() local ok, why = pcall(trip, L) if not ok then warn("lift " .. L.i .. ": " .. tostring(why)) for _, plr in ipairs(riders(L)) do cash(plr) end if L.room then L.room:Destroy() L.room = nil end doors(L, false) L.state, L.wait = "idle", nil end end)
				end
			end
		end
	end
end

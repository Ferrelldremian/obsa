-- Monsters: building their bodies and running their AI.
local Mobs = {}
local Ctx, Items, Visuals

function Mobs.init(ctx)
	Ctx = ctx
	Items = ctx.Items
	Visuals = ctx.Visuals
end

local function bodyPart(model, name, size, cf, color, mat, transparency)
	local p = Instance.new("Part")
	p.Name = name
	p.Size = size
	p.CFrame = cf
	p.Color = color
	p.Material = mat or Enum.Material.SmoothPlastic
	p.Transparency = transparency or 0
	p.CanCollide = false
	p.Massless = true
	p.Parent = model
	return p
end

local function weld(a, b)
	local w = Instance.new("WeldConstraint")
	w.Part0 = a
	w.Part1 = b
	w.Parent = b
end

-- extra details per enemy type, built on top of the basic body
local function features(model, name, def, root, head, s, tr, mat)
	local function add(base, partName, size, offset, color, m, shape)
		local p = bodyPart(model, partName, size * s, base.CFrame * offset, color, m or mat, tr)
		if shape then
			p.Shape = shape
		end
		weld(base, p)
		return p
	end
	local dark = def.color:Lerp(Color3.new(0, 0, 0), 0.55)
	local hs = head.Size.Y / s
	if name == "Skeleton" or name == "Skeleton Archer" then
		root.Color = Color3.fromRGB(26, 22, 22)
		for i = 0, 3 do
			add(root, "Rib", Vector3.new(2.08 - i * 0.12, 0.2, 1.08), CFrame.new(0, (0.75 - i * 0.42) * s, 0), def.color)
		end
		add(root, "Sternum", Vector3.new(0.3, 1.5, 1.12), CFrame.new(0, 0.15 * s, 0), def.color:Lerp(Color3.new(0, 0, 0), 0.1))
		add(root, "Pelvis", Vector3.new(1.7, 0.45, 0.95), CFrame.new(0, -0.85 * s, 0), def.color:Lerp(Color3.new(0, 0, 0), 0.2))
		add(head, "Jaw", Vector3.new(1.0, 0.35, 1.0), CFrame.new(0, -0.6 * s, -0.08 * s), def.color:Lerp(Color3.new(0, 0, 0), 0.15))
		for _, x in ipairs({ -0.3, 0.3 }) do
			add(head, "Socket", Vector3.new(0.38, 0.38, 0.05), CFrame.new(x * s, 0.12 * s, -(hs / 2 + 0.01) * s), Color3.new(0, 0, 0), Enum.Material.SmoothPlastic)
		end
		if name == "Skeleton Archer" then
			add(head, "Hood", Vector3.new(1.55, 1.2, 1.5), CFrame.new(0, 0.25 * s, 0.12 * s), Color3.fromRGB(45, 40, 36), Enum.Material.Fabric)
		end
	elseif name == "Zombie" then
		add(root, "Shirt", Vector3.new(2.08, 1.6, 1.08), CFrame.new(0, 0.2 * s, 0), Color3.fromRGB(80, 62, 50), Enum.Material.Fabric)
		add(head, "Hair", Vector3.new(1.35, 0.35, 1.35), CFrame.new(0, 0.6 * s, 0), Color3.fromRGB(40, 36, 30))
	elseif name == "Goblin" or name == "Goblin Archer" then
		for _, x in ipairs({ -1, 1 }) do
			add(head, "Ear", Vector3.new(1.1, 0.35, 0.18), CFrame.new(x * 0.95 * s, 0.25 * s, 0) * CFrame.Angles(0, 0, math.rad(-20 * x)), def.color)
		end
		add(head, "Nose", Vector3.new(0.3, 0.3, 0.6), CFrame.new(0, -0.05 * s, -0.85 * s), def.color:Lerp(Color3.new(0.3, 0.1, 0), 0.3))
		add(root, "Loincloth", Vector3.new(2.05, 0.7, 1.05), CFrame.new(0, -0.75 * s, 0), Color3.fromRGB(110, 80, 50), Enum.Material.Fabric)
		if name == "Goblin Archer" then
			add(head, "Cap", Vector3.new(1.4, 0.5, 1.4), CFrame.new(0, 0.7 * s, 0), Color3.fromRGB(50, 80, 40), Enum.Material.Fabric)
		end
	elseif name == "Imp" or name == "Demon" or name == "Ash Lord" then
		for _, x in ipairs({ -1, 1 }) do
			add(head, "Horn", Vector3.new(0.25, 0.9, 0.25), CFrame.new(x * 0.45 * s, 0.85 * s, 0) * CFrame.Angles(0, 0, math.rad(-25 * x)), Color3.fromRGB(30, 24, 20), Enum.Material.SmoothPlastic)
			local wing = add(root, "Wing", Vector3.new(2.6, 2.2, 0.12), CFrame.new(x * 1.6 * s, 0.6 * s, 0.75 * s) * CFrame.Angles(0, math.rad(35 * x), math.rad(-15 * x)), dark, Enum.Material.SmoothPlastic)
			wing.Transparency = 0.15
		end
		add(root, "Tail", Vector3.new(0.25, 0.25, 2.2), CFrame.new(0, -0.8 * s, 1.4 * s) * CFrame.Angles(math.rad(25), 0, 0), dark)
	elseif name == "Wraith" then
		add(head, "Hood", Vector3.new(1.6, 1.6, 1.6), CFrame.new(0, 0.15 * s, 0.15 * s), Color3.fromRGB(30, 34, 48), Enum.Material.Fabric)
		add(root, "Cloak", Vector3.new(2.4, 3.6, 1.4), CFrame.new(0, -1.5 * s, 0.1 * s), Color3.fromRGB(30, 34, 48), Enum.Material.Fabric).Transparency = 0.35
	elseif name == "Lich King" then
		add(root, "Robe", Vector3.new(2.6, 3.2, 1.5), CFrame.new(0, -1.4 * s, 0), Color3.fromRGB(60, 20, 90), Enum.Material.Fabric)
		add(root, "Cape", Vector3.new(2.4, 3.6, 0.15), CFrame.new(0, -0.6 * s, 0.6 * s), Color3.fromRGB(30, 10, 50), Enum.Material.Fabric)
		add(head, "Jaw", Vector3.new(1.0, 0.35, 1.0), CFrame.new(0, -0.6 * s, -0.08 * s), def.color)
	elseif name == "Cave Troll" then
		add(root, "Belly", Vector3.new(2.3, 1.8, 1.5), CFrame.new(0, -0.2 * s, -0.25 * s), def.color:Lerp(Color3.fromRGB(150, 140, 110), 0.3))
		for _, x in ipairs({ -1, 1 }) do
			add(head, "Tusk", Vector3.new(0.18, 0.5, 0.18), CFrame.new(x * 0.35 * s, -0.55 * s, -0.7 * s), Color3.fromRGB(240, 230, 200))
		end
		add(root, "Loincloth", Vector3.new(2.1, 0.8, 1.1), CFrame.new(0, -0.85 * s, 0), Color3.fromRGB(90, 60, 40), Enum.Material.Fabric)
	elseif name == "Spider" then
		add(root, "Mark", Vector3.new(0.7, 0.1, 0.9), CFrame.new(0, 1.45 * s, 2.6 * s), Color3.fromRGB(200, 20, 20), Enum.Material.Neon)
	end
	if name == "Ash Lord" then
		add(root, "Cape", Vector3.new(2.4, 3.6, 0.15), CFrame.new(0, -0.6 * s, 0.6 * s), Color3.fromRGB(120, 30, 10), Enum.Material.Fabric)
	end

	-- detail pass: armour, cloth, bone and glow so each monster reads as a real creature, not a stack of boxes
	local METAL, CLOTH, LEATHER, NEON = Enum.Material.Metal, Enum.Material.Fabric, Enum.Material.Leather, Enum.Material.Neon
	local BALL = Enum.PartType.Ball
	local la, ra = model:FindFirstChild("LeftArm"), model:FindFirstChild("RightArm")
	local ll, rl = model:FindFirstChild("LeftLeg"), model:FindFirstChild("RightLeg")
	local bone = Color3.fromRGB(226, 220, 200)
	local rust = Color3.fromRGB(104, 78, 62)
	local iron = Color3.fromRGB(58, 58, 66)
	-- limb-local helpers (a limb is 2 tall, centred on its own middle)
	local function onLimb(l, partName, wMul, h, y, color, m, shape)
		if not l then
			return
		end
		local w = l.Size.X / s * wMul
		return add(l, partName, Vector3.new(w, h, w), CFrame.new(0, y * s, 0), color, m, shape)
	end
	local function each(list, fn)
		for i, l in ipairs(list) do
			if l then
				fn(l, i)
			end
		end
	end
	if name == "Skeleton" or name == "Skeleton Archer" or name == "Lich King" then
		each({ la, ra, ll, rl }, function(l)
			onLimb(l, "Joint", 1.35, l.Size.X / s * 1.35, 0, bone:Lerp(Color3.new(0, 0, 0), 0.15), nil, BALL)
		end)
	end
	if name == "Skeleton" then
		add(head, "Helm", Vector3.new(1.46, 0.62, 1.46), CFrame.new(0, 0.42 * s, 0), rust, METAL)
		add(head, "NoseGuard", Vector3.new(0.2, 0.7, 0.12), CFrame.new(0, 0.05 * s, -0.7 * s), rust, METAL)
		onLimb(la, "Pauldron", 2.2, 0.5, 0.8, rust, METAL)
		add(root, "Rag", Vector3.new(2.14, 0.9, 1.14), CFrame.new(0, -1.05 * s, 0), Color3.fromRGB(84, 30, 30), CLOTH)
		onLimb(ra, "Bracer", 1.35, 0.6, -0.45, rust, METAL)
	elseif name == "Skeleton Archer" then
		add(root, "Quiver", Vector3.new(0.5, 1.6, 0.5), CFrame.new(0.5 * s, 0.3 * s, 0.7 * s) * CFrame.Angles(0, 0, math.rad(-20)), Color3.fromRGB(80, 54, 34), LEATHER)
		add(root, "Strap", Vector3.new(0.22, 2.5, 1.14), CFrame.new(0, 0, 0) * CFrame.Angles(0, 0, math.rad(38)), Color3.fromRGB(80, 54, 34), LEATHER)
		add(root, "Rag", Vector3.new(2.14, 0.8, 1.14), CFrame.new(0, -1.05 * s, 0), Color3.fromRGB(45, 40, 36), CLOTH)
	elseif name == "Zombie" then
		add(root, "Wound", Vector3.new(0.9, 0.7, 0.1), CFrame.new(-0.35 * s, 0.1 * s, -0.55 * s), Color3.fromRGB(96, 18, 18))
		for i = 0, 1 do
			add(root, "RibShow", Vector3.new(0.8, 0.1, 0.06), CFrame.new(-0.35 * s, (0.25 - i * 0.28) * s, -0.6 * s), bone)
		end
		add(head, "Jaw", Vector3.new(1.05, 0.4, 1.0), CFrame.new(0.06 * s, -0.68 * s, -0.12 * s) * CFrame.Angles(0, 0, math.rad(6)), def.color:Lerp(Color3.new(0, 0, 0), 0.3))
		add(root, "Belt", Vector3.new(2.1, 0.3, 1.1), CFrame.new(0, -0.9 * s, 0), Color3.fromRGB(40, 30, 22), LEATHER)
		each({ ll, rl }, function(l)
			l.Color = Color3.fromRGB(58, 52, 60)
			l.Material = CLOTH
		end)
		onLimb(ra, "BareBone", 0.5, 0.9, -0.62, bone)
		onLimb(la, "Sleeve", 1.12, 0.9, 0.5, Color3.fromRGB(80, 62, 50), CLOTH)
	elseif name == "Goblin" or name == "Goblin Archer" then
		add(root, "Vest", Vector3.new(2.1, 1.25, 1.1), CFrame.new(0, 0.35 * s, 0), Color3.fromRGB(96, 66, 40), LEATHER)
		add(root, "Belt", Vector3.new(2.12, 0.28, 1.12), CFrame.new(0, -0.42 * s, 0), Color3.fromRGB(46, 32, 22), LEATHER)
		add(root, "Buckle", Vector3.new(0.4, 0.36, 0.1), CFrame.new(0, -0.42 * s, -0.58 * s), Color3.fromRGB(200, 170, 80), METAL)
		for _, x in ipairs({ -0.22, 0.22 }) do
			add(head, "Tooth", Vector3.new(0.14, 0.24, 0.1), CFrame.new(x * s, -0.5 * s, -0.66 * s), bone)
		end
		each({ la, ra }, function(l)
			onLimb(l, "Bracer", 1.2, 0.55, -0.5, Color3.fromRGB(70, 48, 30), LEATHER)
		end)
		if name == "Goblin" then
			onLimb(ra, "Spike", 0.5, 0.7, 1.1, iron, METAL)
			onLimb(ra, "Pad", 1.6, 0.4, 0.8, iron, METAL)
		end
	elseif name == "Imp" or name == "Demon" or name == "Ash Lord" then
		local glow = Color3.fromRGB(255, 130, 30)
		for i, a in ipairs({ { -0.4, 0.5, 30 }, { 0.3, 0.15, -25 }, { -0.1, -0.35, 50 } }) do
			add(root, "Crack" .. i, Vector3.new(0.12, 0.9, 0.08), CFrame.new(a[1] * s, a[2] * s, -0.52 * s) * CFrame.Angles(0, 0, math.rad(a[3])), glow, NEON)
		end
		for _, x in ipairs({ -1, 1 }) do
			add(head, "HornTip", Vector3.new(0.18, 0.7, 0.18), CFrame.new(x * 0.85 * s, 1.45 * s, -0.1 * s) * CFrame.Angles(math.rad(-20), 0, math.rad(-55 * x)), bone)
		end
		each({ ll, rl }, function(l)
			onLimb(l, "Hoof", 1.25, 0.5, -0.78, Color3.fromRGB(22, 18, 16))
		end)
		if name ~= "Imp" then
			each({ la, ra }, function(l)
				onLimb(l, "Pauldron", 1.7, 0.55, 0.8, iron, METAL)
				onLimb(l, "Spike", 0.4, 0.8, 1.3, bone)
				onLimb(l, "Bracer", 1.25, 0.6, -0.5, iron, METAL)
			end)
			add(root, "Chain", Vector3.new(2.12, 0.18, 1.12), CFrame.new(0, -0.1 * s, 0) * CFrame.Angles(0, 0, math.rad(24)), iron, METAL)
			add(root, "Belt", Vector3.new(2.12, 0.35, 1.12), CFrame.new(0, -0.85 * s, 0), Color3.fromRGB(30, 22, 20), LEATHER)
			add(root, "Skull", Vector3.new(0.5, 0.5, 0.3), CFrame.new(0, -0.85 * s, -0.62 * s), bone)
		end
	elseif name == "Wraith" then
		add(root, "Core", Vector3.new(0.8, 0.8, 0.8), CFrame.new(0, 0.3 * s, -0.2 * s), Color3.fromRGB(140, 220, 255), NEON, BALL)
		for i = -1, 1 do
			local strip = add(root, "Tatter", Vector3.new(0.6, 1.6, 0.1), CFrame.new(i * 0.8 * s, -3.6 * s, 0.1 * s) * CFrame.Angles(0, 0, math.rad(i * 8)), Color3.fromRGB(24, 28, 40), CLOTH)
			strip.Transparency = 0.45
		end
		each({ la, ra }, function(l)
			onLimb(l, "Shackle", 1.3, 0.3, -0.7, iron, METAL)
			onLimb(l, "ChainLink", 0.35, 1.1, -1.4, iron, METAL)
		end)
	elseif name == "Cave Troll" then
		for i = 0, 2 do
			add(root, "BackSpike", Vector3.new(0.3, 0.8, 0.3), CFrame.new(0, (0.7 - i * 0.6) * s, 0.7 * s) * CFrame.Angles(math.rad(50), 0, 0), bone)
		end
		for i = -2, 2 do
			add(root, "NeckBone", Vector3.new(0.14, 0.42, 0.12), CFrame.new(i * 0.3 * s, (0.72 - math.abs(i) * 0.06) * s, -0.56 * s) * CFrame.Angles(0, 0, math.rad(i * 12)), bone)
		end
		add(head, "Jaw", Vector3.new(1.45, 0.5, 1.25), CFrame.new(0, -0.6 * s, -0.12 * s), def.color:Lerp(Color3.new(0, 0, 0), 0.2))
		add(head, "Brow", Vector3.new(1.4, 0.28, 0.3), CFrame.new(0, 0.38 * s, -0.62 * s), def.color:Lerp(Color3.new(0, 0, 0), 0.3))
		each({ la, ra }, function(l)
			onLimb(l, "Wrap", 1.12, 0.7, -0.4, Color3.fromRGB(120, 104, 80), CLOTH)
			onLimb(l, "Fist", 1.35, 0.6, -0.85, def.color:Lerp(Color3.new(0, 0, 0), 0.15))
		end)
	elseif name == "Lich King" then
		add(root, "Gem", Vector3.new(0.6, 0.6, 0.3), CFrame.new(0, 0.5 * s, -0.56 * s), Color3.fromRGB(255, 70, 255), NEON, BALL)
		add(root, "Collar", Vector3.new(2.5, 0.7, 1.5), CFrame.new(0, 1.0 * s, 0.1 * s), Color3.fromRGB(40, 12, 62), CLOTH)
		each({ la, ra }, function(l)
			onLimb(l, "Pauldron", 2.4, 0.5, 0.85, Color3.fromRGB(70, 60, 84), METAL)
			onLimb(l, "Spike", 0.6, 0.8, 1.35, Color3.fromRGB(255, 200, 60), METAL)
		end)
		for i = 0, 3 do
			local a = math.rad(i * 90 + 45)
			add(head, "CrownSpike", Vector3.new(0.16, 0.6, 0.16), CFrame.new(math.cos(a) * 0.6 * s, 1.3 * s, math.sin(a) * 0.6 * s), Color3.fromRGB(255, 220, 90), NEON)
		end
		add(root, "Trim", Vector3.new(2.64, 0.2, 1.54), CFrame.new(0, -2.9 * s, 0), Color3.fromRGB(255, 200, 60), METAL)
	elseif name == "Spider" then
		for _, x in ipairs({ -0.3, 0.3 }) do
			add(head, "Fang", Vector3.new(0.14, 0.5, 0.14), CFrame.new(x * s, -0.6 * s, -0.5 * s) * CFrame.Angles(math.rad(-15), 0, 0), bone)
		end
		for _, e in ipairs({ { -0.6, 0.3 }, { 0.6, 0.3 }, { -0.15, 0.42 }, { 0.15, 0.42 } }) do
			add(head, "Eye2", Vector3.new(0.14, 0.14, 0.08), CFrame.new(e[1] * s, e[2] * s, -0.61 * s), def.eye, NEON)
		end
		for i = 0, 1 do
			add(root, "Stripe", Vector3.new(2.66, 0.3, 0.5), CFrame.new(0, 0.9 * s, (2.0 + i * 1.1) * s), Color3.fromRGB(120, 20, 20))
		end
	end
	if name == "Ash Lord" then
		add(head, "Ember", Vector3.new(1.1, 0.35, 1.1), CFrame.new(0, 1.2 * s, 0), Color3.fromRGB(255, 140, 30), NEON)
	end
	if def.boss then
		local l = Instance.new("PointLight")
		l.Color = def.eye
		l.Range = 16
		l.Brightness = 1.6
		l.Shadows = false
		l.Parent = head
	end
end

-- limbs hang from Weld joints (J_*) so the client can swing them as they walk
local function limb(model, root, name, size, jointPos, color, mat, tr, armsUp)
	local p = bodyPart(model, name, size, root.CFrame, color, mat, tr)
	local j = Instance.new("Weld")
	j.Name = "J_" .. name
	j.Part0 = root
	j.Part1 = p
	j.C0 = CFrame.new(jointPos) * (armsUp and CFrame.Angles(math.rad(80), 0, 0) or CFrame.new())
	j.C1 = CFrame.new(0, size.Y / 2 - math.min(size.X, size.Z) / 2, 0)
	j.Parent = p
	return p
end

-- def: an Items.Enemies entry (or a custom table with the same fields)
function Mobs.buildBody(def, name, pos)
	local s = def.scale or 1
	local model = Instance.new("Model")
	model.Name = name
	local tr = def.ghost and 0.35 or 0
	local mat = def.ghost and Enum.Material.Glass or Enum.Material.SmoothPlastic
	local root = Instance.new("Part")
	root.Name = "HumanoidRootPart"
	root.Color = def.color
	root.Material = mat
	root.Transparency = tr
	local hip, head, rightArm
	if def.spider then
		root.Size = Vector3.new(3, 1.4, 3.6) * s
		hip = 1.3 * s
		root.CFrame = CFrame.new(pos + Vector3.new(0, hip + root.Size.Y / 2, 0))
		root.Parent = model
		head = bodyPart(model, "Head", Vector3.new(1.6, 1.1, 1.2) * s, root.CFrame * CFrame.new(0, 0, -2.2 * s), def.color, mat, tr)
		weld(root, head)
		local abd = bodyPart(model, "Abdomen", Vector3.new(2.6, 2, 2.8) * s, root.CFrame * CFrame.new(0, 0.4 * s, 2.6 * s), def.color:Lerp(Color3.new(0.4, 0, 0), 0.3), mat, tr)
		weld(root, abd)
		for i = 0, 3 do
			for _, side in ipairs({ -1, 1 }) do
				local z = (-1.2 + i * 0.8) * s
				local leg = bodyPart(model, "Leg", Vector3.new(0.25, 0.25, 3) * s,
					root.CFrame * CFrame.new(side * 1.9 * s, -0.4 * s, z) * CFrame.Angles(0, math.rad(90 * side), math.rad(35 * side)),
					def.color, mat, tr)
				weld(root, leg)
			end
		end
	else
		local thin = (name == "Skeleton" or name == "Skeleton Archer" or name == "Lich King") and 0.55 or 0.85
		local torso = Vector3.new(2, 2, 1) * s
		root.Size = torso
		hip = 2 * s
		if def.ghost then
			hip = 3 * s -- wraiths float
		end
		root.CFrame = CFrame.new(pos + Vector3.new(0, hip + torso.Y / 2, 0))
		root.Parent = model
		head = bodyPart(model, "Head", Vector3.new(1.3, 1.3, 1.3) * s, root.CFrame * CFrame.new(0, 1.65 * s, 0), def.color, mat, tr)
		weld(root, head)
		local armsUp = name == "Zombie"
		local armSize = Vector3.new(0.8 * thin, 2, 0.8 * thin) * s
		limb(model, root, "LeftArm", armSize, Vector3.new(-(1 + 0.4 * thin) * s, 0.85 * s, 0), def.color, mat, tr, armsUp)
		rightArm = limb(model, root, "RightArm", armSize, Vector3.new((1 + 0.4 * thin) * s, 0.85 * s, 0), def.color, mat, tr, armsUp)
		if not def.ghost then
			local legColor = def.color:Lerp(Color3.new(0, 0, 0), 0.25)
			local legSize = Vector3.new(0.9 * thin, 2, 0.9 * thin) * s
			limb(model, root, "LeftLeg", legSize, Vector3.new(-0.5 * s, -1 * s, 0), legColor, mat, tr)
			limb(model, root, "RightLeg", legSize, Vector3.new(0.5 * s, -1 * s, 0), legColor, mat, tr)
		end
		if def.boss then
			local crown = bodyPart(model, "Crown", Vector3.new(1.5, 0.5, 1.5) * s, head.CFrame * CFrame.new(0, 0.85 * s, 0), Color3.fromRGB(255, 200, 60), Enum.Material.Neon)
			weld(head, crown)
		end
	end
	for _, side in ipairs({ -0.3, 0.3 }) do
		local eye = bodyPart(model, "Eye", Vector3.new(0.25, 0.25, 0.1) * s, head.CFrame * CFrame.new(side * s, 0.12 * s, -head.Size.Z / 2 - 0.03), def.eye, Enum.Material.Neon)
		weld(head, eye)
	end
	features(model, name, def, root, head, s, tr, mat)
	if def.fire then
		local f = Instance.new("Fire")
		f.Size = 2 * s
		f.Heat = 3
		f.Color = Color3.fromRGB(255, 120, 40)
		f.Parent = root
	end
	if def.ghost then
		local pe = Instance.new("ParticleEmitter")
		pe.Color = ColorSequence.new(Color3.fromRGB(150, 200, 255))
		pe.LightEmission = 0.6
		pe.Transparency = NumberSequence.new(0.5, 1)
		pe.Size = NumberSequence.new(1.2, 0)
		pe.Rate = 12
		pe.Lifetime = NumberRange.new(0.8, 1.4)
		pe.Speed = NumberRange.new(0.5, 1)
		pe.Parent = root
	end
	if def.weapon and rightArm then
		Visuals.attach(Visuals.weapon(def.weapon, def.eye, s), rightArm, CFrame.new(0, -1 * s, 0))
	end
	local hum = Instance.new("Humanoid")
	hum.MaxHealth = def.hp
	hum.Health = def.hp
	hum.WalkSpeed = def.sp * 0.72 -- slow and heavy, so positioning matters
	hum.RigType = Enum.HumanoidRigType.R15
	hum.RequiresNeck = false
	hum.HipHeight = hip
	hum.DisplayName = name
	hum.NameDisplayDistance = def.boss and 80 or 35
	hum.HealthDisplayDistance = def.boss and 80 or 35
	hum.HealthDisplayType = def.boss and Enum.HumanoidHealthDisplayType.AlwaysOn or Enum.HumanoidHealthDisplayType.DisplayWhenDamaged
	hum.BreakJointsOnDeath = false
	-- switch off physics states monsters never use (cheaper to simulate)
	for _, st in ipairs({ Enum.HumanoidStateType.Climbing, Enum.HumanoidStateType.Swimming, Enum.HumanoidStateType.Seated, Enum.HumanoidStateType.FallingDown, Enum.HumanoidStateType.Ragdoll, Enum.HumanoidStateType.Flying }) do
		hum:SetStateEnabled(st, false)
	end
	hum.Parent = model
	model.PrimaryPart = root
	game:GetService("CollectionService"):AddTag(model, "VBMob")
	return model, hum, root
end

-- mult (optional) = { hp = x, dm = y } makes deeper story floors tougher
function Mobs.spawn(D, typeName, pos, mult)
	local def = Items.Enemies[typeName]
	if mult then
		def = table.clone(def)
		def.hp = math.floor(def.hp * mult.hp)
		def.dm = def.dm * mult.dm
	end
	local model, hum, root = Mobs.buildBody(def, typeName, pos)
	if def.weapon == "bow" then
		model:SetAttribute("Bow", true) -- the client aims and draws a bow instead of swinging an arm
	end
	model.Parent = D.folder
	pcall(function()
		root:SetNetworkOwner(nil)
	end)
	local m = {
		kind = "mob", name = typeName, def = def, model = model, hum = hum, root = root, D = D,
		cd = 0, special = 7, home = pos, wanderT = math.random() * 4, boss = def.boss,
	}
	table.insert(D.mobs, m)
	return m
end

function Mobs.kill(m, src)
	if m.dead then
		return
	end
	m.dead = true
	local list = m.D.mobs
	for i, x in ipairs(list) do
		if x == m then
			table.remove(list, i)
			break
		end
	end
	local pos = Vector3.new(m.root.Position.X, m.D.origin.Y, m.root.Position.Z)
	m.model:Destroy()
	Ctx.onMobDied(m, src, pos)
end

-- boss attack: a glowing ring warns, then everything inside is hit
local function slam(D, m)
	local radius = 18
	local center = Vector3.new(m.root.Position.X, D.origin.Y + 0.2, m.root.Position.Z)
	local ring = Instance.new("Part")
	ring.Anchored = true
	ring.CanCollide = false
	ring.CanQuery = false
	ring.Shape = Enum.PartType.Cylinder
	ring.Size = Vector3.new(0.3, radius * 2, radius * 2)
	ring.CFrame = CFrame.new(center) * CFrame.Angles(0, 0, math.rad(90))
	ring.Color = Color3.fromRGB(255, 40, 40)
	ring.Material = Enum.Material.Neon
	ring.Transparency = 0.65
	ring.Parent = D.folder
	task.delay(1.3, function()
		ring:Destroy()
		if m.dead then
			return
		end
		local boom = Instance.new("Explosion")
		boom.Position = center
		boom.BlastRadius = 0
		boom.BlastPressure = 0
		boom.DestroyJointRadiusPercent = 0
		boom.Parent = workspace
		for _, a in ipairs(Ctx.adventurers(D)) do
			local off = a.root.Position - center
			if Vector3.new(off.X, 0, off.Z).Magnitude <= radius then
				Ctx.damage(a, m.def.dm * 1.3, m)
			end
		end
	end)
end

function Mobs.step(D, dt)
	local advs = Ctx.adventurers(D)
	for i = #D.mobs, 1, -1 do
		local m = D.mobs[i]
		if m and not m.dead and m.root.Parent and m.hum.Health > 0 then
			m.cd -= dt
			m.special -= dt
			local def = m.def
			local mpos = m.root.Position
			-- sleep when nobody is near: no raycasts, no movement
			local near = false
			for _, a in ipairs(advs) do
				if (a.root.Position - mpos).Magnitude < 110 then
					near = true
					break
				end
			end
			if not near then
				continue
			end
			-- parried: stunned in place for a moment
			if (m.stunUntil or 0) > os.clock() then
				m.hum:MoveTo(mpos)
				continue
			end
			local best, bestD
			local sight = def.boss and 75 or 55
			for _, a in ipairs(advs) do
				local d = (a.root.Position - mpos).Magnitude
				if d < sight and (not bestD or d < bestD) and not (a.hidden and d > 7) then
					if Ctx.lineClear(mpos, a.root.Position, { m.model, a.model }) then
						best, bestD = a, d
					end
				end
			end
			if best then
				local tpos = best.root.Position
				local reach = 4 * (def.scale or 1) + 1.5
				if def.ranged and bestD > reach + 3 then
					if bestD > def.ranged * 0.7 then
						m.hum:MoveTo(tpos)
					else
						m.hum:MoveTo(mpos)
						m.root.CFrame = CFrame.lookAt(mpos, Vector3.new(tpos.X, mpos.Y, tpos.Z))
					end
					if m.cd <= 0 and bestD <= def.ranged then
						m.cd = def.boss and 2.2 or 2.6
						m.model:SetAttribute("Atk", os.clock())
						-- the shot leaves a moment later, as the bow is loosed or the throwing arm comes forward
						local target = best
						task.delay(def.weapon == "bow" and 0.4 or 0.22, function()
							if m.dead or not m.root.Parent or not (target.root and target.root.Parent) or target.hum.Health <= 0 or (m.stunUntil or 0) > os.clock() then
								return
							end
							Ctx.projectile(D, m.root.Position + Vector3.new(0, 1.5 * (def.scale or 1), 0), target, {
								damage = def.dm, src = m, speed = def.fire and 55 or 75,
								color = def.fire and Color3.fromRGB(255, 120, 30) or (def.boss and Color3.fromRGB(200, 90, 255) or Color3.fromRGB(230, 220, 190)),
								size = def.fire and 1.3 or 0.5,
							})
						end)
					end
				else
					m.hum:MoveTo(tpos)
					if bestD <= reach and m.cd <= 0 then
						m.cd = def.boss and 2.0 or 1.6
						m.model:SetAttribute("Atk", os.clock())
						-- wind-up: the hit lands a moment later, so you can see it coming and back off
						local target = best
						task.delay(def.boss and 0.75 or 0.55, function()
							if not m.dead and m.root.Parent and target.hum.Health > 0 and (target.root.Position - m.root.Position).Magnitude <= reach + 2.5 then
								if Ctx.damage(target, def.dm, m) > 0 then
									Ctx.inflict(D, target, def, m)
								end
							end
						end)
					end
				end
				if def.boss and m.special <= 0 then
					m.special = 8 + math.random() * 3
					slam(D, m)
					if def.fire then
						-- Ash Lord: fireballs at everyone it can see
						for _, a in ipairs(advs) do
							if (a.root.Position - mpos).Magnitude < 70 then
								Ctx.projectile(D, mpos + Vector3.new(0, 4, 0), a, { damage = def.dm * 0.7, src = m, speed = 50, color = Color3.fromRGB(255, 100, 20), size = 1.6 })
							end
						end
					end
				end
			else
				m.wanderT -= dt
				if m.wanderT <= 0 then
					m.wanderT = 3 + math.random() * 4
					m.hum:MoveTo(m.home + Vector3.new(math.random(-10, 10), 0, math.random(-10, 10)))
				end
				if m.hum.Health < m.hum.MaxHealth then
					m.hum.Health = math.min(m.hum.MaxHealth, m.hum.Health + m.hum.MaxHealth * 0.02 * dt)
				end
			end
		end
	end
end

return Mobs

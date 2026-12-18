-- Builds simple weapon models out of parts. The model's PrimaryPart ("Handle") is the grip;
-- the weapon points along the Handle's +Y axis (a bow's limbs run along Z).
local Visuals = {}

local function p(model, name, size, cf, color, mat, shape)
	local part = Instance.new("Part")
	part.Name = name
	part.Size = size
	part.CFrame = cf
	part.Color = color
	part.Material = mat or Enum.Material.SmoothPlastic
	part.CanCollide = false
	part.CanQuery = false
	part.CanTouch = false
	part.Massless = true
	part.CastShadow = false
	if shape then
		part.Shape = shape
	end
	part.Parent = model
	return part
end

local WOOD = Color3.fromRGB(92, 62, 36)
local STEEL = Color3.fromRGB(200, 204, 212)
local DARK = Color3.fromRGB(45, 40, 40)

-- kind: sword | dagger | bow | staff | axe | club. accent: rarity colour (or nil)
function Visuals.weapon(kind, accent, scale)
	scale = scale or 1
	accent = accent or STEEL
	local m = Instance.new("Model")
	m.Name = "Weapon"
	local s = scale
	local handle = p(m, "Handle", Vector3.new(0.25, 1, 0.25) * s, CFrame.new(), WOOD)
	if kind == "sword" then
		p(m, "Guard", Vector3.new(1.1, 0.18, 0.3) * s, CFrame.new(0, 0.55 * s, 0), DARK, Enum.Material.Metal)
		p(m, "Blade", Vector3.new(0.3, 3.2, 0.1) * s, CFrame.new(0, 2.25 * s, 0), STEEL, Enum.Material.Metal)
		p(m, "Edge", Vector3.new(0.1, 3.0, 0.12) * s, CFrame.new(0, 2.2 * s, 0), accent, Enum.Material.Neon).Transparency = 0.35
	elseif kind == "dagger" then
		handle.Size = Vector3.new(0.22, 0.7, 0.22) * s
		p(m, "Guard", Vector3.new(0.6, 0.14, 0.24) * s, CFrame.new(0, 0.4 * s, 0), DARK, Enum.Material.Metal)
		p(m, "Blade", Vector3.new(0.22, 1.4, 0.08) * s, CFrame.new(0, 1.15 * s, 0), STEEL, Enum.Material.Metal)
		p(m, "Edge", Vector3.new(0.08, 1.3, 0.1) * s, CFrame.new(0, 1.1 * s, 0), accent, Enum.Material.Neon).Transparency = 0.35
	elseif kind == "bow" then
		handle.Size = Vector3.new(0.3, 0.3, 0.9) * s
		p(m, "Upper", Vector3.new(0.2, 0.2, 2.2) * s, CFrame.new(0, 0.25 * s, -1.4 * s) * CFrame.Angles(math.rad(-18), 0, 0), WOOD)
		p(m, "Lower", Vector3.new(0.2, 0.2, 2.2) * s, CFrame.new(0, 0.25 * s, 1.4 * s) * CFrame.Angles(math.rad(18), 0, 0), WOOD)
		p(m, "String", Vector3.new(0.04, 0.04, 4.9) * s, CFrame.new(0, 0.75 * s, 0), Color3.fromRGB(230, 230, 220))
		p(m, "Gem", Vector3.new(0.3, 0.3, 0.3) * s, CFrame.new(0, -0.05 * s, 0), accent, Enum.Material.Neon)
	elseif kind == "staff" then
		handle.Size = Vector3.new(0.25, 4.4, 0.25) * s
		handle.CFrame = CFrame.new(0, 0.9 * s, 0)
		p(m, "Orb", Vector3.new(0.8, 0.8, 0.8) * s, CFrame.new(0, 3.4 * s, 0), accent, Enum.Material.Neon, Enum.PartType.Ball)
		p(m, "Claw", Vector3.new(0.5, 0.3, 0.5) * s, CFrame.new(0, 3.0 * s, 0), DARK, Enum.Material.Metal)
		local light = Instance.new("PointLight")
		light.Color = accent
		light.Range = 8
		light.Brightness = 1.2
		light.Parent = m.Orb
	elseif kind == "axe" then
		handle.Size = Vector3.new(0.28, 3, 0.28) * s
		handle.CFrame = CFrame.new(0, 1, 0) * CFrame.new(0, 0 * s, 0)
		p(m, "Head", Vector3.new(1.4, 1, 0.18) * s, CFrame.new(0.55 * s, 2.3 * s, 0), STEEL, Enum.Material.Metal)
		p(m, "Edge", Vector3.new(0.12, 1.1, 0.2) * s, CFrame.new(1.25 * s, 2.3 * s, 0), accent, Enum.Material.Neon).Transparency = 0.3
	elseif kind == "mace" then
		handle.Size = Vector3.new(0.28, 2.4, 0.28) * s
		handle.CFrame = CFrame.new(0, 0.7 * s, 0)
		p(m, "Head", Vector3.new(0.9, 0.9, 0.9) * s, CFrame.new(0, 2.2 * s, 0), STEEL, Enum.Material.Metal, Enum.PartType.Ball)
		for _, a in ipairs({ 0, 90 }) do
			p(m, "Spike", Vector3.new(1.4, 0.2, 0.2) * s, CFrame.new(0, 2.2 * s, 0) * CFrame.Angles(0, math.rad(a), 0), accent, Enum.Material.Neon)
		end
	elseif kind == "rapier" then
		handle.Size = Vector3.new(0.2, 0.8, 0.2) * s
		p(m, "Guard", Vector3.new(0.7, 0.7, 0.12) * s, CFrame.new(0, 0.45 * s, 0), Color3.fromRGB(217, 164, 65), Enum.Material.Metal, Enum.PartType.Ball)
		p(m, "Blade", Vector3.new(0.1, 3.6, 0.1) * s, CFrame.new(0, 2.3 * s, 0), STEEL, Enum.Material.Metal)
		p(m, "Edge", Vector3.new(0.05, 3.4, 0.12) * s, CFrame.new(0, 2.25 * s, 0), accent, Enum.Material.Neon).Transparency = 0.3
	elseif kind == "crossbow" then
		handle.Size = Vector3.new(0.35, 0.35, 0.8) * s
		p(m, "Stock", Vector3.new(0.3, 2.4, 0.3) * s, CFrame.new(0, 1, 0) * CFrame.new(0, 0.2 * s, 0), WOOD)
		p(m, "Limbs", Vector3.new(2.6, 0.18, 0.18) * s, CFrame.new(0, 2.1 * s, 0), DARK, Enum.Material.Metal)
		p(m, "Bolt", Vector3.new(0.08, 1.6, 0.08) * s, CFrame.new(0, 1.7 * s, 0.2 * s), accent, Enum.Material.Neon)
	elseif kind == "wand" then
		handle.Size = Vector3.new(0.16, 1.8, 0.16) * s
		handle.CFrame = CFrame.new(0, 0.4 * s, 0)
		p(m, "Gem", Vector3.new(0.45, 0.45, 0.45) * s, CFrame.new(0, 1.45 * s, 0), accent, Enum.Material.Neon, Enum.PartType.Ball)
		local light = Instance.new("PointLight")
		light.Color = accent
		light.Range = 6
		light.Parent = m.Gem
	elseif kind == "book" then
		handle.Size = Vector3.new(0.3, 0.3, 0.3) * s
		p(m, "Cover", Vector3.new(1.3, 1.6, 0.35) * s, CFrame.new(0, 0.9 * s, 0), Color3.fromRGB(60, 20, 70), Enum.Material.Fabric)
		p(m, "Pages", Vector3.new(1.15, 1.45, 0.38) * s, CFrame.new(0.05 * s, 0.9 * s, 0), Color3.fromRGB(230, 220, 190))
		p(m, "Rune", Vector3.new(0.4, 0.4, 0.4) * s, CFrame.new(0, 0.9 * s, -0.2 * s), accent, Enum.Material.Neon, Enum.PartType.Ball)
		local light = Instance.new("PointLight")
		light.Color = accent
		light.Range = 6
		light.Parent = m.Rune
	elseif kind == "gun" then
		handle.Size = Vector3.new(0.3, 0.9, 0.35) * s
		handle.Color = Color3.fromRGB(70, 45, 30)
		p(m, "Frame", Vector3.new(0.35, 0.5, 0.5) * s, CFrame.new(0, 0.6 * s, -0.05 * s), DARK, Enum.Material.Metal)
		p(m, "Cylinder", Vector3.new(0.45, 0.45, 0.45) * s, CFrame.new(0, 0.85 * s, 0), STEEL, Enum.Material.Metal, Enum.PartType.Ball)
		p(m, "Barrel", Vector3.new(0.18, 1.5, 0.18) * s, CFrame.new(0, 1.6 * s, 0), STEEL, Enum.Material.Metal)
		p(m, "Sight", Vector3.new(0.08, 0.12, 0.08) * s, CFrame.new(0, 2.3 * s, -0.12 * s), accent, Enum.Material.Neon)
	elseif kind == "scythe" then
		handle.Size = Vector3.new(0.25, 5, 0.25) * s
		handle.CFrame = CFrame.new(0, 1.2 * s, 0)
		handle.Color = Color3.fromRGB(40, 30, 30)
		p(m, "Blade", Vector3.new(2.8, 0.5, 0.12) * s, CFrame.new(-1.2 * s, 3.6 * s, 0) * CFrame.Angles(0, 0, math.rad(-12)), STEEL, Enum.Material.Metal)
		p(m, "Edge", Vector3.new(2.6, 0.12, 0.15) * s, CFrame.new(-1.2 * s, 3.35 * s, 0) * CFrame.Angles(0, 0, math.rad(-12)), accent, Enum.Material.Neon).Transparency = 0.25
	elseif kind == "club" then
		handle.Size = Vector3.new(0.35, 2.4, 0.35) * s
		handle.CFrame = CFrame.new(0, 0.7 * s, 0)
		p(m, "Head", Vector3.new(1.1, 1.8, 1.1) * s, CFrame.new(0, 2.5 * s, 0), WOOD, Enum.Material.Wood)
	end
	m.PrimaryPart = handle
	for _, part in ipairs(m:GetChildren()) do
		if part:IsA("BasePart") and part ~= handle then
			local w = Instance.new("WeldConstraint")
			w.Part0 = handle
			w.Part1 = part
			w.Parent = part
		end
	end
	return m
end

Visuals.ClassWeapon = { Fighter = "sword", Rogue = "dagger", Ranger = "bow", Wizard = "staff", Cleric = "mace", Barbarian = "axe", Warlock = "staff" }

-- weld a weapon to a hand or arm. armBottom: CFrame offset of the grip on that part.
function Visuals.attach(weaponModel, part, gripOffset)
	local handle = weaponModel.PrimaryPart
	weaponModel:PivotTo(part.CFrame * gripOffset * CFrame.Angles(-math.pi / 2, 0, 0))
	local weld = Instance.new("Weld")
	weld.Part0 = part
	weld.Part1 = handle
	weld.C0 = gripOffset * CFrame.Angles(-math.pi / 2, 0, 0)
	weld.Parent = handle
	weaponModel.Parent = part.Parent
	return weaponModel
end

return Visuals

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
function Visuals.weapon(kind, accent, scale, skin)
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
	Visuals.applySkin(m, skin)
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

local BLADE = { Blade = true, Head = true, Barrel = true, Cylinder = true, Limbs = true, Cover = true, Upper = true, Lower = true }
local ACCENT = { Edge = true, Gem = true, Orb = true, Rune = true, Sight = true, Spike = true, Bolt = true, String = true }
local HANDLE = { Handle = true, Stock = true, Guard = true, Claw = true, Frame = true }

-- recolour a weapon model with a skin from Items.WeaponSkins
function Visuals.applySkin(model, skin)
	if not skin or skin.id == "default" then
		return model
	end
	for _, part in ipairs(model:GetDescendants()) do
		if part:IsA("BasePart") then
			if BLADE[part.Name] and skin.blade then
				part.Color = skin.blade
				part.Material = Enum.Material[skin.bladeMat or "Metal"]
			elseif ACCENT[part.Name] and skin.accent then
				part.Color = skin.accent
				part.Material = Enum.Material.Neon
				if skin.fx == "fire" then
					local f = Instance.new("Fire")
					f.Size = 1.5
					f.Heat = 2
					f.Color = skin.accent
					f.Parent = part
				elseif skin.fx == "sparkle" or skin.fx == "frost" then
					local pe = Instance.new("ParticleEmitter")
					pe.Color = ColorSequence.new(skin.accent)
					pe.LightEmission = 1
					pe.Size = NumberSequence.new(0.15, 0)
					pe.Rate = 10
					pe.Lifetime = NumberRange.new(0.4, 0.8)
					pe.Speed = NumberRange.new(0.5, 1.5)
					pe.Parent = part
				elseif skin.fx == "smoke" then
					local pe = Instance.new("ParticleEmitter")
					pe.Color = ColorSequence.new(skin.accent)
					pe.Transparency = NumberSequence.new(0.5, 1)
					pe.Size = NumberSequence.new(0.3, 0.8)
					pe.Rate = 6
					pe.Lifetime = NumberRange.new(0.5, 1)
					pe.Speed = NumberRange.new(0.2, 0.6)
					pe.Parent = part
				elseif skin.fx == "light" then
					local l = Instance.new("PointLight")
					l.Color = skin.accent
					l.Range = 8
					l.Brightness = 1.5
					l.Parent = part
				end
			elseif HANDLE[part.Name] and skin.handle then
				part.Color = skin.handle
			end
		end
	end
	return model
end

-- character outfits: extra armor pieces, capes, hats and auras welded to a character.
-- Works on R15 and R6 bodies and on clones inside a ViewportFrame (everything is placed by CFrame).
local function piece(folder, base, name, size, offset, color, mat, shape)
	local p = Instance.new("Part")
	p.Name = name
	p.Size = size
	p.CFrame = base.CFrame * offset
	p.Color = color
	p.Material = mat or Enum.Material.SmoothPlastic
	p.CanCollide = false
	p.CanQuery = false
	p.CanTouch = false
	p.Massless = true
	p.CastShadow = false
	if shape then
		p.Shape = shape
	end
	local w = Instance.new("WeldConstraint")
	w.Part0 = base
	w.Part1 = p
	w.Parent = p
	p.Parent = folder
	return p
end

function Visuals.outfit(char, id)
	local old = char:FindFirstChild("VB_Outfit")
	if old then
		old:Destroy()
	end
	for _, d in ipairs(char:GetDescendants()) do
		if d.Name == "VB_Aura" or d.Name == "VB_Fire" then
			d:Destroy()
		end
	end
	if not id or id == "default" then
		return
	end
	local torso = char:FindFirstChild("UpperTorso") or char:FindFirstChild("Torso")
	local head = char:FindFirstChild("Head")
	local la = char:FindFirstChild("LeftUpperArm") or char:FindFirstChild("Left Arm")
	local ra = char:FindFirstChild("RightUpperArm") or char:FindFirstChild("Right Arm")
	if not (torso and head) then
		return
	end
	local f = Instance.new("Model")
	f.Name = "VB_Outfit"
	local tz = torso.Size.Z / 2
	local M = Enum.Material
	local function cape(color, length, mat)
		local c = piece(f, torso, "Cape", Vector3.new(torso.Size.X * 1.05, length, 0.12), CFrame.new(0, torso.Size.Y / 2 - length / 2, tz + 0.1) * CFrame.Angles(math.rad(6), 0, 0), color, mat or M.Fabric)
		return c
	end
	local function pauldrons(color, mat, size)
		for _, arm in ipairs({ la, ra }) do
			if arm then
				piece(f, arm, "Pauldron", size or Vector3.new(arm.Size.X * 1.5, 0.5, arm.Size.Z * 1.5), CFrame.new(0, arm.Size.Y / 2 - 0.15, 0), color, mat or M.Metal)
			end
		end
	end
	local function chest(color, mat)
		piece(f, torso, "Chest", Vector3.new(torso.Size.X * 1.04, torso.Size.Y * 0.8, 0.18), CFrame.new(0, 0.05, -tz - 0.06), color, mat or M.Metal)
	end
	local function crown(color, glow)
		local hs = head.Size
		for i = 0, 5 do
			local a = math.rad(i * 60)
			piece(f, head, "Crown", Vector3.new(0.22, 0.42, 0.22), CFrame.new(math.cos(a) * hs.X * 0.42, hs.Y * 0.62, math.sin(a) * hs.Z * 0.42), color, glow and M.Neon or M.Metal)
		end
		piece(f, head, "CrownBand", Vector3.new(hs.X * 0.95, 0.16, hs.Z * 0.95), CFrame.new(0, hs.Y * 0.45, 0), color, M.Metal)
	end
	local function aura(color)
		local pe = Instance.new("ParticleEmitter")
		pe.Color = ColorSequence.new(color)
		pe.LightEmission = 0.8
		pe.Transparency = NumberSequence.new(0.3, 1)
		pe.Size = NumberSequence.new(0.6, 0)
		pe.Rate = 18
		pe.Lifetime = NumberRange.new(0.8, 1.4)
		pe.Speed = NumberRange.new(1, 2)
		pe.SpreadAngle = Vector2.new(180, 180)
		pe.Parent = torso
		pe.Name = "VB_Aura"
		return pe
	end
	if id == "knight" then
		pauldrons(Color3.fromRGB(170, 175, 190))
		chest(Color3.fromRGB(150, 155, 170))
		cape(Color3.fromRGB(40, 70, 160), 3.2)
	elseif id == "shadow" then
		piece(f, head, "Hood", head.Size * Vector3.new(1.25, 1.2, 1.25), CFrame.new(0, 0.1, 0.12), Color3.fromRGB(22, 20, 26), M.Fabric)
		cape(Color3.fromRGB(20, 18, 24), 4.2)
	elseif id == "gunslinger" then
		piece(f, head, "Brim", Vector3.new(0.12, head.Size.X * 2.1, head.Size.Z * 2.1), CFrame.new(0, head.Size.Y * 0.42, 0) * CFrame.Angles(0, 0, math.rad(90)), Color3.fromRGB(80, 55, 35), M.Fabric, Enum.PartType.Cylinder)
		piece(f, head, "Crown", Vector3.new(head.Size.X * 0.9, 0.6, head.Size.Z * 0.9), CFrame.new(0, head.Size.Y * 0.7, 0), Color3.fromRGB(80, 55, 35), M.Fabric)
		cape(Color3.fromRGB(95, 70, 45), 4, M.Leather)
	elseif id == "bone" then
		pauldrons(Color3.fromRGB(225, 218, 195), M.SmoothPlastic)
		for i = 0, 2 do
			piece(f, torso, "Rib", Vector3.new(torso.Size.X * 0.9, 0.14, 0.12), CFrame.new(0, 0.45 - i * 0.35, -tz - 0.06), Color3.fromRGB(225, 218, 195))
		end
		crown(Color3.fromRGB(225, 218, 195))
		cape(Color3.fromRGB(90, 90, 95), 3.4)
	elseif id == "frost" then
		pauldrons(Color3.fromRGB(170, 225, 255), M.Ice)
		chest(Color3.fromRGB(190, 230, 255), M.Ice)
		cape(Color3.fromRGB(235, 245, 255), 3.6)
		aura(Color3.fromRGB(150, 230, 255)).Rate = 6
	elseif id == "ember" then
		pauldrons(Color3.fromRGB(120, 25, 15), M.Basalt)
		for _, arm in ipairs({ la, ra }) do
			if arm then
				local fire = Instance.new("Fire")
				fire.Size = 2
				fire.Heat = 3
				fire.Parent = arm
				fire.Name = "VB_Fire"
			end
		end
		cape(Color3.fromRGB(40, 15, 12), 3.6)
	elseif id == "royal" then
		cape(Color3.fromRGB(90, 30, 140), 3.8, M.Fabric)
		piece(f, torso, "Trim", Vector3.new(torso.Size.X * 1.08, 0.2, 0.16), CFrame.new(0, torso.Size.Y / 2 - 0.05, tz + 0.12), Color3.fromRGB(255, 200, 70), M.Metal)
		crown(Color3.fromRGB(255, 200, 70))
	elseif id == "mythic" then
		cape(Color3.fromRGB(255, 200, 70), 3.8, M.Metal)
		pauldrons(Color3.fromRGB(255, 215, 110))
		aura(Color3.fromRGB(255, 210, 90))
		crown(Color3.fromRGB(255, 230, 140), true)
	end
	f.Parent = char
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

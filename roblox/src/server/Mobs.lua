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

-- def: an Items.Enemies entry (or a custom table with the same fields)
function Mobs.buildBody(def, name, pos)
	local s = def.scale or 1
	local model = Instance.new("Model")
	model.Name = name
	local tr = def.ghost and 0.45 or 0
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
		bodyPart(model, "Abdomen", Vector3.new(2.6, 2, 2.8) * s, root.CFrame * CFrame.new(0, 0.4 * s, 2.6 * s), def.color:Lerp(Color3.new(0.4, 0, 0), 0.3), mat, tr)
		for i = 0, 3 do
			for _, side in ipairs({ -1, 1 }) do
				local z = (-1.2 + i * 0.8) * s
				bodyPart(model, "Leg", Vector3.new(0.25, 0.25, 3) * s,
					root.CFrame * CFrame.new(side * 1.9 * s, -0.4 * s, z) * CFrame.Angles(0, math.rad(90 * side), math.rad(35 * side)),
					def.color, mat, tr)
			end
		end
	else
		root.Size = Vector3.new(2, 2, 1) * s
		hip = 2 * s
		root.CFrame = CFrame.new(pos + Vector3.new(0, hip + root.Size.Y / 2, 0))
		root.Parent = model
		head = bodyPart(model, "Head", Vector3.new(1.3, 1.3, 1.3) * s, root.CFrame * CFrame.new(0, 1.65 * s, 0), def.color, mat, tr)
		bodyPart(model, "LeftArm", Vector3.new(0.8, 2, 0.8) * s, root.CFrame * CFrame.new(-1.4 * s, 0, 0), def.color, mat, tr)
		rightArm = bodyPart(model, "RightArm", Vector3.new(0.8, 2, 0.8) * s, root.CFrame * CFrame.new(1.4 * s, 0, 0), def.color, mat, tr)
		bodyPart(model, "LeftLeg", Vector3.new(0.9, 2, 0.9) * s, root.CFrame * CFrame.new(-0.5 * s, -2 * s, 0), def.color:Lerp(Color3.new(0, 0, 0), 0.25), mat, tr)
		bodyPart(model, "RightLeg", Vector3.new(0.9, 2, 0.9) * s, root.CFrame * CFrame.new(0.5 * s, -2 * s, 0), def.color:Lerp(Color3.new(0, 0, 0), 0.25), mat, tr)
		if def.boss then
			-- crown / horns
			bodyPart(model, "Crown", Vector3.new(1.5, 0.5, 1.5) * s, head.CFrame * CFrame.new(0, 0.85 * s, 0), Color3.fromRGB(255, 200, 60), Enum.Material.Neon)
		end
	end
	for _, side in ipairs({ -0.3, 0.3 }) do
		local eye = bodyPart(model, "Eye", Vector3.new(0.25, 0.25, 0.1) * s, head.CFrame * CFrame.new(side * s, 0.15 * s, -head.Size.Z / 2 - 0.02), def.eye, Enum.Material.Neon)
		weld(head, eye)
	end
	for _, p in ipairs(model:GetChildren()) do
		if p:IsA("BasePart") and p ~= root and p.Name ~= "Eye" then
			weld(root, p)
		end
	end
	if def.fire then
		local f = Instance.new("Fire")
		f.Size = 2 * s
		f.Heat = 3
		f.Color = Color3.fromRGB(255, 120, 40)
		f.Parent = root
	end
	if def.weapon and rightArm then
		Visuals.attach(Visuals.weapon(def.weapon, def.eye, s), rightArm, CFrame.new(0, -1 * s, 0))
	end
	local hum = Instance.new("Humanoid")
	hum.MaxHealth = def.hp
	hum.Health = def.hp
	hum.WalkSpeed = def.sp
	hum.RigType = Enum.HumanoidRigType.R15
	hum.RequiresNeck = false
	hum.HipHeight = hip
	hum.DisplayName = name
	hum.NameDisplayDistance = def.boss and 80 or 35
	hum.HealthDisplayDistance = def.boss and 80 or 35
	hum.HealthDisplayType = def.boss and Enum.HumanoidHealthDisplayType.AlwaysOn or Enum.HumanoidHealthDisplayType.DisplayWhenDamaged
	hum.BreakJointsOnDeath = false
	hum.Parent = model
	model.PrimaryPart = root
	return model, hum, root
end

function Mobs.spawn(D, typeName, pos)
	local def = Items.Enemies[typeName]
	local model, hum, root = Mobs.buildBody(def, typeName, pos)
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
						m.cd = def.boss and 1.8 or 2.1
						Ctx.projectile(D, mpos + Vector3.new(0, 1.5 * (def.scale or 1), 0), best, {
							damage = def.dm, src = m, speed = def.fire and 55 or 75,
							color = def.fire and Color3.fromRGB(255, 120, 30) or (def.boss and Color3.fromRGB(200, 90, 255) or Color3.fromRGB(230, 220, 190)),
							size = def.fire and 1.3 or 0.5,
						})
					end
				else
					m.hum:MoveTo(tpos)
					if bestD <= reach and m.cd <= 0 then
						m.cd = def.boss and 1.6 or 1.15
						Ctx.damage(best, def.dm, m)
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

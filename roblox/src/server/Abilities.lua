-- Runs the class abilities. Each ability in Items.Abilities has a "kind"; this module
-- knows how to do each kind (heal, buff, dash, area blast, shield...).
local Debris = game:GetService("Debris")
local TweenService = game:GetService("TweenService")

local Abilities = {}
local A -- context from Main: Session, stats, root, targetsFor, damage, rollDamage, Dungeons, strike, allies, Status, lineClear, bolt

function Abilities.init(ctx)
	A = ctx
end

local rayParams = RaycastParams.new()
rayParams.FilterType = Enum.RaycastFilterType.Exclude

local function ring(pos, radius, color, life)
	local p = Instance.new("Part")
	p.Anchored = true
	p.CanCollide = false
	p.CanQuery = false
	p.CanTouch = false
	p.Shape = Enum.PartType.Cylinder
	p.Material = Enum.Material.Neon
	p.Color = color
	p.Transparency = 0.4
	p.Size = Vector3.new(0.3, 2, 2)
	p.CFrame = CFrame.new(pos + Vector3.new(0, 0.3, 0)) * CFrame.Angles(0, 0, math.rad(90))
	p.Parent = workspace
	TweenService:Create(p, TweenInfo.new(life or 0.35), { Size = Vector3.new(0.3, radius * 2, radius * 2), Transparency = 1 }):Play()
	Debris:AddItem(p, (life or 0.35) + 0.1)
end

local function warn(pos, radius, color, dur)
	local p = Instance.new("Part")
	p.Anchored = true
	p.CanCollide = false
	p.CanQuery = false
	p.CanTouch = false
	p.Shape = Enum.PartType.Cylinder
	p.Material = Enum.Material.Neon
	p.Color = color
	p.Transparency = 0.6
	p.Size = Vector3.new(0.25, radius * 2, radius * 2)
	p.CFrame = CFrame.new(pos + Vector3.new(0, 0.25, 0)) * CFrame.Angles(0, 0, math.rad(90))
	p.Parent = workspace
	Debris:AddItem(p, dur)
end

local function sparkle(part, color, t)
	local sp = Instance.new("Sparkles")
	sp.SparkleColor = color
	sp.Parent = part
	Debris:AddItem(sp, t or 1.2)
end

local function boom(pos)
	local e = Instance.new("Explosion")
	e.Position = pos
	e.BlastRadius = 0
	e.BlastPressure = 0
	e.DestroyJointRadiusPercent = 0
	e.Parent = workspace
end

-- the effects an ability leaves on what it hits (see Status)
local function effects(ab)
	if ab.burn or ab.pois or ab.slow or ab.stun or ab.shock then
		return { burn = ab.burn, pois = ab.pois, slow = ab.slow, stun = ab.stun, shock = ab.shock }
	end
	return nil
end

local function effectColor(ab)
	return ab.drain and Color3.fromRGB(150, 60, 200) or (ab.stun and Color3.fromRGB(255, 225, 90)) or (ab.burn and Color3.fromRGB(255, 130, 40))
		or (ab.pois and Color3.fromRGB(150, 230, 60)) or ((ab.slow or ab.shock) and Color3.fromRGB(120, 200, 255)) or Color3.fromRGB(255, 150, 60)
end

local function hitArea(plr, D, center, radius, mult, ab, st)
	local total = 0
	local src = { kind = "player", plr = plr, name = plr.Name }
	local fx = effects(ab)
	for _, t in ipairs(A.targetsFor(plr, D)) do
		if (t.root.Position - center).Magnitude <= radius then
			local big = A.Status.big(t)
			local dmg, crit = A.rollDamage(st.dm * mult * (big and (ab.em or 1) or (ab.nm or 1)), st.crit)
			local dealt = A.damage(t, dmg, src, crit)
			total += dealt
			if dealt > 0 then
				if fx then
					A.Status.apply(t, fx, src, st.dm)
				end
				if ab.mark and big then
					A.xray(plr, ab.mark)
				end
			end
		end
	end
	return total
end

local function aimPoint(plr, dir, range)
	local ch = plr.Character
	local head = ch and ch:FindFirstChild("Head")
	rayParams.FilterDescendantsInstances = { ch }
	local res = workspace:Raycast(head.Position, dir * range, rayParams)
	local pos = res and res.Position or head.Position + dir * range
	-- drop the point to the floor
	local down = workspace:Raycast(pos + Vector3.new(0, 2, 0), Vector3.new(0, -40, 0), rayParams)
	return down and down.Position or pos
end

local function addBuff(plr, ab)
	local s = A.Session[plr]
	local _, hum = A.root(plr)
	if not (s and hum) then
		return
	end
	s.buffs = s.buffs or {}
	table.insert(s.buffs, { dmg = ab.dmg, def = ab.def, sp = ab.sp, as = ab.as, ls = ab.ls, ign = ab.ign, ven = ab.ven, untilT = os.clock() + ab.dur })
	hum.WalkSpeed = A.stats(plr).sp
	task.delay(ab.dur + 0.05, function()
		if hum.Parent and A.Session[plr] then
			hum.WalkSpeed = A.stats(plr).sp
		end
	end)
	local hrp = A.root(plr)
	if hrp then
		sparkle(hrp, ab.def and Color3.fromRGB(120, 180, 255) or (ab.ven and Color3.fromRGB(150, 230, 60)) or Color3.fromRGB(255, 120, 60), ab.dur)
	end
end

function Abilities.use(plr, ab, dir)
	local s = A.Session[plr]
	local D = A.Dungeons[s.dungeon]
	local hrp, hum = A.root(plr)
	if not (D and hrp and hum) then
		return
	end
	local st = A.stats(plr)
	local kind = ab.kind
	local cls = s.hunter and A.Items.Hunters[s.hunter] or A.Items.Classes[A.Profiles[plr].cls]
	local range = cls.melee and 45 or math.min(cls.rg, 90)

	-- heals also wash burn, poison and slow off. The Group version heals less at once, then keeps healing for 5 seconds.
	local function mend(m, mh, mhum)
		mhum.Health = math.min(mhum.MaxHealth, mhum.Health + mhum.MaxHealth * ab.pct)
		A.Status.cleanse(m)
		if ab.hot then
			for i = 1, 5 do
				task.delay(i, function()
					local ms = A.Session[m]
					if mhum.Parent and mhum.Health > 0 and ms and ms.inRaid then
						mhum.Health = math.min(mhum.MaxHealth, mhum.Health + mhum.MaxHealth * ab.hot / 5)
					end
				end)
			end
		end
		sparkle(mh, kind == "heal_self" and Color3.fromRGB(120, 255, 140) or Color3.fromRGB(255, 240, 150), ab.hot and 5 or nil)
	end
	if kind == "chain" then
		-- lightning: a full hit on the nearest enemy you are facing, then it splits between the ones near it
		local list = A.targetsFor(plr, D)
		local origin = hrp.Position
		local flat = Vector3.new(dir.X, 0, dir.Z)
		flat = flat.Magnitude > 0.01 and flat.Unit or hrp.CFrame.LookVector
		local first, firstD
		for _, t in ipairs(list) do
			local off = t.root.Position - origin
			local d = off.Magnitude
			if d <= 60 and t.hum.Health > 0 and (not firstD or d < firstD) then
				local side = Vector3.new(off.X, 0, off.Z)
				if (d < 6 or (side.Magnitude > 0.01 and side.Unit:Dot(flat) > 0.3)) and A.lineClear(origin, t.root.Position, { plr.Character, t.model }) then
					first, firstD = t, d
				end
			end
		end
		if not first then
			return false
		end
		local hit = { first }
		while #hit < ab.n do
			local cur = hit[#hit]
			local nx, nd
			for _, t in ipairs(list) do
				if t.hum.Health > 0 and not table.find(hit, t) then
					local d = (t.root.Position - cur.root.Position).Magnitude
					if d <= 26 and (not nd or d < nd) then
						nx, nd = t, d
					end
				end
			end
			if not nx then
				break
			end
			table.insert(hit, nx)
		end
		local src = { kind = "player", plr = plr, name = plr.Name }
		local fx = effects(ab) or {}
		fx.shock = true
		local prev, total = origin, 0
		for i, t in ipairs(hit) do
			local to = t.root.Position
			A.bolt(prev, to, Color3.fromRGB(130, 205, 255), 0.45)
			prev = to
			local big = A.Status.big(t)
			local dmg, crit = A.rollDamage(st.dm * ab.mult * (i > 1 and 0.6 or 1) * (big and (ab.em or 1) or (ab.nm or 1)), st.crit)
			local dealt = A.damage(t, dmg, src, crit)
			total += dealt
			if dealt > 0 then
				A.Status.apply(t, fx, src, st.dm)
				if ab.mark and big then
					A.xray(plr, ab.mark)
				end
			end
		end
		if ab.drain and hum.Parent then
			hum.Health = math.min(hum.MaxHealth, hum.Health + total * ab.drain)
		end
	elseif kind == "heal_self" then
		mend(plr, hrp, hum)
	elseif kind == "heal_team" then
		for _, m in ipairs(A.allies(plr, ab.radius)) do
			local mh, mhum = A.root(m)
			if mhum and mhum.Health > 0 then
				mend(m, mh, mhum)
			end
		end
		ring(hrp.Position - Vector3.new(0, 3, 0), ab.radius, Color3.fromRGB(255, 230, 140), 0.6)
	elseif kind == "buff" then
		if ab.cost then
			hum.Health = math.max(1, hum.Health - hum.MaxHealth * ab.cost)
		end
		for _, m in ipairs(ab.team and A.allies(plr, 40) or { plr }) do
			addBuff(m, ab)
		end
		if ab.team then
			ring(hrp.Position - Vector3.new(0, 3, 0), 40, Color3.fromRGB(255, 200, 90), 0.6)
		end
	elseif kind == "invis" then
		s.hiddenUntil = os.clock() + ab.dur
		addBuff(plr, { sp = ab.sp, dur = ab.dur })
		local saved = {}
		for _, part in ipairs(plr.Character:GetDescendants()) do
			if part:IsA("BasePart") and part.Name ~= "HumanoidRootPart" then
				saved[part] = part.Transparency
				part.Transparency = math.max(part.Transparency, 0.85)
			end
		end
		local smoke = Instance.new("Smoke")
		smoke.Color = Color3.fromRGB(60, 60, 70)
		smoke.Size = 3
		smoke.Parent = hrp
		Debris:AddItem(smoke, 1)
		task.delay(ab.dur, function()
			for part, tr in pairs(saved) do
				if part.Parent then
					part.Transparency = tr
				end
			end
		end)
	elseif kind == "xray" then
		A.xray(plr, ab.dur)
		sparkle(hrp, Color3.fromRGB(255, 60, 60), 1)
	elseif kind == "disguise" then
		A.disguise(plr, ab.dur)
	elseif kind == "nexthit" then
		s.nextHit, s.nextSt, s.nextAll, s.nextEm = ab.mult, effects(ab), ab.all, ab.em ~= nil
		sparkle(hrp, Color3.fromRGB(255, 60, 60), 2)
	elseif kind == "multishot" then
		local half = (ab.n - 1) / 2
		for i = 0, ab.n - 1 do
			A.strike(plr, CFrame.fromAxisAngle(Vector3.yAxis, math.rad((i - half) * (ab.spread or 0))) * dir, ab.mult, { ability = true, st = effects(ab), em = ab.em, nm = ab.nm, mark = ab.mark })
		end
	elseif kind == "aoe_aim" then
		local at = aimPoint(plr, dir, range)
		local color = effectColor(ab)
		local function go()
			if not (A.Session[plr] and A.Session[plr].inRaid) then
				return
			end
			boom(at)
			ring(at, ab.radius, color)
			local dealt = hitArea(plr, D, at, ab.radius, ab.mult, ab, A.stats(plr))
			if ab.drain and hum.Parent then
				hum.Health = math.min(hum.MaxHealth, hum.Health + dealt * ab.drain)
			end
		end
		if ab.delay then
			warn(at, ab.radius, color, ab.delay)
			task.delay(ab.delay, go)
		else
			go()
		end
	elseif kind == "aoe_self" then
		local at = hrp.Position - Vector3.new(0, 2.5, 0)
		ring(at, ab.radius, effectColor(ab))
		hitArea(plr, D, hrp.Position, ab.radius, ab.mult, ab, st)
	elseif kind == "dash" then
		local flat = Vector3.new(dir.X, 0, dir.Z)
		flat = flat.Magnitude > 0.01 and flat.Unit or hrp.CFrame.LookVector
		if ab.back then
			flat = -flat
		end
		rayParams.FilterDescendantsInstances = { plr.Character }
		local res = workspace:Raycast(hrp.Position, flat * ab.dist, rayParams)
		local dist = res and math.max(0, (res.Position - hrp.Position).Magnitude - 3) or ab.dist
		local dest = hrp.Position + flat * dist
		s.dashAt = os.clock() -- an attack straight out of a dash is a Dash Strike
		if ab.twin and ab.mult then
			-- Group version: also blasts the spot you left
			ring(hrp.Position - Vector3.new(0, 2.5, 0), ab.radius, Color3.fromRGB(255, 170, 80))
			hitArea(plr, D, hrp.Position, ab.radius, ab.mult * 0.8, ab, st)
		elseif ab.twin then
			ring(hrp.Position - Vector3.new(0, 2.5, 0), 8, Color3.fromRGB(180, 180, 255))
			hitArea(plr, D, hrp.Position, 8, 0.8, ab, st)
		end
		hrp.CFrame = CFrame.lookAt(dest, dest + (ab.back and -flat or flat))
		sparkle(hrp, Color3.fromRGB(180, 180, 255), 0.6)
		if ab.mult then
			ring(dest - Vector3.new(0, 2.5, 0), ab.radius, Color3.fromRGB(255, 170, 80))
			hitArea(plr, D, dest, ab.radius, ab.mult, ab, st)
		end
	elseif kind == "shield" then
		for _, m in ipairs(ab.team and A.allies(plr, 40) or { plr }) do
			local ms = A.Session[m]
			local mh, mhum = A.root(m)
			if ms and mhum then
				ms.shield = mhum.MaxHealth * ab.pct
				ms.shieldUntil = os.clock() + ab.dur
				local ff = Instance.new("ForceField")
				ff.Visible = true
				ff.Parent = m.Character
				Debris:AddItem(ff, ab.dur)
				_ = mh
			end
		end
		if ab.sp then
			addBuff(plr, { sp = ab.sp, dur = ab.dur })
		end
	end
	if ab.haste then
		addBuff(plr, { sp = 3, dur = ab.haste }) -- Hunt version of an ability that does no damage: a short burst of speed
	end
end

return Abilities

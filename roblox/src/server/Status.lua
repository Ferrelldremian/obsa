-- Burn, poison, slow, stun and shock on monsters, NPC adventurers and players, and the combos they set off.
--   burn    damage every half second for 3s
--   poison  damage every half second for 5s
--   slow    walks slower for about 3s
--   stun    can't move or hit for a moment (then immune to stuns for a couple of seconds)
--   shock   lightning: does nothing alone, but reacts with slow (Shatter) and burn (Overload)
-- Burn + poison on the same target sets off a Toxic Blast.
local Debris = game:GetService("Debris")
local TweenService = game:GetService("TweenService")

local Status = {}
local S -- context from Main: Items, Session, Profiles, Dungeons, stats, passives, targetsFor, raw, bolt, combat, msg, addXP, dirty
local active = {} -- targets that are burning or poisoned right now: [mob/bot table or Player] = target

function Status.init(ctx)
	S = ctx
end

local function alive(t)
	return t and t.hum and t.hum.Parent and t.hum.Health > 0 and t.root and t.root.Parent and not t.dead
end

-- players, NPC adventurers and bosses count as "big" targets for the Hunt version of an ability
function Status.big(t)
	return t.kind == "player" or t.kind == "bot" or t.boss == true
end

-- where a target keeps its effects: monsters and NPCs on their own table, players in their session
local function fxOf(t)
	if t.kind == "player" then
		local s = S.Session[t.plr]
		if not s then
			return nil
		end
		s.fx = s.fx or {}
		return s.fx, t.plr
	end
	t.fx = t.fx or {}
	return t.fx, t
end
Status.fx = fxOf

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

-- a little fire or green smoke on the target so everyone can see what it is suffering from
local function mark(t, name, color, life)
	if not (t.root and t.root.Parent) or t.root:FindFirstChild(name) then
		return
	end
	local e
	if name == "VBBurn" then
		e = Instance.new("Fire")
		e.Heat = 6
		e.Size = 4
		e.Color = color
		e.SecondaryColor = Color3.fromRGB(255, 220, 120)
	else
		e = Instance.new("Sparkles")
		e.SparkleColor = color
	end
	e.Name = name
	e.Parent = t.root
	Debris:AddItem(e, life)
end

function Status.stunned(t)
	if t.kind == "player" then
		local s = S.Session[t.plr]
		return s ~= nil and (s.stunUntil or 0) > os.clock()
	end
	return (t.stunUntil or 0) > os.clock()
end

function Status.slow(t, amount)
	local fx = fxOf(t)
	if not fx or not alive(t) then
		return
	end
	local now = os.clock()
	if t.kind == "player" then
		local plr = t.plr
		local s = S.Session[plr]
		s.buffs = s.buffs or {}
		table.insert(s.buffs, { sp = -6 * amount, untilT = now + 3 })
		fx.slowUntil = now + 3
		if (s.stunUntil or 0) <= now then
			t.hum.WalkSpeed = S.stats(plr).sp
		end
		task.delay(3.05, function()
			local s2 = S.Session[plr]
			if t.hum.Parent and s2 and s2.inRaid and (s2.stunUntil or 0) <= os.clock() then
				t.hum.WalkSpeed = S.stats(plr).sp
			end
		end)
		return
	end
	t.baseSpeed = t.baseSpeed or t.hum.WalkSpeed
	t.hum.WalkSpeed = t.baseSpeed * (1 - amount)
	fx.slowUntil = now + 3.5
	task.delay(3.5, function()
		if t.hum and t.hum.Parent and t.baseSpeed and (fx.slowUntil or 0) <= os.clock() + 0.1 then
			t.hum.WalkSpeed = t.baseSpeed
		end
	end)
end

-- returns how long the stun lasts (0 if the target shrugged it off)
function Status.stun(t, dur, force)
	local fx = fxOf(t)
	if not fx or not alive(t) then
		return 0
	end
	local now = os.clock()
	if not force and (fx.immUntil or 0) > now then
		return 0
	end
	if t.boss then
		dur = dur * 0.5
	end
	if t.kind == "player" then
		local plr = t.plr
		local s = S.Session[plr]
		dur = math.min(dur, 1.2)
		s.stunUntil = now + dur
		t.hum.WalkSpeed = 0
		S.combat(plr, "stun")
		task.delay(dur + 0.03, function()
			local s2 = S.Session[plr]
			if t.hum.Parent and s2 and (s2.stunUntil or 0) <= os.clock() then
				t.hum.WalkSpeed = S.stats(plr).sp
			end
		end)
	else
		t.stunUntil = math.max(t.stunUntil or 0, now + dur)
		if t.model then
			t.model:SetAttribute("Stun", now + dur)
		end
		if t.kind == "bot" then
			t.hum:MoveTo(t.root.Position)
		end
	end
	fx.immUntil = now + dur + 2.5
	fx.crushed = nil
	return dur
end

-- a combo landed: tell the player, and the first time ever it is learned for good and pays experience
function Status.combo(plr, id)
	local p = S.Profiles[plr]
	local c = S.Items.Combos[id]
	if not (p and c) then
		return
	end
	S.combat(plr, "combo", c.name)
	p.combos = p.combos or {}
	if not p.combos[id] then
		p.combos[id] = true
		S.dirty(plr)
		S.msg(plr, "COMBO LEARNED: " .. c.name .. ". " .. c.info .. " (+" .. S.Items.COMBO_XP .. " XP)")
		S.addXP(plr, S.Items.COMBO_XP)
	end
end

local function setDot(t, fx, key, kind, dps, dur, src)
	local now = os.clock()
	local dpsKey, untilKey = kind .. "Dps", kind .. "Until"
	local fresh = (fx[untilKey] or 0) <= now
	fx[dpsKey] = math.max(fresh and 0 or (fx[dpsKey] or 0), dps)
	fx[untilKey] = now + dur
	fx[kind .. "Src"] = src
	active[key] = t
	if kind == "burn" then
		mark(t, "VBBurn", Color3.fromRGB(255, 120, 30), dur)
	else
		mark(t, "VBPoison", Color3.fromRGB(140, 230, 60), dur)
	end
	if fresh and t.kind == "player" then
		S.combat(t.plr, kind)
	end
end

-- st = { burn = n, pois = n, slow = fraction, stun = seconds, shock = true, flat = true }
-- burn and pois are multiples of the attacker's damage per second, unless flat is set (then they are damage per second).
-- src = { kind = "player", plr = ... } when a player did it (combos then count for that player), or a monster / NPC.
function Status.apply(t, st, src, power)
	if not st or not alive(t) then
		return
	end
	local fx, key = fxOf(t)
	if not fx then
		return
	end
	power = power or 0
	local now = os.clock()
	local plr = (src and src.kind == "player") and src.plr or nil
	local cp = 1
	if plr and S.Profiles[plr] then
		cp = 1 + (S.passives(plr).combo or 0)
	end
	if (st.burn or 0) > 0 then
		setDot(t, fx, key, "burn", st.flat and st.burn or power * 0.35 * st.burn, 3, src)
	end
	if (st.pois or 0) > 0 then
		setDot(t, fx, key, "pois", st.flat and st.pois or power * 0.22 * st.pois, 5, src)
	end
	if (st.slow or 0) > 0 then
		Status.slow(t, st.slow)
	end
	if (st.stun or 0) > 0 then
		Status.stun(t, st.stun)
	end
	-- Toxic Blast: burn and poison together
	if (fx.burnUntil or 0) > now and (fx.poisUntil or 0) > now and (fx.toxicT or 0) < now then
		fx.toxicT = now + 3
		local left = fx.burnDps * (fx.burnUntil - now) + fx.poisDps * (fx.poisUntil - now)
		fx.burnUntil, fx.poisUntil = 0, 0
		ring(t.root.Position - Vector3.new(0, 2.5, 0), 11, Color3.fromRGB(160, 230, 50), 0.45)
		if plr and S.Session[plr] then
			local d = (left * 0.6 + power * 0.9) * cp
			local D = S.Dungeons[S.Session[plr].dungeon]
			Status.combo(plr, "toxic")
			if D then
				local centre = t.root.Position
				for _, o in ipairs(S.targetsFor(plr, D)) do
					if alive(o) and (o.root.Position - centre).Magnitude <= 11 then
						S.raw(o, o.root == t.root and d or d * 0.6, src)
					end
				end
			end
		elseif t.kind == "player" then
			S.combat(t.plr, "toxic")
			S.raw(t, t.hum.MaxHealth * 0.12, src)
		end
	end
	if st.shock and alive(t) then
		if (fx.slowUntil or 0) > now and (fx.shatterT or 0) < now and plr then
			-- Shatter: lightning on something slowed
			fx.shatterT, fx.slowUntil = now + 4, 0
			Status.stun(t, 1.5, true)
			Status.combo(plr, "shatter")
			ring(t.root.Position - Vector3.new(0, 2.5, 0), 7, Color3.fromRGB(180, 230, 255), 0.4)
			S.raw(t, power * cp, src)
		elseif (fx.burnUntil or 0) > now and (fx.overT or 0) < now and plr and S.Session[plr] then
			-- Overload: lightning on something burning jumps to three more and spreads the fire
			fx.overT = now + 1.5
			Status.combo(plr, "overload")
			local D = S.Dungeons[S.Session[plr].dungeon]
			local n = 0
			if D then
				local from = t.root.Position
				for _, o in ipairs(S.targetsFor(plr, D)) do
					if n < 3 and o.root ~= t.root and alive(o) and (o.root.Position - from).Magnitude <= 24 then
						n = n + 1
						S.bolt(from, o.root.Position, Color3.fromRGB(120, 200, 255), 0.35)
						local ofx, okey = fxOf(o)
						if ofx then
							setDot(o, ofx, okey, "burn", fx.burnDps, 3, src)
						end
						S.raw(o, power * 0.6 * cp, src)
					end
				end
			end
			if n == 0 then
				S.raw(t, power * 0.5 * cp, src)
			end
		end
	end
end

-- a monster or NPC hit a player: values are damage per second, seconds and fractions as given
function Status.afflict(t, st, src)
	st.flat = true
	Status.apply(t, st, src, 0)
end

-- healing and potions wash burn, poison and slow off a player
function Status.cleanse(plr)
	local s = S.Session[plr]
	if s and s.fx then
		s.fx.burnUntil, s.fx.poisUntil, s.fx.slowUntil = 0, 0, 0
	end
end

-- entering or leaving a run starts you clean
function Status.reset(plr)
	local s = S.Session[plr]
	if s then
		s.fx, s.stunUntil = {}, 0
	end
	active[plr] = nil
end

-- burn and poison tick twice a second
local acc = 0
function Status.step(dt)
	acc = acc + dt
	if acc < 0.5 then
		return
	end
	local span = acc
	acc = 0
	local now = os.clock()
	for key, t in pairs(active) do
		local fx
		if t.kind == "player" then
			fx = S.Session[t.plr] and S.Session[t.plr].fx
		else
			fx = t.fx
		end
		local on = false
		if fx and alive(t) then
			if (fx.burnUntil or 0) > now then
				on = true
				S.raw(t, fx.burnDps * span, fx.burnSrc)
			end
			if alive(t) and (fx.poisUntil or 0) > now then
				on = true
				S.raw(t, fx.poisDps * span, fx.poisSrc)
			end
		end
		if not on then
			active[key] = nil
		end
	end
end

return Status

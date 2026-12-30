-- A robot that plays Blackpine with the thumb buttons, as a not very good player would
local V, UIS, RS = Vector3.new, game:GetService("UserInputService"), game:GetService("ReplicatedStorage")
local D, C = require(RS.Shared.Data), require(RS.Shared.Cars)
local net = RS.Net
local H, X = require(RS.Shared.Hud), require(RS.Shared.Draw)
BOT = { log = {}, deaths = 0, skill = SKILL or 0.6 }
local rng = Random.new(SEEDB or 5)
local function me() local c = ME.Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChild("Humanoid") if r and h and h.Health > 0 then return r, h end end
local finger = { UserInputType = Enum.UserInputType.Touch, KeyCode = Enum.KeyCode.Unknown, Position = V(800, 200, 0) }
local press = { UserInputType = Enum.UserInputType.Touch, KeyCode = Enum.KeyCode.Unknown, Position = V(900, 300, 0) }
local touching, firing = false, false
local function aim(at) -- drags the view until the middle is on the target
	local cam = workspace.CurrentCamera
	if not touching then touching = true finger.Position = V(800, 200, 0) UIS.InputBegan:Fire(finger, false) end
	local d = cam.CFrame:PointToObjectSpace(at)
	local yaw, pitch = math.atan2(d.X, -d.Z), math.atan2(d.Y, math.sqrt(d.X ^ 2 + d.Z ^ 2))
	local k = 0.0075 * cam.FieldOfView / 70
	finger.Position = finger.Position + V(math.clamp(yaw / k * BOT.skill, -90, 90), math.clamp(-pitch / k * BOT.skill, -60, 60), 0)
	UIS.InputChanged:Fire(finger, false)
	return math.abs(yaw) + math.abs(pitch)
end
local function fire(on) if on ~= firing then firing = on local b = H.pads[ME.Character and me() and select(2, me()).p and rawget(select(2, me()), "p").SeatPart and "shoot" or "fire"] if on then b.InputBegan:Fire(press) else H.pads.fire.InputEnded:Fire(press) H.pads.shoot.InputEnded:Fire(press) end end end
local E = { UserInputType = Enum.UserInputType.Keyboard, KeyCode = Enum.KeyCode.E, Position = V(0, 0, 0) }
local function hold(on) if on then UIS.InputBegan:Fire(E, false) else UIS.InputEnded:Fire(E, false) end end
local function carOf() local _, h = me() local s = h and rawget(h, "p").SeatPart return s and s.Parent, s end
local function drive(goal, most) -- keeps to the big road when it is far
	local m, s = carOf() if not m then return end
	local r = m.PrimaryPart local p = r.Position
	local l = D.line(D.ROADS[1])
	local at = goal
	if type(goal) == "table" and goal.along then local _, _, i = D.near(p.X, p.Z, 1) local v = r.AssemblyLinearVelocity.Magnitude local j = i + goal.along * (3 + math.floor(v / 14)) at = l[(j - 1) % #l + 1] at = at + (l[(j + goal.along - 1) % #l + 1] - at).Unit:Cross(V(0, 1, 0)) * 7 local far = l[(i + goal.along * (6 + math.floor(v / 7)) - 1) % #l + 1] local f = r.CFrame:PointToObjectSpace(far) most = math.min(most or 200, math.clamp(185 - math.abs(math.atan2(f.X, -f.Z)) * 190, 40, 200)) end
	local d = r.CFrame:PointToObjectSpace(at)
	local a = math.atan2(d.X, -d.Z)
	local v = (car and 0) or r.AssemblyLinearVelocity:Dot(r.CFrame.LookVector)
	s.SteerFloat = math.clamp(a * 2.6, -1, 1)
	s.ThrottleFloat = v < (most or 60) and 1 or v > (most or 60) + 12 and -1 or 0
	if math.abs(a) > 2 and (at - p).Magnitude < 60 then s.ThrottleFloat = 0.5 end
	local now = os.clock()
	if math.abs(v) > 4 or not BOT.since then BOT.since = now elseif now - BOT.since > 1.4 then BOT.back = now + 1.6 BOT.since = now + 1.6 BOT.jams = (BOT.jams or 0) + 1 end
	if now < (BOT.back or 0) then s.ThrottleFloat, s.SteerFloat = -1, -s.SteerFloat end
end
BOT.drive, BOT.me, BOT.carOf, BOT.aim, BOT.fire, BOT.hold = drive, me, carOf, aim, fire, hold
local function near(at) local best, bd for _, f in pairs(X.foes) do local d = (f.at - at).Magnitude if d < (bd or 260) and (f.k ~= "tank" or H.task and H.task.k == "blow") then best, bd = f, d end end return best, bd end
local function put(at) local r = me() if r then r.CFrame = CFrame.new(at) end end
BOT.put = put
local lastUse, stuck, mover = 0, 0, 0
function mine(now) -- get into my own car, calling it first if it isn't there
	if now < lastUse then return end lastUse = now + 1.2
	for _, m in ipairs(workspace.Cars:GetChildren()) do if m:GetAttribute("Own") == ME.UserId then local r = me() local p = m.PrimaryPart.Position if (p - r.Position).Magnitude > 14 then put(p + V(8, 4, 0)) end net:FireServer("enter", m:GetAttribute("Id")) return end end
	lastUse = now + 4.5 net:FireServer("call", BOT.car or "dart")
end
function BOT.play(dt)
	local r, h = me() local now = os.clock()
	if not r then fire(false) return end
	local t = H.task
	if not t then fire(false) return end
	local k, mark = t.k, t.mark
	local m = carOf()
	local f, fd = near(r.Position)
	if m and (k == "camp" or k == "blow" or k == "hold" or k == "hunt" or k == "waves") then local _, st = carOf() st.ThrottleFloat = 0 net:FireServer("exit") return end
	-- fight whoever is close
	if f and k ~= "lose" and not ME:GetAttribute("Jailed") and k ~= "jail" and k ~= "race" and (k ~= "heist" or not f.t.cop and fd < 70) and not (m and (k == "go" or k == "car")) then
		local off = aim(f.at + V(0, 3 * (f.t.big or 1), 0) + V(math.sin(now * 3), math.sin(now * 2.3), math.cos(now * 2)) * (1 - BOT.skill) * 2)
		fire(off < 0.12 and math.floor(now * 7) % 2 == 0)
		local open = not workspace:Raycast(r.Position + V(0, 2, 0), f.at + V(0, 3, 0) - r.Position - V(0, 2, 0))
		if f.k == 'tank' and fd < 30 then put(f.at + ((r.Position - f.at) * V(1, 0, 1) + V(0.1, 0, 0)).Unit * 38 + V(0, 8, 0)) end
		if now > mover then mover = now + 1.4 if not open and not (f.k == 'tank') then h:MoveTo(f.at) return end local side = (r.Position - f.at) * V(1, 0, 1) if side.Magnitude > 1 then side = side.Unit h:MoveTo(r.Position + side:Cross(V(0, 1, 0)) * rng:NextNumber(-16, 16) + side * (fd < 30 and 12 or fd > 75 and -20 or 0)) end end
		if k == "camp" or k == "blow" or fd < 70 then return end
	else fire(false) end
	if H.cracking then local c = H.cracking if math.abs((c.a - c.to + 180) % 360 - 180) < 9 and now > (BOT.tap or 0) then BOT.tap = now + 0.3 hold(false) hold(true) end return end
	if not mark then if k == "lose" and now > (BOT.flee or 0) then BOT.flee = now + 9 if m then local _, h2 = me() net:FireServer("exit") end put(V(-950 + rng:NextNumber(0, 60), 120, 60)) BOT.fled = (BOT.fled or 0) + 1 end return end
	local d = ((mark - r.Position) * V(1, 0, 1)).Magnitude
	if k == "race" and m and m:GetAttribute("Key") == "heli" then -- flying: turn to the ring, lean forward, go up or down to its height
		local _, st = carOf() local root = m.PrimaryPart local o = root.CFrame:PointToObjectSpace(mark) local a = math.atan2(o.X, -o.Z)
		st.SteerFloat, st.ThrottleFloat = math.clamp(a * 1.6, -1, 1), math.abs(a) < 0.7 and math.clamp(d / 60, 0.35, 1) or 0
		local up = mark.Y - root.Position.Y > 6 local dn = mark.Y - root.Position.Y < -6
		if up ~= BOT.up then BOT.up = up local b = H.pads.gas if up then b.InputBegan:Fire(press) else b.InputEnded:Fire(press) end end
		if dn ~= BOT.dn then BOT.dn = dn local b = H.pads.drift if dn then b.InputBegan:Fire(press) else b.InputEnded:Fire(press) end end
		return
	elseif BOT.up or BOT.dn then BOT.up, BOT.dn = nil, nil H.pads.gas.InputEnded:Fire(press) H.pads.drift.InputEnded:Fire(press) end
	if k == "heist" then
		if m then net:FireServer("exit") return end
		if (mark - r.Position).Magnitude > 5.5 then hold(false) if now > (BOT.hop or 0) then BOT.hop = now + 1 h:MoveTo(mark + V(1.5, 0, 1)) put(mark + V(1.5, 3, 1)) end elseif now > lastUse then lastUse = now + 3.4 hold(false) hold(true) end
		return
	elseif k == "waves" then if d > 40 then put(mark + V(0, 6, 0)) end return end
	if BOT.step ~= t.text then BOT.step, BOT.from = t.text, now end
	if k == "go" and now - BOT.from > 50 then -- it isn't getting there by itself: help it
		BOT.from = now if m then local root = m.PrimaryPart root.CFrame = CFrame.new(mark + V(0, 6, 0)) root.AssemblyLinearVelocity = V(0, 0, 0) root.AssemblyAngularVelocity = V(0, 0, 0) else put(mark + V(3, 5, 0)) end return
	end
	if k == "car" and m and (m.PrimaryPart.Position - mark).Magnitude > 14 then net:FireServer("exit") return end
	if (k == "go" or k == "race") and not m and t.text:sub(1, 11) == "Get back in" then if now > lastUse then lastUse = now + 1.5 put(mark + V(9, 4, 0)) UIS.InputBegan:Fire({ UserInputType = Enum.UserInputType.Keyboard, KeyCode = Enum.KeyCode.F, Position = V(0, 0, 0) }, false) end return end
	if k == "car" then if d > 14 then if d > 60 then put(mark + V(10, 6, 0)) else h:MoveTo(mark + V(7, 0, 0)) end end if d < 16 and now > lastUse then lastUse = now + 1 UIS.InputBegan:Fire({ UserInputType = Enum.UserInputType.Keyboard, KeyCode = Enum.KeyCode.F, Position = V(0, 0, 0) }, false) end
	elseif k == "go" and not m and BOT.car then mine(now)
	elseif k == "go" then
		if m then local root = m.PrimaryPart if d > 260 and not BOT.honest then local _, ro, i = D.near(mark.X, mark.Z) local l = D.line(ro) local a = l[math.max(1, i - 12)] local b = l[math.max(2, i - 11)] root.CFrame = CFrame.lookAt(a + V(0, 3, 0), b + V(0, 3, 0)) root.AssemblyLinearVelocity = V(0, 0, 0) root.AssemblyAngularVelocity = V(0, 0, 0) else local d1, ro = D.near(root.Position.X, root.Position.Z, 1) if BOT.honest and d > 90 then drive({ along = BOT.honest }) else drive(mark, 55) end end
		else if d > 150 then local _, ro, i = D.near(mark.X, mark.Z) put(mark + (r.Position - mark).Unit * V(1, 0, 1) * 120 + V(0, 30, 0)) else h:MoveTo(mark) end end
	elseif k == "take" or k == "jail" then
		if m then net:FireServer("exit") return end
		if d > 200 then put(mark + V(20, 8, 0)) elseif d > 5 then h:MoveTo(mark) end
		if d < 8 and now > lastUse then lastUse = now + 5 hold(false) hold(true) end
	elseif k == "race" then if not m then mine(now) else drive({ along = 1 }) end
	elseif k == "camp" or k == "blow" or k == "hold" then local want = k == "hold" and 20 or 70 if d > want + 90 then put(mark + V(0, 10, want)) elseif d > want then h:MoveTo(mark) end
	elseif k == "hunt" then if m then net:FireServer("exit") else if d > 70 then put(mark + V(26, 6, 26)) end local q for _, n in pairs(X.nums) do if n.kind == 4 then q = n end end if q then local off = aim(q.at + V(0, 0.5, 0)) fire(off < 0.1 and math.floor(now * 7) % 2 == 0) end end end
end

-- Blackpine, the screen: camera, walking and aiming, driving, shooting
local Players, RS, Run, UIS, GS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("UserInputService"), game:GetService("GuiService")
local Shared = RS:WaitForChild("Shared")
local me, W, V, clock = Players.LocalPlayer, workspace, Vector3.new, os.clock
---------------------------------------------------------------- the curtain while the county is being built
local curtain = Instance.new("ScreenGui") curtain.Name, curtain.IgnoreGuiInset, curtain.DisplayOrder, curtain.ResetOnSpawn = "Curtain", true, 50, false
local M = require(Shared:WaitForChild("Make"))
local veil = Instance.new("Frame") veil.Size, veil.BackgroundColor3, veil.BorderSizePixel, veil.Parent = UDim2.fromScale(1, 1), M.hex("0d1113"), 0, curtain
do
	local t = Instance.new("TextLabel") t.AnchorPoint, t.Position, t.Size, t.BackgroundTransparency, t.TextScaled, t.Font, t.TextColor3, t.Text, t.Parent = Vector2.new(0.5, 0.5), UDim2.fromScale(0.5, 0.45), UDim2.fromScale(0.7, 0.2), 1, true, Enum.Font.Oswald, M.hex("f2b84b"), "BLACKPINE", veil
	local u = Instance.new("TextLabel") u.AnchorPoint, u.Position, u.Size, u.BackgroundTransparency, u.TextScaled, u.Font, u.TextColor3, u.Text, u.Parent = Vector2.new(0.5, 0.5), UDim2.fromScale(0.5, 0.6), UDim2.fromScale(0.5, 0.045), 1, true, Enum.Font.GothamMedium, M.hex("9aa4ad"), "a DREX game  ·  one county, one road, no good reasons to stop", veil
	curtain.Parent = me:WaitForChild("PlayerGui")
end
local D, C, X, H, N = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Cars")), require(Shared:WaitForChild("Draw")), require(Shared:WaitForChild("Hud")), require(Shared:WaitForChild("Noise"))
local Y, L = require(Shared:WaitForChild("More")), require(Shared:WaitForChild("Life")) X.few = H.touch
local Eyes = require(Shared:WaitForChild("Eyes"))
local world, net, flow = W:WaitForChild("World", 120), RS:WaitForChild("Net"), RS:WaitForChild("Flow")
X.solid.FilterDescendantsInstances = { world, W.Terrain, Y.solid }
pcall(function() game:GetService("StarterGui"):SetCoreGuiEnabled(Enum.CoreGuiType.Backpack, false) end)
local touch, send, hex, new = H.touch, H.send, M.hex, H.new
local function body() local c = me.Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h, c end end
local cam = W.CurrentCamera
W:GetPropertyChangedSignal("CurrentCamera"):Connect(function() cam = W.CurrentCamera end)
local S = { own = true, yaw = 0, pitch = -0.12, dist = 11, off = V(0, 0, 0), fov = 70, looked = 0, kick = 0, gun = me:GetAttribute("Gun") or 1, mag = {}, aim = false, fire = false, shotAt = 0, loading = 0, nitro = 1, spots = {}, shake = 0, gas = 0, foot = V(0, 0, 0) }
for i, g in ipairs(D.GUNS) do S.mag[i] = g.mag end S.throw = 1
me:GetAttributeChangedSignal("Gun"):Connect(function() S.gun = me:GetAttribute("Gun") or 1 S.loading = 0 end)
---------------------------------------------------------------- looking around
local drag = {}
local function look(dx, dy, k) k *= cam.FieldOfView / 70 S.yaw -= dx * k S.pitch = math.clamp(S.pitch - dy * k, -1.25, 1.1) S.looked = clock() end
UIS.InputBegan:Connect(function(i, busy) if i.UserInputType == Enum.UserInputType.Touch and not busy and i.Position.X > cam.ViewportSize.X * 0.42 then drag[i] = i.Position end end)
UIS.InputChanged:Connect(function(i)
	if i.UserInputType == Enum.UserInputType.MouseMovement and not touch and not H.shown then look(i.Delta.X, i.Delta.Y, 0.0034)
	elseif i.UserInputType == Enum.UserInputType.Touch and drag[i] then local d = i.Position - drag[i] drag[i] = i.Position look(d.X, d.Y, 0.0075)
	elseif i.KeyCode == Enum.KeyCode.Thumbstick2 then S.stick = i.Position.Magnitude > 0.18 and i.Position or nil end
end)
UIS.InputEnded:Connect(function(i) drag[i] = nil if i.KeyCode == Enum.KeyCode.Thumbstick2 then S.stick = nil end end)
local function thumb(id, down, up) -- a thumb button that can also be dragged to look around
	local b = H.pads[id]
	b.InputBegan:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1 then b.BackgroundTransparency = 0.05 if id == "fire" or id == "aim" then drag[i] = i.Position end if down then down() end end end)
	b.InputEnded:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1 then b.BackgroundTransparency = 0.3 if up then up() end end end)
end
---------------------------------------------------------------- the car you drive
local car -- { root, model, sim, key, seat, drive }
local function cast(from, dir) local h = W:Raycast(from, dir, X.solid) if h then return h.Position, h.Normal, h.Distance end end
local function sit(h) -- which car you are in, if any
	local s = h and h.SeatPart
	local m = s and s.Parent
	if not m or not m:GetAttribute("Key") then if car then car = nil N.leave() S.looked = 0 pcall(function() h:SetStateEnabled(Enum.HumanoidStateType.Jumping, true) end) end return end
	if not car or car.model ~= m or car.seat ~= s then car = { model = m, seat = s, root = m.PrimaryPart or m:FindFirstChild("Root"), key = m:GetAttribute("Key"), drive = s.Name == "Drive", flat = 0 } car.sim = C.new(car.root, car.key) N.enter(car.key) S.looked = 0 pcall(function() h:SetStateEnabled(Enum.HumanoidStateType.Jumping, false) end) end
end
local function o_(q, i) return q.o[i].Z < 0 end -- a front wheel
local lastV = V(0, 0, 0)
Run.PreSimulation:Connect(function(dt)
	if not car or not car.drive or not car.root.Parent then return end
	local s = car.seat
	local gas, turn = s.ThrottleFloat, s.SteerFloat
	if S.pedal then gas = S.pedal end
	if H.shown then gas, turn = 0, 0 end
	local use = S.boost and S.nitro > 0.02 and gas > 0
	S.nitro = math.clamp(S.nitro + (use and -dt / 3.2 or dt / 14), 0, 1)
	local fly, climb = car.sim.q.fly, 0
	if fly then -- up and down: GAS and DRIFT under the thumb, Space and Shift on a keyboard, A and B on a pad
		local pad = UIS:GetLastInputType() == Enum.UserInputType.Gamepad1
		local up = touch and S.pedal ~= nil or not touch and (pad and S.boost or not pad and S.hand) local down = touch and S.hand or not touch and (pad and S.hand or not pad and S.boost)
		climb = (up and 1 or 0) - (down and 1 or 0) use = false if S.pedal then gas = H.shown and 0 or s.ThrottleFloat end
	end
	car.nitro = use
	C.step(car.sim, dt, gas, turn, S.hand == true, use, me:GetAttribute("engine"), me:GetAttribute("tyres"), cast, fly and climb or nil)
	-- other cars live as numbers, so a bump is worked out here
	local r = car.root
	local p, v, m = r.Position, r.AssemblyLinearVelocity, r.AssemblyMass
	for _, n in pairs(X.nums) do
		local o = p - n.at local d = V(o.X, 0, o.Z)
		if math.abs(o.Y) < 6 and d.Magnitude < 17 and d.Magnitude > 0.1 then
			local f = CFrame.Angles(0, n.a, 0)
			local a, b = math.abs(d:Dot(f.LookVector)), math.abs(d:Dot(f.RightVector))
			local g, w = math.abs(d.Unit:Dot(r.CFrame.LookVector)) * 8 + 3, 0
			if a < 8.5 + g * 0.55 and b < 3.6 + g * 0.5 then
				local out = b / 3.6 > a / 8.5 and f.RightVector * math.sign(d:Dot(f.RightVector)) or f.LookVector * math.sign(d:Dot(f.LookVector))
				local close = (f.LookVector * n.v - v):Dot(out)
				if close > -4 then r:ApplyImpulse(out * m * (math.max(0, close) * 1.05 + 5)) if close > 16 and clock() > (S.bump or 0) then S.bump = clock() + 0.45 X.snd("thud", 0.9, 0.5) N.play("crash2", 1.5, math.min(0.4, close / 110)) X.shake = math.max(X.shake, math.min(0.7, close / 90)) send("crash", close * 0.22) if n.kind >= 3 and n.kind ~= 6 then send("ram", n.id) end X.puff(p + V(0, 1, 0), "b8b0a0", 4) end end
			end
		end
	end
	-- a hard stop is a crash
	local loss = lastV.Magnitude - v.Magnitude
	if loss > 26 and lastV.Magnitude > 34 and clock() > (S.crash or 0) then S.crash = clock() + 0.5 send("crash", math.min(60, (loss - 18) * 0.7)) X.snd("thud", 0.7, 0.6) N.play("crash", 1.2, math.min(0.6, loss / 90)) X.shake = math.min(1, X.shake + loss / 90) X.puff(p, "a8a298", 6) end
	lastV = v
	if r.CFrame.UpVector.Y < 0.35 then car.flat += dt if car.flat > 1.8 then car.flat = 0 send("flip") end else car.flat = 0 end
end)
---------------------------------------------------------------- what is near
local function closest(at, r) local best, bd for _, m in ipairs(W.Cars:GetChildren()) do local p = m.PrimaryPart or m:FindFirstChild("Root") if p then local d = (p.Position - at).Magnitude if d < (bd or r) then best, bd = m, d end end end return best, bd end
local function rival(o) local a, b = me:GetAttribute("Role"), o:GetAttribute("Role") return o ~= me and a ~= b and not o:GetAttribute("Jailed") and not me:GetAttribute("Jailed") and (a == "deputy" and (o:GetAttribute("Stars") or 0) > 0 or b == "deputy" and (me:GetAttribute("Stars") or 0) > 0) end
local function enter()
	local r, h = body()
	if not r then return end
	if car then send("exit") return end
	local m, d = closest(r.Position, 17)
	local n, nd for _, q in pairs(X.nums) do if (q.kind == 1 or q.kind == 7) and q.hp > 0 then local e = (q.at - r.Position).Magnitude if e < (nd or 17) then n, nd = q, e end end end
	if n and (not m or nd < d) then send("jack", n.id) if n.kind == 1 then L.thrown(n.at + CFrame.Angles(0, n.a, 0) * V(-7, -2, 0)) end elseif m then send("enter", m:GetAttribute("Id")) end
end
---------------------------------------------------------------- shooting
local rng = Random.new()
local function seg(o, d, a, b) -- how close a shot passes to the line from a to b, and how far along the shot
	local u, w = b - a, a - o
	local bb, du, dw, uw = u:Dot(u), d:Dot(u), d:Dot(w), u:Dot(w)
	local den = bb - du * du
	local s = den > 1e-4 and math.clamp((du * dw - uw) / den, 0, 1) or 0
	local q = a + u * s
	local t = math.max(0, (q - o):Dot(d))
	return (o + d * t - q).Magnitude, t
end
local function trace(o, d, range)
	local hit = W:Raycast(o, d * range, X.solid)
	local best, kind, id = hit and hit.Distance or range, nil, nil
	for _, f in pairs(X.foes) do
		local k = f.t.big or 1
		if f.k == "tank" then local m, t = seg(o, d, f.at + V(-3, 3, 0), f.at + V(3, 3, 0)) if m < 3.4 and t < best + 3 then best, kind, id = t, 1, f.id end
		else
			local m, t = seg(o, d, f.at + V(0, 4.7 * k, 0), f.at + V(0, 4.9 * k, 0))
			if m < 0.75 * k and t < best then best, kind, id = t, 11, f.id else m, t = seg(o, d, f.at + V(0, 0.8, 0), f.at + V(0, 3.7 * k, 0)) if m < 1.25 * k and t < best then best, kind, id = t, 1, f.id end end
		end
	end
	for _, n in pairs(X.nums) do if n.hp > 0 then local f = CFrame.Angles(0, n.a, 0).LookVector * 6 local m, t = seg(o, d, n.at - f, n.at + f) if m < (n.fly and 5 or 3.4) and t < best + 2 then best, kind, id = t, 2, n.id end end end
	for _, p in ipairs(Players:GetPlayers()) do if rival(p) then local r = p.Character and p.Character:FindFirstChild("HumanoidRootPart") if r then local m, t = seg(o, d, r.Position - V(0, 2, 0), r.Position + V(0, 1.8, 0)) if m < 1.5 and t < best then best, kind, id = t, 3, p.UserId end end end end
	for _, c in ipairs(W.Cars:GetChildren()) do if not car or c ~= car.model then local p = c.PrimaryPart if p then local f = p.CFrame.LookVector * 6 local m, t = seg(o, d, p.Position - f, p.Position + f) if m < 3.2 and t < best then best, kind, id = t, 4, c:GetAttribute("Id") end end end end
	return o + d * best, kind, id
end
local function helped(o, d, range) -- thumbs get a little help: the nearest target close to the middle
	local best, bs
	local function try(at) local v = at - o local l = v.Magnitude if l < range then local dotp = v.Unit:Dot(d) local lim = math.cos(math.clamp(0.055 + 1.6 / l, 0, 0.16)) if dotp > lim and dotp > (bs or 0) and not W:Raycast(o, v * 0.97, X.solid) then best, bs = at, dotp end end end
	for _, f in pairs(X.foes) do try(f.at + V(0, f.k == "tank" and 3 or 3.4 * (f.t.big or 1), 0)) end
	for _, n in pairs(X.nums) do if n.kind ~= 1 and n.kind ~= 5 and n.kind ~= 7 and n.hp > 0 then try(n.at) end end
	for _, p in ipairs(Players:GetPlayers()) do if rival(p) then local r = p.Character and p.Character:FindFirstChild("HumanoidRootPart") if r then try(r.Position) end end end
	return best and (best - o).Unit or d
end
local function reload() local g = D.GUNS[S.gun] if g and not g.melee and S.loading == 0 and S.mag[S.gun] < g.mag then S.loading = clock() + g.reload X.snd("snap", 1.4, 0.2) N.play("bolt", 1.15, 0.35) task.delay(g.reload * 0.7, function() X.snd("click", 0.7, 0.6) end) end end
local function muzzle(r) local m = Eyes.muzzle() if m then return m end local c = me.Character local g = c and c:FindFirstChild("Gun") local h = g and g:FindFirstChild("Handle") return h and not car and (h.CFrame * CFrame.new(0, 0.62, -D.GUNS[S.gun].len)).Position or r.Position + cam.CFrame.LookVector * 4 + V(0, 1.6, 0) end
local function shoot()
	local r, h = body()
	local g, now = D.GUNS[S.gun], clock()
	if not r or not g or H.shown or me:GetAttribute("Jailed") or now < S.shotAt or S.loading > 0 then return end
	if car and (g.scope or g.melee or g.boom) and not (g.boom and car.sim.q.fly) then H.say("Not from in here") S.shotAt = now + 1 return end
	if S.mag[S.gun] <= 0 then reload() return end
	S.shotAt = now + 1 / g.rate if not g.melee then S.mag[S.gun] -= 1 end S.gunUp = now + 1.6
	local ray = cam:ViewportPointToRay(cam.ViewportSize.X / 2, cam.ViewportSize.Y / 2)
	local d = ray.Direction
	local skip = math.max(0, (r.Position - ray.Origin):Dot(d))
	local o = ray.Origin + d * skip
	if touch or UIS:GetLastInputType() == Enum.UserInputType.Gamepad1 then d = helped(o, d, g.range) end
	local air = h.FloorMaterial == Enum.Material.Air and not car
	local wide = (S.aim and g.wide * 0.55 or (g.hip or g.wide * 1.25)) * (air and 5 or 1) * (h.MoveDirection.Magnitude > 0.1 and 1.35 or 1) * (car and 1.8 or 1)
	if g.melee then -- a swing: whatever stands in front of you
		local best, bd, k = nil, 9.5, nil local f = CFrame.Angles(0, S.yaw, 0).LookVector
		local function try(at, kind, id, more) local v = at - r.Position local l = V(v.X, 0, v.Z).Magnitude if l < (more or 0) + 9.5 and math.abs(v.Y) < 7 and (l < 3 or v.Unit:Dot(f) > 0.45) and l < bd + (more or 0) then best, bd, k = id, l, kind end end
		for _, q in pairs(X.foes) do try(q.at + V(0, 2, 0), 1, q.id) end for _, q in pairs(X.nums) do try(q.at, 2, q.id, 5) end for _, p in ipairs(Players:GetPlayers()) do if rival(p) then local q = p.Character and p.Character:FindFirstChild("HumanoidRootPart") if q then try(q.Position, 3, p.UserId) end end end
		send("shoot", r.Position, r.Position + f * 8, best and { k, best } or {})
		X.snd("whoosh", 1.1, 0.5) if best then task.delay(0.1, function() N.play("bat", 1, 0.6) X.puff(r.Position + f * 6 + V(0, 1, 0), "d8c8a8", 2, 0.7) end) end S.swing = now X.shake = math.max(X.shake, best and 0.3 or 0.05)
		if not g.auto then S.fire = false end
		return
	end
	local from, hits, last = muzzle(r), {}, nil
	for i = 1, g.many do
		local e = (d + V(rng:NextNumber(-wide, wide), rng:NextNumber(-wide, wide), rng:NextNumber(-wide, wide))).Unit
		local at, kind, id = trace(o, e, g.range)
		if kind then table.insert(hits, kind) table.insert(hits, id) end
		last = at
		if i <= 5 and not g.boom then X.tracer(S.seen and from + e * math.min(9, (at - from).Magnitude * 0.5) or from, at, g.scope and 0.2 or S.seen and 0.05 or 0.09) X.puff(at, kind == 1 and "8a3a30" or kind and "ffd27a" or "a89c84", kind and 2 or 1, 0.7) end
	end
	send("shoot", from, last, hits)
	if S.seen then X.smoke(from, d, r.AssemblyLinearVelocity) else X.flash(from, d) end L.scare(r.Position) Eyes.shot() if g.id ~= "rocket" and g.id ~= "thumper" and g.id ~= "revolver" then if S.seen then Eyes.brass(r.AssemblyLinearVelocity, g.many > 1 and 0.9 or 0.55) else X.shell(CFrame.new(from - d * 2.4), cam.CFrame.RightVector * 9 + V(0, 9, 0) + r.AssemblyLinearVelocity, g.many > 1 and 1.8 or 1.3) end end
	local real = N.shot(S.gun) X.snd("thud", g.snd * rng:NextNumber(0.95, 1.05), real and 0.28 or 0.55) if not real then X.snd("snap", g.snd * 0.7, 0.35) end
	S.kick += g.kick * (S.aim and 0.8 or 1.2) S.yaw += rng:NextNumber(-0.3, 0.3) * g.kick
	X.shake = math.max(X.shake, math.min(0.35, g.kick * (S.seen and 4 or 6)))
	if S.mag[S.gun] <= 0 then task.delay(0.25, reload) end
	if not g.auto then S.fire = S.fire and g.rate < 2 and true or false end
end
local function mine() local s, l = H.me, {} if s then for _, i in ipairs(D.SHELF) do if s.guns[i] then table.insert(l, i) end end end return l end -- what you own, in order
local function bar() H.bar(mine(), S.gun, S.throw, function(i) send("gun", i) end, function(i) S.throw = i bar() end) end
local function swap(i) -- a number: the so-manieth thing you own. Nothing: the next one
	if not H.me or me:GetAttribute("Jailed") then return end
	local l = mine()
	if i == 0 then send("gun", 0) return end
	if not i then i = (table.find(l, S.gun) or 0) % #l + 1 end
	if l[i] then send("gun", l[i]) S.show = l[i] H.bar(l, l[i], S.throw, function(k) send("gun", k) end, function(k) S.throw = k bar() end) end
end
local function toss()
	local r, h = body() local q, now = D.THROW[S.throw], clock()
	if not r or car or not H.me or H.shown or me:GetAttribute("Jailed") or now < (S.tossAt or 0) then return end
	if (H.me.items[q.id] or 0) < 1 then for i, o in ipairs(D.THROW) do if (H.me.items[o.id] or 0) > 0 then S.throw = i toss() return end end H.say("Nothing left to throw. Dale sells more") S.tossAt = now + 1 return end
	S.tossAt = now + 0.65 S.gunUp = now + 0.6
	local d = cam.CFrame.LookVector send("throw", S.throw, (d + V(0, 0.06, 0)).Unit) X.snd("whoosh", 1.3, 0.4)
end
local function other() S.throw = S.throw % #D.THROW + 1 H.say(D.THROW[S.throw].icon .. " " .. D.THROW[S.throw].n .. "  x" .. (H.me and H.me.items[D.THROW[S.throw].id] or 0), 1.4) end
---------------------------------------------------------------- keys, pads and thumbs
local using, useAt
local function useStart()
	if H.cracking then H.cracking.tap() return end
	if S.near and not using then
		if S.near[9] then local q = S.near send("use", q[1]) S.crackAt = q H.crack(q[9], function() send("used", q[1]) S.quiet = clock() + 0.6 end, function() send("slip") H.say("It slipped!") end) return end
		using, useAt = S.near, clock() send("use", S.near[1])
	end
end
local function useStop() using = nil end
H.actB.InputBegan:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1 then useStart() end end)
H.actB.InputEnded:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1 then useStop() end end)
local function cuff() local r = body() if not r or me:GetAttribute("Role") ~= "deputy" then return end for _, p in ipairs(Players:GetPlayers()) do if rival(p) then local o = p.Character and p.Character:FindFirstChild("HumanoidRootPart") if o and (o.Position - r.Position).Magnitude < 12 then send("cuff", p.UserId) return true end end end end
local E = Enum.KeyCode
local KEY = { [E.F] = enter, [E.ButtonY] = enter, [E.R] = reload, [E.ButtonX] = reload, [E.M] = function() H.open(not H.shown and (H.tab or 1) or nil) end, [E.DPadUp] = function() H.open(not H.shown and (H.tab or 1) or nil) end, [E.H] = function() if car then send("flip") end end, [E.Q] = function() swap() end, [E.ButtonR1] = function() swap() end, [E.G] = toss, [E.DPadRight] = toss, [E.T] = other, [E.DPadLeft] = other, [E.Tab] = function() bar() end, [E.Zero] = function() swap(0) end, [E.C] = cuff, [E.V] = function() if car then S.own = not S.own else S.feet = not S.feet end end, [E.ButtonR3] = function() if car then S.own = not S.own else S.feet = not S.feet end end }
for i, k in ipairs({ E.One, E.Two, E.Three, E.Four, E.Five, E.Six, E.Seven, E.Eight, E.Nine }) do KEY[k] = function() swap(i) end end
UIS.InputBegan:Connect(function(i, busy)
	local k, t = i.KeyCode, i.UserInputType
	if k == E.Space then S.hand = true elseif k == E.ButtonB then S.hand = true elseif k == E.LeftShift or k == E.ButtonA then S.boost = true end
	if busy and k ~= E.ButtonR2 and k ~= E.ButtonL2 then return end
	if t == Enum.UserInputType.MouseButton1 and not touch or k == E.ButtonR2 and not car then S.fire = true elseif t == Enum.UserInputType.MouseButton2 or k == E.ButtonL2 and not car then S.aim = true elseif k == E.E or k == E.ButtonL1 then if not cuff() then useStart() end elseif KEY[k] then KEY[k]() end
end)
UIS.InputEnded:Connect(function(i)
	local k, t = i.KeyCode, i.UserInputType
	if k == E.Space or k == E.ButtonB then S.hand = false elseif k == E.LeftShift or k == E.ButtonA then S.boost = false elseif t == Enum.UserInputType.MouseButton1 or k == E.ButtonR2 then S.fire = false elseif t == Enum.UserInputType.MouseButton2 or k == E.ButtonL2 then S.aim = false elseif k == E.E or k == E.ButtonL1 then useStop() end
end)
if touch then
	for _, q in ipairs({ { "fire", "FIRE", "b8382c", 112 }, { "aim", "AIM", "2a3138", 78 }, { "load", "LOAD", "2a3138", 64 }, { "swap", "GUN", "2a3138", 64 }, { "gas", "GAS", "3f8a4a", 112 }, { "out", "EXIT", "2a3138", 68 }, { "drift", "DRIFT", "8a5a12", 78 }, { "nitro", "NITRO", "2f5a8f", 74 }, { "shoot", "FIRE", "b8382c", 74 }, { "cuff", "ARREST", "2f5a8f", 84 }, { "throw", "💣", "4a5a2f", 64 }, { "lean", "AIM", "2a3138", 66 }, { "eye", "👁", "2a3138", 52 } }) do H.pad(q[1], q[2], q[3], q[4]) end
	thumb("fire", function() S.fire = true end, function() S.fire = false end) thumb("shoot", function() S.fire = true end, function() S.fire = false end)
	thumb("aim", function() S.aim = not S.aim end) thumb("load", reload) thumb("swap", function() bar() end) thumb("throw", toss) thumb("cuff", cuff) thumb("lean", function() S.aim = not S.aim end) thumb("eye", function() if car then S.own = not S.own else S.feet = not S.feet end end)
	thumb("gas", function() S.pedal = 1 end, function() S.pedal = nil end) thumb("drift", function() S.hand = true end, function() S.hand = false end) thumb("nitro", function() S.boost = true S.pedal = 1 end, function() S.boost = false S.pedal = nil end) thumb("out", enter)
	H.place()
end
local getB = new("TextButton", me.PlayerGui.Blackpine, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -40), Size = UDim2.fromOffset(170, 46), BackgroundColor3 = hex("2a3138"), BackgroundTransparency = 0.12, Font = Enum.Font.Oswald, TextSize = 21, Visible = false }) new("UICorner", getB, { CornerRadius = UDim.new(0, 10) }) getB.Activated:Connect(enter)
---------------------------------------------------------------- the marker of the task
local pillar = new("Part", X.folder, { Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex("f2b84b"), Transparency = 1, Size = V(120, 7, 7) })
local flag = new("BillboardGui", X.folder, { Size = UDim2.fromOffset(90, 52), AlwaysOnTop = true, Enabled = false, Adornee = pillar })
new("TextLabel", flag, { Size = UDim2.fromScale(1, 0.55), Text = "◆", TextSize = 28, TextColor3 = hex("f2b84b") })
local flagL = new("TextLabel", flag, { Position = UDim2.fromScale(0, 0.55), Size = UDim2.fromScale(1, 0.4), TextSize = 15, Font = Enum.Font.Oswald }) new("UIStroke", flagL, { Thickness = 1.5 })
local gate = new("Part", X.folder, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.ForceField, Color = hex("f2b84b"), Transparency = 1, Size = V(44, 18, 1) })
local aimLines = {}
---------------------------------------------------------------- news about the world
flow.OnClientEvent:Connect(function(a, b) X.people(a) X.numbers(b) end)
net.OnClientEvent:Connect(function(what, ...) if H.on[what] then H.on[what](...) end end)
function H.on.honk(id) local n = X.nums[id] if n then N.play(id % 2 == 0 and "honk" or "honk2", 0.8 + (id % 5) * 0.09, 0.45, n.at) end end
function H.on.boom(at, r) X.boom(at, r) L.scare(at, 190) N.play("boom", 0.9, 0.9, at) end
function H.on.ko(id, at) X.fall(id, at) X.snd("snap", 0.6, 0.3, at) H.mark(true) end
function H.on.hit() H.mark(false) X.snd("click", 2, 0.45) end
function H.on.nshot(id, at) local n = X.nums[id] if n then X.tracer(n.at - V(0, 2, 0), at, 0.12) X.flash(n.at - V(0, 2, 0)) X.snd("thud", 1.3, N.shot(4, n.at, 0.8) and 0.2 or 0.4, n.at) X.puff(at, "a89c84", 1, 0.6) end end
function H.on.toss(...) Y.toss(...) end function H.on.rocket(...) Y.rocket(...) end function H.on.fire(...) Y.fire(...) end function H.on.smoke(...) Y.smoke(...) end
function H.on.smash(at) if not N.play("glass", 1.1, 0.8, at) then X.snd("snap", 1.8, 0.6, at) end X.puff(at, "c8ecff", 6, 0.6) end
function H.on.alarm(at, name) for i = 0, 5 do task.delay(i * 0.5, function() X.snd("ping", i % 2 == 0 and 1.9 or 1.5, 0.5, at) end) end N.play("bell", 1.2, 0.7, at) end
function H.on.horn() N.play("horn", 1, 0.5) end
function H.on.power(on) X.nopower = not on X.sky() X.snd("thud", on and 1.4 or 0.4, 0.8) if on then H.say("⚡ The power is back") end end
function H.on.tr(user, to, k) local p = Players:GetPlayerByUserId(user) local r = p and p.Character and p.Character:FindFirstChild("HumanoidRootPart") if r then if D.GUNS[k] and D.GUNS[k].melee then X.snd("whoosh", 1.1, 0.4, r.Position) return end X.tracer(r.Position + V(0, 1.4, 0), to) X.snd("thud", D.GUNS[k] and D.GUNS[k].snd or 1, N.shot(k, r.Position, 0.9) and 0.25 or 0.5, r.Position) end end
function H.on.fshot(id, at, far) local f = X.foes[id] if f and f.h then f.h.kick = clock() + 0.25 local from = f.at + CFrame.Angles(0, f.a, 0) * V(0.4, 3.8, -3) X.tracer(from, at, far and 0.18 or 0.08) X.flash(from, (at - from).Unit, 0.8) X.snd("thud", far and 0.6 or 1.5, N.shot(far and 5 or 1, f.at, 0.8) and 0.22 or 0.45, f.at) X.puff(at, "a89c84", 1, 0.6) end end
function H.on.aim(id, user, t) local p = Players:GetPlayerByUserId(user) if p then table.insert(aimLines, { id = id, p = p, till = clock() + t, b = new("Part", X.folder, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex("ff3a2a"), Transparency = 0.5, Size = V(0.06, 0.06, 1) }) }) if p == me then H.say("A spotter is aiming at you. Move!", 1.2) end end end
function H.on.hurt(from) X.shake = math.min(1, X.shake + 0.22) X.snd("thud", 1.7, 0.4) local r = body() if r and from then local d = from - r.Position H.hurt(math.atan2(d.X, -d.Z) + S.yaw) else H.hurt() end end
function H.on.spots(l) S.spots = l end
function H.on.ping(at) S.ping = { at, clock() + 25 } end
---------------------------------------------------------------- camera and body, every frame
Run:BindToRenderStep("Blackpine", Enum.RenderPriority.Camera.Value + 1, function(dt)
	local now = clock()
	local r, h, c = body()
	X.move(dt, now) L.step(dt, now, r, car) Y.train(dt, now) Y.plane(dt, now) Y.things(dt, now) Y.lasers(now, r, function() send("laser") end) H.crackTick(dt)
	N.traffic(dt, car and car.model) if not car then N.step(dt, 0, 0, 0) end
	cam.CameraType = Enum.CameraType.Scriptable
	if not r then H.dash(nil) H.ammo(nil) H.cross(false, 0) H.scope(false) return end
	sit(h)
	if S.stick then look(S.stick.X * dt * 60, -S.stick.Y * dt * 60, 0.045) end
	if not touch then UIS.MouseBehavior = H.shown and Enum.MouseBehavior.Default or Enum.MouseBehavior.LockCenter end
	if car and car.root.Parent then N.step(dt, car.drive and car.sim.speed or car.root.AssemblyLinearVelocity.Magnitude, car.drive and (H.shown and 0 or S.pedal or car.seat.ThrottleFloat) or 0.3, car.drive and car.sim.down > 0 and car.sim.slide or 0, car.nitro) end
	local g = D.GUNS[S.gun]
	local aiming = S.aim and g ~= nil and not H.shown and not me:GetAttribute("Jailed") and not (car and g.scope)
	if S.fire and g then shoot() end
	if S.loading > 0 and now > S.loading then S.loading = 0 if g then S.mag[S.gun] = g.mag end end
	local up = aiming or S.fire or now < (S.gunUp or 0)
	local scope = aiming and g.scope and not car
	S.kick *= math.max(0, 1 - dt * 7)
	local want, dist, off, focus = 70, 11, V(2.2, 1.1, 0), r.Position + V(0, 1.6, 0)
	local own = (car and S.own or not car and S.feet) and not scope and not me:GetAttribute("Jailed") -- through your own eyes
	if car and car.root.Parent then
		local cf, v = car.root.CFrame, car.root.AssemblyLinearVelocity
		local speed = v.Magnitude
		focus = cf.Position + V(0, 3.6, 0)
		dist, off, want = aiming and 15 or (car.sim.q.fly and 30 or car.sim.k.L > 22 and 28 or 19) + speed * 0.03, V(aiming and 3.4 or 0, 1.6, 0), aiming and 50 or 70 + math.min(22, speed * 0.12) + (car.nitro and 6 or 0)
		if now - S.looked > 1.1 and not S.fire and not aiming then -- the camera swings back behind the car
			local d = speed > 12 and v:Dot(cf.LookVector) > -6 and (cf.LookVector * 0.55 + v.Unit * 0.45) or cf.LookVector
			local a = math.atan2(-d.X, -d.Z)
			if own then a = math.atan2(-cf.LookVector.X, -cf.LookVector.Z) end
			S.yaw += ((a - S.yaw + math.pi) % (2 * math.pi) - math.pi) * math.min(1, dt * (own and 9 or 4.5))
			S.pitch += ((own and -0.07 or -0.16) - S.pitch) * math.min(1, dt * 2.5)
		end
		if own then -- your head turns with the car
			local a = math.atan2(-cf.LookVector.X, -cf.LookVector.Z)
			if S.carYaw then S.yaw += (a - S.carYaw + math.pi) % (2 * math.pi) - math.pi end S.carYaw = a
			want = aiming and math.min(g.zoom, 46) + 4 or 76 + math.min(16, speed * 0.1) + (car.nitro and 6 or 0)
		else S.carYaw = nil end
	else
		if aiming then dist, off, want = 5.6, V(1.9, 0.9, 0), g.zoom elseif up then dist, off = 8.5, V(2.2, 1, 0) end
		h.AutoRotate = not up and not own
		S.carYaw = nil if own then want = aiming and math.min(g.zoom, 48) or 78 end
		if up or own then local a = CFrame.Angles(0, S.yaw, 0) r.CFrame = r.CFrame:Lerp(CFrame.new(r.Position) * a, math.min(1, dt * 18)) end
		h.WalkSpeed = me:GetAttribute("Jailed") and 15 or aiming and 9 or up and 14 or 20
	end
	S.fov += (want - S.fov) * math.min(1, dt * (scope and 16 or 9))
	S.dist += (dist - S.dist) * math.min(1, dt * 9)
	S.off = S.off:Lerp(off, math.min(1, dt * 9))
	S.at = S.at and (S.at - focus).Magnitude < 40 and S.at:Lerp(focus, math.min(1, dt * (car and 26 or 20))) or focus
	local turn = CFrame.Angles(0, S.yaw, 0) * CFrame.Angles(math.clamp(S.pitch + S.kick, -1.3, 1.25), 0, 0)
	local at
	if own then at = Eyes.step(dt, now, r, h, c, car and car.root.Parent and car or nil, S, aiming, up) elseif S.seen then Eyes.leave(c) end S.seen = own
	if own then
	elseif scope then at = CFrame.new(r.Position + V(0, 1.9, 0)) * turn * CFrame.new(0, 0, -1.2)
	else
		at = CFrame.new(S.at) * turn * CFrame.new(S.off.X, S.off.Y, S.dist)
		local d = at.Position - S.at
		local hit = W:Raycast(S.at, d * 1.05, X.solid)
		if hit then at = CFrame.new(S.at + d.Unit * math.max(0.6, hit.Distance - 0.7)) * turn end
	end
	X.shake = math.max(0, X.shake - dt * 1.9)
	local s = X.shake * X.shake * (scope and 0.1 or 1) + (car and car.sim.down > 0 and math.min(0.05, car.root.AssemblyLinearVelocity.Magnitude * 0.00025) or 0)
	if s > 0 then at *= CFrame.new((math.random() - 0.5) * s * 2, (math.random() - 0.5) * s * 2, 0) * CFrame.Angles((math.random() - 0.5) * s * 0.06, (math.random() - 0.5) * s * 0.06, (math.random() - 0.5) * s * 0.05) end
	cam.CFrame, cam.FieldOfView = at, S.fov
	if scope ~= S.was then S.was = scope H.scope(scope == true) for _, p in ipairs(c:GetDescendants()) do if p:IsA("BasePart") then p.LocalTransparencyModifier = scope and 1 or 0 end end end
	if now > (S.grip or 0) then S.grip = now + 0.05 Eyes.grips(up and math.clamp(S.pitch, -0.9, 0.9) or -0.1, me) end
	H.cross(g ~= nil and not scope and not (own and aiming and not g.melee) and not me:GetAttribute("Jailed") and (not car or up), (S.aim and 3 or 8) + X.shake * 20 + (h.FloorMaterial == Enum.Material.Air and not car and 22 or 0), false)
	H.ammo(g and not me:GetAttribute("Jailed") and (not car or up) and (g.melee and g.n or S.loading > 0 and "RELOADING" or ("%s   %d"):format(g.n, S.mag[S.gun])) or nil, g and not g.melee and S.mag[S.gun] <= g.mag * 0.25)
	if car and car.root.Parent then H.dash(car.sim.speed and car.drive and car.sim.speed or car.root.AssemblyLinearVelocity.Magnitude, C.LIST[car.key].n .. (car.sim.q.fly and ("  ·  %d M UP"):format(math.max(0, (car.root.Position.Y - 24) * 0.28)) or ""), car.model:GetAttribute("HP") or 1, S.nitro) if car.drive and (car.sim.slide or 0) > 0.35 and math.abs(car.sim.speed or 0) > 14 and car.sim.down > 0 and now > (S.dust or 0) then S.dust = now + 0.05 for i = 3, 4 do X.puff((car.root.CFrame * CFrame.new(car.sim.w[i])).Position - V(0, 1, 0), "c9c6bd", 1, 2.2) end if now > (S.squeal or 0) then S.squeal = now + 0.22 X.snd("whoosh", 0.55, 0.12) end end else H.dash(nil) end
	for i = #aimLines, 1, -1 do local l = aimLines[i] local f, o = X.foes[l.id], l.p.Character and l.p.Character:FindFirstChild("HumanoidRootPart") if now > l.till or not f or not o then l.b:Destroy() table.remove(aimLines, i) else local a, b = f.at + V(0, 3.9, 0), o.Position + V(0, 0.6, 0) l.b.Size, l.b.CFrame = V(0.06, 0.06, (b - a).Magnitude), CFrame.lookAt(a, b) * CFrame.new(0, 0, -(b - a).Magnitude / 2) end end
	-- the wheels of every real car near you
	for _, m in ipairs(W.Cars:GetChildren()) do
		local p = m.PrimaryPart
		if p and (p.Position - at.Position).Magnitude < 320 then
			local q = S[m] if not q then local key = m:GetAttribute("Key") if not key then continue end q = { spin = 0, st = 0, o = C.shown(key), R = C.rad(key), spins = X.spins(m), lean = m:FindFirstChild("Lean") and m.Lean:FindFirstChildOfClass("Weld"), l = 0, w = {}, h = { 0, 0, 0, 0 } } for i = 1, #q.o do local w = m:FindFirstChild("Wheel" .. i) q.w[i] = w and w:FindFirstChildOfClass("Weld") end S[m] = q m.Destroying:Connect(function() S[m] = nil end) end
			local mine = car and car.model == m and car.drive
			local v = p.AssemblyLinearVelocity:Dot(p.CFrame.LookVector)
			if q.spins then local on = m:FindFirstChild("Drive") and m.Drive.Occupant ~= nil q.rpm = (q.rpm or 0) + math.clamp((on and 1 or 0) - (q.rpm or 0), -dt * 0.3, dt * 0.7) q.turn = (q.turn or 0) + dt * 28 * q.rpm if q.rpm > 0.01 then X.whirl(q.spins, q.turn) end end
			q.spin = (q.spin - v * dt / q.R) % (2 * math.pi)
			local av = p.AssemblyAngularVelocity.Y
			q.st += ((mine and car.sim.steer or math.clamp(math.abs(v) > 4 and -av * 13 / v or 0, -0.5, 0.5)) - q.st) * math.min(1, dt * 12)
			if q.lean then local w = math.clamp(math.abs(v) > 6 and p.AssemblyAngularVelocity.Y * v / 150 or 0, -0.62, 0.62) q.l += (w - q.l) * math.min(1, dt * 9) q.lean.C0 = CFrame.Angles(0, 0, q.l) end
			if not p.Anchored then for i, o in ipairs(q.o) do local a = p.CFrame * V(o.X, 0.7, o.Z) local l = 0.7 - o.Y + q.R + 0.55 local e, _, d = cast(a, -p.CFrame.UpVector * l) q.h[i] += ((e and math.clamp(l - d - 0.55, -0.55, 0.8) or -0.55) - q.h[i]) * math.min(1, dt * 20) end end
			for i, w in ipairs(q.w) do w.C0 = CFrame.new(q.o[i] + V(0, q.h[i], 0)) * CFrame.Angles(0, o_(q, i) and -q.st or 0, 0) * CFrame.Angles(q.spin, 0, 0) end
		end
	end
end)
---------------------------------------------------------------- slower things: what is near, the map, sirens
task.spawn(function()
	local n = 0
	while true do
		task.wait(0.06) n += 1
		local r, h = body()
		local now = clock()
		if r then
			local at, sm = r.Position, H.me
			-- the button for what is near
			S.near = nil local bd
			if H.cracking and (not S.crackAt or (S.crackAt[4] - at).Magnitude > S.crackAt[5] + 3 or car) then H.crackStop() end
			Y.cones(S.spots, now, at)
			for _, q in ipairs(S.spots) do local d = (q[4] - at).Magnitude if d < q[5] and (q[7] or not car) and d < (bd or 1e9) then S.near, bd = q, d end end
			if using and (not S.near or S.near[1] ~= using[1]) then using = nil end
			local k = using and (now - useAt) / using[6] or 0
			if using and k >= 1 then send("used", using[1]) using = nil S.quiet = now + 0.4 end
			H.act(S.near and now > (S.quiet or 0) and not H.shown and not H.cracking and (S.near[3] .. "  " .. S.near[2]) or nil, k)
			local m = not car and not S.near and closest(at, 14) local jack = false
			if not car and not m and not S.near then for _, q in pairs(X.nums) do if (q.kind == 1 or q.kind == 7) and q.hp > 0 and (q.at - at).Magnitude < 15 then jack = q.kind end end end
			getB.Visible = (m or jack) and not H.shown and not me:GetAttribute("Jailed") or false
			if getB.Visible then getB.Text = (touch and "" or "[F]  ") .. (jack == 7 and "TAKE THIS CAR" or jack and "STEAL THIS CAR" or "GET IN") end
			if touch then
				local gun, jail = S.gun > 0, me:GetAttribute("Jailed")
				local rv = false if me:GetAttribute("Role") == "deputy" then for _, p in ipairs(Players:GetPlayers()) do if rival(p) then local o = p.Character and p.Character:FindFirstChild("HumanoidRootPart") rv = rv or o and (o.Position - at).Magnitude < 12 end end end
				for id, b in pairs(H.pads) do local show if id == "cuff" then show = rv == true elseif id == "nitro" then show = car and car.drive and not car.sim.q.fly elseif id == "gas" or id == "drift" then show = car and car.drive elseif id == "throw" then show = not car and not jail elseif id == "out" then show = car ~= nil elseif id == "shoot" or id == "lean" then show = car ~= nil and gun elseif id == "eye" then show = not jail elseif id == "swap" then show = not car and not jail else show = not car and gun and not jail end b.Visible = show and not H.shown or false end
				H.pads.gas.Text, H.pads.drift.Text = car and car.sim.q.fly and "UP" or "GAS", car and car.sim.q.fly and "DOWN" or "DRIFT" H.pads.throw.Text = D.THROW[S.throw].icon .. (sm and sm.items[D.THROW[S.throw].id] or 0)
				H.pads.aim.BackgroundColor3 = S.aim and hex("8a5a12") or hex("2a3138") H.pads.lean.BackgroundColor3 = H.pads.aim.BackgroundColor3
				pcall(function() me.PlayerGui.TouchGui.TouchControlFrame.JumpButton.Visible = car == nil end)
			end
			-- dots on the map
			local l = {}
			for _, f in pairs(X.foes) do if f.k ~= "tank" and (f.at - at).Magnitude < 420 then table.insert(l, { f.at, f.t.cop and hex("5a8cff") or hex("e8483a"), 6 }) end end
			for _, q in pairs(X.nums) do if (q.kind == 2 or q.kind == 6) and q.hp > 0 then table.insert(l, { q.at, math.floor(now * 5) % 2 == 0 and hex("ff3a3a") or hex("4a7aff"), 9 }) elseif q.kind == 3 then table.insert(l, { q.at, hex("8fdc8f"), 14, false, "$" }) end end
			if RS:GetAttribute("Train") then table.insert(l, { (D.along(RS:GetAttribute("Train"))), hex("ffce6b"), 15, false, "🚂" }) end if RS:GetAttribute("Plane") then table.insert(l, { D.at("air", 20, 34), hex("ffffff"), 15, true, "🛩️" }) end
			for _, p in ipairs(Players:GetPlayers()) do local o = p ~= me and p.Character and p.Character:FindFirstChild("HumanoidRootPart") if o then table.insert(l, { o.Position, rival(p) and hex("ff3a3a") or p:GetAttribute("Role") == "deputy" and hex("5a8cff") or hex("ffffff"), 8, rival(p) }) end end
			if S.ping and now < S.ping[2] and not car then table.insert(l, { S.ping[1], hex("ffffff"), 14, true, "🚗" }) end
			if sm and sm.carry > 0 and sm.stars == 0 then for i, q in ipairs(S.spots) do if q[1]:sub(1, 5) == "stash" then table.insert(l, { q[4], hex("8fdc8f"), 14, true, "$" }) end end end
			H.tick(at, car and select(2, car.root.CFrame:ToEulerAnglesYXZ()) or S.yaw, h.Health / h.MaxHealth, l)
			-- the marker
			local t = H.task
			local mk = t and t.mark
			pillar.Transparency = mk and 0.75 or 1 flag.Enabled = mk ~= nil gate.Transparency = 1
			if mk then
				local d = (mk - at).Magnitude
				if t.gates then pillar.Transparency = 1 gate.Transparency = 0.2 local i = t.have + 1 local a = t.gates[i - 1] or t.gates[i] - (t.gates[i + 1] - t.gates[i]) gate.CFrame = CFrame.lookAt(t.gates[i] + V(0, 8, 0), V(a.X, t.gates[i].Y + 8, a.Z)) end
				pillar.CFrame = CFrame.new(mk + V(0, 60, 0)) * CFrame.Angles(0, 0, math.pi / 2)
				flag.StudsOffsetWorldSpace = V(0, -52 + math.min(20, d * 0.05), 0) flagL.Text = ("%d m"):format(d * 0.28)
				if d < 26 and not t.gates then pillar.Transparency = 1 end
			end
			if car and mk and (t.k == "take" or t.k == "jail") and (mk - at).Magnitude < 60 and n % 40 == 0 then H.say(touch and "Get out of the car: EXIT" or "Get out of the car: F") end
			if n % 10 == 0 then H.where(at) X.sky() end
			if n % 8 == 0 then -- sirens
				local best for _, q in pairs(X.nums) do if q.kind == 2 and q.hp > 0 and not q.parked then local d = (q.at - at).Magnitude if d < (best or 420) then best = d end end end
				if not N.siren(best) and best then S.wail = not S.wail X.snd("ping", S.wail and 0.92 or 0.7, math.clamp(0.24 * (1 - best / 420), 0, 0.24)) end
				local dark = X.dusk
				for _, m2 in ipairs(W.Cars:GetChildren()) do local on = dark and m2:FindFirstChild("Drive") and m2.Drive.Occupant ~= nil if m2:GetAttribute("Lit") ~= on then m2:SetAttribute("Lit", on == true) for _, e in ipairs(m2:GetChildren()) do if e.Name == "head" then local b = e:FindFirstChild("Beam") if b then b.Enabled = on == true end end end end end
			end
		end
	end
end)
-- the radio: music from Roblox's own free library, quiet, only in a car
task.spawn(function()
	local list, i = { 1836405813, 1840082532, 1842175759 }, math.random(3)
	local s = Instance.new("Sound") s.Name, s.Volume, s.Parent = "Radio", 0, game:GetService("SoundService")
	local function go() i = i % #list + 1 s.SoundId = "rbxassetid://" .. list[i] s:Play() end
	s.Ended:Connect(function() task.wait(1) go() end) go()
	while true do task.wait(0.2) s.Volume += ((car and 0.16 or 0) - s.Volume) * 0.25 end
end)
X.nopower = (RS:GetAttribute("Dark") or 0) > W:GetServerTimeNow()
task.spawn(X.forest) task.spawn(L.start) task.spawn(N.fetch)
task.spawn(function() for _ = 1, 10 do send("hello") if H.me then break end task.wait(1) end end)
task.spawn(function()
	local e = clock() + 25
	while clock() < e and (not H.me or not W:GetAttribute("Ready") or not body()) do task.wait(0.1) end
	task.wait(1.2)
	local TS = game:GetService("TweenService")
	for _, o in ipairs(veil:GetChildren()) do TS:Create(o, TweenInfo.new(0.5), { TextTransparency = 1 }):Play() end
	TS:Create(veil, TweenInfo.new(0.9), { BackgroundTransparency = 1 }):Play()
	task.wait(1) curtain:Destroy()
end)

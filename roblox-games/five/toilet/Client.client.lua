-- Rocket Toilet: flying, everything in the sky, the dials and the button
local Players, RS, Run, TS, Lighting, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("Lighting"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local folder = Instance.new("Folder") folder.Name = "Sky" folder.Parent = W
local function body(plr) local c = (plr or me).Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h end end
---------------------------------------------------------------- dials
local dash = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(420, 78), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
local high = new("TextLabel", dash, { Position = UDim2.fromOffset(14, 6), Size = UDim2.fromOffset(392, 34), TextColor3 = hex("ffe45c") })
local fb = UI.round(new("Frame", dash, { Position = UDim2.fromOffset(14, 48), Size = UDim2.fromOffset(392, 20), BackgroundColor3 = hex("3a2f5c") }), 10)
local fuelF = UI.round(new("Frame", fb, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = UI.GREEN }), 10)
local fuelT = new("TextLabel", fb, { Position = UDim2.fromOffset(0, 2), Size = UDim2.new(1, 0, 1, -4), ZIndex = 3 })
-- the ladder on the right: where you are on the way to the Golden Throne
local lad = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -16, 0, 64), Size = UDim2.fromOffset(30, 250), BackgroundTransparency = 0.12 }), 15), nil, 0.5, 2))
local function rung(h) return UDim2.new(0.5, 0, 1 - math.clamp((h / D.TOP) ^ 0.55, 0, 1) * 0.94 - 0.03, 0) end
for i, g in ipairs(D.GOALS) do new("TextLabel", lad, { AnchorPoint = Vector2.new(0.5, 0.5), Position = rung(g[1]), Size = UDim2.fromOffset(20, 20), Text = ({ "☁", "✈", "🚀", "🛰", "🌙", "🍬", "🕳", "👑" })[i] }) end
local mark = new("TextLabel", lad, { AnchorPoint = Vector2.new(1, 0.5), Position = rung(0), Size = UDim2.fromOffset(30, 30), Text = "🚽", ZIndex = 4 })
local bestL = new("Frame", lad, { AnchorPoint = Vector2.new(0.5, 0.5), Position = rung(0), Size = UDim2.fromOffset(34, 3), BackgroundColor3 = hex("8dff7a") })
---------------------------------------------------------------- the button: launch, then hold to burn
local F -- this flight
local burning = false
local big = UI.scaled(UI.edge(UI.round(new("TextButton", UI.gui, { AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -24, 1, -130), Size = UDim2.fromOffset(150, 150), BackgroundColor3 = hex("4bb3ff"), BackgroundTransparency = 0.06, Text = "FLUSH!", AutoButtonColor = false }), 75), nil, 0.2, 4)) UI.pad(big, 0.28, 0.1)
local function press() if F then burning = true elseif not UI.isOpen() then UI.send("launch") burning = true end end
local finger
big.InputBegan:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1 then finger = i press() end end)
UIS.InputEnded:Connect(function(i) if i == finger or finger and i.UserInputType == Enum.UserInputType.MouseButton1 and finger.UserInputType == i.UserInputType or i.KeyCode == Enum.KeyCode.Space or i.KeyCode == Enum.KeyCode.E then finger = nil burning = false end end)
UIS.InputBegan:Connect(function(i) if not UIS:GetFocusedTextBox() and (i.KeyCode == Enum.KeyCode.Space or i.KeyCode == Enum.KeyCode.E) then if F or i.KeyCode == Enum.KeyCode.E then press() end end end)
local chute
---------------------------------------------------------------- the things in the sky, made a little ahead of you and thrown away behind
local things, made, rnd = {}, 0, nil
local function clear() for _, t in ipairs(things) do t.m:Destroy() end things = {} made = 120 end
local function add(kind, at)
	local m, r
	if kind == "ring" then m, r = Kit.static({ { "t", 0, 0, 0, 22, 22, 0, "ffe45c", math.pi / 2, 0, 0, "n" }, { "t", 0, 0.6, 0, 18, 18, 0, "ff8a2f", math.pi / 2 } }, CFrame.new(), 1, folder, false), 10
	elseif kind == "coin" then m, r = Kit.static({ { "c", 0, 0, 0, 4, 0.7, 4, "ffd23f", math.pi / 2, 0, 0, "n" }, { "c", 0, 0, 0, 2.6, 0.9, 2.6, "e09a1f", math.pi / 2 } }, CFrame.new(), 1, folder, false), 3
	elseif kind == "roll" then m, r = Kit.static({ { "c", 0, 0, 0, 5, 5, 5, "ffffff" }, { "c", 0, 0, 0, 2, 5.2, 2, "b0764a" }, { "b", 0, -3, 2.3, 0.3, 5, 4.6, "ffffff" } }, CFrame.new(), 1, folder, false), 4
	else m, r = Kit.static(D.ART[kind].l, CFrame.new(), 1.25, folder, false), D.ART[kind].r * 1.15 end
	m.WorldPivot = CFrame.new()
	m:PivotTo(CFrame.new(at))
	table.insert(things, { m = m, kind = kind, at = at, r = r, v = D.ART[kind] and Vector3.new(rnd:NextNumber(-16, 16), 0, rnd:NextNumber(-16, 16)) or Vector3.zero, spin = rnd:NextNumber(0.6, 2) })
end
local function spot(k) local a, r = rnd:NextNumber(0, 6.283), D.WIDE * (k or 1) * math.sqrt(rnd:NextNumber()) return math.cos(a) * r, math.sin(a) * r end
local path = Vector3.zero
local function fill(upTo)
	while made < upTo and made < D.TOP - 60 do
		made += 46
		local l = D.LAYERS[D.layer(made)]
		-- a winding path of coins with rings on it, so there is always somewhere good to go
		local a = made * 0.0052 + rnd:NextNumber(-0.2, 0.2)
		path = Vector3.new(math.cos(a) * 46, 0, math.sin(a * 1.31) * 46)
		if made // 46 % 5 == 0 then add("ring", path + Vector3.new(F.pad.X, made, F.pad.Z)) else add("coin", path + Vector3.new(F.pad.X + rnd:NextNumber(-7, 7), made, F.pad.Z + rnd:NextNumber(-7, 7))) end
		if rnd:NextNumber() < 0.05 then local x, z = spot(0.8) add("roll", Vector3.new(F.pad.X + x, made + 20, F.pad.Z + z)) end
		for _ = 1, 1 + math.min(2, made // 5200) do
			if rnd:NextNumber() < 0.72 then local x, z = spot() add(l.foes[rnd:NextInteger(1, #l.foes)], Vector3.new(F.pad.X + x, made + rnd:NextNumber(0, 40), F.pad.Z + z)) end
		end
	end
end
---------------------------------------------------------------- the flight
local shake, controls = 0, nil
task.spawn(function() controls = require(me:WaitForChild("PlayerScripts"):WaitForChild("PlayerModule")):GetControls() end)
function UI.on.go(s)
	local r, h = body()
	if not r then return end
	UI.close()
	rnd = Random.new(s.seed)
	F = { s = s, fuel = s.fuel, max = s.fuel, vy = 0, side = Vector3.zero, hull = s.hull, top = 0, t = os.clock(), boost = 0, safe = 0, pad = Vector3.new(r.Position.X, 0, r.Position.Z), layer = 1 }
	F.pad = Vector3.new(math.round(F.pad.X), 0, math.round(F.pad.Z))
	clear()
	h.Sit = true h:ChangeState(Enum.HumanoidStateType.Physics)
	UI.big("3... 2... 1... FLUSH!", "Hold the button to fly. Steer into the rings", "8dffff", 1.6)
	UI.snd("launch", 0.4, 0.9) UI.tune({ 0.8, 1, 1.3 })
end
local function finish() if not F then return end F = nil burning = false finger = nil clear() local _, h = body() if h then h.Sit = false h:ChangeState(Enum.HumanoidStateType.GettingUp) end if chute then chute:Destroy() chute = nil end UI.send("land") end
function UI.on.down(h, n, c, rec) UI.big(rec and "NEW RECORD!  " .. h .. " m" or h .. " m high!", ("+%s coins"):format(UI.nice(n)) .. (c > 0 and ("  (%d picked up)"):format(c) or ""), rec and "ffe45c" or "8dffff", 3) UI.tune(rec and { 1, 1.25, 1.5, 2, 2.5 } or { 1.2, 1.5 }) if rec then task.delay(1.4, function() if not F and UI.me then for _, u in ipairs(D.CFG.upgrades) do local l = UI.me.up[u.id] or 0 if l < u.max and UI.me.coins >= UI.cost(u, l) then UI.open(1) break end end end end) end end
function UI.on.goal(t, n) task.delay(0.6, function() UI.big(t:upper() .. "!", "First time prize: +" .. UI.nice(n), "ffd23f", 4) UI.tune({ 1, 1.33, 1.66, 2, 2.5 }) end) end
function UI.on.news(who, t) UI.say(who .. ": " .. t .. "!", "ffe45c", 4) end
function UI.changed(s)
	bestL.Position = rung(s.st.Highest or 0)
	local g for i, q in ipairs(D.GOALS) do if (s.st.Goal or 0) < i then g = q break end end
	UI.chipL.Text = g and ("🎯 %s: %d m"):format(({ [450] = "Clouds", [1500] = "Planes", [3500] = "Space", [6500] = "Space junk", [10000] = "Moon", [14000] = "Candy", [18000] = "Black hole", [22000] = "Throne" })[g[1]], g[1]) or "👑 King of the Loo"
end
local cam = W.CurrentCamera
local sky = new("Atmosphere", Lighting, { Density = 0.28, Color = hex("bfe2ff"), Glare = 0, Haze = 1 })
local flames = {}
local function flamesFor(plr, r, on, k) -- what comes out of the bottom
	local f = flames[plr]
	if not f then f = {} for i = 1, 3 do f[i] = new("Part", UI.fx, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Neon, Shape = Enum.PartType.Ball, Color = hex(({ "ffe45c", "ff8a2f", "5fdc4f" })[i]) }) end flames[plr] = f end
	for i, p in ipairs(f) do
		p.Transparency = on and 0.15 or 1
		if on then local s = (4.4 - i * 0.9) * (k or 1) * (0.85 + math.random() * 0.3) p.Size = Vector3.one * s p.CFrame = r.CFrame * CFrame.new(math.random() - 0.5, -3.4 - i * 1.7, 0) end
	end
end
Run.Heartbeat:Connect(function(dt)
	local r, h = body()
	if F and not r then F = nil clear() return end
	if not F then return end
	dt = math.min(dt, 0.05)
	local s, t = F.s, os.clock()
	local pos = r.Position
	local alt = pos.Y - 5
	if h.Sit == false then h.Sit = true end
	if h:GetState() ~= Enum.HumanoidStateType.Physics then h:ChangeState(Enum.HumanoidStateType.Physics) end
	-- up and down
	F.boost = math.max(0, F.boost - dt)
	local fire = burning and F.fuel > 0 and not F.broken
	if fire then F.fuel = math.max(0, F.fuel - dt) F.vy += (s.power * (F.boost > 0 and 1.35 * s.ring or 1) - F.vy) * math.min(1, dt * 2.6)
	else F.vy = math.max(F.out and -330 or -70, F.vy - dt * (F.vy > 0 and 90 or 46)) end
	F.fire = fire
	if (F.fuel <= 0 or F.broken) and F.vy < 0 and not F.out then F.out = true UI.say(F.broken and "Your toilet is broken!" or "The tank is empty! Down you go", "ffb0b0", 2) UI.snd("thud", 0.6, 0.5) end
	-- steering
	local mv = controls and controls:GetMoveVector() or Vector3.zero
	local look = cam.CFrame.LookVector * Vector3.new(1, 0, 1)
	local fwd = cam.CFrame.UpVector * Vector3.new(1, 0, 1)
	local dir = (look.Magnitude > 0.2 and look or fwd).Unit
	local rightv = cam.CFrame.RightVector
	local want = (rightv * mv.X - dir * mv.Z) * s.turn * (F.out and 0.6 or 1)
	F.side = F.side:Lerp(want, math.min(1, dt * 5))
	local off = Vector3.new(pos.X - F.pad.X, 0, pos.Z - F.pad.Z)
	if off.Magnitude > D.WIDE + 12 then F.side -= off.Unit * dt * 260 end
	r.AssemblyLinearVelocity = Vector3.new(F.side.X, F.vy, F.side.Z)
	r.AssemblyAngularVelocity = Vector3.zero
	local lean = CFrame.Angles(math.clamp(F.side.Z / 160, -0.5, 0.5), 0, math.clamp(-F.side.X / 160, -0.5, 0.5))
	r.CFrame = r.CFrame:Lerp(CFrame.new(pos) * lean * CFrame.Angles(0, F.out and t * 5 % 6.28 or math.atan2(-dir.X, -dir.Z), 0), math.min(1, dt * 8))
	if alt > F.top then F.top = alt end
	-- the sky ahead
	if not F.out then fill(alt + 620) end
	for i = #things, 1, -1 do
		local q = things[i]
		q.at += q.v * dt
		local gap = q.at - pos
		if gap.Y < -90 or F.out then q.m:Destroy() table.remove(things, i)
		else
			local flat = Vector3.new(gap.X, 0, gap.Z)
			if q.kind == "coin" and gap.Magnitude < s.magnet * 2.2 then q.at -= gap.Unit * dt * (140 + math.abs(F.vy)) gap = q.at - pos end
			q.m:PivotTo(CFrame.new(q.at) * CFrame.Angles(0, t * q.spin, 0))
			local good = q.kind == "coin" or q.kind == "ring" or q.kind == "roll"
			if math.abs(gap.Y) < (good and 9 or q.r * 0.8 + 2) + math.abs(F.vy) * dt and flat.Magnitude < q.r + (good and 5 or 1.6) then
				if q.kind == "coin" then UI.send("coin") UI.snd("ping", 1.3 + (i % 5) * 0.1, 0.2)
				elseif q.kind == "ring" then UI.send("ring") F.fuel = math.min(F.max * 1.3, F.fuel + 0.9 * s.ring) F.boost = 1.1 F.vy = math.max(F.vy, s.power * 1.35 * s.ring) UI.snd("launch", 1.1, 0.5) UI.tune({ 1.5, 2 }) UI.burst(q.at, 12, { "ffe45c", "ff8a2f", "ffffff" }, 40, 1, 0.7)
				elseif q.kind == "roll" then F.fuel = math.min(F.max * 1.5, F.fuel + F.max * 0.35) UI.big("TOILET ROLL!", "Extra fuel", "ffffff", 1.2) UI.tune({ 1.2, 1.5, 1.9 }) UI.burst(q.at, 14, { "ffffff" }, 40, 1, 1)
				elseif t > F.safe then
					F.safe = t + 1.4 F.hull -= 1 F.vy = math.min(F.vy, -20) shake = 1
					UI.send("bump") UI.snd("thud", 0.5, 1) UI.burst(q.at, 20, { "ff5f6f", "ffffff", "ffb52e" }, 50, 1.4, 1)
					if F.hull <= 0 then F.broken = true UI.big("CRACK!", "Your toilet is broken", "ff6a6a", 2) else UI.say(("OUCH! The seat can take %d more"):format(F.hull), "ff9a9a") end
				end
				if good or t <= F.safe then q.m:Destroy() table.remove(things, i) end
			end
		end
	end
	local l = D.layer(math.max(0, alt))
	if l > F.layer and not F.out then F.layer = l UI.big("WELCOME TO " .. D.LAYERS[l].n:upper(), nil, "ffffff", 2.4) UI.tune({ 1, 1.5, 2 }) end
	if F.top >= D.TOP - 20 and not F.won then F.won = true F.fuel = 0 UI.big("THE GOLDEN THRONE!", "You are the King of the Loo!", "ffd23f", 6) for i = 0, 5 do task.delay(i * 0.3, function() local b = body() if b then UI.burst(b.Position, 24, { "ffd23f", "ffffff", "ff5fa8" }, 70, 2, 1.6) end end) end end
	-- a parachute, and home
	if F.out and not chute then chute = Kit.static({ { "s", 0, 9, 0, 13, 6, 13, "ff5fa8" }, { "s", 0, 9.2, 0, 13.2, 6, 6, "ffffff" }, { "c", 3, 4.6, 0, 0.15, 7, 0.15, "ffffff", 0, 0, -0.4 }, { "c", -3, 4.6, 0, 0.15, 7, 0.15, "ffffff", 0, 0, 0.4 } }, CFrame.new(), 1, folder, false) chute.WorldPivot = CFrame.new() end
	if chute then chute:PivotTo(CFrame.new(pos)) end
	if F.out and (t - (F.outAt or t) > 2.2 or alt < 8) or alt < 3 and t - F.t > 2.5 then finish() return end
	if F.out and not F.outAt then F.outAt = t end
end)
local skyT = 0
Run:BindToRenderStep("LooCam", Enum.RenderPriority.Camera.Value + 1, function(dt)
	local r = body()
	if not F or not r then if cam.CameraType == Enum.CameraType.Scriptable then cam.CameraType = Enum.CameraType.Custom end return end
	cam.CameraType = Enum.CameraType.Scriptable
	shake = math.max(0, shake - dt * 1.8)
	local up = math.clamp(F.vy / 14, -14, 26) -- look up the way you are going
	local at = r.Position
	local n = Vector3.new(math.noise(os.clock() * 16, 1), math.noise(os.clock() * 16, 5), 0) * shake * 3
	cam.CFrame = cam.CFrame:Lerp(CFrame.lookAt(at + Vector3.new(0, F.out and 14 or -9, 34), at + Vector3.new(0, F.out and -6 or 9 + up, 0)), math.min(1, dt * 9)) + n
	cam.CFrame = CFrame.new(Vector3.new(cam.CFrame.X, at.Y + (F.out and 14 or -9) + n.Y, cam.CFrame.Z)) * cam.CFrame.Rotation
	cam.FieldOfView = 70 + math.clamp(F.vy / 18, 0, 18)
end)
Run.RenderStepped:Connect(function(dt)
	local r = body()
	local alt = r and math.max(0, r.Position.Y - 5) or 0
	for _, plr in ipairs(Players:GetPlayers()) do
		local b = body(plr)
		local fly = plr:GetAttribute("Flying")
		if b then flamesFor(plr, b, plr == me and F and F.fire or plr ~= me and fly and b.AssemblyLinearVelocity.Y > 10, plr == me and F and F.boost > 0 and 1.6 or 1) end
	end
	for plr, f in pairs(flames) do if not plr.Parent or not body(plr) then for _, p in ipairs(f) do p:Destroy() end flames[plr] = nil end end
	high.Text = F and ("%d m"):format(F.out and F.top or alt) or "Best: " .. UI.nice(UI.me and UI.me.st.Highest or 0) .. " m"
	local k = F and math.clamp(F.fuel / F.max, 0, 1) or 1
	fuelF.Size = UDim2.fromScale(math.max(0.03, k), 1)
	fuelF.BackgroundColor3 = k > 0.4 and UI.GREEN or k > 0.18 and UI.HOT or UI.RED
	fuelT.Text = F and ("Tank %.1f s   %s"):format(F.fuel, string.rep("🛡", math.max(0, F.hull))) or "Tank full"
	mark.Position = rung(F and F.top or 0)
	big.Text = F and (F.out and "FALLING" or burning and "PSSSH!" or "HOLD!") or "FLUSH!"
	big.BackgroundColor3 = F and not F.out and burning and hex("ffb52e") or F and F.out and hex("5a5070") or hex("4bb3ff")
	UI.tip(not F and "Press FLUSH to take off" or F.out and nil or not burning and alt < 300 and "HOLD the button! Move to steer" or nil)
	skyT -= dt
	if skyT <= 0 then
		skyT = 0.3
		local l = D.LAYERS[D.layer(alt)]
		TS:Create(Lighting, TweenInfo.new(1.2), { ClockTime = l.t, Ambient = l.t == 0 and Color3.fromRGB(150, 140, 190) or Color3.fromRGB(150, 145, 165), OutdoorAmbient = l.t == 0 and Color3.fromRGB(160, 150, 205) or Color3.fromRGB(150, 150, 165) }):Play()
		TS:Create(sky, TweenInfo.new(1.2), { Density = alt > 6000 and 0 or 0.28 * (1 - alt / 7000), Color = hex(l.sky) }):Play()
	end
end)

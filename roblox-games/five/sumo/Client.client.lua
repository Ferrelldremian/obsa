-- Hamster Sumo: the hamsters, the wobbling floor, the bonks and the splashes
local Players, RS, Run, TS, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local function hamster(c)
	return { { "s", 0, 2.6, 0.1, 4.6, 4.6, 4.6, c }, { "s", 0, 2.2, -1, 3.2, 3.4, 2.8, "fff4e4" }, { "s", 0, 5, -0.5, 3.2, 2.8, 2.9, c }, { "s", 0.8, 4.6, -1.5, 1.5, 1.3, 1.2, "fff4e4" }, { "s", -0.8, 4.6, -1.5, 1.5, 1.3, 1.2, "fff4e4" }, { "s", 0, 5, -2.1, 0.5, 0.4, 0.4, "ff8aa8" }, { "s", 0.75, 5.4, -1.75, 0.5, 0.65, 0.3, "20242e" }, { "s", -0.75, 5.4, -1.75, 0.5, 0.65, 0.3, "20242e" },
		{ "s", 1.2, 6.4, -0.3, 1.1, 1.1, 0.5, c }, { "s", -1.2, 6.4, -0.3, 1.1, 1.1, 0.5, c }, { "s", 1.2, 6.4, -0.5, 0.65, 0.65, 0.3, "ffb0c8" }, { "s", -1.2, 6.4, -0.5, 0.65, 0.65, 0.3, "ffb0c8" }, { "s", 1.1, 0.4, -0.5, 1.2, 0.8, 1.8, "ffb0a0" }, { "s", -1.1, 0.4, -0.5, 1.2, 0.8, 1.8, "ffb0a0" }, { "s", 2, 3.2, -1.2, 0.9, 0.9, 1.4, c }, { "s", -2, 3.2, -1.2, 0.9, 0.9, 1.4, c } }
end
local hitAt = {}
local C = require(Shared:WaitForChild("Arena")).client(UI, Kit, {
	art = function(_, q) return hamster(q[2]) end, tagY = 8.6,
	pose = function(b, t, id) local k = math.max(0, 1 - (t - (hitAt[id] or -9)) * 1.4) return CFrame.new(b.at + Vector3.new(0, b.go and math.abs(math.sin(t * 14 + id)) * 0.6 or 0, 0)) * CFrame.Angles(k * 5, b.a, b.go and math.sin(t * 14 + id) * 0.12 or 0) end,
})
local hurt, out, shake = {}, {}, 0
function UI.on.hurt(l) hurt, out = {}, {} for _, q in ipairs(l) do hurt[q[1]], out[q[1]] = q[2], q[3] or nil end end
function UI.on.knock(v)
	local r, h = C.body()
	if not r then return end
	shake = math.min(1.5, 0.5 + v.Magnitude / 90)
	h:ChangeState(Enum.HumanoidStateType.FallingDown)
	r.AssemblyLinearVelocity = v
	task.delay(math.clamp(v.Magnitude / 110, 0.35, 0.9), function() if h.Parent then h:ChangeState(Enum.HumanoidStateType.GettingUp) end end)
end
function UI.on.hit(a, b, at, hot) hitAt[b] = os.clock() UI.burst(at + Vector3.new(0, 3, 0), hot and 26 or 12, hot and { "ff4b3f", "ffd23f", "ff8a2f" } or { "ffffff", "ffe45c" }, hot and 44 or 26, hot and 1 or 0.7, 0.6) if a == C.mine() then UI.snd("thud", hot and 0.6 or 1, 0.8) UI.float(at + Vector3.new(0, 6, 0), hot and "MEGA BONK!" or "BONK!", hot and "ff6a4a" or "ffe45c") else UI.snd("thud", 1.3, 0.25) end end
function UI.on.swing(id) if id == C.mine() then UI.snd("whoosh", 1.5, 0.3) end end
function UI.on.splash(id, at, by) out[id] = true at = Vector3.new(at.X, 4, at.Z) UI.burst(at, 34, { "ffffff", "9ae0ff", "4fc3f0" }, 60, 2, 1.2) UI.snd("whoosh", 0.5, 0.6) local q = C.who[id] if q and id ~= C.mine() then UI.say(by and ("%s knocked %s into the bath!"):format(by, q[1]) or q[1] .. " fell into the bath!", "ffffff", 2.2) end end
function UI.on.off(name, n) UI.big("SPLASH!", ("You knocked %s off! +%d coins"):format(name, n), "8dff7a", 2) UI.tune({ 1, 1.4, 1.8, 2.2 }) end
function UI.on.outof(pl, by) UI.big("SPLOOSH!", ("Place %d%s"):format(pl, by and ". " .. by .. " got you!" or ""), "4bd0ff", 3) end
function UI.on.start(k) out, hurt = {}, {} UI.close() local q = D.ROUNDS[k] UI.big(q.n, q.d, "ffe45c", 3) UI.tune({ 0.8, 0.8, 0.8, 1.6 }) end
function UI.on.done(pl, c) UI.big(pl == 1 and "YOU WIN!" or "PLACE " .. pl, ("+%s coins"):format(UI.nice(c)), pl == 1 and "ffd23f" or "ffffff", 4.5) UI.tune(pl == 1 and { 1, 1.25, 1.5, 1.75, 2, 2.5 } or { 1.2, 1.5 }) if pl == 1 then local r = C.body() if r then for i = 0, 3 do task.delay(i * 0.3, UI.burst, r.Position + Vector3.new(0, 6, 0), 20, { "ffd23f", "ff5fa8", "4bb3ff", "8dff7a" }, 34, 0.8, 1.4) end end end end
function UI.on.over(name, id) if id ~= C.mine() then UI.say(name .. " is the sumo champion!", "ffd23f", 4) end end
---------------------------------------------------------------- the floor wobbles, then drops: the server's tile only disappears, this copy does the falling
local world = W:WaitForChild("World")
local wobble = {}
function UI.on.shake(c)
	local p = world:FindFirstChild("T" .. c)
	if not p then return end
	local m = p:Clone()
	m.Name, m.CanCollide, m.CanQuery, m.Size, m.Parent = "Falling", false, false, p.Size + Vector3.new(0.1, 0.1, 0.1), C.folder
	m.Color = p.Color:Lerp(hex("ff3f4f"), 0.6)
	wobble[c] = { m = m, at = p.CFrame, t = os.clock() }
	if c % 2 == 0 then UI.snd("snap", 0.8, 0.12) end
end
function UI.on.floor() for _, q in pairs(wobble) do q.m:Destroy() end wobble = {} end
---------------------------------------------------------------- power-ups
local ART = { chilli = { { "c", 0, 1.6, 0, 1.3, 2.4, 1.3, "ff3f2f", 0, 0, 0.35 }, { "k", 0.85, 0.2, 0, 1.2, 1.8, 1.2, "ff3f2f", math.pi, 0, 0 }, { "c", -0.6, 3, 0, 0.7, 0.8, 0.7, "3fcf5f", 0, 0, 0.35 } }, anvil = { { "b", 0, 0.5, 0, 2.6, 0.9, 2, "5a6078" }, { "b", 0, 1.4, 0, 1.4, 1, 1.4, "5a6078" }, { "b", 0, 2.3, 0, 3.8, 1, 2, "747c98" } }, plaster = { { "b", 0, 1.8, 0, 3.6, 1.4, 0.4, "ffc9a0", 0, 0, 0.7 }, { "b", 0, 1.8, 0, 3.6, 1.4, 0.4, "ffb888", 0, 0, -0.7 }, { "b", 0, 1.8, 0, 1.2, 1.2, 0.6, "fff0e0" } } }
local powers = {}
function UI.on.power(id, k, at) if powers[id] then return end local m = Kit.static(ART[k], CFrame.new(), 1.2, C.folder, false) m.WorldPivot = CFrame.new() powers[id] = { m = m, at = at, k = k } UI.burst(at + Vector3.new(0, 3, 0), 8, { D.POWERS[k].c }, 14, 0.6, 0.7) end
function UI.on.took(id) local q = powers[id] if q then UI.burst(q.at + Vector3.new(0, 3, 0), 12, { D.POWERS[q.k].c, "ffffff" }, 24, 0.7, 0.8) q.m:Destroy() powers[id] = nil end end
function UI.on.have(k) local q = D.POWERS[k] UI.big(q.n, q.d, q.c, 1.5) UI.tune({ 1.2, 1.5, 2 }) end
function UI.changed(s) UI.chipL.Text = ("🏆 Wins %d  ·  bonks %d"):format(s.st.Wins or 0, s.st.Bonks or 0) end
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("late") end)
---------------------------------------------------------------- the button
local function swing(o) local r = C.body() if not r then return end o.wait(0.9) UI.send("bonk", r.CFrame.LookVector) end
local bonk = UI.action("👊 BONK", -150, -40, 112, "ff5f4b", Enum.KeyCode.E, swing)
UIS.InputBegan:Connect(function(i, busy) if not busy and i.UserInputType == Enum.UserInputType.MouseButton1 then bonk.go() end end)
---------------------------------------------------------------- every frame
local lastList = 0
Run.RenderStepped:Connect(function(dt)
	local t, id, st = os.clock(), C.mine(), C.attr("State", "break")
	shake = math.max(0, shake - dt * 2)
	local _, h = C.body()
	if h then h.CameraOffset = Vector3.new(math.noise(t * 15, 1), math.noise(t * 15, 6), 0) * shake * 2 end
	for c, q in pairs(wobble) do
		local k = t - q.t
		if k < 1.6 then q.m.CFrame = q.at * CFrame.new(0, 0.05, 0) * CFrame.Angles(math.sin(t * 40 + c) * 0.03 * k, 0, math.cos(t * 37 + c) * 0.03 * k)
		elseif k < 3 then local f = k - 1.6 q.m.CFrame = q.at * CFrame.new(0, -60 * f * f, 0) * CFrame.Angles(f * (c % 3 - 1), 0, f * (c % 5 - 2) * 0.6)
		else q.m:Destroy() wobble[c] = nil end
	end
	for _, q in pairs(powers) do q.m:PivotTo(CFrame.new(q.at + Vector3.new(0, 0.8 + math.sin(t * 3) * 0.5, 0)) * CFrame.Angles(0, t * 2, 0)) end
	local playing = st == "play" and id > 0 and C.who[id] ~= nil
	bonk.b.Visible = playing and not out[id]
	if t > lastList + 0.25 then
		lastList = t
		local l, n = {}, 0
		if st ~= "break" then for i, q in pairs(C.who) do if not out[i] then n += 1 end table.insert(l, { q[1], q[2], out[i] and "OUT" or (hurt[i] or 0) .. "%", out[i] == true, i }) end end
		table.sort(l, function(a, b) if a[4] ~= b[4] then return b[4] end return a[5] < b[5] end)
		C.list(l)
		C.top.Text = st == "break" and "HAMSTER SUMO!" or st == "end" and "ROUND OVER" or n .. " HAMSTERS LEFT"
		C.sub.Text = st == "break" and ("Next round in %d"):format(C.left()) or playing and not out[id] and ("Your damage: %d%%"):format(hurt[id] or 0) or ""
		C.sub.TextColor3 = playing and (hurt[id] or 0) > 80 and UI.RED or UI.WHITE
		UI.tip(st == "break" and "Buy upgrades while you wait. Friends can join you here!" or st == "play" and (playing and not out[id] and "Face somebody and press E, click or 👊. Red floor is about to fall!" or "You're in the next round") or nil)
	end
end)

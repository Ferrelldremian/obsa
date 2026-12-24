-- Boss for a Day: the four attacks, the big health bar, evil plans and all the noise
local Players, RS, Run, TS, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new = Players.LocalPlayer, Kit.hex, UI.new
UI.start(D.CFG)
local function body() local c = me.Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h end end
local function boss() return me:GetAttribute("Boss") ~= nil end
local plans, shake, dashV, dashT, asked = {}, 0, Vector3.zero, 0, nil
local function quick() return 0.88 ^ (plans.quick or 0) end
local function skin() local q = D.CFG.looks[me:GetAttribute("Look") or 1] return q.c, q.c2 end
local function act(name, x, y, d, c, key, wait, f) return UI.action(name, x, y, d, c, key, function(o) local r, h = body() if not r or not boss() then return end o.wait(wait * quick()) UI.send(name:lower()) if f then f(r, h) end end) end
local pads = {
	act("SMASH", -24, -150, 118, "d8302c", Enum.KeyCode.F, 0.9, function() UI.snd("launch", 0.7, 0.5) end),
	act("FIRE", -154, -120, 92, "ff8f1f", Enum.KeyCode.E, 5),
	act("CHARGE", -30, -280, 92, "8a5cf0", Enum.KeyCode.Q, 6, function(r, h) local d = h.MoveDirection.Magnitude > 0.1 and h.MoveDirection or r.CFrame.LookVector dashV, dashT = Vector3.new(d.X, 0, d.Z).Unit * 105, os.clock() + 0.55 UI.snd("whoosh", 0.7, 0.6) end),
	act("ROAR", -146, -222, 78, "2ec4a0", Enum.KeyCode.R, 14),
}
UIS.InputBegan:Connect(function(i, busy) if not busy and i.UserInputType == Enum.UserInputType.MouseButton1 and boss() then pads[1].go() end end)
local bar = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(460, 74), BackgroundTransparency = 0.12, Visible = false }), 18), UI.RED, 0.2, 3))
local waveT = new("TextLabel", bar, { Position = UDim2.fromOffset(14, 6), Size = UDim2.fromOffset(200, 28), TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = hex("ffe45c") })
local leftT = new("TextLabel", bar, { Position = UDim2.fromOffset(226, 7), Size = UDim2.fromOffset(220, 26), TextXAlignment = Enum.TextXAlignment.Right })
local track = UI.round(new("Frame", bar, { Position = UDim2.fromOffset(14, 40), Size = UDim2.fromOffset(432, 24), BackgroundColor3 = hex("4a1f2a") }), 12)
local fill = UI.round(new("Frame", track, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = UI.RED }), 12)
local hpT = new("TextLabel", track, { Size = UDim2.fromScale(1, 1), ZIndex = 3 })
local quitB = UI.scaled(new("Frame", UI.gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -10, 0, 8), Size = UDim2.fromOffset(120, 40), BackgroundTransparency = 1, Visible = false }))
UI.btn(quitB, "GIVE UP", hex("5a5070"), { Size = UDim2.fromScale(1, 1) }, function() if UI.quit then UI.quit = nil UI.send("quit") else UI.quit = true UI.say("Press again to give up. You keep your coins") task.delay(3, function() UI.quit = nil end) end end)
local red = new("Frame", UI.gui, { Size = UDim2.new(1, 0, 1, 80), Position = UDim2.fromOffset(0, -60), BackgroundColor3 = hex("ff2f3f"), BackgroundTransparency = 1, ZIndex = 0 })
local ask = UI.scaled(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.54), Size = UDim2.fromOffset(760, 330), BackgroundTransparency = 1, Visible = false, ZIndex = 22 }))
local askT = new("TextLabel", ask, { Size = UDim2.fromOffset(760, 44) })
new("UIStroke", askT, { Thickness = 3, Color = UI.INK })
local cards = {}
for i = 1, 3 do
	local b = UI.edge(UI.round(new("TextButton", ask, { Position = UDim2.fromOffset((i - 1) * 256, 60), Size = UDim2.fromOffset(246, 260), BackgroundColor3 = hex("3a2a6e"), Text = "" }), 20), UI.HOT, 0.2, 4)
	cards[i] = { b = b, icon = new("TextLabel", b, { Position = UDim2.fromOffset(73, 18), Size = UDim2.fromOffset(100, 90) }), n = new("TextLabel", b, { Position = UDim2.fromOffset(12, 122), Size = UDim2.fromOffset(222, 34), TextColor3 = hex("ffe45c") }), d = new("TextLabel", b, { Position = UDim2.fromOffset(16, 166), Size = UDim2.fromOffset(214, 62), Font = Enum.Font.GothamBold, TextWrapped = true }) }
	new("UITextSizeConstraint", cards[i].d, { MaxTextSize = 20 })
	b.Activated:Connect(function() if not ask.Visible then return end ask.Visible = false UI.snd("button", 1, 0.6) UI.tune({ 1.3, 1.7 }) local id = cards[i].id plans[id] = (plans[id] or 0) + 1 UI.send("plan", i) end)
end
function UI.on.plans(list, n)
	askT.Text = n > 0 and "Pick an evil plan" or "Your first evil plan"
	for i, id in ipairs(list) do for _, p in ipairs(D.PLAN) do if p.id == id then cards[i].id, cards[i].icon.Text, cards[i].n.Text, cards[i].d.Text = id, p.icon, p.n, p.d end end end
	asked = n
	task.delay(n > 0 and 1.3 or 0.3, function() if boss() and asked == n then ask.Visible = true end end)
end
function UI.on.begin() plans = {} UI.close() UI.big("YOU ARE THE BOSS", "The heroes are coming. Show them who's in charge!", "ff6f6f", 2.6) UI.tune({ 0.6, 0.75, 0.9, 1.2 }) end
function UI.on.wave(n, many, champ) asked = nil ask.Visible = false UI.big("WAVE " .. n, champ and "A CHAMPION is coming!" or many .. " heroes", champ and "ffd23f" or nil, 1.8) UI.snd("ping", 0.6, 0.5) UI.snd("ping", 0.8, 0.5, 0.2) end
function UI.on.place(n) UI.say("Your new lair: " .. n, "ffb52e", 3) end
function UI.on.clear(n, pay) UI.big("WAVE " .. n .. " BEATEN", "+" .. UI.nice(pay) .. " coins", "8dff7a", 1.4) UI.tune({ 1, 1.25, 1.5 }) end
function UI.on.over(n, kills, pay) ask.Visible = false UI.big("THE HEROES WIN", ("Wave %d. %d heroes beaten. +%s coins"):format(n, kills, UI.nice(pay)), "ff6f6f", 4) UI.tune({ 0.9, 0.7, 0.5 }) end
function UI.on.hurt(n) red.BackgroundTransparency = 0.72 shake = math.min(1, shake + n * 0.03) UI.snd("thud", 1.2, 0.35) end
function UI.on.dmg(at, n) UI.float(at + Vector3.new(math.random() * 2 - 1, 2, 0), tostring(n), "ffffff") end
function UI.on.ko(at, pay, c, name, champ) UI.burst(at, champ and 40 or 12, { c, "ffe45c", "ffffff" }, champ and 40 or 22, champ and 1.6 or 0.9, 0.9) UI.float(at + Vector3.new(0, 3, 0), "+" .. pay, "ffe45c") UI.snd("snap", 1 + math.random() * 0.3, 0.4) if champ then UI.big(name .. " IS BEATEN", nil, "ffd23f", 2) shake = 1 end end
function UI.on.boom(at, reach)
	shake = math.max(shake, 0.6)
	UI.snd("thud", 0.6, 0.7)
	local a = skin()
	local floor = Vector3.new(at.X, (workspace:FindFirstChild("Lair" .. (me:GetAttribute("Boss") or 0)) and 300 or at.Y - 4) + 0.5, at.Z)
	local p = new("Part", UI.fx, { Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Material = Enum.Material.Neon, Color = hex(a), Transparency = 0.3, Size = Vector3.new(0.4, 4, 4), CFrame = CFrame.new(floor) * CFrame.Angles(0, 0, math.pi / 2) })
	TS:Create(p, TweenInfo.new(0.35, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { Size = Vector3.new(0.3, reach * 2, reach * 2), Transparency = 1 }):Play()
	task.delay(0.4, function() p:Destroy() end)
	UI.burst(floor + Vector3.new(0, 1, 0), 12, { "8d99a8", "6d6580", a }, 26, 1.3, 0.8)
end
function UI.on.flame(at, look)
	UI.snd("whoosh", 0.5, 0.7)
	for k = 0, 11 do task.delay(k * 0.05, function()
		for _ = 1, 4 do
			local s = (math.random() - 0.5) * 0.7
			local d = CFrame.Angles(0, s, 0) * look
			local p = new("Part", UI.fx, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex(({ "ff3b1f", "ff8f1f", "ffd23f" })[math.random(3)]), Size = Vector3.one * 2, Position = at + look * 4 + Vector3.new(0, 1, 0) })
			TS:Create(p, TweenInfo.new(0.55), { Position = at + d * (30 + math.random() * 12) + Vector3.new(0, math.random() * 4, 0), Size = Vector3.one * (5 + math.random() * 3), Transparency = 1 }):Play()
			task.delay(0.6, function() p:Destroy() end)
		end
	end) end
end
function UI.on.roar(at) shake = 1 UI.snd("launch", 0.35, 0.9) UI.snd("thud", 0.4, 0.8) UI.big("ROAR!", nil, "8dffd9", 1) for i = 0, 2 do task.delay(i * 0.14, function() UI.on.boom(at, 58) end) end end
function UI.on.shot(a, b, t, c, big)
	local p = new("Part", UI.fx, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Material = Enum.Material.Neon, Color = hex(c), Size = Vector3.one * (big and 3 or 1.3), Position = a })
	TS:Create(p, TweenInfo.new(t, Enum.EasingStyle.Linear), { Position = b }):Play()
	if big then local r = new("Part", UI.fx, { Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Material = Enum.Material.Neon, Color = hex("ff3b4f"), Transparency = 0.6, Size = Vector3.new(0.2, 15, 15), CFrame = CFrame.new(b.X, 300.4, b.Z) * CFrame.Angles(0, 0, math.pi / 2) }) task.delay(t, function() r:Destroy() end) end
	task.delay(t, function() p:Destroy() UI.burst(b, big and 14 or 5, { c, "ffffff" }, big and 20 or 10, 0.8, 0.5) end)
end
function UI.on.swing(at) UI.burst(at + Vector3.new(0, 1, 0), 3, { "ffffff" }, 10, 0.4, 0.3) end
function UI.on.bang(at) shake = 1 UI.snd("thud", 0.5, 0.9) UI.burst(at, 30, { "ff3b1f", "ff8f1f", "ffd23f", "20242e" }, 40, 1.8, 1) end
function UI.on.spike(at) UI.snd("snap", 1.5, 0.3) UI.burst(at + Vector3.new(0, 1, 0), 8, { "c9ced8", "ffffff" }, 26, 0.7, 0.5) end
function UI.on.heal(a, b) UI.on.shot(a, b, 0.3, "8dff7a", false) end
function UI.changed(s) UI.chipL.Text = ("👑 Best wave: %d"):format(s.st["Best wave"] or 0) end
Run.RenderStepped:Connect(function(dt)
	local on = boss()
	bar.Visible, quitB.Visible = on, on and not UI.isOpen()
	for _, p in ipairs(pads) do p.b.Visible = on and not ask.Visible end
	red.BackgroundTransparency = math.min(1, red.BackgroundTransparency + dt * 1.2)
	if on then
		UI.tip()
		local hp, max = me:GetAttribute("HP") or 1, me:GetAttribute("Max") or 1
		fill.Size = UDim2.fromScale(math.clamp(hp / max, 0, 1), 1)
		hpT.Text = hp .. " / " .. max
		waveT.Text = "WAVE " .. (me:GetAttribute("Wave") or 0)
		leftT.Text = (me:GetAttribute("Left") or 0) .. " heroes  💰" .. UI.nice(me:GetAttribute("Loot") or 0)
		if me.CameraMinZoomDistance ~= 26 then me.CameraMaxZoomDistance = 46 me.CameraMinZoomDistance = 26 end
	else
		if ask.Visible then ask.Visible = false end
		UI.tip(UI.me and "Step on the red circle to become the boss" or nil)
		if me.CameraMinZoomDistance ~= 0.5 then me.CameraMinZoomDistance = 0.5 me.CameraMaxZoomDistance = 40 end
	end
	shake = math.max(0, shake - dt * 2.4)
	local r, h = body()
	if h then h.CameraOffset = Vector3.new((math.random() - 0.5) * shake, (math.random() - 0.5) * shake + (on and 3 or 0), 0) end
	if r and os.clock() < dashT then r.AssemblyLinearVelocity = Vector3.new(dashV.X, r.AssemblyLinearVelocity.Y, dashV.Z) if math.random() < 0.5 then local a, b = skin() UI.burst(r.Position, 1, { a, b }, 4, 1.6, 0.5) end end
end)

-- Headwind, screen side: aiming and shooting, raiders, the big machines, wind, capes and the menus
local Players, RS, Run, TS, UIS, Light = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("UserInputService"), game:GetService("Lighting")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, W, V, hex, new = Players.LocalPlayer, workspace, Vector3.new, Kit.hex, UI.new
local clock = os.clock
UI.start(D.CFG)
pcall(function() game:GetService("StarterGui"):SetCoreGuiEnabled(Enum.CoreGuiType.Backpack, false) end)
local function flat(v) return V(v.X, 0, v.Z) end
local folder = Instance.new("Folder") folder.Name = "Drawn" folder.Parent = W
local world = W:WaitForChild("World")
local solid = RaycastParams.new() solid.FilterType = Enum.RaycastFilterType.Include solid.FilterDescendantsInstances = { world, W.Terrain }
local function body() local c = me.Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h, c end end
local function model(l, k) local m = Kit.static(l, CFrame.new(0, -900, 0), k or 1, folder, false) m.WorldPivot = CFrame.new(0, -900, 0) return m end
local function glow(props) props.Anchored, props.CanCollide, props.CanQuery, props.CanTouch, props.CastShadow, props.Material = true, false, false, false, false, Enum.Material.Neon return new("Part", UI.fx, props) end
local state, kind, wind, shake = "camp", 0, 12, 0
local touch = UIS.TouchEnabled and not UIS.KeyboardEnabled
pcall(function() touch = UIS.TouchEnabled and (touch or UIS.PreferredInput == Enum.PreferredInput.Touch) end)
if Run:IsStudio() and W:GetAttribute("TestTouch") then touch = true end -- Studio only: see the thumb buttons
local gunI = 1
---------------------------------------------------------------- the sky of every mission
local air, colour = Light:FindFirstChildOfClass("Atmosphere"), Light:FindFirstChildOfClass("ColorCorrectionEffect")
local rays = Light:FindFirstChildOfClass("SunRaysEffect")
local windV = V(1, 0, 0.45).Unit
local function sky(k)
	local s = D.SKY[k]
	local t = TweenInfo.new(1.6)
	TS:Create(Light, t, { ClockTime = s[1], Brightness = s[6], ExposureCompensation = k == "night" and 0.4 or k == "storm" and 0.3 or 0, OutdoorAmbient = hex(s[7]), Ambient = hex(s[7]):Lerp(Color3.new(), 0.35) }):Play()
	if air then TS:Create(air, t, { Density = s[2], Haze = s[3], Color = hex(s[4]), Decay = hex(s[5]) }):Play() end
	if colour then TS:Create(colour, t, { Saturation = 0.12, Contrast = 0.16, TintColor = Color3.new(1, 1, 1):Lerp(hex(s[4]), 0.12) }):Play() end
	if rays then rays.Intensity = 0.14 end
	wind = s[8]
end
sky("camp")
-- sand that blows past the camera
local blow = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Transparency = 1, Size = V(90, 26, 90) })
local dust = new("ParticleEmitter", blow, { Texture = "rbxasset://textures/particles/smoke_main.dds", Rate = 26, Lifetime = NumberRange.new(2, 3.4), Speed = NumberRange.new(0), Size = NumberSequence.new(5, 13), Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.3, 0.86), NumberSequenceKeypoint.new(1, 1) }), Color = ColorSequence.new(hex("e0b080")), LightInfluence = 1, RotSpeed = NumberRange.new(-20, 20) })
local streak = new("ParticleEmitter", blow, { Texture = "rbxasset://textures/particles/sparkles_main.dds", Rate = 60, Lifetime = NumberRange.new(1, 1.8), Speed = NumberRange.new(0), Size = NumberSequence.new(0.16, 0.05), Transparency = NumberSequence.new(0.35, 1), Color = ColorSequence.new(hex("ffe0b0")), LightInfluence = 0.7 })
---------------------------------------------------------------- the cross in the middle, heat, health
local hud = new("ScreenGui", me:WaitForChild("PlayerGui"), { Name = "Aim", IgnoreGuiInset = true, ResetOnSpawn = false, DisplayOrder = 4 })
local cross = new("Frame", hud, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(60, 60), BackgroundTransparency = 1, Visible = false })
local lines = {}
for i = 1, 4 do local a = (i - 1) * 90 lines[i] = new("Frame", cross, { AnchorPoint = Vector2.new(0.5, 0.5), Size = i % 2 == 1 and UDim2.fromOffset(3, 11) or UDim2.fromOffset(11, 3), BackgroundColor3 = UI.WHITE }) new("UIStroke", lines[i], { Color = UI.INK, Thickness = 1, Transparency = 0.4 }) end
local dot = UI.round(new("Frame", cross, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(4, 4), BackgroundColor3 = hex("ff4f7a") }), 2)
local tick_ = new("TextLabel", cross, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(46, 46), Text = "X", Font = Enum.Font.GothamBold, TextTransparency = 1 })
local red = new("Frame", hud, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex("ff2f3f"), BackgroundTransparency = 1, ZIndex = 0 })
local low = UI.scaled(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 14, 1, -14), Size = UDim2.fromOffset(270, 76), BackgroundTransparency = 1 }))
local function meter(y, h, c) local t = UI.edge(UI.round(new("Frame", low, { Position = UDim2.fromOffset(0, y), Size = UDim2.fromOffset(270, h), BackgroundTransparency = 0.15 }), 9)) local f = UI.round(new("Frame", t, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex(c) }), 9) local l = new("TextLabel", t, { AnchorPoint = Vector2.new(0, 0.5), Position = UDim2.new(0, 10, 0.5, 0), Size = UDim2.new(1, -20, 0.72, 0), TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 3 }) return f, l end
local hpF, hpL = meter(0, 34, "3fcf74")
local heatF, heatL = meter(42, 26, "4be0ff")
if touch then low.AnchorPoint, low.Position = Vector2.new(0.5, 0), UDim2.new(0.5, 0, 0, 62) end
-- the task at the top
local top = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(400, 76), BackgroundTransparency = 0.15, Visible = false }), 16), hex("ffb02e"), 0.4, 2))
local taskL = new("TextLabel", top, { Position = UDim2.fromOffset(12, 7), Size = UDim2.fromOffset(290, 24), TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = hex("ffe0a8") })
local timeL = new("TextLabel", top, { Position = UDim2.fromOffset(306, 7), Size = UDim2.fromOffset(82, 24), TextXAlignment = Enum.TextXAlignment.Right })
local track = UI.round(new("Frame", top, { Position = UDim2.fromOffset(12, 40), Size = UDim2.fromOffset(376, 24), BackgroundColor3 = hex("120e1a") }), 10)
local fill = UI.round(new("Frame", track, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = hex("ffb02e") }), 10)
local fillL = new("TextLabel", track, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromScale(0.94, 0.8), ZIndex = 3 })
---------------------------------------------------------------- the vote
local vote = UI.scaled(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.53), Size = UDim2.fromOffset(800, 220), BackgroundTransparency = 1, Visible = false }))
local voteL = new("TextLabel", vote, { Size = UDim2.fromOffset(800, 34) }) new("UIStroke", voteL, { Thickness = 2, Color = UI.INK })
local cards, offer, mine = {}, nil, 0
for i = 1, 3 do
	local b = UI.edge(UI.round(new("TextButton", vote, { Position = UDim2.fromOffset((i - 1) * 268, 46), Size = UDim2.fromOffset(258, 168), BackgroundColor3 = hex("241c34"), BackgroundTransparency = 0.08 }), 16), hex("ffb02e"), 0.3, 3)
	cards[i] = { b = b, i = new("TextLabel", b, { Position = UDim2.fromOffset(94, 10), Size = UDim2.fromOffset(70, 52) }), n = new("TextLabel", b, { Position = UDim2.fromOffset(10, 66), Size = UDim2.fromOffset(238, 30), TextColor3 = hex("ffb02e") }), d = new("TextLabel", b, { Position = UDim2.fromOffset(12, 98), Size = UDim2.fromOffset(234, 40), TextWrapped = true, Font = Enum.Font.GothamBold }), v = new("TextLabel", b, { Position = UDim2.fromOffset(10, 142), Size = UDim2.fromOffset(238, 20), TextColor3 = hex("8dff7a") }) }
	new("UITextSizeConstraint", cards[i].d, { MaxTextSize = 17 })
	b.Activated:Connect(function() mine = i UI.snd("button", 1.2, 0.5) UI.send("vote", i) end)
end
function UI.on.vote(l) offer, mine = l, 0 for i, k in ipairs(l) do local m = D.MISSIONS[k] cards[i].i.Text, cards[i].n.Text, cards[i].d.Text, cards[i].v.Text = m.icon, m.n, m.d, "" end end
function UI.on.votes(n) for i, c in ipairs(cards) do c.v.Text = n[i] > 0 and n[i] .. (n[i] == 1 and " vote" or " votes") or "" end end
---------------------------------------------------------------- the gun shop
local shop = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.53), Size = UDim2.fromOffset(700, 440), Visible = false, ZIndex = 25, Active = true }), 20), hex("4be0ff"), 0.3, 3))
new("TextLabel", shop, { Position = UDim2.fromOffset(20, 14), Size = UDim2.fromOffset(500, 34), Text = "YOUR GUNS", TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = hex("4be0ff"), ZIndex = 26 })
UI.btn(shop, "X", UI.RED, { Position = UDim2.fromOffset(636, 12), Size = UDim2.fromOffset(48, 42), ZIndex = 26 }, function() shop.Visible = false end)
local rows = {}
for i, g in ipairs(D.GUNS) do
	local f = UI.edge(UI.round(new("Frame", shop, { Position = UDim2.fromOffset(18, 62 + (i - 1) * 73), Size = UDim2.fromOffset(664, 67), BackgroundColor3 = hex("2a2340"), ZIndex = 26 }), 12))
	UI.round(new("Frame", f, { Position = UDim2.fromOffset(12, 12), Size = UDim2.fromOffset(12, 43), BackgroundColor3 = hex(g.c), ZIndex = 27 }), 6)
	new("TextLabel", f, { Position = UDim2.fromOffset(38, 8), Size = UDim2.fromOffset(300, 26), Text = g.n, TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 27 })
	new("TextLabel", f, { Position = UDim2.fromOffset(38, 37), Size = UDim2.fromOffset(350, 19), Text = g.d, TextXAlignment = Enum.TextXAlignment.Left, Font = Enum.Font.GothamBold, TextColor3 = hex("d9cfff"), ZIndex = 27 })
	new("TextLabel", f, { Position = UDim2.fromOffset(392, 22), Size = UDim2.fromOffset(118, 22), Text = ("%d a second"):format(g.dmg * g.many * g.rate), TextColor3 = hex(g.c), ZIndex = 27 })
	rows[i] = UI.btn(f, "", UI.GREEN, { Position = UDim2.fromOffset(520, 11), Size = UDim2.fromOffset(130, 45), ZIndex = 27 }, function() UI.send("gun", i) end)
end
local function shelves()
	local s = UI.me
	if not s then return end
	for i, g in ipairs(D.GUNS) do local own = i == 1 or (s.st["Own" .. i] or 0) > 0 rows[i].Text = gunI == i and "IN HAND" or own and "TAKE" or "💰 " .. UI.nice(g.price) rows[i].BackgroundColor3 = gunI == i and hex("7d5cff") or (own or s.coins >= g.price) and UI.GREEN or hex("5a5070") end
end
local function openShop() UI.close() shop.Visible = not shop.Visible shelves() end
local gunB = UI.scaled(new("Frame", UI.gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -10, 0, 8), Size = UDim2.fromOffset(150, 46), BackgroundTransparency = 1 }))
UI.btn(gunB, "🔫 GUNS", hex("2f8fb0"), { Size = UDim2.fromScale(1, 1) }, openShop)
UIS.InputBegan:Connect(function(i, busy) if not busy and i.KeyCode == Enum.KeyCode.B then openShop() end end)
me:GetAttributeChangedSignal("Gun"):Connect(function() gunI = me:GetAttribute("Gun") or 1 shelves() end)
gunI = me:GetAttribute("Gun") or 1
function UI.changed(s) UI.chipL.Text = ("💀 %d  ·  🏆 %d"):format(s.st.Kills or 0, s.st.Wins or 0) shelves() end
---------------------------------------------------------------- raiders on this screen
local foes, NAMES, boss = {}, { "raider", "gunner", "brute", "sniper", "drone" }, nil
local function mid(f) return f.at + V(0, f.t.fly and 0 or 3 * (f.t.big or 1), 0) end
local function drop(id) local f = foes[id] if f then f.m:Destroy() if f.l1 then f.l1:Destroy() f.l2:Destroy() end if f.bar then f.bar:Destroy() end foes[id] = nil end end
function UI.on.foes(a)
	local seen = {}
	for i = 1, #a, 7 do
		local id, at = a[i], V(a[i + 2] / 10, a[i + 3] / 10, a[i + 4] / 10)
		seen[id] = true
		local f = foes[id]
		if not f then
			local k = NAMES[a[i + 1]]
			local t = D.FOE[k]
			local l, leg = D.foe(k)
			f = { k = k, t = t, at = at, m = model(l, t.big), a = 0, ph = id * 1.7, walk = 0, hp = 100, swing = 0 }
			if leg then f.l1, f.l2 = model(leg, t.big), model(leg, t.big) end
			foes[id] = f
		end
		f.to, f.ta = at, a[i + 5] / 50
		if a[i + 6] < f.hp then
			f.hp = a[i + 6]
			if not f.bar then f.anchor = new("Attachment", W.Terrain, {}) f.bar = f.anchor local g = new("BillboardGui", f.anchor, { Size = UDim2.fromScale(4 * (t and t.big or 1), 0.45), MaxDistance = 160 }) local b = new("Frame", g, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex("1a1420") }) f.fill = new("Frame", b, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex(f.t.c2) }) end
			f.fill.Size = UDim2.fromScale(f.hp / 100, 1)
		end
	end
	for id in pairs(foes) do if not seen[id] then drop(id) end end
end
function UI.on.ko(id, at, k) local t = D.FOE[k] drop(id) UI.burst(at, k == "brute" and 22 or 11, { t.c, t.c2, "3a3038" }, 26, 1, 0.9) UI.snd("snap", 0.8 + math.random() * 0.4, 0.4) if k == "drone" then UI.on.boom(at, 5) end end
function UI.on.swing(id) local f = foes[id] if f then f.swing = clock() + 0.45 end end
local lasers = {}
function UI.on.aim(id, user, t) local p = Players:GetPlayerByUserId(user) if p then table.insert(lasers, { id = id, p = p, till = clock() + t, b = glow({ Color = hex("ff4f7a"), Transparency = 0.35, Size = V(0.12, 0.12, 1) }) }) if p == me then UI.say("A marksman is aiming at you! MOVE!", "ff8aa8", 1) end end end
---------------------------------------------------------------- the big ones
local function clearBoss() if boss then for _, m in ipairs(boss.all) do m:Destroy() end boss = nil end end
local function makeBoss(k)
	clearBoss()
	boss = { k = k, all = {}, cf = CFrame.new(0, -900, 0), gone = 0, w = {}, legs = {}, marks = {} }
	local function add(m) table.insert(boss.all, m) return m end
	boss.m = add(model(k == "walker" and D.WALKER or k == "ship" and D.SHIP or D.KING))
	if k == "walker" then for i = 1, 4 do boss.legs[i] = { add(model(D.THIGH)), add(model(D.SHIN)) } end elseif k == "king" then boss.legs = { { add(model(D.KLEG)) }, { add(model(D.KLEG)) } } end
	for i, w in ipairs(D.BOSS[k].weak) do boss.marks[i] = add(new("Part", folder, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex("ff3b6a"), Size = V(1, 1, 1) * w[4] * 1.9, Transparency = k == "king" and 1 or 0.1 })) end
end
function UI.on.boss(k, cf, w, max) if not boss or boss.k ~= k then makeBoss(k) boss.cf = cf end boss.to, boss.w, boss.max = cf, w, max end
function UI.on.arrive(n, say) UI.big(n, say, "ff5a6a", 4.5) UI.snd("launch", 0.3, 1) UI.snd("thud", 0.35, 1, 0.3) shake = 1 end
function UI.on.weak(i, at) UI.big("WEAK SPOT BROKEN!", nil, "ffd23f", 1.6) UI.on.boom(at, 16) UI.tune({ 1, 1.3, 1.7 }) end
function UI.on.fall(k, cf) for i = 1, 14 do task.delay(i * 0.13, function() UI.on.boom((cf * CFrame.new(math.random(-16, 16), k == "walker" and math.random(6, 44) or math.random(0, 9), math.random(-18, 18))).Position, 9 + math.random(9)) end) end end
function UI.on.slash() if boss then boss.slash = clock() UI.snd("whoosh", 0.6, 0.9) end end
function UI.on.salvo(cf) for i = 1, 4 do task.delay(i * 0.12, function() local p = (cf * CFrame.new(i % 2 == 0 and 9 or -9, 50, -8)).Position local b = glow({ Shape = Enum.PartType.Ball, Color = hex("ffb02e"), Size = V(3, 3, 3), Position = p }) TS:Create(b, TweenInfo.new(0.7), { Position = p + V(math.random(-20, 20), 90, math.random(-20, 20)) }):Play() task.delay(0.7, function() b:Destroy() end) UI.snd("launch", 0.7, 0.4) end) end end
---------------------------------------------------------------- bolts, blasts and marks
local function tracer(a, b, c, w)
	local l = (b - a).Magnitude
	if l < 1 then return end
	local p = glow({ Color = hex(c), Size = V(w, w, l), CFrame = CFrame.lookAt(a, b) * CFrame.new(0, 0, -l / 2), Transparency = 0.1 })
	TS:Create(p, TweenInfo.new(0.13), { Size = V(0.02, 0.02, l), Transparency = 1 }):Play()
	task.delay(0.14, function() p:Destroy() end)
end
local function spark(at, c, n) UI.burst(at, n or 4, { c, "ffffff" }, 16, 0.4, 0.35) end
function UI.on.bolt(a, b, t, c, k) local p = glow({ Color = hex(c), Size = V(0.35, 0.35, 3.2) * k, CFrame = CFrame.lookAt(a, b) }) TS:Create(p, TweenInfo.new(t, Enum.EasingStyle.Linear), { CFrame = CFrame.lookAt(b, b + (b - a)) }):Play() task.delay(t, function() p:Destroy() spark(b, c, 3) end) end
function UI.on.mark(at, r, t, c)
	local at2 = at + V(0, 0.5, 0)
	local p = glow({ Shape = Enum.PartType.Cylinder, Color = hex(c), Transparency = 0.72, Size = V(0.5, r * 2, r * 2), CFrame = CFrame.new(at2) * CFrame.Angles(0, 0, math.pi / 2) })
	local q = glow({ Shape = Enum.PartType.Cylinder, Color = hex(c), Transparency = 0.35, Size = V(0.7, 1, 1), CFrame = p.CFrame })
	TS:Create(q, TweenInfo.new(t, Enum.EasingStyle.Linear), { Size = V(0.7, r * 2, r * 2) }):Play()
	task.delay(t, function() p:Destroy() q:Destroy() end)
end
function UI.on.boom(at, r)
	local cam = W.CurrentCamera.CFrame.Position
	local d = (cam - at).Magnitude
	shake = math.max(shake, math.clamp(1.2 - d / 90, 0, 1)) UI.snd("thud", 0.45 + math.random() * 0.15, math.clamp(1 - d / 260, 0.1, 0.9))
	for i, c in ipairs({ "fff0c0", "ff8a2e", "5a4a48" }) do local p = glow({ Shape = Enum.PartType.Ball, Color = hex(c), Size = V(1, 1, 1), Position = at + V(0, i - 1, 0), Transparency = 0.1 * i }) if i == 3 then p.Material = Enum.Material.SmoothPlastic end TS:Create(p, TweenInfo.new(0.22 + i * 0.12, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { Size = V(1, 1, 1) * r * (0.9 + i * 0.35), Transparency = 1 }):Play() task.delay(0.7, function() p:Destroy() end) end
	UI.burst(at, 12, { "ff8a2e", "ffd23f", "3a3038" }, 34, 1.1, 0.9)
end
function UI.on.arc(a, b) tracer(a, b, "c77dff", 0.5) end
function UI.on.ping(at) spark(at, "4be0ff", 6) UI.snd("ping", 2, 0.3) end
function UI.on.dome(at, t) local p = new("Part", UI.fx, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.ForceField, Color = hex("4be0ff"), Size = V(2, 2, 2), Position = at }) TS:Create(p, TweenInfo.new(0.35, Enum.EasingStyle.Back), { Size = V(26, 26, 26) }):Play() UI.snd("launch", 1.6, 0.6) UI.tune({ 1.2, 1.6 }) task.delay(t, function() TS:Create(p, TweenInfo.new(0.3), { Size = V(1, 1, 1), Transparency = 1 }):Play() task.wait(0.3) p:Destroy() end) end
function UI.on.emp(at) shake = math.max(shake, 0.5) UI.snd("launch", 0.6, 0.8) for i = 0, 2 do local p = glow({ Shape = Enum.PartType.Ball, Color = hex("c77dff"), Transparency = 0.6, Size = V(2, 2, 2), Position = at }) TS:Create(p, TweenInfo.new(0.45 + i * 0.12), { Size = V(84, 84, 84), Transparency = 1 }):Play() task.delay(0.7, function() p:Destroy() end) end end
function UI.on.crate(at) UI.burst(at + V(0, 3, 0), 30, { "ffb02e", "ffe08a", "ffffff" }, 34, 0.9, 1.2) UI.tune({ 1, 1.25, 1.5, 2 }) end
function UI.on.pay(n, at) if at then UI.float(at, "+" .. n, "ffe45c") end end
function UI.on.hit(n, at) if at then UI.float(at + V(math.random() * 3 - 1.5, 2, 0), tostring(n), "ffffff") end tick_.TextTransparency = 0 UI.snd("click", 2.2, 0.5) end
function UI.on.hurt(n) red.BackgroundTransparency = 0.7 shake = math.min(1, shake + n * 0.025) UI.snd("thud", 1.3, 0.4) end
function UI.on.down() UI.big("YOU'RE DOWN", "Back in a moment", "ff6a6a", 2) UI.tune({ 0.9, 0.7, 0.5 }) end
function UI.on.news(a, b) UI.big(a, b, "ffb02e", 2.6) UI.tune({ 0.8, 1, 1.2 }) end
function UI.on.over(won, pay, n) UI.big(won and "MISSION COMPLETE" or "MISSION FAILED", ("%s  ·  +%s coins"):format(n, UI.nice(pay)), won and "8dff7a" or "ff6a6a", 5) UI.tune(won and { 1, 1.25, 1.5, 2, 2.5 } or { 0.9, 0.7, 0.5 }) end
function UI.on.state(s, k)
	state, kind = s, k
	if s ~= "camp" then local m = D.MISSIONS[k] if not m then return end offer = nil shop.Visible = false UI.close() sky(m.sky) UI.big(m.n, m.d, "ffb02e", 3) UI.tune({ 0.6, 0.8, 1, 1.4 }) else sky("camp") clearBoss() for id in pairs(foes) do drop(id) end end
end
---------------------------------------------------------------- where to go
local goals, working = {}, 0
function UI.on.obj(l)
	for _, g in ipairs(goals) do g.a:Destroy() g.p:Destroy() end
	goals = {}
	for i, q in ipairs(l) do
		local at = V(q[1], q[2], q[3])
		local a = new("Attachment", W.Terrain, { WorldPosition = at + V(0, 9, 0) })
		local g = new("BillboardGui", a, { Size = UDim2.fromOffset(64, 70), AlwaysOnTop = true })
		new("TextLabel", g, { Size = UDim2.fromScale(1, 0.62), Text = q[4] })
		local t = new("TextLabel", g, { Position = UDim2.fromScale(0, 0.64), Size = UDim2.fromScale(1, 0.32), TextColor3 = hex(q[5]) }) new("UIStroke", t, { Thickness = 2, Color = UI.INK })
		local p = new("Part", folder, { Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex(q[5]), Transparency = 0.82, Size = V(150, 3 * q[6], 3 * q[6]), CFrame = CFrame.new(at + V(0, 75, 0)) * CFrame.Angles(0, 0, math.pi / 2) })
		goals[i] = { a = a, p = p, t = t, at = at }
		if q[4] == "📦" then goals[i].box = true local m = Kit.static({ { "b", 0, 2, 0, 6, 4, 4, "a8703a", 0, 0, 0, "m" }, { "b", 0, 2, 0, 6.2, 0.6, 4.2, "ffb02e", 0, 0, 0, "n" }, { "b", 2, 2, 0, 0.6, 4.2, 4.2, "3a3230", 0, 0, 0, "m" }, { "b", -2, 2, 0, 0.6, 4.2, 4.2, "3a3230", 0, 0, 0, "m" } }, CFrame.new(at), 1, folder, false) m.Parent = p end
	end
end
function UI.on.work(at, k) working = clock() + 0.4 UI.tip(("Opening the crate...  %d%%"):format(math.min(100, k * 100))) end
---------------------------------------------------------------- shooting
local heat, hot, nextShot, held, kick = 0, 0, 0, false, 0
local rng = Random.new()
local function mount() local r, h = body() return h and h.SeatPart and h.SeatPart.Name == "Gun" end
local function muzzle() local c = me.Character local g = c and c:FindFirstChild("Gun") local h = g and g:FindFirstChild("Handle") local r = body() if mount() and r then return r.Position + W.CurrentCamera.CFrame.LookVector * 5 + V(0, 2, 0) end return h and (h.CFrame * CFrame.new(0, 0.6, -D.GUNS[gunI].len)).Position or r and r.Position + V(0, 1.5, 0) end
local function trace(o, d, range) -- the first thing on this line
	local hitW = W:Raycast(o, d * (range + 30), solid)
	local best, id = hitW and (hitW.Position - o).Magnitude or range + 30, nil
	local plus, wide = touch and 1.7 or 1.1, touch and 0.035 or 0.006
	for i, f in pairs(foes) do local p = mid(f) - o local t = p:Dot(d) if t > 0 and t < best + 3 and (p - d * t).Magnitude < f.t.r * plus * 0.8 + t * wide then best, id = t, i end end
	if boss then for i = 1, #boss.w do if D.open(boss.k, boss.w, i) then local at, s = D.weak(boss.k, boss.cf, i) local p = at - o local t = p:Dot(d) if t > 0 and t < best + 14 and (p - d * t).Magnitude < s * plus + t * wide then best, id = t, -i end end end end
	return o + d * best, id
end
local function fire()
	local r, h = body()
	local now = clock()
	if not r or state ~= "raid" or now < nextShot or now < hot or shop.Visible or UI.isOpen() then return end
	local g, m = D.GUNS[gunI], mount()
	if h.SeatPart and not m then return end
	local rate = m and 3.2 or g.rate
	nextShot = now + 1 / rate
	local cool = 0.94 ^ (UI.me and UI.me.up.cool or 0)
	heat += (m and 0.09 or g.heat) * cool
	if heat >= 1 then heat = 1 hot = now + 1.7 UI.say("Too hot! Let it cool", "ff9a6a", 1.2) UI.snd("thud", 2, 0.3) end
	local cam = W.CurrentCamera
	local ray = cam:ViewportPointToRay(cam.ViewportSize.X / 2, cam.ViewportSize.Y / 2)
	local from = muzzle()
	local skip = math.max(0, (r.Position - ray.Origin):Dot(ray.Direction)) -- not things between the camera and you
	local ids, last = {}, nil
	for _ = 1, m and 1 or g.many do
		local w = m and 0.004 or g.wide
		local d = (ray.Direction + V(rng:NextNumber(-w, w), rng:NextNumber(-w, w), rng:NextNumber(-w, w))).Unit
		local at, id = trace(ray.Origin + d * skip, d, m and 260 or g.range)
		if id then table.insert(ids, id) end
		last = at
		tracer(from, at, m and "ffb02e" or g.c, m and 0.8 or g.boom and 0.9 or g.heat > 0.25 and 0.6 or 0.25)
		if id then spark(at, "ff8a6a", 3) else spark(at, "e0b080", 2) end
	end
	if g.boom or m then UI.on.boom(last, m and 7 or 12) end
	UI.send("shoot", last.X, last.Y, last.Z, ids)
	kick = math.min(1, kick + (g.heat > 0.15 and 0.8 or 0.25))
	UI.snd("whoosh", (m and 0.7 or g.snd) + rng:NextNumber(-0.05, 0.05), 0.3) UI.snd("snap", (m and 0.6 or g.snd) * 0.9, 0.22)
	local f = glow({ Shape = Enum.PartType.Ball, Color = hex(g.c), Size = V(1, 1, 1) * (g.heat > 0.15 and 2 or 1.1), Position = from }) task.delay(0.05, function() f:Destroy() end)
end
function UI.on.tr(user, to, k) local p = Players:GetPlayerByUserId(user) local r = p and p.Character and p.Character:FindFirstChild("HumanoidRootPart") if r then local g = D.GUNS[k] tracer(r.Position + V(0, 1.2, 0), to, g and g.c or "ffb02e", 0.35) if not g or g.boom then UI.on.boom(to, 9) end end end
UIS.InputBegan:Connect(function(i, busy) if (not busy and i.UserInputType == Enum.UserInputType.MouseButton1 and not touch) or i.KeyCode == Enum.KeyCode.ButtonR2 then held = true end end)
UIS.InputEnded:Connect(function(i) if i.UserInputType == Enum.UserInputType.MouseButton1 or i.KeyCode == Enum.KeyCode.ButtonR2 then held = false end end)
local pads = {}
local fireB = UI.action("FIRE", -30, -120, 124, "ff5a3c", nil, function() end)
fireB.b.InputBegan:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch then held = true end end)
fireB.b.InputEnded:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch then held = false end end)
local function thumbs() -- around the jump button of a phone
	if not UIS.TouchEnabled then return end
	local v = W.CurrentCamera.ViewportSize
	local k = math.clamp(math.min(v.X / 1150, v.Y / 640), 0.5, 1.25)
	local small = math.min(v.X, v.Y) <= 500
	local J, L = small and 90 or 210, small and 95 or 170
	local function put(b, x, y) b.b.Position = UDim2.new(1, -x, 1, -y) end
	put(fireB, 16, J + 8) put(pads[2], 16 + 124 * k + 10, J + 12) put(pads[3], 20, J + 124 * k + 18) put(pads[1], L + 10, J - 62)
end
local tech = function() return 0.94 ^ (UI.me and UI.me.up.tech or 0) end
pads[1] = UI.action("DOME", -166, -100, 82, "2f9fc0", Enum.KeyCode.E, function(o) if state == "raid" and body() then o.wait(24 * tech()) UI.send("dome") end end)
pads[2] = UI.action("EMP", -160, -196, 82, "8a5cf0", Enum.KeyCode.Q, function(o) if state == "raid" and body() then o.wait(16 * tech()) UI.send("emp") end end)
pads[3] = UI.action("DASH", -44, -258, 82, "3fae7a", Enum.KeyCode.LeftShift, function(o)
	local r, h = body()
	if not r or h.SeatPart then return end
	o.wait(2.5 * tech()) UI.send("dash") UI.snd("whoosh", 1.1, 0.5)
	local d = h.MoveDirection.Magnitude > 0.1 and h.MoveDirection or flat(r.CFrame.LookVector)
	d = flat(d).Unit
	local e = clock() + 0.2
	while clock() < e and r.Parent do r.AssemblyLinearVelocity = V(d.X * 95, math.max(r.AssemblyLinearVelocity.Y, 4), d.Z * 95) UI.burst(r.Position - V(0, 2, 0), 1, { "e0b080", "4be0ff" }, 8, 0.8, 0.4) task.wait() end
end)
UIS.InputBegan:Connect(function(i) local n = ({ [Enum.KeyCode.ButtonL1] = 1, [Enum.KeyCode.ButtonR1] = 2, [Enum.KeyCode.ButtonB] = 3 })[i.KeyCode] if n then pads[n].go() elseif i.KeyCode == Enum.KeyCode.ButtonY then openShop() end end)
thumbs()
W.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(thumbs)
---------------------------------------------------------------- capes and flags that move with the wind
local capes = {}
local function cape(plr, dt, t)
	local c = plr.Character
	local tor = c and (c:FindFirstChild("UpperTorso") or c:FindFirstChild("Torso"))
	local q = capes[plr]
	if not tor or not c:FindFirstChild("Armour") then if q then q.m:Destroy() capes[plr] = nil end return end
	local look = D.CFG.looks[plr:GetAttribute("Look") or 1] or D.CFG.looks[1]
	if not q or q.look ~= look then
		if q then q.m:Destroy() end
		q = { m = new("Folder", folder, {}), p = {}, o = {}, s = {}, look = look }
		for i = 0, 6 do q.p[i] = tor.Position q.o[i] = tor.Position end
		for i = 1, 6 do q.s[i] = new("Part", q.m, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Material = Enum.Material.Fabric, Color = i == 6 and hex(look.c) or hex(look.c2):Lerp(hex(look.c), 0.25), Size = V(1.9 + i * 0.14, 0.75, 0.08) }) end
		capes[plr] = q
	end
	local root = (tor.CFrame * CFrame.new(0, 0.85, 1.2)).Position
	if (q.p[0] - root).Magnitude > 20 then for i = 0, 6 do q.p[i], q.o[i] = root, root end end
	q.p[0] = root
	local gust = windV * wind * (1.1 + 0.7 * math.sin(t * 1.9 + root.X * 0.05) + 0.4 * math.sin(t * 5.3))
	dt = math.min(dt, 0.033)
	local back, right = -tor.CFrame.LookVector, tor.CFrame.RightVector -- it may blow out, but not wrap around you
	for i = 1, 6 do local v = (q.p[i] - q.o[i]) * 0.93 q.o[i] = q.p[i] q.p[i] += v + (V(0, -34, 0) + gust * (0.8 + i * 0.16) + back * 7 + V(0, math.sin(t * 9 - i * 1.1) * wind * 0.35, 0)) * dt * dt end
	for _ = 1, 3 do for i = 1, 6 do local d = q.p[i] - q.p[i - 1] local l = d.Magnitude if l > 0.01 then q.p[i] = q.p[i - 1] + d / l * 0.66 end
		local out = (q.p[i] - tor.Position):Dot(back) if out < 1 then q.p[i] += back * (1 - out) end
		local side = (q.p[i] - root):Dot(right) local most = 0.14 * i if math.abs(side) > most then q.p[i] -= right * (side - math.sign(side) * most) end end end
	for i = 1, 6 do local a, b = q.p[i - 1], q.p[i] local up = (a - b).Magnitude > 0.01 and (a - b).Unit or Vector3.yAxis local rx = (right - up * right:Dot(up)) if rx.Magnitude > 0.05 then q.s[i].CFrame = CFrame.fromMatrix((a + b) / 2, rx.Unit, up) end end
end
local flags = {}
for i, q in ipairs({ { D.at(1, 11, 27) + V(0, 24, 0), "ff5a3c" }, { D.at(1, -11, 27) + V(0, 24, 0), "4be0ff" }, { D.at(2, 0, 0) + V(0, 44, 0), "ffb02e" }, { D.ROOF + V(-92, 22, -92), "ff4fd0" }, { D.ROOF + V(92, 22, -92), "4be0ff" } }) do local f = { at = q[1], s = {} } for k = 1, 9 do f.s[k] = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Material = Enum.Material.Fabric, Color = hex(q[2]):Lerp(Color3.new(0, 0, 0), k % 2 * 0.12), Size = V(1.5, 5.5 - k * 0.3, 0.12) }) end flags[i] = f end
---------------------------------------------------------------- the crawler's legs, drawn here
local crawler, legs = W:WaitForChild("Crawler"), {}
local hull = crawler:WaitForChild("Hull")
for i = 1, 4 do local x, z = i % 2 == 0 and 13 or -13, i <= 2 and -11 or 11 legs[i] = { x = x, z = z, foot = nil, up = model({ { "b", 0, 0, 0, 2.4, 2.4, 1, "2e323c", 0, 0, 0, "m" } }), a = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Material = Enum.Material.Metal, Color = hex("55504e") }), b = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Material = Enum.Material.Metal, Color = hex("7a5f48") }), f = model({ { "b", 0, 0.5, 0, 4.4, 1, 5.4, "2e323c", 0, 0, 0, "m" }, { "b", 0, 1.1, 0, 2, 0.4, 5.6, "4be0ff", 0, 0, 0, "n" } }) } end
local function bone(p, a, b, w) p.Size = V(w, w, (a - b).Magnitude + 0.8) p.CFrame = CFrame.lookAt((a + b) / 2, b) end
local function walkLegs(dt)
	local cf, v = hull.CFrame, hull.AssemblyLinearVelocity
	local moving
	for i, l in ipairs(legs) do if l.t then moving = true end end
	for i, l in ipairs(legs) do
		local home = (cf * CFrame.new(l.x + math.sign(l.x) * 4.5, 0, l.z)).Position + flat(v) * 0.22
		home = V(home.X, D.h(home.X, home.Z), home.Z)
		if not l.foot or (l.foot - home).Magnitude > 40 then l.foot = home end
		if not l.t and (l.foot - home).Magnitude > 6 and not (legs[i % 2 == 1 and i + 1 or i - 1].t) then l.t, l.from = 0, l.foot end
		if l.t then l.t += dt * 4 if l.t >= 1 then l.foot, l.t = home, nil if (W.CurrentCamera.CFrame.Position - home).Magnitude < 90 then UI.snd("thud", 0.7, 0.25) UI.burst(home, 3, { "e0b080", "c99a68" }, 12, 1, 0.5) end else l.foot = l.from:Lerp(home, l.t) + V(0, math.sin(l.t * math.pi) * 4, 0) end end
		local hip = (cf * CFrame.new(l.x * 0.86, -2.5, l.z)).Position
		local knee = (hip + l.foot) / 2 + (cf.RightVector * math.sign(l.x) * 4 + V(0, 5, 0))
		bone(l.a, hip, knee, 2) bone(l.b, knee, l.foot + V(0, 0.8, 0), 1.5)
		l.up:PivotTo(CFrame.new(knee)) l.f:PivotTo(CFrame.new(l.foot) * CFrame.Angles(0, math.atan2(-cf.LookVector.X, -cf.LookVector.Z), 0))
	end
end
---------------------------------------------------------------- every picture
local free = false
UIS.InputBegan:Connect(function(i) if i.KeyCode == Enum.KeyCode.LeftAlt then free = not free end end)
Run:BindToRenderStep("Aim", Enum.RenderPriority.Camera.Value - 1, function()
	local r, h = body()
	local raid = state == "raid" and r ~= nil
	local open = shop.Visible or UI.isOpen()
	if not touch then UIS.MouseBehavior = raid and not open and not free and Enum.MouseBehavior.LockCenter or Enum.MouseBehavior.Default end
	if h then
		local sit = h.SeatPart ~= nil
		h.CameraOffset = V(raid and not sit and 2.4 or 0, sit and 4 or raid and 0.8 or 0, 0) + V(math.random() - 0.5, math.random() - 0.5, 0) * shake * 0.9
		local z0, z1 = raid and not sit and 9 or sit and 22 or 6, raid and not sit and 11 or sit and 40 or 40
		if me.CameraMinZoomDistance ~= z0 then me.CameraMinZoomDistance = math.min(z0, me.CameraMaxZoomDistance) me.CameraMaxZoomDistance = z1 me.CameraMinZoomDistance = z0 end
		h.AutoRotate = not raid or sit
		if raid and not sit and not open then local l = flat(W.CurrentCamera.CFrame.LookVector) if l.Magnitude > 0.05 then r.CFrame = CFrame.lookAt(r.Position, r.Position + l) end end
	end
end)
Run.RenderStepped:Connect(function(dt)
	local t = clock()
	local cam = W.CurrentCamera
	local r, h = body()
	local raid = state == "raid"
	shake = math.max(0, shake - dt * 2.2) kick = math.max(0, kick - dt * 5)
	red.BackgroundTransparency = math.min(1, red.BackgroundTransparency + dt * 0.9)
	tick_.TextTransparency = math.min(1, tick_.TextTransparency + dt * 5)
	if t > hot then heat = math.max(0, heat - dt * (held and 0.16 or 0.55)) end
	if held then fire() end
	-- dials
	cross.Visible = raid and r ~= nil and not shop.Visible and not UI.isOpen()
	local gap = 9 + kick * 9 + (D.GUNS[gunI].wide * 160)
	for i, l in ipairs(lines) do l.Position = UDim2.new(0.5, (i == 2 and gap or i == 4 and -gap or 0), 0.5, (i == 1 and -gap or i == 3 and gap or 0)) l.BackgroundColor3 = t < hot and hex("ff6a4a") or UI.WHITE end
	low.Visible = raid
	if h then hpF.Size = UDim2.fromScale(math.clamp(h.Health / h.MaxHealth, 0, 1), 1) hpF.BackgroundColor3 = h.Health < h.MaxHealth * 0.3 and UI.RED or UI.GREEN hpL.Text = math.ceil(h.Health) .. " / " .. math.floor(h.MaxHealth) end
	heatF.Size = UDim2.fromScale(math.clamp(heat, 0, 1), 1) heatF.BackgroundColor3 = t < hot and UI.RED or heat > 0.7 and UI.HOT or hex("4be0ff") heatL.Text = t < hot and "TOO HOT" or mount() and "Deck cannon" or D.GUNS[gunI].n
	fireB.b.Visible = raid and touch
	for _, p in ipairs(pads) do p.b.Visible = raid end
	vote.Visible = offer ~= nil and state == "camp" and not shop.Visible and not UI.isOpen()
	local ends = math.max(0, (W:GetAttribute("Ends") or 0) - W:GetServerTimeNow())
	if vote.Visible then voteL.Text = ("Choose the next mission  ·  %d"):format(math.ceil(ends)) for i, c in ipairs(cards) do c.b.BackgroundColor3 = mine == i and hex("5a3a1a") or hex("241c34") end end
	top.Visible = raid
	if raid then
		timeL.Text = ("%d:%02d"):format(ends // 60, ends % 60) timeL.TextColor3 = ends < 30 and UI.RED or UI.WHITE
		if boss then local sum = 0 for _, x in ipairs(boss.w) do sum += x end taskL.Text = D.BOSS[boss.k].n fill.Size = UDim2.fromScale(math.clamp(sum / math.max(1, boss.max or 1), 0, 1), 1) fill.BackgroundColor3 = UI.RED fillL.Text = boss.k == "walker" and ("%d%% of the way to the camp"):format(W:GetAttribute("Now") or 0) or UI.nice(sum)
		else local n, m = W:GetAttribute("Now") or 0, W:GetAttribute("Max") or 0 taskL.Text = W:GetAttribute("Task") or "" fill.Size = UDim2.fromScale(m > 0 and math.clamp(n / m, 0, 1) or 0, 1) fill.BackgroundColor3 = hex("ffb02e") fillL.Text = m > 0 and n .. " / " .. m or "" end
		if t > working then UI.tip(h and h.SeatPart == crawler:FindFirstChild("Drive") and (touch and "Use the stick to drive. Jump to stand up" or "W A S D to drive. Jump to stand up") or mount() and "Hold to fire the deck cannon" or r and r.Position.X < 1500 and (hull.Position - r.Position).Magnitude < 40 and "Walk up the ramp. Front seat drives, side seats shoot" or not touch and (UI.me and (UI.me.st.Kills or 0) < 10) and (UIS.PreferredInput == Enum.PreferredInput.Gamepad and "RT shoots, LB dome, RB EMP, B dash, Y guns" or "Hold the mouse to shoot. Alt frees the mouse, B opens your guns") or nil) end
	elseif not vote.Visible then UI.tip() end
	-- raiders
	for id, f in pairs(foes) do
		local go = f.to - f.at
		f.at = go.Magnitude > 30 and f.to or f.at:Lerp(f.to, math.min(1, dt * 9))
		f.a += ((f.ta - f.a + math.pi) % (2 * math.pi) - math.pi) * math.min(1, dt * 9)
		local sp = flat(go).Magnitude
		f.walk += dt * math.min(14, 4 + sp * 9) * (sp > 0.15 and 1 or 0)
		local k = f.t.big or 1
		local cf = CFrame.new(f.at) * CFrame.Angles(0, f.a, 0)
		if f.t.fly then f.m:PivotTo(cf * CFrame.Angles(-0.12, 0, math.sin(t * 2 + f.ph) * 0.14))
		else
			local s = sp > 0.15 and math.sin(f.walk) or 0
			f.m:PivotTo(cf * CFrame.new(0, math.abs(s) * 0.18, 0) * CFrame.Angles(t < f.swing and -0.5 * math.sin((f.swing - t) / 0.45 * math.pi) or -0.06 * math.abs(s), t < f.swing and 0.7 * math.sin((f.swing - t) / 0.45 * math.pi) or 0, 0))
			f.l1:PivotTo(cf * CFrame.new(0.55 * k, 2 * k, 0) * CFrame.Angles(s * 0.75, 0, 0)) f.l2:PivotTo(cf * CFrame.new(-0.55 * k, 2 * k, 0) * CFrame.Angles(-s * 0.75, 0, 0))
		end
		if f.anchor then f.anchor.WorldPosition = f.at + V(0, f.t.fly and 2.4 or 7.2 * k, 0) end
	end
	for i = #lasers, 1, -1 do local l = lasers[i] local f, q = foes[l.id], l.p.Character and l.p.Character:FindFirstChild("HumanoidRootPart") if t > l.till or not f or not q then l.b:Destroy() table.remove(lasers, i) else local a, b = mid(f), q.Position local n = (a - b).Magnitude l.b.Size = V(0.12, 0.12, n) l.b.CFrame = CFrame.lookAt((a + b) / 2, b) end end
	-- the big one
	if boss and boss.to then
		local was = boss.cf.Position
		boss.cf = (boss.to.Position - was).Magnitude > 60 and boss.to or boss.cf:Lerp(boss.to, math.min(1, dt * (boss.k == "king" and 14 or 7)))
		local cf = boss.cf
		boss.gone += flat(cf.Position - was).Magnitude
		if boss.k == "walker" then
			boss.m:PivotTo(cf * CFrame.new(0, math.sin(boss.gone * 0.5) * 0.7, 0) * CFrame.Angles(0, 0, math.sin(boss.gone * 0.25) * 0.02))
			for i, l in ipairs(boss.legs) do
				local w = D.BOSS.walker.weak[i]
				local ph = boss.gone * 0.25 + ((i == 1 or i == 4) and 0 or math.pi)
				local s = math.sin(ph)
				local knee = cf * CFrame.new(w[1], w[2], w[3])
				l[1]:PivotTo(knee * CFrame.Angles(s * 0.1, 0, 0)) l[2]:PivotTo(knee * CFrame.Angles(s * 0.3, 0, 0) * CFrame.new(0, math.max(0, math.cos(ph)) * 1.6, 0))
				local n = math.floor(ph / (2 * math.pi)) if l.n and l.n ~= n and (cam.CFrame.Position - knee.Position).Magnitude < 170 then shake = math.max(shake, 0.4) UI.snd("thud", 0.4, 0.8) UI.burst((knee * CFrame.new(0, -15, 0)).Position, 6, { "e0b080", "c99a68" }, 26, 2.4, 1) end l.n = n
			end
		elseif boss.k == "ship" then
			boss.m:PivotTo(cf)
			if t > (boss.puff or 0) then boss.puff = t + 0.06 for x = -17, 17, 34 do local i = x < 0 and 1 or 2 local at = (cf * CFrame.new(x, 1, 12)).Position local p = glow({ Shape = Enum.PartType.Ball, Color = hex((boss.w[i] or 0) > 0 and "ff8a3e" or "3a3038"), Size = V(4, 4, 4), Position = at, Transparency = 0.3 }) TS:Create(p, TweenInfo.new(0.5), { Size = V(0.4, 0.4, 0.4), Position = (cf * CFrame.new(x, 1, 26)).Position, Transparency = 1 }):Play() task.delay(0.5, function() p:Destroy() end) end end
		else
			local s = math.sin(boss.gone * 0.7)
			local sl = boss.slash and math.clamp((t - boss.slash) / 0.6, 0, 1) or 1
			boss.m:PivotTo(cf * CFrame.new(0, math.abs(s) * 0.3, 0) * CFrame.Angles(0, sl < 1 and sl * 2 * math.pi or 0, 0))
			for i, l in ipairs(boss.legs) do l[1]:PivotTo(cf * CFrame.new(i == 1 and 1.1 or -1.1, 3, 0) * CFrame.Angles(s * (i == 1 and 0.7 or -0.7), 0, 0)) end
			if sl < 1 then local a = sl * 2 * math.pi local p = glow({ Color = hex("ff3b6a"), Size = V(1, 0.4, 9), CFrame = cf * CFrame.Angles(0, a, 0) * CFrame.new(3, 5, -9), Transparency = 0.4 }) TS:Create(p, TweenInfo.new(0.25), { Transparency = 1 }):Play() task.delay(0.26, function() p:Destroy() end) end
		end
		if boss.k ~= "king" then for i, m in ipairs(boss.marks) do local ok = D.open(boss.k, boss.w, i) m.Position = D.weak(boss.k, cf, i) m.Color = ok and hex("ff3b6a"):Lerp(hex("ffd23f"), 0.5 + 0.5 * math.sin(t * 6)) or hex("2a2226") m.Material = ok and Enum.Material.Neon or Enum.Material.Metal end end
	end
	for _, g in ipairs(goals) do if r then g.t.Text = math.floor((g.at - r.Position).Magnitude / 3) .. " m" end end
	-- wind
	for _, plr in ipairs(Players:GetPlayers()) do cape(plr, dt, t) end
	for plr, q in pairs(capes) do if not plr.Parent then q.m:Destroy() capes[plr] = nil end end
	for _, f in ipairs(flags) do if (f.at - cam.CFrame.Position).Magnitude < 330 then for k, s in ipairs(f.s) do local y = math.sin(t * (4 + wind * 0.12) - k * 0.75) * 0.35 * k * 0.5 s.CFrame = CFrame.lookAt(f.at + windV * k * 1.45 + V(0, -k * 0.16, 0) + windV:Cross(Vector3.yAxis) * y, f.at + windV * k * 1.45 + V(0, -k * 0.16, 0) + windV:Cross(Vector3.yAxis) * (y + 4)) end end end
	blow.CFrame = CFrame.new(cam.CFrame.Position + flat(cam.CFrame.LookVector) * 22 - windV * wind * 0.9)
	local a = windV * wind * 1.4
	dust.Acceleration, streak.Acceleration = a, a * 1.8 + V(0, math.sin(t) * 3, 0)
	dust.Enabled, dust.Rate, streak.Rate = cam.CFrame.Position.X < 1500, 8 + wind * 0.9, 20 + wind * 3
	walkLegs(dt)
end)
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("sync") end)

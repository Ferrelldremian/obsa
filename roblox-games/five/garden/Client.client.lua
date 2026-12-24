-- Giant Garden: draws the plants as they grow, the moles, the weather, the seed cards and the big pull
local Players, RS, Run, TS, UIS, Light = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("UserInputService"), game:GetService("Lighting")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W, V = Players.LocalPlayer, Kit.hex, UI.new, workspace, Vector3.new
UI.start(D.CFG)
local folder = Instance.new("Folder") folder.Name = "Drawn" folder.Parent = W
local function A(k, d) local v = W:GetAttribute(k) if v == nil then return d end return v end
local function body(plr) local c = (plr or me).Character return c and c:FindFirstChild("HumanoidRootPart") end
local function model(l, k) local m = Kit.static(l, CFrame.new(), k or 1, folder, false) m.WorldPivot = CFrame.new() return m end
me.CameraMaxZoomDistance = 80
task.spawn(function() task.wait(2) me.CameraMinZoomDistance = 30 task.wait(1) me.CameraMinZoomDistance = 6 end)
local function mine() return me:GetAttribute("Garden") or 0 end
---------------------------------------------------------------- plants
local beds = {} -- garden * 10 + bed -> { k, g, to, w, wet, mole, m, scale }
local MOLE = { { "s", 0, 1.4, 0, 3, 3.4, 2.8, "7a5a4a" }, { "s", 0, 1.1, -0.7, 2, 2, 1.8, "c9a08a" }, { "s", 0, 1.9, -1.5, 0.8, 0.6, 0.6, "ff7a9a" }, { "s", 0.6, 2.4, -1.1, 0.35, 0.4, 0.3, "14101c" }, { "s", -0.6, 2.4, -1.1, 0.35, 0.4, 0.3, "14101c" }, { "b", 0, 1.3, -1.5, 0.5, 0.5, 0.2, "ffffff" }, { "s", 1.5, 1.1, -0.9, 0.9, 0.7, 1.2, "ffb0a8" }, { "s", -1.5, 1.1, -0.9, 0.9, 0.7, 1.2, "ffb0a8" }, { "c", 0, 3.2, 0, 2.6, 0.7, 2.6, "ffd23f" }, { "s", 0, 3.4, -1.2, 0.7, 0.7, 0.5, "fff4c0", 0, 0, 0, "n" }, { "s", 0, 0, 0, 5.4, 1.2, 5.4, "5a3a26" } }
local function gone(key) local b = beds[key] if not b then return end if b.m then b.m:Destroy() end if b.mm then b.mm:Destroy() end if b.tag then b.tag:Destroy() end beds[key] = nil end
local function draw(b, key) -- a new model when the kind changes
	if b.m then b.m:Destroy() end
	b.m = model(D.art(b.k, b.w)) b.scale = 1 b.dk, b.dw = b.k, b.w
	if not b.tag then
		b.tag = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, Transparency = 1, Size = Vector3.one })
		local g = new("BillboardGui", b.tag, { Size = UDim2.fromScale(7, 2), MaxDistance = 90, LightInfluence = 0 })
		b.t1 = new("TextLabel", g, { Size = UDim2.fromScale(1, 0.55), Text = "" }) new("UIStroke", b.t1, { Thickness = 2, Color = UI.INK })
		b.t2 = new("TextLabel", g, { Position = UDim2.fromScale(0, 0.55), Size = UDim2.fromScale(1, 0.42), TextColor3 = hex("8dff7a") }) new("UIStroke", b.t2, { Thickness = 2, Color = UI.INK })
	end
end
function UI.on.beds(l)
	local seen = {}
	for n = 1, #l, 4 do
		local key, k, g, f = l[n], l[n + 1], l[n + 2] / 1000, l[n + 3]
		seen[key] = true
		local b = beds[key]
		if b and g < b.to - 1.2 and b.k ~= k then gone(key) b = nil end
		if not b then b = { g = g, at = D.bed(key // 10, key % 10), wob = 0, a = (key * 37 % 60) / 10 } beds[key] = b end
		b.k, b.to, b.w, b.wet, b.mole, b.t = k, g, f // 4, f % 2 == 1, f % 4 >= 2, os.clock()
		if b.dk ~= k or b.dw ~= b.w then draw(b, key) end
	end
	for key in pairs(beds) do if not seen[key] then gone(key) end end
end
local function at(h, i) return D.bed(h, i) end
function UI.on.planted(h, i) UI.burst(at(h, i) + V(0, 2, 0), 10, { "6f452c", "8dff7a" }, 14, 0.7, 0.6) if h == mine() then UI.snd("snap", 0.8, 0.4) end end
function UI.on.water(h, i, uid) for k = 0, 2 do task.delay(k * 0.12, function() UI.burst(at(h, i) + V(math.random(-4, 4), 5, math.random(-4, 4)), 5, { "8fd8ff", "ffffff" }, 7, 0.5, 0.7) end) end if uid == me.UserId then UI.snd("whoosh", 2, 0.2) UI.float(at(h, i) + V(0, 6, 0), "💧 x2 speed", "8fd8ff") end end
function UI.on.turned(h, i, w) local p = at(h, i) + V(0, 5, 0) UI.burst(p, 30, { D.WILD[w].c or "ff5fa8", "ffffff", "ffe45c" }, 28, 0.9, 1.2) if h == mine() then UI.big(D.WILD[w].n:upper() .. "PLANT!", ("It is worth %d times more now"):format(D.WILD[w].x), D.WILD[w].c or "ff9adf", 2.6) UI.tune({ 1, 1.25, 1.5, 2, 2.5 }) end end
function UI.on.mole(h, i) UI.burst(at(h, i) + V(0, 1, 0), 14, { "6f452c", "5a3a26" }, 18, 1, 0.7) if h == mine() then UI.say("A MOLE! Run over and bonk it!", "ff9a6a", 3) UI.snd("thud", 1, 0.6) UI.snd("ping", 0.7, 0.5, 0.1) end end
function UI.on.bonked(h, i, uid, n) UI.burst(at(h, i) + V(0, 3, 0), 16, { "ffe45c", "ffffff" }, 26, 0.8, 0.7) UI.snd("thud", 1.6, 0.4) if uid == me.UserId then UI.float(at(h, i) + V(0, 6, 0), "BONK! +" .. n, "ffe45c") UI.snd("snap", 0.8, 0.6) end end
function UI.on.chewed(h, i) if h == mine() then UI.say("A mole ate half of your plant!", "ff6a6a", 3) UI.snd("thud", 0.6, 0.7) end UI.burst(at(h, i) + V(0, 3, 0), 18, { "4fae3f", "6f452c" }, 22, 0.9, 0.9) end
function UI.on.away(n) UI.big("WELCOME BACK!", ("%d plant%s kept growing while you were away"):format(n, n == 1 and "" or "s"), "8dff7a", 3.4) end
local shake = 0
function UI.on.tug(h, i, k) local b = beds[h * 10 + i] if b then b.wob, b.lift = 1, k end UI.burst(at(h, i) + V(0, 1.4, 0), 3, { "6f452c", "5a3a26" }, 12, 0.7, 0.5) if h == mine() then UI.snd("whoosh", 0.7 + k * 0.8, 0.3) shake = math.max(shake, 0.12 + k * 0.2) end end
local shows = {}
function UI.on.out(h, i, k, w, g, uid)
	local s = D.size(g)
	table.insert(shows, { m = model(D.art(k, w), s), at = at(h, i), t = os.clock(), s = s, plr = Players:GetPlayerByUserId(uid) })
	UI.burst(at(h, i) + V(0, 2, 0), 14 + math.floor(s * 8), { "6f452c", "5a3a26", D.CROPS[k].c }, 20 + s * 8, 0.8 + s * 0.3, 1.1)
	UI.snd("thud", 1.2 / s ^ 0.5, 0.7)
	local r = body() if r and (r.Position - at(h, i)).Magnitude < 60 then shake = math.max(shake, 0.25 * s) end
end
function UI.on.sold(k, w, g, kg, n, rec) UI.big((g >= 5 and "COLOSSAL " or g >= 3 and "GIANT " or "") .. D.WILD[w].n:upper() .. D.CROPS[k].n:upper(), ("%.1f kg   +%s coins%s"):format(kg, UI.nice(n), rec and "   YOUR HEAVIEST EVER!" or ""), D.WILD[w].c or g >= 3 and "ffd23f" or "ffffff", 2.4) UI.tune(g >= 3 and { 1, 1.25, 1.5, 1.75, 2.2 } or { 1.2, 1.6 }) end
function UI.on.sky(k) local q = D.SKY[k] UI.big(q.n, q.d, k == 1 and "8fd8ff" or k == 2 and "ffd23f" or k == 3 and "ff9adf" or "c8c8ff", 3) UI.tune({ 0.8, 1, 1.25, 1.6 }) end
function UI.on.contest(on, who, kg, n) if on then UI.big("GIANT CONTEST!", "Pull out the heaviest vegetable in 90 seconds", "ffb52e", 3.4) UI.tune({ 1, 1, 1.5, 1.5, 2 }) else UI.big(kg > 0 and who:upper() .. " WINS!" or "NO WINNER", kg > 0 and ("%.1f kg   +%s coins"):format(kg, UI.nice(n)) or "Nobody pulled out a vegetable", "ffd23f", 4) end end
function UI.changed(s) UI.chipL.Text = ("🥕 %s pulled  ·  %s kg"):format(UI.nice(s.st.Pulled or 0), UI.nice(s.st.Heaviest or 0)) end
---------------------------------------------------------------- dials, seed cards and the pull button
local bar = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(360, 62), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
local skyL = new("TextLabel", bar, { Position = UDim2.fromOffset(12, 6), Size = UDim2.fromOffset(336, 28), TextColor3 = hex("ffe45c") })
local conL = new("TextLabel", bar, { Position = UDim2.fromOffset(12, 36), Size = UDim2.fromOffset(336, 20) })
local deck = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -12), Size = UDim2.fromOffset(720, 128), BackgroundTransparency = 0.15, Visible = false }), 18), nil, 0.5, 3))
local row = new("ScrollingFrame", deck, { Position = UDim2.fromOffset(10, 8), Size = UDim2.fromOffset(700, 112), BackgroundTransparency = 1, ScrollBarThickness = 6, ScrollingDirection = Enum.ScrollingDirection.X, CanvasSize = UDim2.new(), AutomaticCanvasSize = Enum.AutomaticSize.X })
new("UIListLayout", row, { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 6), SortOrder = Enum.SortOrder.LayoutOrder })
local here, last, cards = nil, 1, {}
local function plant(k) if here then last = k UI.send("plant", here, k) end end
for k, q in ipairs(D.CROPS) do
	local b = UI.btn(row, "", hex(q.c), { LayoutOrder = k, Size = UDim2.fromOffset(94, 102) }, function() plant(k) end)
	b:FindFirstChildOfClass("UIPadding"):Destroy()
	new("TextLabel", b, { Position = UDim2.fromOffset(4, 4), Size = UDim2.fromOffset(86, 36), Text = q.icon })
	local n = new("TextLabel", b, { Position = UDim2.fromOffset(4, 40), Size = UDim2.fromOffset(86, 18), Text = q.n }) new("UIStroke", n, { Thickness = 2, Color = UI.INK })
	local c = new("TextLabel", b, { Position = UDim2.fromOffset(4, 60), Size = UDim2.fromOffset(86, 20), Text = "💰 " .. UI.nice(q.cost) }) new("UIStroke", c, { Thickness = 2, Color = UI.INK })
	local s = new("TextLabel", b, { Position = UDim2.fromOffset(4, 82), Size = UDim2.fromOffset(86, 15), Text = q.t < 60 and q.t .. " sec" or ("%d:%02d min"):format(q.t // 60, q.t % 60) }) new("UIStroke", s, { Thickness = 1.5, Color = UI.INK })
	cards[k] = { b = b, c = c }
end
local bonkAt, pullAt = nil, nil
local actB = UI.action("PULL!", -26, -130, 136, "ff7a2f", Enum.KeyCode.E, function() if bonkAt then UI.send("bonk", bonkAt[1], bonkAt[2]) elseif pullAt then UI.send("pull", pullAt) elseif here then plant(last) end end)
UIS.InputBegan:Connect(function(i, busy) if busy then return end if i.UserInputType == Enum.UserInputType.MouseButton1 and (bonkAt or pullAt) then actB.go() end local n = i.KeyCode.Value - Enum.KeyCode.One.Value + 1 if n >= 1 and n <= 9 and here then plant(n) elseif i.KeyCode == Enum.KeyCode.Zero and here then plant(10) end end)
task.spawn(function() while true do
	task.wait(0.1)
	local r = body()
	here, bonkAt, pullAt = nil, nil, nil
	local ripe, wait = false, nil
	if r then
		local h, open = mine(), D.FIRST + (UI.me and UI.me.up.beds or 0)
		local bd = 11
		if h > 0 then for i = 1, open do local d = ((r.Position - D.bed(h, i)) * V(1, 0, 1)).Magnitude if d < bd then bd = d local b = beds[h * 10 + i] here, pullAt = nil, nil if not b then here = i elseif b.to >= 1 then pullAt = i wait = b else wait = b end end end end
		for key, b in pairs(beds) do if b.mole and ((r.Position - b.at) * V(1, 0, 1)).Magnitude < 13 then bonkAt = { key // 10, key % 10 } end end
	end
	deck.Visible = here ~= nil and not UI.isOpen()
	local money = UI.me and UI.me.coins or 0
	for k, c in ipairs(cards) do local ok = money >= D.CROPS[k].cost c.b.BackgroundTransparency = ok and 0 or 0.6 c.c.TextColor3 = ok and UI.WHITE or hex("ff9a9a") end
	actB.b.Visible = bonkAt ~= nil or pullAt ~= nil
	actB.b.Text = bonkAt and "🔨\nBONK!" or "💪\nPULL!"
	actB.b.BackgroundColor3 = hex(bonkAt and "f0323f" or "ff7a2f")
	local s, left = A("Sky", 0), A("SkyEnds", 0) - W:GetServerTimeNow()
	skyL.Text = s > 0 and left > 0 and ("%s  %ds"):format(D.SKY[s].n, left) or "Sunny day"
	local c = A("Contest")
	conL.Text = c and ("🏆 Contest: %s  %ds"):format((A("BestKg", 0) > 0) and ("%s %.1f kg"):format(A("BestWho", ""), A("BestKg", 0)) or "no entry yet", math.max(0, c - W:GetServerTimeNow())) or "Wait longer for bigger vegetables"
	UI.tip(not deck.Visible and (bonkAt and "Bonk the mole!" or pullAt and wait and (wait.to < 3 and "Pull it out now, or wait for a GIANT" or "It's a giant! Tap PULL fast") or wait and "Growing... stay close to water it" or UI.me and (UI.me.st.Pulled or 0) < 2 and "Walk to a brown bed and pick a seed") or nil)
end end)
---------------------------------------------------------------- weather
local tint = new("ColorCorrectionEffect", Light, {})
local rain = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, Transparency = 1, Size = V(90, 1, 90) })
local drops = new("ParticleEmitter", rain, { Texture = "rbxasset://textures/particles/sparkles_main.dds", Rate = 420, Lifetime = NumberRange.new(0.8, 1), Speed = NumberRange.new(60, 70), EmissionDirection = Enum.NormalId.Bottom, Size = NumberSequence.new(0.5), Squash = NumberSequence.new(3), Color = ColorSequence.new(hex("a8d8ff")), Transparency = NumberSequence.new(0.35), LightEmission = 0.4, Enabled = false })
local sparks = new("ParticleEmitter", rain, { Texture = "rbxasset://textures/particles/sparkles_main.dds", Rate = 60, Lifetime = NumberRange.new(2, 3.4), Speed = NumberRange.new(9, 16), EmissionDirection = Enum.NormalId.Bottom, Size = NumberSequence.new(1.1, 0.2), Color = ColorSequence.new(hex("ffe45c")), LightEmission = 1, Enabled = false })
local arch
local function weather()
	local s = A("Sky", 0)
	local q = D.SKY[s]
	TS:Create(tint, TweenInfo.new(1.4), { TintColor = q and hex(q.tint) or UI.WHITE, Brightness = s == 1 and -0.05 or s == 4 and -0.18 or 0, Saturation = s == 3 and 0.25 or 0 }):Play()
	drops.Enabled, sparks.Enabled = s == 1, s == 2 or s == 4
	sparks.Color = ColorSequence.new(hex(s == 4 and "c8e0ff" or "ffd23f"))
	if s == 3 and not arch then arch = Instance.new("Folder") arch.Parent = folder for n, c in ipairs({ "ff4b5f", "ff9a2f", "ffe45c", "5fe06a", "4bb3ff", "a05cff" }) do local R = 190 - n * 7 for i = 0, 22 do local a = i / 22 * math.pi new("Part", arch, { Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Transparency = 0.45, Color = hex(c), Size = V(R * math.pi / 22 + 1, 7, 3), CFrame = CFrame.new(math.cos(a) * R, math.sin(a) * R * 0.8 - 8, -190) * CFrame.Angles(0, 0, a + math.pi / 2) }) end end
	elseif s ~= 3 and arch then arch:Destroy() arch = nil end
end
W:GetAttributeChangedSignal("Sky"):Connect(weather) weather()
---------------------------------------------------------------- every frame
local sails = {}
for i = 0, 3 do sails[i] = model({ { "b", 0, 11, 0, 1, 22, 0.8, "8a5f38" }, { "b", 2.6, 12, 0, 4.6, 18, 0.3, "ffffff" } }) end
local cam = W.CurrentCamera
Run.RenderStepped:Connect(function(dt)
	local t = os.clock()
	for key, b in pairs(beds) do
		b.g += (b.to - b.g) * math.min(1, dt * 3)
		local k = D.size(b.g) * (b.g < 0.02 and 0.6 or 1)
		if math.abs(k / b.scale - 1) > 0.012 then b.m:ScaleTo(k) b.scale = k end
		b.wob = math.max(0, b.wob - dt * 3)
		b.lift = b.wob > 0 and b.lift or (b.lift or 0) * math.max(0, 1 - dt * 3)
		local sway = math.sin(t * 1.6 + b.a) * 0.025 + math.sin(t * 38) * 0.12 * b.wob
		b.m:PivotTo(CFrame.new(b.at + V(0, 1.1 - (b.g < 1 and 0.4 or 0) + (b.lift or 0) * k * 1.2, 0)) * CFrame.Angles(sway, b.a, sway * 0.7))
		local r = body()
		local close = r and (r.Position - b.at).Magnitude < 46
		b.tag.CFrame = CFrame.new(b.at + V(0, 3.4 + k * 5.4, 0))
		b.t1.Parent.Enabled = close == true
		if close then
			local q = D.CROPS[b.k]
			b.t1.Text = b.g < 1 and ("%s %d%%"):format(q.n, b.g * 100) or D.WILD[b.w].n .. q.n
			b.t1.TextColor3 = b.w > 1 and hex(D.WILD[b.w].c or "ff9adf") or b.g >= 3 and hex("ffd23f") or UI.WHITE
			b.t2.Text = b.g < 1 and (b.wet and "💧 growing fast" or "growing") or b.g >= D.MAX and "💰 " .. UI.nice(D.worth(b.k, b.g, b.w)) .. " MAX!" or "💰 " .. UI.nice(D.worth(b.k, b.g, b.w))
		end
		if b.mole then
			if not b.mm then b.mm = model(MOLE, 1.25) b.mt = t end
			local up = math.min(1, (t - b.mt) * 3)
			b.mm:PivotTo(CFrame.lookAt(b.at + V(6, -3 + up * 3.6 + math.abs(math.sin(t * 9)) * 0.7, 5), b.at + V(0, 0.6, 0)) * CFrame.Angles(0, 0, math.sin(t * 18) * 0.1))
		elseif b.mm then b.mm:Destroy() b.mm = nil end
	end
	for i = #shows, 1, -1 do
		local s = shows[i]
		local k = t - s.t
		local r = s.plr and body(s.plr)
		if k > 2.6 then UI.burst(s.m:GetPivot().Position, 12, { "ffd23f", "ffffff" }, 20, 0.7, 0.7) s.m:Destroy() table.remove(shows, i) else
			local to = r and r.Position + V(0, 3.6, 0) or s.at + V(0, 6, 0)
			local f = math.min(1, k / 0.9)
			s.m:PivotTo(CFrame.new(s.at:Lerp(to, f) + V(0, math.sin(f * math.pi) * (12 + s.s * 6), 0)) * CFrame.Angles(f < 1 and f * 12.57 or 0, t * 1.6, 0))
		end
	end
	for i, m in pairs(sails) do m:PivotTo(CFrame.new(214.6, 30, -20) * CFrame.Angles(0, -math.pi / 2, 0) * CFrame.Angles(0, 0, t * 0.6 + i * math.pi / 2)) end
	rain.CFrame = CFrame.new(cam.CFrame.Position + cam.CFrame.LookVector * 34 + V(0, 34, 0))
	shake = math.max(0, shake - dt * 1.6)
	if shake > 0 then cam.CFrame *= CFrame.new(math.noise(t * 15, 1) * shake * 2.4, math.noise(t * 15, 6) * shake * 2.4, 0) end
end)

-- Look Busy!: the desks, the workers, the bosses and where they look, and the big button
local Players, RS, Run, TS, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local folder = Instance.new("Folder") folder.Name = "Drawn" folder.Parent = W
local function A(k, d) local v = W:GetAttribute(k) if v == nil then return d end return v end
local function seat() return me:GetAttribute("Seat") or 0 end
---------------------------------------------------------------- the top of the screen
local bar = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(440, 82), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
local dayL = new("TextLabel", bar, { Position = UDim2.fromOffset(14, 7), Size = UDim2.fromOffset(412, 24) })
local track = UI.round(new("Frame", bar, { Position = UDim2.fromOffset(14, 36), Size = UDim2.fromOffset(412, 12), BackgroundColor3 = hex("3a2f5c") }), 6)
local fill = UI.round(new("Frame", track, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = UI.HOT }), 6)
local funL = new("TextLabel", bar, { Position = UDim2.fromOffset(14, 53), Size = UDim2.fromOffset(280, 23), TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = hex("ffe45c") })
local strikeL = new("TextLabel", bar, { Position = UDim2.fromOffset(296, 53), Size = UDim2.fromOffset(130, 23), TextXAlignment = Enum.TextXAlignment.Right })
local red = new("Frame", UI.gui, { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, ZIndex = -1 }) -- a red edge when a boss is close
local redS = new("UIStroke", red, { Thickness = 26, Color = hex("ff2f4f"), Transparency = 1, ApplyStrokeMode = Enum.ApplyStrokeMode.Border })
---------------------------------------------------------------- hold to have fun
local holding = false
local function goof(on) if on == holding then return end holding = on UI.send("goof", on) if on then UI.snd("click", 1.3, 0.4) else UI.snd("click", 0.8, 0.4) end end
local big = UI.scaled(UI.edge(UI.round(new("TextButton", UI.gui, { AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -22, 1, -120), Size = UDim2.fromOffset(156, 156), BackgroundColor3 = hex("ff5fa8"), BackgroundTransparency = 0.06, Text = "HOLD\nFOR FUN", AutoButtonColor = false }), 78), nil, 0.2, 4)) UI.pad(big, 0.24, 0.1)
local finger
big.InputBegan:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1 then finger = i goof(true) end end)
UIS.InputEnded:Connect(function(i) if i == finger or finger and i.UserInputType == Enum.UserInputType.MouseButton1 and finger.UserInputType == i.UserInputType then finger = nil goof(false) elseif i.KeyCode == Enum.KeyCode.E or i.KeyCode == Enum.KeyCode.Space then goof(false) end end)
UIS.InputBegan:Connect(function(i, busy) if not UIS:GetFocusedTextBox() and (i.KeyCode == Enum.KeyCode.E and not busy or i.KeyCode == Enum.KeyCode.Space) then goof(true) end end)
UIS.WindowFocusReleased:Connect(function() finger = nil goof(false) end)
local throw = UI.action("THROW PAPER", -196, -120, 96, "4bb3ff", Enum.KeyCode.Q, function(o)
	local best, bd = nil, 1e9 -- at a bot or friend far away from you, so the boss goes there
	for i, at in ipairs(D.DESKS) do if i ~= seat() and D.DESKS[seat()] then local d = -(at - D.DESKS[seat()]).Magnitude + math.random() * 22 if d < bd then bd, best = d, i end end end
	if best and A("State") == "work" then UI.send("throw", best) o.wait(12 - (UI.me and UI.me.up.throw or 0)) end
end)
local acts = {}
local picked = 1
local shelf = UI.scaled(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 10, 1, -70), Size = UDim2.fromOffset(170, 288), BackgroundTransparency = 1 }))
local function drawActs()
	local e = UI.me and UI.me.st.Earned or 0
	for i, a in ipairs(D.ACTS) do
		local open = e >= a.at
		acts[i].Text = open and a.e .. " " .. a.n or "🔒 " .. UI.nice(a.at)
		acts[i].BackgroundColor3 = i == picked and hex("ff5fa8") or open and hex("5a45a0") or hex("4a4260")
	end
end
for i, a in ipairs(D.ACTS) do acts[i] = UI.btn(shelf, a.n, hex("5a45a0"), { Position = UDim2.fromOffset(0, (i - 1) * 48), Size = UDim2.fromOffset(165, 43) }, function() if UI.me and (UI.me.st.Earned or 0) >= a.at then picked = i UI.send("act", i) UI.say(("%s: %s fun a second, %.1f s to hide"):format(a.n, a.pay, a.stop), "ffb0d8") drawActs() else UI.say("Earn " .. UI.nice(a.at) .. " coins in total to unlock " .. a.n, "ff9a9a") UI.snd("thud", 1.4, 0.3) end end) end
function UI.changed(s, was)
	if was then for i, a in ipairs(D.ACTS) do if (was.st.Earned or 0) < a.at and (s.st.Earned or 0) >= a.at then task.delay(3, function() UI.big("NEW FUN: " .. a.n:upper() .. "!", a.pay .. " fun a second. But it takes longer to hide", "ff9bd0", 3.4) UI.tune({ 1, 1.3, 1.6, 2 }) end) end end end
	drawActs()
	local nxt for _, a in ipairs(D.ACTS) do if (s.st.Earned or 0) < a.at then nxt = a break end end
	UI.chipL.Text = nxt and ("🔒 %s: %s / %s"):format(nxt.n, UI.nice(s.st.Earned or 0), UI.nice(nxt.at)) or "🏆 Best day: " .. UI.nice(s.st.Best or 0)
end
---------------------------------------------------------------- workers and what they are doing
local FUN = {
	{ { "b", 0, 0, 0, 0.9, 1.5, 0.15, "20242e" }, { "b", 0, 0, 0.09, 0.76, 1.3, 0.05, "4bffd0", 0, 0, 0, "n" } },
	{ { "t", 0, 0, 0, 1.7, 1.7, 0, "d99a5a" }, { "t", 0, 0, 0.12, 1.6, 1.6, 0, "ff7ab8" } },
	{ { "k", 0, 0, 0, 1.4, 2.2, 0.3, "ffffff", -math.pi / 2 }, { "b", 0, -0.2, 0, 0.1, 0.5, 1.6, "dfe8ff" } },
	{ { "b", 0, -0.2, 0, 2.4, 0.8, 1.4, "ffe8f0", 0, 0, 0, "f" }, { "b", 0.4, 1.2, 0, 0.7, 0.15, 0.15, "9fd0ff", 0, 0, 0, "n" }, { "b", 0.4, 0.9, 0, 0.8, 0.15, 0.15, "9fd0ff", 0, 0, 0.8, "n" }, { "b", 0.4, 0.6, 0, 0.7, 0.15, 0.15, "9fd0ff", 0, 0, 0, "n" } },
	{ { "b", 0, 0, 0, 1.6, 0.8, 0.4, "7d5cff" }, { "s", -0.8, -0.2, 0, 0.8, 1.1, 0.5, "7d5cff" }, { "s", 0.8, -0.2, 0, 0.8, 1.1, 0.5, "7d5cff" }, { "s", 0.5, 0.15, 0.24, 0.25, 0.25, 0.2, "ff4b5f", 0, 0, 0, "n" }, { "b", -0.45, 0.1, 0.24, 0.5, 0.15, 0.1, "ffffff" }, { "b", -0.45, 0.1, 0.24, 0.15, 0.5, 0.1, "ffffff" } },
	{ { "s", 0, 1.4, 0, 2.2, 2.2, 2.2, "e8f0ff", 0, 0, 0, "m" }, { "t", 0, 1.4, 0, 2.5, 2.5, 0, "ff5fd0" }, { "c", 0, 3.4, 0, 0.1, 2, 0.1, "ffffff" } },
}
local SHIRT = { "4b8dff", "ff7a5f", "3fcf74", "ffb52e", "b06bff", "ff7ab8", "2fc0c9", "e0483f" }
local SKIN = { "f5c8a0", "c98a62", "8a5a3c", "f0b890", "a5714a", "ffdcc0", "6b4530", "d9a070" }
local desk = {}
for i, at in ipairs(D.DESKS) do
	local o = { at = at, i = i }
	o.screen = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.SmoothPlastic, Size = Vector3.new(3.2, 2.1, 0.1), CFrame = CFrame.new(at + Vector3.new(1.8, 4.9, -3.5)), Color = hex("8dffb0") })
	local g = new("BillboardGui", new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, Transparency = 1, Size = Vector3.one, CFrame = CFrame.new(at + Vector3.new(0, 8.4, 0)) }), { Size = UDim2.fromOffset(170, 58), AlwaysOnTop = true, MaxDistance = 110 })
	o.name = new("TextLabel", g, { Size = UDim2.fromScale(1, 0.42) }) new("UIStroke", o.name, { Thickness = 2, Color = UI.INK })
	o.fun = new("TextLabel", g, { Position = UDim2.fromScale(0, 0.44), Size = UDim2.fromScale(1, 0.5), TextColor3 = hex("ffe45c") }) new("UIStroke", o.fun, { Thickness = 2, Color = UI.INK })
	desk[i] = o
end
local function body(i) -- a worker made of blocks, for the desks without a player
	return { { "b", 0, 1.1, 0, 2, 2.2, 1.1, SHIRT[i] }, { "s", 0, 3, 0, 1.6, 1.7, 1.6, SKIN[i] }, { "s", 0, 3.5, 0.15, 1.75, 1.2, 1.75, ({ "3a2418", "d0703a", "20242e", "ffd27a" })[i % 4 + 1] }, { "s", 0.32, 3, -0.72, 0.22, 0.3, 0.2, "20242e" }, { "s", -0.32, 3, -0.72, 0.22, 0.3, 0.2, "20242e" }, { "b", 0.5, 0.1, -1.2, 0.8, 0.8, 2.2, "3a3f58" }, { "b", -0.5, 0.1, -1.2, 0.8, 0.8, 2.2, "3a3f58" }, { "b", 1.3, 1.2, -1, 0.6, 0.6, 2.4, SHIRT[i] }, { "b", -1.3, 1.2, -1, 0.6, 0.6, 2.4, SHIRT[i] } }
end
local function read(i)
	local v = A("S" .. i)
	if not v then return end
	local p = string.split(v, "|")
	return { who = p[1], on = p[2] == "1", act = tonumber(p[3]), fun = tonumber(p[4]), strikes = tonumber(p[5]), out = p[6] == "1", look = tonumber(p[7]) }
end
local mine
local function draw(i)
	local s, o = read(i), desk[i]
	if not s then return end
	if i == seat() then mine = s end
	if o.look ~= s.look then
		if o.chair then o.chair:Destroy() end
		local q = D.CFG.looks[s.look] or D.CFG.looks[1]
		o.look = s.look
		o.chair = Kit.static({ { "b", 0, 1.9, 1.7, 2.8, 0.5, 2.6, q.c }, { "b", 0, 4, 3.1, 2.7, 3.8, 0.5, q.c, -0.1 }, { "b", 0, 5.4, 3.3, 1.8, 0.7, 0.6, q.c2, -0.1, 0, 0, q.glow and "n" or nil }, { "c", 0, 1, 1.7, 0.4, 1.6, 0.4, "8a90a0" }, { "b", 0, 0.3, 1.7, 2.6, 0.3, 0.4, "2b2f3a" }, { "b", 0, 0.3, 1.7, 0.4, 0.3, 2.6, "2b2f3a" }, { "b", 1.5, 2.8, 1.7, 0.3, 0.3, 2, q.c2, 0, 0, 0, q.glow and "n" or nil }, { "b", -1.5, 2.8, 1.7, 0.3, 0.3, 2, q.c2, 0, 0, 0, q.glow and "n" or nil } }, CFrame.new(o.at), 1, folder, false)
	end
	local id = tonumber(s.who)
	if o.who ~= s.who then
		o.who = s.who
		if o.bot then o.bot:Destroy() o.bot = nil end
		if not id then o.bot = Kit.static(body(i), CFrame.new(o.at + Vector3.new(0, 2.2, 1.5)), 1, folder, false) o.bot.WorldPivot = CFrame.new(o.at + Vector3.new(0, 2.2, 1.5)) end
	end
	local plr = id and Players:GetPlayerByUserId(id)
	o.name.Text = (plr and plr.DisplayName or s.who) .. (s.strikes > 0 and "  " .. string.rep("❌", s.strikes) or "")
	o.fun.Text = s.out and "SENT HOME" or s.fun > 0 and "🎉 " .. UI.nice(s.fun) or ""
	if (s.on and s.act or 0) ~= (o.act or 0) then
		o.act = s.on and s.act or 0
		if o.toy then o.toy:Destroy() o.toy = nil end
		if s.on then o.toy = Kit.static(FUN[s.act], CFrame.new(), 1, folder, false) o.toy.WorldPivot = CFrame.new() end
		o.since = os.clock()
	end
	o.out = s.out
	o.screen.Color = s.out and hex("3a3f4c") or s.on and hex(({ "8d7dff", "ffb0d8", "9fe0ff", "4a5a9a", "ff5fd0", "ffe45c" })[s.act]) or hex("8dffb0")
end
for i in ipairs(desk) do W:GetAttributeChangedSignal("S" .. i):Connect(function() draw(i) end) draw(i) end
me:GetAttributeChangedSignal("Seat"):Connect(function() draw(seat()) end)
---------------------------------------------------------------- the bosses
local function suit(q)
	local l = { { "b", 0.6, 1.1, 0, 0.95, 2.2, 1, "20242e" }, { "b", -0.6, 1.1, 0, 0.95, 2.2, 1, "20242e" }, { "b", 0.6, 0.2, -0.3, 1, 0.5, 1.5, "15161c" }, { "b", -0.6, 0.2, -0.3, 1, 0.5, 1.5, "15161c" }, { "b", 0, 3.4, 0, 2.6, 2.6, 1.4, q.suit }, { "b", 0, 3.7, -0.72, 0.9, 1.9, 0.1, "ffffff" }, { "b", 0, 3.6, -0.8, 0.36, 1.7, 0.1, q.tie }, { "b", 1.65, 3.4, 0, 0.75, 2.5, 0.9, q.suit }, { "b", -1.65, 3.4, 0, 0.75, 2.5, 0.9, q.suit }, { "s", 1.65, 2, 0, 0.8, 0.8, 0.8, q.skin }, { "s", -1.65, 2, 0, 0.8, 0.8, 0.8, q.skin } }
	local function add(...) for _, v in ipairs({ ... }) do table.insert(l, v) end end
	if q.round then add({ "s", 0, 3.1, -0.3, 3, 2.7, 2.5, q.suit }, { "b", 0, 3.4, -1.55, 0.36, 1.6, 0.1, q.tie }) end
	if q.robot then add({ "b", 0, 5.8, 0, 2, 1.8, 1.8, q.skin, 0, 0, 0, "m" }, { "b", 0, 5.9, -0.92, 1.6, 0.6, 0.1, "20242e" }, { "b", 0.4, 5.9, -0.99, 0.5, 0.35, 0.1, "ff4b5f", 0, 0, 0, "n" }, { "b", -0.4, 5.9, -0.99, 0.5, 0.35, 0.1, "ff4b5f", 0, 0, 0, "n" }, { "c", 0, 7.2, 0, 0.15, 1, 0.15, "8a90a0" }, { "s", 0, 7.8, 0, 0.5, 0.5, 0.5, "ffe45c", 0, 0, 0, "n" })
	else
		add({ "s", 0, 5.8, 0, 2, 2.1, 1.9, q.skin }, { "s", 0.42, 6, -0.82, 0.5, 0.5, 0.3, "ffffff" }, { "s", -0.42, 6, -0.82, 0.5, 0.5, 0.3, "ffffff" }, { "s", 0.42, 5.98, -0.96, 0.22, 0.26, 0.15, "20242e" }, { "s", -0.42, 5.98, -0.96, 0.22, 0.26, 0.15, "20242e" }, { "b", 0.45, 6.42, -0.9, 0.7, 0.2, 0.2, q.hair, 0, 0, 0.45 }, { "b", -0.45, 6.42, -0.9, 0.7, 0.2, 0.2, q.hair, 0, 0, -0.45 }, { "b", 0, 5.3, -0.93, 0.7, 0.14, 0.1, "7a2f2f" }, { "s", 0, 6.4, 0.25, 2.15, 1.5, 1.9, q.hair })
		if q.bun then add({ "s", 0, 7.4, 0.3, 1.1, 1.1, 1.1, q.hair }) end
		if q.hat then add({ "c", 0, 7, 0, 3, 0.25, 3, "20242e" }, { "c", 0, 7.7, 0, 1.9, 1.4, 1.9, "20242e" }, { "c", 0, 7.25, 0, 1.96, 0.35, 1.96, "ffc21f" }) end
	end
	return l
end
local seenBoss = {}
local function drawBoss(part)
	local q = D.BOSSES[part:GetAttribute("Kind") or 1]
	local o = { part = part, q = q, at = part.Position, a = math.pi, step = 0, fan = {} }
	o.m = Kit.static(suit(q), CFrame.new(), q.size, folder, false) o.m.WorldPivot = CFrame.new()
	for k = 1, 11 do o.fan[k] = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex("ff2f4f"), Transparency = 1, Size = Vector3.new(1, 0.05, 1) }) end
	o.anchor = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, Transparency = 1, Size = Vector3.one })
	local g = new("BillboardGui", o.anchor, { Size = UDim2.fromScale(6, 6), AlwaysOnTop = true })
	o.mark = new("TextLabel", g, { Size = UDim2.fromScale(1, 1), Text = "", TextColor3 = hex("ffe45c") }) new("UIStroke", o.mark, { Thickness = 4, Color = UI.INK })
	seenBoss[part] = o
end
local doorM = Kit.static({ { "b", 5, 6.4, 0, 10, 12.8, 0.6, "8a5a3c", 0, 0, 0, "w" }, { "b", 5, 9, 0.35, 5, 3.4, 0.1, "bfe0ff" }, { "s", 8.8, 6, 0.6, 1, 1, 1, "ffd23f" } }, CFrame.new(), 1, folder, false) doorM.WorldPivot = CFrame.new()
local doorL = Kit.static({ { "b", 0, 15.4, 0, 9, 1.8, 0.4, "3a3f4c", 0, 0, 0, "n" } }, CFrame.new(0, 0, -34.6), 1, folder, false)
local lamp = doorL:FindFirstChildWhichIsA("BasePart")
local open, rattle = 0, 0
function UI.on.knob(loud) rattle = os.clock() + 1.2 UI.snd("snap", 0.7, 0.35 + loud * 0.4) UI.snd("snap", 0.8, 0.35 + loud * 0.4, 0.18) UI.snd("snap", 0.7, 0.3 + loud * 0.4, 0.4) end
function UI.on.beep() UI.snd("ping", 2, 0.6) UI.snd("ping", 2, 0.6, 0.14) end
local function over(part, text, c) local o = seenBoss[part] if o then UI.float(o.at + Vector3.new(0, 9, 0), text, c) end end
function UI.on.huh(part) over(part, "WHO THREW THAT?", "ffe45c") UI.snd("ping", 0.6, 0.5) end
function UI.on.haha(part) over(part, "HA! I'M BACK!", "ff9a9a") UI.snd("thud", 0.7, 0.8) end
function UI.on.phew() UI.float(D.DESKS[seat()] + Vector3.new(0, 7, 0), "PHEW! JUST IN TIME", "8dff7a") UI.tune({ 1.4, 1.8 }) end
local shout = { "GET BACK TO WORK!", "I SAW THAT!", "IS THAT A DOUGHNUT?!", "NOT IN MY OFFICE!", "WE DO NOT PAY YOU FOR THAT!" }
local shake = 0
function UI.on.caught(i, part, lost, strikes, out)
	over(part, shout[math.random(#shout)], "ff6a6a")
	UI.burst(D.DESKS[i] + Vector3.new(0, 5, 0), 14, { "ff4b5f", "ffffff" }, 22, 0.6, 0.8)
	if i == seat() then
		holding = false finger = nil
		shake = 0.8
		UI.big(out and "SENT HOME!" or "CAUGHT!", out and "Three times is too many. Wait for the bell" or ("You lost %s fun. Strike %d of 3"):format(UI.nice(lost), strikes), "ff6a6a", 2.6)
		UI.snd("thud", 0.5, 1)
	else UI.snd("thud", 0.9, 0.3) end
end
function UI.on.paper(from, to)
	local p = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, Size = Vector3.one * 0.9, Color = Color3.new(1, 1, 1), Material = Enum.Material.Fabric })
	local a, b, t0 = D.DESKS[from] + Vector3.new(0, 5, 0), D.DESKS[to] + Vector3.new(0, 4.6, 0), os.clock()
	UI.snd("launch", 1.4, 0.3)
	task.spawn(function() while os.clock() - t0 < 0.6 do local k = (os.clock() - t0) / 0.6 p.CFrame = CFrame.new(a:Lerp(b, k) + Vector3.new(0, math.sin(k * math.pi) * 7, 0)) * CFrame.Angles(k * 12, k * 9, 0) Run.RenderStepped:Wait() end p:Destroy() UI.burst(b, 8, { "ffffff" }, 12, 0.4, 0.6) UI.snd("ping", 0.8, 0.4) end)
end
function UI.on.morning(d, w) local q = D.BOSSES[d] UI.big(q.day .. ": " .. q.n:upper(), q.d, "ffe45c", 6) UI.tune({ 1, 1.2 }) picked = mine and mine.act or picked drawActs() end
function UI.on.bell(start, top) for i = 0, 5 do UI.snd("ping", 1.6, 0.35, i * 0.07) end if start then UI.big("WORK STARTS!", "Hold the button when nobody is looking", "ffffff", 2) elseif top then local at = D.DESKS[top] for i = 0, 3 do task.delay(i * 0.25, UI.burst, at + Vector3.new(0, 8, 0), 18, { "ffd23f", "ff5fa8", "4bb3ff", "8dff7a" }, 30, 0.7, 1.4) end end end
function UI.on.done(n, fun, best, rec, strikes) finger = nil holding = false UI.big(best and "WORKER OF THE DAY!" or strikes == 0 and "NEVER CAUGHT!" or "HOME TIME!", ("%s fun  =  +%s coins%s"):format(UI.nice(fun), UI.nice(n), rec and "   YOUR BEST DAY!" or ""), best and "ffd23f" or "8dff7a", 5) UI.tune({ 1, 1.25, 1.5, 2 }) end
---------------------------------------------------------------- the camera sits behind your chair and may look around
local yaw, pitch, zoom = 0, -0.42, 21
UIS.InputChanged:Connect(function(i, busy) if i.UserInputType == Enum.UserInputType.MouseMovement and UIS:IsMouseButtonPressed(Enum.UserInputType.MouseButton2) or i.UserInputType == Enum.UserInputType.Touch and i ~= finger and not busy then yaw -= i.Delta.X * 0.006 pitch = math.clamp(pitch - i.Delta.Y * 0.005, -1.2, -0.12) elseif i.UserInputType == Enum.UserInputType.MouseWheel and not busy then zoom = math.clamp(zoom - i.Position.Z * 3, 12, 46) end end)
Run:BindToRenderStep("Desk", Enum.RenderPriority.Camera.Value + 1, function(dt)
	local at = D.DESKS[seat()]
	if not at then return end
	local cam = W.CurrentCamera
	cam.CameraType = Enum.CameraType.Scriptable
	shake = math.max(0, shake - dt * 1.6)
	cam.CFrame = CFrame.new(at + Vector3.new(0, 5.5, -2)) * CFrame.Angles(0, yaw, 0) * CFrame.Angles(pitch, 0, 0) * CFrame.new(math.noise(os.clock() * 14, 1) * shake, math.noise(os.clock() * 14, 7) * shake, zoom)
	cam.FieldOfView = 68
end)
Run.RenderStepped:Connect(function(dt)
	local t = os.clock()
	for i, o in ipairs(desk) do
		if o.toy then
			local k = t - (o.since or t)
			local at = o.at + Vector3.new(o.act == 6 and 0 or -0.4, o.act == 6 and 6.4 or 5 + math.sin(t * 5 + i) * 0.18, -1.3)
			o.toy:PivotTo(CFrame.new(at) * CFrame.Angles(0, (o.act == 3 and t * 3 or o.act == 6 and t * 2 or math.sin(t * 3 + i) * 0.35), o.act == 2 and math.sin(t * 6) * 0.2 or 0))
		end
		if o.bot then
			local lean = o.act == 4 and -0.7 or o.act == 6 and math.sin(t * 9) * 0.25 or 0
			o.bot:PivotTo(CFrame.new(o.at + Vector3.new(0, o.out and -40 or 2.2 + ((o.act or 0) == 0 and math.sin(t * 14 + i) * 0.03 or math.abs(math.sin(t * 5 + i)) * 0.14), 1.5)) * CFrame.Angles(lean, o.act == 6 and math.sin(t * 5) * 0.5 or 0, 0))
		end
	end
	local close = 0
	local my = D.DESKS[seat()]
	local isOpen = false
	for _, p in ipairs(W:FindFirstChild("World") and W.World:GetChildren() or {}) do if p.Name == "Boss" and not seenBoss[p] then drawBoss(p) end end
	for part, o in pairs(seenBoss) do
		if not part.Parent then o.m:Destroy() o.anchor:Destroy() for _, f in ipairs(o.fan) do f:Destroy() end seenBoss[part] = nil
		else
			local was = o.at
			o.at = o.at:Lerp(part.Position, math.min(1, dt * 14))
			local v = (o.at - was).Magnitude / math.max(dt, 1e-3)
			local a = part:GetAttribute("Look") or 0
			o.a += ((a - o.a + math.pi) % (2 * math.pi) - math.pi) * math.min(1, dt * 16)
			local m = part:GetAttribute("Mood")
			local bob = v > 1 and math.abs(math.sin(t * 9)) * 0.35 or 0
			o.m:PivotTo(CFrame.new(o.at + Vector3.new(0, bob, 0)) * CFrame.Angles(0, o.a, v > 1 and math.sin(t * 9) * 0.06 or 0))
			o.anchor.CFrame = CFrame.new(o.at + Vector3.new(0, 10 * o.q.size, 0))
			if v > 2 then o.step += dt if o.step > 0.36 then o.step = 0 if o.q.loud > 0 and my then UI.snd("thud", 0.55, math.clamp(1 - (o.at - my).Magnitude / 70, 0.05, 0.6) * o.q.loud) end end end
			if part:GetAttribute("Door") then isOpen = true end
			o.mark.Text = m == "tell" and "!" or ""
			-- the red floor shows where the boss looks
			local see = m == "look"
			local wide = see and o.at.Z < -28
			local fov, range = math.rad(wide and 150 or o.q.fov), wide and 72 or o.q.range
			for k, f in ipairs(o.fan) do
				local b = o.a + ((k - 0.5) / #o.fan - 0.5) * fov
				f.Transparency = see and 0.8 or 1
				if see then f.Size = Vector3.new(range * fov / #o.fan * 0.82, 0.05, range) f.CFrame = CFrame.new(o.at + Vector3.new(0, 0.09 + k * 0.004, 0)) * CFrame.Angles(0, b, 0) * CFrame.new(0, 0, -range / 2 - 1.5) end
			end
			if my and o.at.Z > -33 then close = math.max(close, 1 - (o.at - my).Magnitude / (14 + 7 * (UI.me and UI.me.up.mirror or 0))) end
		end
	end
	open += ((isOpen and 1 or 0) - open) * math.min(1, dt * 12)
	local shakeD = t < rattle and math.sin(t * 60) * 0.03 or 0
	doorM:PivotTo(CFrame.new(-5, 0, -35.4) * CFrame.Angles(0, open * 1.7 + shakeD, 0))
	lamp.Color = isOpen and hex("ff2f4f") or t < rattle and hex(math.sin(t * 24) > 0 and "ffe45c" or "8a6a1f") or hex("3fcf74")
	redS.Transparency = 1 - math.clamp(close, 0, 1) * (0.55 + math.sin(t * 10) * 0.2)
	-- words and numbers
	local d, st = D.BOSSES[A("Day", 1)], A("State", "break")
	local left = math.max(0, (A("Ends", 0) - W:GetServerTimeNow()))
	dayL.Text = st == "work" and ("%s  ·  %s  ·  %d s to the bell"):format(d.day, d.n, math.ceil(left)) or ("%s  ·  week %d  ·  %s"):format(d.day, A("Week", 1), D.PLACES[A("Place", 1)].n)
	fill.Size = UDim2.fromScale(st == "work" and left / D.SHIFT or 1, 1)
	if mine then
		funL.Text = "🎉 Fun " .. UI.nice(mine.fun) .. (mine.on and ("   x%.1f"):format(D.streak(t - (desk[seat()] and desk[seat()].since or t))) or "")
		strikeL.Text = string.rep("❌", mine.strikes) .. string.rep("⬜", 3 - mine.strikes)
		big.BackgroundColor3 = mine.out and hex("5a5070") or holding and hex("8dff7a"):Lerp(hex("3fcf74"), 0.5) or hex("ff5fa8")
		big.Text = mine.out and "SENT\nHOME" or holding and "LET GO\nTO HIDE" or "HOLD\nFOR FUN"
		UI.tip(st ~= "work" and "Get ready. A new boss every day!" or mine.out and "You are home until the bell. Watch the others!" or t < rattle and not isOpen and "THE DOOR HANDLE! Let go!" or not holding and close <= 0 and not isOpen and "Nobody is looking. Hold the button!" or nil)
	end
end)

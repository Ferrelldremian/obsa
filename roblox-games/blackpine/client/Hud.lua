-- Everything written on the screen: money, stars, map, task, the phone with shops, and the thumb buttons
local Players, RS, TS, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("TweenService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, M, C = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Make")), require(Shared:WaitForChild("Cars"))
local X, Guns = require(Shared:WaitForChild("Draw")), require(Shared:WaitForChild("Guns"))
local hex, me, W = M.hex, Players.LocalPlayer, workspace
local net = RS:WaitForChild("Net")
local H = { me = nil, on = {}, task = nil }
local WHITE, INK, CARD, GOLD, GREEN, RED, GREY = Color3.new(1, 1, 1), hex("0e1114"), hex("1a1f24"), hex("f2b84b"), hex("6fcf7a"), hex("e8483a"), hex("9aa4ad")
local HEAD, TEXT = Enum.Font.Oswald, Enum.Font.GothamMedium
function H.send(...) net:FireServer(...) end
local touch = UIS.TouchEnabled and not UIS.KeyboardEnabled
pcall(function() touch = UIS.TouchEnabled and (touch or UIS.PreferredInput == Enum.PreferredInput.Touch) end)
H.touch = touch
local function new(class, parent, props)
	local o = Instance.new(class)
	if o:IsA("GuiObject") then o.BorderSizePixel, o.BackgroundColor3 = 0, INK end
	if class == "TextLabel" or class == "TextButton" then o.Font, o.TextColor3, o.Text, o.TextSize = TEXT, WHITE, "", 16 end
	if class == "TextLabel" then o.BackgroundTransparency = 1 end
	for k, v in pairs(props or {}) do o[k] = v end
	o.Parent = parent
	return o
end
H.new = new
local px = UDim2.fromOffset
local function round(o, r) new("UICorner", o, { CornerRadius = UDim.new(0, r or 8) }) return o end
local function edge(o, c, t, th) new("UIStroke", o, { Color = c or WHITE, Transparency = t or 0.85, Thickness = th or 1, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }) return o end
local function shade(o, th) new("UIStroke", o, { Color = Color3.new(), Transparency = 0.35, Thickness = th or 1.5 }) return o end
local gui = new("ScreenGui", me:WaitForChild("PlayerGui"), { Name = "Blackpine", ResetOnSpawn = false, DisplayOrder = 5, ZIndexBehavior = Enum.ZIndexBehavior.Sibling })
local full = new("ScreenGui", me.PlayerGui, { Name = "Full", ResetOnSpawn = false, DisplayOrder = 3, IgnoreGuiInset = true, ZIndexBehavior = Enum.ZIndexBehavior.Sibling })
H.gui, H.full = gui, full
---------------------------------------------------------------- sizes: one scale for everything, so it fits phones
local scales = {}
local function size() local v = W.CurrentCamera.ViewportSize return math.clamp(math.min(v.X / 1120, v.Y / 600), 0.56, 1.2) end
local function scaleOf(most) if most == "page" then local v = W.CurrentCamera.ViewportSize return math.clamp(math.min(v.X / 820, v.Y / 500), 0.5, 1.25) end return math.min(size(), most or 9) end -- the phone fills as much of the screen as it can
local function scaled(o, most) table.insert(scales, { new("UIScale", o, { Scale = scaleOf(most) }), most }) return o end
local function fit() for _, s in ipairs(scales) do s[1].Scale = scaleOf(s[2]) end if H.place then H.place() end end
W.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
function H.nice(n) local s, k = tostring(math.floor(n)), nil repeat s, k = s:gsub("^(-?%d+)(%d%d%d)", "%1,%2") until k == 0 return s end
local function btn(parent, text, c, props, f)
	props.Text, props.BackgroundColor3 = text, c props.Font, props.TextSize = props.Font or HEAD, props.TextSize or 20
	local b = round(new("TextButton", parent, props), 8)
	b.Activated:Connect(function() X.snd("click", 1.1, 0.35) f(b) end)
	return b
end
---------------------------------------------------------------- the small map
local mapBox = scaled(new("Frame", gui, { Position = px(12, 6), Size = px(176, 210), BackgroundTransparency = 1 }), 0.82)
local map = edge(round(new("TextButton", mapBox, { Size = px(176, 150), BackgroundColor3 = hex("20282a"), BackgroundTransparency = 0.3, ClipsDescendants = true, AutoButtonColor = false }), 8), WHITE, 0.9, 1)
local sheet = new("Frame", map, { Size = px(0, 0), BackgroundTransparency = 1 })
local function drawMap(parent, k, dot) -- roads as rows of dots, so nothing has to be turned
	local l = D.LAKE round(new("Frame", parent, { AnchorPoint = Vector2.new(0.5, 0.5), Position = px(l[1] * k, l[2] * k), Size = px(l[3] * 2.3 * k, l[3] * 2.3 * k), BackgroundColor3 = hex("33566a") }), 400)
	for pass = 1, 2 do for i, r in ipairs(D.ROADS) do local p = D.line(r) local s = (i == 1 and dot * 1.25 or dot) + (pass == 1 and 2 or 0) for j = 1, #p, 2 do round(new("Frame", parent, { AnchorPoint = Vector2.new(0.5, 0.5), Position = px(p[j].X * k, p[j].Z * k), Size = px(s, s), BackgroundColor3 = pass == 1 and hex("1a201d") or i == 1 and hex("d8d2c0") or hex("a8a698") }), 5) end end end
	for _, p in pairs(D.PLACES) do if p[6] then new("TextLabel", parent, { AnchorPoint = Vector2.new(0.5, 0.5), Position = px(p[1] * k, p[2] * k), Size = px(18, 18), Text = p[6], TextSize = k > 0.18 and 14 or 13, ZIndex = 3 }) end end
end
local K = 0.2
drawMap(sheet, K, 3.4)
local arrow = shade(new("TextLabel", map, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = px(22, 22), Text = "▲", TextSize = 17, TextColor3 = hex("ffffff"), ZIndex = 8 }))
local dots = {}
local function dot(i, x, y, c, s, clampIt, text)
	local d = dots[i] if not d then d = new("TextLabel", map, { AnchorPoint = Vector2.new(0.5, 0.5), ZIndex = 7, TextSize = 15, Font = HEAD }) round(d, 9) dots[i] = d end
	if clampIt then x, y = math.clamp(x, 9, 167), math.clamp(y, 9, 141) end
	d.Visible, d.Position, d.Size, d.BackgroundColor3, d.BackgroundTransparency, d.Text = true, px(x, y), px(s, s), c, text and 1 or 0, text or "" d.TextColor3 = c
end
local place = shade(new("TextLabel", mapBox, { Position = px(2, 166), Size = px(174, 18), TextXAlignment = Enum.TextXAlignment.Left, Font = HEAD, TextSize = 16, TextColor3 = hex("e4e0d4") }))
local hpBack = round(new("Frame", mapBox, { Position = px(0, 156), Size = px(176, 5), BackgroundTransparency = 0.5 }), 3)
local hpFill = round(new("Frame", hpBack, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = GREEN }), 4)
---------------------------------------------------------------- money, stars, rank
local right = scaled(new("Frame", gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 6), Size = px(230, 150), BackgroundTransparency = 1 }))
local function rl(y, h, s, c, f) return shade(new("TextLabel", right, { Position = px(0, y), Size = px(230, h), TextXAlignment = Enum.TextXAlignment.Right, TextSize = s, TextColor3 = c, Font = f or HEAD })) end
local cashL, carryL, starL, rankL = rl(0, 30, 26, hex("8fdc8f")), rl(29, 20, 16, GOLD), rl(50, 24, 22, hex("ffffff"), Enum.Font.GothamBold), rl(82, 18, 15, hex("d8d4c8"))
local rankB = round(new("Frame", right, { AnchorPoint = Vector2.new(1, 0), Position = px(230, 103), Size = px(120, 5), BackgroundTransparency = 0.4 }), 3)
local rankF = round(new("Frame", rankB, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = GOLD }), 3)
local phoneB = btn(right, "📱 PHONE", CARD, { AnchorPoint = Vector2.new(1, 0), Position = px(230, 116), Size = px(100, 32), BackgroundTransparency = 0.45, TextSize = 15 }, function() H.open(not H.shown and (H.tab or 1) or nil) end)
edge(phoneB, WHITE, 0.75, 1)
---------------------------------------------------------------- the task
local card = scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 6), Size = px(400, 62), BackgroundTransparency = 0.25, Visible = false }), 10), GOLD, 0.65, 1))
local taskN = new("TextLabel", card, { Position = px(14, 6), Size = px(300, 18), TextXAlignment = Enum.TextXAlignment.Left, Font = HEAD, TextSize = 16, TextColor3 = GOLD })
local taskT = new("TextLabel", card, { Position = px(14, 25), Size = px(372, 30), TextXAlignment = Enum.TextXAlignment.Left, TextScaled = true, Font = TEXT }) new("UITextSizeConstraint", taskT, { MaxTextSize = 18 })
local taskR = new("TextLabel", card, { AnchorPoint = Vector2.new(1, 0), Position = px(388, 5), Size = px(110, 20), TextXAlignment = Enum.TextXAlignment.Right, Font = HEAD, TextSize = 19 })
local jobB = scaled(edge(btn(gui, "", hex("14181b"), { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 6), Size = px(290, 38), BackgroundTransparency = 0.35, Visible = false, TextSize = 18, TextColor3 = GOLD }, function() H.send("job") end), GOLD, 0.55, 1))
---------------------------------------------------------------- words
local talk = scaled(round(new("TextLabel", full, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -30), Size = px(620, 56), BackgroundTransparency = 0.35, TextWrapped = true, TextSize = 18, Visible = false, ZIndex = 12 }), 8)) new("UIPadding", talk, { PaddingLeft = UDim.new(0, 14), PaddingRight = UDim.new(0, 14) })
local bigL = scaled(shade(new("TextLabel", full, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.33), Size = px(800, 74), Font = HEAD, TextSize = 64, Visible = false, ZIndex = 14 }), 3))
local subL = scaled(shade(new("TextLabel", full, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0.33, 38), Size = px(800, 28), TextSize = 21, Visible = false, ZIndex = 14 }), 2))
local sayL = scaled(shade(new("TextLabel", full, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.235), Size = px(700, 26), TextSize = 19, Visible = false, ZIndex = 13 }), 2))
local tn, bn, sn = 0, 0, 0
function H.talk(t) tn += 1 local n = tn talk.Text, talk.Visible = t, true X.snd("ping", 1.6, 0.2) X.snd("ping", 1.3, 0.2) task.delay(3 + #t * 0.055, function() if n == tn then talk.Visible = false end end) end
function H.big(t, s, c, secs) bn += 1 local n = bn bigL.Text, bigL.TextColor3, bigL.Visible, subL.Text, subL.Visible = t, c or WHITE, true, s or "", s ~= nil bigL.TextTransparency = 1 TS:Create(bigL, TweenInfo.new(0.25), { TextTransparency = 0 }):Play() task.delay(secs or 2.8, function() if n == bn then bigL.Visible, subL.Visible = false, false end end) end
function H.say(t, secs) sn += 1 local n = sn sayL.Text, sayL.Visible = t, true task.delay(secs or 2.8, function() if n == sn then sayL.Visible = false end end) end
---------------------------------------------------------------- aiming, damage
local cross = new("Frame", full, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = px(2, 2), BackgroundTransparency = 1, Visible = false, ZIndex = 6 })
local lines = {} for i = 1, 4 do lines[i] = new("Frame", cross, { AnchorPoint = Vector2.new(0.5, 0.5), Size = i % 2 == 1 and px(2, 9) or px(9, 2), BackgroundColor3 = WHITE }) new("UIStroke", lines[i], { Color = Color3.new(), Transparency = 0.5, Thickness = 1 }) end
round(new("Frame", cross, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = px(3, 3), BackgroundColor3 = WHITE }), 2)
local mark = new("TextLabel", cross, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = px(40, 40), Text = "✕", TextSize = 26, TextTransparency = 1, ZIndex = 7 })
function H.cross(show, gap, hot) cross.Visible = show if show then for i, l in ipairs(lines) do local a = (i - 1) * math.pi / 2 l.Position = UDim2.new(0.5, math.sin(a) * (gap + 6), 0.5, -math.cos(a) * (gap + 6)) l.BackgroundColor3 = hot and RED or WHITE end end end
function H.mark(kill) mark.TextColor3 = kill and RED or WHITE mark.TextTransparency = 0 TS:Create(mark, TweenInfo.new(0.3), { TextTransparency = 1 }):Play() end
local red = {} -- red at the edges when you are hit, and a little all the time when you are nearly down
for i, q in ipairs({ { 0, 0, 0.3, 1, 0 }, { 0.7, 0, 0.3, 1, 180 }, { 0, 0, 1, 0.34, 90 }, { 0, 0.66, 1, 0.34, 270 } }) do
	local f = new("Frame", full, { Position = UDim2.fromScale(q[1], q[2]), Size = UDim2.fromScale(q[3], q[4]), BackgroundColor3 = hex("8e0d0d"), BackgroundTransparency = 1, ZIndex = 1 })
	new("UIGradient", f, { Rotation = q[5], Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0), NumberSequenceKeypoint.new(0.5, 0.72), NumberSequenceKeypoint.new(1, 1) }) }) red[i] = f
end
H.low = 1
local function glow(a, secs) for _, f in ipairs(red) do f.BackgroundTransparency = a TS:Create(f, TweenInfo.new(secs), { BackgroundTransparency = H.low }):Play() end end
local hitDir = new("Frame", full, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = px(240, 240), BackgroundTransparency = 1, Visible = false, ZIndex = 6 })
round(new("Frame", hitDir, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.fromScale(0.5, 0), Size = px(70, 6), BackgroundColor3 = RED }), 3)
local hn = 0
function H.hurt(angle) glow(0.15, 0.9) if angle then hn += 1 local n = hn hitDir.Visible, hitDir.Rotation = true, math.deg(angle) task.delay(0.9, function() if n == hn then hitDir.Visible = false end end) end end
-- the view through the long scope
local scope = new("Frame", full, { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Visible = false, ZIndex = 5 })
do
	local ring = new("Frame", scope, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromScale(0.94, 0.94), BackgroundTransparency = 1, ZIndex = 5 }) new("UIAspectRatioConstraint", ring, { AspectRatio = 1 }) new("UICorner", ring, { CornerRadius = UDim.new(0.5, 0) }) new("UIStroke", ring, { Color = Color3.new(), Thickness = 300 })
	for _, q in ipairs({ { 1, 0.5, 0, 0.5 }, { 0, 0.5, 1, 0.5 }, { 0.5, 1, 0.5, 0 }, { 0.5, 0, 0.5, 1 } }) do new("Frame", ring, { AnchorPoint = Vector2.new(q[1], q[2]), Position = UDim2.fromScale(q[3], q[4]), Size = UDim2.fromScale(4, 4), BackgroundColor3 = Color3.new(), ZIndex = 5 }) end
	new("Frame", ring, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.new(1, 0, 0, 1), BackgroundColor3 = Color3.new(), ZIndex = 5 }) new("Frame", ring, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.new(0, 1, 1, 0), BackgroundColor3 = Color3.new(), ZIndex = 5 })
	for i = 1, 5 do new("Frame", ring, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5 + i * 0.06), Size = UDim2.fromScale(0.05 - i * 0.006, 0.003), BackgroundColor3 = Color3.new(), ZIndex = 5 }) end
	round(new("Frame", ring, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = px(4, 4), BackgroundColor3 = RED, ZIndex = 6 }), 2)
end
function H.scope(v) scope.Visible = v end
---------------------------------------------------------------- speed and bullets
local dash = scaled(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -8), Size = px(210, 84), BackgroundTransparency = 1, Visible = false }), 0.8)
local speedL = shade(new("TextLabel", dash, { Position = px(0, 0), Size = px(210, 50), Font = HEAD, TextSize = 50 }))
local carL = shade(new("TextLabel", dash, { Position = px(0, 48), Size = px(210, 16), TextSize = 13, TextColor3 = hex("d8d4c8") }))
local function bar(y, c) local b = round(new("Frame", dash, { Position = px(35, y), Size = px(140, 5), BackgroundTransparency = 0.4 }), 3) return round(new("Frame", b, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = c }), 3) end
local carF, nitF = bar(68, GREEN), bar(76, hex("5ab4ff"))
function H.dash(speed, name, hp, nitro) dash.Visible = speed ~= nil if speed then speedL.Text, carL.Text = tostring(math.floor(math.abs(speed) + 0.5)), "KM/H  ·  " .. name carF.Size, nitF.Size = UDim2.fromScale(hp, 1), UDim2.fromScale(nitro, 1) carF.BackgroundColor3 = hp < 0.35 and RED or GREEN end end
local ammo = scaled(shade(new("TextLabel", gui, { AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -16, 1, -12), Size = px(260, 30), TextXAlignment = Enum.TextXAlignment.Right, Font = HEAD, TextSize = 22, Visible = false })))
function H.ammo(t, low) ammo.Visible = t ~= nil if t then ammo.Text, ammo.TextColor3 = t, low and RED or WHITE end end
---------------------------------------------------------------- the button for whatever is near
local act = scaled(edge(round(new("TextButton", gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -112), Size = px(300, 54), BackgroundTransparency = 0.12, Visible = false, AutoButtonColor = false }), 12), GOLD, 0.3, 2))
local actF = round(new("Frame", act, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = hex("8a5a12"), BackgroundTransparency = 0.2 }), 12)
local actL = new("TextLabel", act, { Position = px(10, 6), Size = px(280, 42), TextScaled = true, Font = HEAD, ZIndex = 3 }) new("UITextSizeConstraint", actL, { MaxTextSize = 23 })
function H.act(text, k) act.Visible = text ~= nil if text then actL.Text = (touch and "HOLD  ·  " or "[E]  ") .. text actF.Size = UDim2.fromScale(math.clamp(k or 0, 0, 1), 1) end end
H.actB = act
---------------------------------------------------------------- thumb buttons
H.pads = {}
function H.pad(id, text, c, d) local b = scaled(edge(round(new("TextButton", gui, { AnchorPoint = Vector2.new(1, 1), Size = px(d, d), BackgroundColor3 = hex(c), BackgroundTransparency = 0.5, Text = text, Font = HEAD, TextSize = d > 90 and 25 or 17, Visible = false, AutoButtonColor = false }), d), WHITE, 0.72, 1)) H.pads[id] = b return b end
function H.place() -- around Roblox's own jump button
	local v = W.CurrentCamera.ViewportSize local k = size()
	local small = math.min(v.X, v.Y) <= 500
	local J = small and 96 or 215
	local function put(id, x, y) if H.pads[id] then H.pads[id].Position = UDim2.new(1, -x, 1, -y) end end
	put("fire", 14, J + 4) put("aim", 14 + 112 * k + 10, J + 26) put("load", J + 14, 22) put("swap", J + 14 + 72 * k, 22)
	put("gas", 14, 22) put("out", 14, 22 + 122 * k) put("drift", 14 + 122 * k, 22) put("nitro", 14 + 122 * k, 22 + 86 * k) put("shoot", 14 + 122 * k + 84 * k, 22)
	put("throw", 14 + 112 * k + 10 + 78 * k + 8, J + 26)
	put("cuff", 14 + 112 * k + 10, J + 120 * k) put("lean", 14 + 122 * k + 84 * k, 22 + 84 * k) put("eye", 14, J + 126 * k + 46)
	if touch then ammo.Position = UDim2.new(1, -14, 1, -(J + 112 * k + 12)) act.Position = UDim2.new(0.5, 0, 1, -(small and 96 or 112)) dash.Position = UDim2.new(0.5, 0, 1, -8) end
end
---------------------------------------------------------------- what is in your bag: a row of everything you can hold
local bag = scaled(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 74), Size = px(770, 130), BackgroundTransparency = 1, Visible = false, ZIndex = 20 }))
new("UIGridLayout", bag, { CellSize = px(104, 36), CellPadding = px(6, 6), FillDirectionMaxCells = 7, HorizontalAlignment = Enum.HorizontalAlignment.Center, SortOrder = Enum.SortOrder.LayoutOrder })
local bagN = 0
function H.bar(l, gun, throw, pick_, pickT)
	bagN += 1 local n = bagN
	for _, o in ipairs(bag:GetChildren()) do if o:IsA("GuiObject") then o:Destroy() end end
	for i, g in ipairs(l) do edge(btn(bag, D.GUNS[g].n, g == gun and hex("8a5a12") or CARD, { LayoutOrder = i, TextSize = 15, BackgroundTransparency = 0.1, ZIndex = 21 }, function() bag.Visible = false pick_(g) end), g == gun and GOLD or WHITE, 0.6, 1) end
	btn(bag, "Hands free", gun == 0 and hex("8a5a12") or CARD, { LayoutOrder = 40, TextSize = 15, BackgroundTransparency = 0.1, ZIndex = 21 }, function() bag.Visible = false pick_(0) end)
	for i, q in ipairs(D.THROW) do edge(btn(bag, q.icon .. " " .. (H.me and H.me.items[q.id] or 0), i == throw and hex("4a5a2f") or CARD, { LayoutOrder = 50 + i, TextSize = 17, BackgroundTransparency = 0.1, ZIndex = 21 }, function() pickT(i) end), i == throw and GREEN or WHITE, 0.6, 1) end
	bag.Visible = true task.delay(4, function() if n == bagN then bag.Visible = false end end)
end
---------------------------------------------------------------- cracking a lock: stop the needle in the green
local lock = scaled(edge(round(new("TextButton", full, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.52), Size = px(270, 300), BackgroundTransparency = 0.12, Visible = false, AutoButtonColor = false, ZIndex = 22 }), 18), GOLD, 0.4, 2))
local lockT = new("TextLabel", lock, { Position = px(0, 8), Size = px(270, 24), Font = HEAD, TextSize = 20, TextColor3 = GOLD, ZIndex = 23 })
new("TextLabel", lock, { Position = px(0, 268), Size = px(270, 22), TextSize = 15, TextColor3 = hex("d8d4c8"), Text = touch and "TAP in the green" or "Press E in the green", ZIndex = 23 })
local dial = round(new("Frame", lock, { AnchorPoint = Vector2.new(0.5, 0.5), Position = px(135, 150), Size = px(200, 200), BackgroundColor3 = hex("20262c"), ZIndex = 23 }), 100)
local bits = {} for i = 1, 60 do local a = i * math.pi / 30 bits[i] = round(new("Frame", dial, { AnchorPoint = Vector2.new(0.5, 0.5), Position = px(100 + math.sin(a) * 86, 100 - math.cos(a) * 86), Size = px(9, 9), BackgroundColor3 = hex("3a4148"), ZIndex = 24 }), 5) end
local tip = round(new("Frame", dial, { AnchorPoint = Vector2.new(0.5, 0.5), Size = px(20, 20), BackgroundColor3 = WHITE, ZIndex = 26 }), 10)
local arm = {} for i = 1, 6 do arm[i] = round(new("Frame", dial, { AnchorPoint = Vector2.new(0.5, 0.5), Size = px(6, 6), BackgroundColor3 = GOLD, ZIndex = 25 }), 3) end
local function zone(c) for i, b in ipairs(bits) do local d = math.abs((i * 6 - c.to + 180) % 360 - 180) b.BackgroundColor3 = d <= c.w and GREEN or hex("3a4148") end lockT.Text = ("LOCK  %d / %d"):format(c.have, c.need) end
function H.crackStop() H.cracking = nil lock.Visible = false end
function H.crack(n, done, slip)
	local c = { have = 0, need = n, a = 0, v = 170, w = 27, to = math.random(100, 300) }
	function c.inside() return math.abs((c.a - c.to + 180) % 360 - 180) <= c.w + 4 end
	function c.tap()
		if os.clock() < (c.rest or 0) then return end c.rest = os.clock() + 0.22
		if c.inside() then c.have += 1 X.snd("click", 1 + c.have * 0.25, 0.8) if c.have >= c.need then H.crackStop() X.tune({ 1.2, 1.6, 2.1 }) done() return end c.v = -c.v * 1.18 c.w = math.max(17, c.w - 4) c.to = (c.to + math.random(110, 250)) % 360 zone(c)
		else X.snd("thud", 1.8, 0.5) H.crackStop() slip() end
	end
	H.cracking = c lock.Visible = true zone(c)
end
lock.InputBegan:Connect(function(i) if (i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1) and H.cracking then H.cracking.tap() end end)
function H.crackTick(dt) local c = H.cracking if not c then return end c.a = (c.a + c.v * dt) % 360 local a = math.rad(c.a) tip.Position = px(100 + math.sin(a) * 86, 100 - math.cos(a) * 86) for i, b in ipairs(arm) do b.Position = px(100 + math.sin(a) * i * 12, 100 - math.cos(a) * i * 12) end end
---------------------------------------------------------------- the phone
local panel = scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = px(780, 470), BackgroundColor3 = hex("12161a"), BackgroundTransparency = 0.04, Visible = false, ZIndex = 30, Active = true }), 16), WHITE, 0.75, 2), "page")
local TABS = { "JOBS", "GUNS", "CARS", "UPGRADES", "MAP", "MORE" }
local tabs = {}
for i, t in ipairs(TABS) do tabs[i] = btn(panel, t, CARD, { Position = px(14 + (i - 1) * 116, 12), Size = px(110, 42), ZIndex = 31, TextSize = 19 }, function() H.open(i) end) end
btn(panel, "X", RED, { Position = px(718, 12), Size = px(48, 42), ZIndex = 31 }, function() H.open(nil) end)
local list = new("ScrollingFrame", panel, { Position = px(14, 66), Size = px(752, 392), BackgroundTransparency = 1, ScrollBarThickness = 6, CanvasSize = UDim2.new(), AutomaticCanvasSize = Enum.AutomaticSize.Y, ZIndex = 31 })
new("UIListLayout", list, { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder })
local big = new("Frame", panel, { Position = px(14, 66), Size = px(752, 392), BackgroundColor3 = hex("2b3530"), ClipsDescendants = true, Visible = false, ZIndex = 31 }) round(big, 10)
local BK = 0.17
local bigS = new("Frame", big, { Position = px(376, 200), Size = px(0, 0), BackgroundTransparency = 1, ZIndex = 31 })
drawMap(bigS, BK, 3.2)
local bigMe = shade(new("TextLabel", bigS, { AnchorPoint = Vector2.new(0.5, 0.5), Size = px(24, 24), Text = "▲", TextSize = 20, ZIndex = 34 }))
local bigT = shade(new("TextLabel", bigS, { AnchorPoint = Vector2.new(0.5, 0.5), Size = px(26, 26), Text = "◆", TextSize = 22, TextColor3 = GOLD, ZIndex = 33 }))
do local n = 0 local names = {} for _, p in pairs(D.PLACES) do if p[6] then table.insert(names, p[6] .. " " .. p[5]) end end table.sort(names) for i, t in ipairs(names) do shade(new("TextLabel", big, { Position = px(i <= 12 and 8 or 600, 8 + ((i - 1) % 12) * 20), Size = px(150, 18), Text = t, TextSize = 13, TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 34 })) end end
local function row(h, c) return round(new("Frame", list, { Size = UDim2.new(1, -10, 0, h), BackgroundColor3 = c or CARD, ZIndex = 32, LayoutOrder = #list:GetChildren() }), 10) end
local function txt(p, t, x, y, w, h, s, c, f, props) local o = new("TextLabel", p, { Position = px(x, y), Size = px(w, h), Text = t, TextSize = s, TextColor3 = c or WHITE, Font = f or TEXT, TextXAlignment = Enum.TextXAlignment.Left, TextWrapped = true, ZIndex = 33 }) for k, v in pairs(props or {}) do o[k] = v end return o end
local function buy(p, text, c, f, x, w) return btn(p, text, c, { Position = px(x or 590, 12), Size = px(w or 138, 44), ZIndex = 33, TextSize = 19 }, f) end
local OFF = hex("3a4148")
local pick -- the car whose colours are shown
local pics = {} -- small pictures of guns and cars, made once
local function pic(id, r, build)
	local o = pics[id]
	if not o then
		o = round(new("ViewportFrame", nil, { Position = px(8, 6), Size = px(120, 66), BackgroundColor3 = hex("262d33"), Ambient = Color3.fromRGB(170, 170, 180), LightColor = Color3.fromRGB(255, 244, 225), LightDirection = Vector3.new(-1, -2, -1.4), ZIndex = 33 }), 8)
		local m = Instance.new("Model") local at, far, fov = build(m) m.Parent = o
		local c = Instance.new("Camera") c.FieldOfView, c.CFrame = fov or 30, CFrame.lookAt(at + far, at) c.Parent = o o.CurrentCamera = c pics[id] = o
	end
	o.Parent = r
end
local function gunPic(g) return function(m) local b = Instance.new("Part") b.Anchored, b.Size, b.CFrame, b.Color, b.Material = true, Vector3.new(0.35, 0.9, 0.45), CFrame.new(), hex("17181a"), Enum.Material.SmoothPlastic b.Parent = m Guns.dress(M, b, g.id, g.len, m) return Vector3.new(0, 0.4, -g.len * 0.3), Vector3.new(1, 0.25, -0.25).Unit * (2.6 + g.len * 1.6) end end
local function carPic(k) return function(m) C.build(k, nil, CFrame.new(), m, false) local L = C.LOOK[C.LIST[k].look].L return Vector3.new(0, C.LIST[k].fly and 1.4 or 0.6, 0), Vector3.new(0.86, 0.42, -0.8).Unit * (L * 2.1 + (C.LIST[k].fly and 14 or 0)) end end
H.stats = {}
local function status(id) local v = RS:GetAttribute("H_" .. id) or 0 if v == -1 then return "GOING ON", GOLD end local s = v - W:GetServerTimeNow() if s <= 0 then return "READY", GREEN end return ("%d:%02d"):format(s // 60, s % 60), GREY end
function H.draw()
	local s, t = H.me, H.tab
	if not H.shown or not s then return end
	local keep = list.CanvasPosition
	for _, o in pairs(pics) do o.Parent = nil end H.stats = {}
	for _, o in ipairs(list:GetChildren()) do if o:IsA("GuiObject") then o:Destroy() end end
	list.Visible, big.Visible = t ~= 5, t == 5
	for i, b in ipairs(tabs) do b.BackgroundColor3 = i == t and hex("8a5a12") or CARD end
	if t == 1 then
		local k, name, lo, hi = D.rank(s.rep)
		local r = row(64, hex("232a30")) txt(r, name:upper(), 16, 8, 300, 28, 25, GOLD, HEAD) txt(r, hi and ("Respect %s / %s"):format(H.nice(s.rep), H.nice(hi)) or "Top of the county", 16, 37, 300, 18, 14, GREY) txt(r, ("%d jobs done"):format(s.jobs or 0), 560, 22, 160, 20, 15, GREY, nil, { TextXAlignment = Enum.TextXAlignment.Right })
		for i, m in ipairs(D.STORY) do
			if i >= s.story - 1 and i <= s.story + 2 then
				local done, now = i < s.story, i == s.story
				r = row(now and 104 or 60, now and hex("2c2618") or nil)
				txt(r, ("%d. %s"):format(i, (done or now) and m.n or "???"), 16, 8, 420, 24, 21, done and GREY or WHITE, HEAD)
				txt(r, done and "Done ✔" or now and (m.who .. ": " .. m.call) or "First finish the job before it", 16, 33, now and 550 or 420, now and 62 or 20, 14, GREY, nil, { TextYAlignment = Enum.TextYAlignment.Top })
				if now then txt(r, "$" .. H.nice(m.pay), 590, 64, 138, 22, 19, GREEN, HEAD, { TextXAlignment = Enum.TextXAlignment.Center }) buy(r, s.busy and "GIVE UP" or "START", s.busy and OFF or s.role == "outlaw" and hex("3f8a4a") or OFF, function() if s.busy then H.send("quit") else H.send("job") H.open(nil) end end) end
			end
		end
		if s.story > #D.STORY then r = row(56, hex("2c2618")) txt(r, "THE COUNTY IS YOURS", 16, 6, 500, 24, 21, GOLD, HEAD) txt(r, "The story is done. The robberies, the odd jobs and the pinecones are not.", 16, 31, 690, 18, 14, GREY) end
		r = row(48, hex("232a30")) txt(r, "ROBBERIES", 16, 4, 300, 22, 19, GOLD, HEAD) txt(r, D.POWER, 16, 25, 710, 18, 13, GREY)
		for _, q in ipairs(D.HEISTS) do r = row(56) txt(r, q.icon, 14, 12, 36, 32, 25) txt(r, q.n, 58, 6, 400, 22, 19, WHITE, HEAD) txt(r, q.d, 58, 30, 560, 18, 14, GREY) H.stats[q.id] = txt(r, "", 600, 16, 128, 24, 18, GREEN, HEAD, { TextXAlignment = Enum.TextXAlignment.Right }) end
		for _, q in ipairs({ { "💵", "Rob a till", "Gas station, store, outfitters or the sawmill office. Two stars." }, { "🚚", "Stop the cash truck", "It drives round County Road 9. Shoot it until it stops, then take the bags." }, { "🚗", "Steal cars for Tess", "Take any car from the road and drive it into her garage." }, { "🏁", "Street race", "Starts at the gas station. Bring your fastest car." } }) do r = row(56) txt(r, q[1], 14, 12, 36, 32, 25) txt(r, q[2], 58, 6, 400, 22, 19, WHITE, HEAD) txt(r, q[3], 58, 30, 660, 18, 14, GREY) end
		r = row(48, hex("232a30")) txt(r, "ODD JOBS", 16, 4, 300, 22, 19, GOLD, HEAD) txt(r, "They never run out. Each one you finish makes the next one harder, and better paid.", 16, 25, 710, 18, 13, GREY)
		for _, q in ipairs(D.ODD) do r = row(66) txt(r, q.icon, 14, 16, 36, 32, 25) txt(r, q.n, 58, 8, 300, 22, 19, WHITE, HEAD) txt(r, q.d, 58, 34, 500, 18, 14, GREY) txt(r, "done " .. (s.odd and s.odd[q.id] or 0), 480, 10, 90, 18, 14, GREY, nil, { TextXAlignment = Enum.TextXAlignment.Right }) buy(r, "START", s.role == "outlaw" and not s.busy and hex("3f8a4a") or OFF, function() if s.busy then H.say("Finish the job you have first") else H.send("odd", q.id) H.open(nil) end end) end
		local found = 0 for i in ipairs(D.PINES) do if s.pines and s.pines[i] then found += 1 end end
		r = row(56) txt(r, "🌲", 14, 12, 36, 32, 25) txt(r, "Golden pinecones", 58, 6, 400, 22, 19, WHITE, HEAD) txt(r, "Hidden all over the county. $250 each, and a golden revolver for all of them.", 58, 30, 560, 18, 14, GREY) txt(r, found .. " / " .. #D.PINES, 600, 16, 128, 24, 18, GOLD, HEAD, { TextXAlignment = Enum.TextXAlignment.Right })
	elseif t == 2 then
		for j, q in ipairs(D.THROW) do local r = row(68) txt(r, q.icon, 40, 14, 60, 40, 34) txt(r, q.n, 140, 6, 300, 24, 20, WHITE, HEAD) txt(r, q.d, 140, 32, 330, 34, 13, GREY) txt(r, ("%d / %d"):format(s.items[q.id] or 0, D.CARRY), 490, 22, 80, 24, 19, GOLD, HEAD, { TextXAlignment = Enum.TextXAlignment.Right }) buy(r, "$" .. q.price, s.cash >= q.price and (s.items[q.id] or 0) < D.CARRY and hex("3f8a4a") or OFF, function() if (s.items[q.id] or 0) >= D.CARRY then H.say("You can't carry more") elseif s.cash >= q.price then H.send("buyThrow", j) else H.say("Not enough money in the stash") end end) end
		for _, i in ipairs(D.SHELF) do
			local g = D.GUNS[i]
			local r, own = row(78), s.guns[i]
			pic("g" .. i, r, gunPic(g))
			txt(r, g.n, 138, 6, 226, 24, 20, WHITE, HEAD) txt(r, g.d, 138, 32, 226, 40, 13, GREY, nil, { TextYAlignment = Enum.TextYAlignment.Top })
			for j, q in ipairs({ { "Power", math.min(1, g.dmg * g.many / 130) }, { "Speed", math.min(1, g.rate / 14) }, { "Reach", math.clamp(g.range / 700, 0.03, 1) } }) do txt(r, q[1], 366, 7 + (j - 1) * 18, 60, 16, 12, GREY) local b = round(new("Frame", r, { Position = px(424, 13 + (j - 1) * 18), Size = px(140, 5), BackgroundColor3 = OFF, ZIndex = 33 }), 3) round(new("Frame", b, { Size = UDim2.fromScale(q[2], 1), BackgroundColor3 = GOLD, ZIndex = 34 }), 3) end
			buy(r, own and (s.gun == i and "IN HAND" or "TAKE") or g.prize and "FIND IT" or "$" .. H.nice(g.price), own and (s.gun == i and OFF or hex("3f8a4a")) or not g.prize and s.cash >= g.price and hex("3f8a4a") or OFF, function() if own then H.send("gun", i) elseif g.prize then H.say(g.d) elseif s.cash >= g.price then H.send("buyGun", i) else H.say("Not enough money in the stash") end end)
		end
	elseif t == 3 then
		if s.role == "deputy" then local r = row(64) txt(r, "Sheriff Cruiser", 16, 8, 300, 26, 21, WHITE, HEAD) txt(r, "Brought to the road next to you", 16, 36, 400, 18, 14, GREY) buy(r, "BRING IT", hex("3f8a4a"), function() H.send("call", "cruiser") H.open(nil) end) end
		local l = { "dart" } for _, k in ipairs(C.SHOP) do table.insert(l, k) end
		for _, k in ipairs(l) do
			local q, own = C.LIST[k], s.cars[k]
			local r = row(own and pick == k and 122 or 78)
			pic("c" .. k, r, carPic(k))
			txt(r, q.n, 138, 8, 150, 24, 19, WHITE, HEAD) txt(r, q.fly and "It flies" or ("%d km/h"):format(q.top), 138, 38, 120, 18, 14, GREY)
			for j, v in ipairs({ { "Pull", q.acc / 95 }, { "Grip", (q.grip - 0.6) / 0.65 }, { "Tough", q.hp / 900 } }) do txt(r, v[1], 288, 9 + (j - 1) * 20, 50, 16, 12, GREY) local b = round(new("Frame", r, { Position = px(330, 15 + (j - 1) * 20), Size = px(100, 5), BackgroundColor3 = OFF, ZIndex = 33 }), 3) round(new("Frame", b, { Size = UDim2.fromScale(math.clamp(v[2], 0.05, 1), 1), BackgroundColor3 = GOLD, ZIndex = 34 }), 3) end
			if own then
				buy(r, "COLOUR", OFF, function() pick = pick ~= k and k or nil H.draw() end, 440, 138)
				buy(r, "BRING IT", s.role == "outlaw" and hex("3f8a4a") or OFF, function() H.send("call", k) H.open(nil) end)
				if pick == k then for i, c in ipairs(C.PAINT) do edge(btn(r, "", hex(c), { Position = px(16 + (i - 1) * 44, 82), Size = px(36, 32), ZIndex = 33 }, function() H.send("paint", k, i) end), WHITE, own == i and 0 or 0.8, 2) end txt(r, "$100 each", 560, 88, 160, 20, 14, GREY) end
			else buy(r, "$" .. H.nice(q.price), s.cash >= q.price and hex("3f8a4a") or OFF, function() if s.cash >= q.price then H.send("buyCar", k) H.open(nil) else H.say("Not enough money in the stash") end end) end
		end
	elseif t == 4 then
		for _, q in ipairs(D.TUNE) do local l = s.up[q.id] or 0 local c, r = D.cost(q, l), row(68) txt(r, q.n, 16, 8, 300, 24, 21, WHITE, HEAD) txt(r, q.d, 16, 36, 400, 18, 14, GREY) for i = 1, q.max do round(new("Frame", r, { Position = px(420 + (i - 1) * 26, 28), Size = px(20, 10), BackgroundColor3 = i <= l and GOLD or OFF, ZIndex = 33 }), 3) end buy(r, l >= q.max and "FULL" or "$" .. H.nice(c), l < q.max and s.cash >= c and hex("3f8a4a") or OFF, function() if l < q.max then if s.cash >= c then H.send("tune", q.id) else H.say("Not enough money in the stash") end end end) end
	elseif t == 6 then
		local r = row(84) txt(r, "WHICH SIDE ARE YOU ON?", 16, 8, 400, 24, 20, GOLD, HEAD) txt(r, "Deputies get a cruiser, answer calls and arrest wanted players. Outlaws do everything else.", 16, 34, 420, 40, 14, GREY)
		buy(r, "OUTLAW", s.role == "outlaw" and hex("8a5a12") or OFF, function() H.send("role", "outlaw") H.open(nil) end, 446) buy(r, "DEPUTY", s.role == "deputy" and hex("2f5a8f") or OFF, function() H.send("role", "deputy") H.open(nil) end)
		r = row(68) txt(r, "SECRET CODE", 16, 22, 200, 24, 20, WHITE, HEAD) local box = round(new("TextBox", r, { Position = px(220, 12), Size = px(350, 44), BackgroundColor3 = INK, Font = TEXT, TextSize = 18, TextColor3 = WHITE, PlaceholderText = "type it here", Text = "", ClearTextOnFocus = false, ZIndex = 33 }), 8) buy(r, "USE", hex("3f8a4a"), function() H.send("code", box.Text) end)
		for _, q in ipairs({ { "Money", "What you carry can be lost: half of it when you go down or get arrested. Money in a stash 🏠 is always safe." }, { "Police", "Get out of their sight and stay away until the stars are gone. Arrested? Wait 45 seconds, or break out." }, { "Shooting", "Shots land at once. Stand still and aim for tight shots. Jumping makes you miss." }, { "Keys", "WASD, mouse, E use, F car, R reload, 1-9 guns, Q next gun, G throw, T what to throw, Space drift, Shift nitro, M phone, H flip the car" }, { "Flying", "W and S lean, A and D turn, Space up, Shift down. On a phone: the stick, UP and DOWN. Land softly." } }) do r = row(62) txt(r, q[1], 16, 8, 160, 24, 19, GOLD, HEAD) txt(r, q[2], 130, 8, 590, 46, 14, hex("d8d4c8")) end
	end
	list.CanvasPosition = keep
end
function H.open(i) local was = H.shown H.shown = i ~= nil panel.Visible = H.shown if i then if i ~= H.tab then list.CanvasPosition = Vector2.zero end H.tab = i if not was then X.snd("button", 1.2, 0.4) end H.draw() end end
map.Activated:Connect(function() H.open(5) end)
---------------------------------------------------------------- news from the server
local function jobButton() local s = H.me if not s then return end local m = D.STORY[s.story] jobB.Visible = not H.task and not s.jail and s.role == "outlaw" and m ~= nil and s.stars == 0 if m then jobB.Text = (H.lost and "TRY AGAIN: " or "NEXT JOB: ") .. m.n:upper() .. "  ▶" end end
function H.on.me(s)
	local was = H.me H.me = s
	cashL.Text, carryL.Text = "$" .. H.nice(s.cash), s.carry > 0 and "+$" .. H.nice(s.carry) .. " on you" or ""
	starL.Text = s.role == "deputy" and "🛡️ DEPUTY" or s.stars > 0 and string.rep("★", s.stars) .. string.rep("☆", 5 - s.stars) or "" starL.TextColor3 = s.stars > 0 and hex("ffd24a") or hex("8fb8ff")
	local _, name, lo, hi = D.rank(s.rep) rankL.Text = name rankF.Size = UDim2.fromScale(hi and math.clamp((s.rep - lo) / (hi - lo), 0, 1) or 1, 1)
	H.jailTill = s.jail and s.jail < 1000 and os.clock() + s.jail or nil
	jobButton() H.draw()
	if not was and not s.seen then H.send("seen") task.delay(4, function() H.big("BLACKPINE", D.HOW, GOLD, 7) end) end
end
function H.on.task(t) H.task = t H.till = t and t.left and os.clock() + t.left or nil card.Visible = t ~= nil if t then H.lost = nil taskN.Text, taskT.Text = t.n:upper(), (t.icon and t.icon .. " " or "") .. t.text end jobButton() end
function H.on.talk(t) H.talk(t) end
function H.on.say(t) H.say(t) X.snd("ping", 1.4, 0.2) end
function H.on.big(a, b) H.big(a, b, GOLD) X.tune({ 1, 1.25, 1.5 }) end
function H.on.cash(n) H.say("+$" .. H.nice(n), 1.6) X.snd("ping", 1.8, 0.3) X.snd("ping", 2.2, 0.3) end
function H.on.rank(n) task.delay(3, function() H.big("NEW RANK: " .. n:upper(), "The county is starting to know you", GOLD, 3.5) X.tune({ 1, 1.25, 1.5, 2 }) end) end
function H.on.stars(n) if n > 0 then H.say(({ "★ The sheriff wants a word with you", "★★ They will shoot now", "★★★ The whole department is out", "★★★★ Tactical units on the way", "★★★★★ Everybody with a badge wants you" })[n]) X.snd("ping", 0.7, 0.4) else H.say("You lost them") X.tune({ 1.5, 1.2 }) end end
function H.on.done(n, cash, rep, line) H.big("JOB DONE", ("%s  ·  +$%s  ·  +%d respect"):format(n, H.nice(cash), rep), GREEN, 4.5) X.tune({ 1, 1.25, 1.5, 2 }) if line then task.delay(1.5, function() H.talk(line) end) end end
function H.on.failed(n, why, near) H.lost = true H.big("JOB FAILED", why .. (near and "  ·  You go on from the last checkpoint" or ""), RED, 3.5) X.tune({ 0.9, 0.7, 0.5 }) end
function H.on.busted(lost, story) H.big("BUSTED", story and "" or lost > 0 and "They took $" .. H.nice(lost) .. " of what you carried" or "Nothing on you, nothing lost", hex("6aa0ff"), 3.5) X.tune({ 0.8, 0.6 }) end
function H.on.dead(lost) H.big("DOWN", lost > 0 and "You dropped $" .. H.nice(lost) or "Back in a moment", RED, 2.5) end
function H.on.bought(n) H.say(n .. " is yours") X.tune({ 1.2, 1.6, 2 }) end
function H.on.gate() X.tune({ 1.4, 1.9 }) end
function H.on.got() X.tune({ 1.3, 1.7 }) end
function H.on.count() for i = 0, 3 do task.delay(i, function() H.big(i < 3 and tostring(3 - i) or "GO!", nil, i < 3 and WHITE or GREEN, 0.8) X.snd("ping", i < 3 and 1 or 2, 0.5) end) end end
function H.on.open(k) H.open(({ guns = 2, cars = 3, tune = 4 })[k]) end
function H.on.timer(t, n) H.drill = { t, os.clock() + n } end
---------------------------------------------------------------- every frame, and slower things
function H.tick(at, yaw, hp, others)
	local ox, oy = 88 - at.X * K, 75 - at.Z * K
	sheet.Position = px(ox, oy) arrow.Rotation = -math.deg(yaw)
	hpFill.Size = UDim2.fromScale(hp, 1) hpFill.BackgroundColor3 = hp < 0.35 and RED or GREEN
	local low = hp < 0.4 and 0.4 + hp or 1 if math.abs(low - H.low) > 0.03 then H.low = low glow(red[1].BackgroundTransparency, 0.5) end
	local n = 0
	local t = H.task
	if t and t.mark then n += 1 dot(n, ox + t.mark.X * K, oy + t.mark.Z * K, GOLD, 13, true) end
	for _, q in ipairs(others) do n += 1 dot(n, ox + q[1].X * K, oy + q[1].Z * K, q[2], q[3] or 8, q[4], q[5]) end
	for i = n + 1, #dots do dots[i].Visible = false end
	if H.shown and H.tab == 5 then bigMe.Position, bigMe.Rotation = px(at.X * BK, at.Z * BK), -math.deg(yaw) bigT.Visible = t ~= nil and t.mark ~= nil if bigT.Visible then bigT.Position = px(t.mark.X * BK, t.mark.Z * BK) end end
	local now = os.clock()
	local r = ""
	if t then if H.till then local s = math.max(0, H.till - now) r = ("%d:%02d"):format(s // 60, s % 60) elseif t.need and t.need > 1 then r = t.k == "hunt" and t.have .. "%" or t.have .. " / " .. t.need end end
	taskR.Text = r
	if H.shown and H.tab == 1 then for id, l in pairs(H.stats) do local a, b = status(id) l.Text, l.TextColor3 = a, b end end
	if H.jailTill then H.say(("In prison for %d more seconds. Or find a way out..."):format(math.max(0, H.jailTill - now)), 0.4) elseif H.drill then local s = H.drill[2] - now if s > 0 then H.say(("%s: %d seconds"):format(H.drill[1], math.ceil(s)), 0.4) else H.drill = nil end end
end
function H.where(at) -- the name of where you are
	local best, bd = nil, 1e9
	for _, p in pairs(D.PLACES) do if p[5] then local d = math.sqrt((p[1] - at.X) ^ 2 + (p[2] - at.Z) ^ 2) - p[4] if d < bd then best, bd = p[5], d end end end
	if bd > 45 then local d, r = D.near(at.X, at.Z) best = math.abs(at.X) < 290 and at.Z > 520 and at.Z < 780 and "Blackpine" or d < 60 and r.n or "The Woods" end
	place.Text = best
end
fit()
return H

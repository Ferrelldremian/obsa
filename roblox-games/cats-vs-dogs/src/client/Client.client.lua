-- Cats vs Dogs: everything you see and touch. Menus, the match screen, controls, camera and effects.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")
local StarterGui = game:GetService("StarterGui")
local TweenService = game:GetService("TweenService")
local Lighting = game:GetService("Lighting")
local SoundService = game:GetService("SoundService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Shared = ReplicatedStorage:WaitForChild("Shared")
local Data = require(Shared:WaitForChild("Data"))
local Maps = require(Shared:WaitForChild("Maps"))
local Kit = require(Shared:WaitForChild("Kit"))
local remote = ReplicatedStorage:WaitForChild("Duel")
local me, cam, hex, rnd = Players.LocalPlayer, workspace.CurrentCamera, Kit.hex, math.random
local function now() return workspace:GetServerTimeNow() end
local function send(...) remote:FireServer(...) end
local st = Data.fresh()
local G = { yaw = 0, pitch = -0.12, slots = { "", "", "" }, cur = 0, ammo = { 0, 0, 0 }, reload = 0, next = 0, dash = 0, kickT = 0, dashT = 0, shake = 0, T = 0, zoom = 0 }
local m, side -- the match we're in, and which side we are
local fx = Instance.new("Folder")
fx.Name = "Effects"
fx.Parent = workspace

---------------------------------------------------------------- sounds (all come with Roblox)
local SND = { ping = "electronicpingshort.wav", click = "clickfast.wav", button = "button.wav", whoosh = "swordslash.wav", launch = "swordlunge.wav", thud = "collide.wav", snap = "snap.mp3" }
local pool = {}
local function snd(name, speed, vol, after)
	local function go()
		local list = pool[name] or { i = 0 }
		pool[name] = list
		list.i = list.i % 5 + 1
		local s = list[list.i]
		if not s then s = Instance.new("Sound") s.SoundId = "rbxasset://sounds/" .. SND[name] s.Parent = SoundService list[list.i] = s end
		s.PlaybackSpeed, s.Volume = speed or 1, vol or 0.4
		s:Play()
	end
	if after then task.delay(after, go) else go() end
end
local function tune(notes) for i, n in ipairs(notes) do snd("ping", n, 0.35, (i - 1) * 0.09) end end

---------------------------------------------------------------- building the screen
local FONT, BOLD = Enum.Font.FredokaOne, Enum.Font.GothamBold
local INK, CARD, HOT, GREEN, WHITE, RED = hex("231a3a"), hex("33285a"), hex("ffb52e"), hex("3fcf74"), Color3.new(1, 1, 1), hex("ff4b5f")
local CAT, DOG = hex("ff7aa8"), hex("4b8dff")
local LEFT = Enum.TextXAlignment.Left
local function pos(x, y) return UDim2.fromOffset(x, y) end
-- every word is TextScaled with padding, so it always fits its box. H is the height of the box, TextSize the size we aim for
local function new(class, parent, props)
	local o = Instance.new(class)
	props = props or {}
	local words = o:IsA("TextLabel") or o:IsA("TextButton")
	if o:IsA("GuiObject") then o.BorderSizePixel = 0 o.BackgroundColor3 = INK end
	if words then o.Font, o.TextColor3, o.Text, o.TextScaled, o.TextWrapped = FONT, WHITE, "", true, true end
	if o:IsA("TextLabel") then o.BackgroundTransparency = 1 end
	for k, v in pairs(props) do if k ~= "TextSize" and k ~= "H" and k ~= "Lines" then o[k] = v end end
	o.Parent = parent
	if words and (o:IsA("TextLabel") or o.Text ~= "") then
		local h = props.H or o.Size.Y.Offset
		local v = h > 0 and math.clamp((1 - (props.TextSize or 18) * 1.18 * (props.Lines or 1) / h) / 2, 0, 0.42) or 0
		if props.Lines then local c = Instance.new("UITextSizeConstraint") c.MaxTextSize = props.TextSize c.Parent = o end
		local s = o.BackgroundTransparency < 1 and 0.07 or 0.005
		local q = Instance.new("UIPadding")
		q.PaddingTop, q.PaddingBottom, q.PaddingLeft, q.PaddingRight = UDim.new(v, 0), UDim.new(v, 0), UDim.new(s, 0), UDim.new(s, 0)
		q.Parent = o
	end
	if o:IsA("TextButton") and o.BackgroundTransparency < 1 then local q = Instance.new("UIGradient") q.Color, q.Rotation = ColorSequence.new(WHITE, Color3.new(0.78, 0.76, 0.84)), 90 q.Parent = o end
	return o
end
local function round(o, r) new("UICorner", o, { CornerRadius = UDim.new(0, r or 14) }) return o end
local function edge(o, c, t, th) new("UIStroke", o, { Color = c or WHITE, Transparency = t or 0.8, Thickness = th or 2, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }) return o end
local function outline(o, th) new("UIStroke", o, { Color = Color3.new(0, 0, 0), Transparency = 0.3, Thickness = th or 2 }) return o end
local gui = new("ScreenGui", me:WaitForChild("PlayerGui"), { Name = "Duel", ResetOnSpawn = false, ZIndexBehavior = Enum.ZIndexBehavior.Sibling, DisplayOrder = 5 })
local under = new("ScreenGui", me.PlayerGui, { Name = "Aim", ResetOnSpawn = false, IgnoreGuiInset = true, DisplayOrder = 1 })
local U, scales = {}, {}
local function scaled(o) table.insert(scales, new("UIScale", o)) return o end
local function tap(b, f, quiet) b.Activated:Connect(function() if not quiet then snd("click", 1, 0.5) end f() end) return b end
local function btn(parent, text, c, props, f, size)
	props.Text, props.BackgroundColor3, props.TextSize = text, c, size or 22
	local b = round(new("TextButton", parent, props), 12)
	if f then tap(b, f) end
	return b
end
local function label(parent, text, x, y, w, h, size, props)
	props = props or {}
	props.Position, props.Size, props.Text, props.TextSize = props.Position or pos(x, y), props.Size or pos(w, h), text, size
	return new("TextLabel", parent, props)
end
-- a little 3D picture of a weapon or a pet
local function picture(parent, props, list, far, turn, paint)
	local v = new("ViewportFrame", parent, props)
	v.BackgroundTransparency = 1
	v.Ambient, v.LightColor, v.LightDirection = Color3.new(0.75, 0.72, 0.8), WHITE, Vector3.new(-0.6, -1, -0.7)
	local model = Kit.static(list, CFrame.new(), 1, v)
	local lo, hi = Vector3.new(1e3, 1e3, 1e3), Vector3.new(-1e3, -1e3, -1e3)
	for _, p in ipairs(model:GetDescendants()) do if p:IsA("BasePart") then
		local q, z, a, b, d = p.Position, p.Size / 2, p.CFrame.RightVector, p.CFrame.UpVector, p.CFrame.LookVector
		local s = Vector3.new(math.abs(a.X) * z.X + math.abs(b.X) * z.Y + math.abs(d.X) * z.Z, math.abs(a.Y) * z.X + math.abs(b.Y) * z.Y + math.abs(d.Y) * z.Z, math.abs(a.Z) * z.X + math.abs(b.Z) * z.Y + math.abs(d.Z) * z.Z)
		lo = Vector3.new(math.min(lo.X, q.X - s.X), math.min(lo.Y, q.Y - s.Y), math.min(lo.Z, q.Z - s.Z)) hi = Vector3.new(math.max(hi.X, q.X + s.X), math.max(hi.Y, q.Y + s.Y), math.max(hi.Z, q.Z + s.Z))
		if paint and p.Material ~= Enum.Material.Neon then p.Color = p.Color:Lerp(paint, 0.6) end
	end end
	local mid, big = (lo + hi) / 2, (hi - lo).Magnitude
	local c = Instance.new("Camera")
	c.FieldOfView = 30
	c.CFrame = CFrame.lookAt(mid + (turn or Vector3.new(1, 0.45, -0.35)).Unit * big * (far or 1.75), mid)
	c.Parent = v
	v.CurrentCamera = c
	return v
end
local PAWS = { { "s", 0, 0, 0, 2, 1.7, 1, "ff8ac4" }, { "s", -0.95, 1.1, 0, 0.8, 1, 0.8, "ff8ac4" }, { "s", -0.32, 1.55, 0, 0.8, 1, 0.8, "ff8ac4" }, { "s", 0.32, 1.55, 0, 0.8, 1, 0.8, "ff8ac4" }, { "s", 0.95, 1.1, 0, 0.8, 1, 0.8, "ff8ac4" } }
local function gunPic(parent, props, id, paint)
	local w = Data.WEAPON[id]
	if #w.m == 0 then return picture(parent, props, PAWS, 1.75, Vector3.new(0, 0, -1)) end
	return picture(parent, props, w.m, 1.95, id == "bow" and Vector3.new(1, 0.1, -0.2) or id == "disc" and Vector3.new(0.4, 1, -0.6) or Vector3.new(1, 0.42, -0.3), paint)
end
local function paintOf(id) local c = Data.PAINT[Data.paintOf(st.kos[id])][3] return c and hex(c) end
local function petList(p)
	local l = Data.body(p)
	for _, q in ipairs(Data.head(p)) do local e = table.clone(q) e[3] += 3.95 e[4] -= 0.2 table.insert(l, e) end
	for _, q in ipairs(Data.tail(p)) do local e = table.clone(q) e[3] += 1.3 e[4] += 0.85 table.insert(l, e) end
	return l
end

---------------------------------------------------------------- the lobby screen
U.top = scaled(new("Frame", gui, { Position = pos(10, 8), Size = pos(280, 44), BackgroundTransparency = 1 }))
local function chip(x, w, c) local f = edge(round(new("Frame", U.top, { Position = pos(x, 0), Size = pos(w, 40), BackgroundTransparency = 0.12 }), 20)) round(new("Frame", f, { Position = pos(8, 8), Size = pos(24, 24), BackgroundColor3 = c }), 12) return label(f, "0", 38, 4, w - 46, 32, 22, { TextXAlignment = LEFT }) end
U.coins = chip(0, 118, hex("ffcf3f"))
U.wins = chip(126, 140, hex("ff7aa8"))
-- your rank, and how far to the next one
do
	local f = edge(round(new("TextButton", U.top, { Position = pos(0, 46), Size = pos(266, 34), BackgroundTransparency = 0.12 }), 17))
	U.rankDot = round(new("Frame", f, { Position = pos(8, 7), Size = pos(20, 20) }), 10)
	U.rankT = label(f, "", 36, 2, 120, 30, 18, { TextXAlignment = LEFT })
	U.rankN = label(f, "", 156, 3, 100, 16, 12, { Font = BOLD, TextXAlignment = Enum.TextXAlignment.Right })
	local t = round(new("Frame", f, { Position = pos(156, 21), Size = pos(100, 7), BackgroundColor3 = WHITE, BackgroundTransparency = 0.8 }), 4)
	U.rankB = round(new("Frame", t, { Size = UDim2.fromScale(0, 1) }), 4)
	U.rankF = f
end
U.home = scaled(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -10), Size = pos(400, 122), BackgroundTransparency = 1 }))
U.wait = scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -10), Size = pos(390, 116), BackgroundTransparency = 0.06, Visible = false }), 18), HOT, 0.2, 3))
U.waitT = label(U.wait, "", 14, 8, 362, 28, 22)
U.waitS = label(U.wait, "", 14, 36, 362, 22, 16, { Font = BOLD, TextColor3 = hex("ffe3a1") })
btn(U.wait, "PLAY A BOT NOW", GREEN, { Position = pos(14, 64), Size = pos(226, 42) }, function() send("bot") end, 20)
btn(U.wait, "CANCEL", hex("6d5f94"), { Position = pos(248, 64), Size = pos(128, 42) }, function() send("cancel") end, 20)
local open
tap(U.rankF, function() open("stats") end)
btn(U.home, "PLAY", HOT, { Position = pos(70, 0), Size = pos(260, 62) }, function() open("modes") end, 40)
btn(U.home, "INVENTORY", hex("7d5cff"), { Position = pos(0, 72), Size = pos(128, 46) }, function() open("guns") end, 19)
btn(U.home, "PETS", hex("ff6fa0"), { Position = pos(136, 72), Size = pos(128, 46) }, function() open("pets") end, 19)
btn(U.home, "FRIENDS", hex("3a8bff"), { Position = pos(272, 72), Size = pos(128, 46) }, function() open("people") end, 19)
-- a short message
U.say = scaled(edge(round(new("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 74), Size = pos(420, 42), BackgroundTransparency = 0.08, TextSize = 20, ZIndex = 40, Visible = false }), 14), HOT, 0.3))
local sayN = 0
local function say(t, secs) sayN += 1 local n = sayN U.say.Text, U.say.Visible = t, true task.delay(secs or 2.6, function() if n == sayN then U.say.Visible = false end end) end
-- somebody asks you to play
U.ask = scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 62), Size = pos(380, 112), Visible = false, ZIndex = 45 }), 18), HOT, 0.1, 3))
U.askT = label(U.ask, "", 12, 8, 356, 46, 20)
btn(U.ask, "PLAY", GREEN, { Position = pos(12, 60), Size = pos(226, 42) }, function() U.ask.Visible = false send("accept", true) end)
btn(U.ask, "NOT NOW", hex("6d5f94"), { Position = pos(246, 60), Size = pos(122, 42) }, function() U.ask.Visible = false send("accept", false) end, 18)

---------------------------------------------------------------- the big window: modes, inventory, pets, friends
U.win = scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = pos(780, 318), Visible = false, ZIndex = 20 }), 20), WHITE, 0.75, 3))
local tall = false -- a phone held upright
local page, sel, picking = nil, "yarn", nil
local TABS = { { "modes", "PLAY", "ffb52e" }, { "guns", "WEAPONS", "7d5cff" }, { "pets", "PETS", "ff6fa0" }, { "stats", "QUESTS", "3fcf74" }, { "people", "FRIENDS", "3a8bff" } }
local function body(cell, pad, list) -- a scrolling list or grid under the tabs
	local w, h = U.win.Size.X.Offset, U.win.Size.Y.Offset
	local x, y = list and list.x or 12, list and list.y or 58
	local s = new("ScrollingFrame", U.win, { Position = pos(x, y), Size = pos(w - x - 8, h - y - 10), BackgroundTransparency = 1, ScrollBarThickness = 5, CanvasSize = UDim2.new(), AutomaticCanvasSize = Enum.AutomaticSize.Y, ScrollingDirection = Enum.ScrollingDirection.Y, ZIndex = 21 })
	new("UIGridLayout", s, { CellSize = pos(cell[1], cell[2]), CellPadding = pos(pad or 8, pad or 8), SortOrder = Enum.SortOrder.LayoutOrder })
	return s
end
local PAGE = {}
local function draw()
	for _, c in ipairs(U.win:GetChildren()) do if c:IsA("GuiObject") then c:Destroy() end end
	U.win.Size = tall and pos(386, 620) or pos(780, 318)
	local w = U.win.Size.X.Offset
	local each = (w - 62) / #TABS
	for i, t in ipairs(TABS) do btn(U.win, t[2], page == t[1] and hex(t[3]) or CARD, { Position = pos(10 + (i - 1) * each, 9), Size = pos(each - 5, 40) }, function() open(t[1]) end, tall and 15 or 19) end
	btn(U.win, "X", RED, { Position = pos(w - 50, 9), Size = pos(40, 40) }, function() open(nil) end, 24)
	PAGE[page]()
end
function open(p) if m and p then return end page, picking = p, p == "guns" and picking or nil U.win.Visible = p ~= nil U.home.Visible, U.top.Visible = p == nil and not U.wait.Visible and m == nil, p == nil and m == nil if p then draw() end end
function PAGE.modes()
	local s = body(tall and { 358, 84 } or { 248, 88 })
	local function card(i, id, name, words, c, icon)
		local b = tap(edge(round(new("TextButton", s, { LayoutOrder = i, BackgroundColor3 = c }), 14), WHITE, 0.7), function() open(nil) send("queue", id) end)
		round(new("Frame", b, { Position = pos(6, 8), Size = pos(70, tall and 68 or 72), BackgroundColor3 = WHITE, BackgroundTransparency = 0.78 }), 12)
		gunPic(b, { Position = pos(6, 8), Size = pos(70, tall and 68 or 72) }, icon)
		local tw = (tall and 358 or 248) - 88
		label(b, name, 82, 8, tw, 26, 22, { TextXAlignment = LEFT })
		label(b, words, 82, 36, tw, 42, 14, { Lines = 3, TextXAlignment = LEFT, TextYAlignment = Enum.TextYAlignment.Top, Font = BOLD })
	end
	card(0, "any", "ANY MODE", "Fastest way to find a player.", hex("3fae5f"), "paws")
	for i, q in ipairs(Data.MODES) do card(i, q.id, q.n, q.d, hex(q.c):Lerp(Color3.new(0.1, 0.06, 0.2), 0.28), q.icon) end
end
local function stat(parent, y, w, name, v)
	label(parent, name, 10, y, 74, 16, 13, { Font = BOLD, TextXAlignment = LEFT })
	local t = round(new("Frame", parent, { Position = pos(86, y + 4), Size = pos(w - 98, 8), BackgroundColor3 = WHITE, BackgroundTransparency = 0.8 }), 4)
	round(new("Frame", t, { Size = UDim2.fromScale(math.clamp(v, 0.04, 1), 1), BackgroundColor3 = HOT }), 4)
end
function PAGE.guns()
	local W = tall and 362 or 262
	local info = round(new("Frame", U.win, { Position = pos(12, 58), Size = pos(W, tall and 226 or 250), BackgroundColor3 = CARD, ZIndex = 21 }), 14)
	local w, kos = Data.WEAPON[sel], st.kos[sel] or 0
	local tier, lv = Data.RARE[w.t], Data.paintOf(kos)
	gunPic(info, { Position = pos(8, 26), Size = pos(96, 62) }, sel, paintOf(sel))
	label(info, w.n, 10, 4, W - 20, 25, 21, { TextXAlignment = LEFT })
	label(info, tier[1], 110, 30, W - 120, 18, 14, { TextXAlignment = LEFT, TextColor3 = hex(tier[2]) })
	label(info, w.d, 110, 48, W - 120, 36, 14, { Lines = 2, TextXAlignment = LEFT, Font = BOLD, TextYAlignment = Enum.TextYAlignment.Top })
	stat(info, 90, W, "DAMAGE", w.dmg * (w.pellets or 1) / 58) stat(info, 107, W, "SPEED", math.clamp(0.13 / w.rate, 0, 1)) stat(info, 124, W, "REACH", w.kind == "melee" and w.range / 60 or w.life and 0.35 or math.min(1, (w.range or w.speed) / 215)) stat(info, 141, W, "PUSH", w.knock / 78)
	local nx = Data.PAINT[lv + 1]
	label(info, nx and ("%d KOs.  %s paint at %d"):format(kos, nx[2], nx[1]) or ("%d KOs.  Galaxy paint, the best!"):format(kos), 10, 160, W - 20, 18, 14, { Font = BOLD, TextXAlignment = LEFT, TextColor3 = hex("ffe3a1") })
	-- your three weapons for the My Loadout mode
	label(info, picking and "Tap the one to swap out" or "MY LOADOUT", 10, 181, (W - 20) * (tall and 0.4 or 1), tall and 36 or 16, 13, { Font = BOLD, TextXAlignment = LEFT })
	for i = 1, 3 do
		local bw = tall and 66 or (W - 28) / 3
		local id = st.load[i]
		local b = round(new("TextButton", info, { Position = tall and pos(150 + (i - 1) * 70, 180) or pos(10 + (i - 1) * (bw + 4), 199), Size = pos(bw, tall and 40 or 44), BackgroundColor3 = picking and GREEN or hex("4a3c7c") }), 10)
		gunPic(b, { Size = UDim2.fromScale(1, 1) }, id, paintOf(id))
		tap(b, function()
			local l = table.clone(st.load)
			local same = table.find(l, sel)
			if same then l[same] = l[i] end
			l[i] = sel
			if not Data.goodLoad(l) then say("Only one EPIC weapon in a loadout") return end
			st.load = l picking = nil send("load", l) snd("snap", 1.2) draw()
		end, true)
	end
	local s = body(tall and { 114, 92 } or { 112, 92 }, 6, tall and { x = 12, y = 292 } or { x = 284, y = 58 })
	for i, q in ipairs(Data.WEAPONS) do if q.t > 0 then
		local on = q.id == sel
		local b = tap(edge(round(new("TextButton", s, { LayoutOrder = q.t * 100 + i, BackgroundColor3 = on and hex("6a56b8") or CARD }), 12), hex(Data.RARE[q.t][2]), on and 0 or 0.45, on and 3 or 2), function() sel, picking = q.id, true draw() end)
		gunPic(b, { Position = pos(8, 4), Size = pos(98, 56) }, q.id, paintOf(q.id))
		label(b, q.n, 4, 62, tall and 106 or 104, 22, 15)
	end end
end
function PAGE.pets()
	label(U.win, "You have " .. st.coins .. " coins. Pets only change how you look, so every fight is fair", 14, 52, U.win.Size.X.Offset - 28, 20, 15, { Font = BOLD, TextColor3 = hex("ffe3a1"), ZIndex = 21 })
	local s = body(tall and { 114, 150 } or { 144, 116 }, 6, { x = 12, y = 76 })
	local cw = tall and 114 or 144
	for i, p in ipairs(Data.PETS) do
		local own, worn = st.pets[p.id], st.cat == p.id or st.dog == p.id
		local f = edge(round(new("Frame", s, { LayoutOrder = i, BackgroundColor3 = CARD }), 12), p.side == 1 and CAT or DOG, worn and 0 or 0.6, worn and 3 or 2)
		picture(f, { Position = pos(4, 2), Size = pos(tall and 106 or 66, tall and 78 or 76) }, petList(p), 1.75, Vector3.new(0.45, 0.2, -1))
		label(f, p.n, tall and 4 or 70, tall and 80 or 8, tall and 106 or 70, 24, 17)
		if not tall then label(f, p.d, 70, 32, 70, 46, 12, { Lines = 3, Font = BOLD }) end
		btn(f, worn and "WEARING" or own and "WEAR" or p.price .. " COINS", worn and hex("5b4d86") or own and GREEN or st.coins >= p.price and HOT or hex("5b4d86"), { Position = pos(6, tall and 110 or 80), Size = pos(cw - 12, 30) }, function()
			if worn then return end
			if not own and st.coins < p.price then say(("%d more coins needed. Play to earn them!"):format(p.price - st.coins)) return end
			send("pet", p.id) tune({ 1, 1.3, 1.6 })
		end, 16)
	end
end
function PAGE.stats()
	local s = body(tall and { 176, 58 } or { 184, 58 })
	local kos = 0 for _, n in pairs(st.kos) do kos += n end
	local function box(i, a, b, c) local f = round(new("Frame", s, { LayoutOrder = i, BackgroundColor3 = c or CARD }), 12) label(f, a, 8, 5, 160, 20, 14, { Font = BOLD, TextColor3 = hex("d9cfff") }) label(f, tostring(b), 8, 24, 160, 30, 25) end
	local today = Data.today(st.day)
	for i, q in ipairs(today) do
		local n = math.min(st.q[i] or 0, q[2])
		local f = round(new("Frame", s, { LayoutOrder = i - 9, BackgroundColor3 = n >= q[2] and hex("2f9a58") or hex("a8661f") }), 12)
		label(f, q[3], 8, 3, tall and 160 or 168, 30, 14, { Lines = 2, Font = BOLD, TextColor3 = WHITE })
		label(f, n >= q[2] and "DONE!" or n .. " / " .. q[2] .. "   +" .. q[4], 8, 33, tall and 160 or 168, 21, 19)
	end
	for i, q in ipairs({ { "WINS", st.wins }, { "MATCHES", st.games }, { "KOs", kos }, { "WIN STREAK", st.streak }, { "BEST STREAK", st.best }, { "WIN RATE", st.games > 0 and math.floor(st.wins / st.games * 100 + 0.5) .. "%" or "-" } }) do box(i, q[1], q[2], hex("5a46a0")) end
	for i, q in ipairs(Data.MODES) do box(10 + i, q.n .. " wins", st.mw[q.id] or 0) end
end
local askMode = "any"
function PAGE.people()
	local w = U.win.Size.X.Offset
	label(U.win, "Pick a mode, then ask someone in this server to play", 14, 54, w - 28, 22, 16, { Font = BOLD, ZIndex = 21 })
	local row = new("ScrollingFrame", U.win, { Position = pos(12, 80), Size = pos(w - 24, 44), BackgroundTransparency = 1, ScrollBarThickness = 3, CanvasSize = UDim2.new(), AutomaticCanvasSize = Enum.AutomaticSize.X, ScrollingDirection = Enum.ScrollingDirection.X, ZIndex = 21 })
	new("UIGridLayout", row, { CellSize = pos(112, 36), CellPadding = pos(6, 0), FillDirection = Enum.FillDirection.Vertical, SortOrder = Enum.SortOrder.LayoutOrder })
	local function one(i, id, n) btn(row, n, askMode == id and HOT or CARD, { LayoutOrder = i, Size = pos(112, 36) }, function() askMode = id draw() end, 15) end
	one(0, "any", "Any mode") for i, q in ipairs(Data.MODES) do one(i, q.id, q.n) end
	local s, n = body({ tall and 358 or 370, 50 }, 8, { x = 12, y = 132 }), 0
	for _, p in ipairs(Players:GetPlayers()) do if p ~= me then
		n += 1
		local f = round(new("Frame", s, { LayoutOrder = n, BackgroundColor3 = CARD }), 12)
		label(f, p.DisplayName, 12, 8, 220, 34, 20, { TextXAlignment = LEFT })
		btn(f, "ASK", GREEN, { Position = pos((tall and 358 or 370) - 102, 7), Size = pos(94, 36) }, function() send("invite", p.UserId, askMode) end, 18)
	end end
	if n == 0 then label(U.win, "Nobody else is here yet. Press PLAY and a bot will fight you until somebody joins.", 40, 170, w - 80, 60, 20, { Lines = 2, ZIndex = 21 }) end
end

---------------------------------------------------------------- the match screen
U.hud = scaled(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 6), Size = pos(560, 66), BackgroundTransparency = 1, Visible = false }))
U.bar, U.barT, U.nameT, U.score = {}, {}, {}, {}
local mid = edge(round(new("Frame", U.hud, { Position = pos(220, 0), Size = pos(120, 60), BackgroundTransparency = 0.08 }), 14), HOT, 0.4)
U.modeT = label(mid, "", 6, 2, 108, 20, 14, { TextColor3 = hex("ffe3a1") })
for i = 1, 2 do U.score[i] = label(mid, "0", i == 1 and 6 or 78, 20, 36, 36, 30, { TextColor3 = i == 1 and CAT or DOG }) end
U.time = label(mid, "", 40, 26, 40, 26, 18)
for i = 1, 2 do
	local f = edge(round(new("Frame", U.hud, { Position = pos(i == 1 and 0 or 346, 0), Size = pos(214, 48), BackgroundTransparency = 0.15 }), 14), i == 1 and CAT or DOG, 0.2)
	U.nameT[i] = label(f, "", 10, 2, 194, 20, 15, { TextXAlignment = i == 1 and LEFT or Enum.TextXAlignment.Right })
	local t = round(new("Frame", f, { Position = pos(8, 23), Size = pos(198, 18), BackgroundColor3 = WHITE, BackgroundTransparency = 0.82 }), 9)
	U.bar[i] = round(new("Frame", t, { AnchorPoint = Vector2.new(i == 1 and 0 or 1, 0), Position = UDim2.fromScale(i == 1 and 0 or 1, 0), Size = UDim2.fromScale(1, 1), BackgroundColor3 = i == 1 and CAT or DOG }), 9)
	U.barT[i] = outline(label(t, "", 0, 0, 198, 18, 14), 1)
end
U.pack = scaled(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -8), Size = pos(330, 66), BackgroundTransparency = 1, Visible = false }))
U.slot = {}
for i = 0, 3 do
	local b = edge(round(new("TextButton", U.pack, { Position = pos(i * 84, 0), Size = pos(78, 62), BackgroundTransparency = 0.12 }), 12), WHITE, 0.7)
	U.slot[i] = { b = b, e = b:FindFirstChildOfClass("UIStroke"), n = label(b, "", 3, 42, 72, 17, 12), a = label(b, "", 44, 1, 32, 18, 14, { ZIndex = 3 }), k = label(b, i == 0 and "4" or tostring(i), 4, 2, 14, 15, 12, { TextTransparency = 0.4 }) }
end
gunPic(U.slot[0].b, { Position = pos(14, 6), Size = pos(50, 38) }, "paws") U.slot[0].n.Text = "Paws"
U.tip = scaled(outline(label(gui, "", 0, 0, 460, 30, 22, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -84), Visible = false })))
U.big = scaled(outline(label(gui, "", 0, 0, 640, 84, 66, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.36), Visible = false, ZIndex = 30 }), 4))
U.sub = scaled(outline(label(gui, "", 0, 0, 560, 34, 24, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.new(0.5, 0, 0.36, 54), Visible = false, ZIndex = 30 }), 2))
local bigN = 0
local function big(t, c, s, secs) bigN += 1 local n = bigN U.big.Text, U.big.TextColor3, U.big.Visible, U.sub.Text, U.sub.Visible = t, c or WHITE, true, s or "", s ~= nil G.pop = G.T task.delay(secs or 1.6, function() if n == bigN then U.big.Visible, U.sub.Visible = false, false end end) end
-- the chest's spinning reel
U.reel = scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.68), Size = pos(210, 112), BackgroundTransparency = 0.05, Visible = false, ZIndex = 25 }), 18), HOT, 0, 4))
U.reelT = label(U.reel, "", 8, 78, 194, 28, 20)
U.reelE = U.reel:FindFirstChildOfClass("UIStroke")
-- crosshair and the red flash when you're hit
U.cross = new("Frame", under, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = pos(40, 40), BackgroundTransparency = 1, Visible = false })
U.arms = {}
for i, q in ipairs({ { 0.5, 0, 3, 11 }, { 0.5, 1, 3, 11 }, { 0, 0.5, 11, 3 }, { 1, 0.5, 11, 3 } }) do U.arms[i] = edge(new("Frame", U.cross, { AnchorPoint = Vector2.new(q[1], q[2]), Position = UDim2.fromScale(q[1], q[2]), Size = pos(q[3], q[4]), BackgroundColor3 = WHITE }), Color3.new(0, 0, 0), 0.5, 1) end
round(new("Frame", U.cross, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = pos(4, 4), BackgroundColor3 = WHITE }), 2)
U.red = new("Frame", under, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = RED, BackgroundTransparency = 1 })
-- phone buttons
U.touch = scaled(new("Frame", gui, { AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -8, 1, -8), Size = pos(250, 230), BackgroundTransparency = 1, Visible = false }))
local function pad(text, x, y, d, c, size) return edge(round(new("TextButton", U.touch, { Position = pos(x, y), Size = pos(d, d), BackgroundColor3 = c, BackgroundTransparency = 0.25, Text = text, TextSize = size, AutoButtonColor = false }), d / 2), WHITE, 0.4, 3) end
U.fire = pad("FIRE", 58, 62, 92, RED, 24)
U.jump = pad("JUMP", 164, 132, 80, hex("3fae5f"), 19)
U.dash = pad("DASH", 164, 44, 72, hex("3a8bff"), 17)
U.load = pad("RELOAD", 100, 0, 56, hex("6d5f94"), 12)
U.cry = pad("MEOW", 34, 8, 50, hex("ff7aa8"), 12)
U.cry.Activated:Connect(function() send("cry") end)
U.quit = scaled(btn(gui, "LEAVE", hex("6d5f94"), { Position = pos(10, 8), Size = pos(74, 30), BackgroundTransparency = 0.2, Visible = false }, function() if G.sure and G.T - G.sure < 3 then send("leave") else G.sure = G.T say("Tap LEAVE again to give up this match") end end, 15))
-- the end of a match
U.over = scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.52), Size = pos(380, 250), BackgroundTransparency = 0.03, Visible = false, ZIndex = 35 }), 22), HOT, 0, 4))
U.overT = outline(label(U.over, "", 10, 8, 360, 52, 44), 3)
U.overS = label(U.over, "", 10, 60, 360, 42, 34)
U.overW = label(U.over, "", 10, 102, 360, 22, 16, { Font = BOLD })
U.overC = round(new("TextLabel", U.over, { Position = pos(60, 130), Size = pos(260, 40), BackgroundColor3 = hex("4a3c7c"), BackgroundTransparency = 0, TextColor3 = hex("ffd23f"), TextSize = 23 }), 12)
U.re = btn(U.over, "REMATCH", GREEN, { Position = pos(12, 184), Size = pos(134, 52) }, function() U.re.Text = "WAITING..." send("again") end, 21)
btn(U.over, "NEXT MATCH", HOT, { Position = pos(152, 184), Size = pos(134, 52) }, function() send("queue", "any") end, 19)
btn(U.over, "LOBBY", hex("6d5f94"), { Position = pos(292, 184), Size = pos(76, 52) }, function() send("leave") end, 16)

---------------------------------------------------------------- fitting any screen
local function fit()
	local v = cam.ViewportSize
	tall = v.Y > v.X
	local h = v.Y - 50 -- Roblox's own bar at the top
	local k = tall and math.clamp(math.min(v.X / 404, h / 700), 0.5, 1.5) or math.clamp(math.min(v.X / 830, h / 338), 0.5, 1.7)
	for _, s in ipairs(scales) do s.Scale = k end
	local function set(o, q) o:FindFirstChildOfClass("UIScale").Scale = q end
	if tall then set(U.hud, math.min(k, v.X / 580)) set(U.big, math.min(k, v.X / 660)) set(U.sub, math.min(k, v.X / 580)) set(U.tip, math.min(k, v.X / 480)) set(U.say, math.min(k, v.X / 440)) set(U.pack, k * 0.86) end
	U.quit.Position = tall and UDim2.fromOffset(10, 58 * k + 14) or pos(10, 8)
	U.pack.Position = tall and UDim2.new(0.5, 0, 1, -math.floor(236 * k)) or UDim2.new(0.5, 0, 1, -8)
	U.tip.Position = tall and UDim2.new(0.5, 0, 1, -math.floor(306 * k)) or UDim2.new(0.5, 0, 1, -math.floor(76 * k))
	U.say.Position = UDim2.new(0.5, 0, 0, math.floor(8 + 86 * k)) -- under the coins and rank
	if page then draw() end
end
cam:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
fit()

---------------------------------------------------------------- effects
local bits = {} -- { part, velocity, dies, life, gravity, grow }
local function bit(at, v, c, size, life, grav, shape, grow)
	if #bits > 160 then return end
	local p = Instance.new("Part")
	p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.CastShadow = true, false, false, false, false
	p.Shape, p.Material, p.Color = shape or Enum.PartType.Ball, Enum.Material.SmoothPlastic, c
	p.Size, p.CFrame = Vector3.new(size, size, size), CFrame.new(at)
	p.Parent = fx
	table.insert(bits, { p, v, G.T + life, life, grav or 60, grow or 0, size })
end
local function burst(at, n, c, speed, size, life) for i = 1, n do local a, b = rnd() * 6.283, rnd() * 2 - 0.6 bit(at, Vector3.new(math.cos(a), b, math.sin(a)) * speed * (0.5 + rnd() * 0.6), typeof(c) == "table" and c[rnd(#c)] or c, size * (0.6 + rnd() * 0.7), life or 0.6) end end
local function float(at, text, c, size)
	local a = Instance.new("Part")
	a.Anchored, a.Transparency, a.CanCollide, a.CanQuery, a.Size, a.CFrame = true, 1, false, false, Vector3.new(0.2, 0.2, 0.2), CFrame.new(at + Vector3.new(rnd() * 2 - 1, 2, rnd() * 2 - 1))
	a.Parent = fx
	local g = new("BillboardGui", a, { Size = UDim2.fromOffset(size or 70, (size or 70) * 0.5), AlwaysOnTop = true, LightInfluence = 0 })
	outline(new("TextLabel", g, { Size = UDim2.fromScale(1, 1), Text = text, TextColor3 = c }), 2)
	table.insert(bits, { a, Vector3.new(0, 7, 0), G.T + 0.8, 0.8, 8, 0, 0.2 })
end
local shots = {} -- id -> { part, w, p, v, t }
local function shoot(id, w, from, v)
	local p = Instance.new("Part")
	p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.CastShadow = true, false, false, false, false
	local s = w.size or 0.8
	p.Shape = (w.long or w.flat) and Enum.PartType.Cylinder or Enum.PartType.Ball
	p.Size = w.long and Vector3.new(w.long, s * 0.6, s * 0.6) or w.flat and Vector3.new(0.3, s, s) or Vector3.new(s, s, s)
	p.Color, p.Material, p.Transparency = hex(w.c), w.id == "rocket" and Enum.Material.Neon or Enum.Material.SmoothPlastic, w.glass and 0.45 or 0
	p.CFrame = CFrame.new(from)
	p.Parent = fx
	shots[id] = { p = p, w = w, at = from, v = v, t = G.T }
end
local function drop(id) local s = shots[id] if s then s.p:Destroy() shots[id] = nil end end
local function beam(a, b, c, wide)
	local p = Instance.new("Part")
	p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.CastShadow, p.Material, p.Color = true, false, false, false, false, Enum.Material.Neon, c
	p.Size, p.CFrame = Vector3.new(wide, wide, (b - a).Magnitude), CFrame.lookAt((a + b) / 2, b)
	p.Parent = fx
	table.insert(bits, { p, Vector3.zero, G.T + 0.16, 0.16, 0, 0, wide })
end
local things = {} -- treats, the snack, the ring and the chest signs
local TREAT = { { "s", 0.7, 0.35, 0, 1, 1, 1, "f2b25c" }, { "s", 0.7, -0.35, 0, 1, 1, 1, "f2b25c" }, { "s", -0.7, 0.35, 0, 1, 1, 1, "f2b25c" }, { "s", -0.7, -0.35, 0, 1, 1, 1, "f2b25c" }, { "b", 0, 0, 0, 1.6, 0.7, 0.7, "f2b25c" } }
local SNACK = { { "c", 0, 0, 0, 2.4, 1.1, 2.4, "ff4b5f" }, { "s", 0, 0.5, 0, 2.1, 1.2, 2.1, "9c5a2e" }, { "b", 0, 1.5, 0, 0.5, 1.5, 0.5, "ffffff", 0, 0, 0, "n" }, { "b", 0, 1.5, 0, 1.5, 0.5, 0.5, "ffffff", 0, 0, 0, "n" } }
local function thing(key, list, at, k) if things[key] then things[key].m:Destroy() things[key] = nil end if list then local model = Kit.static(list, CFrame.new(at), k or 1, fx) things[key] = { m = model, base = model:GetPivot(), at = at } end end
local function clear() for id in pairs(shots) do drop(id) end for k in pairs(things) do thing(k) end end
local signs = {}
local function arena() return m and workspace:FindFirstChild("Arena" .. m.slot) end
local function chestSigns()
	for _, s in ipairs(signs) do s.a:Destroy() end
	signs = {}
	if not m or Data.MODE[m.mode].noChest then return end
	for i = 1, 2 do
		local a = Instance.new("Part")
		a.Anchored, a.Transparency, a.CanCollide, a.CanQuery, a.Size = true, 1, false, false, Vector3.new(0.2, 0.2, 0.2)
		a.CFrame = CFrame.new(m.chest[i] + Vector3.new(0, 5.4, 0))
		a.Parent = fx
		local g = new("BillboardGui", a, { Size = UDim2.fromScale(8, 2.6), AlwaysOnTop = true, LightInfluence = 0, MaxDistance = 260 })
		signs[i] = { a = a, t = outline(new("TextLabel", g, { Size = UDim2.fromScale(1, 1), TextColor3 = hex("ffe45c") }), 2) }
	end
end
local function lid(i, k)
	local f = arena()
	local l = f and f:FindFirstChild("Lid" .. i)
	if not l then return end
	G.lid = G.lid or {}
	if not G.lid[l] then G.lid[l] = l:GetPivot() end
	local at = l:GetAttribute("At")
	l:PivotTo(at * CFrame.Angles(k * 1.7, 0, 0) * at:Inverse() * G.lid[l])
end
-- light and sky for each map
local HOME = { "d8ecff", "c8e6ff", 14.5 }
local function sky(s)
	Lighting.ClockTime = s[3]
	Lighting.OutdoorAmbient, Lighting.Ambient = hex(s[1]):Lerp(Color3.new(0.4, 0.36, 0.5), 0.45), hex(s[1]):Lerp(Color3.new(0.3, 0.28, 0.4), 0.6)
	local a = Lighting:FindFirstChildOfClass("Atmosphere")
	if a then a.Color, a.Decay = hex(s[2]), hex(s[2]):Lerp(Color3.new(0.3, 0.2, 0.5), 0.4) end
	local dark = s[3] < 6 or s[3] > 18 -- no sun at night, so the maps need their own light
	Lighting.ExposureCompensation = dark and 0.55 or 0
	if dark then Lighting.OutdoorAmbient, Lighting.Ambient = Lighting.OutdoorAmbient:Lerp(WHITE, 0.45), Lighting.Ambient:Lerp(WHITE, 0.45) end
end
sky(HOME)

---------------------------------------------------------------- the bag of weapons
local function weapon() local id = G.slots[G.cur] return Data.WEAPON[id and id ~= "" and id or "paws"] end
local function drawBag()
	for i = 0, 3 do
		local s, id = U.slot[i], i == 0 and "paws" or G.slots[i]
		local on = G.cur == i
		s.b.BackgroundColor3 = on and hex("6a56b8") or INK
		s.e.Color, s.e.Transparency = id ~= "" and hex(Data.RARE[Data.WEAPON[id].t][2]) or WHITE, on and 0 or 0.6
		if i > 0 and s.id ~= id then
			s.id = id
			if s.v then s.v:Destroy() s.v = nil end
			if id ~= "" then s.v = gunPic(s.b, { Position = pos(6, 14), Size = pos(66, 30) }, id, paintOf(id)) end
			s.n.Text = id ~= "" and Data.WEAPON[id].n or ""
		end
		if i > 0 then s.a.Text = id ~= "" and Data.WEAPON[id].clip and tostring(G.ammo[i]) or "" end
	end
end
local function choose(i)
	if not m or i == G.cur or i > 0 and G.slots[i] == "" or Data.MODE[m.mode].ladder then return end
	G.cur, G.reload, G.next = i, 0, G.T + 0.18
	drawBag() snd("click", 1.4, 0.3) send("slot", i)
end
for i = 0, 3 do tap(U.slot[i].b, function() choose(i) end, true) end

---------------------------------------------------------------- moving, aiming and firing
local function foe() if not m or not side then return nil end local f = m.f[3 - side] if f.id ~= 0 then local p = Players:GetPlayerByUserId(f.id) return p and p.Character end local a = arena() return a and a:FindFirstChild(f.name) end
local function rootOf(c) return c and c:FindFirstChild("HumanoidRootPart") end
local function cast(a, d)
	local q = RaycastParams.new()
	q.FilterType, q.FilterDescendantsInstances = Enum.RaycastFilterType.Include, { arena() or workspace, workspace.Terrain }
	return workspace:Raycast(a, d, q)
end
local function aimPoint()
	local from, look, w = cam.CFrame.Position, cam.CFrame.LookVector, weapon()
	local f = rootOf(foe())
	local dist = 240
	if f then -- a finger or a stick isn't a mouse, so help a little when the aim is close
		local to = f.Position - from
		local off = math.acos(math.clamp(to.Unit:Dot(look), -1, 1))
		if off < (G.kind == "mouse" and 0.02 or w.kind == "melee" and 0.6 or 0.13) and not cast(from, to) then
			local aim = f.Position
			local mine = rootOf(me.Character)
			if w.speed and mine then local d = (aim - mine.Position).Magnitude local t = d / w.speed aim += f.AssemblyLinearVelocity * t * 0.8 + Vector3.new(0, w.grav * t * t * 0.5 - (w.kind == "lob" and w.grav > 0 and d * 0.16 or 0), 0) end
			return aim
		end
	end
	local h = cast(from + look * 11, look * dist)
	return h and h.Position or from + look * dist
end
local fingers = {}
local function shot()
	local w = weapon()
	if not m or m.phase ~= "fight" or m.f[side].out or G.T < G.next or now() < G.reload then return end
	G.next = G.T + w.rate
	if w.clip then
		if G.ammo[G.cur] <= 0 then return end
		G.ammo[G.cur] -= 1
		U.slot[G.cur].a.Text = tostring(G.ammo[G.cur])
	end
	G.spread = 1
	send("fire", aimPoint())
end
local function dash()
	local c = me.Character
	local h, r = c and c:FindFirstChildOfClass("Humanoid"), rootOf(c)
	if not m or m.phase ~= "fight" or not h or not r or G.T < G.dash or m.f[side].out then return end
	G.dash = G.T + 1.7
	local d = h.MoveDirection
	if d.Magnitude < 0.1 then d = Vector3.new(cam.CFrame.LookVector.X, 0, cam.CFrame.LookVector.Z) end
	G.dashV, G.dashT = d.Unit * 78, G.T + 0.17
	snd("whoosh", 1.5, 0.35)
	burst(r.Position - Vector3.new(0, 2.4, 0), 6, WHITE, 8, 0.8, 0.4)
end
local function look(dx, dy, k) k *= G.zoom > 0.5 and 0.45 or 1 G.yaw -= dx * k G.pitch = math.clamp(G.pitch - dy * k, -1.15, 0.9) end
UserInputService.InputBegan:Connect(function(i, busy)
	local t, k = i.UserInputType, i.KeyCode
	if t == Enum.UserInputType.Touch then G.kind = "touch" if not busy and m and i.Position.X > cam.ViewportSize.X * 0.4 then fingers[i] = i.Position end return end
	if t == Enum.UserInputType.Gamepad1 then G.kind = "pad" elseif t == Enum.UserInputType.Keyboard or t == Enum.UserInputType.MouseButton1 then G.kind = "mouse" end
	if busy or not m then return end
	if t == Enum.UserInputType.MouseButton1 or k == Enum.KeyCode.ButtonR2 then G.fire = true
	elseif t == Enum.UserInputType.MouseButton2 or k == Enum.KeyCode.ButtonL2 then G.aim = true
	elseif k == Enum.KeyCode.One then choose(1) elseif k == Enum.KeyCode.Two then choose(2) elseif k == Enum.KeyCode.Three then choose(3) elseif k == Enum.KeyCode.Four then choose(0)
	elseif k == Enum.KeyCode.R or k == Enum.KeyCode.ButtonX then send("reload")
	elseif k == Enum.KeyCode.T or k == Enum.KeyCode.DPadUp then send("cry")
	elseif k == Enum.KeyCode.Q or k == Enum.KeyCode.LeftShift or k == Enum.KeyCode.ButtonB then dash()
	elseif k == Enum.KeyCode.ButtonR1 or k == Enum.KeyCode.ButtonL1 then local n = G.cur for _ = 1, 4 do n = (n + (k == Enum.KeyCode.ButtonR1 and 1 or 3)) % 4 if n == 0 or G.slots[n] ~= "" then break end end choose(n) end
end)
UserInputService.InputChanged:Connect(function(i, busy)
	if i.UserInputType == Enum.UserInputType.Touch and fingers[i] then local d = i.Position - fingers[i] fingers[i] = i.Position look(d.X, d.Y, 0.0075)
	elseif i.UserInputType == Enum.UserInputType.MouseMovement and G.locked then look(i.Delta.X, i.Delta.Y, 0.0042)
	elseif i.KeyCode == Enum.KeyCode.Thumbstick2 then G.stick = i.Position.Magnitude > 0.15 and i.Position or nil
	elseif i.UserInputType == Enum.UserInputType.MouseWheel and m and not busy then local n = G.cur for _ = 1, 4 do n = (n + (i.Position.Z > 0 and 3 or 1)) % 4 if n == 0 or G.slots[n] ~= "" then break end end choose(n) end
end)
UserInputService.InputEnded:Connect(function(i)
	fingers[i] = nil
	if i.UserInputType == Enum.UserInputType.MouseButton1 or i.KeyCode == Enum.KeyCode.ButtonR2 or G.fireBy == i then G.fire, G.fireBy = false, nil end
	if i.UserInputType == Enum.UserInputType.MouseButton2 or i.KeyCode == Enum.KeyCode.ButtonL2 then G.aim = false end
end)
-- holding FIRE and sliding the same finger also aims
U.fire.InputBegan:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch then G.kind = "touch" G.fire, G.fireBy = true, i fingers[i] = i.Position end end)
U.jump.InputBegan:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch then G.hop = i fingers[i] = i.Position end end)
UserInputService.InputEnded:Connect(function(i) if G.hop == i then G.hop = nil end end)
tap(U.dash, dash, true)
tap(U.load, function() send("reload") end)
UserInputService.WindowFocusReleased:Connect(function() G.fire, G.aim = false, false end)

---------------------------------------------------------------- what the server says
local On = {}
local function hp(i)
	local f = m.f[i]
	local mode = Data.MODE[m.mode]
	U.bar[i].Size = UDim2.fromScale(math.clamp(f.hp / f.max, 0, 1), 1)
	U.barT[i].Text = f.out and "KO" or mode.win == "fall" and math.floor((1 - f.hp / f.max) * 100 + 0.5) .. "% loose" or mode.hp == 1 and "ONE HIT" or tostring(math.ceil(f.hp))
end
function On.me(s)
	st = s
	st.kos, st.mw, st.pets = s.kos or {}, s.mw or {}, s.pets or {}
	local r, nx = Data.RANKS[Data.rankOf(s.rp)], Data.RANKS[Data.rankOf(s.rp) + 1]
	U.rankT.Text, U.rankT.TextColor3, U.rankDot.BackgroundColor3, U.rankB.BackgroundColor3 = r[2], hex(r[3]), hex(r[3]), hex(r[3])
	U.rankN.Text = nx and s.rp .. " / " .. nx[1] or tostring(s.rp)
	U.rankB.Size = UDim2.fromScale(nx and math.clamp((s.rp - r[1]) / (nx[1] - r[1]), 0, 1) or 1, 1)
	U.coins.Text, U.wins.Text = tostring(s.coins), s.wins .. (s.wins == 1 and " win" or " wins")
	if page then draw() end
end
function On.wait(mode, till)
	G.till = till
	U.wait.Visible = mode ~= nil
	U.home.Visible = mode == nil and page == nil and m == nil
	if mode then U.waitT.Text = mode == "any" and "Any mode" or Data.MODE[mode].n end
end
local function core(on)
	pcall(function() StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.Backpack, false) StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.Health, false) StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.PlayerList, on) StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.EmotesMenu, on) end)
end
core(true)
function On.match(v)
	local first, old = m == nil or m.slot ~= v.slot, m and m.phase
	m = v
	side = v.f[1].id == me.UserId and 1 or 2
	local mode = Data.MODE[v.mode]
	if first then
		open(nil)
		U.wait.Visible, U.home.Visible, U.top.Visible, U.over.Visible, U.ask.Visible, U.re.Text = false, false, false, false, false, "REMATCH"
		U.hud.Visible, U.pack.Visible, U.cross.Visible, U.quit.Visible = true, true, true, true
		G.lid, G.fire, G.aim, G.kickT, G.dashT = {}, false, false, 0, 0
		core(false)
		sky(Maps.BY[v.map].sky)
		chestSigns()
		U.modeT.Text = mode.n
		U.cry.Text, U.cry.BackgroundColor3 = side == 1 and "MEOW" or "WOOF", side == 1 and CAT or DOG
		G.jumpBtn = nil
	end
	for i = 1, 2 do U.nameT[i].Text, U.score[i].Text = v.f[i].name, tostring(v.f[i].score) hp(i) end
	if v.phase == "count" and old ~= "count" then
		G.yaw, G.pitch = side == 1 and -math.pi / 2 or math.pi / 2, -0.1
		G.reload = 0
		big(v.round == 1 and mode.n or "Round " .. v.round, hex("ffe45c"), v.round == 1 and mode.d or nil, 2)
		G.count = 4
		if mode.win == "hill" then local l = {} for i = 0, 27 do local a = i / 28 * 6.283 l[i + 1] = { "b", math.sin(a) * 10, 0.7, math.cos(a) * 10, 2.4, 0.5, 0.6, "ffe45c", 0, a, 0, "n" } end thing("ring", l, v.at) end
	elseif v.phase == "fight" and old == "count" then big("FIGHT!", GREEN, nil, 0.9) tune({ 1, 1.5 }) end
end
function On.bag(s, cur, a, wait)
	G.slots, G.cur, G.ammo, G.reload = s, cur, a, wait > 0 and now() + wait or 0
	if wait > 0 then snd("click", 0.8, 0.4) snd("click", 1.2, 0.4, 1.1) end
	drawBag()
end
function On.clear() clear() end
function On.chest(c, who, id, ready)
	if not m then return end
	m.ready[c] = ready
	G.lidT = G.lidT or {} G.lidT[c] = G.T
	snd("snap", 0.8, 0.5)
	burst(m.chest[c] + Vector3.new(0, 2, 0), 12, { hex("ffe45c"), CAT, DOG }, 16, 0.7)
	if who == side then G.reel, G.reelAt, G.reelN = id, G.T, 0 U.reel.Visible = true end
end
function On.shot(who, id, from, list)
	local w = Data.WEAPON[id]
	for _, q in ipairs(list) do shoot(q[1], w, from, q[2]) shots[q[1]].who = who end
	snd(w.kind == "lob" and "launch" or w.id == "bow" and "whoosh" or "click", w.kind == "lob" and 0.8 or w.id == "bubble" and 1.9 or w.id == "water" and 2.4 or 1.2, who == side and 0.35 or 0.22)
	if who == side then G.shake = math.max(G.shake, w.kind == "lob" and 0.25 or 0.05) end
end
function On.swing(who) snd("whoosh", 1 + rnd() * 0.3, 0.35) if who == side then G.swing = G.T end
	local c = who == side and me.Character or foe() local r = rootOf(c)
	if r then for i = -2, 2 do bit((r.CFrame * CFrame.Angles(0, -i * 0.4, 0) * CFrame.new(0, 0.4, -5)).Position, Vector3.zero, WHITE, 0.8, 0.14, 0) end end
end
function On.beam(who, a, b, id) local w = Data.WEAPON[id] beam(a, b, hex(w.c), id == "laser" and 0.35 or 0.7) burst(b, 5, hex(w.c), 12, 0.5, 0.35) snd("ping", id == "laser" and 2.2 or 0.7, 0.4) end
function On.gone(id, at, how) if how ~= "" and shots[id] then burst(at, 4, hex(shots[id].w.c), 12, 0.45, 0.35) end drop(id) end
function On.bounce(id, at, v) local s = shots[id] if s then s.at, s.v = at, v snd("snap", 1.6, 0.25) end end
function On.turn(id) if shots[id] then shots[id].t = G.T - 0.56 end end
function On.boom(at, id)
	local c = id == "mud" and { hex("6b4428"), hex("8a5a3c") } or { hex("ffd23f"), RED, hex("ff8ac4"), hex("4fd2ff"), WHITE }
	burst(at, 22, c, 34, 1.3, 0.7)
	bit(at, Vector3.zero, c[1], 3, 0.22, 0, nil, 70)
	snd("thud", 0.7, 0.9) snd("launch", 0.5, 0.5)
	G.shake = math.max(G.shake, math.clamp(1.2 - (at - cam.CFrame.Position).Magnitude / 70, 0.1, 0.9))
end
function On.hit(who, left, dmg, at, id)
	if not m then return end
	m.f[who].hp = left hp(who)
	local w = Data.WEAPON[id]
	if who == side then U.red.BackgroundTransparency = 0.76 G.shake = math.max(G.shake, 0.3) snd("thud", 1.1, 0.5)
	else G.mark = G.T snd("ping", 1.5 + math.min(dmg, 50) / 60, 0.35) if dmg < 900 then float(at, tostring(dmg), dmg >= 35 and hex("ffcf3f") or WHITE, 60 + math.min(50, dmg)) end end
	burst(at, 5, hex(w.c or "ffffff"), 14, 0.5, 0.4)
end
function On.ko(who, how, at)
	if not m then return end
	m.f[who].out, m.f[who].hp = true, 0 hp(who)
	burst(at, 26, { CAT, DOG, hex("ffe45c"), WHITE }, 30, 1, 0.9)
	local fell = how == "fell"
	if who == side then big(fell and "YOU FELL!" or "KO!", RED, not fell and Data.WEAPON[how] and "by " .. Data.WEAPON[how].n or nil, 1.4) snd("ping", 0.4, 0.5)
	else big(fell and "THEY FELL!" or "KNOCKED OUT!", GREEN, nil, 1.4) tune({ 1.2, 1.6 }) end
end
function On.round(w) if w == 0 then big("DRAW", WHITE, "Nobody gets this one", 1.6) end end
function On.time() say("Time's up! Most health wins the round") end
function On.kick(v) G.kickV, G.kickT = v, G.T + 0.3 local r = rootOf(me.Character) if r then r.AssemblyLinearVelocity = Vector3.new(v.X, math.max(v.Y, r.AssemblyLinearVelocity.Y), v.Z) end end
function On.snack(on, at, who, h) thing("snack", on and SNACK or nil, at, 1.2) if not on and m then m.f[who].hp = h hp(who) if who == side then say("Yum! +35 health", 1.4) tune({ 1, 1.25, 1.5 }) end elseif on then say("Snack in the middle! It heals you", 1.8) end end
function On.treat(id, on, at, who) thing("t" .. id, on and TREAT or nil, at, 1.3) if not on then burst(at, 6, hex("f2b25c"), 12, 0.5) snd("ping", who == side and 1.5 or 0.7, 0.4) end end
function On.ring(a, b, who)
	if not m then return end
	U.score[1].Text, U.score[2].Text = tostring(a), tostring(b)
	if things.ring then for _, p in ipairs(things.ring.m:GetChildren()) do p.Color = who == 1 and CAT or who == 2 and DOG or who == 3 and RED or hex("ffe45c") end end
end
function On.boost(n) big(n .. "!", hex("ff7af0"), "Chaos", 1.7) tune({ 1.6, 1.2, 1.8 }) end
function On.over(r)
	G.fire = false
	U.overT.Text, U.overT.TextColor3 = r.won and "YOU WIN!" or "SO CLOSE!", r.won and hex("ffe45c") or hex("b9c6ff")
	U.overS.Text = r.a .. "  -  " .. r.b
	U.overW.Text = r.why == "left" and r.foe .. " left the match" or ("%d %s   %d damage   vs %s"):format(r.kos, r.kos == 1 and "KO" or "KOs", r.dealt, r.foe)
	U.overC.Text = ("+%d coins   %s%d rank"):format(r.coins, r.rp >= 0 and "+" or "", r.rp)
	if r.up > 0 then local q = Data.RANKS[r.up] U.overT.Text, U.overT.TextColor3 = q[2]:upper() .. " RANK!", hex(q[3]) tune({ 1, 1.2, 1.5, 1.8, 2.2, 2.6 }) elseif r.streak > 1 then say(r.streak .. " wins in a row!") end
	U.re.Text = "REMATCH"
	task.delay(0.9, function() if m and m.phase == "over" then U.over.Visible = true end end)
	tune(r.won and { 1, 1.26, 1.5, 2 } or { 1, 0.8, 0.67 })
end
On["gone1"] = function() U.re.Text = "THEY LEFT" end
function On.gift(days, coins) say(("Daily gift: +%d coins!  Day %d"):format(coins, days), 4.5) tune({ 1, 1.3, 1.6, 2 }) end
function On.quest(words, coins) say("Quest done: " .. words .. "  +" .. coins .. " coins", 3.5) tune({ 1.3, 1.6, 2 }) end
function On.cry(who) -- meow or woof
	if not m then return end
	local r = rootOf(who == side and me.Character or who ~= side and foe() or nil)
	if r then float(r.Position + Vector3.new(0, 3, 0), who == 1 and "MEOW!" or "WOOF!", who == 1 and CAT or DOG, 150) end
	if who == 1 then snd("ping", 1.9, 0.4) snd("ping", 1.4, 0.4, 0.12) else snd("thud", 1.7, 0.6) snd("thud", 1.4, 0.6, 0.14) end
end
function On.wants(n) say(n .. " wants a rematch!") end
function On.asked(n, mode) U.askT.Text = n .. " wants to play " .. (mode == "any" and "you" or Data.MODE[mode].n) U.ask.Visible = true snd("ping", 1.4) local k = {} G.askK = k task.delay(28, function() if G.askK == k then U.ask.Visible = false end end) end
function On.say(t) say(t) end
function On.lobby()
	clear()
	m, side = nil, nil
	chestSigns()
	for _, o in ipairs({ U.hud, U.pack, U.cross, U.quit, U.over, U.touch, U.tip, U.big, U.sub, U.reel }) do o.Visible = false end
	U.top.Visible, U.home.Visible = true, page == nil and not U.wait.Visible
	U.red.BackgroundTransparency = 1
	G.reel, G.fire, G.hop, G.locked = nil, false, nil, false
	if G.jumpBtn then G.jumpBtn.Visible = true G.jumpBtn = nil end
	workspace.Gravity = 196.2
	core(true) sky(HOME)
	cam.CameraType, cam.FieldOfView = Enum.CameraType.Custom, 70
	local h = me.Character and me.Character:FindFirstChildOfClass("Humanoid")
	if h then h.AutoRotate = true cam.CameraSubject = h for _, p in ipairs(me.Character:GetDescendants()) do if p:IsA("BasePart") then p.LocalTransparencyModifier = 0 end end end
	G.near = 0
	UserInputService.MouseBehavior, UserInputService.MouseIconEnabled = Enum.MouseBehavior.Default, true
end
remote.OnClientEvent:Connect(function(what, ...) if On[what] then On[what](...) end end)

---------------------------------------------------------------- every frame
local function frame(dt)
	G.T += dt
	local T = G.T
	for i = #bits, 1, -1 do
		local b = bits[i]
		local p, k = b[1], (b[3] - T) / b[4]
		if k <= 0 then p:Destroy() table.remove(bits, i)
		else
			b[2] -= Vector3.new(0, b[5] * dt, 0)
			p.CFrame += b[2] * dt
			if b[4] ~= 0.8 then
				if b[6] > 0 then local s = p.Size.X + b[6] * dt p.Size = Vector3.new(s, s, s) end
				if k < 0.5 or b[6] > 0 then p.Transparency = 1 - k * (b[6] > 0 and 0.7 or 2) end
			end
		end
	end
	for id, s in pairs(shots) do
		local w = s.w
		s.v -= Vector3.new(0, w.grav * dt, 0)
		if w.back and T - s.t > 0.55 and m then
			local owner = rootOf(s.who == side and me.Character or s.who ~= side and foe() or nil)
			local d = owner and owner.Position - s.at
			if d and d.Magnitude > 0.5 then s.v = d.Unit * w.speed end
		end
		s.at += s.v * dt
		if w.long then s.p.CFrame = CFrame.lookAt(s.at, s.at + s.v) * CFrame.Angles(0, math.pi / 2, 0)
		elseif w.flat then s.p.CFrame = CFrame.new(s.at) * CFrame.Angles(0, T * 20, math.pi / 2)
		else s.p.CFrame = CFrame.new(s.at) * CFrame.Angles(T * 9, 0, 0) end
		if w.id == "rocket" and rnd() < dt * 40 then bit(s.at, Vector3.new(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5) * 6, rnd() < 0.5 and hex("ffd23f") or hex("ff8ac4"), 0.6, 0.35, 0) end
		if T - s.t > 5 then drop(id) end
	end
	for k, q in pairs(things) do if k ~= "ring" then q.m:PivotTo(CFrame.new(0, math.sin(T * 3 + q.at.X) * 0.4, 0) * CFrame.new(q.at) * CFrame.Angles(0, T * 2, 0) * CFrame.new(-q.at) * q.base) end end
	if U.wait.Visible and G.till then local s = math.max(0, math.ceil(G.till - now())) U.waitS.Text = s > 0 and ("Looking for a player... a bot joins in %d"):format(s) or "Starting..." end
	if U.big.Visible then local k = math.min(1, (T - (G.pop or 0)) / 0.14) U.big.Rotation = (1 - k) * -9 end
	if not m or not side then return end
	-- the match screen
	local mode, t = Data.MODE[m.mode], now()
	local left = m.till - t
	U.time.Text = m.phase == "fight" and tostring(math.max(0, math.ceil(left))) or ""
	if m.phase == "count" then local c = math.ceil(left) if c ~= G.count and c <= 3 and c >= 1 then G.count = c snd("ping", 0.8, 0.35) if m.round > 1 or c < 2 then big(tostring(c), WHITE, nil, 0.8) end end end
	if U.red.BackgroundTransparency < 1 then U.red.BackgroundTransparency = math.min(1, U.red.BackgroundTransparency + dt * 1.6) end
	for i, s in pairs(signs) do local w = m.ready[i] - t s.t.Text = w > 0 and tostring(math.ceil(w)) or "OPEN ME!" s.t.TextTransparency = w > 0 and 0.45 or 0 end
	if G.lidT then for i, at in pairs(G.lidT) do local a = T - at lid(i, a < 0.25 and a * 4 or a < 1.8 and 1 or math.max(0, 1 - (a - 1.8) * 3)) if a > 2.4 then G.lidT[i] = nil end end end
	local w, busy = weapon(), t < G.reload
	local tip = m.phase == "fight" and (m.f[side].out and "Coming back..." or busy and "Reloading..." or not mode.noChest and G.slots[1] == "" and not G.reel and "Run to the glowing chest for a weapon!" or mode.win == "hill" and m.round == 1 and left > 165 and "Stand in the glowing ring to score") or nil
	U.tip.Visible = tip ~= nil
	if tip then U.tip.Text = tip end
	if G.reel then
		local a = T - G.reelAt
		local n = a < 0.95 and math.floor(a * 14) or 99
		if n ~= G.reelN then
			G.reelN = n
			local pl = Data.pool(mode, rnd(3))
			local id = n == 99 and G.reel or pl[rnd(#pl)]
			if G.reelV then G.reelV:Destroy() end
			G.reelV = gunPic(U.reel, { Position = pos(35, 6), Size = pos(140, 74), ZIndex = 26 }, id, n == 99 and paintOf(id) or nil)
			U.reelT.Text = n == 99 and Data.WEAPON[id].n .. "!" or ""
			U.reelT.TextColor3 = hex(Data.RARE[Data.WEAPON[id].t][2])
			U.reelE.Color = U.reelT.TextColor3
			snd("click", n == 99 and 0.7 or 1 + n * 0.05, 0.4)
			if n == 99 then tune(Data.WEAPON[id].t == 3 and { 1, 1.33, 1.66, 2 } or { 1.2, 1.6 }) end
		end
		if a > 1.9 then G.reel = nil U.reel.Visible = false end
	end
	-- crosshair: opens when you shoot, turns red on a hit
	G.spread = math.max(0, (G.spread or 0) - dt * 5)
	local size = 30 + G.spread * 16
	U.cross.Size = pos(size, size)
	local hot = G.mark and T - G.mark < 0.16
	for _, a in ipairs(U.arms) do a.BackgroundColor3 = hot and RED or WHITE end
	-- which controls: fingers, mouse or pad
	local touch = UserInputService.PreferredInput == Enum.PreferredInput.Touch
	if not G.kind then G.kind = touch and "touch" or "mouse" end
	U.touch.Visible = touch and m.phase ~= "over"
	local tg = touch and me.PlayerGui:FindFirstChild("TouchGui") -- our own JUMP button takes the place of Roblox's
	local jb = tg and tg:FindFirstChild("JumpButton", true)
	if jb and jb.Visible then jb.Visible = false G.jumpBtn = jb end
	U.dash.BackgroundTransparency = T < G.dash and 0.7 or 0.25
	U.load.Visible = w.clip ~= nil
	for i = 0, 3 do U.slot[i].k.Visible = not touch end
	local menu = m.phase == "over"
	G.locked = not touch and not menu
	UserInputService.MouseBehavior = G.locked and Enum.MouseBehavior.LockCenter or Enum.MouseBehavior.Default
	UserInputService.MouseIconEnabled = not G.locked
	U.cross.Visible = not menu
	if G.stick then look(G.stick.X, -G.stick.Y, dt * 3.2) end
	local grav = mode.gravity or m.boost == "moon" and 70 or 196.2
	if workspace.Gravity ~= grav then workspace.Gravity = grav end
	-- your character
	local c = me.Character
	local r, h = rootOf(c), c and c:FindFirstChildOfClass("Humanoid")
	if not r or not h then return end
	local out = m.f[side].out
	if not out and not menu then
		h.AutoRotate = false
		r.CFrame = CFrame.new(r.Position) * CFrame.Angles(0, G.yaw, 0)
		if G.hop then h.Jump = true end
		local v = r.AssemblyLinearVelocity
		if T < G.kickT then local k = (G.kickT - T) / 0.3 r.AssemblyLinearVelocity = Vector3.new(G.kickV.X * k, v.Y, G.kickV.Z * k)
		elseif T < G.dashT then r.AssemblyLinearVelocity = Vector3.new(G.dashV.X, math.max(v.Y, 0), G.dashV.Z) end
		if G.fire then shot() end
	end
	-- the camera sits over the shoulder, and never behind a wall
	local zoom = w.zoom and (G.aim or touch and G.fire) and 1 or 0
	G.zoom += (zoom - G.zoom) * math.min(1, dt * 12)
	cam.CameraType = Enum.CameraType.Scriptable
	cam.FieldOfView = 74 - G.zoom * 34
	local turn = CFrame.Angles(0, G.yaw, 0) * CFrame.Angles(G.pitch, 0, 0)
	local head = r.Position + Vector3.new(0, 2.4, 0)
	local back = turn * Vector3.new(tall and 1.9 or 2.9, tall and 1.8 or 1.1, (tall and 13 or 10.5) - G.zoom * 4)
	local wall = cast(head, back)
	if wall then back = back.Unit * math.max(1.5, (wall.Position - head).Magnitude - 0.6) end
	local near = back.Magnitude < 4.5 and 0.75 or 0 -- up against a wall you can see through yourself
	if near ~= G.near then G.near = near for _, p in ipairs(c:GetDescendants()) do if p:IsA("BasePart") then p.LocalTransparencyModifier = near end end end
	if G.bigOf ~= c or T > (G.bigAt or 0) then -- wings and other big things people wear would hide the fight, so you don't see your own
		G.bigOf, G.bigAt, G.bigs = c, T + 2, {}
		for _, q in ipairs(c:GetChildren()) do if q:IsA("Accessory") then for _, p in ipairs(q:GetDescendants()) do if p:IsA("BasePart") and math.max(p.Size.X, p.Size.Y, p.Size.Z) > 2.4 then table.insert(G.bigs, p) end end end end
	end
	for _, p in ipairs(G.bigs) do p.LocalTransparencyModifier = 1 end
	G.shake = math.max(0, G.shake - dt * 2)
	local s = G.shake * 0.7
	cam.CFrame = CFrame.new(head + back + Vector3.new((rnd() - 0.5) * s, (rnd() - 0.5) * s, (rnd() - 0.5) * s)) * turn
	-- on a phone, holding FIRE is enough; for close-up weapons the aim also follows them a little
	if touch and G.fire then local f = rootOf(foe()) if f and not m.f[3 - side].out then local d = f.Position - head local yaw = math.atan2(-d.X, -d.Z) local off = (yaw - G.yaw + math.pi) % (2 * math.pi) - math.pi if math.abs(off) < 0.5 then G.yaw += off * math.min(1, dt * 3.5) end end end
end
RunService.RenderStepped:Connect(frame)
open(nil)
task.spawn(function() for _ = 1, 5 do send("hello") if st.day > 0 then break end task.wait(2) end end)

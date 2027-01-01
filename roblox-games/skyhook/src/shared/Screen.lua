-- Everything flat on the screen: the job label, bars, buttons, the words people say, and the pages.
local Rig = require(script.Parent:WaitForChild("Rig"))
local M = { hud = {}, marks = {} }
local hex = Rig.hex
local INK, PAPER, SUN, CORAL, MINT, WHITE = hex("1f1d36"), hex("fff1dc"), hex("ffd23f"), hex("ff6f4f"), hex("5ff0d0"), Color3.new(1, 1, 1)
M.INK, M.PAPER, M.SUN, M.CORAL, M.MINT = INK, PAPER, SUN, CORAL, MINT
local HEAD, BODY = Enum.Font.Oswald, Enum.Font.GothamBold
local U2 = UDim2.new
local function new(class, props, parent)
	local o = Instance.new(class)
	for k, v in pairs(props) do o[k] = v end
	if parent then o.Parent = parent end
	return o
end
M.new = new
local function round(o, r) new("UICorner", { CornerRadius = r or UDim.new(0, 6) }, o) return o end
local function box(parent, x, y, w, h, c, t, ax, ay) return new("Frame", { Position = U2(x[1], x[2], y[1], y[2]), Size = U2(w[1], w[2], h[1], h[2]), BackgroundColor3 = c, BackgroundTransparency = t or 0, BorderSizePixel = 0, AnchorPoint = Vector2.new(ax or 0, ay or 0) }, parent) end
-- words always shrink to fit their box
local function text(parent, s, size, c, font, align) return new("TextLabel", { Text = s, Size = U2(1, 0, 1, 0), BackgroundTransparency = 1, TextColor3 = c, Font = font or BODY, TextScaled = true, TextWrapped = true, TextXAlignment = align or Enum.TextXAlignment.Center }, parent), new("UITextSizeConstraint", { MaxTextSize = math.floor(size), MinTextSize = 6 }, parent:FindFirstChildOfClass("TextLabel")) end
local function pad(o, x, y) new("UIPadding", { PaddingLeft = UDim.new(0, x), PaddingRight = UDim.new(0, x), PaddingTop = UDim.new(0, y), PaddingBottom = UDim.new(0, y) }, o) return o end
local function label(parent, s, size, c, font, align) local t = new("TextLabel", { Text = s, BackgroundTransparency = 1, TextColor3 = c, Font = font or BODY, TextScaled = true, TextWrapped = true, TextXAlignment = align or Enum.TextXAlignment.Center }, parent) new("UITextSizeConstraint", { MaxTextSize = math.floor(size), MinTextSize = 6 }, t) return t end
local function glow(t, k) new("UIStroke", { Color = Color3.new(0, 0, 0), Thickness = k or 1.5, Transparency = 0.35 }, t) return t end
function M.setup(gui, over, touch) M.gui, M.over, M.touch = gui, over, touch end
function M.build(vp, fall)
	for _, c in ipairs(M.gui:GetChildren()) do c:Destroy() end
	M.marks = {}
	local g, H = M.gui, {}
	M.hud = H
	local u = math.clamp(math.min(vp.X, vp.Y) / 400, 0.8, 1.6)
	local wide = vp.X > vp.Y
	M.u, M.wide = u, wide
	H.hurt = new("Frame", { Position = U2(0, -200, 0, -200), Size = U2(1, 400, 1, 400), BackgroundColor3 = hex("d8281e"), BackgroundTransparency = 1, BorderSizePixel = 0 }, g)
	H.slow = new("Frame", { Position = U2(0, -200, 0, -200), Size = U2(1, 400, 1, 400), BackgroundColor3 = hex("0f8f9a"), BackgroundTransparency = 1, BorderSizePixel = 0 }, g)
	H.marks = new("Frame", { Size = U2(1, 0, 1, 0), BackgroundTransparency = 1 }, g)
	-- the job, written on a cargo label
	local job = round(box(g, { 0, 10 * u }, { 0, 8 * u }, { 0, 236 * u }, { 0, 44 * u }, PAPER), UDim.new(0, 5))
	round(box(job, { 0, 10 * u }, { 0.5, 0 }, { 0, 10 * u }, { 0, 10 * u }, INK, 0, 0, 0.5), UDim.new(1, 0))
	H.job = label(job, "", 17 * u, INK, BODY, Enum.TextXAlignment.Left)
	H.job.Position, H.job.Size = U2(0, 28 * u, 0, 4 * u), U2(1, -38 * u, 1, -8 * u)
	H.jobBox = job
	H.sub = label(round(box(g, { 0, 10 * u }, { 0, 57 * u }, { 0, 150 * u }, { 0, 24 * u }, INK, 0.2), UDim.new(0, 5)), "", 14 * u, PAPER)
	H.sub.Size, H.sub.Position = U2(1, -12 * u, 1, -6 * u), U2(0, 6 * u, 0, 3 * u)
	H.time = glow(label(g, "", 30 * u, SUN, HEAD))
	H.time.Position, H.time.Size = U2(0, 168 * u, 0, 54 * u), U2(0, 76 * u, 0, 30 * u)
	-- the boss
	local bw = if wide then 0.36 else 0.82
	H.boss = new("Frame", { Position = U2(0.5, 0, 0, (if wide then 6 else 96) * u), Size = U2(bw, 0, 0, 38 * u), AnchorPoint = Vector2.new(0.5, 0), BackgroundTransparency = 1, Visible = false }, g)
	H.bossName = glow(label(H.boss, "", 20 * u, WHITE, HEAD)) H.bossName.Size = U2(1, 0, 0, 23 * u)
	local bar = round(box(H.boss, { 0, 0 }, { 0, 25 * u }, { 1, 0 }, { 0, 12 * u }, INK, 0.2), UDim.new(0, 3))
	H.bossBar = round(box(bar, { 0, 0 }, { 0, 0 }, { 1, 0 }, { 1, 0 }, CORAL), UDim.new(0, 3))
	-- crosshair
	H.x = new("Frame", { Position = U2(0.5, 0, 0.5, 0), Size = U2(0, 0, 0, 0), BackgroundTransparency = 1 }, g)
	H.xs = {}
	for i, q in ipairs({ { -1, -13, 2, 8 }, { -1, 5, 2, 8 }, { -13, -1, 8, 2 }, { 5, -1, 8, 2 } }) do H.xs[i] = box(H.x, { 0, q[1] * u }, { 0, q[2] * u }, { 0, q[3] * u }, { 0, q[4] * u }, WHITE) new("UIStroke", { Color = Color3.new(), Transparency = 0.6 }, H.xs[i]) end
	H.hit = new("Frame", { Size = U2(0, 0, 0, 0), BackgroundTransparency = 1, Rotation = 45, Visible = false }, H.x)
	for _, q in ipairs({ { -1, -17, 2, 9 }, { -1, 8, 2, 9 }, { -17, -1, 9, 2 }, { 8, -1, 9, 2 } }) do box(H.hit, { 0, q[1] * u }, { 0, q[2] * u }, { 0, q[3] * u }, { 0, q[4] * u }, WHITE).Name = "Bit" end
	H.sneak = round(box(g, { 0.5, 0 }, { 0.58, 0 }, { 0, 150 * u }, { 0, 34 * u }, MINT, 0, 0.5, 0), UDim.new(0, 5))
	local sn = label(H.sneak, if M.touch then "Take down" else "Click: take down", 19 * u, INK, HEAD) sn.Size = U2(1, 0, 1, 0)
	H.sneak.Visible = false
	-- your health, or your lives in the last mission
	local hp = round(box(g, { 0, 14 * u }, { 1, -14 * u }, { 0, 146 * u }, { 0, 14 * u }, INK, 0.2, 0, 1), UDim.new(0, 3))
	H.hpBox, H.hp = hp, round(box(hp, { 0, 0 }, { 0, 0 }, { 1, 0 }, { 1, 0 }, PAPER), UDim.new(0, 3))
	H.lives = {}
	for i = 1, 5 do H.lives[i] = round(box(g, { 0.5, (i - 3) * 32 * u }, { 1, -30 * u }, { 0, 26 * u }, { 0, 16 * u }, PAPER, 0, 0.5, 1), UDim.new(0, 3)) H.lives[i].Visible = false end
	-- guns
	H.guns = {}
	for i, k in ipairs({ "pistol", "rifle", "rocket" }) do
		local b = round(box(g, { 1, 0 }, { 1, 0 }, { 0, 60 * u }, { 0, 46 * u }, INK, 0.45, 1, 1))
		local t = label(b, "", 15 * u, PAPER) t.Size, t.Position = U2(1, -10 * u, 1, -8 * u), U2(0, 5 * u, 0, 4 * u)
		b.Visible = false
		H.guns[k] = { b = b, t = t, key = i }
	end
	-- the flying bank: height and speed at the top, and what you carry
	local low = M.touch and not wide
	H.pill = round(box(g, { 0.5, 0 }, { 0, (if wide then 8 else 62) * u }, { 0, 214 * u }, { 0, 32 * u }, INK, 0.2, 0.5, 0), UDim.new(1, 0))
	H.alt = label(H.pill, "", 18 * u, PAPER) H.alt.Size, H.alt.Position = U2(1, -20 * u, 1, -10 * u), U2(0, 10 * u, 0, 5 * u)
	H.pill.Visible = false
	H.slots = {}
	local sz = if M.touch then 46 else 64
	for i, q in ipairs({ { "Hook", "E" }, { "Rifle", "2" }, { "Charge", "" }, { "Bag", "" } }) do
		local b = round(box(g, if low then { 0, 10 * u } else { 0.5, ((i - 2.5) * (sz + 6) - (if M.touch then 40 else 0)) * u }, if low then { 0, (128 + (i - 1) * (sz + 6)) * u } else { 1, -12 * u }, { 0, sz * u }, { 0, sz * u }, INK, 0.28, if low then 0 else 0.5, if low then 0 else 1), UDim.new(0, 9 * u))
		local st = new("UIStroke", { Color = WHITE, Thickness = 2, Transparency = 0.75 }, b)
		local t = label(b, q[1], 13 * u, PAPER, BODY) t.Size, t.Position, t.AnchorPoint = U2(1, -4 * u, 0, 14 * u), U2(0.5, 0, 1, -4 * u), Vector2.new(0.5, 1)
		local n = label(b, q[2], 22 * u, SUN, HEAD) n.Size, n.Position, n.AnchorPoint = U2(1, -6 * u, 0.44, 0), U2(0.5, 0, 0.14, 0), Vector2.new(0.5, 0)
		b.Visible = false
		H.slots[i] = { b = b, t = t, n = n, st = st }
	end
	-- buttons
	H.btn = {}
	local function btn(k, s, w, right, bottom, c, tr, left)
		local b = round(box(g, { if left then 0 else 1, (if left then right else -right) * u }, { 1, -bottom * u }, { 0, w * u }, { 0, w * u }, c, tr, if left then 0 else 1, 1), UDim.new(1, 0))
		new("UIStroke", { Color = WHITE, Thickness = 2.5, Transparency = 0.45 }, b)
		local t = label(b, s, 14 * u, WHITE, HEAD) t.Size, t.Position, t.AnchorPoint = U2(0.78, 0, 0.5, 0), U2(0.5, 0, 0.5, 0), Vector2.new(0.5, 0.5)
		H.btn[k] = { b = b, t = t }
		return b
	end
	local T = M.touch
	if T then
		if fall then btn("dash", "Dodge", 80, 26, 40, INK, 0.3) else
			btn("fire", "FIRE", 92, 16, 20, CORAL, 0.15) btn("hook", "Hook", 74, 118, 16, INK, 0.3) btn("jump", "Jump", 64, 20, 124, INK, 0.3) btn("dash", "Dodge", 64, 98, 100, INK, 0.3)
		end
		H.joy = round(box(g, { 0, 86 * u }, { 1, -100 * u }, { 0, 124 * u }, { 0, 124 * u }, WHITE, 0.9, 0.5, 0.5), UDim.new(1, 0))
		new("UIStroke", { Color = WHITE, Thickness = 2.5, Transparency = 0.7 }, H.joy)
		H.knob = round(box(H.joy, { 0.5, 0 }, { 0.5, 0 }, { 0, 54 * u }, { 0, 54 * u }, WHITE, 0.5, 0.5, 0.5), UDim.new(1, 0))
	end
	if not fall then
		btn("emp", "2 EMP", 56, 14, if T then (if wide then 168 else 186) else 44, INK, 0.3, true)
		btn("focus", "Slow", 56, if wide or not T then 80 else 14, if T then (if wide then 168 else 250) else 44, INK, 0.3, true)
		local f = H.btn.focus.b
		H.focus = round(box(f, { 0, 0 }, { 1, 0 }, { 1, 0 }, { 0.5, 0 }, MINT, 0.45, 0, 1), UDim.new(1, 0))
		H.focus.ZIndex = 0
	end
	H.talk = new("Frame", { Position = U2(0.5, 0, 1, -(if T and not wide and not fall then 308 else 62) * u), Size = U2(if wide then 0.46 else 0.94, 0, 0, 72 * u), AnchorPoint = Vector2.new(0.5, 1), BackgroundTransparency = 1 }, g)
	H.who = glow(label(H.talk, "", 15 * u, SUN, HEAD)) H.who.Size = U2(1, 0, 0, 18 * u)
	H.said = glow(label(H.talk, "", 19 * u, WHITE, BODY)) H.said.Size, H.said.Position, H.said.TextYAlignment = U2(1, 0, 1, -19 * u), U2(0, 0, 0, 19 * u), Enum.TextYAlignment.Top
	H.big = glow(label(g, "", 38 * u, WHITE, HEAD), 2) H.big.Position, H.big.Size, H.big.AnchorPoint = U2(0.5, 0, 0.27, 0), U2(0.92, 0, 0, 46 * u), Vector2.new(0.5, 0.5)
	H.small = glow(label(g, "", 18 * u, WHITE, BODY)) H.small.Position, H.small.Size, H.small.AnchorPoint = U2(0.5, 0, 0.27, 38 * u), U2(0.92, 0, 0, 26 * u), Vector2.new(0.5, 0.5)
	H.big.TextTransparency, H.small.TextTransparency = 1, 1
end
function M.mark(id, x, y, c, s, size, hollow) -- a marker that follows something in the world
	local m, u = M.marks[id], M.u
	if not m then
		local f = new("Frame", { Size = U2(0, 0, 0, 0), BackgroundTransparency = 1 }, M.hud.marks)
		local d = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Rotation = if hollow then 0 else 45, BorderSizePixel = 0 }, f)
		new("UIStroke", { Color = INK, Thickness = 2 }, d)
		local t = glow(label(f, "", 14 * u, WHITE)) t.AnchorPoint, t.Size = Vector2.new(0.5, 0), U2(0, 120 * u, 0, 17 * u)
		m = { f = f, d = d, t = t }
		M.marks[id] = m
	end
	m.f.Position, m.f.Visible, m.on = U2(0, x, 0, y), true, true
	m.d.Size, m.d.BackgroundColor3, m.d.BackgroundTransparency = U2(0, size * u, 0, size * u), c, if hollow then 1 else 0
	m.d:FindFirstChildOfClass("UIStroke").Color = if hollow then c else INK
	m.t.Position = U2(0, 0, 0, (size / 2 + 5) * u)
	if m.t.Text ~= s then m.t.Text = s end
end
function M.sweep() for _, m in pairs(M.marks) do if not m.on then m.f.Visible = false end m.on = false end end
-- pages: a column of words and buttons on top of everything
function M.page(items, dark, bottom)
	M.close()
	M.last = { items, dark, bottom }
	local vp = workspace.CurrentCamera.ViewportSize
	local u = math.clamp(math.min(vp.X / 390, vp.Y / 430), 0.6, 1.7)
	if bottom then local n = 54 for _, q in ipairs(items) do n += 9 + (if q.title then (q.size or 38) * 1.16 elseif q.say then (q.lines or 1) * 23 elseif q.stars then 40 elseif q.row then 48 else q.h or 58) end u = math.clamp(vp.Y / n, 0.6, u) end -- the front page fits on the screen
	local back = new("Frame", { Name = "Page", Size = U2(1, 0, 1, 0), BackgroundColor3 = INK, BackgroundTransparency = if dark then 0.1 else 0.62, BorderSizePixel = 0, Active = true }, M.over)
	local col = new("ScrollingFrame", { Size = U2(0, math.min(440 * u, vp.X * 0.94), 1, 0), Position = U2(0.5, 0, 0, 0), AnchorPoint = Vector2.new(0.5, 0), BackgroundTransparency = 1, BorderSizePixel = 0, ScrollBarThickness = 0, CanvasSize = U2(0, 0, 0, 0), AutomaticCanvasSize = Enum.AutomaticSize.Y }, back)
	local tall = 36 * u
	for _, q in ipairs(items) do tall += 9 * u + (if q.title then (q.size or 38) * 1.16 elseif q.say then (q.lines or 1) * 23 elseif q.stars then 40 elseif q.row then 48 else q.h or 58) * u end
	new("UIListLayout", { Padding = UDim.new(0, 9 * u), SortOrder = Enum.SortOrder.LayoutOrder, VerticalAlignment = Enum.VerticalAlignment.Top }, col)
	pad(col, 6 * u, 18 * u).UIPadding.PaddingTop = UDim.new(0, math.max(18 * u, if bottom then vp.Y - tall else (vp.Y - tall) / 2 + 18 * u))
	local function button(parent, q, size, order)
		local on = q.on
		local b = round(new("TextButton", { Text = "", AutoButtonColor = not q.off, Active = true, Modal = true, --[[ Modal lets the mouse go free ]] BackgroundColor3 = if on == nil then (q.c or SUN) else (if on then PAPER else PAPER), BackgroundTransparency = if q.ghost or on == false then 0.84 else 0, BorderSizePixel = 0, Size = size, LayoutOrder = order }, parent), UDim.new(0, 7))
		local col2 = if q.ghost or on == false then PAPER else INK
		local two = q.small ~= nil
		local a = label(b, q.text, (q.size or 25) * u, col2, HEAD, if q.center then Enum.TextXAlignment.Center else Enum.TextXAlignment.Left) a.Size, a.Position = U2(if two then 0.6 else 1, -24 * u, 1, -10 * u), U2(0, 12 * u, 0, 5 * u)
		if two then local z = label(b, q.small, 15 * u, col2, BODY, Enum.TextXAlignment.Right) z.Size, z.Position = U2(0.4, -14 * u, 1, -12 * u), U2(0.6, 0, 0, 6 * u) end
		if q.off then b.BackgroundTransparency = 0.9 a.TextTransparency = 0.5 else b.Activated:Connect(function() q.go() end) end
	end
	for i, q in ipairs(items) do
		if q.title then local t = glow(label(col, q.title, (q.size or 38) * u, q.c or PAPER, HEAD, Enum.TextXAlignment.Left)) t.Size, t.LayoutOrder = U2(1, 0, 0, (q.size or 38) * 1.16 * u), i
		elseif q.say then local t = label(col, q.say, 17 * u, PAPER, BODY, Enum.TextXAlignment.Left) t.Size, t.LayoutOrder = U2(1, 0, 0, (q.lines or 1) * 23 * u), i
		elseif q.stars then
			local r = new("Frame", { Size = U2(1, 0, 0, 40 * u), BackgroundTransparency = 1, LayoutOrder = i }, col)
			for n = 1, 3 do local d = new("Frame", { Size = U2(0, 26 * u, 0, 26 * u), Position = U2(0, (18 + (n - 1) * 44) * u, 0.5, 0), AnchorPoint = Vector2.new(0.5, 0.5), Rotation = 45, BackgroundColor3 = if n <= q.stars then SUN else PAPER, BackgroundTransparency = if n <= q.stars then 0 else 0.8, BorderSizePixel = 0 }, r) round(d, UDim.new(0, 4)) end
		elseif q.row then
			local r = new("Frame", { Size = U2(1, 0, 0, 48 * u), BackgroundTransparency = 1, LayoutOrder = i }, col)
			new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 8 * u), SortOrder = Enum.SortOrder.LayoutOrder }, r)
			for n, b in ipairs(q.row) do b.size = b.size or 18 b.center = true button(r, b, U2(1 / #q.row, -8 * u * (#q.row - 1) / #q.row, 1, 0), n) end
		else button(col, q, U2(1, 0, 0, (q.h or 58) * u), i) end
	end
	M.open = back
end
function M.fit() if M.open and M.last then M.page(M.last[1], M.last[2], M.last[3]) end end -- the screen changed size
function M.close() if M.open then M.open:Destroy() M.open = nil end end
function M.film(small, big, skip)
	M.endfilm()
	local vp = workspace.CurrentCamera.ViewportSize
	local u = math.clamp(math.min(vp.X, vp.Y) / 400, 0.8, 1.6)
	local f = new("Frame", { Name = "Film", Size = U2(1, 0, 1, 0), BackgroundTransparency = 1 }, M.over)
	box(f, { 0, 0 }, { 0, 0 }, { 1, 0 }, { 0.11, 0 }, Color3.new()) box(f, { 0, 0 }, { 0.89, 0 }, { 1, 0 }, { 0.11, 2 }, Color3.new())
	local a = glow(label(f, small, 19 * u, SUN, BODY, Enum.TextXAlignment.Left)) a.Position, a.Size = U2(0, 22 * u, 0.86, -92 * u), U2(0.9, 0, 0, 24 * u)
	local b = glow(label(f, big, 62 * u, WHITE, HEAD, Enum.TextXAlignment.Left), 2.5) b.Position, b.Size = U2(0, 20 * u, 0.86, -68 * u), U2(0.94, -20 * u, 0, 70 * u)
	local s = new("TextButton", { Text = "Skip", Font = BODY, TextScaled = true, TextColor3 = PAPER, BackgroundTransparency = 1, Position = U2(1, -12 * u, 1, -6 * u), Size = U2(0, 80 * u, 0, 44 * u), AnchorPoint = Vector2.new(1, 1) }, f)
	pad(s, 8 * u, 12 * u)
	s.Activated:Connect(skip)
	M.reel = f
end
function M.endfilm() if M.reel then M.reel:Destroy() M.reel = nil end end
return M

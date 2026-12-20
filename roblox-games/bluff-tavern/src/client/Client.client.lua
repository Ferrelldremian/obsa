-- Bluff Tavern: the table screen (your dice, the bet, BID / LIAR! / SPOT ON)
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local SoundService = game:GetService("SoundService")

local player = Players.LocalPlayer
local Rules = require(ReplicatedStorage:WaitForChild("Shared"):WaitForChild("Rules"))
local remote = ReplicatedStorage:WaitForChild("Bluff")

local FONT = Enum.Font.GothamBold
local GOLD = Color3.fromRGB(251, 191, 36)
local PIPS = { [1] = { 5 }, [2] = { 1, 9 }, [3] = { 1, 5, 9 }, [4] = { 1, 3, 7, 9 }, [5] = { 1, 3, 5, 7, 9 }, [6] = { 1, 3, 4, 6, 7, 9 } }

local function new(class, parent, props)
	local o = Instance.new(class)
	for k, v in pairs(props or {}) do
		o[k] = v
	end
	if o:IsA("GuiObject") then
		o.BorderSizePixel = 0
	end
	if o:IsA("TextLabel") or o:IsA("TextButton") then
		o.Font = props and props.Font or FONT
		o.TextColor3 = props and props.TextColor3 or Color3.new(1, 1, 1)
	end
	o.Parent = parent
	return o
end
local function corner(o, r)
	new("UICorner", o, { CornerRadius = UDim.new(0, r or 10) })
end

local function beep(id, vol)
	local s = Instance.new("Sound")
	s.SoundId = id
	s.Volume = vol or 0.5
	s.Parent = SoundService
	s:Play()
	s.Ended:Connect(function()
		s:Destroy()
	end)
	task.delay(5, function()
		if s.Parent then
			s:Destroy()
		end
	end)
end
local CLICK = "rbxasset://sounds/button.wav"
local ROLL = "rbxasset://sounds/clickfast.wav"
local BOOM = "rbxasset://sounds/collide.wav"

-- a die drawn with pips
local function die(parent, face, size, props)
	local d = new("Frame", parent, { Size = UDim2.fromOffset(size, size), BackgroundColor3 = Color3.fromRGB(250, 244, 228) })
	corner(d, math.floor(size * 0.22))
	for k, v in pairs(props or {}) do
		d[k] = v
	end
	if face and PIPS[face] then
		for _, i in ipairs(PIPS[face]) do
			local p = new("Frame", d, {
				Size = UDim2.fromScale(0.2, 0.2),
				Position = UDim2.fromScale(0.1 + ((i - 1) % 3) * 0.3, 0.1 + math.floor((i - 1) / 3) * 0.3),
				BackgroundColor3 = face == 1 and Color3.fromRGB(210, 30, 30) or Color3.fromRGB(40, 22, 12),
			})
			corner(p, 99)
		end
	else
		d.BackgroundColor3 = Color3.fromRGB(110, 50, 25)
	end
	return d
end

--------------------------------------------------------------------------
-- Screen
--------------------------------------------------------------------------
local gui = new("ScreenGui", player:WaitForChild("PlayerGui"), { Name = "BluffUI", ResetOnSpawn = false, IgnoreGuiInset = false })

local toast = new("TextLabel", gui, {
	AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 12), Size = UDim2.fromOffset(460, 40),
	BackgroundColor3 = Color3.fromRGB(20, 12, 8), BackgroundTransparency = 0.2, TextScaled = true, Visible = false, Text = "",
})
corner(toast, 12)
local function showToast(text, secs)
	toast.Text = text
	toast.Visible = true
	local my = text
	task.delay(secs or 3.5, function()
		if toast.Text == my then
			toast.Visible = false
		end
	end)
end

-- hint for people walking around
local hint = new("TextLabel", gui, {
	AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -16), Size = UDim2.fromOffset(420, 34),
	BackgroundColor3 = Color3.fromRGB(20, 12, 8), BackgroundTransparency = 0.3, TextScaled = true,
	Text = "🎲 Sit at a table to play Bluff Dice", TextColor3 = GOLD,
})
corner(hint, 12)

local panel = new("Frame", gui, {
	AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -10), Size = UDim2.new(0, 520, 0, 250),
	BackgroundColor3 = Color3.fromRGB(28, 14, 8), BackgroundTransparency = 0.12, Visible = false,
})
corner(panel, 18)
new("UIStroke", panel, { Color = Color3.fromRGB(120, 70, 30), Thickness = 2 })
new("UISizeConstraint", panel, { MaxSize = Vector2.new(520, 250) })
-- shrink on small phones
local scale = new("UIScale", panel)
local function fit()
	local cam = workspace.CurrentCamera
	local w = cam and cam.ViewportSize.X or 800
	scale.Scale = math.clamp(w / 560, 0.6, 1)
end
fit()
if workspace.CurrentCamera then
	workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
end

-- seats row
local seatsRow = new("Frame", panel, { Position = UDim2.fromOffset(10, 8), Size = UDim2.new(1, -20, 0, 34), BackgroundTransparency = 1 })
new("UIListLayout", seatsRow, { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 6) })
local seatLabels = {}
for k = 1, 4 do
	local l = new("TextLabel", seatsRow, { Size = UDim2.new(0.25, -5, 1, 0), BackgroundColor3 = Color3.fromRGB(60, 34, 18), TextScaled = true, Text = "" })
	corner(l, 8)
	new("UIPadding", l, { PaddingLeft = UDim.new(0, 4), PaddingRight = UDim.new(0, 4) })
	seatLabels[k] = l
end

local logLine = new("TextLabel", panel, { Position = UDim2.fromOffset(10, 46), Size = UDim2.new(1, -20, 0, 24), BackgroundTransparency = 1, TextScaled = true, TextColor3 = Color3.fromRGB(253, 230, 170), Text = "" })
local timerBar = new("Frame", panel, { Position = UDim2.fromOffset(10, 72), Size = UDim2.new(1, -20, 0, 4), BackgroundColor3 = GOLD })
corner(timerBar, 2)

local myDice = new("Frame", panel, { Position = UDim2.fromOffset(10, 82), Size = UDim2.new(1, -20, 0, 48), BackgroundTransparency = 1 })
new("UIListLayout", myDice, { FillDirection = Enum.FillDirection.Horizontal, HorizontalAlignment = Enum.HorizontalAlignment.Center, Padding = UDim.new(0, 8) })

-- picker: [-] q [+]  faces 2..6
local picker = new("Frame", panel, { Position = UDim2.fromOffset(10, 136), Size = UDim2.new(1, -20, 0, 48), BackgroundTransparency = 1 })
local function smallBtn(text, x)
	local b = new("TextButton", picker, { Position = UDim2.fromOffset(x, 4), Size = UDim2.fromOffset(40, 40), BackgroundColor3 = Color3.fromRGB(80, 48, 26), TextScaled = true, Text = text })
	corner(b, 10)
	return b
end
local qMinus = smallBtn("−", 0)
local qLabel = new("TextLabel", picker, { Position = UDim2.fromOffset(44, 4), Size = UDim2.fromOffset(44, 40), BackgroundTransparency = 1, TextScaled = true, Text = "1", Font = Enum.Font.GothamBlack })
local qPlus = smallBtn("+", 92)
new("TextLabel", picker, { Position = UDim2.fromOffset(136, 4), Size = UDim2.fromOffset(20, 40), BackgroundTransparency = 1, TextScaled = true, Text = "×" })
local faceBtns = {}
for f = 2, 6 do
	local b = new("TextButton", picker, { Position = UDim2.fromOffset(160 + (f - 2) * 52, 2), Size = UDim2.fromOffset(46, 46), BackgroundColor3 = Color3.fromRGB(60, 34, 18), Text = "", AutoButtonColor = true })
	corner(b, 10)
	die(b, f, 36, { Position = UDim2.fromOffset(5, 5) }).Active = false
	faceBtns[f] = b
end

local acts = new("Frame", panel, { Position = UDim2.fromOffset(10, 192), Size = UDim2.new(1, -20, 0, 48), BackgroundTransparency = 1 })
new("UIListLayout", acts, { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 8) })
local function actBtn(text, color)
	local b = new("TextButton", acts, { Size = UDim2.new(1 / 3, -6, 1, 0), BackgroundColor3 = color, TextScaled = true, Text = text, TextColor3 = Color3.fromRGB(20, 10, 5), Font = Enum.Font.GothamBlack })
	corner(b, 12)
	new("UIPadding", b, { PaddingTop = UDim.new(0, 8), PaddingBottom = UDim.new(0, 8) })
	return b
end
local bidBtn = actBtn("BID", GOLD)
local liarBtn = actBtn("LIAR!", Color3.fromRGB(248, 113, 113))
local spotBtn = actBtn("SPOT ON", Color3.fromRGB(96, 165, 250))

--------------------------------------------------------------------------
-- State
--------------------------------------------------------------------------
local state = nil
local pq, pf = 1, 2
local lastTurnKey = nil
local lastRevealKey = nil

local function myTurn()
	return state and state.phase == "playing" and state.turn == state.me and not state.reveal
end

local function refreshPicker()
	qLabel.Text = tostring(pq)
	local mine = myTurn()
	for f, b in pairs(faceBtns) do
		b.BackgroundColor3 = (f == pf) and GOLD or Color3.fromRGB(60, 34, 18)
		b.AutoButtonColor = mine
	end
	local legal = mine and Rules.higher({ q = pq, f = pf }, state.bid)
	bidBtn.BackgroundTransparency = legal and 0 or 0.65
	liarBtn.BackgroundTransparency = (mine and state.bid) and 0 or 0.65
	spotBtn.BackgroundTransparency = (mine and state.bid) and 0 or 0.65
	picker.Visible = mine
end

local function render()
	if not state then
		panel.Visible = false
		hint.Visible = true
		return
	end
	panel.Visible = true
	hint.Visible = false
	for k = 1, 4 do
		local s = state.seats[k]
		local l = seatLabels[k]
		if s then
			local you = (k == state.me)
			l.Text = (you and "You" or s.name) .. "  🎲" .. s.n
			l.TextColor3 = s.n == 0 and Color3.fromRGB(140, 120, 110) or (you and GOLD or Color3.new(1, 1, 1))
			l.BackgroundColor3 = (state.turn == k and state.phase == "playing") and Color3.fromRGB(150, 90, 20) or Color3.fromRGB(60, 34, 18)
		else
			l.Text = "empty"
			l.TextColor3 = Color3.fromRGB(140, 120, 110)
			l.BackgroundColor3 = Color3.fromRGB(45, 26, 14)
		end
	end
	local line = state.log or ""
	if state.phase == "playing" and not state.reveal then
		if myTurn() then
			line = (state.bid and ("Bet: " .. state.bid.q .. " × " .. state.bid.f .. "s  ·  ") or "") .. "YOUR TURN"
		elseif state.bid then
			local who = state.seats[state.bidder]
			line = (who and who.name or "?") .. " bets " .. state.bid.q .. " × " .. state.bid.f .. "s  ·  " .. state.total .. " dice in play"
		end
	end
	logLine.Text = line

	-- your dice (or everybody's at a reveal)
	for _, c in ipairs(myDice:GetChildren()) do
		if c:IsA("Frame") then
			c:Destroy()
		end
	end
	if state.reveal and state.bid then
		for k = 1, 4 do
			local d = state.reveal[k]
			if d and #d > 0 then
				for _, f in ipairs(d) do
					local hit = f == state.bid.f or f == 1
					local dd = die(myDice, f, 26)
					dd.BackgroundTransparency = hit and 0 or 0.55
				end
				new("Frame", myDice, { Size = UDim2.fromOffset(6, 26), BackgroundTransparency = 1 })
			end
		end
	else
		for _, f in ipairs(state.dice or {}) do
			die(myDice, f, 44)
		end
		if #(state.dice or {}) == 0 and state.phase == "playing" then
			logLine.Text = "You're out of dice. Watch the rest!"
		end
	end

	-- when it becomes your turn, start the picker at the smallest raise
	local key = tostring(state.turn) .. ":" .. (state.bid and (state.bid.q .. "x" .. state.bid.f) or "none")
	if myTurn() and key ~= lastTurnKey then
		local r = Rules.smallestRaise(state.bid)
		pq, pf = r.q, r.f
		beep(CLICK, 0.6)
	end
	lastTurnKey = key
	acts.Visible = myTurn()
	refreshPicker()
end

-- turn timer bar
task.spawn(function()
	while true do
		if state and state.turnEnds and panel.Visible then
			local left = math.max(0, state.turnEnds - workspace:GetServerTimeNow())
			timerBar.Size = UDim2.new(math.clamp(left / Rules.TURN_SECONDS, 0, 1), -20, 0, 4)
			timerBar.Visible = true
		else
			timerBar.Visible = false
		end
		task.wait(0.1)
	end
end)

qMinus.MouseButton1Click:Connect(function()
	if not myTurn() then return end
	pq = math.max(1, pq - 1)
	refreshPicker()
end)
qPlus.MouseButton1Click:Connect(function()
	if not myTurn() then return end
	pq = math.min(state.total or 20, pq + 1)
	refreshPicker()
end)
for f, b in pairs(faceBtns) do
	b.MouseButton1Click:Connect(function()
		if not myTurn() then return end
		pf = f
		refreshPicker()
	end)
end
bidBtn.MouseButton1Click:Connect(function()
	if myTurn() and Rules.higher({ q = pq, f = pf }, state.bid) then
		remote:FireServer("bid", pq, pf)
		beep(CLICK, 0.6)
	end
end)
liarBtn.MouseButton1Click:Connect(function()
	if myTurn() and state.bid then
		remote:FireServer("liar")
		beep(BOOM, 0.5)
	end
end)
spotBtn.MouseButton1Click:Connect(function()
	if myTurn() and state.bid then
		remote:FireServer("spot")
		beep(CLICK, 0.6)
	end
end)

remote.OnClientEvent:Connect(function(kind, data)
	if kind == "state" then
		local wasReveal = state and state.reveal
		state = data
		if state.reveal and not wasReveal then
			beep(ROLL, 0.7)
		end
		render()
	elseif kind == "left" then
		state = nil
		render()
	elseif kind == "toast" then
		showToast(data)
	elseif kind == "win" then
		showToast("🏆 You won the table! +30 coins", 5)
	end
end)
render()

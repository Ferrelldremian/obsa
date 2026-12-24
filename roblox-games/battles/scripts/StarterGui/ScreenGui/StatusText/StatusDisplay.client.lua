-- >>> EXTRAS (made by roblox-games/extras/inject.py, don't edit here)
task.spawn(function() -- EXTRAS: the level button, quests, trails, pets and top 10. Made in roblox-games/extras, put in by inject.py
	local CFG = { button = UDim2.fromOffset(12, 8) }
	local Players, RS, RunService = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService")
	local me = Players.LocalPlayer
	local remote = RS:WaitForChild("Extras", 60)
	if not remote then return end
	local rgb = Color3.fromRGB
	local TRAILS = { { "Sunset", 2, rgb(255, 150, 60), rgb(255, 80, 140) }, { "Ocean", 4, rgb(60, 200, 255), rgb(40, 90, 230) }, { "Lime", 6, rgb(190, 255, 80), rgb(40, 190, 90) }, { "Candy", 9, rgb(255, 170, 220), rgb(170, 120, 255) }, { "Ice", 12, rgb(230, 250, 255), rgb(120, 200, 255) }, { "Fire", 16, rgb(255, 220, 70), rgb(240, 50, 20) }, { "Galaxy", 20, rgb(190, 110, 255), rgb(40, 30, 140) }, { "Rainbow", 25 } }
	-- name, level, body, belly, extra bits: ears, wings, horns, leaf, crown
	local PETS = { { "Bean", 3, rgb(120, 210, 90), rgb(210, 245, 170), "leaf" }, { "Puff", 5, rgb(245, 245, 255), rgb(255, 215, 230), "ears" }, { "Ember", 7, rgb(255, 120, 50), rgb(255, 215, 110), "horns" }, { "Frosty", 10, rgb(130, 210, 255), rgb(235, 250, 255), "horns" }, { "Buzz", 14, rgb(255, 205, 50), rgb(60, 45, 40), "wings" }, { "Moony", 18, rgb(120, 100, 210), rgb(215, 205, 255), "ears" }, { "Goldie", 22, rgb(255, 200, 60), rgb(255, 240, 180), "crown" }, { "Cosmo", 30, rgb(60, 40, 120), rgb(255, 110, 230), "wings" } }
	local st, top, page, open = nil, {}, "quests", false
	local INK, CARD, HOT, GREEN, WHITE = rgb(24, 22, 38), rgb(44, 41, 66), rgb(255, 181, 46), rgb(63, 190, 110), Color3.new(1, 1, 1)
	local gui = Instance.new("ScreenGui")
	gui.Name, gui.ResetOnSpawn, gui.DisplayOrder = "Extras", false, 20
	gui.Parent = me:WaitForChild("PlayerGui")
	local function mk(class, parent, props) local o = Instance.new(class) for k, v in pairs(props) do o[k] = v end o.Parent = parent return o end
	local function round(o, r) mk("UICorner", o, { CornerRadius = UDim.new(0, r or 10) }) return o end
	local function text(parent, t, x, y, w, h, size, props)
		local o = mk("TextLabel", parent, { BackgroundTransparency = 1, Position = UDim2.fromOffset(x, y), Size = UDim2.fromOffset(w, h), Font = Enum.Font.GothamBold, TextSize = size, TextColor3 = WHITE, Text = t, TextWrapped = true })
		for k, v in pairs(props or {}) do o[k] = v end
		return o
	end
	local LEFT = Enum.TextXAlignment.Left
	local openBtn = round(mk("TextButton", gui, { Name = "ExtrasButton", Size = UDim2.fromOffset(110, 36), Position = CFG.button, BackgroundColor3 = HOT, TextColor3 = INK, Font = Enum.Font.GothamBlack, TextSize = 15, Text = "⭐ Level 1" }), 8)
	local toast = round(mk("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 88), Size = UDim2.fromOffset(360, 40), BackgroundColor3 = INK, BackgroundTransparency = 0.1, TextColor3 = rgb(255, 225, 120), Font = Enum.Font.GothamBlack, TextSize = 17, TextWrapped = true, Visible = false, Text = "" }), 12)
	local queue, showing = {}, false
	local function say(t)
		table.insert(queue, t)
		if showing then return end
		showing = true
		task.spawn(function() while #queue > 0 do toast.Text = table.remove(queue, 1) toast.Visible = true task.wait(3) end toast.Visible, showing = false, false end)
	end
	local win = round(mk("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(440, 330), BackgroundColor3 = INK, BackgroundTransparency = 0.03, Visible = false }), 16)
	mk("UIStroke", win, { Color = HOT, Thickness = 2, Transparency = 0.3 })
	local s1, s2 = mk("UIScale", win, {}), mk("UIScale", toast, {})
	local cam = workspace.CurrentCamera
	local function fit() local v = cam.ViewportSize s1.Scale = math.min(1.25, (v.X - 16) / 440, (v.Y - 70) / 330) s2.Scale = math.min(1, (v.X - 16) / 360) end
	cam:GetPropertyChangedSignal("ViewportSize"):Connect(fit) fit()

	-- a pet, made from balls. feet at 0
	local function petParts(p)
		local l = { { 0, 0.9, 0, 1.7, 1.55, 1.5, p[3] }, { 0, 0.72, -0.32, 1.15, 1.05, 1.05, p[4] }, { 0.42, 0.2, -0.2, 0.5, 0.4, 0.6, p[3] }, { -0.42, 0.2, -0.2, 0.5, 0.4, 0.6, p[3] } }
		for _, s in ipairs({ -1, 1 }) do
			table.insert(l, { s * 0.36, 1.16, -0.62, 0.36, 0.44, 0.24, WHITE }) table.insert(l, { s * 0.34, 1.16, -0.72, 0.2, 0.28, 0.14, rgb(25, 20, 35) })
			if p[5] == "ears" then table.insert(l, { s * 0.5, 1.8, 0, 0.4, 0.9, 0.3, p[3] }) elseif p[5] == "horns" then table.insert(l, { s * 0.42, 1.72, 0, 0.26, 0.55, 0.26, p[4] }) elseif p[5] == "wings" then table.insert(l, { s * 1.05, 1.25, 0.25, 0.9, 0.7, 0.14, p[4], 0.3 }) end
		end
		if p[5] == "leaf" then table.insert(l, { 0.2, 1.85, 0, 0.75, 0.2, 0.4, rgb(70, 170, 60) }) elseif p[5] == "crown" then for i = 0, 4 do local a = i * 1.257 table.insert(l, { math.sin(a) * 0.4, 1.7, math.cos(a) * 0.4, 0.22, 0.5, 0.22, rgb(255, 225, 90) }) end end
		return l
	end
	local function petModel(p, parent)
		local m, at = Instance.new("Model"), {}
		for _, q in ipairs(petParts(p)) do
			local o = mk("Part", m, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.SmoothPlastic, Size = Vector3.new(q[4], q[5], q[6]), Color = q[7], Transparency = q[8] or 0, CFrame = CFrame.new(q[1], q[2], q[3]) })
			mk("SpecialMesh", o, { MeshType = Enum.MeshType.Sphere })
			at[o] = CFrame.new(q[1], q[2], q[3])
		end
		m.Name = "ExtraPet"
		m.Parent = parent
		return m, at
	end

	-- the window
	local body
	local function draw()
		if body then body:Destroy() end
		body = mk("Frame", win, { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1 })
		if not st then text(body, "Loading...", 0, 130, 440, 40, 20) return end
		text(body, "⭐ LEVEL " .. st.level, 14, 8, 200, 28, 21, { TextXAlignment = LEFT, Font = Enum.Font.GothamBlack, TextColor3 = rgb(255, 225, 120) })
		text(body, st.have .. " / " .. st.need, 210, 10, 170, 22, 13, { TextXAlignment = Enum.TextXAlignment.Right })
		local bar = round(mk("Frame", body, { Position = UDim2.fromOffset(14, 38), Size = UDim2.fromOffset(412, 10), BackgroundColor3 = CARD }), 5)
		round(mk("Frame", bar, { Size = UDim2.fromScale(math.clamp(st.have / st.need, 0.02, 1), 1), BackgroundColor3 = HOT }), 5)
		round(mk("TextButton", body, { Position = UDim2.fromOffset(394, 5), Size = UDim2.fromOffset(34, 30), BackgroundColor3 = rgb(210, 60, 70), TextColor3 = WHITE, Font = Enum.Font.GothamBlack, TextSize = 17, Text = "X" }), 8).Activated:Connect(function() open = false win.Visible = false end)
		for i, t in ipairs({ { "quests", "QUESTS" }, { "trails", "TRAILS" }, { "pets", "PETS" }, { "top", "TOP 10" } }) do
			round(mk("TextButton", body, { Position = UDim2.fromOffset(14 + (i - 1) * 104, 56), Size = UDim2.fromOffset(100, 32), BackgroundColor3 = page == t[1] and HOT or CARD, TextColor3 = page == t[1] and INK or WHITE, Font = Enum.Font.GothamBlack, TextSize = 14, Text = t[2] }), 8).Activated:Connect(function() page = t[1] draw() end)
		end
		if page == "quests" then
			for i, q in ipairs(st.q) do
				local done = q[2] >= q[3]
				local f = round(mk("Frame", body, { Position = UDim2.fromOffset(14, 98 + (i - 1) * 62), Size = UDim2.fromOffset(412, 56), BackgroundColor3 = done and rgb(38, 110, 66) or CARD }), 10)
				text(f, q[1], 12, 6, 280, 22, 16, { TextXAlignment = LEFT })
				text(f, done and "DONE!" or "+" .. q[4] .. " XP", 300, 6, 100, 22, 15, { TextXAlignment = Enum.TextXAlignment.Right, TextColor3 = rgb(255, 225, 120) })
				local b = round(mk("Frame", f, { Position = UDim2.fromOffset(12, 35), Size = UDim2.fromOffset(290, 10), BackgroundColor3 = INK }), 5)
				round(mk("Frame", b, { Size = UDim2.fromScale(math.clamp(q[2] / q[3], 0.01, 1), 1), BackgroundColor3 = GREEN }), 5)
				text(f, math.floor(q[2]) .. " / " .. q[3], 308, 30, 92, 20, 13, { TextXAlignment = Enum.TextXAlignment.Right })
			end
			text(body, "New quests every day. Day " .. st.days .. " in a row: come back tomorrow for +" .. 40 * math.min(st.days + 1, 7) .. " XP", 14, 290, 412, 30, 13, { TextColor3 = rgb(200, 195, 225) })
		elseif page == "top" then
			if #top == 0 then text(body, "Nobody is on the board yet. Be the first!", 14, 160, 412, 40, 17) end
			for i, q in ipairs(top) do
				local c = i == 1 and rgb(255, 215, 70) or i == 2 and rgb(215, 225, 240) or i == 3 and rgb(235, 160, 100) or WHITE
				local x, y = i <= 5 and 14 or 224, 100 + (i - 1) % 5 * 43
				local f = round(mk("Frame", body, { Position = UDim2.fromOffset(x, y), Size = UDim2.fromOffset(202, 38), BackgroundColor3 = CARD }), 8)
				text(f, i .. ". " .. q[1], 8, 4, 128, 30, 13, { TextXAlignment = LEFT, TextColor3 = c, TextTruncate = Enum.TextTruncate.AtEnd, TextWrapped = false })
				text(f, "Lv " .. q[2], 138, 4, 58, 30, 14, { TextColor3 = c })
			end
		else
			local list, what = page == "trails" and TRAILS or PETS, page == "trails" and "trail" or "pet"
			for i, q in ipairs(list) do
				local own, on = st.level >= q[2], st[what] == i
				local b = round(mk("TextButton", body, { Position = UDim2.fromOffset(14 + (i - 1) % 4 * 104, 98 + math.floor((i - 1) / 4) * 104), Size = UDim2.fromOffset(100, 98), BackgroundColor3 = on and rgb(70, 60, 130) or CARD, Text = "", AutoButtonColor = own }), 10)
				if on then mk("UIStroke", b, { Color = HOT, Thickness = 2.5, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }) end
				if page == "trails" then
					local f = round(mk("Frame", b, { Position = UDim2.fromOffset(10, 16), Size = UDim2.fromOffset(80, 28), BackgroundColor3 = WHITE, BackgroundTransparency = own and 0 or 0.55 }), 14)
					mk("UIGradient", f, { Color = q[3] and ColorSequence.new(q[3], q[4]) or ColorSequence.new({ ColorSequenceKeypoint.new(0, rgb(255, 70, 70)), ColorSequenceKeypoint.new(0.33, rgb(255, 225, 60)), ColorSequenceKeypoint.new(0.66, rgb(60, 220, 130)), ColorSequenceKeypoint.new(1, rgb(80, 120, 255)) }) })
				else
					local v = mk("ViewportFrame", b, { Position = UDim2.fromOffset(16, 0), Size = UDim2.fromOffset(68, 60), BackgroundTransparency = 1, Ambient = rgb(190, 190, 200), LightColor = WHITE, LightDirection = Vector3.new(-1, -2, 1), ImageTransparency = own and 0 or 0.55 })
					petModel(q, v)
					v.CurrentCamera = mk("Camera", v, { FieldOfView = 30, CFrame = CFrame.lookAt(Vector3.new(1.6, 1.9, -4.8), Vector3.new(0, 0.95, 0)) })
				end
				text(b, q[1], 2, 56, 96, 20, 14)
				text(b, on and "ON" or own and "Tap to use" or "🔒 Level " .. q[2], 2, 75, 96, 18, 12, { TextColor3 = on and rgb(130, 255, 160) or rgb(200, 195, 225) })
				b.Activated:Connect(function() if not own then say("Reach level " .. q[2] .. " to get " .. q[1]) return end st[what] = on and 0 or i remote:FireServer(what, st[what]) draw() end)
			end
		end
	end
	openBtn.Activated:Connect(function() open = not open win.Visible = open if open then draw() end end)
	local On = {}
	function On.me(s) st = s openBtn.Text = "⭐ Level " .. s.level if open then draw() end end
	function On.top(t) top = t if open and page == "top" then draw() end end
	function On.up(l, prize) say("⭐ LEVEL " .. l .. "!" .. (prize and "  You got " .. prize or "")) end
	function On.quest(words, n) say("✅ " .. words .. "   +" .. n .. " XP") end
	function On.gift(days, n) say("🎁 Daily gift: +" .. n .. " XP   Day " .. days) end
	remote.OnClientEvent:Connect(function(what, ...) if On[what] then On[what](...) end end)
	task.spawn(function() for _ = 1, 10 do remote:FireServer("hello") task.wait(1.5) if st then break end end end)

	-- trails and pets, drawn on this screen for everybody
	local worn = {} -- player -> { char, trail, pet, tm, m, at, cf }
	local rainbow = ColorSequence.new({ ColorSequenceKeypoint.new(0, rgb(255, 70, 70)), ColorSequenceKeypoint.new(0.33, rgb(255, 225, 60)), ColorSequenceKeypoint.new(0.66, rgb(60, 220, 130)), ColorSequenceKeypoint.new(1, rgb(80, 120, 255)) })
	local function strip(w) if w.tm then for _, o in ipairs(w.tm) do o:Destroy() end w.tm = nil end if w.m then w.m:Destroy() w.m = nil end end
	local function hidden(plr) return CFG.hide and plr:GetAttribute(CFG.hide) and true or false end -- no trails or pets while hiding would give you away
	local folder = mk("Folder", workspace, { Name = "ExtraPets" })
	local T = 0
	RunService.RenderStepped:Connect(function(dt)
		T += dt
		for plr, w in pairs(worn) do if not plr.Parent then strip(w) worn[plr] = nil end end
		for _, plr in ipairs(Players:GetPlayers()) do
			local root = plr.Character and plr.Character:FindFirstChild("HumanoidRootPart")
			local off = not root or hidden(plr)
			local tr, pe = off and 0 or plr:GetAttribute("XTrail") or 0, off and 0 or plr:GetAttribute("XPet") or 0
			local w = worn[plr] or {}
			worn[plr] = w
			if w.root ~= root or w.trail ~= tr or w.pet ~= pe then
				strip(w)
				w.root, w.trail, w.pet = root, tr, pe
				if TRAILS[tr] then
					local a, b = mk("Attachment", root, { Position = Vector3.new(0, 0.7, 0.3) }), mk("Attachment", root, { Position = Vector3.new(0, -1.6, 0.3) })
					w.tm = { a, b, mk("Trail", root, { Attachment0 = a, Attachment1 = b, Lifetime = 0.55, LightEmission = 0.5, FaceCamera = true, Color = TRAILS[tr][3] and ColorSequence.new(TRAILS[tr][3], TRAILS[tr][4]) or rainbow, Transparency = NumberSequence.new(0.25, 1) }) }
				end
				if PETS[pe] then w.m, w.at = petModel(PETS[pe], folder) w.cf = root.CFrame end
			end
			if w.m and root then
				local cf = root.CFrame
				local speed = (Vector3.new(cf.Position.X, 0, cf.Position.Z) - Vector3.new(w.cf.Position.X, 0, w.cf.Position.Z)).Magnitude
				local hop = math.abs(math.sin(T * (speed > 3.4 and 9 or 3))) * (speed > 3.4 and 0.7 or 0.15)
				local goal = cf * CFrame.new(2.6, -2.9, 2.2)
				w.cf = speed > 60 and goal or w.cf:Lerp(goal, math.min(1, dt * 6))
				local now = w.cf * CFrame.new(0, hop, 0)
				for o, q in pairs(w.at) do o.CFrame = now * q end
			end
		end
	end)
end)
-- <<< EXTRAS
-- ADMIN PANEL + fly (only visible to the owner and admins)
task.spawn(function()
	-- ADMIN PANEL (only shows for the owner and admins; the server checks every command anyway)
	local Players = game:GetService("Players")
	local ReplicatedStorage = game:GetService("ReplicatedStorage")
	local UserInputService = game:GetService("UserInputService")
	local RunService = game:GetService("RunService")
	local player = Players.LocalPlayer

	------------------------------------------------------------ fly (works for anyone the admin gives fly to)
	do
		local flying, lv, ao, att = false, nil, nil, nil
		local function stop()
			flying = false
			if lv then lv:Destroy() end
			if ao then ao:Destroy() end
			if att then att:Destroy() end
			lv, ao, att = nil, nil, nil
			local hum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
			if hum then hum.PlatformStand = false end
		end
		local function start()
			local char = player.Character
			local root = char and char:FindFirstChild("HumanoidRootPart")
			local hum = char and char:FindFirstChildOfClass("Humanoid")
			if not root or not hum then return end
			stop()
			att = Instance.new("Attachment")
			att.Name = "AdminFlyAtt"
			att.Parent = root
			lv = Instance.new("LinearVelocity")
			lv.Attachment0 = att
			lv.MaxForce = math.huge
			lv.RelativeTo = Enum.ActuatorRelativeTo.World
			lv.VectorVelocity = Vector3.zero
			lv.Parent = root
			ao = Instance.new("AlignOrientation")
			ao.Mode = Enum.OrientationAlignmentMode.OneAttachment
			ao.Attachment0 = att
			ao.MaxTorque = math.huge
			ao.Responsiveness = 40
			ao.Parent = root
			hum.PlatformStand = true
			flying = true
		end
		RunService.RenderStepped:Connect(function()
			local want = player:GetAttribute("AdminFly") == true
			if want and not flying then start() elseif not want and flying then stop() end
			if not flying or not lv or not lv.Parent then
				if flying then stop() end
				return
			end
			local cam = workspace.CurrentCamera
			local hum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
			local move = hum and hum.MoveDirection or Vector3.zero
			-- MoveDirection is flat; tilt it with the camera so you fly where you look
			local look = cam.CFrame.LookVector
			local dir = Vector3.zero
			if move.Magnitude > 0.05 then
				local flatLook = Vector3.new(look.X, 0, look.Z)
				local forwardAmount = flatLook.Magnitude > 0 and move:Dot(flatLook.Unit) or 0
				dir = move + Vector3.new(0, look.Y * forwardAmount, 0)
			end
			if UserInputService:IsKeyDown(Enum.KeyCode.Space) then dir += Vector3.new(0, 1, 0) end
			if UserInputService:IsKeyDown(Enum.KeyCode.LeftControl) then dir -= Vector3.new(0, 1, 0) end
			local speed = UserInputService:IsKeyDown(Enum.KeyCode.LeftShift) and 160 or 70
			lv.VectorVelocity = dir.Magnitude > 0 and dir.Unit * speed or Vector3.zero
			ao.CFrame = CFrame.lookAt(Vector3.zero, Vector3.new(look.X, 0, look.Z).Magnitude > 0 and Vector3.new(look.X, 0, look.Z) or Vector3.new(0, 0, -1))
		end)
		player.CharacterAdded:Connect(function() flying = false; lv, ao, att = nil, nil, nil end)
	end

	------------------------------------------------------------ announcements (everyone sees these)
	local msgRemote = ReplicatedStorage:WaitForChild("AdminMsg", 30)
	local cmdRemote = ReplicatedStorage:WaitForChild("AdminCmd", 30)
	if not msgRemote or not cmdRemote then return end

	local pg = player:WaitForChild("PlayerGui")
	local old = pg:FindFirstChild("AdminPanel")
	if old then old:Destroy() end
	local gui = Instance.new("ScreenGui")
	gui.Name = "AdminPanel"
	gui.ResetOnSpawn = false
	gui.DisplayOrder = 50
	gui.Parent = pg

	local function corner(o) Instance.new("UICorner", o).CornerRadius = UDim.new(0, 8) end
	local function mk(class, parent, props)
		local o = Instance.new(class)
		for k, v in pairs(props) do o[k] = v end
		o.Parent = parent
		return o
	end

	local announceLabel = mk("TextLabel", gui, {
		AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 120), Size = UDim2.new(0.7, 0, 0, 60),
		BackgroundColor3 = Color3.fromRGB(20, 20, 30), BackgroundTransparency = 0.15, TextColor3 = Color3.new(1, 1, 1),
		Font = Enum.Font.GothamBold, TextScaled = true, Visible = false, ZIndex = 80,
	})
	corner(announceLabel)
	local replyLabel = mk("TextLabel", gui, {
		AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -200), Size = UDim2.new(0, 520, 0, 26),
		BackgroundTransparency = 1, TextColor3 = Color3.fromRGB(255, 230, 120), TextStrokeTransparency = 0.3,
		Font = Enum.Font.GothamBold, TextSize = 16, Text = "", ZIndex = 80,
	})
	local function reply(t)
		replyLabel.Text = tostring(t or "")
		local my = replyLabel.Text
		task.delay(5, function() if replyLabel.Text == my then replyLabel.Text = "" end end)
	end
	local annToken = 0
	msgRemote.OnClientEvent:Connect(function(kind, a, b)
		if kind == "announce" then
			annToken += 1
			local my = annToken
			announceLabel.Text = "📢 " .. tostring(b) .. ": " .. tostring(a)
			announceLabel.Visible = true
			task.delay(6, function() if my == annToken then announceLabel.Visible = false end end)
		elseif kind == "reply" then
			reply(a)
		end
	end)

	------------------------------------------------------------ the panel (admins only)
	local built = false
	local function build()
		if built then return end
		local ok, info = pcall(function() return cmdRemote:InvokeServer("info") end)
		if not ok or type(info) ~= "table" then return end
		built = true

		local openBtn = mk("TextButton", gui, {
			AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 48), Size = UDim2.new(0, 96, 0, 32),
			BackgroundColor3 = Color3.fromRGB(200, 40, 60), TextColor3 = Color3.new(1, 1, 1), Font = Enum.Font.GothamBlack, TextSize = 15,
			Text = "🛡 ADMIN",
		})
		corner(openBtn)

		local panel = mk("Frame", gui, {
			AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 86), Size = UDim2.new(0, 340, 0, 470),
			BackgroundColor3 = Color3.fromRGB(18, 18, 26), BackgroundTransparency = 0.05, Visible = false,
		})
		corner(panel)
		local sc = Instance.new("UIScale", panel)
		local function fit()
			local v = workspace.CurrentCamera.ViewportSize
			sc.Scale = math.min(1, (v.Y - 110) / 470, (v.X - 20) / 340)
		end
		fit()
		workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
		mk("TextLabel", panel, {
			Position = UDim2.new(0, 10, 0, 4), Size = UDim2.new(1, -20, 0, 24), BackgroundTransparency = 1,
			Text = "🛡 ADMIN - " .. tostring(info.game), TextColor3 = Color3.fromRGB(255, 120, 130), Font = Enum.Font.GothamBlack, TextSize = 16,
			TextXAlignment = Enum.TextXAlignment.Left,
		})

		local scroll = mk("ScrollingFrame", panel, {
			Position = UDim2.new(0, 8, 0, 32), Size = UDim2.new(1, -16, 1, -40), BackgroundTransparency = 1,
			ScrollBarThickness = 5, AutomaticCanvasSize = Enum.AutomaticSize.Y, CanvasSize = UDim2.new(),
		})
		local layout = Instance.new("UIListLayout", scroll)
		layout.Padding = UDim.new(0, 5)
		layout.SortOrder = Enum.SortOrder.LayoutOrder
		local order = 0
		local function row(h)
			order += 1
			local f = mk("Frame", scroll, { Size = UDim2.new(1, -6, 0, h or 30), BackgroundTransparency = 1, LayoutOrder = order })
			local l = Instance.new("UIListLayout", f)
			l.FillDirection = Enum.FillDirection.Horizontal
			l.Padding = UDim.new(0, 4)
			l.VerticalAlignment = Enum.VerticalAlignment.Center
			return f
		end
		local function heading(t)
			order += 1
			mk("TextLabel", scroll, {
				Size = UDim2.new(1, -6, 0, 18), BackgroundTransparency = 1, Text = t, LayoutOrder = order,
				TextColor3 = Color3.fromRGB(150, 170, 255), Font = Enum.Font.GothamBold, TextSize = 13, TextXAlignment = Enum.TextXAlignment.Left,
			})
		end
		local function btn(parent, text, w, color, fn)
			local b = mk("TextButton", parent, {
				Size = UDim2.new(0, w, 0, 28), BackgroundColor3 = color or Color3.fromRGB(45, 45, 60), TextColor3 = Color3.new(1, 1, 1),
				Font = Enum.Font.GothamBold, TextSize = 13, Text = text,
			})
			corner(b)
			b.Activated:Connect(fn)
			return b
		end
		local function box(parent, placeholder, w)
			local b = mk("TextBox", parent, {
				Size = UDim2.new(0, w, 0, 28), BackgroundColor3 = Color3.fromRGB(32, 32, 44), TextColor3 = Color3.new(1, 1, 1),
				PlaceholderText = placeholder, PlaceholderColor3 = Color3.fromRGB(130, 130, 145), Text = "", ClearTextOnFocus = false,
				Font = Enum.Font.Gotham, TextSize = 13,
			})
			corner(b)
			return b
		end
		-- a button that cycles through choices
		local function picker(parent, choices, w)
			local i = 1
			local b = btn(parent, tostring(choices[1] or "-") .. " ▾", w, Color3.fromRGB(60, 60, 85), function() end)
			b.Activated:Connect(function()
				i = i % math.max(1, #choices) + 1
				b.Text = tostring(choices[i] or "-") .. " ▾"
			end)
			return function() return choices[i] end
		end
		local function send(...)
			local okc, res = pcall(function(...) return cmdRemote:InvokeServer(...) end, ...)
			reply(okc and res or "Couldn't reach the server")
		end

		heading("PLAYER  (me / all / others / part of a name)")
		local r1 = row()
		local whoBox = box(r1, "me", 150)
		local function who() return whoBox.Text ~= "" and whoBox.Text or "me" end
		btn(r1, "God", 50, Color3.fromRGB(200, 150, 30), function() send("god", who()) end)
		btn(r1, "Ungod", 60, nil, function() send("ungod", who()) end)
		btn(r1, "Heal", 50, Color3.fromRGB(50, 160, 80), function() send("heal", who()) end)

		local r2 = row()
		btn(r2, "Fly", 46, Color3.fromRGB(60, 120, 230), function() send("fly", who()) end)
		btn(r2, "Unfly", 54, nil, function() send("unfly", who()) end)
		btn(r2, "Bring", 54, nil, function() send("bring", who()) end)
		btn(r2, "Go to", 54, nil, function() send("goto", who()) end)
		btn(r2, "Respawn", 70, nil, function() send("respawn", who()) end)

		local r3 = row()
		local speedBox = box(r3, "speed 16", 70)
		btn(r3, "Set speed", 80, nil, function() send("speed", who(), speedBox.Text) end)
		btn(r3, "Kill", 46, Color3.fromRGB(170, 50, 50), function() send("kill", who()) end)
		btn(r3, "Kick", 50, Color3.fromRGB(170, 50, 50), function() send("kick", who(), "") end)

		if #info.stats > 0 then
			heading("STATS  (" .. table.concat(info.stats, ", ") .. ")")
			local r4 = row()
			local stat = picker(r4, info.stats, 110)
			local valBox = box(r4, "amount", 80)
			btn(r4, "Set", 46, Color3.fromRGB(60, 120, 230), function() send("set", who(), stat(), valBox.Text) end)
			btn(r4, "Add", 46, Color3.fromRGB(50, 160, 80), function() send("add", who(), stat(), valBox.Text) end)
			if info.canReset then
				local r5 = row()
				local armed = false
				local resetBtn
				resetBtn = btn(r5, "⚠ Reset ALL progress", 180, Color3.fromRGB(150, 40, 40), function()
					if not armed then
						armed = true
						resetBtn.Text = "Tap again to confirm"
						task.delay(3, function() armed = false; resetBtn.Text = "⚠ Reset ALL progress" end)
					else
						armed = false
						resetBtn.Text = "⚠ Reset ALL progress"
						send("reset", who())
					end
				end)
			end
		end

		if #info.items > 0 then
			heading("GIVE ITEM")
			local r6 = row()
			local item = picker(r6, info.items, 200)
			btn(r6, "Give", 60, Color3.fromRGB(50, 160, 80), function() send("give", who(), item()) end)
		end

		if info.offline then
			heading("NOT IN THIS SERVER  (exact username)")
			local r7 = row()
			local nameBox = box(r7, "username", 120)
			local ostat = picker(r7, info.stats, 90)
			local oval = box(r7, "amount", 60)
			btn(r7, "Set", 40, Color3.fromRGB(60, 120, 230), function() send("setoffline", nameBox.Text, ostat(), oval.Text) end)
			local r8 = row()
			local armed2 = false
			local wipeBtn
			wipeBtn = btn(r8, "⚠ Wipe their saved progress", 220, Color3.fromRGB(150, 40, 40), function()
				if nameBox.Text == "" then reply("Type a username first") return end
				if not armed2 then
					armed2 = true
					wipeBtn.Text = "Tap again to wipe " .. nameBox.Text
					task.delay(3, function() armed2 = false; wipeBtn.Text = "⚠ Wipe their saved progress" end)
				else
					armed2 = false
					wipeBtn.Text = "⚠ Wipe their saved progress"
					send("resetoffline", nameBox.Text)
				end
			end)
		end

		heading("MODERATION  (exact username)")
		local r9 = row()
		local banBox = box(r9, "username", 120)
		local banArmed = false
		local banBtn
		banBtn = btn(r9, "Ban", 50, Color3.fromRGB(170, 50, 50), function()
			if banBox.Text == "" then reply("Type a username first") return end
			if not banArmed then
				banArmed = true
				banBtn.Text = "Sure?"
				task.delay(3, function() banArmed = false; banBtn.Text = "Ban" end)
			else
				banArmed = false
				banBtn.Text = "Ban"
				send("ban", banBox.Text, "")
			end
		end)
		btn(r9, "Unban", 60, nil, function() send("unban", banBox.Text) end)

		heading("ANNOUNCE TO EVERYONE")
		local r10 = row()
		local annBox = box(r10, "message", 230)
		btn(r10, "Send", 60, Color3.fromRGB(60, 120, 230), function() send("announce", annBox.Text); annBox.Text = "" end)

		if info.owner then
			heading("ADMINS  (owner only)")
			local r11 = row()
			local adminBox = box(r11, "username", 120)
			btn(r11, "Add", 46, Color3.fromRGB(50, 160, 80), function() send("addadmin", adminBox.Text) end)
			btn(r11, "Remove", 66, Color3.fromRGB(170, 50, 50), function() send("removeadmin", adminBox.Text) end)
			btn(r11, "List", 46, nil, function() send("admins") end)
		end

		heading("Chat works too: ;god me  ;speed all 50  ;fly me  ;give me <item>  ;set <name> <stat> <n>")

		openBtn.Activated:Connect(function() panel.Visible = not panel.Visible end)
	end

	if player:GetAttribute("IsAdmin") then build() end
	player:GetAttributeChangedSignal("IsAdmin"):Connect(function()
		if player:GetAttribute("IsAdmin") then build() end
	end)
end)

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local Players = game:GetService("Players")

local displayValues = ReplicatedStorage:WaitForChild("DisplayValues")
local status = displayValues:WaitForChild("Status")

local textLabel = script.Parent
local screenGui = textLabel.Parent
local localPlayer = Players.LocalPlayer

-- the timer at the top: a dark pill in the same style as everything else
textLabel.AnchorPoint = Vector2.new(0.5, 0)
textLabel.Position = UDim2.new(0.5, 0, 0, 6)
textLabel.Size = UDim2.new(0, 420, 0, 42)
textLabel.BackgroundColor3 = Color3.fromRGB(15, 15, 22)
textLabel.BackgroundTransparency = 0.2
textLabel.BorderSizePixel = 0
textLabel.TextColor3 = Color3.new(1, 1, 1)
textLabel.Font = Enum.Font.GothamBlack
textLabel.TextScaled = true
do
	Instance.new("UICorner", textLabel).CornerRadius = UDim.new(0, 12)
	local pad = Instance.new("UIPadding")
	pad.PaddingTop, pad.PaddingBottom, pad.PaddingLeft, pad.PaddingRight = UDim.new(0.24, 0), UDim.new(0.24, 0), UDim.new(0.04, 0), UDim.new(0.04, 0)
	pad.Parent = textLabel
	local line = Instance.new("UIStroke")
	line.ApplyStrokeMode, line.Color, line.Transparency, line.Thickness = Enum.ApplyStrokeMode.Border, Color3.fromRGB(255, 200, 80), 0.45, 2
	line.Parent = textLabel
end

local function updateText()
	textLabel.Text = status.Value
end

status.Changed:Connect(updateText)
updateText()

---------------------------------------------------------------------
-- Kill feed (top right)
---------------------------------------------------------------------
local feedFrame = Instance.new("Frame")
feedFrame.Name = "KillFeed"
feedFrame.BackgroundTransparency = 1
feedFrame.AnchorPoint = Vector2.new(1, 0)
feedFrame.Position = UDim2.new(1, -12, 0, 60)
feedFrame.Size = UDim2.new(0, 320, 0, 200)
feedFrame.Parent = screenGui

local layout = Instance.new("UIListLayout")
layout.SortOrder = Enum.SortOrder.LayoutOrder
layout.HorizontalAlignment = Enum.HorizontalAlignment.Right
layout.Padding = UDim.new(0, 4)
layout.Parent = feedFrame

local feedOrder = 0
local function addFeedLine(text, color)
	feedOrder += 1
	local line = Instance.new("TextLabel")
	line.LayoutOrder = feedOrder
	line.AutomaticSize = Enum.AutomaticSize.X
	line.Size = UDim2.new(0, 0, 0, 26)
	line.BackgroundColor3 = Color3.fromRGB(15, 15, 20)
	line.BackgroundTransparency = 0.35
	line.TextColor3 = color or Color3.new(1, 1, 1)
	line.Font = Enum.Font.GothamBold
	line.TextSize = 16
	line.Text = "  " .. text .. "  "
	Instance.new("UICorner", line).CornerRadius = UDim.new(0, 6)
	line.Parent = feedFrame

	-- keep the newest 6 lines
	local lines = {}
	for _, c in ipairs(feedFrame:GetChildren()) do
		if c:IsA("TextLabel") then table.insert(lines, c) end
	end
	table.sort(lines, function(a, b) return a.LayoutOrder < b.LayoutOrder end)
	while #lines > 6 do
		table.remove(lines, 1):Destroy()
	end

	task.delay(6, function()
		if line.Parent then
			local t = TweenService:Create(line, TweenInfo.new(0.5), { TextTransparency = 1, BackgroundTransparency = 1 })
			t:Play()
			t.Completed:Wait()
			line:Destroy()
		end
	end)
end

---------------------------------------------------------------------
-- Big centre banner (match start / winner)
---------------------------------------------------------------------
local banner = Instance.new("TextLabel")
banner.Name = "Banner"
banner.AnchorPoint = Vector2.new(0.5, 0.5)
banner.Position = UDim2.new(0.5, 0, 0.3, 0)
banner.Size = UDim2.new(0.8, 0, 0, 80)
banner.BackgroundTransparency = 1
banner.Font = Enum.Font.FredokaOne
banner.TextScaled = true
banner.TextColor3 = Color3.fromRGB(255, 215, 70)
banner.TextStrokeTransparency = 0.2
banner.TextTransparency = 1
banner.TextStrokeTransparency = 1
banner.Text = ""
banner.Parent = screenGui

local bannerToken = 0
local function showBanner(text, color)
	bannerToken += 1
	local myToken = bannerToken
	banner.Text = text
	banner.TextColor3 = color or Color3.fromRGB(255, 215, 70)
	banner.Size = UDim2.new(0.5, 0, 0, 50)
	banner.TextTransparency = 1
	banner.TextStrokeTransparency = 1
	TweenService:Create(banner, TweenInfo.new(0.35, Enum.EasingStyle.Back), {
		Size = UDim2.new(0.8, 0, 0, 80), TextTransparency = 0, TextStrokeTransparency = 0.2,
	}):Play()
	task.delay(3.5, function()
		if myToken == bannerToken then
			TweenService:Create(banner, TweenInfo.new(0.5), { TextTransparency = 1, TextStrokeTransparency = 1 }):Play()
		end
	end)
end

---------------------------------------------------------------------
-- Messages from the server
---------------------------------------------------------------------
-- Traitor mode: your secret role (only you see it) + glow on your partners
local secretLabel = Instance.new("TextLabel")
secretLabel.Name = "SecretRole"
secretLabel.AnchorPoint = Vector2.new(0.5, 0)
secretLabel.Position = UDim2.new(0.5, 0, 0, 118)
secretLabel.Size = UDim2.new(0, 420, 0, 24)
secretLabel.BackgroundTransparency = 1
secretLabel.Font = Enum.Font.GothamBlack
secretLabel.TextSize = 17
secretLabel.TextStrokeTransparency = 0.3
secretLabel.Text = ""
secretLabel.Parent = screenGui
local partnerConns, partnerGlows = {}, {}
local function clearSecret()
	secretLabel.Text = ""
	for _, c in ipairs(partnerConns) do c:Disconnect() end
	for _, g in ipairs(partnerGlows) do g:Destroy() end
	partnerConns, partnerGlows = {}, {}
end
local function glowPartner(char)
	local h = Instance.new("Highlight")
	h.FillColor = Color3.fromRGB(255, 40, 40)
	h.OutlineColor = Color3.fromRGB(255, 40, 40)
	h.FillTransparency = 0.75
	h.Parent = char
	table.insert(partnerGlows, h)
end
local SECRET_TEXT = {
	Traitor = { "🔪 YOU ARE A TRAITOR", "🔪 Traitor - blend in, take them out one by one", Color3.fromRGB(255, 70, 70) },
	Innocent = { "🙂 YOU ARE INNOCENT", "🙂 Innocent - find the Traitor (killing an innocent hurts you)", Color3.fromRGB(150, 255, 150) },
	Detective = { "🔍 YOU ARE THE DETECTIVE", "🔍 Detective - everyone knows you're innocent. Lead the hunt", Color3.fromRGB(80, 170, 255) },
}

local feed = ReplicatedStorage:WaitForChild("BattleFeed", 30)
if feed then
	feed.OnClientEvent:Connect(function(kind, a, b, c)
		if kind == "kill" then
			local me = localPlayer.DisplayName
			local color = (a == me) and Color3.fromRGB(120, 255, 120) or ((b == me) and Color3.fromRGB(255, 110, 110) or nil)
			if a then
				addFeedLine(a .. "  ⚔  " .. b, color)
			else
				addFeedLine(b .. " was eliminated", color)
			end
		elseif kind == "role" then
			clearSecret()
			local t = SECRET_TEXT[a]
			if t then
				showBanner(t[1], t[3])
				secretLabel.Text = t[2]
				secretLabel.TextColor3 = t[3]
			end
			if a == "Traitor" then
				local names = {}
				for name in string.gmatch(tostring(b or ""), "[^,]+") do
					table.insert(names, name)
					local pl = Players:FindFirstChild(name)
					if pl then
						if pl.Character then glowPartner(pl.Character) end
						table.insert(partnerConns, pl.CharacterAdded:Connect(glowPartner))
						local dn = pl.DisplayName
						names[#names] = dn
					end
				end
				addFeedLine(#names > 0 and ("🔪 Your partner(s): " .. table.concat(names, ", ")) or "🔪 You're the only Traitor. Good luck.", Color3.fromRGB(255, 110, 110))
			end
		elseif kind == "start" then
			clearSecret()
			showBanner("FIGHT!  " .. tostring(a), Color3.fromRGB(255, 120, 70))
			if b then addFeedLine(tostring(b), Color3.fromRGB(255, 215, 120)) end
		elseif kind == "note" then
			addFeedLine(tostring(a), Color3.fromRGB(200, 220, 255))
		elseif kind == "winner" and c == true then
			clearSecret()
			showBanner("🏆 " .. tostring(a))
		elseif kind == "winner" then
			local suffix = (b and b > 0) and ("  (" .. b .. " kills)") or ""
			showBanner("🏆 " .. a .. " WINS!" .. suffix)
		elseif kind == "timeup" then
			clearSecret()
			showBanner("TIME'S UP", Color3.fromRGB(200, 200, 255))
		end
	end)
end

---------------------------------------------------------------------
-- Weapons + abilities (player side)
---------------------------------------------------------------------
local UserInputService = game:GetService("UserInputService")
local mouse = localPlayer:GetMouse()
local action = ReplicatedStorage:WaitForChild("BattleAction", 30)

local function aimPoint()
	return mouse.Hit and mouse.Hit.Position or Vector3.zero
end

-- Loadout card (bottom left)
local card = Instance.new("Frame")
card.Name = "Loadout"
card.AnchorPoint = Vector2.new(0, 1)
card.Position = UDim2.new(0, 12, 1, -12)
card.Size = UDim2.new(0, 250, 0, 86)
card.BackgroundColor3 = Color3.fromRGB(15, 15, 22)
card.BackgroundTransparency = 0.25
card.Visible = false
Instance.new("UICorner", card).CornerRadius = UDim.new(0, 10)
card.Parent = screenGui

local function cardLine(y, size, color)
	local t = Instance.new("TextLabel")
	t.BackgroundTransparency = 1
	t.Position = UDim2.new(0, 10, 0, y)
	t.Size = UDim2.new(1, -20, 0, size + 4)
	t.TextXAlignment = Enum.TextXAlignment.Left
	t.Font = Enum.Font.GothamBold
	t.TextSize = size
	t.TextColor3 = color
	t.TextWrapped = true
	t.Parent = card
	return t
end
local weaponLine = cardLine(6, 17, Color3.fromRGB(255, 220, 120))
local weaponDesc = cardLine(26, 12, Color3.fromRGB(200, 200, 210))
local abilityLine = cardLine(44, 17, Color3.fromRGB(120, 220, 255))
local abilityDesc = cardLine(64, 12, Color3.fromRGB(200, 200, 210))

-- Ability button (bottom right, also works on phones). Key: Q
local abilityBtn = Instance.new("TextButton")
abilityBtn.Name = "Ability"
abilityBtn.AnchorPoint = Vector2.new(1, 1)
abilityBtn.Position = UDim2.new(1, -24, 1, -150)
abilityBtn.Size = UDim2.new(0, 96, 0, 96)
abilityBtn.BackgroundColor3 = Color3.fromRGB(40, 140, 230)
abilityBtn.TextColor3 = Color3.new(1, 1, 1)
abilityBtn.Font = Enum.Font.GothamBlack
abilityBtn.TextScaled = true
abilityBtn.Visible = false
Instance.new("UICorner", abilityBtn).CornerRadius = UDim.new(1, 0)
local pad = Instance.new("UIPadding", abilityBtn)
pad.PaddingLeft, pad.PaddingRight = UDim.new(0, 10), UDim.new(0, 10)
abilityBtn.Parent = screenGui

local readyAt = 0
local function refreshLoadout()
	local inMatch = localPlayer:GetAttribute("InMatch") == true
	card.Visible = inMatch
	abilityBtn.Visible = inMatch
	weaponLine.Text = "🔫 " .. tostring(localPlayer:GetAttribute("WeaponName") or "")
	weaponDesc.Text = tostring(localPlayer:GetAttribute("WeaponDesc") or "")
	abilityLine.Text = "✨ " .. tostring(localPlayer:GetAttribute("Ability") or "") .. "  [Q]"
	abilityDesc.Text = tostring(localPlayer:GetAttribute("AbilityDesc") or "")
end
for _, attr in ipairs({ "InMatch", "WeaponName", "Ability" }) do
	localPlayer:GetAttributeChangedSignal(attr):Connect(function()
		if attr == "Ability" then readyAt = 0 end
		refreshLoadout()
	end)
end
refreshLoadout()

task.spawn(function()
	while abilityBtn.Parent do
		local left = readyAt - os.clock()
		if left > 0 then
			abilityBtn.Text = tostring(math.ceil(left))
			abilityBtn.BackgroundColor3 = Color3.fromRGB(70, 70, 80)
		else
			abilityBtn.Text = tostring(localPlayer:GetAttribute("Ability") or "")
			abilityBtn.BackgroundColor3 = Color3.fromRGB(40, 140, 230)
		end
		task.wait(0.1)
	end
end)

local function useAbility()
	if action and os.clock() >= readyAt and localPlayer:GetAttribute("InMatch") then
		action:FireServer("ability", aimPoint())
	end
end
abilityBtn.Activated:Connect(useAbility)
UserInputService.InputBegan:Connect(function(input, gp)
	if not gp and input.KeyCode == Enum.KeyCode.Q then useAbility() end
end)

-- Fire the new weapons (they have no scripts of their own)
local function watchTool(tool)
	if not tool:IsA("Tool") or not tool:GetAttribute("BWeapon") or tool:GetAttribute("Hooked") then return end
	tool:SetAttribute("Hooked", true)
	local holding = false
	tool.Activated:Connect(function()
		holding = true
		-- hold to keep firing (the server limits the fire rate)
		while holding and tool.Parent == localPlayer.Character do
			if action then action:FireServer("fire", aimPoint()) end
			task.wait(0.12)
		end
	end)
	tool.Deactivated:Connect(function() holding = false end)
	tool.Unequipped:Connect(function() holding = false end)
end
local function watchContainer(c)
	for _, t in ipairs(c:GetChildren()) do watchTool(t) end
	c.ChildAdded:Connect(watchTool)
end
watchContainer(localPlayer:WaitForChild("Backpack"))
if localPlayer.Character then watchContainer(localPlayer.Character) end
localPlayer.CharacterAdded:Connect(watchContainer)

-- Movement effects the server asks for (your own character moves on your device)
if action then
	action.OnClientEvent:Connect(function(kind, a)
		local char = localPlayer.Character
		local root = char and char:FindFirstChild("HumanoidRootPart")
		local hum = char and char:FindFirstChildOfClass("Humanoid")
		if kind == "abilityUsed" then
			readyAt = os.clock() + (tonumber(a) or 5)
		elseif not root then
			return
		elseif kind == "knock" and typeof(a) == "Vector3" then
			if hum then hum:ChangeState(Enum.HumanoidStateType.Freefall) end
			root.AssemblyLinearVelocity += a
		elseif kind == "dash" then
			local look = workspace.CurrentCamera.CFrame.LookVector
			local flat = Vector3.new(look.X, 0, look.Z).Unit
			root.AssemblyLinearVelocity = flat * 110 + Vector3.new(0, 12, 0)
		elseif kind == "superjump" then
			if hum then hum:ChangeState(Enum.HumanoidStateType.Jumping) end
			root.AssemblyLinearVelocity = Vector3.new(root.AssemblyLinearVelocity.X, 120, root.AssemblyLinearVelocity.Z)
		end
	end)
end

---------------------------------------------------------------------
-- Game modes: vote cards during intermission, live score line, team badge
---------------------------------------------------------------------
do
	local voteOptions = ReplicatedStorage:WaitForChild("BattleVoteOptions", 30)
	local voteCounts = ReplicatedStorage:WaitForChild("BattleVoteCounts", 30)
	local voteRemote = ReplicatedStorage:WaitForChild("BattleVote", 30)
	local modeInfo = ReplicatedStorage:WaitForChild("BattleModeInfo", 30)

	-- score line
	local info = Instance.new("TextLabel")
	info.Name = "ModeInfo"
	info.AnchorPoint = Vector2.new(0.5, 0)
	info.Position = UDim2.new(0.5, 0, 0, 58)
	info.Size = UDim2.new(0, 460, 0, 28)
	info.BackgroundColor3 = Color3.fromRGB(15, 15, 22)
	info.BackgroundTransparency = 0.3
	info.TextColor3 = Color3.new(1, 1, 1)
	info.Font = Enum.Font.GothamBold
	info.TextSize = 17
	info.Visible = false
	Instance.new("UICorner", info).CornerRadius = UDim.new(0, 8)
	info.Parent = screenGui
	if modeInfo then
		local function refresh()
			info.Text = modeInfo.Value
			info.Visible = modeInfo.Value ~= ""
		end
		modeInfo.Changed:Connect(refresh)
		refresh()
	end

	-- team badge
	local TEAM_TEXT = {
		Red = { "🔴 RED TEAM", Color3.fromRGB(235, 70, 70) }, Blue = { "🔵 BLUE TEAM", Color3.fromRGB(70, 140, 255) },
		Zombie = { "🧟 ZOMBIE - get them!", Color3.fromRGB(90, 230, 90) }, Survivor = { "🙂 SURVIVOR - stay alive", Color3.fromRGB(255, 255, 255) },
		Juggernaut = { "🛡 YOU ARE THE JUGGERNAUT", Color3.fromRGB(255, 170, 30) }, Hunters = { "🎯 Take down the Juggernaut", Color3.fromRGB(255, 220, 120) },
		Detective = { "🔍 DETECTIVE - everyone can see you", Color3.fromRGB(80, 170, 255) },
	}
	local badge = Instance.new("TextLabel")
	badge.AnchorPoint = Vector2.new(0.5, 0)
	badge.Position = UDim2.new(0.5, 0, 0, 90)
	badge.Size = UDim2.new(0, 360, 0, 26)
	badge.BackgroundTransparency = 1
	badge.Font = Enum.Font.GothamBlack
	badge.TextSize = 18
	badge.TextStrokeTransparency = 0.3
	badge.Text = ""
	badge.Parent = screenGui
	local function refreshBadge()
		local t = TEAM_TEXT[localPlayer:GetAttribute("BTeam") or ""]
		badge.Text = t and t[1] or ""
		badge.TextColor3 = t and t[2] or Color3.new(1, 1, 1)
	end
	localPlayer:GetAttributeChangedSignal("BTeam"):Connect(refreshBadge)
	refreshBadge()

	-- vote cards
	if voteOptions and voteCounts and voteRemote then
		local panel = Instance.new("Frame")
		panel.Name = "ModeVote"
		panel.AnchorPoint = Vector2.new(0.5, 1)
		panel.Position = UDim2.new(0.5, 0, 1, -110)
		panel.Size = UDim2.new(0, 600, 0, 150)
		panel.BackgroundTransparency = 1
		panel.Visible = false
		panel.Parent = screenGui
		local sc = Instance.new("UIScale", panel)
		local function fit()
			sc.Scale = math.min(1, (workspace.CurrentCamera.ViewportSize.X - 20) / 600)
		end
		fit()
		workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
		local title = Instance.new("TextLabel")
		title.BackgroundTransparency = 1
		title.Size = UDim2.new(1, 0, 0, 26)
		title.Font = Enum.Font.GothamBlack
		title.TextSize = 20
		title.TextColor3 = Color3.fromRGB(255, 215, 70)
		title.TextStrokeTransparency = 0.3
		title.Text = "VOTE FOR THE NEXT MODE"
		title.Parent = panel

		local cards = {}
		local myVote = nil
		local function paint()
			local c = string.split(voteCounts.Value, ",")
			for i, card in ipairs(cards) do
				card.btn.BackgroundColor3 = (myVote == i) and Color3.fromRGB(55, 120, 230) or Color3.fromRGB(28, 28, 38)
				card.count.Text = (c[i] or "0") .. " votes"
			end
		end
		local function build()
			for _, card in ipairs(cards) do card.btn:Destroy() end
			cards = {}
			myVote = nil
			if voteOptions.Value == "" then
				panel.Visible = false
				return
			end
			panel.Visible = not localPlayer:GetAttribute("InMatch")
			for i, line in ipairs(string.split(voteOptions.Value, "\n")) do
				local bits = string.split(line, "|")
				local btn = Instance.new("TextButton")
				btn.Text = ""
				btn.Size = UDim2.new(0, 192, 0, 116)
				btn.Position = UDim2.new(0, (i - 1) * 204, 0, 32)
				btn.BackgroundColor3 = Color3.fromRGB(28, 28, 38)
				btn.BackgroundTransparency = 0.1
				Instance.new("UICorner", btn).CornerRadius = UDim.new(0, 10)
				btn.Parent = panel
				local function text(t, y, h, size, color, font)
					local l = Instance.new("TextLabel")
					l.BackgroundTransparency = 1
					l.Position = UDim2.new(0, 6, 0, y)
					l.Size = UDim2.new(1, -12, 0, h)
					l.Text = t
					l.TextSize = size
					l.TextWrapped = true
					l.TextColor3 = color or Color3.new(1, 1, 1)
					l.Font = font or Enum.Font.GothamBold
					l.Parent = btn
					return l
				end
				text((bits[2] or "") .. " " .. (bits[1] or ""), 6, 22, 16, Color3.fromRGB(255, 220, 120), Enum.Font.GothamBlack)
				text(bits[3] or "", 30, 54, 12, Color3.fromRGB(200, 200, 210), Enum.Font.Gotham)
				local count = text("0 votes", 88, 22, 15, Color3.fromRGB(120, 220, 255))
				btn.Activated:Connect(function()
					myVote = i
					voteRemote:FireServer(i)
					paint()
				end)
				cards[i] = { btn = btn, count = count }
			end
			paint()
		end
		voteOptions.Changed:Connect(build)
		voteCounts.Changed:Connect(paint)
		localPlayer:GetAttributeChangedSignal("InMatch"):Connect(function()
			if localPlayer:GetAttribute("InMatch") then panel.Visible = false end
		end)
		build()
	end
end

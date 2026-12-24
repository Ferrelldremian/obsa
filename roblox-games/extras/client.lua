task.spawn(function() -- EXTRAS: the level button, quests, trails, pets and top 10. Made in roblox-games/extras, put in by inject.py
	local CFG = --[[CONFIG]]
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

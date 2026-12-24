-- Shared by the party games (spot, bomb, sumo): drawing the bots, the list of players and the clock
local Players, RS = game:GetService("Players"), game:GetService("RunService")
local Kit = require(script.Parent:WaitForChild("Kit"))
local A = { Kit = Kit, EMOJI = { "😂", "😎", "😱", "😡", "👋", "🎉" } }
-- names and colours come from the server: id -> { name, colour, user id or 0 }
function A.client(UI, Kit, opts)
	local new, hex, W, me = UI.new, Kit.hex, workspace, Players.LocalPlayer
	local C = { who = {}, bots = {}, out = {} }
	local folder = Instance.new("Folder") folder.Name = "Crowd" folder.Parent = W
	C.folder = folder
	function C.attr(k, d) local v = W:GetAttribute(k) if v == nil then return d end return v end
	function C.mine() return me:GetAttribute("Me") or 0 end
	function C.body(plr) local c = (plr or me).Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h, c end end
	function C.plr(id) for _, p in ipairs(Players:GetPlayers()) do if p:GetAttribute("Me") == id then return p end end end
	function C.at(id) local b = C.bots[id] if b then return b.at end local p = C.plr(id) local r = p and C.body(p) return r and r.Position - Vector3.new(0, 3, 0) or nil end
	local bar = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(340, 74), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
	C.top = new("TextLabel", bar, { Position = UDim2.fromOffset(12, 6), Size = UDim2.fromOffset(316, 38), TextColor3 = hex("ffe45c") })
	C.sub = new("TextLabel", bar, { Position = UDim2.fromOffset(12, 46), Size = UDim2.fromOffset(316, 22) })
	function C.left() return math.max(0, math.ceil(C.attr("Ends", 0) - W:GetServerTimeNow())) end
	-- a list of up to 8 lines on the right
	local list = UI.scaled(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 12), Size = UDim2.fromOffset(212, 236), BackgroundTransparency = 0.25, Visible = false }), 14))
	local rows = {}
	for i = 1, 8 do
		local f = UI.round(new("Frame", list, { Position = UDim2.fromOffset(6, 6 + (i - 1) * 28), Size = UDim2.fromOffset(200, 25), BackgroundTransparency = 0.1 }), 8)
		rows[i] = { f = f, n = new("TextLabel", f, { Position = UDim2.fromOffset(8, 3), Size = UDim2.fromOffset(132, 19), TextXAlignment = Enum.TextXAlignment.Left }), p = new("TextLabel", f, { Position = UDim2.fromOffset(142, 3), Size = UDim2.fromOffset(52, 19), TextXAlignment = Enum.TextXAlignment.Right }) }
		new("UIStroke", rows[i].n, { Thickness = 1.5, Color = UI.INK }) new("UIStroke", rows[i].p, { Thickness = 1.5, Color = UI.INK })
	end
	function C.list(l) -- { { name, colour, words, faded } }
		list.Visible = #l > 0
		list.Size = UDim2.fromOffset(212, 12 + math.min(8, #l) * 28)
		for i, r in ipairs(rows) do local q = l[i] r.f.Visible = q ~= nil if q then r.n.Text, r.p.Text = q[1], q[3] r.f.BackgroundColor3 = hex(q[2]):Lerp(Color3.new(0, 0, 0), q[4] and 0.7 or 0.2) r.n.TextTransparency = q[4] and 0.5 or 0 r.p.TextTransparency = r.n.TextTransparency end end
	end
	function C.person(c, hat) -- a friendly blocky bot, feet at 0
		local l = { { "b", 0.55, 1, 0, 0.9, 2, 0.9, "3a3f58" }, { "b", -0.55, 1, 0, 0.9, 2, 0.9, "3a3f58" }, { "b", 0, 3, 0, 2, 2.1, 1.1, c }, { "b", 1.45, 3, 0, 0.8, 2, 0.9, c }, { "b", -1.45, 3, 0, 0.8, 2, 0.9, c }, { "b", 0, 5, 0, 1.8, 1.8, 1.8, "ffe0b8" }, { "s", 0.42, 5.2, -0.9, 0.4, 0.5, 0.2, "20242e" }, { "s", -0.42, 5.2, -0.9, 0.4, 0.5, 0.2, "20242e" }, { "b", 0, 4.65, -0.92, 0.7, 0.14, 0.1, "a0504a" } }
		for _, q in ipairs(hat or { { "c", 0, 6.1, 0, 2.2, 0.5, 2.2, c }, { "b", 0, 5.95, -1.1, 1.5, 0.2, 1, c } }) do table.insert(l, q) end
		return l
	end
	function C.name(m, text, c, y)
		local a = Instance.new("Attachment") a.Position = Vector3.new(0, y or 7.4, 0)
		local p = Instance.new("Part") p.Anchored, p.CanCollide, p.CanQuery, p.Transparency, p.Size = true, false, false, 1, Vector3.one * 0.2 p.CFrame = CFrame.new() p.Parent = m a.Parent = p
		local g = new("BillboardGui", a, { Size = UDim2.fromScale(6, 1), MaxDistance = 90 })
		new("UIStroke", new("TextLabel", g, { Size = UDim2.fromScale(1, 1), Text = text, TextColor3 = hex(c or "ffffff") }), { Thickness = 2, Color = UI.INK })
	end
	function C.drop(id) local b = C.bots[id] if b then b.m:Destroy() C.bots[id] = nil end end
	function C.clear() for id in pairs(C.bots) do C.drop(id) end end
	-- the server's newest places: { id, x * 10, y * 10, z * 10, ... } in one flat list
	function C.move(l)
		local seen = {}
		for i = 1, #l, 4 do
			local id, to = l[i], Vector3.new(l[i + 1] / 10, l[i + 2] / 10, l[i + 3] / 10)
			seen[id] = true
			local b = C.bots[id]
			if not b then
				local m = Kit.static(opts.art(id, C.who[id] or { "Bot", "ffffff", 0 }), CFrame.new(), 1, folder, false)
				if C.who[id] and not opts.quiet then C.name(m, C.who[id][1], nil, opts.tagY) end
				m.WorldPivot = CFrame.new()
				b = { m = m, at = to, to = to, a = 0, id = id }
				C.bots[id] = b
			end
			if (to - b.at).Magnitude > 45 then b.at = to end
			b.to = to
		end
		for id in pairs(C.bots) do if not seen[id] then C.drop(id) end end
	end
	RS.RenderStepped:Connect(function(dt)
		local t = os.clock()
		for id, b in pairs(C.bots) do
			local v = (b.to - b.at) * Vector3.new(1, 0, 1)
			b.at = b.at:Lerp(b.to, math.min(1, dt * 11))
			b.go = v.Magnitude > 0.35
			if b.go then local a = math.atan2(-v.X, -v.Z) b.a += ((a - b.a + math.pi) % (2 * math.pi) - math.pi) * math.min(1, dt * 10) end
			b.m:PivotTo(opts.pose(b, t, id))
		end
	end)
	-- a vote for the next round, while everybody waits
	local vote, cards, picked = UI.scaled(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.56), Size = UDim2.fromOffset(660, 150), BackgroundTransparency = 1, Visible = false })), {}, 0
	local voteL = new("TextLabel", vote, { Size = UDim2.fromOffset(660, 28), Text = "What do we play next?" }) new("UIStroke", voteL, { Thickness = 2, Color = UI.INK })
	for i = 1, 3 do
		local b = UI.btn(vote, "", hex("4b3f8a"), { Position = UDim2.fromOffset((i - 1) * 222, 34), Size = UDim2.fromOffset(214, 112) }, function() picked = i UI.send("vote", i) end)
		local e = UI.edge(b, UI.WHITE, 0.6, 3)
		cards[i] = { b = b, n = new("TextLabel", b, { Position = UDim2.fromScale(0, 0), Size = UDim2.fromScale(1, 0.36), TextColor3 = hex("ffe45c") }), d = new("TextLabel", b, { Position = UDim2.fromScale(0, 0.4), Size = UDim2.fromScale(1, 0.36), TextWrapped = true, Font = Enum.Font.GothamBold }), v = new("TextLabel", b, { Position = UDim2.fromScale(0, 0.78), Size = UDim2.fromScale(1, 0.32) }) }
	end
	local options
	function UI.on.vote(l) options, picked = #l > 0 and l or nil, 0 for i, c in ipairs(cards) do local q = l[i] c.b.Visible = q ~= nil if q then c.n.Text, c.d.Text, c.v.Text = q[1], q[2], "" end end end
	function UI.on.votes(l) for i, c in ipairs(cards) do c.v.Text = (l[i] or 0) > 0 and string.rep("🙋", math.min(8, l[i])) or "" end end
	function UI.on.chosen(n) options = nil UI.say("Next: " .. n, "ffe45c", 3) UI.tune({ 1.5, 2 }) end
	-- emojis over people's heads
	local tray = (UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0, 0), Position = UDim2.new(0, 10, 0, 0), Size = UDim2.fromOffset(#A.EMOJI * 50 + 8, 54), BackgroundTransparency = 0.2, Visible = false }), 14))
	local smile = (new("Frame", UI.gui, { Position = UDim2.new(0, 10, 0, 0), Size = UDim2.fromOffset(44, 44), BackgroundTransparency = 1 }))
	UI.btn(smile, "😀", hex("3fbf8f"), { Size = UDim2.fromOffset(44, 44) }, function() tray.Visible = not tray.Visible end)
	local trayS, smileS = new("UIScale", tray), new("UIScale", smile)
	for i, e in ipairs(A.EMOJI) do UI.btn(tray, e, hex("4b3f8a"), { Position = UDim2.fromOffset(6 + (i - 1) * 50, 5), Size = UDim2.fromOffset(44, 44) }, function() tray.Visible = false UI.send("emote", i) end) end
	local function emoji(at, i) local a = new("Attachment", W.Terrain, { WorldPosition = at }) local g = new("BillboardGui", a, { Size = UDim2.fromScale(3.4, 3.4), MaxDistance = 140 }) new("TextLabel", g, { Size = UDim2.fromScale(1, 1), Text = A.EMOJI[i] or "" }) return a end
	local moods = {}
	function UI.on.emote(user, id, i) -- a player (by user id) or a bot (by its number)
		local key = user .. ":" .. id
		if moods[key] then moods[key].a:Destroy() end
		moods[key] = { a = emoji(Vector3.new(0, -500, 0), i), user = user, id = id, t = os.clock() }
		if user == me.UserId then UI.snd("ping", 1.4, 0.3) end
	end
	RS.RenderStepped:Connect(function()
		local t = os.clock()
		local v = W.CurrentCamera.ViewportSize
		local tall = v.Y > v.X
		local k = math.max(math.clamp(math.min(v.X / 1150, v.Y / 640), 0.5, 1.25), tall and math.min(0.74, v.X / 430) or 0.66) -- as big as the corner buttons in UI.lua, and just under them
		smileS.Scale, trayS.Scale = k, k
		smile.Position, tray.Position = UDim2.new(0, 10, 0, 10 + 158 * k), tall and UDim2.new(0, 10, 0, 10 + 208 * k) or UDim2.new(0, 10 + 50 * k, 0, 5 + 158 * k)
		vote.Visible = options ~= nil and C.attr("State", "break") == "break" and not UI.isOpen()
		if vote.Visible then for i, c in ipairs(cards) do c.b.BackgroundColor3 = picked == i and UI.GREEN or hex("4b3f8a") end voteL.Text = ("What do we play next?  %d"):format(C.left()) end
		for key, m in pairs(moods) do
			local at
			if m.user > 0 then for _, p in ipairs(Players:GetPlayers()) do if p.UserId == m.user then local r = C.body(p) at = r and r.Position - Vector3.new(0, 3, 0) end end else at = C.at(m.id) end
			if t - m.t > 2.6 or not at then m.a:Destroy() moods[key] = nil else m.a.WorldPosition = at + Vector3.new(0, 9.6 + math.abs(math.sin((t - m.t) * 7)) * math.max(0, 1.4 - (t - m.t)), 0) end
		end
	end)
	function UI.on.who(l) C.who = {} for id, q in pairs(l) do C.who[tonumber(id)] = q end end
	function UI.on.pos(l) C.move(l) end
	return C
end
---------------------------------------------------------------- server side: who plays this round
function A.server(B, D)
	local S = { who = {}, state = "break" }
	local rnd, votes, open, last = Random.new(), {}, nil, 0
	local function counts() local l = { 0, 0, 0 } for plr, i in pairs(votes) do if plr.Parent then l[i] += 1 end end return l end
	function B.on.vote(plr, _, i) if open and (i == 1 or i == 2 or i == 3) and open[i] then votes[plr] = i B.all("votes", counts()) end end
	function B.on.emote(plr, p, i)
		if type(i) ~= "number" or not A.EMOJI[i] or os.clock() < (p.moodAt or 0) or plr:GetAttribute("Role") == "hide" then return end
		p.moodAt = os.clock() + 1.5
		B.all("emote", plr.UserId, 0, i)
	end
	function S.mood(p, i) if p.bot and not p.out then B.all("emote", 0, p.id, i) end end -- a bot shows how it feels
	-- the winner wears a crown until somebody else wins, and wins in a row pay more
	function S.win(plr)
		for o, p in pairs(B.people) do if o ~= plr then p.streak = 0 end end
		for _, o in ipairs(Players:GetPlayers()) do local c = o.Character local old = c and c:FindFirstChild("Crown") if old and o ~= plr then old:Destroy() end end
		local p = B.people[plr]
		if not p then return end
		p.streak = (p.streak or 0) + 1
		local c = plr.Character
		if c and c:FindFirstChild("Head") and not c:FindFirstChild("Crown") then
			local f = Instance.new("Folder") f.Name = "Crown"
			A.Kit.stick({ { "c", 0, 1.75, 0, 1.5, 0.5, 1.5, "ffc92f" }, { "k", 0.5, 2.3, 0, 0.5, 0.8, 0.5, "ffc92f" }, { "k", -0.5, 2.3, 0, 0.5, 0.8, 0.5, "ffc92f" }, { "k", 0, 2.3, 0.5, 0.5, 0.8, 0.5, "ffc92f" }, { "k", 0, 2.3, -0.5, 0.5, 0.8, 0.5, "ffc92f" }, { "s", 0, 1.8, -0.76, 0.3, 0.3, 0.2, "ff3f5f" } }, c.Head, CFrame.new(), 1, f)
			f.Parent = c
		end
		if p.streak > 1 then B.say(plr, ("%d wins in a row! Bonus +%d coins"):format(p.streak, B.earn(plr, 20 * math.min(10, p.streak))), "ffd23f") end
	end
	function S.name() local l = {} for id, p in pairs(S.who) do l[tostring(id)] = { p.name, p.c, p.plr and p.plr.UserId or 0 } end B.all("who", l) end
	function S.me(plr) for _, p in pairs(S.who) do if p.plr == plr then return p end end end
	function S.pos(p) if p.plr then local r = B.body(p.plr) return r and r.Position - Vector3.new(0, 3, 0) or nil end return Vector3.new(p.x, p.y or 0, p.z) end
	function S.put(plr, cf) local r, h = B.body(plr) if r then r.CFrame = cf r.AssemblyLinearVelocity = Vector3.zero return h end end
	function S.free() local i = 1 while S.who[i] do i += 1 end return i end
	function S.set(k, secs) S.state = k workspace:SetAttribute("State", k) if secs then workspace:SetAttribute("Ends", workspace:GetServerTimeNow() + secs) end end
	-- the pause between rounds; with nobody here it waits
	-- choices: { { n, d, ... } } people vote for one of three; returns the number of the winner
	function S.pause(secs, choices)
		local three = {}
		votes, open = {}, nil
		if choices then
			local l = {} for i in ipairs(choices) do if i ~= last then table.insert(l, i) end end
			while #three < 3 and #l > 0 do table.insert(three, table.remove(l, rnd:NextInteger(1, #l))) end
			open = {} for i, k in ipairs(three) do open[i] = { choices[k].n, choices[k].d or "" } end
			S.open = open
			B.all("vote", open)
		end
		S.set("break", secs)
		local e = os.clock() + secs
		while os.clock() < e do task.wait(0.2) if not next(B.people) then e = os.clock() + 4 workspace:SetAttribute("Ends", workspace:GetServerTimeNow() + 4) end end
		if not choices then return end
		local c, best = counts(), 1
		for i = 2, #three do if c[i] > c[best] or c[i] == c[best] and rnd:NextNumber() < 0.5 then best = i end end
		open, S.open = nil, nil
		last = three[best]
		B.all("chosen", choices[last].n)
		return last
	end
	table.insert(B.ready, function(plr) if S.open then B.tell(plr, "vote", S.open) end end)
	-- now and then a bot has something to say
	task.spawn(function() while true do task.wait(rnd:NextNumber(4, 8)) if S.state == "play" and not S.quiet then local l = {} for _, p in pairs(S.who) do if p.bot and not p.out then table.insert(l, p) end end if #l > 0 then S.mood(l[rnd:NextInteger(1, #l)], rnd:NextInteger(1, #A.EMOJI)) end end end end)
	function S.ready() local l = {} for plr in pairs(B.people) do if B.body(plr) then table.insert(l, plr) end end return l end
	function S.places() local l = {} for id, p in pairs(S.who) do if p.bot and not p.out then local v = S.pos(p) for _, n in ipairs({ id, math.floor(v.X * 10), math.floor(v.Y * 10), math.floor(v.Z * 10) }) do table.insert(l, n) end end end return l end
	return S
end
return A

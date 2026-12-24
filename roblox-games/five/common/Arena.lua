-- Shared by the party games (spot, bomb, sumo): drawing the bots, the list of players and the clock
local Players, RS = game:GetService("Players"), game:GetService("RunService")
local A = {}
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
	function UI.on.who(l) C.who = {} for id, q in pairs(l) do C.who[tonumber(id)] = q end end
	function UI.on.pos(l) C.move(l) end
	return C
end
---------------------------------------------------------------- server side: who plays this round
function A.server(B, D)
	local S = { who = {}, state = "break" }
	function S.name() local l = {} for id, p in pairs(S.who) do l[tostring(id)] = { p.name, p.c, p.plr and p.plr.UserId or 0 } end B.all("who", l) end
	function S.me(plr) for _, p in pairs(S.who) do if p.plr == plr then return p end end end
	function S.pos(p) if p.plr then local r = B.body(p.plr) return r and r.Position - Vector3.new(0, 3, 0) or nil end return Vector3.new(p.x, p.y or 0, p.z) end
	function S.put(plr, cf) local r, h = B.body(plr) if r then r.CFrame = cf r.AssemblyLinearVelocity = Vector3.zero return h end end
	function S.free() local i = 1 while S.who[i] do i += 1 end return i end
	function S.set(k, secs) S.state = k workspace:SetAttribute("State", k) if secs then workspace:SetAttribute("Ends", workspace:GetServerTimeNow() + secs) end end
	-- the pause between rounds; with nobody here it waits
	function S.pause(secs)
		S.set("break", secs)
		local e = os.clock() + secs
		while os.clock() < e do task.wait(0.2) if not next(B.people) then e = os.clock() + 4 workspace:SetAttribute("Ends", workspace:GetServerTimeNow() + 4) end end
	end
	function S.ready() local l = {} for plr in pairs(B.people) do if B.body(plr) then table.insert(l, plr) end end return l end
	function S.places() local l = {} for id, p in pairs(S.who) do if p.bot and not p.out then local v = S.pos(p) for _, n in ipairs({ id, math.floor(v.X * 10), math.floor(v.Y * 10), math.floor(v.Z * 10) }) do table.insert(l, n) end end end return l end
	return S
end
return A

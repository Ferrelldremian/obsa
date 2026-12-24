-- Kitchen Defence: draws the bugs, the machines and their shots, and the building cards
local Players, RS, Run, TS, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local folder = Instance.new("Folder") folder.Name = "Drawn" folder.Parent = W
local tint = new("ColorCorrectionEffect", game:GetService("Lighting"), {})
local function A(k, d) local v = W:GetAttribute(k) if v == nil then return d end return v end
local function body() local c = me.Character local r = c and c:FindFirstChild("HumanoidRootPart") return r end
---------------------------------------------------------------- dials
local bar = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(400, 74), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
local waveL = new("TextLabel", bar, { Position = UDim2.fromOffset(12, 6), Size = UDim2.fromOffset(376, 34), TextColor3 = hex("ffe45c") })
local cakeB = UI.round(new("Frame", bar, { Position = UDim2.fromOffset(16, 46), Size = UDim2.fromOffset(368, 18), BackgroundColor3 = hex("5a3f5a") }), 9)
local cakeF = UI.round(new("Frame", cakeB, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex("ff7aa8") }), 9)
local cakeL = new("TextLabel", cakeB, { Size = UDim2.fromScale(1, 1), ZIndex = 3 }) new("UIStroke", cakeL, { Thickness = 1.5, Color = UI.INK })
local crumb = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 12), Size = UDim2.fromOffset(170, 48), BackgroundColor3 = hex("8a5a2f") }), 20), nil, 0.4, 3))
new("TextLabel", crumb, { Position = UDim2.fromOffset(10, 9), Size = UDim2.fromOffset(30, 30), Text = "🍪" })
local crumbL = new("TextLabel", crumb, { Position = UDim2.fromOffset(48, 8), Size = UDim2.fromOffset(110, 32), Text = "0" })
local goB = UI.scaled(UI.btn(UI.gui, "START WAVE ▶", UI.GREEN, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 72), Size = UDim2.fromOffset(170, 46) }, function() UI.send("go") end))
---------------------------------------------------------------- what the bugs look like (they look towards -Z)
local function legs(l, n, w, y, z0, gap, c) for i = 0, n - 1 do for s = -1, 1, 2 do table.insert(l, { "b", s * w, y, z0 + i * gap, 1.5, 0.22, 0.22, c, 0, s * (i - 1) * 0.4, s * -0.55 }) end end return l end
local function eyes(l, y, z, s, w) for x = -1, 1, 2 do table.insert(l, { "s", x * w, y, z, s, s, s, "ffffff" }) table.insert(l, { "s", x * w, y, z - s * 0.36, s * 0.5, s * 0.5, s * 0.5, "14101c" }) end return l end
local function ant(c) return eyes(legs({ { "s", 0, 1.1, 1.5, 1.7, 1.5, 2.1, c }, { "s", 0, 1, 0, 1.1, 1, 1.3, c }, { "s", 0, 1.3, -1.3, 1.5, 1.4, 1.4, c }, { "b", 0.4, 2.3, -1.9, 0.14, 1.2, 0.14, c, -0.4, 0, -0.3 }, { "b", -0.4, 2.3, -1.9, 0.14, 1.2, 0.14, c, -0.4, 0, 0.3 } }, 3, 1, 0.6, -0.6, 0.6, "3a1a14"), 1.6, -1.8, 0.6, 0.4) end
local ART = {
	ant("c9503a"),
	eyes(legs({ { "s", 0, 0.9, 0.4, 2, 1.2, 3.6, "8a5428" }, { "b", 0, 1.5, 0.8, 0.1, 0.1, 2.4, "4a2a14" }, { "s", 0, 0.9, -1.6, 1.3, 1, 1.1, "6a3c1c" }, { "b", 0.7, 1.6, -2.8, 0.12, 0.12, 2, "4a2a14", 0.5, 0.4 }, { "b", -0.7, 1.6, -2.8, 0.12, 0.12, 2, "4a2a14", 0.5, -0.4 } }, 3, 1.3, 0.5, -0.8, 1, "4a2a14"), 1.2, -2, 0.55, 0.36),
	eyes(legs({ { "s", 0, 1.2, 0.3, 2.8, 2.4, 3.2, "2fa078" }, { "b", 0, 2.36, 0.3, 0.12, 0.2, 2.4, "145a40" }, { "s", 0.8, 1.9, 0.7, 0.8, 0.6, 0.8, "7dffc0" }, { "s", -0.8, 1.9, -0.1, 0.8, 0.6, 0.8, "7dffc0" }, { "s", 0, 1, -1.6, 1.6, 1.3, 1.2, "1f3a34" }, { "k", 0, 1.7, -2.4, 0.5, 1.5, 0.5, "1f3a34", -0.9 } }, 3, 1.5, 0.5, -0.6, 0.9, "14241f"), 1.3, -2.1, 0.55, 0.45),
	eyes({ { "s", 0, 1.2, 0.4, 1.6, 1.5, 2.3, "4f5578" }, { "s", 0, 1.3, -1.1, 1.5, 1.4, 1.2, "3a3f58" }, { "s", 1.7, 2, 0.6, 2.8, 0.14, 1.4, "e0f4ff", 0, 0.4, 0.2, "l" }, { "s", -1.7, 2, 0.6, 2.8, 0.14, 1.4, "e0f4ff", 0, -0.4, -0.2, "l" }, { "s", 0.55, 1.6, -1.4, 0.9, 1, 0.8, "ff4b4b" }, { "s", -0.55, 1.6, -1.4, 0.9, 1, 0.8, "ff4b4b" } }, 1.7, -1.8, 0.35, 0.55),
	eyes({ { "s", 0, 1.2, 3.6, 1.8, 1.8, 1.8, "7dc42f" }, { "s", 0, 1.4, 2.2, 2, 2.1, 2, "9fe04f" }, { "s", 0, 1.2, 0.8, 2, 2, 2, "7dc42f" }, { "s", 0, 1.4, -0.6, 2, 2.1, 2, "9fe04f" }, { "s", 0, 1.6, -2.1, 2.3, 2.3, 2.1, "ffb52e" }, { "c", 0.6, 3, -2.3, 0.14, 1.2, 0.14, "2b2140", 0, 0, -0.3 }, { "c", -0.6, 3, -2.3, 0.14, 1.2, 0.14, "2b2140", 0, 0, 0.3 }, { "s", 0.8, 3.6, -2.3, 0.4, 0.4, 0.4, "e8302f" }, { "s", -0.8, 3.6, -2.3, 0.4, 0.4, 0.4, "e8302f" } }, 2, -3, 0.7, 0.5),
	eyes(legs({ { "s", 0, 1.7, 1, 2.6, 2.3, 2.8, "7a4fc0" }, { "s", 0, 1.4, -0.9, 1.7, 1.5, 1.5, "5a3690" }, { "b", 0, 2.9, 1, 0.4, 0.2, 1.2, "8dff7a", 0, 0, 0, "n" }, { "b", 0, 2.9, 1, 1.2, 0.2, 0.4, "8dff7a", 0, 0, 0, "n" } }, 4, 1.8, 1, -1, 0.7, "3a2060"), 1.7, -1.6, 0.6, 0.4),
}
do
	local q = ant("e0402f") for _, s in ipairs({ { "c", 0, 2.1, -1.2, 1.1, 0.4, 1.1, "ffd23f" }, { "k", 0, 2.6, -1.7, 0.35, 0.8, 0.35, "ffd23f" }, { "k", 0.45, 2.6, -1.1, 0.35, 0.8, 0.35, "ffd23f" }, { "k", -0.45, 2.6, -1.1, 0.35, 0.8, 0.35, "ffd23f" }, { "s", 0, 1.2, 2.6, 2.2, 2, 2.6, "b02a24" } }) do table.insert(q, s) end
	local function mouse(c, c2) return eyes({ { "s", 0, 1.3, 0.6, 2.4, 2.2, 3.4, c }, { "s", 0, 1.6, -1.4, 1.8, 1.7, 1.9, c }, { "s", 0, 1.4, -2.4, 0.9, 0.8, 0.9, c2 }, { "s", 0, 1.5, -2.9, 0.4, 0.4, 0.4, "ff7aa8" }, { "s", 0.8, 2.7, -1, 1.3, 1.3, 0.35, c }, { "s", -0.8, 2.7, -1, 1.3, 1.3, 0.35, c }, { "s", 0.8, 2.7, -1.15, 0.8, 0.8, 0.3, "ffb0c4" }, { "s", -0.8, 2.7, -1.15, 0.8, 0.8, 0.3, "ffb0c4" }, { "c", 0, 0.8, 3.4, 0.24, 3.4, 0.24, "ffb0c4", 1.4 }, { "s", 0.8, 0.3, -0.7, 0.6, 0.5, 1, c2 }, { "s", -0.8, 0.3, -0.7, 0.6, 0.5, 1, c2 }, { "s", 0.9, 0.3, 1.6, 0.7, 0.5, 1.3, c2 }, { "s", -0.9, 0.3, 1.6, 0.7, 0.5, 1.3, c2 } }, 2, -2.1, 0.55, 0.45) end
	ART[7], ART[8], ART[9] = q, mouse("a8acbc", "e4e6ee"), mouse("7a5c50", "b0907c")
	for _, s in ipairs({ { "c", 0, 2.7, -1.5, 1.4, 0.5, 1.4, "ffd23f", 0, 0, 0, "n" }, { "k", 0, 3.3, -2, 0.4, 1, 0.4, "ffd23f", 0, 0, 0, "n" }, { "k", 0.55, 3.3, -1.3, 0.4, 1, 0.4, "ffd23f", 0, 0, 0, "n" }, { "k", -0.55, 3.3, -1.3, 0.4, 1, 0.4, "ffd23f", 0, 0, 0, "n" }, { "b", 0, 2.1, 1.4, 2.3, 0.3, 3, "c9203f", 0.15, 0, 0, "f" } }) do table.insert(ART[9], s) end
end
---------------------------------------------------------------- the machines (they look towards -Z)
local MADE = {
	{ { "b", 0, 2.6, 0, 3.4, 3.2, 4.4, "ff8a2f" }, { "b", 0, 1, 0, 3.6, 0.6, 4.6, "7a3a14" }, { "b", 0.7, 4.3, 0, 0.7, 0.3, 3.2, "2b1a14" }, { "b", -0.7, 4.3, 0, 0.7, 0.3, 3.2, "2b1a14" }, { "b", 0.7, 4.6, 0, 0.5, 1.6, 2.4, "e8b060" }, { "b", -0.7, 4.9, 0, 0.5, 1.6, 2.4, "e8b060" }, { "c", 0, 2.6, -2.4, 1.3, 0.5, 1.3, "ffe6c4", 1.57 }, { "s", 0.8, 3.4, -2.2, 0.7, 0.8, 0.3, "ffffff" }, { "s", -0.8, 3.4, -2.2, 0.7, 0.8, 0.3, "ffffff" }, { "s", 0.8, 3.4, -2.4, 0.35, 0.4, 0.2, "14101c" }, { "s", -0.8, 3.4, -2.4, 0.35, 0.4, 0.2, "14101c" } },
	{ { "c", 0, 2.8, 0, 3, 4, 3, "e8302f" }, { "c", 0, 5.2, 0, 2.2, 1, 2.2, "e8302f" }, { "c", 0, 6, -0.5, 1.4, 1, 1.4, "ffffff", -0.5 }, { "k", 0, 6.9, -1.2, 1, 1.6, 1, "ffffff", -0.9 }, { "b", 0, 2.8, -1.4, 2, 1.8, 0.4, "fff0d8" }, { "s", 0, 2.8, -1.6, 1, 1, 0.3, "e8302f" } },
	{ { "c", 0, 2.4, 0, 4.4, 3, 4.4, "e0302f" }, { "c", 0, 2.4, 0, 4.5, 0.7, 4.5, "ffffff" }, { "c", 0, 4, 0, 4.7, 0.4, 4.7, "c9ccd8" }, { "s", 0.7, 4.5, 0.4, 1.4, 1.3, 1.4, "fff4c8" }, { "s", -0.8, 4.5, 0.6, 1.4, 1.3, 1.4, "ffe9a0" }, { "s", 0, 4.8, -0.7, 1.4, 1.3, 1.4, "fff4c8" }, { "s", 1, 4.4, -1, 1.2, 1.1, 1.2, "ffe9a0" }, { "c", 2.9, 3, 0, 0.5, 1.6, 0.5, "2b2f3a", 0, 0, 1.57 }, { "c", -2.9, 3, 0, 0.5, 1.6, 0.5, "2b2f3a", 0, 0, 1.57 } },
	{ { "c", 0, 1.9, 0, 3, 2, 3, "7a4a2a" }, { "c", 0, 3.4, 0, 2, 1.4, 2, "9a6238" }, { "c", 0, 4.8, 0, 2.8, 1.6, 2.8, "7a4a2a" }, { "s", 0, 6, 0, 1.4, 1.4, 1.4, "d9dde8", 0, 0, 0, "m" }, { "c", 1.2, 6, 0, 0.4, 2.6, 0.4, "d9dde8", 0, 0, 1.57, "m" }, { "s", 2.6, 6.4, 0, 0.9, 0.9, 0.9, "2b1a14" } },
	{ { "b", 0, 3.4, 0, 3.6, 5, 3.6, "bfeaff" }, { "b", 0, 4.6, -1.9, 3.2, 2, 0.3, "eafaff" }, { "b", 0, 2.2, -1.9, 3.2, 2.2, 0.3, "eafaff" }, { "b", 1.2, 4.4, -2.2, 0.3, 1.2, 0.3, "5a9ac0" }, { "b", 1.2, 2.6, -2.2, 0.3, 1.2, 0.3, "5a9ac0" }, { "k", 0.8, 6.8, 0.4, 1.2, 2, 1.2, "7fe0ff", 0, 0, 0, "n" }, { "k", -0.8, 6.5, -0.4, 1, 1.5, 1, "7fe0ff", 0, 0.4, 0, "n" }, { "k", -0.2, 6.4, 1, 0.8, 1.2, 0.8, "7fe0ff", 0, 0.2, 0, "n" } },
	{ { "c", 0, 1.6, 0, 2.6, 1.6, 2.6, "3a3f58" }, { "s", 0, 4.4, 0, 3.6, 3.6, 5, "ffe92f" }, { "s", 0, 4.4, -2.7, 1.2, 1.2, 1.4, "ffd21f" }, { "c", 0, 4.4, -3.5, 0.8, 1.2, 0.8, "ffffff", 1.57, 0, 0, "n" }, { "b", 0, 6.4, 0.6, 0.4, 0.7, 2.6, "3a3f58" }, { "s", 1, 5.4, 2.2, 1.6, 0.3, 0.9, "5fc24a", 0, 0.5, 0.4 } },
	{ { "c", 0, 2.6, 0, 5, 3.4, 5, "aab2c8", 0, 0, 0, "m" }, { "c", 0, 4.6, 0, 5.3, 0.7, 5.3, "d9dde8", 0, 0, 0, "m" }, { "c", 0, 5.6, 0, 2, 2, 2, "2b2f3a" }, { "c", 0, 6.6, 0, 2.4, 0.4, 2.4, "ff4b4b", 0, 0, 0, "n" }, { "c", 0, 3, -2.5, 1.5, 0.3, 1.5, "ffffff", 1.57 }, { "b", 0.2, 3.2, -2.75, 0.16, 0.6, 0.1, "e8302f", 0, 0, -0.6 }, { "c", 3.2, 4, 0, 0.6, 1.8, 0.6, "2b2f3a", 0, 0, 1.57 }, { "c", -3.2, 4, 0, 0.6, 1.8, 0.6, "2b2f3a", 0, 0, 1.57 } },
}
local function map() D.use(A("Map", 1)) TS:Create(tint, TweenInfo.new(1), { TintColor = hex(D.MAP.tint) }):Play() end
W:GetAttributeChangedSignal("Map"):Connect(map) map()
local made, padP = {}, {}
local function read(i) local s = padP[i] and padP[i]:GetAttribute("T") or "" local k, l, o = s:match("(%d+)|(%d+)|(%d+)") return tonumber(k), tonumber(l), tonumber(o) end
local function redraw(i)
	local old = made[i]
	if old then old.m:Destroy() made[i] = nil end
	local k, l = read(i)
	if not k then return end
	local list = table.clone(MADE[k])
	for s = 1, l - 1 do table.insert(list, { "t", 0, 0.7 + s * 0.5, 0, 7 - s * 0.6, 7 - s * 0.6, 0, s == 1 and "4bd0ff" or "ffd23f", 1.57, 0, 0, "n" }) end
	local m = Kit.static(list, CFrame.new(), 0.95 + l * 0.12, folder, false)
	m.WorldPivot = CFrame.new()
	made[i] = { m = m, a = 0, to = 0, at = D.PADS[i] + Vector3.new(0, 0.7, 0), k = k, kick = 0, born = os.clock() }
end
task.spawn(function() local w = W:WaitForChild("World") for i in ipairs(D.PADS) do local p = w:WaitForChild("Pad" .. i) padP[i] = p p:GetAttributeChangedSignal("T"):Connect(function() redraw(i) end) redraw(i) end end)
---------------------------------------------------------------- bugs from the server: 7 bytes each
local bugs = {}
local function drop(id, pop) local b = bugs[id] if not b then return end bugs[id] = nil if pop then local q = D.BUGS[b.k] UI.burst(b.pos + Vector3.new(0, 1.5, 0), q.boss and 40 or 7, { q.c, "ffffff" }, q.boss and 40 or 16, q.boss and 1.6 or 0.6, 0.6) UI.snd("snap", 1.2 + math.random() * 0.5, q.boss and 0.8 or 0.18) end b.m:Destroy() end
function UI.on.bugs(bf)
	local seen = {}
	for o = 0, buffer.len(bf) - 7, 7 do
		local id, k, d, hp, fl = buffer.readu16(bf, o), buffer.readu8(bf, o + 2), buffer.readu16(bf, o + 3) / 20, buffer.readu8(bf, o + 5) / 255, buffer.readu8(bf, o + 6)
		seen[id] = true
		local b, q = bugs[id], D.BUGS[k]
		if not b then
			local m = Kit.static(ART[k], CFrame.new(), q.size * 1.15, folder, false)
			m.WorldPivot = CFrame.new()
			b = { k = k, m = m, d = d, ph = math.random() * 6, a = nil, pos = D.along(d, q.air) }
			local g = new("BillboardGui", m:FindFirstChildWhichIsA("BasePart"), { Size = UDim2.fromScale(q.boss and 12 or 3.6, q.boss and 1.3 or 0.6), StudsOffset = Vector3.new(0, q.size * 3.4, 0), Enabled = false })
			local f = UI.round(new("Frame", g, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex("3a2030") }), 6)
			b.g, b.f = g, UI.round(new("Frame", f, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex(q.boss and "ff4b5f" or "8dff7a") }), 6)
			bugs[id] = b
		end
		if b.hp and hp < b.hp then b.hit = os.clock() end
		b.to, b.hp = d, hp
		b.g.Enabled = hp < 0.995 or q.boss == true
		b.f.Size = UDim2.fromScale(hp, 1)
		if b.fl ~= fl then b.fl = fl if b.ice then b.ice:Destroy() b.ice = nil end if fl >= 2 or fl == 1 then local p = new("Part", folder, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = fl >= 2 and Enum.Material.Ice or Enum.Material.SmoothPlastic, Color = hex(fl >= 2 and "9fe8ff" or "e8302f"), Transparency = fl >= 2 and 0.45 or 0.75, Size = Vector3.one * q.size * (fl >= 2 and 5 or 4) }) b.ice = p p.Parent = b.m end end
	end
	for id in pairs(bugs) do if not seen[id] then drop(id) end end
end
function UI.on.pop(l) for _, id in ipairs(l) do drop(id, true) end end
local shots = {}
local LOOK = { { "e8b060", Vector3.new(0.5, 1.8, 1.8) }, { "e8302f", Vector3.new(1.3, 1.3, 1.3) }, { "fff4c8", Vector3.new(0.9, 0.9, 0.9) }, nil, nil, nil, { "fff0d8", Vector3.new(2.6, 2, 2.6) } }
local function ring(at, r, c, t) local p = new("Part", folder, { Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex(c), Transparency = 0.5, Size = Vector3.new(0.3, 2, 2), CFrame = CFrame.new(at) * CFrame.Angles(0, 0, math.pi / 2) }) TS:Create(p, TweenInfo.new(t), { Size = Vector3.new(0.3, r * 2, r * 2), Transparency = 1 }):Play() task.delay(t, function() p:Destroy() end) end
local lastS = 0
function UI.on.shots(l)
	local t = os.clock()
	for _, s in ipairs(l) do
		local o, b = made[s[1]], bugs[s[2]]
		if o and b then
			local v = b.pos - o.at
			o.to, o.kick = math.atan2(-v.X, -v.Z), 1
			local q = D.TOOLS[o.k]
			if q.all then ring(o.at + Vector3.new(0, 1, 0), q.range, q.freeze and "9fe8ff" or "6a4a34", 0.55) UI.burst(o.at + Vector3.new(0, 6, 0), 8, { q.freeze and "e0faff" or "4a3424", q.c }, 22, 0.8, 0.7)
			elseif q.pierce then
				local a, z = o.at + Vector3.new(0, 4.8, 0), b.pos + Vector3.new(0, 1.4, 0)
				local p = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex("fff24b"), Size = Vector3.new(0.7, 0.7, (z - a).Magnitude), CFrame = CFrame.lookAt((a + z) / 2, z) })
				TS:Create(p, TweenInfo.new(0.25), { Size = Vector3.new(0, 0, (z - a).Magnitude), Transparency = 1 }):Play() task.delay(0.25, function() p:Destroy() end)
				UI.burst(z, 5, { "fff24b", "ffffff" }, 16, 0.5, 0.4)
			else local p = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Color = hex(LOOK[o.k][1]), Size = LOOK[o.k][2], Material = Enum.Material.SmoothPlastic }) if o.k ~= 1 then p.Shape = Enum.PartType.Ball end table.insert(shots, { p = p, a = o.at + Vector3.new(0, 4.6, 0), b = b, z = b.pos, t = t, len = math.clamp(v.Magnitude / 90, 0.12, 0.4), q = q, hop = q.splash and 8 or 2 }) end
			if t - lastS > 0.07 then lastS = t UI.snd(q.pierce and "ping" or q.all and "whoosh" or o.k == 7 and "thud" or "snap", q.pierce and 2.4 or 0.8 + math.random() * 0.4, 0.13) end
		end
	end
end
function UI.on.swat(uid, at) ring(Vector3.new(at.X, 0.8, at.Z), 8, "ffffff", 0.25) UI.burst(Vector3.new(at.X, 1.5, at.Z), 6, { "ffffff", "ffe45c" }, 16, 0.5, 0.35) if uid == me.UserId then UI.snd("whoosh", 1.5, 0.35) UI.snd("thud", 1.5, 0.3, 0.05) end end
function UI.on.built(i) UI.burst(D.PADS[i] + Vector3.new(0, 3, 0), 16, { "ffffff", "ffe45c", "7fd0e8" }, 22, 0.7, 0.7) UI.snd("button", 1.1, 0.5) end
function UI.on.wave(w, k) local q = D.BUGS[k] if q.boss then UI.big("BOSS: " .. q.n .. "!", "Everybody to the path!", "ff5f6f", 3.4) UI.tune({ 0.6, 0.6, 0.5, 0.5 }) else UI.big("WAVE " .. w, (q.air and "Look up! Flies take the short way" or q.shell and "Beetles have hard shells" or q.heal and "Spiders heal their friends" or q.split and "Caterpillars fall apart into ants" or "Here they come!"), "ffffff", 2.4) UI.tune({ 0.8, 1, 1.2 }) end end
function UI.on.clear(w, c, cr, clean) UI.big(clean and "PERFECT!" or "WAVE CLEARED!", ("+%d coins   +%d crumbs"):format(c, cr), clean and "ffd23f" or "8dff7a", 2.4) UI.tune({ 1.2, 1.5, 2 }) end
function UI.on.boss(n, c) UI.big(n .. " IS GONE!", "+" .. c .. " coins for everybody", "ffd23f", 3.2) UI.tune({ 1, 1.25, 1.5, 2 }) end
local shake = 0
function UI.on.bite(n, k) shake = math.min(1.6, 0.3 + k * 0.15) UI.say(("%s ate %d slice%s of cake!"):format(n, k, k == 1 and "" or "s"), "ff6a6a", 2) UI.snd("thud", 0.6, 0.6) end
function UI.on.over(w, c, rec) shake = 1.6 UI.big("NO MORE CAKE!", ("You held out %d wave%s   +%s coins%s"):format(w, w == 1 and "" or "s", UI.nice(c), rec and "   NEW RECORD!" or ""), "ff6a6a", 8) UI.tune({ 1, 0.8, 0.6, 0.5 }) end
function UI.on.fresh() UI.big(D.MAP.n:upper(), "A new table and a fresh cake. Build before the bugs come back!", "ffffff", 3) end
function UI.changed(s) UI.chipL.Text = ("🎂 Best wave %d  ·  🐛 %s"):format(s.st.Best or 0, UI.nice(s.st.Squashed or 0)) end
---------------------------------------------------------------- the building cards
local deck = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -12), Size = UDim2.fromOffset(730, 142), BackgroundTransparency = 0.15, Visible = false }), 18), nil, 0.5, 3))
local nameL = new("TextLabel", deck, { Position = UDim2.fromOffset(16, 8), Size = UDim2.fromOffset(698, 24) })
local cards = {}
local at, was = nil, nil
for k, q in ipairs(D.TOOLS) do
	local b = UI.round(new("TextButton", deck, { Position = UDim2.fromOffset(12 + (k - 1) * 101, 38), Size = UDim2.fromOffset(96, 94), BackgroundColor3 = hex(q.c), Text = "" }), 14)
	new("TextLabel", b, { Position = UDim2.fromOffset(0, 5), Size = UDim2.fromOffset(96, 38), Text = q.icon })
	local n = new("TextLabel", b, { Position = UDim2.fromOffset(4, 45), Size = UDim2.fromOffset(88, 18), Text = q.n }) new("UIStroke", n, { Thickness = 2, Color = UI.INK })
	local c = new("TextLabel", b, { Position = UDim2.fromOffset(4, 66), Size = UDim2.fromOffset(88, 22) }) new("UIStroke", c, { Thickness = 2, Color = UI.INK })
	b.Activated:Connect(function() if at then UI.send("build", at, k) UI.snd("click", 1, 0.5) end end)
	b.MouseEnter:Connect(function() nameL.Text = q.d end)
	cards[k] = { b = b, c = c }
end
local upB = UI.btn(deck, "", UI.GREEN, { Position = UDim2.fromOffset(150, 46), Size = UDim2.fromOffset(260, 78) }, function() if at then UI.send("raise", at) end end)
local sellB = UI.btn(deck, "", UI.RED, { Position = UDim2.fromOffset(430, 46), Size = UDim2.fromOffset(160, 78) }, function() if at then UI.send("sell", at) end end)
local range = new("Part", folder, { Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex("4bd0ff"), Transparency = 1, Size = Vector3.new(0.1, 2, 2) })
local swat = UI.action("🍳\nSWAT", -26, -170, 108, "ff8a2f", Enum.KeyCode.F, function(o) o.wait(0.55) UI.send("swat") end)
UIS.InputBegan:Connect(function(i, busy) if busy then return end if i.UserInputType == Enum.UserInputType.MouseButton1 then swat.go() end local n = i.KeyCode.Value - Enum.KeyCode.One.Value + 1 if at and n >= 1 and n <= #D.TOOLS then local k = read(at) if not k then UI.send("build", at, n) elseif n == 1 then UI.send("raise", at) end end end)
local function cardsNow()
	local r = body()
	at = nil
	if r and A("State") ~= "over" then local bd = 9 for i, v in ipairs(D.PADS) do local d = ((v - r.Position) * Vector3.new(1, 0, 1)).Magnitude if d < bd then at, bd = i, d end end end
	local money = me:GetAttribute("Crumbs") or 0
	deck.Visible = at ~= nil and not UI.isOpen()
	range.Transparency = 1
	if not at then was = nil return end
	local k, l, o = read(at)
	local best = math.max(UI.me and UI.me.st.Best or 0, A("Wave", 0))
	if was ~= at .. tostring(k) .. tostring(l) then was = at .. tostring(k) .. tostring(l) nameL.Text = k and ("%s  ·  level %d of 3"):format(D.TOOLS[k].n, l) or "Pick a machine for this plate" end
	for i, c in ipairs(cards) do
		local q = D.TOOLS[i]
		c.b.Visible = k == nil
		local open = best >= q.at
		c.c.Text = open and "🍪 " .. q.cost or "🔒 wave " .. q.at
		c.b.BackgroundTransparency = open and money >= q.cost and 0 or 0.6
		c.c.TextColor3 = open and money < q.cost and hex("ff9a9a") or UI.WHITE
	end
	upB.Visible, sellB.Visible = k ~= nil, k ~= nil and o == me.UserId
	if k then
		local q = D.TOOLS[k]
		local mine = o == 0 or o == me.UserId
		upB.Text = l >= 3 and "TOP LEVEL ⭐" or not mine and "NOT YOURS" or ("UPGRADE  🍪 %d"):format(D.price(q, l + 1))
		upB.BackgroundColor3 = l < 3 and mine and money >= D.price(q, l + 1) and UI.GREEN or hex("5a5070")
		local spent = 0 for i = 1, l do spent += D.price(q, i) end
		sellB.Text = ("SELL  +%d"):format(math.floor(spent * 0.7))
		local _, rg = D.power(q, l)
		rg += o == me.UserId and UI.me and UI.me.up.range or 0
		range.Transparency, range.Size, range.CFrame = 0.82, Vector3.new(0.1, rg * 2, rg * 2), CFrame.new(D.PADS[at] + Vector3.new(0, 0.45, 0)) * CFrame.Angles(0, 0, math.pi / 2)
	end
end
task.spawn(function() while true do cardsNow() task.wait(0.12) end end)
---------------------------------------------------------------- every frame
local cam, eye, zoom = W.CurrentCamera, nil, 1
UIS.InputChanged:Connect(function(i, busy) if i.UserInputType == Enum.UserInputType.MouseWheel and not busy then zoom = math.clamp(zoom - i.Position.Z * 0.1, 0.6, 1.7) end end)
UIS.TouchPinch:Connect(function(_, _, v) zoom = math.clamp(zoom - v * 0.02, 0.6, 1.7) end)
Run:BindToRenderStep("Above", Enum.RenderPriority.Camera.Value + 1, function(dt) -- the kitchen from above, so you can see the bugs coming
	local r = body()
	if not r or W:GetAttribute("FreeCam") then return end
	cam.CameraType = Enum.CameraType.Scriptable
	eye = eye and eye:Lerp(r.Position, math.min(1, dt * 8)) or r.Position
	shake = math.max(0, shake - dt * 1.7)
	local t = os.clock() * 15
	cam.CFrame = CFrame.lookAt(eye + Vector3.new(0, 46, 38) * zoom, eye + Vector3.new(0, 0, 4)) * CFrame.new(math.noise(t, 1) * shake * 2, math.noise(t, 6) * shake * 2, 0)
end)
Run.RenderStepped:Connect(function(dt)
	local t = os.clock()
	for _, b in pairs(bugs) do
		local q = D.BUGS[b.k]
		b.d += (b.to - b.d) * math.min(1, dt * 9)
		local p, v = D.along(b.d, q.air)
		local a = math.atan2(-v.X, -v.Z)
		b.a = b.a and b.a + ((a - b.a + math.pi) % (2 * math.pi) - math.pi) * math.min(1, dt * 9) or a
		b.pos = p + Vector3.new(0, q.air and 6 + math.sin(t * 4 + b.ph) or 0.2, 0)
		local ice = b.fl and b.fl >= 2
		local wob = ice and 0 or math.sin(t * q.speed * 1.6 + b.ph)
		local hit = b.hit and t - b.hit < 0.12 and 0.3 or 0
		b.m:PivotTo(CFrame.new(b.pos + Vector3.new(0, math.abs(wob) * 0.35 * q.size + hit, 0)) * CFrame.Angles(hit, b.a + wob * 0.09, wob * 0.07))
		if b.ice then b.ice.CFrame = CFrame.new(b.pos + Vector3.new(0, q.size * 1.4, 0)) end
	end
	for _, o in pairs(made) do
		o.a += ((o.to - o.a + math.pi) % (2 * math.pi) - math.pi) * math.min(1, dt * 12)
		o.kick = math.max(0, o.kick - dt * 6)
		local k = math.min(1, (t - o.born) / 0.35)
		o.m:PivotTo(CFrame.new(o.at + Vector3.new(0, (1 - k) * 8 + o.kick * 0.5, 0)) * CFrame.Angles(0, o.a, 0) * CFrame.Angles(o.kick * 0.22, 0, 0))
	end
	for i = #shots, 1, -1 do
		local s = shots[i]
		local k = (t - s.t) / s.len
		if s.b.m.Parent then s.z = s.b.pos end
		if k >= 1 then s.p:Destroy() table.remove(shots, i) UI.burst(s.z + Vector3.new(0, 1, 0), s.q.splash and 10 or 3, { s.q.c, "ffffff" }, s.q.splash and 24 or 10, s.q.splash and 1 or 0.4, 0.5) if s.q.splash then ring(s.z + Vector3.new(0, 0.6, 0), s.q.splash, s.q.c, 0.3) end
		else s.p.CFrame = CFrame.new(s.a:Lerp(s.z + Vector3.new(0, 1, 0), k) + Vector3.new(0, math.sin(k * math.pi) * s.hop, 0)) * CFrame.Angles(t * 14, 0, t * 9) end
	end
	local st, left, w = A("State", "wait"), math.max(0, math.ceil(A("Ends", 0) - W:GetServerTimeNow())), A("Wave", 0)
	waveL.Text = st == "wait" and ("Wave %d in %d"):format(w + 1, left) or st == "over" and "The cake is gone..." or ("WAVE %d"):format(w)
	local c = A("Cake", D.CAKE)
	cakeF.Size, cakeL.Text = UDim2.fromScale(c / D.CAKE, 1), ("🎂 %d of %d slices left"):format(c, D.CAKE)
	crumbL.Text = UI.nice(me:GetAttribute("Crumbs") or 0)
	goB.Visible = st == "wait" and left > 1
	UI.tip(not at and st == "wait" and w == 0 and "Walk to a round plate to build your first machine" or nil)
end)

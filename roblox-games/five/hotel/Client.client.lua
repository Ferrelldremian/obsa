-- Monster Hotel: draws the monsters, what they want, the trays, and the hotel seen like a doll's house
local Players, RS, Run, TS, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local folder = Instance.new("Folder") folder.Name = "Drawn" folder.Parent = W
local function body(plr) local c = (plr or me).Character return c and c:FindFirstChild("HumanoidRootPart") end
local V = Vector3.new
---------------------------------------------------------------- the monsters (they look towards -Z)
local function face(l, y, z, s, w, white) for x = -1, 1, 2 do table.insert(l, { "s", x * w, y, z, s, s * 1.15, s * 0.6, white or "ffffff" }) table.insert(l, { "s", x * w, y, z - s * 0.24, s * 0.5, s * 0.6, s * 0.4, "14101c" }) end return l end
local function arms(l, y, w, c, up) for x = -1, 1, 2 do table.insert(l, { "b", x * w, y, up and -1 or 0, 0.7, up and 0.7 or 2, up and 2.2 or 0.7, c, 0, 0, up and 0 or x * 0.25 }) end return l end
local ART = {
	face({ { "s", 0, 3.4, 0, 3.4, 4, 3.2, "f4f8ff" }, { "c", 0, 2, 0, 3.2, 2.4, 3.1, "f4f8ff" }, { "k", 1, 0.6, 0, 1.2, -1.2, 1.2, "f4f8ff" }, { "s", 0.9, 0.9, 0.3, 1.3, 1.2, 1.3, "f4f8ff" }, { "s", -0.9, 0.9, -0.3, 1.3, 1.2, 1.3, "f4f8ff" }, { "s", 0, 2.9, -1.5, 0.7, 0.9, 0.3, "2b2140" }, { "s", 1.7, 2.8, -0.6, 0.9, 1.2, 0.9, "f4f8ff" }, { "s", -1.7, 2.8, -0.6, 0.9, 1.2, 0.9, "f4f8ff" } }, 3.9, -1.4, 0.8, 0.65, "2b2140"),
	face(arms({ { "b", 0.6, 1, 0, 0.9, 2, 0.9, "4a5a8a" }, { "b", -0.6, 1, 0, 0.9, 2, 0.9, "4a5a8a" }, { "b", 0, 3, 0, 2.2, 2.2, 1.2, "a05a4a" }, { "b", 0, 5.1, 0, 2.2, 2.1, 1.9, "8fbf6a" }, { "b", 0, 6.2, 0.1, 2.3, 0.4, 2, "3a4a2a" }, { "b", 0, 4.5, -1, 1, 0.3, 0.2, "3a1a20" }, { "s", 0.7, 5.8, -0.9, 0.6, 0.4, 0.2, "ff8ac4" } }, 3.6, 1.5, "8fbf6a", true), 5.2, -0.95, 0.7, 0.5),
	face({ { "s", 0, 1.6, 0, 4.2, 3.4, 4, "5fe08a" }, { "s", 0, 0.5, 0, 5, 1, 4.8, "4fc878" }, { "s", 0.9, 2.5, 0.5, 0.7, 0.7, 0.7, "c0ffd8" }, { "s", 0, 1.1, -1.9, 1, 0.5, 0.3, "2a5a3a" } }, 2, -1.7, 0.9, 0.7),
	face(arms({ { "b", 0.5, 1, 0, 0.45, 2, 0.45, "f4f0e4" }, { "b", -0.5, 1, 0, 0.45, 2, 0.45, "f4f0e4" }, { "b", 0, 2.1, 0, 1.6, 0.5, 0.8, "f4f0e4" }, { "b", 0, 3.2, 0, 0.4, 2, 0.4, "f4f0e4" }, { "b", 0, 3, 0, 1.9, 0.3, 0.9, "f4f0e4" }, { "b", 0, 3.6, 0, 2.1, 0.3, 1, "f4f0e4" }, { "s", 0, 5.2, 0, 2.2, 2.2, 2, "f4f0e4" }, { "b", 0, 4.3, -0.5, 1.3, 0.6, 1, "e0dac8" } }, 3.1, 1.3, "f4f0e4"), 5.2, -0.9, 0.75, 0.48, "2b2140"),
	face(arms({ { "b", 0.6, 1, 0, 0.9, 2, 0.9, "e8dcb8" }, { "b", -0.6, 1, 0, 0.9, 2, 0.9, "d8c898" }, { "b", 0, 3, 0, 2.2, 2.2, 1.3, "e8dcb8" }, { "b", 0, 2.7, 0, 2.3, 0.2, 1.4, "b8a470", 0, 0, 0.2 }, { "b", 0, 3.5, 0, 2.3, 0.2, 1.4, "b8a470", 0, 0, -0.2 }, { "b", 0, 5.1, 0, 2, 2, 1.8, "e8dcb8" }, { "b", 0, 5.7, 0, 2.1, 0.2, 1.9, "b8a470", 0, 0, 0.2 }, { "b", 0, 5.1, -0.9, 1.7, 0.6, 0.2, "2b2140" }, { "b", 1.4, 1.6, 0.6, 0.4, 2.6, 0.1, "e8dcb8", 0.4 } }, 3.6, 1.5, "e8dcb8", true), 5.1, -1, 0.5, 0.42, "ffe45c"),
	face(arms({ { "k", 0, 2, 0, 3.8, 4, 3.6, "4a2f80" }, { "s", 0, 4.7, 0, 2, 2, 1.9, "9fd07a" }, { "c", 0, 5.7, 0, 4, 0.3, 4, "2b1a50" }, { "k", 0, 7.2, 0, 2.2, 3, 2.2, "2b1a50" }, { "c", 0, 6.1, 0, 2.2, 0.5, 2.2, "ff8a2f" }, { "k", 0, 4.6, -1.2, 0.4, 0.9, 0.5, "7fb05a", -1.3 }, { "s", 1, 4.6, 0.4, 0.8, 2, 1, "ff8a2f" }, { "s", -1, 4.6, 0.4, 0.8, 2, 1, "ff8a2f" } }, 3, 1.5, "4a2f80"), 5, -0.85, 0.55, 0.42),
	face(arms({ { "b", 0.5, 1, 0, 0.8, 2, 0.8, "20182e" }, { "b", -0.5, 1, 0, 0.8, 2, 0.8, "20182e" }, { "b", 0, 3, 0, 2, 2.2, 1.1, "20182e" }, { "b", 0, 3.2, -0.6, 0.9, 1.8, 0.1, "ffffff" }, { "k", 0, 4, -0.7, 0.8, 0.5, 0.3, "e0304a" }, { "b", 0, 2.7, 0.9, 3.6, 3.8, 0.3, "c0203a", 0.1 }, { "b", 1.1, 4.5, 0.6, 0.3, 1.4, 1, "c0203a", 0, 0.3 }, { "b", -1.1, 4.5, 0.6, 0.3, 1.4, 1, "c0203a", 0, -0.3 }, { "s", 0, 5.2, 0, 1.9, 2.1, 1.8, "e8e4f4" }, { "s", 0, 5.9, 0.2, 2, 1.2, 1.9, "14101c" }, { "k", 0, 5.8, -0.8, 0.6, -0.7, 0.4, "14101c" }, { "b", 0.25, 4.5, -0.9, 0.14, 0.4, 0.14, "ffffff" }, { "b", -0.25, 4.5, -0.9, 0.14, 0.4, 0.14, "ffffff" } }, 3.2, 1.3, "20182e"), 5.2, -0.8, 0.55, 0.42),
	face(arms({ { "s", 0, 2.6, 0.2, 3.4, 4, 3.2, "e0503f" }, { "s", 0, 2.4, -1, 2.2, 3, 1.6, "ffd88a" }, { "s", 0, 5.4, -0.3, 2.6, 2.3, 2.6, "e0503f" }, { "s", 0, 5, -1.6, 1.7, 1.2, 1.5, "f07a5f" }, { "k", 0.8, 6.9, 0.2, 0.5, 1.3, 0.5, "ffe45c" }, { "k", -0.8, 6.9, 0.2, 0.5, 1.3, 0.5, "ffe45c" }, { "b", 2.6, 4, 1, 2.8, 2, 0.2, "ff8a5f", 0, 0.3, 0.5 }, { "b", -2.6, 4, 1, 2.8, 2, 0.2, "ff8a5f", 0, -0.3, -0.5 }, { "k", 0, 1, 2.6, 1.4, 3, 1.4, "e0503f", 1.4 }, { "s", 0.9, 0.5, -0.4, 1.3, 1, 1.8, "c0402f" }, { "s", -0.9, 0.5, -0.4, 1.3, 1, 1.8, "c0402f" } }, 3, 1.8, "e0503f"), 5.9, -1.4, 0.75, 0.62),
	face(arms({ { "b", 0.5, 1, 0, 0.8, 2, 0.8, "3a3f58" }, { "b", -0.5, 1, 0, 0.8, 2, 0.8, "3a3f58" }, { "b", 0, 3, 0, 2.6, 2.4, 1.5, "c9a26a" }, { "b", 0, 3.2, -0.8, 0.5, 1.8, 0.1, "c0203a" }, { "s", 0, 5.2, 0, 2.4, 2.2, 2, "6fc8d8" }, { "c", 0, 6.3, 0, 3.2, 0.25, 3.2, "7a5a3a" }, { "c", 0, 6.9, 0, 2, 1.2, 2, "7a5a3a" }, { "c", 0.55, 5.3, -1.1, 1.3, 0.12, 1.3, "ffd23f", 1.57 }, { "s", 0, 4.6, -1, 1.6, 0.5, 0.5, "4a3424" }, { "b", 1.9, 3, -0.9, 1.4, 1.9, 0.2, "ffffff", -0.3 } }, 3.2, 1.7, "c9a26a"), 5.3, -0.95, 0.65, 0.52),
}
local THING = D.THING
local function model(l, k) local m = Kit.static(l, CFrame.new(), k or 1, folder, false) m.WorldPivot = CFrame.new() return m end
---------------------------------------------------------------- guests: where they are told to go, and how they walk there
local guests = {}
local function path(g, h, state, place)
	local o = D.origin(h)
	if state == "queue" then g.a = g.a or o + V(34, 0, -9) g.way = { o + V(D.DESK, 0, 7 - place * 4) }
	elseif state == "room" then local r, f = D.room(place) if g.new then g.a = o + r + V(0, 0, 0) g.way = {} return end g.way = { o + V(D.LIFT + 6, 0, 4), o + V(D.LIFT, 0, 10), { o + V(D.LIFT, f * D.UP, 10) }, o + V(D.LIFT + 6, f * D.UP, 5), o + V(r.X, r.Y, 6), o + r }
	else local y = g.a.Y g.way = { V(g.a.X, y, 5), o + V(D.LIFT + 6, y, 5), o + V(D.LIFT, y, 10), { o + V(D.LIFT, 0, 10) }, o + V(D.LIFT + 6, 0, 3), o + V(-38, 0, -9) } g.leaving = true end
end
function UI.on.g(h, id, k, state, place, want, till, asks)
	local g = guests[id]
	if state == "gone" then if g then g.m:Destroy() if g.gui then g.gui:Destroy() end guests[id] = nil end return end
	local q = D.GUESTS[k]
	if not g then
		if state == "happy" or state == "angry" then return end
		g = { k = k, h = h, m = model(ART[k], q.vip and 1.1 or 0.95), r = math.pi, ph = id * 1.7, new = state == "room" }
		local at = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, Transparency = 1, Size = Vector3.one })
		g.gui = at
		local b = new("BillboardGui", at, { Size = UDim2.fromScale(4.6, 5.2), StudsOffset = V(0, 0, 0), LightInfluence = 0 })
		local f = UI.edge(UI.round(new("Frame", b, { Size = UDim2.fromScale(1, 0.86), BackgroundColor3 = UI.WHITE }), 14), UI.INK, 0, 2)
		g.icon = new("TextLabel", f, { Position = UDim2.fromScale(0.12, 0.06), Size = UDim2.fromScale(0.76, 0.68) })
		local bar = UI.round(new("Frame", f, { Position = UDim2.fromScale(0.1, 0.8), Size = UDim2.fromScale(0.8, 0.12), BackgroundColor3 = hex("d0c8e0") }), 5)
		g.bar = UI.round(new("Frame", bar, { Size = UDim2.fromScale(1, 1) }), 5)
		g.b, g.f = b, f
		guests[id] = g
	end
	if g.state ~= state or g.place ~= place then path(g, h, state, place) g.new = nil end
	g.state, g.place, g.want, g.till = state, place, want > 0 and want or nil, till
	if g.want then g.icon.Text = D.ITEMS[want].e if h == me:GetAttribute("Hotel") then UI.snd("ping", 0.9, 0.25) end elseif state == "happy" then g.icon.Text = "💖" elseif state == "angry" then g.icon.Text = "😡" end
	g.b.Enabled = g.want ~= nil or state == "happy" or state == "angry"
	g.bar.Parent.Visible = g.want ~= nil
	g.f.BackgroundColor3 = state == "angry" and hex("ff9a9a") or UI.WHITE
end
local spots = {} -- slime on the floor of dirty rooms
function UI.on.dirt(h, r, n)
	local key = h * 100 + r
	if r == 0 then for k, l in pairs(spots) do if k // 100 == h then for _, m in ipairs(l) do m:Destroy() end spots[k] = nil end end return end
	local l = spots[key] or {}
	spots[key] = l
	while #l > n do local m = table.remove(l) UI.burst(m:GetPivot().Position + V(0, 1, 0), 8, { "8dff5f", "ffffff" }, 14, 0.5, 0.5) if h == me:GetAttribute("Hotel") then UI.snd("whoosh", 1.6, 0.2) end m:Destroy() end
	while #l < n do local m = model({ { "s", 0, 0.1, 0, 5, 0.5, 4, "7ddc3f" }, { "s", 1.6, 0.12, 1, 2.6, 0.5, 2.4, "8dff5f" }, { "s", -0.6, 0.35, 0, 1, 0.7, 1, "c8ff9a" }, { "s", 1, 0.3, -1, 0.7, 0.6, 0.7, "c8ff9a" } }) m:PivotTo(CFrame.new(D.origin(h) + D.blob(r, #l + 1))) table.insert(l, m) end
end
task.spawn(function() while not UI.me do task.wait(0.2) end task.wait(0.5) UI.send("city") end)
local flyers = {}
local OCTO = face({ { "s", 0, 2.6, 0, 2.8, 2.8, 2.6, "ff7a5f" }, { "c", 0, 4.1, 0, 1.4, 1, 1.4, "20182e" }, { "s", 1.2, 0.9, 0, 0.7, 2.2, 0.7, "ff7a5f" }, { "s", -1.2, 0.9, 0, 0.7, 2.2, 0.7, "ff7a5f" }, { "s", 0.5, 0.8, 0.8, 0.7, 2.2, 0.7, "e05f48" }, { "s", -0.5, 0.8, 0.8, 0.7, 2.2, 0.7, "e05f48" }, { "s", 0.5, 0.8, -0.8, 0.7, 2.2, 0.7, "ff7a5f" }, { "s", -0.5, 0.8, -0.8, 0.7, 2.2, 0.7, "ff7a5f" }, { "c", 2, 2.4, -0.8, 1.8, 0.15, 1.8, "ffd23f" } }, 2.9, -1.1, 0.8, 0.55)
local BAT = face({ { "s", 0, 2, 0, 1.8, 1.8, 1.6, "4a3f6a" }, { "b", 1.8, 2.3, 0, 2.4, 1.3, 0.2, "6a5a90", 0, 0, 0.3 }, { "b", -1.8, 2.3, 0, 2.4, 1.3, 0.2, "6a5a90", 0, 0, -0.3 }, { "k", 0.5, 3.1, 0, 0.6, 0.9, 0.5, "4a3f6a" }, { "k", -0.5, 3.1, 0, 0.6, 0.9, 0.5, "4a3f6a" }, { "c", 0.9, 0.6, -0.8, 0.2, 3.4, 0.2, "c9a26a", 0.4 }, { "b", 0.9, -0.8, -1.4, 1.4, 0.6, 0.8, "ffffff" } }, 2.2, -0.7, 0.55, 0.38)
local function visit(art, h, r) local at = D.origin(h) + (D.room(r)) + V(3, 0, -5) table.insert(flyers, { m = model(art, 1.1), at = at, t = os.clock() }) UI.burst(at + V(0, 2, 0), 8, { "ffffff", "c0a0ff" }, 14, 0.6, 0.6) end
function UI.on.octo(h, r) visit(OCTO, h, r) end
function UI.on.bat(h, r) visit(BAT, h, r) end
function UI.on.served(h, id, item, n, fast, uid) local g = guests[id] if g then UI.burst(g.a + V(0, 5, 0), fast and 14 or 7, { "ff8ac4", "ffe45c", D.ITEMS[item].c }, 18, 0.6, 0.8) if h == me:GetAttribute("Hotel") or uid == me.UserId then UI.float(g.a + V(0, 6, 0), "+" .. n .. (fast and " FAST!" or ""), fast and "ffd23f" or "8dff7a") UI.tune(fast and { 1.4, 1.8, 2.2 } or { 1.4, 1.7 }) end end end
function UI.on.took(k) UI.snd("button", 1.3, 0.4) UI.say(D.ITEMS[k].e .. " " .. D.ITEMS[k].n, "ffffff", 1.1) end
UI.on["in"] = function(r) UI.snd("ping", 1.2, 0.4) UI.snd("ping", 1.6, 0.4, 0.1) end
function UI.on.full() UI.say("No clean room is free! Mop the slime or build more rooms", "ff9a6a", 3) end
function UI.on.bill(n, c) UI.say(("%s loved it!  +%d"):format(n, c), "8dff7a", 2.2) UI.tune({ 1, 1.25, 1.5 }) end
function UI.on.angry(n) UI.say(n .. " waited too long and left!", "ff6a6a", 2.6) UI.snd("thud", 0.7, 0.6) end
function UI.on.vip() UI.big("THE INSPECTOR IS HERE!", "Give him a room fast. He pays nine times more!", "ffd23f", 3.4) UI.tune({ 0.8, 1, 0.8, 1.2 }) end
function UI.on.vipok() UI.big("FIVE SKULLS OUT OF FIVE!", "The Inspector loves your hotel", "ffd23f", 3.4) UI.tune({ 1, 1.25, 1.5, 2, 2.4 }) end
function UI.on.moon() UI.big("FULL MOON!", "40 seconds of double money. Run!", "ffe45c", 3) UI.tune({ 0.6, 0.9, 1.2, 1.8 }) end
function UI.on.ding() UI.snd("ping", 1, 0.4) UI.snd("ping", 0.8, 0.4, 0.15) end
function UI.changed(s) UI.chipL.Text = ("👻 %s guests  ·  🚪 %d"):format(UI.nice(s.st.Guests or 0), D.FIRST + (s.up.rooms or 0)) end
---------------------------------------------------------------- the lift
local lift = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -66), Size = UDim2.fromOffset(470, 84), BackgroundTransparency = 0.12, Visible = false }), 20), nil, 0.5, 3))
local lb = {}
for f = 0, 4 do lb[f] = UI.btn(lift, f == 0 and "LOBBY" or tostring(f), f == 0 and UI.HOT or hex("7d5cff"), { Position = UDim2.fromOffset(12 + f * 90, 12), Size = UDim2.fromOffset(84, 60) }, function() UI.send("lift", f) end) end
local function where() local r = body() if not r then return end for h = 1, D.HOTELS do local v = r.Position - D.origin(h) if math.abs(v.X) < 30 and v.Z > -4 and v.Z < 24 then return h, v, math.floor((v.Y + 1) / D.UP) end end return nil, nil, 0 end
local function floors(h) for _, p in ipairs(Players:GetPlayers()) do if p:GetAttribute("Hotel") == h then local ls = p:FindFirstChild("leaderstats") local r = ls and ls:FindFirstChild("Rooms") local n = p == me and UI.me and D.FIRST + (UI.me.up.rooms or 0) or r and r.Value or 2 return math.ceil(n / 3) end end return 0 end
UIS.InputBegan:Connect(function(i, busy) if not busy and lift.Visible then local n = i.KeyCode.Value - Enum.KeyCode.One.Value + 1 if n >= 1 and n <= 4 then UI.send("lift", n) elseif i.KeyCode == Enum.KeyCode.Zero or i.KeyCode == Enum.KeyCode.Q then UI.send("lift", 0) end end end)
local orders = UI.scaled(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 12), Size = UDim2.fromOffset(190, 200), BackgroundTransparency = 0.25 }), 14))
new("TextLabel", orders, { Position = UDim2.fromOffset(8, 6), Size = UDim2.fromOffset(174, 22), Text = "WHO WANTS WHAT", TextColor3 = hex("ffe45c") })
local rows = {}
for i = 1, 5 do rows[i] = new("TextLabel", orders, { Position = UDim2.fromOffset(10, 32 + (i - 1) * 32), Size = UDim2.fromOffset(170, 27), TextXAlignment = Enum.TextXAlignment.Left }) end
task.spawn(function() while true do
	local h, v = where()
	lift.Visible = h ~= nil and math.abs(v.X - D.LIFT) < 5.5 and not UI.isOpen()
	if lift.Visible then local n = floors(h) for f = 0, 4 do lb[f].Visible = f <= n end lift.Size = UDim2.fromOffset(20 + (n + 1) * 90, 84) end
	local l, mine = {}, me:GetAttribute("Hotel") or h
	for _, g in pairs(guests) do if g.h == mine and g.want then table.insert(l, g) end end
	table.sort(l, function(a, b) return a.till < b.till end)
	for i, r in ipairs(rows) do local g = l[i] r.Text = g and ("%s room %d  ·  %ds"):format(D.ITEMS[g.want].e, ((g.place - 1) // 3 + 1) * 100 + (g.place - 1) % 3 + 1, math.max(0, g.till - W:GetServerTimeNow())) or i == 1 and "Everybody is happy" or "" r.TextColor3 = g and g.till - W:GetServerTimeNow() < 14 and hex("ff8a8a") or UI.WHITE end
	local line, tray = 0, me:GetAttribute("Tray") or ""
	for _, g in pairs(guests) do if g.h == mine and g.state == "queue" then line += 1 end end
	UI.tip(#l == 0 and line > 0 and "Stand behind the desk on the green mat to check guests in" or l[1] and tray == "" and "Take " .. D.ITEMS[l[1].want].e .. " from the lobby shelf" or l[1] and tray ~= "" and "Use the lift and bring it to their room" or nil)
	task.wait(0.15)
end end)
---------------------------------------------------------------- every frame
local cam, eye, zoom = W.CurrentCamera, nil, 1
UIS.InputChanged:Connect(function(i, busy) if i.UserInputType == Enum.UserInputType.MouseWheel and not busy then zoom = math.clamp(zoom - i.Position.Z * 0.1, 0.6, 1.8) end end)
UIS.TouchPinch:Connect(function(_, _, v) zoom = math.clamp(zoom - v * 0.02, 0.6, 1.8) end)
Run:BindToRenderStep("House", Enum.RenderPriority.Camera.Value + 1, function(dt)
	local r = body()
	if not r or W:GetAttribute("FreeCam") then return end
	cam.CameraType = Enum.CameraType.Scriptable
	local p = V(r.Position.X, r.Position.Y, math.clamp(r.Position.Z, -40, 4))
	eye = eye and (eye - p).Magnitude < 60 and eye:Lerp(p, math.min(1, dt * 7)) or p
	cam.CFrame = CFrame.lookAt(eye + V(0, 9, -40) * zoom, eye + V(0, 3.5, 8))
	cam.FieldOfView = 60
end)
local trays = {}
Run.RenderStepped:Connect(function(dt)
	local t, now = os.clock(), W:GetServerTimeNow()
	for id, g in pairs(guests) do
		local w = g.way[1]
		local moving = false
		if type(w) == "table" then g.a = w[1] table.remove(g.way, 1)
		elseif w then
			local v = w - g.a
			local s = dt * (g.state == "queue" and 15 or 19)
			moving = true
			if v.Magnitude <= s then g.a = w table.remove(g.way, 1) else g.a += v.Unit * s g.to = math.atan2(-v.X, -v.Z) end
		elseif g.leaving then g.m:Destroy() g.gui:Destroy() guests[id] = nil continue
		else g.to = g.state == "queue" and math.pi or 0 end
		if g.to then g.r += ((g.to - g.r + math.pi) % (2 * math.pi) - math.pi) * math.min(1, dt * 10) end
		local q = D.GUESTS[g.k]
		local float = g.k == 1 and 0.8 + math.sin(t * 2.4 + g.ph) * 0.4 or moving and math.abs(math.sin(t * 9 + g.ph)) * 0.6 or math.abs(math.sin(t * 2 + g.ph)) * 0.12
		local mad = g.want and g.till - now < 12 and math.sin(t * 34) * 0.07 or 0
		g.m:PivotTo(CFrame.new(g.a + V(0, float, 0)) * CFrame.Angles(0, g.r, (moving and math.sin(t * 9 + g.ph) * 0.09 or 0) + mad))
		g.gui.CFrame = CFrame.new(g.a + V(0, q.vip and 10.6 or 9.4, -1))
		if g.want then local k = math.clamp((g.till - now) / D.PATIENCE, 0, 1) g.bar.Size = UDim2.fromScale(k, 1) g.bar.BackgroundColor3 = k > 0.6 and UI.GREEN or k > 0.27 and UI.HOT or UI.RED end
	end
	for i = #flyers, 1, -1 do local f = flyers[i] local k = t - f.t if k > 2.2 then f.m:Destroy() table.remove(flyers, i) else f.m:PivotTo(CFrame.new(f.at + V(math.sin(k * 5) * 2, 1 + math.abs(math.sin(k * 7)), 0)) * CFrame.Angles(0, math.sin(k * 5) * 0.8, 0)) end end
	for _, plr in ipairs(Players:GetPlayers()) do -- everybody sees what you carry
		local s, r = plr:GetAttribute("Tray") or "", body(plr)
		local o = trays[plr]
		if o and (o.s ~= s or not r) then for _, m in ipairs(o.l) do m:Destroy() end trays[plr] = nil o = nil end
		if r and s ~= "" then
			if not o then o = { s = s, l = {} } for v in s:gmatch("%d+") do table.insert(o.l, model(THING[tonumber(v)], 1.2)) end table.insert(o.l, model({ { "c", 0, 0, 0, 3 + #o.l * 0.6, 0.2, 3, "e8ecf4", 0, 0, 0, "m" } })) trays[plr] = o end
			local n = #o.l - 1
			for i, m in ipairs(o.l) do m:PivotTo(r.CFrame * CFrame.new(i > n and 0 or (i - (n + 1) / 2) * 1.7, 4.2 + math.sin(t * 8) * 0.06, 0)) end
		end
	end
	for plr, o in pairs(trays) do if not plr.Parent then for _, m in ipairs(o.l) do m:Destroy() end trays[plr] = nil end end
end)

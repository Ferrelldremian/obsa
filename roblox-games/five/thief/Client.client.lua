-- Dragon Thieves: the dragon, the treasure in people's arms, and how loud it all is
local Players, RS, Run = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local C
C = require(Shared:WaitForChild("Arena")).client(UI, Kit, {
	art = function(_, q) return C.person(q[2], { { "b", 0, 5.2, -0.05, 1.95, 0.6, 1.9, "2a2c3c" }, { "s", 0.42, 5.22, -1, 0.44, 0.34, 0.1, "ffffff" }, { "s", -0.42, 5.22, -1, 0.44, 0.34, 0.1, "ffffff" }, { "b", 0, 6, 0, 1.9, 0.5, 1.9, q[2] } }) end,
	pose = function(b, t, id) return CFrame.new(b.at + Vector3.new(0, b.go and math.abs(math.sin(t * 13 + id)) * 0.5 or 0, 0)) * CFrame.Angles(0, b.a, b.go and math.sin(t * 13 + id) * 0.08 or 0) end,
})
---------------------------------------------------------------- the dragon
local G, G2, BELLY = "3fae5f", "2f8a4c", "ffe08a"
local dragon = Kit.static({ { "s", 0, 5, 0, 19, 11, 17, G }, { "s", 0, 3.6, -1, 16, 8, 16, BELLY }, { "s", 9, 3, 6, 9, 5, 9, G }, { "s", 4, 2.4, 11, 9, 4, 7, G }, { "s", -3, 2, 12, 7, 3, 5, G }, { "k", -8, 2, 11.5, 4, 4, 3, "ff8a4b", 0, 0, 1.57 }, { "s", -6, 2, -7, 5, 4, 6, G2 }, { "s", 7, 2, -7, 5, 4, 6, G2 }, { "k", 0, 11, 1, 3, 4, 3, "ff8a4b" }, { "k", 0, 10, 5.4, 2.6, 3.4, 2.6, "ff8a4b" }, { "k", 0, 10.4, -3.4, 2.6, 3.4, 2.6, "ff8a4b" } }, CFrame.new(), 1, C.folder, false)
local wings = {}
for i = -1, 1, 2 do local w = Kit.static({ { "b", i * 5, 0, 0, 10, 0.7, 6, G2, 0, i * 0.2 }, { "b", i * 9, 0, 2.6, 7, 0.6, 6, "57c878", 0, i * 0.5 }, { "s", i * 0.4, 0, -1, 2, 2, 5, G } }, CFrame.new(), 1, C.folder, false) w.WorldPivot = CFrame.new() wings[i] = w end
local head = Kit.static({ { "s", 0, 0, 0, 7, 6, 7, G }, { "s", 0, -0.8, -4.4, 5, 3.6, 5, G }, { "s", 0, -1.7, -4.2, 4.4, 2, 4.6, BELLY }, { "s", 1.2, 0.6, -6.4, 0.8, 0.7, 0.6, "1f5a34" }, { "s", -1.2, 0.6, -6.4, 0.8, 0.7, 0.6, "1f5a34" }, { "k", 2, 4, 1.6, 1.6, 3.6, 1.6, "fff0c0", 0.4 }, { "k", -2, 4, 1.6, 1.6, 3.6, 1.6, "fff0c0", 0.4 }, { "s", 3.4, 0.4, 2, 1, 3, 3, "57c878", 0, 0, -0.5 }, { "s", -3.4, 0.4, 2, 1, 3, 3, "57c878", 0, 0, 0.5 } }, CFrame.new(), 1, C.folder, false)
local open = Kit.static({ { "s", 1.7, 1.5, -2.7, 2, 2, 1.2, "ffffff" }, { "s", -1.7, 1.5, -2.7, 2, 2, 1.2, "ffffff" }, { "s", 1.7, 1.5, -3.2, 0.8, 1.6, 0.5, "d0202f" }, { "s", -1.7, 1.5, -3.2, 0.8, 1.6, 0.5, "d0202f" } }, CFrame.new(), 1, C.folder, false)
local shut = Kit.static({ { "b", 1.7, 1.3, -3, 1.9, 0.35, 0.8, "1f5a34", 0, 0, 0.15 }, { "b", -1.7, 1.3, -3, 1.9, 0.35, 0.8, "1f5a34", 0, 0, -0.15 } }, CFrame.new(), 1, C.folder, false)
for _, m in ipairs({ dragon, head, open, shut }) do m.WorldPivot = CFrame.new() end
local awake, shake, face, zz, puff = false, 0, 0, 0, 0
function UI.on.wake() awake = true shake = 1.6 UI.big("THE DRAGON IS AWAKE!", "GET OUT OF THE GOLD!", "ff5a3a", 2.6) UI.snd("thud", 0.3, 1) UI.snd("launch", 0.4, 0.8, 0.2) end
function UI.on.sleep() awake = false UI.say("The dragon fell asleep again. Shhh!", "8dff7a", 2.4) end
function UI.on.burn(id) local at = C.at(id) if at then UI.burst(at + Vector3.new(0, 3, 0), 20, { "ff8a2f", "ffd23f", "3a3a44" }, 26, 1.1, 0.9) end UI.snd("whoosh", 0.6, 0.4) end
function UI.on.toast() shake = 1.4 UI.big("TOASTED!", "The dragon burned your loot", "ff8a2f", 2.2) end
---------------------------------------------------------------- treasure
local ART = {
	{ { "c", 0, 0.3, 0, 1.6, 0.4, 1.6, "d8e0f4", 0, 0, 0, "m" }, { "c", 0, 1, 0, 0.5, 1.2, 0.5, "d8e0f4", 0, 0, 0, "m" }, { "s", 0, 2.1, 0, 2, 2, 2, "eef2ff", 0, 0, 0, "m" }, { "c", 0, 2.9, 0, 1.9, 0.5, 1.9, "d8e0f4", 0, 0, 0, "m" } },
	{ { "c", 0, 0.9, 0, 2.8, 1.2, 2.8, "ffc92f" }, { "k", 1, 2.1, 0, 0.9, 1.4, 0.9, "ffc92f" }, { "k", -1, 2.1, 0, 0.9, 1.4, 0.9, "ffc92f" }, { "k", 0, 2.1, 1, 0.9, 1.4, 0.9, "ffc92f" }, { "k", 0, 2.1, -1, 0.9, 1.4, 0.9, "ffc92f" }, { "s", 0, 0.9, -1.4, 0.7, 0.7, 0.4, "ff3f5f" } },
	{ { "k", 0, 2.5, 0, 3, 1.6, 3, "ff5f78" }, { "k", 0, 0.9, 0, 3, 2, 3, "e02a48", math.pi } },
	{ { "s", 0, 1, 0, 3, 1.5, 2, "a05cff" }, { "k", 1.8, 1.3, 0, 0.9, 1.6, 0.8, "a05cff", 0, 0, -1 }, { "t", -1.7, 1.2, 0, 1.6, 1.6, 0.6, "ffd23f" }, { "s", 0, 2, 0, 1, 0.8, 1, "ffd23f" }, { "s", 2.6, 2, 0, 0.6, 0.6, 0.6, "8dffef", 0, 0, 0, "n" } },
	{ { "s", 0, 2.2, 0, 3.4, 4.4, 3.4, "3fd0a0" }, { "s", 0.9, 3, -1.1, 0.9, 0.9, 0.5, "fff0a0" }, { "s", -0.8, 2, -1.5, 1.1, 1, 0.5, "fff0a0" }, { "s", 0.6, 1.2, -1.4, 0.7, 0.7, 0.5, "fff0a0" }, { "s", -1, 3.6, -0.6, 0.6, 0.6, 0.6, "fff0a0" }, { "c", 0, 0.1, 0, 4.6, 0.2, 4.6, "ffe45c", 0, 0, 0, "n" } },
}
local items = {}
function UI.on.item(id, k, by, at, den)
	local q = items[id]
	if not q then q = { m = Kit.static(ART[k], CFrame.new(), 0.95, C.folder, false), k = k, now = at } q.m.WorldPivot = CFrame.new() items[id] = q end
	if q.by and by == 0 and q.now then q.t = os.clock() q.from = q.now end
	q.by, q.at, q.den = by ~= 0 and by or nil, at, den ~= 0 and den or nil
end
function UI.on.lost(id) local q = items[id] if q then q.m:Destroy() items[id] = nil end end
function UI.on.lift(k) local l = D.LOOT[k] UI.say(l.n .. "!  Carry it to your den", l.c, 2) UI.tune(k >= 4 and { 1.2, 1.5, 2 } or { 1.6 }) end
function UI.on.banked(n, v, c) UI.big("+" .. v, ("%s is yours!  +%d coins"):format(n, c), "ffe45c", 1.6) UI.tune({ 1.3, 1.6, 2 }) local r = C.body() if r then UI.burst(r.Position, 16, { "ffe45c", "ffffff" }, 24, 0.6, 0.8) end end
function UI.on.robbed(by, n) UI.say(("%s stole your %s!"):format(by, n), "ff8a8a", 2.6) UI.snd("thud", 1.4, 0.4) end
function UI.on.swing(id) if id == C.mine() then UI.snd("whoosh", 1.5, 0.3) end end
function UI.on.hit(a, b) local at = C.at(b) if at then UI.burst(at + Vector3.new(0, 5, 0), 12, { "ffffff", "ffe45c" }, 24, 0.7, 0.6) end if a == C.mine() then UI.snd("thud", 1, 0.8) if at then UI.float(at + Vector3.new(0, 7, 0), "BONK!", "ffe45c") end elseif b == C.mine() then UI.snd("thud", 0.7, 0.8) shake = 0.8 end end
function UI.on.knock(v) local r, h = C.body() if r then h:ChangeState(Enum.HumanoidStateType.FallingDown) r.AssemblyLinearVelocity = v task.delay(0.6, function() if h.Parent then h:ChangeState(Enum.HumanoidStateType.GettingUp) end end) end end
local stealT, stealN = 0, 0
function UI.on.stealing(n) stealT, stealN = os.clock(), n end
local score = {}
function UI.on.score(l) score = l end
function UI.on.start() UI.close() UI.big("STEAL EVERYTHING!", "Take treasure from the gold to the den in your colour", "ffe45c", 3) UI.tune({ 0.8, 0.8, 0.8, 1.6 }) end
function UI.on.done(pl, v, c, rec) UI.big(pl == 1 and "RICHEST THIEF!" or "PLACE " .. pl, ("Loot worth %d   +%s coins%s"):format(v, UI.nice(c), rec and "   NEW RECORD!" or ""), pl == 1 and "ffd23f" or "ffffff", 5) UI.tune(pl == 1 and { 1, 1.25, 1.5, 1.75, 2, 2.5 } or { 1.2, 1.5 }) end
function UI.on.over(name, id) if id ~= C.mine() then UI.say(name .. " is the richest thief!", "ffd23f", 4) end end
function UI.changed(s) UI.chipL.Text = ("🏆 Wins %d  ·  best %d"):format(s.st.Wins or 0, s.st.Best or 0) end
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("late") end)
---------------------------------------------------------------- the noise bar, the stealing bar, the arrow to your den and the button
local noiseF = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 58), Size = UDim2.fromOffset(300, 24), BackgroundTransparency = 0.12 }), 12)))
local noiseB = UI.round(new("Frame", noiseF, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = UI.GREEN }), 12)
local noiseL = new("TextLabel", noiseF, { Position = UDim2.fromScale(0.04, 0.12), Size = UDim2.fromScale(0.92, 0.76), Text = "NOISE", ZIndex = 3 }) new("UIStroke", noiseL, { Thickness = 1.5, Color = UI.INK })
local bar = UI.scaled(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -66), Size = UDim2.fromOffset(300, 22), Visible = false }), 11))
local fill = UI.round(new("Frame", bar, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = UI.HOT }), 11)
local beam = new("Part", C.folder, { Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Transparency = 0.65, Size = Vector3.new(50, 3, 3), CFrame = CFrame.new(0, -300, 0) })
local bonk = UI.action("👊 BONK", -150, -40, 104, "ff5f4b", Enum.KeyCode.E, function(o) o.wait(1.45) UI.send("bonk") end)
---------------------------------------------------------------- every frame
local lastList = 0
Run.RenderStepped:Connect(function(dt)
	local t, id, st = os.clock(), C.mine(), C.attr("State", "break")
	shake = math.max(0, shake - dt * 1.6)
	local r, h = C.body()
	if h then h.CameraOffset = Vector3.new(math.noise(t * 15, 1), math.noise(t * 15, 6), 0) * shake * 2 end
	-- asleep it breathes slowly; awake it lifts its head, turns to the nearest thief and breathes fire
	local up = awake and W:GetServerTimeNow() > C.attr("Awake", 0)
	local breath = math.sin(t * (awake and 6 or 1.4))
	dragon:PivotTo(CFrame.new(0, breath * 0.25, 0))
	for i, w in pairs(wings) do w:PivotTo(CFrame.new(i * 7, 8 + breath * 0.3, 2) * CFrame.Angles(0, i * -0.5, i * (awake and 0.5 + math.sin(t * 7) * 0.35 or -0.5))) end
	if awake then face += dt * 1.1 end
	local at = awake and CFrame.new(0, 14 + breath * 0.4, 0) * CFrame.Angles(0, face, 0) * CFrame.new(0, 0, -7) * CFrame.Angles(-0.35, 0, 0) or CFrame.new(-1, 3.4 + breath * 0.3, -10.5)
	head:PivotTo(at)
	open:PivotTo(awake and at or CFrame.new(0, -300, 0)) shut:PivotTo(awake and CFrame.new(0, -300, 0) or at)
	if up and t > puff then puff = t + 0.07 for i = 0, 2 do local a = face + i * 2.1 UI.burst(Vector3.new(math.cos(a), 0.1, math.sin(a)) * (10 + (t * 40 + i * 9) % 18) + Vector3.new(0, 1.5, 0), 3, { "ff5a1f", "ffb52e", "ffe45c" }, 16, 1.6, 0.6) end elseif not awake and t > zz then zz = t + 2.6 UI.float(Vector3.new(-1, 9, -12), "Zzz", "d8e8ff") end
	for _, q in pairs(items) do
		local v
		if q.by then local b = C.at(q.by) if b then v = b + Vector3.new(0, 7.2, 0) end
		else v = q.at if q.from then local k = (t - q.t) / 0.45 if k < 1 then v = q.from:Lerp(q.at, k) + Vector3.new(0, math.sin(k * math.pi) * 4, 0) else q.from = nil end end end
		if v then q.now = v q.m:PivotTo(CFrame.new(v + Vector3.new(0, q.by and 0 or 0.5 + math.sin(t * 2.4 + q.k) * 0.2, 0)) * CFrame.Angles(0, t * (q.den and 0.4 or 1.4), 0)) end
	end
	local mineHas = false for _, q in pairs(items) do if q.by == id and id > 0 then mineHas = true end end
	local den = me:GetAttribute("Den")
	local dv = den and D.den(den)
	beam.CFrame = mineHas and dv and CFrame.new(dv + Vector3.new(0, 25, 0)) * CFrame.Angles(0, 0, math.pi / 2) or CFrame.new(0, -300, 0)
	if den then beam.Color = hex(D.COL[den]) end
	local k = stealN > 0 and (t - stealT) / stealN or 2
	bar.Visible = k < 1 fill.Size = UDim2.fromScale(math.clamp(k, 0, 1), 1)
	local playing = st == "play" and id > 0 and C.who[id] ~= nil
	bonk.b.Visible = playing
	local n = C.attr("Noise", 0) / D.WAKE
	noiseF.Visible = st == "play"
	noiseB.Size = UDim2.fromScale(math.clamp(awake and 1 or n, 0, 1), 1)
	noiseB.BackgroundColor3 = (awake or n > 0.75) and UI.RED or n > 0.45 and UI.HOT or UI.GREEN
	noiseL.Text = awake and "AWAKE!" or n > 0.75 and "SHHHHH!" or "NOISE"
	if t > lastList + 0.25 then
		lastList = t
		local l = {}
		if st ~= "break" then for i, q in ipairs(score) do local w = C.who[q[1]] if w then table.insert(l, { i .. ". " .. w[1], w[2], tostring(q[2]) }) end end end
		C.list(l)
		local v = 0 for _, q in ipairs(score) do if q[1] == id then v = q[2] end end
		local s = C.left()
		C.top.Text = st == "break" and "DRAGON THIEVES!" or st == "end" and "ROUND OVER" or ("LOOT %d  ·  %d:%02d"):format(v, s // 60, s % 60)
		C.sub.Text = st == "break" and ("Next round in %d"):format(s) or ""
		UI.tip(st == "break" and "Buy upgrades while you wait. Friends can join you here!" or st == "play" and (awake and "Stay away from the gold until the dragon sleeps!" or mineHas and "Take it to the light in your colour!" or playing and "Take treasure, steal from dens, and bonk thieves with E or 👊" or "You're in the next round") or nil)
	end
end)

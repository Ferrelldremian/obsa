-- Spot the Human!: draws every robot the same way, so nobody can see which ones are people
local Players, RS, Run, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local C
C = require(Shared:WaitForChild("Arena")).client(UI, Kit, { -- only the bot Inspector is drawn by this
	art = function() return C.person("ff4b5f", { { "c", 0, 6.05, 0, 2.8, 0.3, 2.8, "ff4b5f" }, { "c", 0, 6.8, 0, 1.9, 1.3, 1.9, "ff4b5f" }, { "s", 0, 7.8, 0, 0.7, 0.7, 0.7, "ffe45c", 0, 0, 0, "n" } }) end,
	pose = function(b, t) return CFrame.new(b.at + Vector3.new(0, b.go and math.abs(math.sin(t * 10)) * 0.4 or 0, 0)) * CFrame.Angles(0, b.a, 0) end, quiet = true,
})
local ROBOT = { { "b", 0.6, 0.9, 0, 0.8, 1.8, 0.9, "5a6484" }, { "b", -0.6, 0.9, 0, 0.8, 1.8, 0.9, "5a6484" }, { "b", 0.6, 0.2, -0.2, 1, 0.4, 1.5, "3a4060" }, { "b", -0.6, 0.2, -0.2, 1, 0.4, 1.5, "3a4060" }, { "b", 0, 2.9, 0, 2.3, 2.3, 1.6, "dfe6f8" }, { "b", 0, 3, -0.82, 1.4, 1, 0.1, "3a4060" }, { "s", 0.35, 3, -0.88, 0.35, 0.35, 0.12, "8dff7a", 0, 0, 0, "n" }, { "s", -0.35, 3, -0.88, 0.35, 0.35, 0.12, "ff5f6f", 0, 0, 0, "n" }, { "c", 1.55, 2.8, 0, 0.7, 2, 0.7, "8a94b4" }, { "c", -1.55, 2.8, 0, 0.7, 2, 0.7, "8a94b4" }, { "s", 1.55, 1.7, 0, 0.9, 0.9, 0.9, "ffb52e" }, { "s", -1.55, 1.7, 0, 0.9, 0.9, 0.9, "ffb52e" }, { "c", 0, 4.2, 0, 0.8, 0.5, 0.8, "5a6484" }, { "b", 0, 5.2, 0, 2.2, 1.7, 1.8, "dfe6f8" }, { "b", 0, 5.2, -0.92, 1.8, 1, 0.1, "20243c" }, { "s", 0.42, 5.25, -0.98, 0.42, 0.42, 0.12, "4bd0ff", 0, 0, 0, "n" }, { "s", -0.42, 5.25, -0.98, 0.42, 0.42, 0.12, "4bd0ff", 0, 0, 0, "n" }, { "c", 0, 6.4, 0, 0.16, 0.9, 0.16, "8a94b4" }, { "s", 0, 6.95, 0, 0.5, 0.5, 0.5, "ffb52e" } }
local robots, myId, role, target, hunters, left, zaps, reveal = {}, 0, nil, nil, {}, { 0, 0, 0 }, { 0, 0 }, {}
local function light(m, c) local h = m:FindFirstChildOfClass("Highlight") if c then if not h then h = new("Highlight", m, { FillTransparency = 0.6 }) end h.FillColor, h.OutlineColor = c, UI.WHITE elseif h then h:Destroy() end end
function UI.on.crowd(l)
	local seen = {}
	for i = 1, #l, 3 do
		local id, st, to = l[i] // 4, l[i] % 4, Vector3.new(l[i + 1] / 10, 0, l[i + 2] / 10)
		seen[id] = true
		local b = robots[id]
		if not b then b = { m = Kit.static(ROBOT, CFrame.new(), 1, C.folder, false), at = to, a = id, id = id, fall = 0 } b.m.WorldPivot = CFrame.new() robots[id] = b end
		b.to, b.st = to, st
	end
	for id, b in pairs(robots) do if not seen[id] then b.m:Destroy() robots[id] = nil end end
end
function UI.on.role(r, id) role, myId, target = r, id, nil end
function UI.on.start() UI.close() reveal = {} for _, b in pairs(robots) do light(b.m) end if role == "hide" then UI.big("ACT LIKE A ROBOT!", "Do your secret jobs. Don't run straight there: robots stop and stroll", "8dff7a", 4) elseif role == "hunt" then UI.big("YOU ARE THE INSPECTOR!", "Some robots are people. Watch them, then zap!", "ffb52e", 4) else UI.big("WATCH THE ROBOTS", "Can you spot the humans?", "ffffff", 3) end UI.tune({ 0.8, 0.8, 0.8, 1.6 }) end
function UI.on.job(i) target = i end
function UI.on.jobdone(n, c) UI.big(("JOB %d OF %d DONE"):format(n, C.attr("Jobs", D.JOBS)), "+" .. c .. " coins", "8dff7a", 1.4) UI.tune({ 1.4, 1.8 }) end
function UI.on.escaped(c) role, target, myId = nil, nil, 0 UI.big("YOU ESCAPED!", "+" .. c .. " coins. Nobody noticed a thing!", "ffd23f", 4) UI.tune({ 1, 1.25, 1.5, 1.75, 2, 2.5 }) end
function UI.on.found(by) role, target, myId = nil, nil, 0 UI.big("FOUND YOU!", by .. " saw through your disguise", "ff6a6a", 3.5) UI.snd("thud", 0.5, 1) end
function UI.on.spared() UI.big("BZZT... NOTHING!", "Your spare chip saved you. Get away!", "4bd0ff", 2.4) end
function UI.on.caught(n, c) UI.big("GOT ONE!", ("It was %s!  +%d coins"):format(n, c), "ffe45c", 2.4) UI.tune({ 1, 1.4, 1.8, 2.2 }) end
function UI.on.wrong() UI.big("OOPS!", "That was a real robot", "ff8a8a", 1.6) UI.snd("thud", 1.2, 0.5) end
function UI.on.news(t, c) UI.say(t, c, 3) end
function UI.on.hunters(l) hunters = l end
function UI.on.left(a, b, c) left = { a, b, c } end
function UI.on.zaps(a, b) zaps = { a, b } end
function UI.on.zap(from, to, c, kind) -- a bright beam
	to += Vector3.new(0, 3, 0)
	local p = new("Part", UI.fx, { Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex(c), Size = Vector3.new(0.5, 0.5, math.max(0.1, (to - from).Magnitude)), CFrame = CFrame.lookAt(from:Lerp(to, 0.5), to) })
	task.delay(0.16, function() p:Destroy() end)
	UI.burst(to, kind == 1 and 30 or 14, kind == 1 and { "ffe45c", "ff7ab8", "8dff7a" } or { "8a94b4", "ffb52e" }, 30, 0.8, 0.9)
	UI.snd("launch", 1.7, 0.6) if kind ~= 2 then UI.snd("thud", 0.8, 0.5, 0.1) end
end
local order, orderT = nil, 0
function UI.on.cmd(k) order, orderT = k, os.clock() local q = D.CMD[k] UI.big(q.n, role == "hide" and q.d or "Who is too slow?", q.c, 2.4) UI.tune(k == "freeze" and { 2, 1.5, 1 } or { 1, 1.5, 2, 1.5 }) end
function UI.on.done(r, c, a, b) if r == "hide" then UI.big("STILL HIDDEN!", ("Nobody found you. +%d coins"):format(c), "8dff7a", 4) else UI.big(("YOU CAUGHT %d OF %d"):format(a, b), "+" .. c .. " coins", "ffd23f", 4) end UI.tune({ 1.2, 1.5, 1.9 }) end
function UI.on.over(won, l, a, b) target = nil UI.say(won and "The Inspectors win!" or "The humans win!", "ffd23f", 6) for _, q in ipairs(l) do local r = robots[q[1]] if r then light(r.m, hex("8dff7a")) UI.float((r.at or Vector3.zero) + Vector3.new(0, 8, 0), q[2], "8dff7a") end end role = nil end
function UI.changed(s) UI.chipL.Text = ("⭐ %d  ·  caught %d"):format(s.st.Points or 0, s.st.Caught or 0) end
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("late") end)
---------------------------------------------------------------- the pillar of light on your next job: only you see it
local beam = new("Part", C.folder, { Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex("8dff7a"), Transparency = 0.6, Size = Vector3.new(40, 3, 3), CFrame = CFrame.new(0, -300, 0) })
local meter = UI.scaled(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -66), Size = UDim2.fromOffset(300, 22), Visible = false }), 11))
local fill = UI.round(new("Frame", meter, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = UI.GREEN }), 11)
local work = 0
---------------------------------------------------------------- buttons
local dance = UI.action("🕺 DANCE", -150, -40, 104, "ff5fd0", Enum.KeyCode.E, function(o) o.wait(2.7) UI.send("dance") UI.snd("ping", 1.3, 0.3) end)
local pick
local zapB = UI.action("⚡ ZAP", -150, -40, 104, "ffb52e", Enum.KeyCode.E, function(o) if pick and zaps[1] > 0 then o.wait(1.4) UI.send("zap", pick.id) else UI.snd("thud", 1.5, 0.3) UI.say(zaps[1] <= 0 and "Your battery is charging" or "Get closer to a robot", "ff8a8a", 1.4) end end)
---------------------------------------------------------------- every frame
Run.RenderStepped:Connect(function(dt)
	local t, st = os.clock(), C.attr("State", "break")
	local r, h = C.body()
	local best, bd
	local look = W.CurrentCamera.CFrame.LookVector * Vector3.new(1, 0, 1)
	look = look.Magnitude > 0.05 and look.Unit or Vector3.new(0, 0, -1)
	for id, b in pairs(robots) do
		local v = b.to - b.at
		if v.Magnitude > 30 then b.at = b.to end
		if id == myId and role == "hide" and r then v = (r.Position - b.at) * Vector3.new(1, 0, 1) b.at = r.Position * Vector3.new(1, 0, 1) if v.Magnitude < 0.04 then v = Vector3.zero else v = v.Unit end else b.at = b.at:Lerp(b.to, math.min(1, dt * 9)) end
		local go = v.Magnitude > 0.25
		if go then local a = math.atan2(-v.X, -v.Z) b.a += ((a - b.a + math.pi) % (2 * math.pi) - math.pi) * math.min(1, dt * 8) end
		b.fall = b.st == 2 and math.min(1, b.fall + dt * 3) or 0
		local cf = CFrame.new(b.at) * CFrame.Angles(0, b.a, 0)
		if b.st == 1 then cf = CFrame.new(b.at + Vector3.new(0, math.abs(math.sin(t * 9)) * 1.1, 0)) * CFrame.Angles(0, b.a + math.sin(t * 4.5) * 1.6, math.sin(t * 9) * 0.22)
		elseif b.fall > 0 then cf *= CFrame.new(0, 0.7 * b.fall, 0) * CFrame.Angles(math.pi / 2 * b.fall, 0, 0)
		elseif go then cf *= CFrame.new(0, math.abs(math.sin(t * 9 + id)) * 0.25, 0) * CFrame.Angles(0, 0, math.sin(t * 9 + id) * 0.07) end
		b.m:PivotTo(cf)
		if role == "hunt" and r and b.st ~= 2 and st == "play" then
			local d = (b.at - r.Position) * Vector3.new(1, 0, 1)
			if d.Magnitude < D.ZAP and d.Magnitude > 0.1 then local k = d.Magnitude * (2.2 - d.Unit:Dot(look)) if d.Unit:Dot(look) > 0.35 and (not bd or k < bd) then best, bd = b, k end end
		end
	end
	if pick ~= best then if pick and pick.m.Parent then light(pick.m) end pick = best if best then light(best.m, hex("ffb52e")) end end
	-- people inside robots are never drawn themselves, and make no sound
	for _, plr in ipairs(Players:GetPlayers()) do
		local c = plr.Character
		if c and plr:GetAttribute("Role") == "hide" then for _, p in ipairs(c:GetDescendants()) do if p:IsA("BasePart") or p:IsA("Decal") then p.LocalTransparencyModifier = 1 elseif p:IsA("Sound") then p.Volume = 0 elseif p:IsA("ParticleEmitter") then p.Enabled = false end end c:SetAttribute("Hid", true)
		elseif c and c:GetAttribute("Hid") then c:SetAttribute("Hid", nil) for _, p in ipairs(c:GetDescendants()) do if p:IsA("BasePart") or p:IsA("Decal") then p.LocalTransparencyModifier = 0 elseif p:IsA("Sound") then p.Volume = 0.5 end end end
	end
	local s = target and role == "hide" and st == "play" and D.SPOTS[target]
	beam.CFrame = s and CFrame.new(s[1], 20, s[2]) * CFrame.Angles(0, 0, math.pi / 2) or CFrame.new(0, -300, 0)
	local on = s and r and ((r.Position - Vector3.new(s[1], r.Position.Y, s[2])).Magnitude < D.NEAR)
	work = on and math.min(1, work + dt * (1 + 0.12 * (UI.me and UI.me.up.hack or 0)) / D.WORK) or 0
	meter.Visible = on == true
	fill.Size = UDim2.fromScale(work, 1)
	dance.b.Visible, zapB.b.Visible = role == "hide" and st == "play", role == "hunt" and st == "play"
	zapB.b.Text = ("⚡ ZAP %d"):format(zaps[1])
	local l = {}
	if st ~= "break" then for _, q in ipairs(hunters) do table.insert(l, { q[1], q[2], "🔍" }) end end
	C.list(l)
	C.top.Text = st == "break" and "SPOT THE HUMAN!" or st == "end" and "ROUND OVER" or ("%d HIDING · %d CAUGHT"):format(left[1], left[2])
	local n = C.left()
	C.sub.Text = st == "break" and ("Next round in %d"):format(n) or st == "play" and ("%d:%02d left  ·  %d escaped"):format(n // 60, n % 60, left[3]) or ""
	C.sub.TextColor3 = st == "play" and n <= 15 and UI.RED or UI.WHITE
	local cmd = order and t < orderT + 3.6 and order
	UI.tip(st == "break" and "Buy upgrades while you wait. More friends, more fun!" or st == "play" and (role == "hide" and (cmd == "freeze" and "FREEZE! Let go of everything!" or cmd == "dance" and "DANCE! Press E or 🕺" or on and "Stay here and look bored..." or "Stroll to the green light and stand there") or role == "hunt" and "Look at a robot and press E or ⚡. Orders make humans slip up!" or "You're watching. The next round starts soon") or nil)
end)

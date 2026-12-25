-- Slime Rising: the slime, the cracks, the trail behind your jumps and how high everybody is
local Players, RS, Run, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local C
C = require(Shared:WaitForChild("Arena")).client(UI, Kit, {
	art = function(_, q) return C.person(q[2]) end,
	pose = function(b, t, id) return CFrame.new(b.at) * CFrame.Angles(0, b.a, b.go and math.sin(t * 9 + id) * 0.12 or 0) end,
})
---------------------------------------------------------------- the slime
local S = D.R * 2 + 30
local top = new("Part", C.folder, { Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.SmoothPlastic, Transparency = 0.12, Size = Vector3.new(60, S, S), CFrame = CFrame.new(0, -40, 0) * CFrame.Angles(0, 0, math.pi / 2) })
local blobs = {}
for i = 1, 16 do local a, r = i * 2.4, 6 + (i * 37 % 40) blobs[i] = { p = new("Part", C.folder, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.SmoothPlastic, Transparency = 0.05, Size = Vector3.one * (7 + i % 5 * 2), CFrame = CFrame.new(0, -60, 0) }), x = math.cos(a) * r, z = math.sin(a) * r, s = 0.7 + i % 4 * 0.35 } end
local eyes = Kit.static({ { "s", 5, 0, 0, 6, 7, 3, "ffffff" }, { "s", -5, 0, 0, 6, 7, 3, "ffffff" }, { "s", 4.6, 0.6, -1.4, 2.6, 3.4, 1.2, "20242e" }, { "s", -4.6, 0.6, -1.4, 2.6, 3.4, 1.2, "20242e" }, { "b", 0, -5, -0.4, 9, 1.4, 1.4, "3a5a24" }, { "k", 2.4, -5.6, -0.6, 1.6, 1.8, 1, "ffffff", math.pi }, { "k", -2.4, -5.6, -0.6, 1.6, 1.8, 1, "ffffff", math.pi } }, CFrame.new(), 1, C.folder, false)
eyes.WorldPivot = CFrame.new()
local y, tint = -6, D.TOWERS[1]
---------------------------------------------------------------- gifts and cracks
local gifts, cracks, highs, shake = {}, {}, {}, 0
function UI.on.gifts(l) for _, g in pairs(gifts) do g.m:Destroy() end gifts = {} for _, q in ipairs(l) do local m = Kit.static({ { "b", 0, 1.1, 0, 2.4, 2.2, 2.4, "ff5f8f" }, { "b", 0, 1.12, 0, 2.5, 2.26, 0.6, "ffe45c" }, { "b", 0, 1.12, 0, 0.6, 2.26, 2.5, "ffe45c" }, { "s", 0.5, 2.6, 0, 1.1, 0.7, 0.5, "ffe45c" }, { "s", -0.5, 2.6, 0, 1.1, 0.7, 0.5, "ffe45c" } }, CFrame.new(), 1, C.folder, false) m.WorldPivot = CFrame.new() gifts[q[1]] = { m = m, at = q[2] } end end
function UI.on.opened(id) local g = gifts[id] if g then UI.burst(g.at + Vector3.new(0, 2, 0), 18, { "ffe45c", "ff5f8f", "ffffff" }, 24, 0.6, 0.9) g.m:Destroy() gifts[id] = nil end end
function UI.on.gifted(c) UI.say("A gift! +" .. c .. " coins", "ffe45c", 1.6) UI.tune({ 1.4, 1.8, 2.2 }) end
function UI.on.crack(n) local f = W:FindFirstChild("Tower") local p = f and f:FindFirstChild("S" .. n) if p then cracks[p] = { t = os.clock(), at = p.CFrame, c = p.Color } local r = C.body() if r and (r.Position - p.Position).Magnitude < 14 then UI.snd("snap", 0.9, 0.5) end end end
---------------------------------------------------------------- what happens to people
function UI.on.slimed(id, at) UI.burst(Vector3.new(at.X, y + 1, at.Z), 24, { tint.slime, "ffffff" }, 34, 1.4, 1) local q = C.who[id] if q and id ~= C.mine() then UI.say(q[1] .. " fell in the slime!", "ffffff", 1.8) end end
function UI.on.attop(id, at, pl) UI.burst(at + Vector3.new(0, 5, 0), 30, { "ffd23f", "ff5fa8", "4bb3ff", "8dff7a" }, 34, 0.9, 1.4) local q = C.who[id] if q and id ~= C.mine() then UI.say(("%s reached the top! Place %d"):format(q[1], pl), "ffd23f", 2.4) end end
function UI.on.ended(ok, pl, h) if ok then UI.big(pl == 1 and "FIRST AT THE TOP!" or "YOU MADE IT!", pl == 1 and "The trophy is yours" or "Place " .. pl, "ffd23f", 4) UI.tune({ 1, 1.25, 1.5, 1.75, 2, 2.5 }) else shake = 1.4 UI.big("SLIMED!", ("You climbed %d of %d steps"):format(h, D.STEPS), "8dff3f", 3) UI.snd("thud", 0.5, 1) end end
function UI.on.bubble(n) UI.big("POP!", n > 0 and "Your bubble saved you. " .. n .. " left" or "Your bubble saved you. That was the last one!", "9ae8ff", 2) UI.tune({ 1.6, 2, 2.4 }) end
function UI.on.knock(v) local r, h = C.body() if r then shake = 0.7 h:ChangeState(Enum.HumanoidStateType.Freefall) r.AssemblyLinearVelocity = v UI.snd("thud", 0.8, 0.8) end end
function UI.on.swing(id) if id == C.mine() then UI.snd("whoosh", 1.5, 0.3) end end
function UI.on.shoved(a, b) local at = C.at(b) if at then UI.burst(at + Vector3.new(0, 3, 0), 10, { "ffffff", "ffe45c" }, 22, 0.6, 0.6) if a == C.mine() then UI.float(at + Vector3.new(0, 7, 0), "SHOVE!", "ffe45c") UI.snd("thud", 1, 0.8) end end end
function UI.on.start(k) tint = D.TOWERS[k] cracks = {} UI.close() UI.big(tint.n, "Get ready...", "ffe45c", 2.6) UI.tune({ 0.8 }) for i = 1, 2 do UI.snd("ping", 0.8, 0.4, i) end end
function UI.on.go() UI.big("CLIMB!", "The slime is coming", "8dff7a", 1.6) UI.tune({ 1.6, 2 }) end
function UI.on.done(pl, h, c) UI.big(pl == 1 and "YOU WIN!" or "PLACE " .. pl, ("%d steps   +%s coins"):format(h, UI.nice(c)), pl == 1 and "ffd23f" or "ffffff", 5) UI.tune(pl == 1 and { 1, 1.25, 1.5, 1.75, 2, 2.5 } or { 1.2, 1.5 }) end
function UI.on.over(name, id) if id ~= C.mine() then UI.say(name .. " wins this climb!", "ffd23f", 4) end end
function UI.on.high(l) highs = l end
function UI.changed(s) UI.chipL.Text = ("🏆 Wins %d  ·  best %d"):format(s.st.Wins or 0, s.st.Best or 0) end
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("late") end)
---------------------------------------------------------------- the button; trampolines work on your own screen, so there is no delay
local shove = UI.action("✋ SHOVE", -150, -150, 92, "ff7a4b", Enum.KeyCode.E, function(o) o.wait(2.9) UI.send("shove") end)
local bounceAt = 0
---------------------------------------------------------------- every frame
local lastList, trail = 0, 0
Run.RenderStepped:Connect(function(dt)
	local t, id, st = os.clock(), C.mine(), C.attr("State", "break")
	shake = math.max(0, shake - dt * 2)
	local r, h = C.body()
	if h then h.CameraOffset = Vector3.new(math.noise(t * 15, 1), math.noise(t * 15, 6), 0) * shake * 2 end
	local goal = C.attr("Slime", -6)
	y = math.abs(goal - y) > 14 and goal or y + C.attr("SlimeV", 0) * dt + (goal - y) * math.min(1, dt * 2)
	local c = hex(tint.slime)
	top.CFrame, top.Color = CFrame.new(0, y - 30, 0) * CFrame.Angles(0, 0, math.pi / 2), c
	for i, b in ipairs(blobs) do b.p.CFrame = CFrame.new(b.x, y - 2.6 + math.sin(t * b.s + i) * 2.2, b.z) b.p.Color = c:Lerp(UI.WHITE, 0.15 + i % 3 * 0.08) end
	local a = r and math.atan2(r.Position.Z, r.Position.X) or 0
	eyes:PivotTo(CFrame.new(math.cos(a) * 24, y + 3 + math.sin(t * 1.6) * 1.2, math.sin(a) * 24) * CFrame.Angles(0, -a - math.pi / 2, math.sin(t) * 0.1) * CFrame.Angles(0.5, 0, 0))
	for p, q in pairs(cracks) do local k = t - q.t if not p.Parent then cracks[p] = nil elseif k < 0.9 then p.CFrame = q.at * CFrame.new(math.sin(t * 50) * 0.12, 0, math.cos(t * 43) * 0.12) p.Color = q.c:Lerp(UI.RED, k) else p.CFrame, p.Color = q.at, q.c cracks[p] = nil UI.burst(q.at.Position, 8, { "c9b8a0", "a89880" }, 12, 1, 0.8) end end
	for _, g in pairs(gifts) do g.m:PivotTo(CFrame.new(g.at + Vector3.new(0, 0.2 + math.sin(t * 3) * 0.3, 0)) * CFrame.Angles(0, t * 1.5, 0)) end
	local out for _, q in ipairs(highs) do if q[1] == id then out = q[3] end end
	local playing = st == "play" and id > 0 and C.who[id] ~= nil and not out
	shove.b.Visible = playing
	if r and playing and t > bounceAt and r.AssemblyLinearVelocity.Y < 2 then
		local f = W:FindFirstChild("Tower")
		if f and h.FloorMaterial == Enum.Material.Neon then bounceAt = t + 0.4 r.AssemblyLinearVelocity = Vector3.new(r.AssemblyLinearVelocity.X, 92, r.AssemblyLinearVelocity.Z) UI.snd("launch", 1.6, 0.5) end
	end
	if r and playing and t > trail and h.FloorMaterial == Enum.Material.Air then trail = t + 0.09 local q = D.CFG.looks[me:GetAttribute("Look") or 1] UI.burst(r.Position - Vector3.new(0, 2.6, 0), 1, { q.c, q.c2 }, 3, 0.7, 0.6) end
	if t > lastList + 0.25 then
		lastList = t
		local l = {}
		if st ~= "break" then for i, q in ipairs(highs) do local w = C.who[q[1]] if w then table.insert(l, { w[1], w[2], q[4] and "🏆" or q[3] and "OUT" or tostring(q[2]), q[3] and not q[4] }) end end end
		C.list(l)
		local mine = 0 for _, q in ipairs(highs) do if q[1] == id then mine = q[2] end end
		C.top.Text = st == "break" and "SLIME RISING!" or st == "end" and "ROUND OVER" or ("STEP %d OF %d"):format(mine, D.STEPS)
		local gap = r and math.floor(r.Position.Y - 3 - y) or 0
		C.sub.Text = st == "break" and ("Next tower in %d"):format(C.left()) or playing and ("The slime is %d below you"):format(math.max(0, gap)) or ""
		C.sub.TextColor3 = playing and gap < 14 and UI.RED or UI.WHITE
		UI.tip(st == "break" and "Buy upgrades while you wait. Friends can join you here!" or st == "play" and (playing and "Grey steps break! Glowing steps throw you up. E or ✋ to shove" or "You're in the next round") or nil)
	end
end)

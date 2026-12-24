-- Pass the Bomb: bombs over heads, the ticking, the boom and the buttons
local Players, RS, Run = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local C
C = require(Shared:WaitForChild("Arena")).client(UI, Kit, {
	art = function(_, q) return C.person(q[2]) end,
	pose = function(b, t, id) return CFrame.new(b.at + Vector3.new(0, b.go and math.abs(math.sin(t * 13 + id)) * 0.5 or 0, 0)) * CFrame.Angles(0, b.a, b.go and math.sin(t * 13 + id) * 0.08 or 0) end,
})
local BOMB = { { "s", 0, 0, 0, 3, 3, 3, "2a2c3c" }, { "s", -0.6, 0.7, -1, 0.7, 0.5, 0.4, "8a90b0" }, { "c", 0, 1.6, 0, 1, 0.6, 1, "5a5f78" }, { "c", 0.2, 2.2, 0, 0.25, 1, 0.25, "e8d0a0", 0, 0, -0.4 }, { "s", 0.45, 2.8, 0, 0.8, 0.8, 0.8, "ffd23f", 0, 0, 0, "n" }, { "s", 0.5, 0.2, -1.42, 0.5, 0.6, 0.2, "ffffff" }, { "s", -0.5, 0.2, -1.42, 0.5, 0.6, 0.2, "ffffff" }, { "b", 0, -0.55, -1.42, 0.9, 0.18, 0.2, "ffffff" } }
local bombs, out, shield, shake, red = {}, {}, {}, 0, new("Frame", UI.gui, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex("ff2f3f"), BackgroundTransparency = 1, ZIndex = 0 })
local function holding(id) for _, b in ipairs(bombs) do if b.id == id then return b end end end
function UI.on.bombs(l)
	for _, b in ipairs(bombs) do b.m:Destroy() end
	bombs = {}
	for i, q in ipairs(l) do local m = Kit.static(BOMB, CFrame.new(), 1, C.folder, false) m.WorldPivot = CFrame.new() bombs[i] = { id = q[1], ends = q[2], m = m, tick = 0 } end
end
function UI.on.got(from) shake = 0.5 UI.big("YOU HAVE THE BOMB!", from and from .. " passed it to you. Touch somebody!" or "Touch somebody to pass it on!", "ff5a5a", 1.8) UI.snd("thud", 0.7, 0.8) end
function UI.on.passed(name, n) UI.big("PASSED!", ("%s has it now. RUN!   +%d"):format(name, n), "8dff7a", 1.3) UI.tune({ 1.4, 1.9 }) end
function UI.on.pass(a, b) if a ~= C.mine() and b ~= C.mine() and C.who[b] then UI.say(C.who[b][1] .. " has the bomb!", "ffffff", 1.4) UI.snd("whoosh", 1.1, 0.25) end end
function UI.on.boom(at, id) shake = 1.6 UI.snd("thud", 0.35, 1) UI.snd("thud", 0.6, 0.8, 0.06) UI.burst(at + Vector3.new(0, 4, 0), 46, { "ffd23f", "ff8a2f", "ff4b3f", "5a5f78" }, 60, 2, 1.1) if id ~= C.mine() and C.who[id] then UI.big("BOOM!", C.who[id][1] .. " is out", "ffb52e", 1.8) end end
function UI.on.isout(id) out[id] = true end
function UI.on.outs(l) out = {} for _, id in ipairs(l) do out[id] = true end end
function UI.on.outof(pl) UI.big("KABOOM!", ("You finished in place %d. Drop gifts from the stands!"):format(pl), "ff6a6a", 3) end
function UI.on.knock(v) local r, h = C.body() if r then h:ChangeState(Enum.HumanoidStateType.FallingDown) r.AssemblyLinearVelocity = v task.delay(0.7, function() if h.Parent then h:ChangeState(Enum.HumanoidStateType.GettingUp) end end) end end
function UI.on.block(id) local at = C.at(id) if at then UI.burst(at + Vector3.new(0, 3, 0), 16, { "8dff7a", "ffffff" }, 26, 0.7, 0.7) UI.float(at + Vector3.new(0, 6, 0), "BLOCKED!", "8dff7a") end UI.snd("ping", 0.8, 0.6) end
function UI.on.dashed(id) local at, q = C.at(id), C.who[id] if at and q then UI.burst(at + Vector3.new(0, 1, 0), 8, { q[2], "ffffff" }, 12, 0.7, 0.5) end if id == C.mine() then UI.snd("launch", 1.4, 0.4) end end
function UI.on.start(name) out, shield = {}, {} UI.close() UI.big(name, "The bomb is coming. Spread out!", "ffe45c", 2.8) UI.tune({ 0.8, 0.8, 0.8, 1.6 }) end
function UI.on.done(pl, c) UI.big(pl == 1 and "YOU WIN!" or "PLACE " .. pl, ("+%s coins"):format(UI.nice(c)), pl == 1 and "ffd23f" or "ffffff", 4.5) UI.tune(pl == 1 and { 1, 1.25, 1.5, 1.75, 2, 2.5 } or { 1.2, 1.5 }) if pl == 1 then local r = C.body() if r then for i = 0, 3 do task.delay(i * 0.3, UI.burst, r.Position + Vector3.new(0, 6, 0), 20, { "ffd23f", "ff5fa8", "4bb3ff", "8dff7a" }, 34, 0.8, 1.4) end end end end
function UI.on.over(name, id) if id ~= C.mine() then UI.say(name .. " wins this round!", "ffd23f", 4) end end
---------------------------------------------------------------- power-ups and shields
local ART = { shoes = { { "b", 0.8, 0.8, 0, 1.1, 1.2, 2.4, "4bd0ff" }, { "b", -0.8, 0.8, 0, 1.1, 1.2, 2.4, "4bd0ff" }, { "b", 0.8, 0.2, -0.2, 1.2, 0.4, 2.9, "ffffff" }, { "b", -0.8, 0.2, -0.2, 1.2, 0.4, 2.9, "ffffff" }, { "b", 1.5, 1.2, 0.5, 0.2, 0.7, 1.3, "ffe45c" }, { "b", -1.5, 1.2, 0.5, 0.2, 0.7, 1.3, "ffe45c" } }, shield = { { "c", 0, 1.8, 0, 3.6, 0.6, 3.6, "3fcf74", math.pi / 2 }, { "c", 0, 1.8, -0.2, 2.6, 0.6, 2.6, "ffffff", math.pi / 2 }, { "c", 0, 1.8, -0.4, 1.4, 0.6, 1.4, "3fcf74", math.pi / 2 } } }
local powers = {}
function UI.on.power(id, k, at) if powers[id] then return end local m = Kit.static(ART[k], CFrame.new(), 1.1, C.folder, false) m.WorldPivot = CFrame.new() powers[id] = { m = m, at = at, k = k } UI.burst(at + Vector3.new(0, 3, 0), 8, { D.POWERS[k].c }, 14, 0.6, 0.7) end
function UI.on.took(id) local q = powers[id] if q then UI.burst(q.at + Vector3.new(0, 3, 0), 12, { D.POWERS[q.k].c, "ffffff" }, 24, 0.7, 0.8) q.m:Destroy() powers[id] = nil end end
function UI.on.have(k) local q = D.POWERS[k] UI.big(q.n, q.d, q.c, 1.5) UI.tune({ 1.2, 1.5, 2 }) end
function UI.on.shield(id, v) shield[id] = v or nil end
function UI.changed(s) UI.chipL.Text = ("🏆 Wins %d  ·  passes %d"):format(s.st.Wins or 0, s.st.Passes or 0) end
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("late") end)
---------------------------------------------------------------- buttons
local dash = UI.action("💨 DASH", -150, -40, 104, "4b8dff", Enum.KeyCode.Q, function(o) o.wait(5 * 0.92 ^ (UI.me and UI.me.up.dash or 0)) UI.send("dash") end)
local help = UI.action("🎁 GIFT", -150, -40, 104, "ff8a4b", Enum.KeyCode.E, function(o) o.wait(9.2) UI.send("help") end)
---------------------------------------------------------------- every frame
local glow, ring = {}, new("Part", C.folder, { Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Transparency = 0.45, Size = Vector3.new(0.2, 7, 7), CFrame = CFrame.new(0, -200, 0) })
local lastList = 0
Run.RenderStepped:Connect(function(dt)
	local t, id, st = os.clock(), C.mine(), C.attr("State", "break")
	shake = math.max(0, shake - dt * 2)
	local r, h = C.body()
	if h then h.CameraOffset = Vector3.new(math.noise(t * 15, 1), math.noise(t * 15, 6), 0) * shake * 2 end
	local got
	for _, b in ipairs(bombs) do
		local at = C.at(b.id)
		local left = math.max(0, b.ends - W:GetServerTimeNow())
		if at then
			local k = 1 + math.sin(t * (left < 4 and 26 or 10)) * 0.08
			b.m:PivotTo(CFrame.new(at + Vector3.new(0, 9 + k, 0)) * CFrame.Angles(0, t * 2, math.sin(t * 9) * 0.15))
			if t > b.tick then b.tick = t + math.clamp(left / 14, 0.1, 0.9) if r and (at - r.Position).Magnitude < 60 or b.id == id then UI.snd("ping", left < 4 and 2.4 or 1.7, b.id == id and 0.35 or 0.12) end end
		end
		if b.id == id then got = left end
	end
	red.BackgroundTransparency = got and 0.88 + math.sin(t * (got < 4 and 18 or 7)) * 0.07 or 1
	ring.CFrame = (r and id > 0 and not out[id] and st == "play") and CFrame.new(r.Position - Vector3.new(0, 2.85, 0)) * CFrame.Angles(0, 0, math.pi / 2) or CFrame.new(0, -200, 0)
	ring.Color = got and hex("ff3f4f") or hex(C.who[id] and C.who[id][2] or "ffffff")
	for i in pairs(C.who) do
		local at, s = shield[i] and not out[i] and C.at(i), glow[i]
		if at then if not s then s = new("Part", C.folder, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.ForceField, Color = hex("8dff7a"), Size = Vector3.one * 9 }) glow[i] = s end s.CFrame = CFrame.new(at + Vector3.new(0, 3, 0)) elseif s then s:Destroy() glow[i] = nil end
	end
	for _, q in pairs(powers) do q.m:PivotTo(CFrame.new(q.at + Vector3.new(0, 0.8 + math.sin(t * 3) * 0.5, 0)) * CFrame.Angles(0, t * 2, 0)) end
	local playing = st == "play" and id > 0 and C.who[id] ~= nil
	dash.b.Visible, help.b.Visible = playing and not out[id], playing and out[id] == true
	if t > lastList + 0.25 then
		lastList = t
		local l, n = {}, 0
		if st ~= "break" then for i, q in pairs(C.who) do if not out[i] then n += 1 end table.insert(l, { q[1], q[2], out[i] and "OUT" or holding(i) and "💣" or "", out[i] == true, i }) end end
		table.sort(l, function(a, b) if a[4] ~= b[4] then return b[4] end return a[5] < b[5] end)
		C.list(l)
		C.top.Text = st == "break" and "PASS THE BOMB!" or st == "end" and "ROUND OVER" or got and ("BOOM IN %d"):format(math.ceil(got)) or n .. " LEFT"
		C.top.TextColor3 = got and UI.RED or hex("ffe45c")
		C.sub.Text = st == "break" and ("Next round in %d"):format(C.left()) or st == "play" and (#bombs == 0 and "Get ready..." or #bombs > 1 and #bombs .. " bombs!" or "One bomb") or ""
		UI.tip(st == "break" and "Buy upgrades while you wait. Friends can join you here!" or st == "play" and (got and "Touch somebody to pass it on!" or playing and out[id] and "Drop gifts to help your friends" or playing and "Keep away from the bomb. Q or 💨 to dash" or "You're in the next round") or nil)
	end
end)

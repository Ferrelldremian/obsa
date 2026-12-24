-- Pillow War: flying pillows, feathers, sleepy people and the teddy
local Players, RS, Run, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local nap = {}
local C
C = require(Shared:WaitForChild("Arena")).client(UI, Kit, {
	art = function(_, q) return C.person(q[2], { { "b", 0, 5.9, 0.1, 2, 0.6, 2, q[2] }, { "k", 0.2, 7.2, 0.3, 1.8, 2.6, 1.8, q[2], 0.2, 0, -0.25 }, { "s", 0.9, 8.4, 0.6, 0.8, 0.8, 0.8, "ffffff" } }) end, tagY = 9.6,
	pose = function(b, t, id) if nap[id] and t < nap[id] then return CFrame.new(b.at + Vector3.new(0, 0.7, 0)) * CFrame.Angles(0, b.a, 0) * CFrame.Angles(math.pi / 2, 0, 0) end return CFrame.new(b.at + Vector3.new(0, b.go and math.abs(math.sin(t * 13 + id)) * 0.5 or 0, 0)) * CFrame.Angles(0, b.a, b.go and math.sin(t * 13 + id) * 0.08 or 0) end,
})
local function side() return me:GetAttribute("Side") or 0 end
---------------------------------------------------------------- pillows
local flying, shake = {}, 0
local function pillow(q) return { { "b", 0, 0, 0, 2.6, 1, 1.8, q.c }, { "b", 0, 0, 0, 2.2, 1.35, 1.4, q.c }, { "s", 1.3, 0, 0.9, 0.7, 0.7, 0.7, q.c2 }, { "s", -1.3, 0, 0.9, 0.7, 0.7, 0.7, q.c2 }, { "s", 1.3, 0, -0.9, 0.7, 0.7, 0.7, q.c2 }, { "s", -1.3, 0, -0.9, 0.7, 0.7, 0.7, q.c2 } } end
function UI.on.fly(id, by, at, v, big, look) local m = Kit.static(pillow(D.CFG.looks[look] or D.CFG.looks[1]), CFrame.new(), big and 2.6 or 1, C.folder, false) m.WorldPivot = CFrame.new() flying[id] = { m = m, at = at, v = v, t = os.clock(), spin = math.random() * 6 } local r = C.body() UI.snd("whoosh", big and 0.7 or 1.3, by == C.mine() and 0.35 or r and (r.Position - at).Magnitude < 40 and 0.1 or 0.03) end
function UI.on.land(id, at) local q = flying[id] if q then flying[id] = nil q.m:Destroy() UI.burst(at, 7, { "ffffff", "f4ecff" }, 12, 0.5, 0.9) end end
function UI.on.hit(a, b, secs) nap[b] = os.clock() + secs local at = C.at(b) if at then UI.burst(at + Vector3.new(0, 3, 0), 22, { "ffffff", "f4ecff", C.who[a] and C.who[a][2] or "ffffff" }, 26, 0.7, 1.3) end if a ~= C.mine() and b ~= C.mine() then UI.snd("thud", 1.5, 0.12) end end
function UI.on.scored(n, row, c) UI.snd("thud", 1.1, 0.7) UI.tune(row >= 3 and { 1.4, 1.7, 2.1 } or { 1.6 }) if row >= 3 then UI.big(row .. " IN A ROW!", ("%s is asleep  +%d"):format(n, c), "ffe45c", 1.4) else UI.say(("%s is asleep! +%d"):format(n, c), "8dff7a", 1.6) end end
function UI.on.asleep(by, secs, v) shake = 1 UI.big("ZZZZZ...", by .. " got you! Awake in " .. math.ceil(secs), "a8b8ff", math.min(3, secs)) UI.snd("thud", 0.7, 0.8) local r, h = C.body() if r then h:ChangeState(Enum.HumanoidStateType.FallingDown) r.AssemblyLinearVelocity = v task.delay(math.max(0.5, secs - 0.2), function() if h.Parent then h:ChangeState(Enum.HumanoidStateType.GettingUp) end end) end end
---------------------------------------------------------------- the teddy
local bear = Kit.static({ { "s", 0, 1.6, 0, 3, 3.2, 2.6, "c98a4a" }, { "s", 0, 1.5, -0.9, 1.9, 2.1, 1.3, "f0d0a0" }, { "s", 0, 4, 0, 2.7, 2.5, 2.4, "c98a4a" }, { "s", 1, 5.1, 0, 1, 1, 0.7, "c98a4a" }, { "s", -1, 5.1, 0, 1, 1, 0.7, "c98a4a" }, { "s", 0, 3.7, -1.1, 1.2, 0.9, 0.7, "f0d0a0" }, { "s", 0, 3.95, -1.45, 0.45, 0.35, 0.3, "3a2a24" }, { "s", 0.55, 4.4, -1.1, 0.34, 0.4, 0.3, "20242e" }, { "s", -0.55, 4.4, -1.1, 0.34, 0.4, 0.3, "20242e" }, { "s", 1.6, 2.1, -0.4, 1, 1.9, 1, "c98a4a", 0, 0, 0.6 }, { "s", -1.6, 2.1, -0.4, 1, 1.9, 1, "c98a4a", 0, 0, -0.6 }, { "s", 0.9, 0.4, -0.8, 1.2, 1, 1.7, "c98a4a" }, { "s", -0.9, 0.4, -0.8, 1.2, 1, 1.7, "c98a4a" }, { "b", 0, 2.8, -1.1, 1.4, 0.6, 0.4, "ff5f6f" } }, CFrame.new(), 1, C.folder, false)
bear.WorldPivot = CFrame.new()
local teddy = { by = 0, at = Vector3.zero }
function UI.on.teddy(by, at) teddy.by, teddy.at = by, at if by == C.mine() and by ~= 0 then UI.big("YOU HAVE THE TEDDY!", "Bring it to your bed", "ffe45c", 1.8) end end
function UI.on.teddyhome(c) UI.big("GOOD NIGHT, TEDDY!", ("+%d points for your team  +%d coins"):format(C.attr("Teddy", D.TEDDY), c), "8dff7a", 2.4) UI.tune({ 1, 1.25, 1.5, 2 }) end
function UI.on.news(t, c) UI.say(t, c, 2.2) end
---------------------------------------------------------------- power-ups
local ART = { big = pillow({ c = "ffd23f", c2 = "ffffff" }), triple = { { "b", 0, 0.4, 0, 2.4, 0.7, 1.6, "a05cff" }, { "b", 0, 1.3, 0, 2.4, 0.7, 1.6, "c08aff" }, { "b", 0, 2.2, 0, 2.4, 0.7, 1.6, "e0c8ff" } }, cocoa = { { "c", 0, 1, 0, 2.2, 2.2, 2.2, "ff8a4b" }, { "c", 0, 2, 0, 1.9, 0.4, 1.9, "6a3a24" }, { "t", 1.4, 1, 0, 1.4, 1.4, 0.5, "ff8a4b" }, { "b", 0.3, 2.3, 0.2, 0.6, 0.4, 0.6, "ffffff" }, { "b", -0.4, 2.3, -0.2, 0.6, 0.4, 0.6, "ffffff" } } }
local powers = {}
function UI.on.power(id, k, at) if powers[id] then return end local m = Kit.static(ART[k], CFrame.new(), 1.2, C.folder, false) m.WorldPivot = CFrame.new() powers[id] = { m = m, at = at, k = k } UI.burst(at + Vector3.new(0, 3, 0), 8, { D.POWERS[k].c }, 14, 0.6, 0.7) end
function UI.on.took(id) local q = powers[id] if q then UI.burst(q.at + Vector3.new(0, 3, 0), 12, { D.POWERS[q.k].c, "ffffff" }, 24, 0.7, 0.8) q.m:Destroy() powers[id] = nil end end
function UI.on.have(k) local q = D.POWERS[k] UI.big(q.n, q.d, q.c, 1.5) UI.tune({ 1.2, 1.5, 2 }) end
function UI.changed(s) UI.chipL.Text = ("🎯 Hits %d  ·  wins %d"):format(s.st.Hits or 0, s.st.Wins or 0) end
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("late") end)
---------------------------------------------------------------- the two scores
local pts, goal = { 0, 0 }, D.GOAL
local bars = {}
local holder = UI.scaled(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 58), Size = UDim2.fromOffset(340, 28), BackgroundTransparency = 1 }))
for i, q in ipairs(D.SIDES) do
	local f = UI.round(new("Frame", holder, { Position = UDim2.fromOffset(i == 1 and 0 or 174, 0), Size = UDim2.fromOffset(166, 28), BackgroundTransparency = 0.1 }), 10)
	local b = UI.round(new("Frame", f, { AnchorPoint = Vector2.new(i == 1 and 1 or 0, 0), Position = UDim2.fromScale(i == 1 and 1 or 0, 0), Size = UDim2.fromScale(0, 1), BackgroundColor3 = hex(q.c) }), 10)
	local l = new("TextLabel", f, { Position = UDim2.fromScale(0.05, 0.1), Size = UDim2.fromScale(0.9, 0.8), ZIndex = 3 }) new("UIStroke", l, { Thickness = 1.5, Color = UI.INK })
	bars[i] = { b = b, l = l }
end
function UI.on.points(a, b, g) pts, goal = { a, b }, g end
function UI.on.start() UI.close() nap = {} local q = D.SIDES[side()] if q then UI.big("YOU ARE " .. q.n .. "!", "Throw pillows at the other team", q.c, 3) else UI.big("PILLOW WAR!", "You're in the next round", "ffffff", 3) end UI.tune({ 0.8, 0.8, 0.8, 1.6 }) end
function UI.on.done(r, hits, c) UI.big(r == 1 and "YOUR TEAM WINS!" or r == 0 and "A DRAW!" or "THEY WIN THIS ONE", ("%d hits   +%s coins"):format(hits, UI.nice(c)), r == 1 and "ffd23f" or "ffffff", 5) UI.tune(r == 1 and { 1, 1.25, 1.5, 1.75, 2, 2.5 } or { 1.2, 1.5 }) end
function UI.on.over(_, best, n) UI.say(("Best thrower: %s with %d"):format(best, n), "ffd23f", 5) end
---------------------------------------------------------------- throwing
local function throw(o) local r = C.body() if not r then return end local v = W.CurrentCamera.CFrame.LookVector * Vector3.new(1, 0, 1) if v.Magnitude < 0.05 then v = r.CFrame.LookVector end o.wait(0.8 * 0.93 ^ (UI.me and UI.me.up.rate or 0)) UI.send("throw", v.Unit) end
local throwB = UI.action("🛏 THROW", -150, -40, 112, "ff7a4b", Enum.KeyCode.E, throw)
UIS.InputBegan:Connect(function(i, busy) if not busy and i.UserInputType == Enum.UserInputType.MouseButton1 then throwB.go() end end)
local cross = UI.scaled(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.42), Size = UDim2.fromOffset(12, 12), BackgroundColor3 = UI.WHITE, BackgroundTransparency = 0.3, Visible = false }), 6))
---------------------------------------------------------------- every frame
local lastList, zz = 0, 0
Run.RenderStepped:Connect(function(dt)
	local t, id, st = os.clock(), C.mine(), C.attr("State", "break")
	shake = math.max(0, shake - dt * 2)
	local _, h = C.body()
	if h then h.CameraOffset = Vector3.new(math.noise(t * 15, 1), math.noise(t * 15, 6), 0) * shake * 2 end
	for i, q in pairs(flying) do q.v -= Vector3.new(0, D.DROP * dt, 0) q.at += q.v * dt q.m:PivotTo(CFrame.new(q.at) * CFrame.Angles(t * 9 + q.spin, t * 7, 0)) if t - q.t > 2.2 then q.m:Destroy() flying[i] = nil end end
	local at = teddy.by ~= 0 and C.at(teddy.by)
	bear:PivotTo(at and CFrame.new(at + Vector3.new(0, 7, 0)) or CFrame.new(teddy.at + Vector3.new(0, 0.4 + math.abs(math.sin(t * 2.5)) * 0.8, 0)) * CFrame.Angles(0, t, 0))
	for _, q in pairs(powers) do q.m:PivotTo(CFrame.new(q.at + Vector3.new(0, 1.2 + math.sin(t * 3) * 0.5, 0)) * CFrame.Angles(0, t * 2, 0)) end
	if t > zz then zz = t + 0.8 for i, till in pairs(nap) do local v = t < till and C.at(i) if v then UI.float(v + Vector3.new(0, 3, 0), "Z", "c8d4ff") end end end
	local playing = st == "play" and side() > 0
	throwB.b.Visible, cross.Visible = playing, playing
	for i, b in ipairs(bars) do b.b.Size = UDim2.fromScale(math.clamp(pts[i] / goal, 0, 1), 1) b.l.Text = D.SIDES[i].n .. " " .. pts[i] end
	holder.Visible = st ~= "break"
	if t > lastList + 0.25 then
		lastList = t
		C.list({})
		local s = C.left()
		C.top.Text = st == "break" and "PILLOW WAR!" or st == "end" and "ROUND OVER" or ("%d:%02d"):format(s // 60, s % 60)
		C.sub.Text = st == "break" and ("Next round in %d"):format(s) or ""
		UI.tip(st == "break" and "Buy upgrades while you wait. Friends can join you here!" or st == "play" and (nap[id] and t < nap[id] and "Sweet dreams..." or teddy.by == id and id > 0 and "Run to your bed with the teddy!" or playing and "Look at somebody and press E, click or 🛏 to throw" or "You're in the next round") or nil)
	end
end)

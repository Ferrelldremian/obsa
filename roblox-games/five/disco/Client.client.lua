-- Disco Drop: the big colour card, the falling tiles, the lights and the dancing
local Players, RS, Run = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local danceT = {}
local C
C = require(Shared:WaitForChild("Arena")).client(UI, Kit, {
	art = function(_, q) return C.person(q[2], { { "s", 0, 6.3, 0.1, 3, 2.4, 2.8, "3a2a24" }, { "b", 0, 5.35, -0.96, 1.7, 0.4, 0.12, "20242e" } }) end,
	pose = function(b, t, id) if not b.go then return CFrame.new(b.at + Vector3.new(0, math.abs(math.sin(t * 5 + id)) * 0.7, 0)) * CFrame.Angles(0, b.a + math.sin(t * 2.5 + id) * 0.7, math.sin(t * 5 + id) * 0.12) end return CFrame.new(b.at + Vector3.new(0, math.abs(math.sin(t * 13 + id)) * 0.5, 0)) * CFrame.Angles(0, b.a, math.sin(t * 13 + id) * 0.08) end,
})
local world = W:WaitForChild("World")
---------------------------------------------------------------- the card with the colour
local card = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 0), Size = UDim2.fromOffset(330, 92), Visible = false }), 20), UI.WHITE, 0.1, 5))
local word = new("TextLabel", card, { Position = UDim2.fromScale(0.05, 0.08), Size = UDim2.fromScale(0.9, 0.62) }) new("UIStroke", word, { Thickness = 3, Color = UI.INK })
local clockF = UI.round(new("Frame", card, { Position = UDim2.fromScale(0.05, 0.76), Size = UDim2.fromScale(0.9, 0.14) }), 6)
local clockB = UI.round(new("Frame", clockF, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = UI.WHITE }), 6)
local called, t0, secs, out, shake, falling, tick = 0, 0, 1, {}, 0, {}, 0
function UI.on.call(k, lie, s)
	called, t0, secs, tick = k, os.clock(), s, 0
	local q, l = D.COL[k], D.COL[lie]
	word.Text, word.TextColor3 = q.n, lie ~= k and hex(l.c) or UI.WHITE
	card.BackgroundColor3 = lie ~= k and UI.INK or hex(q.c)
	UI.tune({ 1.2, 1.6 })
end
function UI.on.drop(k)
	called = 0
	UI.snd("thud", 0.6, 0.7)
	shake = 0.4
	for c = 1, D.N * D.N do local p = world:FindFirstChild("T" .. c) if p and p.Transparency >= 1 then local m = p:Clone() m.Name, m.CanCollide, m.CanQuery, m.Transparency, m.Parent = "Falling", false, false, 0, C.folder table.insert(falling, { m = m, at = p.CFrame, t = os.clock() + (c % 7) * 0.02, c = c }) end end
end
function UI.on.safe(k, n) if not out[C.mine()] and C.mine() > 0 and C.who[C.mine()] then UI.say(("Drop %d! %d dancers left"):format(k, n), "8dff7a", 1.4) UI.tune({ 1.5, 1.9 }) end end
function UI.on.outs(l) out = {} for _, id in ipairs(l) do out[id] = true end end
function UI.on.fell(id, at) out[id] = true UI.burst(Vector3.new(at.X, D.UP - 14, at.Z), 14, { "ff7ad0", "4bd0ff", "ffe45c" }, 24, 0.8, 0.8) local q = C.who[id] if q and id ~= C.mine() then UI.say(q[1] .. " fell!", "ffffff", 1.6) end end
function UI.on.outof(pl, n) shake = 1.2 UI.big("WHOOOPS!", ("Place %d. You survived %d drops"):format(pl, math.max(0, n)), "ff7ad0", 3) UI.snd("whoosh", 0.4, 0.7) end
function UI.on.wings() UI.big("FLAP FLAP!", "Your second chance brought you back", "9ae8ff", 2) UI.tune({ 1.6, 2, 2.4 }) end
function UI.on.knock(v) local r = C.body() if r then shake = 0.6 r.AssemblyLinearVelocity = v UI.snd("thud", 0.8, 0.8) end end
function UI.on.shoved(a, b) local at = C.at(b) if at then UI.burst(at + Vector3.new(0, 3, 0), 10, { "ffffff", "ffe45c" }, 22, 0.6, 0.6) if a == C.mine() then UI.snd("thud", 1, 0.8) UI.float(at + Vector3.new(0, 7, 0), "SHOVE!", "ffe45c") end end end
function UI.on.dances(id) danceT[id] = os.clock() end
function UI.on.start(n, d) out, called = {}, 0 UI.close() UI.big(n, d, "ffe45c", 2.8) UI.tune({ 0.8, 0.8, 0.8, 1.6 }) end
function UI.on.done(pl, c) UI.big(pl == 1 and "KING OF THE DISCO!" or "PLACE " .. pl, ("+%s coins"):format(UI.nice(c)), pl == 1 and "ffd23f" or "ffffff", 4.5) UI.tune(pl == 1 and { 1, 1.25, 1.5, 1.75, 2, 2.5 } or { 1.2, 1.5 }) end
function UI.on.over(name, id) if id ~= C.mine() then UI.say(name .. " wins the dance!", "ffd23f", 4) end end
function UI.changed(s) UI.chipL.Text = ("🏆 Wins %d  ·  best %d"):format(s.st.Wins or 0, s.st.Best or 0) end
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("late") end)
---------------------------------------------------------------- buttons
local shove = UI.action("🫸 SHOVE", -150, -150, 92, "ff7a4b", Enum.KeyCode.E, function(o) o.wait(2.5) UI.send("shove") end)
local dance = UI.action("🕺 DANCE", -270, -40, 84, "ff5fd0", Enum.KeyCode.Q, function(o) o.wait(3) UI.send("dance") UI.tune({ 1.2, 1.5, 1.2 }) end)
---------------------------------------------------------------- lights
local beams = {}
for i = 1, 6 do beams[i] = new("Part", C.folder, { Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.Neon, Transparency = 0.82, Color = hex(D.COL[i].c), Size = Vector3.new(2.4, 2.4, 90) }) end
local lastList = 0
Run.RenderStepped:Connect(function(dt)
	local t, id, st = os.clock(), C.mine(), C.attr("State", "break")
	shake = math.max(0, shake - dt * 2)
	local r, h = C.body()
	local mine = danceT[id] and t - danceT[id] < 1.6
	if h then h.CameraOffset = Vector3.new(math.noise(t * 15, 1), math.noise(t * 15, 6), 0) * shake * 2 end
	for i, b in ipairs(beams) do local a = t * 0.5 + i * 1.047 b.CFrame = CFrame.lookAt(Vector3.new(0, 104, 0), Vector3.new(math.cos(a) * 52, D.UP, math.sin(a * 1.3) * 52)) * CFrame.new(0, 0, -45) end
	for i = #falling, 1, -1 do local q = falling[i] local k = t - q.t if k > 1.5 then q.m:Destroy() table.remove(falling, i) elseif k > 0 then q.m.CFrame = q.at * CFrame.new(0, -70 * k * k, 0) * CFrame.Angles(k * (q.c % 3 - 1), 0, k * (q.c % 5 - 2) * 0.5) end end
	for i, s in pairs(danceT) do local at = C.at(i) if t - s > 1.6 then danceT[i] = nil elseif at and math.random() < dt * 14 then local q = C.who[i] UI.burst(at + Vector3.new(0, 1, 0), 1, { q and q[2] or "ffffff", "ffffff" }, 16, 0.6, 0.7) end end
	if mine and r then r.CFrame *= CFrame.Angles(0, dt * 11, 0) end
	local k = 1 - (t - t0) / secs
	card.Visible = called > 0 and k > -0.05
	clockB.Size = UDim2.fromScale(math.clamp(k, 0, 1), 1)
	clockB.BackgroundColor3 = k < 0.35 and UI.RED or UI.WHITE
	card.Position = UDim2.new(0.5, 0, 0, 60 + math.abs(math.sin(t * 6)) * 4)
	if card.Visible and t > tick then tick = t + math.max(0.12, k * 0.6) UI.snd("ping", 2 - k * 0.6, 0.16) end
	local playing = st == "play" and id > 0 and C.who[id] ~= nil and not out[id]
	shove.b.Visible, dance.b.Visible = playing, playing
	if t > lastList + 0.25 then
		lastList = t
		local l, n = {}, 0
		if st ~= "break" then for i, q in pairs(C.who) do if not out[i] then n += 1 end table.insert(l, { q[1], q[2], out[i] and "OUT" or "", out[i] == true, i }) end end
		table.sort(l, function(a, b) if a[4] ~= b[4] then return b[4] end return a[5] < b[5] end)
		C.list(l)
		C.top.Text = st == "break" and "DISCO DROP!" or st == "end" and "ROUND OVER" or ("DROP %d  ·  %d LEFT"):format(C.attr("Turn", 0), n)
		C.sub.Text = st == "break" and ("Next round in %d"):format(C.left()) or ""
		UI.tip(st == "break" and "Vote for the next round! Friends can join you here" or st == "play" and (playing and (called > 0 and "Stand on " .. D.COL[called].n .. "!" or "Look at the floor and get ready...") or "You're in the next round") or nil)
	end
end)

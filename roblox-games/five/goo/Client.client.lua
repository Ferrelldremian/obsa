-- Goo Tag: goo, soap bubbles and who is still clean
local Players, RS, Run = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W = Players.LocalPlayer, Kit.hex, UI.new, workspace
UI.start(D.CFG)
local goo = {}
local C
C = require(Shared:WaitForChild("Arena")).client(UI, Kit, {
	art = function(id, q)
		if goo[id] then return { { "s", 0, 2.6, 0, 4.4, 5.2, 4, D.GOO }, { "s", 0, 5.6, 0, 3.2, 2.8, 3, D.GOO }, { "s", 1.9, 1, 0.4, 1.8, 2, 1.8, "8dff5f" }, { "s", -1.8, 0.9, -0.3, 1.7, 1.8, 1.7, "8dff5f" }, { "s", 0.75, 6, -1.3, 1, 1.2, 0.6, "ffffff" }, { "s", -0.75, 6, -1.3, 1, 1.2, 0.6, "ffffff" }, { "s", 0.75, 6, -1.6, 0.45, 0.6, 0.3, "20242e" }, { "s", -0.75, 6, -1.6, 0.45, 0.6, 0.3, "20242e" }, { "b", 0, 4.9, -1.4, 1.7, 0.5, 0.4, "2f6a1f" }, { "s", 2.4, 3.8, -1, 1.1, 1.1, 2.6, "8dff5f" }, { "s", -2.4, 3.8, -1, 1.1, 1.1, 2.6, "8dff5f" } } end
		return C.person(q[2], { { "c", 0, 6, 0, 3, 0.25, 3, q[2] }, { "s", 0, 6.3, 0, 2.1, 1.7, 2.1, q[2] } })
	end,
	pose = function(b, t, id) return CFrame.new(b.at + Vector3.new(0, b.go and math.abs(math.sin(t * 13 + id)) * 0.5 or 0, 0)) * CFrame.Angles(goo[id] and -0.12 or 0, b.a, b.go and math.sin(t * 13 + id) * 0.09 or 0) end,
})
local soaps, shake, haveSoap, screen = {}, 0, false, new("Frame", UI.gui, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex(D.GOO), BackgroundTransparency = 1, ZIndex = 0 })
function UI.on.goos(l) local was = goo goo = {} for _, id in ipairs(l) do goo[id] = true end for id in pairs(C.bots) do if (was[id] or false) ~= (goo[id] or false) then C.drop(id) end end end
function UI.on.gooed(id, by) local at = C.at(id) if at then UI.burst(at + Vector3.new(0, 3, 0), 24, { D.GOO, "8dff5f", "c0ff9a" }, 28, 1, 0.9) end local q = C.who[id] if q and id ~= C.mine() and by ~= C.mine() then UI.say(q[1] .. (by == 0 and " is a goo monster!" or " turned to goo!"), "b0ff8a", 2) end UI.snd("snap", 0.6, 0.3) end
function UI.on.youare(v, by) shake = 1 haveSoap = false if v then UI.big(by and "YOU'RE GOO!" or "YOU ARE THE GOO MONSTER!", by and by .. " got you. Now catch the others!" or "Touch everybody!", "8dff5f", 2.6) UI.snd("thud", 0.6, 0.9) else UI.big("CLEAN AGAIN!", by .. " washed you. RUN!", "9ae8ff", 2.2) UI.tune({ 1.4, 1.8, 2.2 }) end end
function UI.on.got(n, c) UI.big("SPLAT!", ("%s is goo now  +%d"):format(n, c), "8dff5f", 1.3) UI.tune({ 1.2, 1.6 }) end
function UI.on.soap(id, at) if soaps[id] then return end local m = Kit.static({ { "b", 0, 1.3, 0, 3, 1.3, 2, "ff9ad0" }, { "s", 1.2, 2.4, 0.4, 1, 1, 1, "e8f8ff" }, { "s", -0.8, 2.6, -0.3, 1.4, 1.4, 1.4, "e8f8ff" }, { "s", 0.2, 3.2, 0.2, 0.8, 0.8, 0.8, "ffffff" } }, CFrame.new(), 1.2, C.folder, false) m.WorldPivot = CFrame.new() soaps[id] = { m = m, at = at } end
function UI.on.took(id) local q = soaps[id] if q then UI.burst(q.at + Vector3.new(0, 3, 0), 10, { "ffffff", "ff9ad0" }, 20, 0.7, 0.8) q.m:Destroy() soaps[id] = nil end end
function UI.on.havesoap() haveSoap = true UI.big("YOU HAVE SOAP!", "Use it when a monster is close", "ff9ad0", 1.8) UI.tune({ 1.4, 1.8 }) end
function UI.on.splash(at, r) UI.burst(at + Vector3.new(0, 3, 0), 40, { "ffffff", "c8f0ff", "ffc0e4" }, r * 3.2, 1.6, 1.3) UI.snd("whoosh", 0.8, 0.6) end
function UI.on.washed(n) haveSoap = false UI.say(n > 0 and ("You washed %d monster%s!"):format(n, n == 1 and "" or "s") or "The soap made the floor slippery, but nobody got clean", n > 0 and "9ae8ff" or "ffffff", 2) end
function UI.on.dashed(id) local at = C.at(id) if at then UI.burst(at + Vector3.new(0, 1, 0), 8, { goo[id] and D.GOO or "ffffff", "ffffff" }, 12, 0.7, 0.5) end if id == C.mine() then UI.snd("launch", 1.4, 0.4) end end
function UI.on.start(n) goo, haveSoap = {}, false UI.close() UI.big(n, "Spread out! Somebody will turn to goo...", "ffe45c", 3) UI.tune({ 0.8, 0.8, 0.8, 1.6 }) end
function UI.on.done(ok, s, h, c) UI.big(ok and "SQUEAKY CLEAN!" or "STICKY!", ("Clean for %d seconds%s   +%s coins"):format(s, h > 0 and ", caught " .. h or "", UI.nice(c)), ok and "ffd23f" or "8dff5f", 5) UI.tune(ok and { 1, 1.25, 1.5, 1.75, 2, 2.5 } or { 1.2, 1.5 }) end
function UI.on.over(n) UI.say(n == 0 and "The goo wins!" or n == 1 and "One person stayed clean!" or n .. " people stayed clean!", "ffe45c", 5) end
function UI.changed(s) UI.chipL.Text = ("🧼 Clean %d  ·  gooed %d"):format(s.st.Clean or 0, s.st.Gooed or 0) end
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("late") end)
---------------------------------------------------------------- buttons
local leap = UI.action("💨 DASH", -150, -40, 104, "4b8dff", Enum.KeyCode.Q, function(o) o.wait((goo[C.mine()] and 4 or 6) * 0.92 ^ (UI.me and UI.me.up.leap or 0)) UI.send("leap") end)
local soapB = UI.action("🧼 SOAP", -270, -40, 104, "ff7ac0", Enum.KeyCode.E, function() UI.send("wash") end)
---------------------------------------------------------------- every frame
local lastList = 0
Run.RenderStepped:Connect(function(dt)
	local t, id, st = os.clock(), C.mine(), C.attr("State", "break")
	shake = math.max(0, shake - dt * 2)
	local r, h = C.body()
	if h then h.CameraOffset = Vector3.new(math.noise(t * 15, 1), math.noise(t * 15, 6), 0) * shake * 2 end
	for _, q in pairs(soaps) do q.m:PivotTo(CFrame.new(q.at + Vector3.new(0, 0.6 + math.sin(t * 3) * 0.4, 0)) * CFrame.Angles(0, t * 1.6, 0)) end
	local near = 99
	if r and not goo[id] then for i in pairs(goo) do local at = C.at(i) if at then near = math.min(near, (at - r.Position).Magnitude) end end end
	local playing = st == "play" and id > 0 and C.who[id] ~= nil
	screen.BackgroundTransparency = playing and (goo[id] and 0.93 or near < 16 and 0.9 + math.sin(t * 10) * 0.04) or 1
	leap.b.Visible, soapB.b.Visible = playing, playing and haveSoap and not goo[id]
	leap.b.Text = goo[id] and "🟢 LEAP" or "💨 DASH"
	if t > lastList + 0.25 then
		lastList = t
		local l, n, m = {}, 0, 0
		if st ~= "break" then for i, q in pairs(C.who) do if goo[i] then m += 1 else n += 1 end table.insert(l, { q[1], q[2], goo[i] and "GOO" or "", false, i }) end end
		table.sort(l, function(a, b) if (a[3] == "GOO") ~= (b[3] == "GOO") then return b[3] == "GOO" end return a[5] < b[5] end)
		C.list(l)
		local s = C.left()
		C.top.Text = st == "break" and "GOO TAG!" or st == "end" and "ROUND OVER" or ("%d CLEAN  ·  %d GOO"):format(n, m)
		C.sub.Text = st == "break" and ("Next round in %d"):format(s) or st == "play" and ("%d:%02d left"):format(s // 60, s % 60) or ""
		C.sub.TextColor3 = st == "play" and s <= 20 and UI.RED or UI.WHITE
		UI.tip(st == "break" and "Vote for the next place! Friends can join you here" or st == "play" and (m == 0 and "Run away from each other!" or goo[id] and "Touch clean people. Q or 🟢 to leap" or haveSoap and "Press E or 🧼 when a monster is close!" or playing and "Stay clean! Soap can wash the monsters" or "You're in the next round") or nil)
	end
end)

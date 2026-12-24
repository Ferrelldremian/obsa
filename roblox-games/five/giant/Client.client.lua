-- Shhh! Sleeping Giant: the noise bar, sneaking, snoring, hiding and the way home
local Players, RS, Run, Lighting, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("Lighting"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new = Players.LocalPlayer, Kit.hex, UI.new
UI.start(D.CFG)
local function body() local c = me.Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h end end
local bar = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(400, 62), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
local face = new("TextLabel", bar, { Position = UDim2.fromOffset(10, 8), Size = UDim2.fromOffset(46, 46), Text = "😴" })
local word = new("TextLabel", bar, { Position = UDim2.fromOffset(66, 6), Size = UDim2.fromOffset(320, 22), TextXAlignment = Enum.TextXAlignment.Left })
local track = UI.round(new("Frame", bar, { Position = UDim2.fromOffset(66, 34), Size = UDim2.fromOffset(320, 18), BackgroundColor3 = hex("3a2f5c") }), 9)
local fill = UI.round(new("Frame", track, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = UI.GREEN }), 9)
local sackT = UI.scaled(UI.edge(UI.round(UI.pad(new("TextLabel", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 92), Size = UDim2.fromOffset(300, 38), BackgroundTransparency = 0.2 }), 0.16, 0.04), 16)))
local sneaking = false
local sneakB
sneakB = UI.action("SNEAK", -24, -150, 112, "7d5cff", Enum.KeyCode.LeftShift, function()
	sneaking = not sneaking
	UI.send("sneak", sneaking)
	UI.snd("click", 1, 0.4)
	sneakB.b.BackgroundColor3 = sneaking and UI.GREEN or hex("7d5cff")
	sneakB.b.Text = sneaking and "RUN" or "SNEAK"
end)
local sing = UI.action("SING", -148, -112, 86, "ff7aa8", Enum.KeyCode.E, function(o) o.wait(40 - 3 * (UI.me and UI.me.up.lull or 0)) UI.send("sing") end)
local till, wakeT, dreamT, lastState = 0, 0, 0, ""
local zzz = 0
function UI.on.song(at) UI.tune({ 1, 1.25, 1.5, 1.25, 1 }) for i = 0, 6 do task.delay(i * 0.2, function() UI.burst(at + Vector3.new(0, 4, 0), 3, { "ff9bd8", "ffe45c", "b8a0ff" }, 9, 1, 1.4) end) end end
function UI.on.squeak(at, k) UI.snd(k == "leaf" and "snap" or "ping", k == "duck" and 2.4 or k == "bell" and 3 or 1.4, 0.6) if k == "duck" then UI.snd("ping", 1.8, 0.6, 0.12) end UI.float(at, k == "duck" and "SQUEAK!" or k == "bell" and "DING!" or "CRUNCH!", "ff8f5a") end
function UI.on.noise() end
function UI.on.wake(t) till = os.clock() + t UI.big("HE'S WAKING UP!", "Hide in a green bush, or run home!", "ff5f5f", 3) UI.snd("launch", 0.4, 0.8) for i = 0, 4 do UI.snd("ping", 0.6, 0.5, i * 0.8) end end
function UI.on.awake(t) till = os.clock() + t UI.big("DON'T MOVE...", nil, "ffb52e", 2) UI.snd("thud", 0.4, 0.9) end
function UI.on.asleep() UI.say("He's asleep again. Shhh...", "b8d0ff", 3) UI.tune({ 1.5, 1.25, 1 }) end
function UI.on.caught(n, keep) UI.big("CAUGHT!", n > 0 and ("He took back " .. n .. (n == 1 and " treasure" or " treasures") .. (keep > 0 and ", but you kept " .. UI.nice(keep) .. " coins" or "")) or "He flicked you home", "ff6f6f", 3) UI.snd("thud", 0.6, 0.8) UI.tune({ 0.9, 0.6 }) end
function UI.on.got(at, n, v) UI.say(n .. "! Take it home for " .. v .. " coins", "ffe45c", 2) UI.tune(v > 80 and { 1.2, 1.5, 1.8, 2.4 } or { 1.3, 1.7 }) UI.burst(at + Vector3.new(0, 2, 0), v > 80 and 24 or 10, { "ffd23f", "ffffff", "ffe88a" }, 18, 0.7, 0.8) end
function UI.on.home(v, n) UI.big("+" .. UI.nice(v) .. " coins", n .. (n == 1 and " treasure" or " treasures") .. " safely home", "8dff7a", 2) UI.tune({ 1, 1.25, 1.5, 2 }) local r = body() if r then UI.burst(r.Position, 24, { "ffd23f", "8dff7a", "ff8ac4", "ffffff" }, 26, 0.9, 1.2) end end
function UI.on.built(n, at) task.delay(1.6, function() UI.big("NEW: " .. n:upper(), "Your village is growing", "ffd23f", 2.4) UI.tune({ 1, 1.33, 1.66, 2 }) for i = 0, 2 do UI.burst(at, 20, { "ffd23f", "ff8ac4", "4bb3ff", "8dff7a" }, 34, 1.1, 1.4) end end) end
function UI.on.dream(t) dreamT = os.clock() + t UI.big("GOLDEN DREAM", "Treasure is worth double for " .. t .. " seconds!", "ffd23f", 4) UI.tune({ 1, 1.5, 2, 2.5 }) end
function UI.changed(s) UI.chipL.Text = ("💎 %s stolen"):format(UI.nice(s.st.Treasures or 0)) end
-- the way home, and the bubble at his nose
local pin = Kit.static({ { "k", 0, 0, 0, 6, 7, 6, "ffe45c", math.pi, 0, 0, "n" } }, CFrame.new(0, -500, 0), 1, UI.fx, false)
local pinP = {}
for _, p in ipairs(pin:GetDescendants()) do if p:IsA("BasePart") then table.insert(pinP, { p, CFrame.new(0, 500, 0) * p.CFrame }) end end
local bubble = new("Part", UI.fx, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Glass, Color = hex("bfe8ff"), Transparency = 0.4, Size = Vector3.one })
local lamps = {}
local NOSE = D.AT + Vector3.new(-90, 65, 0)
Run.RenderStepped:Connect(function(dt)
	local t = os.clock()
	local n, st, sn = workspace:GetAttribute("Noise") or 0, workspace:GetAttribute("State") or "sleep", workspace:GetAttribute("Snore")
	local r, h = body()
	fill.Size = UDim2.fromScale(math.clamp(n / 100, 0, 1), 1)
	fill.BackgroundColor3 = n < 45 and UI.GREEN or n < 75 and UI.HOT or UI.RED
	if st == "sleep" then
		face.Text = n < 45 and "😴" or n < 75 and "😪" or "😣"
		word.Text = sn and "SNORING! He can't hear you. RUN!" or n < 45 and "Fast asleep" or n < 75 and "Shhh... he's moving" or "Too loud! Stop running!"
		word.TextColor3 = sn and UI.GREEN or n >= 75 and UI.RED or UI.WHITE
	else
		face.Text = st == "warn" and "😳" or "👀"
		word.Text = (st == "warn" and "HIDE! " or "He's looking... ") .. math.max(0, math.ceil(till - t))
		word.TextColor3 = UI.RED
		fill.Size = UDim2.fromScale(1, 1) fill.BackgroundColor3 = UI.RED
	end
	bar.Rotation = st == "warn" and math.sin(t * 40) * 1.6 or 0
	local grow = sn and (t * 0.8) % 1 or 0.1
	bubble.Size = Vector3.one * (st == "sleep" and 1 + grow * 13 or 0.1)
	bubble.Position = NOSE + Vector3.new(0, bubble.Size.X / 2, 0)
	zzz -= dt
	if st == "sleep" and zzz <= 0 then zzz = sn and 0.7 or 2.6 UI.float(NOSE + Vector3.new(math.random(-6, 6), 8, math.random(-6, 6)), sn and "ZZZZ" or "z", "b8d0ff") if sn and r and (r.Position - NOSE).Magnitude < 260 then UI.snd("launch", 0.28, 0.28) end end
	local things, plot = me:GetAttribute("Things") or 0, me:GetAttribute("Plot")
	sackT.Text = ("🎒 %d / %d kg   💰%s"):format(me:GetAttribute("Sack") or 0, me:GetAttribute("Room") or 3, UI.nice(me:GetAttribute("Worth") or 0))
	if plot then
		local at = (D.plot(plot) * CFrame.new(0, 0, -14)).Position
		local cf = things > 0 and CFrame.new(at + Vector3.new(0, 15 + math.sin(t * 4) * 1.5, 0)) * CFrame.Angles(0, t * 2, 0) or CFrame.new(0, -500, 0)
		for _, q in ipairs(pinP) do q[1].CFrame = cf * q[2] end
		if r then
			local giantward = r.Position.Z < D.AT.Z + 66
			UI.tip(st ~= "sleep" and giantward and "Get into a green bush or run home!" or things > 0 and not giantward and "Take it to the yellow circle in your village" or things == 0 and not giantward and "Go and climb the giant. Ladders are on his boots and arms" or nil)
		end
	end
	local gold = t < dreamT
	Lighting.Ambient = st == "awake" and Color3.fromRGB(190, 120, 120) or gold and Color3.fromRGB(200, 170, 110) or Color3.fromRGB(158, 146, 160)
	for _, m in ipairs(workspace:FindFirstChild("Treasure") and workspace.Treasure:GetChildren() or {}) do local at = m:GetAttribute("At") if at and (not r or (r.Position - at).Magnitude < 150) then m:PivotTo(CFrame.new(at + Vector3.new(0, 0.8 + math.sin(t * 2.4 + at.X) * 0.4, 0)) * CFrame.Angles(0, t * 1.4, 0)) end end
	for _, plr in ipairs(Players:GetPlayers()) do -- lanterns
		local i, c = plr:GetAttribute("Look") or 1, plr.Character
		local root = c and c:FindFirstChild("HumanoidRootPart")
		local l = lamps[plr]
		if l and (l.i ~= i or not root or l.root ~= root) then l.p:Destroy() lamps[plr] = nil l = nil end
		if not l and i > 1 and root then
			local q = D.CFG.looks[i]
			local p = new("Part", UI.fx, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Material = Enum.Material.Neon, Color = hex(q.c), Size = Vector3.one * 1.3 })
			new("PointLight", p, { Range = 22, Brightness = 1.6, Color = hex(q.c2 or q.c) })
			lamps[plr] = { p = p, i = i, root = root }
		elseif l then l.p.Position = l.p.Position:Lerp((root.CFrame * CFrame.new(2.6, 3 + math.sin(t * 2) * 0.4, 0.6)).Position, math.min(1, dt * 7)) end
	end
	for plr, l in pairs(lamps) do if not plr.Parent then l.p:Destroy() lamps[plr] = nil end end
end)

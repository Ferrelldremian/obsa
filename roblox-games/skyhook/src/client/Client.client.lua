-- Skyhook on your screen: draws the mission, plays the sounds, reads your thumbs, and shows the menus. The rules are in Core, shared with the DREX version.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local UIS = game:GetService("UserInputService")
local SoundService = game:GetService("SoundService")
local Lighting = game:GetService("Lighting")
local StarterGui = game:GetService("StarterGui")
local PhysicsService = game:GetService("PhysicsService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Shared = ReplicatedStorage:WaitForChild("Shared")
local C = require(Shared:WaitForChild("Core"))
local Story = require(Shared:WaitForChild("Story"))
local Models = require(Shared:WaitForChild("Models"))
local Bank = require(Shared:WaitForChild("Bank"))
local Rig = require(Shared:WaitForChild("Rig"))
local World = require(Shared:WaitForChild("World"))
local Screen = require(Shared:WaitForChild("Screen"))
local remote = ReplicatedStorage:WaitForChild("Skyhook")
local me = Players.LocalPlayer
local cam = workspace.CurrentCamera
local S, hex, part = Rig.S, Rig.hex, World.part
local A, V, lookAt = CFrame.Angles, Vector3.new, CFrame.lookAt
local sin, cos, clamp, rnd, pi, min, max, abs = math.sin, math.cos, math.clamp, math.random, math.pi, math.min, math.max, math.abs
local function hyp(x, y) return math.sqrt(x * x + y * y) end
local TOUCH = UIS.TouchEnabled and not UIS.KeyboardEnabled
local MISSIONS, TAPES, JACK = C.STORY, 12, C.STORY -- JACK: the extra job, the flying bank
local save = { open = 0, stars = { 0, 0, 0, 0, 0, 0, 0, 0, 0 }, tapes = {}, ends = {}, diff = "normal", last = "", music = true, jobs = {}, gear = {} }
local muted, auto, sens = false, true, 1
local function send() remote:FireServer("save", { open = save.open, stars = save.stars, tapes = save.tapes, ends = save.ends, diff = save.diff, last = save.last, music = save.music, jobs = save.jobs, gear = save.gear }) end
local function gearOf(id) for i = 0, C.GEAR.n - 1 do if C.GEAR[i][0] == id then return C.GEAR[i] end end end
local function tokens() local n = #save.jobs for _, id in ipairs(save.gear) do local g = gearOf(id) n -= if g then g[3] else 0 end return n end
local function tokenText() local n = tokens() return n .. (if n == 1 then " token" else " tokens") end
local function stars() local n = 0 for _, v in ipairs(save.stars) do n += v end return n end

local gui, over = Instance.new("ScreenGui"), Instance.new("ScreenGui")
gui.Name, over.Name = "Hud", "Over"
gui.ResetOnSpawn, over.ResetOnSpawn = false, false
over.IgnoreGuiInset, over.DisplayOrder = true, 5
gui.Parent, over.Parent = me:WaitForChild("PlayerGui"), me:WaitForChild("PlayerGui")
Screen.setup(gui, over, TOUCH)
pcall(function() StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.All, false) StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.PlayerList, true) end)
pcall(function() PhysicsService:RegisterCollisionGroup("Bits") PhysicsService:CollisionGroupSetCollidable("Bits", "Bits", false) end)

---------------------------------------------------------------- sounds. They all come with Roblox
local SND = { ping = "electronicpingshort.wav", click = "clickfast.wav", whoosh = "swordslash.wav", lunge = "swordlunge.wav", thud = "collide.wav", snap = "snap.mp3", rocket = "Rocket shot.wav", fly = "Rocket whoosh 01.wav", hit = "hit.wav", bass = "bass.wav", splat = "splat.wav" }
local pool = {}
local function snd(name, speed, vol, after)
	if muted then return end
	local function go()
		local l = pool[name] or { i = 0 }
		pool[name] = l
		l.i = l.i % 5 + 1
		local s = l[l.i]
		if not s then s = Instance.new("Sound") s.SoundId = "rbxasset://sounds/" .. SND[name] s.Parent = SoundService l[l.i] = s end
		s.PlaybackSpeed, s.Volume = speed or 1, vol or 0.4
		s:Play()
	end
	if after then task.delay(after, go) else go() end
end
-- a small band made of two sounds: it speeds up when robots have seen you
local beat, nextBeat, heat = 0, 0, 0
local BASS = { 1, 1, 0.8, 0.9 }
local function band(now, hot)
	if muted or not save.music or now < nextBeat then return end
	nextBeat = now + (if hot then 0.125 else 0.155)
	local i, root = beat % 16, BASS[beat // 32 % 4 + 1]
	if i % 4 == 0 or (hot and i % 2 == 0) then snd("bass", root * (if i == 12 then 1.5 else 1), 0.22) end
	if i % 4 == 2 or (hot and i % 2 == 1) then snd("click", if i % 8 == 6 then 1.6 else 2.4, if hot then 0.14 else 0.07) end
	if hot and i % 8 == 4 then snd("snap", 0.8, 0.12) end
	if beat // 32 % 2 == 1 and (i == 0 or i == 6 or i == 11) then snd("ping", root * ({ [0] = 0.75, [6] = 0.9, [11] = 1.12 })[i], 0.05) end
	beat += 1
end
-- voices: Roblox reads the lines out loud where it can. The words are always on the screen
local WHOVOICE = { dot = { "5", 1.1, 1.08 }, wren = { "2", 1, 1.06 }, vale = { "9", 0.8, 1 }, tin = { "10", 0.6, 1.1 }, mar = { "4", 0.92, 0.96 } }
-- the real voices: one long recording, and a list of where each line is
local Ids, Cut = require(Shared:WaitForChild("Ids")), require(Shared:WaitForChild("Sound"))
local voice
if Ids.VOICES ~= "" then voice = Instance.new("Sound") voice.Name, voice.SoundId, voice.Volume, voice.PlaybackRegionsEnabled, voice.Parent = "Voices", Ids.VOICES, 1.6, true, SoundService end
local voice2 -- the lines of the flying bank are in a second recording
if Ids.VOICES2 and Ids.VOICES2 ~= "" then voice2 = Instance.new("Sound") voice2.Name, voice2.SoundId, voice2.Volume, voice2.PlaybackRegionsEnabled, voice2.Parent = "Voices2", Ids.VOICES2, 1.6, true, SoundService end
local speak
if not voice then pcall(function()
	local out = Instance.new("AudioDeviceOutput")
	out.Parent = SoundService
	speak = Instance.new("AudioTextToSpeech")
	speak.Volume = 1.4
	speak.Parent = SoundService
	local w = Instance.new("Wire")
	w.SourceInstance, w.TargetInstance, w.Parent = speak, out, out
end) end
local queue, talking, talkT = {}, nil, 0
local function say(ids) for i = 0, ids.n - 1 do if ids[i] ~= "" and Story.L[ids[i]] then table.insert(queue, ids[i]) end end end
local function hush() queue, talking = {}, nil if voice then voice:Stop() end if voice2 then voice2:Stop() end if speak then pcall(function() speak:Pause() end) end local H = Screen.hud if H.who then H.who.Text, H.said.Text = "", "" end end
local function talk(dt)
	local H = Screen.hud
	if not H.who then return end
	if talking then talkT -= dt if talkT <= 0 then talking = nil if #queue == 0 then H.who.Text, H.said.Text = "", "" end end return end
	local id = table.remove(queue, 1)
	if not id then return end
	local l = Story.L[id]
	local w = Story.WHO[l[0]]
	talking, talkT = id, 1.1 + #l[1] * 0.064
	H.who.Text, H.who.TextColor3, H.said.Text = w[0], hex(string.gsub(w[1], "#", "")), l[1]
	snd("click", 1.4, 0.15)
	local c = Cut.VOICE[id]
	local c2 = voice2 and Cut.VOICE2[id]
	if c2 then talkT = c2[2] - c2[1] + 0.28 if not muted then voice2.PlaybackRegion = NumberRange.new(c2[1], c2[2]) voice2.TimePosition = c2[1] voice2:Play() end end
	if voice and c then talkT = c[2] - c[1] + 0.28 if not muted then voice.PlaybackRegion = NumberRange.new(c[1], c[2]) voice.TimePosition = c[1] voice:Play() end end
	if speak and not muted then local v = WHOVOICE[l[0]] task.spawn(function() pcall(function() speak.VoiceId, speak.Pitch, speak.Speed = v[1], v[2], v[3] speak.Text = l[1] speak:Play() end) end) end
end

-- the music: seven pieces inside two recordings. One fades into the next, and it steps back when somebody talks
local tunes, playingNow = {}, nil
if Ids.MUSIC1 ~= "" then
	for k, q in pairs(Cut.MUSIC) do
		local s = Instance.new("Sound")
		s.Name, s.SoundId, s.Volume, s.Looped, s.PlaybackRegionsEnabled = "Music " .. k, if q[1] == 1 then Ids.MUSIC1 else Ids.MUSIC2, 0, true, true
		s.PlaybackRegion, s.LoopRegion = NumberRange.new(q[2], q[3]), NumberRange.new(q[2], q[3])
		s.Parent = SoundService
		tunes[k] = { s = s, v = 0, from = q[2] }
	end
end
local TUNE = { gala = "gala", chase = "chase", runway = "sneak", belly = "sneak", roof = "sky", planes = "sky", captain = "vale", fall = "sky", jack = "chase" }
local function music(dt, want, loud)
	if muted or not save.music then want = nil end
	if want ~= playingNow then playingNow = want local t = tunes[want or ""] if t and t.v <= 0.01 then t.s.TimePosition = t.from t.s:Play() end end
	for k, t in pairs(tunes) do
		local to = if k == want then loud * (if talking then 0.45 else 1) else 0
		if t.v ~= to then t.v = if math.abs(to - t.v) < 0.004 then to else t.v + (to - t.v) * math.min(1, dt * (if k == want then 2.5 else 3.5)) t.s.Volume = t.v if t.v == 0 and k ~= want then t.s:Stop() end end
	end
end

---------------------------------------------------------------- sparks, smoke and flying light
local fxFolder = Instance.new("Folder")
fxFolder.Name = "Effects"
fxFolder.Parent = workspace
local fxPart = part(fxFolder, V(1, 1, 1), CFrame.new(), "ffffff", Enum.Material.SmoothPlastic, false)
fxPart.Transparency = 1
local EM = { spark = { "sparkles_main.dds", 0.5, 12, 26, 1.6, 0.2 }, smoke = { "smoke_main.dds", 1.1, 1, 5, 5, 11 }, fire = { "fire_main.dds", 0.35, 1, 4, 2.4, 0.4 } }
local emit = {}
for k, q in pairs(EM) do
	emit[k] = { i = 0 }
	for n = 1, 10 do
		local a = Instance.new("Attachment")
		a.Parent = fxPart
		local e = Instance.new("ParticleEmitter")
		e.Texture = "rbxasset://textures/particles/" .. q[1]
		e.Lifetime, e.Speed, e.SpreadAngle = NumberRange.new(q[2] * 0.5, q[2]), NumberRange.new(q[3], q[4]), Vector2.new(180, 180)
		e.Size = NumberSequence.new(q[5], q[6])
		e.Transparency = NumberSequence.new(0.1, 1)
		e.LightEmission = if k == "smoke" then 0.1 else 1
		e.Acceleration = if k == "spark" then V(0, -50, 0) else V(0, 4, 0)
		e.Rotation = NumberRange.new(0, 360)
		e.Enabled = false
		e.Parent = a
		emit[k][n] = { a, e }
	end
end
local function puff(k, x, y, z, c, n) local l = emit[k] l.i = l.i % 10 + 1 local q = l[l.i] q[1].Position = V(x * S, y * S, z * S) q[2].Color = ColorSequence.new(hex(c)) q[2]:Emit(max(1, math.floor(n))) end
local function fx(k, x, y, z, c, n)
	if k ~= "boom" then return puff(k, x, y, z, c, n) end
	puff("spark", x, y, z, c, 14 * n) puff("fire", x, y, z, "ffb45c", 6 * n) puff("smoke", x, y, z, "6a6078", 4 * n)
	local b = part(fxFolder, V(1, 1, 1), CFrame.new(x * S, y * S, z * S), "ffd9a0", Enum.Material.Neon, false)
	b.Shape, b.CastShadow = Enum.PartType.Ball, false
	task.spawn(function() for i = 1, 8 do local d = n * S * (0.6 + i * 0.22) b.Size, b.Transparency = V(d, d, d), i / 8 task.wait() end b:Destroy() end)
end
local function neon(c, t) local p = part(fxFolder, V(1, 1, 1), CFrame.new(0, -5000, 0), c, Enum.Material.Neon, false) p.CastShadow, p.Transparency = false, t or 0 return p end
local AWAY = CFrame.new(0, -5000, 0)
local function line(p, a, b, w) local d = (b - a).Magnitude if d < 0.01 then return end p.Size = V(w, w, min(2000, d)) p.CFrame = lookAt((a + b) / 2, b) end
local tracer, ti, bullets, marks, rings, beams, lasers, aims = {}, 0, {}, {}, {}, {}, {}, {}
for i = 1, 14 do tracer[i] = { p = neon("ffe9a8", 0.2), t = 0 } end
for i = 1, 70 do bullets[i] = neon("ff5a3c") end
for i = 1, 12 do local a, b = neon("ff4a3c", 0.55), neon("ff4a3c", 0.35) a.Shape, b.Shape = Enum.PartType.Cylinder, Enum.PartType.Cylinder marks[i] = { a, b } end
for i = 1, 5 do rings[i] = {} for n = 1, 24 do rings[i][n] = neon("ff9a3c", 0.25) end end
for i = 1, 3 do beams[i] = neon("ff3b2f") aims[i] = neon("ff2f2f", 0.3) end
for i = 1, 12 do lasers[i] = { neon("ffd0c8"), neon("ff2a1e", 0.6) } end
local rope = part(fxFolder, V(1, 1, 1), AWAY, "ffd23f", Enum.Material.SmoothPlastic, false)
local function trace(a, b, c) ti = ti % 14 + 1 local t = tracer[ti] t.t = 0.08 t.p.Color = hex(c) line(t.p, a + (b - a).Unit * min(2.5, (b - a).Magnitude * 0.3), b, 0.05) end

---------------------------------------------------------------- the mission on the stage
local G, W, map, figs, picks, hooks, cars, mines = nil, nil, nil, {}, {}, {}, {}, {}
local mode, film, after, afterT, T, fin = "menu", nil, nil, 0, 0, 0
local folder, hands, bike, sky, island, chute, lane, charge, wren
local view = { yaw = 0, pitch = 0, x = 0, y = 0, z = 0, shake = 0, kick = 0, bob = 0, roll = 0, fov = 0, land = 0, dl = 0, aw = 0, gunT = 0, hookT = 0, kickT = 0, downT = 0, throwT = 0, flash = 0, lag = 0, hitT = 0, bigT = 0, yank = 0 }
local function P(x, y, z) return V(x * S, y * S, z * S) end
local HAND = { pistol = "pistol", rifle = "rifle", rocket = "rocket", hook = "hook", claw = "claw" }
local function hold(k, list, scale) local r = Rig.prop(list, folder, scale) for _, p in ipairs(r.parts) do p.CastShadow = false end hands[k] = r end
local function stage(g)
	if folder then folder:Destroy() end
	G = nil -- nothing is drawn until the new mission is built
	folder = Instance.new("Folder")
	folder.Name = "Mission"
	folder.Parent = workspace
	W = g.W
	figs, picks, hooks, cars, mines, hands, bike, sky, island, chute = {}, {}, {}, {}, {}, {}, nil, nil, nil, nil
	map = World.build(W, folder)
	G = g
	local L = Instance.new("Folder")
	L.Name = "Loose"
	L.Parent = folder
	for i = 0, G.foes.n - 1 do figs[i] = Rig.figure(G.foes[i].kind, L) Rig.show(figs[i], false) end
	local function pick(t, k) local r = Rig.prop(if Models.THINGS[k] then Models.THINGS[k] else Models.MORE[k], L) local p = part(L, V(0.5, 0.5, 0.5), AWAY, "ffffff", Enum.Material.SmoothPlastic, false) p.Transparency = 1 local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness = hex(if k == "tape" then "7fe3c4" else "ffd23f"), 9, 0.7 l.Parent = p table.insert(picks, { t = t, r = r, p = p }) end
	for i = 0, W.tapes.n - 1 do pick(W.tapes[i], "tape") end
	for i = 0, W.items.n - 1 do pick(W.items[i], W.items[i].kind) end
	if W.key then pick(W.key, "key") end
	for i = 0, W.hooks.n - 1 do local r = Rig.new(L) Rig.add(r, "a", { { "t", 0, 0, 0, 1.5, 1.5, 0.6, "ffd23f" }, { "s", 0, 0, 0, 0.3, 0.3, 0.3, "ffffff" } }, true) hooks[i] = r end
	hold("pistol", Models.HANDS.pistol, 0.8) hold("rifle", Models.HANDS.rifle, 0.8) hold("rocket", Models.HANDS.rocket, 0.85) hold("hook", Models.HANDS.hook, 0.8) hold("claw", Models.HANDS.claw, 0.8) hold("boot", Models.BOOT) hold("f1", Models.FIST) hold("f2", Models.FIST) hold("puck", Models.MORE.puck)
	if W.id == "jack" and Bank.has() then -- the detailed rifle and grapple
		for k, q in pairs({ rifle = { "gun", CFrame.new(0, 0.04 * S, 0.09 * S), 1 }, hook = { "grap", CFrame.new(0.01 * S, 0.02 * S, 0.03 * S), 1 }, claw = { "claw", CFrame.new(0, 0.03 * S, 0.03 * S), 1 } }) do
			local n = Bank.rig(Rig, q[1], folder, q[2], q[3])
			if n then Rig.kill(hands[k]) hands[k] = n end
		end
	end
	if G.ride then
		bike = Rig.new(L) Rig.add(bike, "a", Models.BIKE_ME) Rig.add(bike, "b", Models.RIDER_ME) bike.up.b = "a"
		for i = 1, 8 do cars[i] = {} for k = 1, 4 do cars[i][k] = Rig.prop(Models.CARS[k], L) Rig.show(cars[i][k], false) end end
		for i = 1, 6 do mines[i] = Rig.prop(Models.MORE.mine, L) Rig.show(mines[i], false) end
	end
	charge, wren = nil, nil
	if W.id == "jack" then charge, wren = Rig.prop(Models.MORE.charge, L), Rig.prop(Models.THINGS.wren, L) Rig.show(charge, false) Rig.show(wren, false) end
	if W.fall then
		sky = Rig.figure("vale", L)
		lane = {}
		for i = 0, W.things.n - 1 do local t = W.things[i] local r if t.k == "ring" then r = Rig.new(L) Rig.add(r, "a", { { "t", 0, 0, 0, 8.4, 8.4, 0.7, "ffd23f", math.pi / 2 } }, true) else r = Rig.prop(Models.THINGS[if t.k == "chute" then "pack" else t.k], L, if t.k == "chute" then 2.4 else nil) end Rig.show(r, false) lane[i] = r end
		sky.flares = {} for i = 1, 10 do sky.flares[i] = neon("ff6a3c") sky.flares[i].Shape = Enum.PartType.Ball end
		local list = {} for i, q in ipairs({ { 150, 0, 0, "e8d6a2" }, { 128, 4, 0, "6fae5a" }, { 84, 12, 20, "8abf62" }, { 46, 24, 30, "a59a86" }, { 22, 38, 34, "c9c0ae" } }) do table.insert(list, { "c", q[3], q[2], q[3] * 0.4, q[1] * 2, 10 + i * 4, q[1] * 2, q[4] }) end
		for i = 0, 70 do local a, r, h = i * 2.4, 30 + i * 47 % 84, 5 + i % 5 * 1.4 table.insert(list, { "b", cos(a) * r, 11 + h, sin(a) * r, 6, h * 1.6, 6, if i % 3 == 0 then "5a9a50" else "3f7f4a", 0, a, 0 }) end
		for _, q in ipairs({ { -60, 40, "d8553a" }, { -44, 52, "4a63b0" }, { -66, 58, "e0a52e" } }) do table.insert(list, { "b", q[1], 14, q[2], 12, 9, 10, "fff1dc" }) table.insert(list, { "b", q[1], 20.6, q[2], 13, 5, 9, q[3] }) end
		island = Rig.prop(list, L)
	end
	view.yaw, view.pitch, view.x, view.y, view.z, view.shake, view.fov, view.roll, heat, fin = G.p.yaw, 0, G.p.x, G.p.y, G.p.z, 0, 0, 0, 0, 0
	Screen.build(cam.ViewportSize, W.fall)
end

---------------------------------------------------------------- your hands
local function drawHands(dt)
	local p, vp = G.p, cam.ViewportSize
	local up = vp.Y > vp.X
	local x = if up then 0.2 else 0.4
	local R0 = C.GUNS[p.gun].rel
	local r = if p.rel > 0 then clamp(1 - p.rel / R0, 0, 1) else 0
	local rel = if r > 0 then clamp(r / 0.18, 0, 1) * (1 - clamp((r - 0.82) / 0.18, 0, 1)) else 0
	local slap = if r > 0 then max(0, sin(clamp((r - 0.55) / 0.12, 0, 1) * pi)) else 0
	local b, b2 = sin(view.bob) * 0.014 + sin(T * 1.3) * 0.003, abs(cos(view.bob)) * 0.014 - sin(T * 1.7) * 0.003
	view.dl += ((if p.dash > 0 then 1 else 0) - view.dl) * min(1, dt * 14)
	view.gunT, view.hookT, view.kickT, view.downT, view.throwT, view.kick, view.flash = max(0, view.gunT - dt * 4), max(0, view.hookT - dt), max(0, view.kickT - dt * 2.6), max(0, view.downT - dt / 0.75), max(0, view.throwT - dt * 2.4), max(0, view.kick - dt * 9), view.flash - dt
	view.aw += ((if view.downT > 0 or view.kickT > 0.15 then 1 else 0) - view.aw) * min(1, dt * 16)
	local c = cam.CFrame
	local function at(k, x2, y2, z2, a, e, o) Rig.move(hands[k], c * CFrame.new(x2 * S, y2 * S, z2 * S) * A(a, e, o)) hands[k].shown = true end
	for _, k in ipairs({ "pistol", "rifle", "rocket" }) do
		if k == p.gun then
			local y = -0.3 - b2 - view.gunT * 0.3 - view.aw * 0.4 + rel * 0.05 + slap * 0.035 - view.dl * 0.06 + (if k == "rocket" then 0.06 else 0)
			at(k, x + b - rel * 0.05, y, (if k == "rocket" then -0.8 else -0.86) + view.kick * 0.08, view.kick * (if k == "pistol" then 0.26 else 0.07) - view.gunT * 0.8 + rel * 0.35, 0.06 + view.lag + rel * 0.25, rel * 0.75 + view.dl * 0.25)
		else Rig.show(hands[k], false) end
	end
	local zip, busy = p.zip ~= nil or view.hookT > 0, rel > 0.02 or view.downT > 0 or view.throwT > 0
	if busy then Rig.show(hands.hook, false) Rig.show(hands.claw, false) else
		local h = CFrame.new((-x - 0.05 + b * 0.6) * S, ((if zip then -0.2 else -0.38) + b2 - view.aw * 0.3) * S, -0.9 * S) * A(if zip then 0.2 else -0.1, if zip then -0.1 else -0.2, 0.2 - view.dl * 0.3)
		Rig.move(hands.hook, c * h) hands.hook.shown = true
		view.tip = (c * h * CFrame.new(0, 0, -0.3 * S)).Position
		if zip then Rig.show(hands.claw, false) else Rig.move(hands.claw, c * h * CFrame.new(0, 0.02 * S, -0.24 * S)) hands.claw.shown = true end
	end
	Rig.show(hands.f1, busy) Rig.show(hands.f2, view.downT > 0) Rig.show(hands.puck, view.throwT > 0.45) Rig.show(hands.boot, view.kickT > 0)
	if view.downT > 0 then
		local u = 1 - view.downT
		local g, tw = sin(clamp(u * 2.4, 0, 1) * 1.57), clamp((u - 0.42) * 4, 0, 1)
		at("f1", -0.2 + g * 0.12, -0.34 + g * 0.27 - tw * 0.1, -0.7 - g * 0.2, 0.5, -0.35 + tw * 1.1, tw * 0.9)
		at("f2", 0.24 - g * 0.12, -0.34 + g * 0.33 - tw * 0.16, -0.7 - g * 0.22, 0.4, 0.35 + tw * 0.7, tw * -1.2)
	elseif view.throwT > 0 then
		local u = 1 - view.throwT
		local a = sin(clamp(u * 1.6, 0, 1) * pi)
		at("f1", -0.24 + u * 0.1, -0.3 + a * 0.26, -0.62 - u * 0.24, 0.9 - u * 1.5, -0.1, 0.2)
		if view.throwT > 0.45 then at("puck", -0.22 + u * 0.1, -0.2 + a * 0.26, -0.64 - u * 0.24, T * 9, 0, 0) end
	elseif busy then local q = if r < 0.4 then r / 0.4 elseif r < 0.55 then 1 - (r - 0.4) / 0.15 else 0 at("f1", x - 0.08 - q * 0.16, -0.4 - q * 0.3 + slap * 0.06 - (1 - rel) * 0.25, -0.8, 0.5, -0.5, 0.5) end
	if view.kickT > 0 then local a = sin((1 - view.kickT) * pi) at("boot", 0.05, -0.62 + a * 0.44, -0.5 - a * 0.42, -0.2 + a * 1.05, 0.1, -0.1) end
end
local function hideHands() for _, r in pairs(hands) do Rig.show(r, false) end end

---------------------------------------------------------------- drawing one picture
local function ang(a, b, k) return a + math.atan2(sin(b - a), cos(b - a)) * k end
local function look(x, y, z, X, Y, Z) cam.CFrame = lookAt(P(x, y, z), P(X, Y, Z)) end
local function warnings()
	for i, p in ipairs(bullets) do
		local b = if i <= G.shots.n then G.shots[i - 1] else nil
		if b then local v = V(b.vx, b.vy, b.vz) if v.Magnitude < 0.1 then v = V(0, 0, 1) end local at = P(b.x, b.y, b.z) local w, l = (if b.boom > 0 then 0.5 else 0.2) * S, (if b.boom > 0 then 0.5 elseif b.rocket then 0.8 else 0.9) * S p.Size = V(w, w, l) p.CFrame = lookAt(at, at + v) p.Color = hex(if b.rocket then "fff1dc" elseif b.emp then "5ff0d0" elseif b.boom > 0 then "ffb02e" else "ff5a3c") if (b.rocket or b.boom > 0) and rnd() < 0.4 then puff("smoke", b.x, b.y, b.z, if b.rocket then "ffffff" else "ff9d5c", 1) end
		else p.CFrame = AWAY end
	end
	for i, m in ipairs(marks) do local r = if i <= G.marks.n then G.marks[i - 1] else nil if r then local u = 1 - r.t / r.T local at = CFrame.new(P(r.x, r.y + 0.06, r.z)) * A(0, 0, pi / 2) m[1].Size, m[2].Size = V(0.12, r.r * 2 * S, r.r * 2 * S), V(0.2, max(0.05, r.r * 2 * S * u), max(0.05, r.r * 2 * S * u)) m[1].CFrame, m[2].CFrame = at, at else m[1].CFrame, m[2].CFrame = AWAY, AWAY end end
	for i, l in ipairs(rings) do local r = if i <= G.rings.n then G.rings[i - 1] else nil for n, p in ipairs(l) do if r then local a = n / 24 * 2 * pi p.Size = V(r.r * 2 * pi / 24 * 1.1 * S, 0.45 * S, 0.3 * S) p.CFrame = CFrame.new(P(r.x + sin(a) * r.r, r.y + 0.25, r.z + cos(a) * r.r)) * A(0, a, 0) p.Transparency = clamp(r.r / 24, 0.1, 0.9) elseif p.CFrame.Y > -4000 then p.CFrame = AWAY end end end
	for i, p in ipairs(beams) do local b = if i <= G.beams.n then G.beams[i - 1] else nil if b then local dx, dz = -sin(b.a), -cos(b.a) local L = if b.wait > 0 then b.len else C.ray(G, b.x, b.y, b.z, dx, 0, dz, b.len) line(p, P(b.x, b.y, b.z), P(b.x + dx * L, b.y, b.z + dz * L), if b.wait > 0 then 0.12 else 0.8 + sin(T * 40) * 0.15) else p.CFrame = AWAY end end
	for i, m in ipairs(lasers) do local l = if i <= W.lasers.n then W.lasers[i - 1] else nil if l and l.on then local at = CFrame.new(P((l.x0 + l.x1) / 2, l.y, l.z0 + l.dz)) local w = (l.x1 - l.x0) * S m[1].Size, m[2].Size = V(w, 0.12, 0.12), V(w, 0.5, 0.5) m[1].CFrame, m[2].CFrame = at, at else m[1].CFrame, m[2].CFrame = AWAY, AWAY end end
	local n = 0
	for i = 0, G.foes.n - 1 do local f = G.foes[i] if f.kind == "sniper" and f.st == "idle" and f.aimT > 0 and n < 3 then n += 1 line(aims[n], P(f.x, f.y + 1.25, f.z), P(G.p.x, G.p.y + 1.1, G.p.z), if f.aimT < 0.35 then 0.22 else 0.07) end end
	for i = n + 1, 3 do aims[i].CFrame = AWAY end
end
local function draw(dt)
	T += dt
	if not G then return end
	local p = G.p
	local vp = cam.ViewportSize
	local up = vp.Y > vp.X
	view.shake = max(0, view.shake - dt * 2.4)
	local sh = view.shake * view.shake * 0.16
	local function j() return (rnd() - 0.5) * sh end
	local fov = (if W.fall then 78 elseif up then 86 else 64) + (if film then 0 else view.fov)
	cam.FieldOfView = clamp(fov, 20, 110)
	World.frame(map, W, cam.CFrame.X / S, 0, cam.CFrame.Z / S, dt)
	if W.id == "belly" then World.dark(map, W, G.dark == 1) end
	local away = W.id == "jack" and not film and G.step == W.steps.n - 1 -- the last moment: seen from outside
	if charge then
		local q = G.fuse
		if q then Rig.move(charge, CFrame.new(P(q.x, q.y, q.z)) * A(if q.y < -1 then pi / 2 else 0, 0, 0)) charge.shown = true local b = T * (if q.t < 1 then 9 else 4) % 1 < 0.5 if b ~= view.beep then view.beep = b snd("ping", 2.4, 0.2) end else Rig.show(charge, false) end
		if away then Rig.move(wren, CFrame.new(P(p.x, p.y, p.z)) * A(0, -0.5 + G.stepT * 0.1, 0)) wren.shown = true else Rig.show(wren, false) end
		map.rise = (2947 - G.alt) / 2517 * 24
		for i = 0, W.vents.n - 1 do
			local v = W.vents[i]
			local side = v[0] < -3
			if rnd() < dt * 9 and (side or v[1] > -3) then local a = rnd() * 2 * pi local x, y, z = v[0] + (if side then 0 else cos(a) * 1.9), v[1] + (if side then sin(a) * 1.7 else 0), v[2] + (if side then cos(a) * 6 else sin(a) * 1.9) puff("fire", x, y, z, "ffb45c", 1) if rnd() < 0.5 then puff("smoke", x, y + 0.4, z, "4a4048", 1) end end
		end
	end
	if away then local t = G.stepT look(p.x - 7.5 - t * 0.6, p.y + 5.4 + t * 0.9, p.z + 7, 6, -3, p.z - 12)
	elseif film and film.boss then local u = film.t / film.len local a, r = film.a + (0.75 - u * 0.7) * (if G.ride then -1 else 1), film.r * (1.9 - 0.55 * u) * (if up then 1.15 else 0.95) look(film.x + sin(a) * r, max(film.y + 0.4, film.y + film.h * (0.35 + u * 0.3)), film.z + cos(a) * r, film.x, film.y + film.h * 0.58, film.z)
	elseif film then
		local s, u = film.shots[film.i], clamp(film.t / film.len, 0, 1)
		local a, b = s[0], s[1]
		if film.i == film.shots.n - 1 and film.last then local k = u * u * (3 - 2 * u) local c = lookAt(P(a[0], a[1], a[2]), P(b[0], b[1], b[2])) cam.CFrame = c:Lerp(CFrame.new(P(p.x, p.y + 1.52, p.z)) * A(0, p.yaw, 0), k) else look(a[0] + sin(u * 1.2) * 4, a[1] + u * 1.4, a[2] - u * 5, b[0], b[1], b[2] - u * 5) end
	elseif mode == "menu" then local a = sin(T * 0.06) * 0.5 + 0.55 look(sin(a) * 74 + 4, 17 + sin(T * 0.1) * 5, -170 - cos(a) * 58, 0, if up then -12 else 0, -118)
	elseif W.fall then
		local f = G.fall
		view.x += (f.x - view.x) * min(1, dt * 12) view.z += (f.z - view.z) * min(1, dt * 12)
		cam.CFrame = CFrame.new(P(view.x, 0, view.z)) * A(-pi / 2 + 0.3 - f.vz * 0.006 + j(), 0, -f.vx * 0.012 + j())
	elseif G.ride then
		local R = G.ride
		view.x += (p.x - view.x) * min(1, dt * 14) view.y += (p.y - view.y) * min(1, dt * 16) view.z = p.z
		local sn, cs, bk = sin(view.yaw), cos(view.yaw), if up then 6.8 else 5.4
		cam.CFrame = CFrame.new(P(view.x + sn * bk + cs * 0.9, max(0.5, view.y + 2.4 - sin(view.pitch) * 3), view.z + cs * bk - sn * 0.9)) * A(0, view.yaw + j(), 0) * A(view.pitch - 0.06 + j(), 0, R.lean * -0.28 + j())
		bike.j.a = CFrame.new(0, if R.y > 0 then 0 else abs(sin(T * 19)) * 0.08, 0) * A(0, pi - p.vx * 0.012, 0) * A(if R.y > 0 then clamp(R.vy * -0.05, -0.4, 0.4) else 0, 0, R.lean * 1.25)
		bike.j.b = A(0, sin(view.yaw) * 0.5, 0)
		Rig.move(bike, CFrame.new(P(p.x, p.y, p.z)))
		if R.y <= 0 and rnd() < dt * 14 then puff("smoke", p.x, 0.2, p.z + 1, "b8a8c0", 1) end
		for i, c in ipairs(cars) do local q = if i <= R.cars.n then R.cars[i - 1] else nil for k = 1, 4 do if q and q.k == k - 1 then Rig.move(c[k], CFrame.new(P(q.x, 0, q.z)) * A(0, if q.v > 0 then 0 else pi, 0)) c[k].shown = true else Rig.show(c[k], false) end end end
		for i, m in ipairs(mines) do local q = if i <= G.mines.n then G.mines[i - 1] else nil if q then Rig.move(m, CFrame.new(P(q.x, 0, q.z))) m.shown = true else Rig.show(m, false) end end
	else
		view.x, view.z = p.x, p.z
		view.y += (p.y - view.y) * (if abs(p.y - view.y) > 1 or p.zip then 1 else min(1, dt * 26))
		local v = if p.ground and not p.zip then hyp(p.vx, p.vz) else 0
		view.bob += v * dt * 1.55
		local dn = if p.down > 0 then sin(clamp(1 - p.down / 0.75, 0, 1) * pi) else 0
		local tilt = if p.dash > 0 then (p.dx * cos(view.yaw) - p.dz * sin(view.yaw)) * -0.13 elseif dn > 0 then dn * 0.1 elseif p.zip then sin(p.zip.t / p.zip.T * pi) * 0.1 elseif G.gust > 0 and not G.cover then -G.gx * 0.06 else 0
		view.roll += (tilt - view.roll) * min(1, dt * 6)
		view.land = max(0, view.land - dt * 4.5)
		if p.down > 0 then view.yaw = ang(view.yaw, p.yaw, min(1, dt * 14)) view.pitch += (-0.2 - view.pitch) * min(1, dt * 8) end
		cam.CFrame = CFrame.new(P(view.x - sin(p.yaw) * dn * 0.5, view.y + 1.52 + abs(sin(view.bob)) * 0.045 * min(1, v / 5) - view.land * 0.22 - dn * 0.3 - (if p.dash > 0 then 0.28 else 0), view.z - cos(p.yaw) * dn * 0.5)) * A(0, view.yaw + j(), 0) * A(view.pitch + view.kick * 0.012 + j(), 0, view.roll + j())
	end
	local want = (if p.focusOn then -9 else 0) + (if p.dash > 0 then 9 else 0) + (if p.zip then 12 else 0) + (if G.ride then (G.ride.v - 33) * 0.6 else 0)
	view.fov += (want - view.fov) * min(1, dt * 9)
	cam.Focus = cam.CFrame
	for i = 0, G.foes.n - 1 do
		local f, r = G.foes[i], figs[i]
		if r and not r.gone then
			if r.dying then if Rig.topple(r, f, dt, T, fx) then r.gone = true if r.boss then snd("rocket", 0.5, 0.8) view.shake = 1.2 end elseif r.boss and rnd() < dt * 10 then snd("thud", 0.6, 0.5) view.shake = min(0.8, view.shake + 0.25) end
			elseif f.st == "idle" and f.y > -50 then Rig.pose(r, f, p, dt, T, fx) else Rig.show(r, false) end
		end
	end
	warnings()
	for _, t in ipairs(tracer) do if t.t > 0 then t.t -= dt if t.t <= 0 then t.p.CFrame = AWAY end end end
	for _, q in ipairs(picks) do local t = q.t local on = not t.got and t.on ~= false if on then local g = t.g local at = CFrame.new(P(t.x + (if g then g.x else 0), t.y + (if g then g.y else 0) + sin(T * 2.4 + t.z) * 0.08, t.z + (if g then g.z else 0))) * A(0, T * 1.5, 0) Rig.move(q.r, at) q.r.shown = true q.p.CFrame = at elseif q.r.shown then Rig.show(q.r, false) q.p.CFrame = AWAY end end
	local play = mode == "play" and not film
	local tg = if play and not p.zip and not W.fall then C.target(G) else nil
	view.tg = tg
	local cp = cam.CFrame.Position
	for i, r in pairs(hooks) do local h = W.hooks[i] local at = P(h.x + h.g.x, h.y + h.g.y, h.z + h.g.z) local d = (at - cp).Magnitude / S if h.on and d < h.reach + 14 and mode ~= "menu" then local on = tg and tg.h == h for _, q in ipairs(r.parts) do q.Color = hex(if on then "ffffff" else "ffd23f") end Rig.move(r, CFrame.new(at) * cam.CFrame.Rotation) r.shown = true else Rig.show(r, false) end end
	if play and not W.fall and not G.ride and not away then drawHands(dt) else hideHands() if G.ride then view.tip = P(p.x, p.y + 1.6, p.z) end end
	view.yank -= dt
	if p.zip and view.tip then local h = p.zip.h line(rope, view.tip, P(h.x + h.g.x, h.y + h.g.y, h.z + h.g.z), 0.1) elseif view.yank > 0 and view.tip then local f = G.foes[view.yankN] line(rope, view.tip, P(f.x, f.y + 1, f.z), 0.1) else rope.CFrame = AWAY end
	if W.fall then
		local f = G.fall
		for i, r in pairs(lane) do local t = if i < W.things.n then W.things[i] else nil if t and t.k ~= "flare" then local y = f.d - t.d if y > -420 and y < 6 and not t.got and mode ~= "end" then Rig.move(r, CFrame.new(P(if t.k == "chute" then sin(T) * 2 else t.x, y, if t.k == "chute" then cos(T) * 2 else t.z)) * (if t.k == "ring" then CFrame.new() else A((t.a or 0) + T * (t.v or 1), (t.a or 0) * 2 + T * (t.v or 1) * 0.7, t.a or 0))) r.shown = true else Rig.show(r, false) end end end
		local n = 0 for i = 0, W.things.n - 1 do local t = W.things[i] if t.k == "flare" and not t.done and t.d > f.d - 4 and n < 10 then n += 1 sky.flares[n].Size = V(1.6, 1.6, 1.6) * S sky.flares[n].CFrame = CFrame.new(P(t.x, f.d - t.d, t.z)) end end for i = n + 1, 10 do sky.flares[i].CFrame = AWAY end
		if f.over then view.vf = (view.vf or 0) + dt else view.vf = 0 end
		if f.bon or (f.over and view.vf < 3) then
			sky.shown = true
			local q = sky.D
			sky.j.top, sky.j.head = CFrame.new(0, q.hip * S, 0), CFrame.new(0, sky.head * S, 0)
			sky.j.l1, sky.j.l2 = CFrame.new(-q.gap * S, q.hip * S, 0) * A(0.3, 0, 0), CFrame.new(q.gap * S, q.hip * S, 0) * A(-0.2, 0, 0)
			sky.j.a1, sky.j.a2 = CFrame.new(-q.reach * S, sky.arm * S, 0) * A(-2.6 + sin(T * 9) * 0.15, 0, -0.7), CFrame.new(q.reach * S, sky.arm * S, 0) * A(-2.6 - sin(T * 9) * 0.15, 0, 0.7)
			sky.j.gun = sky.j.top * sky.j.a1 * CFrame.new(0, -sky.hand * S, 0)
			view.vh = (view.vh or 0) - dt
			Rig.flash(sky, view.vh > 0)
			Rig.move(sky, CFrame.new(P(f.bx, if f.over then -13 - view.vf * 40 else -13, f.bz)) * A(-pi / 2 + (if f.over then T * 5 else sin(T * 3) * 0.15), 0, sin(T * 2) * 0.3))
			if rnd() < dt * 30 then puff("smoke", f.bx, -11, f.bz, if f.bhp < 50 then "4a4058" else "ffb45c", 1) end
		else Rig.show(sky, false) end
		local y = if mode == "end" then -60 else -(W.len + 420 - f.d) * 0.62
		map.seaY = y - 6
		Rig.move(island, CFrame.new(P(20, y, if mode == "end" then 0 else -60 - (W.len - f.d) * 0.06)))
		if mode == "end" and chute then local t = film and 0 or T - chute.t0 local x, yy, z = sin(t * 0.3) * 6 - 20, 30 - min(40, t * 1.5), 70 + cos(t * 0.3) * 4 Rig.move(chute.a, CFrame.new(P(x, yy + 5.4, z)) * A(sin(t) * 0.06, t * 0.1, sin(t * 0.8) * 0.08)) Rig.move(chute.b, CFrame.new(P(x, yy, z)) * A(0, t * 0.1, 0)) look(x + 13, yy + 7, z + 15, x, yy + 1.6, z) end
	end
end

---------------------------------------------------------------- numbers and markers on the screen
local function big(a, b) local H = Screen.hud if not H.big then return end H.big.Text, H.small.Text = a, b or "" view.bigT = 2.2 end
local function put(o, k, v) if o[k] ~= v then o[k] = v end end
local function mark(id, x, y, z, c, s, size, edge, hollow)
	local q, on = cam:WorldToViewportPoint(P(x, y, z))
	local vp = cam.ViewportSize
	local X, Y = q.X, q.Y
	if not on or X < vp.X * 0.07 or X > vp.X * 0.93 or Y < vp.Y * 0.16 or Y > vp.Y * 0.8 then
		if not edge then return end
		local dx, dy = X - vp.X / 2, Y - vp.Y / 2
		if q.Z < 0 then dx, dy = -dx, vp.Y * 0.25 end
		local k = max(abs(dx) / (vp.X * 0.43), abs(dy) / (vp.Y * 0.3), 0.001)
		X, Y = vp.X / 2 + dx / k, vp.Y / 2 + dy / k
	end
	Screen.mark(id, X, Y - (if gui.IgnoreGuiInset then 0 else vp.Y - gui.AbsoluteSize.Y), c, s, size, hollow)
end
local GUNS = { "rocket", "rifle", "pistol" }
-- the flying bank: how high, how fast, and the four things you carry
local function bankHud(H, p, s)
	local on = W.id == "jack"
	H.pill.Visible = on
	for _, q in ipairs(H.slots) do q.b.Visible = on end
	if not on then return end
	if not H.moved then H.moved = true if not TOUCH then H.talk.Position = UDim2.new(0.5, 0, 1, -94 * Screen.u) end H.boss.Position = UDim2.new(0.5, 0, 0, (if Screen.wide then 46 else 108) * Screen.u) H.sub.Parent.Visible = false end
	put(H.alt, "Text", math.floor(G.alt + 0.5) .. " m   |   " .. math.floor(G.kmh + sin(T * 1.1) * 3 + 0.5) .. " km/h")
	put(H.alt, "TextColor3", if G.alt < 1200 then Screen.CORAL else Screen.PAPER)
	local left = (if W.vents.n < 1 and not (G.fuse and G.step == 3) then 1 else 0) + (if G.step < 8 then 1 else 0)
	local use = if G.step == 2 or G.step == 7 then 3 elseif s.gold then 4 elseif p.zip or (view.tg and view.tg.h) then 1 else 2
	if TOUCH then put(H.slots[1].n, "Text", if view.tg and view.tg.h then math.floor(view.tg.d + 0.5) .. " m" else "-") put(H.slots[2].n, "Text", tostring(p.mag.rifle)) end
	put(H.slots[3].n, "Text", tostring(left)) put(H.slots[4].n, "Text", G.gold .. "/3")
	for i, q in ipairs(H.slots) do put(q.b, "BackgroundColor3", if i == use then Screen.SUN else Screen.INK) put(q.b, "BackgroundTransparency", if i == use then 0.05 elseif i == 3 and left == 0 then 0.7 else 0.28) local c = if i == use then Screen.INK else Screen.PAPER put(q.t, "TextColor3", c) put(q.n, "TextColor3", if i == use then Screen.INK else Screen.SUN) end
end
local function hud(dt)
	local H, p, F = Screen.hud, G.p, G.fall
	if not H.job then return end
	local s = W.steps[G.step]
	view.bigT -= dt
	local a = if view.bigT > 0 then clamp(1 - view.bigT / 0.35, 0, 1) else 1
	put(H.big, "TextTransparency", a) put(H.small, "TextTransparency", a)
	for _, t in ipairs({ H.big, H.small }) do put(t:FindFirstChildOfClass("UIStroke"), "Transparency", 0.35 + a * 0.65) end
	view.hitT -= dt
	put(H.hit, "Visible", view.hitT > 0)
	if F then
		put(H.job, "Text", "Catch your parachute\n" .. max(0, math.floor(W.len - 60 - F.d)) .. " m below you")
		put(H.sub, "Text", if F.aim then "Hitting him!" elseif F.bon then "Get above him" else "Rings " .. F.rings)
		H.time.Text = ""
		H.hpBox.Visible, H.x.Visible = false, F.bon
		for i, l in ipairs(H.lives) do l.Visible, l.BackgroundTransparency = true, if i <= F.hp then 0 else 0.75 end
		H.boss.Visible = F.bon
		if F.bon then H.bossName.Text, H.bossBar.Size = "Captain Vale", UDim2.fromScale(clamp(F.bhp / 100, 0, 1), 1) mark("v", F.bx, -13, F.bz, Screen.SUN, "", 60, true, true) end
		put(H.hurt, "BackgroundTransparency", if F.safe > 0.9 and F.safe < 1.31 then 0.55 else 1)
		Screen.sweep()
		return
	end
	if not s then return end
	local left, list = 0, {}
	if s.kill then for i = 0, G.foes.n - 1 do local f = G.foes[i] if f.tag == s.kill and f.st ~= "dead" then left += 1 if f.st == "idle" and f.y > -50 then table.insert(list, f) end end end end
	put(H.job, "Text", s.goal .. (if G.fuse then "\n" .. max(1, math.ceil(G.fuse.t)) elseif s.kill and not s.boss and left > 0 then "\n" .. left .. " left" else ""))
	H.jobBox.Visible = s.goal ~= ""
	put(H.sub, "Text", if s.stealth then (if G.alarm then "Alarm!" else "Unseen") elseif W.tapes.n > 0 then "Tapes " .. G.tapes.n .. "/" .. W.tapes.n elseif G.n == JACK then "Extra job" else "Mission " .. G.n + 1)
	bankHud(H, p, s)
	put(H.sub, "TextColor3", if s.stealth then (if G.alarm then Screen.CORAL else Screen.MINT) else Screen.PAPER)
	put(H.time, "Text", if s.time then string.format("%d:%02d", G.left // 60, G.left % 60) else "")
	local function far(x, z) return math.floor(hyp(x - p.x, z - p.z) + 0.5) .. " m" end
	local hid = if s.ride then (if p.y < 10 then "tower" else "ramp") elseif s.on == "go" then "win" else s.on
	local at
	if s.at then at = { s.at[0], s.at[1], s.at[2] } elseif s.key then at = { W.key.x, W.key.y, W.key.z } elseif s.item then for i = 0, W.items.n - 1 do local t = W.items[i] if t.kind == s.item then at = { t.x, t.y, t.z } end end end
	if hid then for i = 0, W.hooks.n - 1 do local h = W.hooks[i] if h.id == hid and h.on then at = { h.x + h.g.x, h.y + h.g.y, h.z + h.g.z } end end end
	if at then mark("go", at[1], at[2] + 1.6, at[3], Screen.SUN, far(at[1], at[3]), 14, true) end
	if not s.boss then
		table.sort(list, function(a2, b2) return hyp(a2.x - p.x, a2.z - p.z) < hyp(b2.x - p.x, b2.z - p.z) end)
		for i = 1, min(#list, if s.kill == "jets" then 1 elseif G.ride then 3 else 2) do local f = list[i] mark("f" .. i, f.x, f.y + f.h + 0.7, f.z, Screen.CORAL, far(f.x, f.z), 13, true) end
	end
	local bossHp, bossMax = 0, 0
	for i = 0, G.foes.n - 1 do
		local f = G.foes[i]
		if s.boss and f.boss and f.tag == s.boss then bossHp += max(0, f.hp) bossMax += f.max end
		if f.st == "idle" and f.y > -50 then
			if not f.alert and f.sus > 0.05 then mark("s" .. i, f.x, f.y + f.h + 0.5, f.z, Color3.new(1, 0.82 - f.sus * 0.5, 0.25), if f.sus > 0.6 then "!!" else "?", 12 + f.sus * 14, true) end
			if f.kind == "sniper" and f.aimT > 0 then mark("n" .. i, f.x, f.y + f.h + 0.7, f.z, Screen.CORAL, "SNIPER", 16, true) end
			if f.boss and f.stun > 0 then mark("h" .. i, f.x, f.y + f.h * 0.5, f.z, Screen.CORAL, "HIT IT", 46, false, true) elseif f.boss and f.open > 0 and f.kind ~= "ace" then mark("h" .. i, f.x, f.y + f.h * 0.5, f.z, Screen.SUN, "HOOK IT", 46, true, true) end
		end
	end
	if p.lock and p.lock.st == "idle" then mark("lk", p.lock.x, p.lock.y + 1, p.lock.z, if p.lockT > 0.55 then Screen.CORAL else Screen.SUN, if p.lockT > 0.55 then "LOCKED, FIRE" else "Locking", 44, false, true) end
	Screen.sweep()
	H.boss.Visible = bossMax > 0 and bossHp > 0
	if bossMax > 0 then put(H.bossName, "Text", s.name[0]) H.bossBar.Size = UDim2.fromScale(clamp(bossHp / bossMax, 0, 1), 1) end
	H.hp.Size = UDim2.fromScale(clamp(p.hp / 100, 0, 1), 1)
	put(H.hp, "BackgroundColor3", if p.hp < 35 then Screen.CORAL else Screen.PAPER)
	put(H.hurt, "BackgroundTransparency", 1 - clamp(max(if p.hurt < 0.4 then 0.5 - p.hurt else 0, (40 - p.hp) / 110), 0, 0.5))
	put(H.slow, "BackgroundTransparency", if p.focusOn then 0.82 else 1)
	local u, x = Screen.u, if Screen.wide and TOUCH then 206 else 10
	local y = if Screen.wide or not TOUCH then 20 else 198
	for _, k in ipairs({ p.gun, unpack(GUNS) }) do
		local g = H.guns[k]
		local has = false for i = 0, p.guns.n - 1 do if p.guns[i] == k then has = true end end
		if has and g.x ~= G.t then
			g.x = G.t
			local on, w = k == p.gun, if k == p.gun then 108 else 62
			g.b.Visible, g.b.Position, g.b.Size = true, UDim2.new(1, -x * u, 1, -y * u), UDim2.fromOffset(w * u, 46 * u)
			put(g.b, "BackgroundColor3", if on then Screen.PAPER else Screen.INK) put(g.b, "BackgroundTransparency", if on then 0 else 0.45) put(g.t, "TextColor3", if on then Screen.INK else Screen.PAPER)
			put(g.t, "Text", (if TOUCH then "" else g.key .. " ") .. C.GUNS[k].n .. (if on then "\n" .. (if p.rel > 0 then "reloading" else p.mag[k] .. (if p.ammo[k] > 9999 then "" else " / " .. p.ammo[k])) else ""))
			x += w + 6
		elseif not has then g.b.Visible = false end
	end
	local B = H.btn
	put(B.emp.t, "Text", (if TOUCH then "" else "G ") .. p.emp .. "\nEMP") put(B.focus.t, "Text", if TOUCH then "Slow" else "Q Slow")
	H.focus.Size = UDim2.fromScale(1, clamp(p.focus / 100, 0, 1))
	local sn = C.sneak(G)
	view.sn = sn
	H.sneak.Visible = sn ~= nil
	if B.hook then put(B.hook.b, "BackgroundColor3", if view.tg then Screen.SUN else Screen.INK) put(B.hook.t, "TextColor3", if view.tg then Screen.INK else Color3.new(1, 1, 1)) put(B.fire.b, "BackgroundColor3", if sn then Screen.MINT else Screen.CORAL) end
	for _, b in ipairs(H.xs) do put(b, "BackgroundColor3", if view.aimed then Screen.CORAL else Color3.new(1, 1, 1)) end
end

---------------------------------------------------------------- what just happened
local PEW = { [0] = { "snap", 1.5 }, { "ping", 1.8 }, { "snap", 0.8 }, { "snap", 2 }, { "rocket", 1.3 }, { "whoosh", 1.8 } }
local GUN = { pistol = { "snap", 2.2, 0.25 }, rifle = { "snap", 1.15, 0.45 }, rocket = { "rocket", 0.9, 0.7 } }
local fresh = {}
-- the three side jobs of a mission, as lines on a page
local function jobLines(l, n)
	for i = 0, C.JOBS[n].n - 1 do local id = n .. "." .. i table.insert(l, { say = (if table.find(save.jobs, id) then "✓ " else "○ ") .. C.JOBS[n][i][2] .. (if fresh[id] then "   +1 token" else "") }) end
end
-- Dot sells gear for the tokens that side jobs pay
local workshop
function workshop(back)
	local l = { { title = "Dot's workshop" }, { say = "You have " .. tokenText() .. ". Side jobs pay one each." } }
	for i = 0, C.GEAR.n - 1 do
		local g = C.GEAR[i]
		local have = table.find(save.gear, g[0]) ~= nil
		table.insert(l, { text = g[1], small = (if have then "Yours" else g[3] .. " tokens") .. "\n" .. g[2], h = 62, size = 20, c = if have then nil else Screen.PAPER, ghost = have or tokens() < g[3], off = not have and tokens() < g[3], go = function() if have or tokens() < g[3] then return end table.insert(save.gear, g[0]) send() snd("ping", 1.5, 0.5) workshop(back) end })
	end
	table.insert(l, { text = "Back", ghost = true, size = 20, h = 50, go = back })
	Screen.page(l, true)
end
local hint, won, choose, bossFilm, startFilm = {}, nil, nil, nil, nil
local function hitmark(kill) view.hitT = 0.14 for _, b in ipairs(Screen.hud.hit:GetChildren()) do b.BackgroundColor3 = if kill then Screen.CORAL else Color3.new(1, 1, 1) end end
local function events()
	local list = G.ev
	G.ev = { n = 0 }
	for i = 0, list.n - 1 do
		local e = list[i]
		local t, f = e.t, if e.n and e.n >= 0 then G.foes[e.n] else nil
		local near = if e.x and e.z then 1 / (1 + hyp(e.x - G.p.x, e.z - G.p.z) * 0.05) elseif f then 1 / (1 + hyp(f.x - G.p.x, f.z - G.p.z) * 0.05) else 1
		if t == "say" then if e.ids[0] == "e9" then hush() elseif W.id == "jack" then queue = {} end say(e.ids)
		elseif t == "step" then if e.goal ~= "" then snd("ping", 1.1, 0.3) snd("ping", 1.5, 0.3, 0.1) end
		elseif t == "fire" then
			view.kick, view.flash = 1, 0.05
			local q = GUN[e.gun] snd(q[1], q[2] * (0.95 + rnd() * 0.1), q[3])
			if e.gun == "rocket" then view.shake = 0.5 else local a = if G.ride then P(G.p.x + 0.3, G.p.y + 1.4, G.p.z) else (cam.CFrame * CFrame.new(0.25 * S, -0.18 * S, -1.1 * S)).Position trace(a, P(e.x, e.y, e.z), "ffe9a8") if e.who < 0 then puff("spark", e.x, e.y, e.z, "ffd9a0", 2) end end
		elseif t == "hit" then hitmark(false) figs[e.n].fl = if e.weak then 0.15 else 1 snd("hit", if e.weak then 0.8 elseif e.head then 2 else 1.4, 0.25) puff("spark", f.x, f.y + f.h * (if e.head then 0.88 else 0.6), f.z, if e.weak then "9aa0b8" else "ffe45c", if e.head then 7 else 3)
		elseif t == "kill" or t == "takedown" then
			hitmark(true)
			local r = figs[e.n]
			if e.fell then r.gone = true Rig.show(r, false) else
				r.boss, r.bigdie = e.boss == true, f.kind == "van" or f.kind == "brute" or f.kind == "jet" or f.kind == "raptor"
				r.die = if r.boss then 1.5 elseif r.bigdie then 0.5 elseif f.kind == "drone" or f.kind == "biker" then 0.02 else 0.62
				r.back = cos(f.yaw - math.atan2(f.x - G.p.x, f.z - G.p.z)) > 0
				r.dying = true
			end
			if t == "takedown" then view.downT = 1 snd("lunge", 0.8, 0.4) snd("thud", 1.2, 0.5, 0.35) big("Taken down") else snd("splat", 1.4, 0.3 * near) snd("ping", 2.2, 0.15 * near) end
		elseif t == "boss" then if G.fall then big(e.name, e.sub) else bossFilm(e) end snd("bass", 0.4, 0.9) snd("bass", 0.5, 0.7, 0.35)
		elseif t == "bossdown" then fin = 1.5 big("Down!") for n2, k in ipairs({ 1, 1.26, 1.5, 2 }) do snd("ping", k, 0.35, 1.3 + n2 * 0.1) end
		elseif t == "phase" then view.shake = 0.9 snd("thud", 0.4, 0.8) big(if e.phase > 1 then "It's furious" else "It's getting angry") puff("spark", f.x, f.y + f.h * 0.7, f.z, "ff7a4f", 30)
		elseif t == "mode" then
			local m = e.mode
			if m == "low" or m == "open" or m == "hang" then big("Now! Hook it!", if TOUCH then "" else "Aim at it and press E") snd("ping", 1.4, 0.4) snd("ping", 2, 0.4, 0.1)
			elseif m == "fly" then big("He's flying", if TOUCH then "Aim at him and tap Hook" else "Aim at him and press E") elseif m == "tired" then big("He's out of cards", "Hit him now") elseif m == "bombs" then big("Bombs!", "Get off the red circles") elseif m == "charge" then big("He's going to charge", "Get something solid behind you") end
		elseif t == "dodge" then snd("whoosh", 1.3, 0.35) elseif t == "nearmiss" then snd("ping", 2.6, 0.12)
		elseif t == "kick" then view.kickT, view.kick, view.shake = 1, 0.6, max(view.shake, 0.35) snd("thud", 1.3, 0.6)
		elseif t == "throw" then view.throwT = 1 snd("whoosh", 1.7, 0.3)
		elseif t == "zap" then puff("spark", e.x, e.y, e.z, "5ff0d0", 40) puff("smoke", e.x, e.y, e.z, "5ff0d0", 5) snd("ping", 0.5, 0.6) snd("thud", 0.5, 0.5) view.shake = max(view.shake, 0.4)
		elseif t == "focus" then snd("bass", if e.on then 0.6 else 1.4, 0.6)
		elseif t == "clang" then puff("spark", e.x, e.y, e.z, "cfd8ff", 3) snd("hit", 2.4, 0.3) hint.cl = (hint.cl or 0) + 1 if hint.cl == 6 then big("Shield", if TOUCH then "Hook it, kick it, or get behind him" else "Hook it (E), kick it, or get behind him") end
		elseif t == "shieldoff" then puff("spark", e.x, e.y, e.z, "9fd3e6", 12) snd("thud", 1.6, 0.5)
		elseif t == "stun" then if f.kind ~= "deuce" then big(if f.kind == "foreman" then "Knocked himself out!" else "Got it!", "Double damage") end snd("ping", 0.7, 0.4)
		elseif t == "crash" then view.shake = min(1.2, view.shake + 0.8) snd("thud", 0.7, 0.8 * near) puff("spark", e.x, e.y, e.z, "ffd9a0", 18)
		elseif t == "dash" or t == "roll" then snd("lunge", 1, 0.3 * near) elseif t == "toss" then snd("whoosh", 1.6, 0.15 * near)
		elseif t == "snipe" then snd("ping", 2.4, 0.3) snd("ping", 2.8, 0.3, 0.4) snd("ping", 3.2, 0.3, 0.8)
		elseif t == "beam" then big("Jump the beam!") snd("fly", 0.8, 0.4) elseif t == "laser" then snd("ping", 0.4, 0.5) big("Laser!")
		elseif t == "smash" then for n2 = -2, 2 do puff("spark", n2 * 2, e.y, e.z, "dff2ff", 12) end snd("hit", 0.7, 0.9) view.shake = 0.8
		elseif t == "ramp" then big("Hold on!") snd("fly", 1.2, 0.6)
		elseif t == "loop" then view.z += e.L
		elseif t == "skyhit" then view.vh = 0.05 hitmark(false) snd("hit", 1.4, 0.15) snd("snap", 1.2, 0.15) elseif t == "skyshot" then snd("rocket", 1.6, 0.2) elseif t == "skydown" then big("Goodbye, Captain") view.shake = 0.8 snd("rocket", 0.6, 0.8)
		elseif t == "pew" then figs[e.n].rec = 1 local q = PEW[e.k or 0] snd(q[1], q[2], 0.22 * near)
		elseif t == "spot" then snd("ping", 1.6, 0.25 * near) snd("ping", 2.1, 0.25 * near, 0.08)
		elseif t == "ouch" then view.shake = min(1.2, view.shake + 0.35 + e.d * 0.012) snd("thud", 1.4, 0.5)
		elseif t == "zip" then view.hookT = 0.3 snd("lunge", 1.4, 0.4) snd("fly", 1.6, 0.35)
		elseif t == "yank" then view.hookT, view.yank, view.yankN = 0.5, 0.5, e.n snd("lunge", 1.4, 0.4) snd("whoosh", 0.8, 0.4, 0.1)
		elseif t == "hookmiss" then snd("click", 0.7, 0.3) elseif t == "land" then view.land = if e.hard then 0.7 else 0.5 snd("thud", 1.8, 0.25)
		elseif t == "reload" then snd("click", 1, 0.4) snd("click", 1.3, 0.4, 0.5) elseif t == "swap" then view.gunT = 1 snd("click", 1.2, 0.3) elseif t == "locked" then snd("ping", 2.4, 0.4) snd("ping", 2.4, 0.4, 0.1)
		elseif t == "spark" then puff("spark", e.x, e.y, e.z, "ff7a4f", 1)
		elseif t == "boom" then fx("boom", e.x, e.y, e.z, "ffb45c", e.R * 0.5) snd("rocket", 0.6, 0.7 * near) view.shake = min(1.2, view.shake + near)
		elseif t == "slam" then view.shake = min(1.3, view.shake + near * 1.2) snd("thud", 0.45, 0.9 * near) elseif t == "windup" then snd("bass", 1.5, 0.35 * near)
		elseif t == "tape" then snd("ping", 1, 0.4) snd("ping", 1.5, 0.4, 0.12) if not table.find(save.tapes, e.id) then table.insert(save.tapes, e.id) send() end big("Tape found", #save.tapes .. " of " .. TAPES) say({ [0] = e.id, n = 1 })
		elseif t == "item" then snd("ping", 1.2, 0.35) view.gunT = 1 local q = ({ rifle = { "Rifle", "It keeps firing while you hold" }, rocket = { "Rocket launcher", "Wait for the lock, then fire" }, key = { "Key card", "The door is open" }, plan = { "Flight plan", "And the alarm" }, gold = { "Bag of gold", G.gold .. " of 3" }, health = { "Patched up" }, ammo = { "Bullets and an EMP" } })[e.kind] if q then big(q[1], q[2]) end
		elseif t == "gust" then big("Wind!", "Get behind something") snd("fly", 0.6, 0.5) elseif t == "jet" then snd("fly", 0.8, 0.6) if G.p.gun == "rocket" then big("Jet coming", "Follow it for the lock") end
		elseif t == "alarm" then heat = 1 for n2 = 0, 3 do snd("ping", 0.8, 0.4, n2 * 0.4) end big("Alarm!", "They know you're here") elseif t == "engine" then snd("fly", 0.5, 0.8) big("It's leaving!", "Get to the tail ramp") elseif t == "door" then snd("thud", 0.6, 0.5)
		elseif t == "ring" then snd("ping", 1 + min(12, e.chain) * 0.1, 0.4)
		elseif t == "die" then
			hush() view.shake = 1
			big(if e.why == "fell" then "You fell" elseif e.why == "late" then "Too slow" elseif e.why == "laser" then "Lasers win" elseif e.why == "crash" then "Mind the cars" else "Down you go", "Back to the last safe place")
			say({ [0] = if G.fall and G.fall.silent then "y4" else ({ "y1", "y2", "y3" })[G.deaths % 3 + 1], n = 1 })
			view.yaw, view.pitch, view.y = G.p.yaw, 0, G.p.y
			snd("bass", 0.5, 0.8)
		elseif t == "fuse" then view.throwT = 1 big("Charge set!", "Get away from it") snd("whoosh", 1.7, 0.3) elseif t == "blown" then view.shake = 1.2 big("Boom!") snd("rocket", 0.45, 0.9) snd("bass", 0.4, 0.8)
		elseif t == "choice" then after, afterT = choose, 5.2
		elseif t == "won" then won() end
	end
end

---------------------------------------------------------------- thumbs, mouse and keys
local I = { mx = 0, mz = 0, yaw = 0, pitch = 0, fire = false, jump = false, dash = false, hook = false, emp = false, focus = false, swap = false, reload = false, assist = if TOUCH then 0.1 else 0.02 }
local keys, held, joy, looks, stick = {}, false, { dx = 0, dy = 0 }, {}, { lx = 0, ly = 0, rx = 0, ry = 0 }
local function playing() return mode == "play" and not film end
local function turn(dx, dy, k) k *= ({ 0.6, 1, 1.6 })[sens + 1] * (if view.aimed and TOUCH then 0.55 else 1) view.yaw -= dx * k view.pitch = clamp(view.pitch - dy * k * 0.85, -1.4, 1.4) view.lag = clamp(view.lag + dx * 0.0006, -0.12, 0.12) end
local function inside(b, pos) local a, z = b.AbsolutePosition, b.AbsoluteSize return pos.X >= a.X - 4 and pos.X <= a.X + z.X + 4 and pos.Y >= a.Y - 4 and pos.Y <= a.Y + z.Y + 4 end
local pause
local function home() local H = Screen.hud if H.joy then H.joy.Position = UDim2.new(0, 86 * Screen.u, 1, -100 * Screen.u) H.knob.Position = UDim2.fromScale(0.5, 0.5) end end
UIS.InputBegan:Connect(function(i, busy)
	local ty = i.UserInputType
	if ty == Enum.UserInputType.Touch then
		if not playing() or busy then return end
		local H, pos = Screen.hud, i.Position
		for k, b in pairs(H.btn) do if inside(b.b, pos) then if k == "fire" then held = true looks[i] = { pos.X, pos.Y, fire = true } else I[k] = true end return end end
		for k, g in pairs(H.guns) do if g.b.Visible and inside(g.b, pos) then if k == G.p.gun then I.reload = true else I.swap = k end return end end
		if (G.fall or pos.X < cam.ViewportSize.X * 0.46) and not joy.i then joy.i, joy.x, joy.y = i, pos.X, pos.Y local g = gui.AbsolutePosition H.joy.Position = UDim2.fromOffset(pos.X - g.X, pos.Y - g.Y) else looks[i] = { pos.X, pos.Y } end
		return
	end
	if busy then return end
	if ty == Enum.UserInputType.MouseButton1 then held = true elseif ty == Enum.UserInputType.MouseButton2 then I.hook = true end
	local k = i.KeyCode
	keys[k] = true
	if film and (k == Enum.KeyCode.Space or k == Enum.KeyCode.Return or k == Enum.KeyCode.ButtonA) then film.skip = true return end
	if not playing() then return end
	if k == Enum.KeyCode.Space or k == Enum.KeyCode.ButtonA then I.jump = true elseif k == Enum.KeyCode.E or k == Enum.KeyCode.F or k == Enum.KeyCode.ButtonL1 then I.hook = true elseif k == Enum.KeyCode.R or k == Enum.KeyCode.ButtonX then I.reload = true elseif k == Enum.KeyCode.Q or k == Enum.KeyCode.ButtonL2 then I.focus = true elseif k == Enum.KeyCode.G or k == Enum.KeyCode.ButtonR1 then I.emp = true elseif k == Enum.KeyCode.LeftShift or k == Enum.KeyCode.C or k == Enum.KeyCode.ButtonB then I.dash = true elseif k == Enum.KeyCode.ButtonY then I.swap = true elseif k == Enum.KeyCode.ButtonR2 then held = true elseif k == Enum.KeyCode.P or k == Enum.KeyCode.ButtonStart then pause()
	elseif k == Enum.KeyCode.One then I.swap = "pistol" elseif k == Enum.KeyCode.Two then I.swap = "rifle" elseif k == Enum.KeyCode.Three then I.swap = "rocket" end
end)
UIS.InputChanged:Connect(function(i)
	local ty = i.UserInputType
	if ty == Enum.UserInputType.Touch then
		local pos = i.Position
		if i == joy.i then
			local dx, dy, r = pos.X - joy.x, pos.Y - joy.y, 52 * Screen.u
			local l = max(1, hyp(dx, dy) / r)
			joy.dx, joy.dy = dx / r / l, dy / r / l
			Screen.hud.knob.Position = UDim2.new(0.5, joy.dx * 36 * Screen.u, 0.5, joy.dy * 36 * Screen.u)
		elseif looks[i] then local q = looks[i] if playing() then turn(pos.X - q[1], pos.Y - q[2], 0.0052) end q[1], q[2] = pos.X, pos.Y end
	elseif ty == Enum.UserInputType.MouseMovement then if playing() and UIS.MouseBehavior == Enum.MouseBehavior.LockCenter then turn(i.Delta.X, i.Delta.Y, 0.0032) end
	elseif ty == Enum.UserInputType.MouseWheel then if playing() then I.swap = true end
	elseif i.KeyCode == Enum.KeyCode.Thumbstick1 then stick.lx, stick.ly = i.Position.X, i.Position.Y elseif i.KeyCode == Enum.KeyCode.Thumbstick2 then stick.rx, stick.ry = i.Position.X, i.Position.Y end
end)
UIS.InputEnded:Connect(function(i)
	if i == joy.i then joy.i, joy.dx, joy.dy = nil, 0, 0 home() end
	if looks[i] then if looks[i].fire then held = false end looks[i] = nil end
	if i.UserInputType == Enum.UserInputType.MouseButton1 or i.KeyCode == Enum.KeyCode.ButtonR2 then held = false end
	keys[i.KeyCode] = nil
end)
local function dead(v) return if abs(v) < 0.15 then 0 else v end
local function input(dt)
	local K = Enum.KeyCode
	local x = (if keys[K.D] or keys[K.Right] then 1 else 0) - (if keys[K.A] or keys[K.Left] then 1 else 0)
	local z = (if keys[K.W] or keys[K.Up] then 1 else 0) - (if keys[K.S] or keys[K.Down] then 1 else 0)
	I.mx, I.mz = clamp(joy.dx + x + dead(stick.lx), -1, 1), clamp(-joy.dy + z + dead(stick.ly), -1, 1)
	if stick.rx ~= 0 or stick.ry ~= 0 then turn(dead(stick.rx) * dt * 60, -dead(stick.ry) * dt * 60, 0.045) end
	I.yaw, I.pitch = if G.fall then 0 else view.yaw, view.pitch
	local a = if G.fall then nil else C.aimed(G, I.assist)
	view.aimed = a
	local g, s = G.p.gun, W.steps[G.step]
	local calm = a and not a.alert and s and s.stealth and not G.alarm
	local wall = a and a.shield and cos(a.yaw - view.yaw) < -0.5
	I.fire = held or (auto and TOUCH and a ~= nil and g ~= "rocket" and not calm and not wall) or (auto and TOUCH and g == "rocket" and G.p.lockT > 0.7 and G.p.lock ~= nil and G.p.lock.kind == "jet")
	if g == "pistol" and not held and I.fire and G.p.cool > -0.08 then I.fire = false end
end
local TIPS = {
	gala = { [0] = { { "Stay unseen", "Left thumb walks, right thumb looks", "W A S D to walk, mouse to look" }, { "Get behind one", "Then tap the red button", "Then click" } }, [2] = { { "Lasers", "Wait for the gap. Jump the low ones", "Wait for the gap. Jump the low ones" } }, [4] = { { "Dodge!", "The Dodge button makes you roll", "Shift to roll, Q to slow time, G for EMP" }, { "Need a moment?", "The Slow button slows time", "Q slows time" } } },
	chase = { [0] = { { "Steer and shoot", "Left thumb steers, right thumb aims", "A and D to steer, mouse to aim" } } },
	jack = { [0] = { { "Use your hook", "Aim at the yellow ring and tap Hook", "Aim at the yellow ring and press E" } } },
	runway = { [4] = { { "Use your hook", "Aim at the yellow ring and tap Hook", "Aim at the yellow ring and press E" } } },
}
local function tips(dt)
	local l = TIPS[W.id] and TIPS[W.id][G.step]
	if not l or film then return end
	if hint.s ~= G.step then hint.s, hint.i, hint.t = G.step, 1, 0.8 end
	hint.t -= dt
	if hint.t <= 0 and hint.i <= #l then local q = l[hint.i] big(q[1], if TOUCH then q[2] else q[3]) hint.i += 1 hint.t = 5 end
end

---------------------------------------------------------------- films, results and menus
local menu, result, ending, theEnd, go, name
local racePage, clockText
local race = { on = false, n = 0, day = 0, top = {} } -- today's race: the same mission for everybody, without gear, and the fastest win
local function hudOn(on) gui.Enabled = on end
local function endFilm() if film and film.back then for _, q in ipairs(film.back) do local f = q[1] f.x, f.y, f.z, f.yaw = q[2], q[3], q[4], q[5] end end film = nil Screen.endfilm() hudOn(true) view.y = G.p.y G.p.safe = max(G.p.safe, 1) home() end
function bossFilm(e)
	local l = {}
	for i = 0, G.foes.n - 1 do local f = G.foes[i] if f.boss and f.tag == e.tag then table.insert(l, f) end end
	local f, back = l[1], {}
	for i, q in ipairs(l) do back[i] = { q, q.x, q.y, q.z, q.yaw } end -- they pose for the camera, then go back to where they were
	if G.ride then f.x, f.y, f.z = 0, 7, G.p.z - 26 if math.abs((-f.z - 680 + 480) % 960 - 480) < 45 then f.z -= 80 end end -- not inside the tunnel
	local x, y, z = f.x, f.y, f.z
	if #l > 1 then x, y, z = (l[1].x + l[2].x) / 2, (l[1].y + l[2].y) / 2, (l[1].z + l[2].z) / 2 end
	for i, q in ipairs(l) do if #l > 1 then q.x, q.z = x + (i * 2 - 3) * 1.15, z end q.flash = 0 q.yaw = math.atan2(q.x - G.p.x, q.z - G.p.z) end
	film = { boss = true, back = back, x = x, y = y, z = z, h = f.h, r = if #l > 1 then 3.6 else f.r * 1.7 + 2.6, a = math.atan2(G.p.x - x, G.p.z - z), t = 0, len = 2.7 }
	hudOn(false)
	Screen.film(e.sub, e.name, function() if film then film.skip = true end end)
end
function name(n) return if n == JACK then "Extra job" else "Mission " .. n + 1 end
function go(n, nofilm, racing)
	race.on = racing == true
	if race.on then remote:FireServer("race") end
	hush() after = nil hint = {} held = false view.vf, view.vh = 0, 0
	Screen.close()
	local kit = {} for _, id in ipairs(save.gear) do kit[id] = 1 end
	if race.on then stage(C.start(n, { gear = {}, diff = "normal", silent = false, seed = 5 + race.day % 9000 })) else stage(C.start(n, { gear = kit, diff = save.diff, silent = save.last == "pull", seed = 5 + math.floor(os.clock() * 1000) % 9999 })) end
	mode = "play" I.yaw = view.yaw
	if nofilm then endFilm() return end
	hudOn(false)
	local s = if G.fall then { [0] = { [0] = { [0] = 26, 10, 30 }, { [0] = 0, -30, 0 } }, n = 1 } else W.intro
	film = { shots = s, i = 0, t = 0, len = if G.fall then 2.2 else 2.7, last = not G.fall }
	Screen.film(name(n), Story.SUB[n], function() if film then film.skip = true end end)
end
local function options(again) return { { row = { { text = if muted then "Sound off" else "Sound on", on = not muted, go = function() muted = not muted again() end }, { text = if save.music then "Music on" else "Music off", on = save.music, go = function() save.music = not save.music send() again() end } } }, { row = { { text = "Slow turn", on = sens == 0, go = function() sens = 0 again() end }, { text = "Medium", on = sens == 1, go = function() sens = 1 again() end }, { text = "Fast turn", on = sens == 2, go = function() sens = 2 again() end } } } } end
function pause()
	if mode == "play" and film then return end
	mode = "pause"
	hudOn(false)
	local l = { { title = "Paused" }, { say = name(G.n) .. ": " .. Story.SUB[G.n] } }
	jobLines(l, G.n)
	table.insert(l, { text = "Keep playing", go = function() mode = "play" Screen.close() hudOn(true) end })
	for _, q in ipairs(options(pause)) do table.insert(l, q) end
	if TOUCH then table.insert(l, { text = "Fire by itself", small = if auto then "On" else "Off", ghost = true, size = 20, h = 50, go = function() auto = not auto pause() end }) end
	table.insert(l, { text = "Start this mission again", ghost = true, size = 20, h = 50, go = function() go(G.n, nil, race.on) end })
	table.insert(l, { text = "Leave to the menu", ghost = true, size = 20, h = 50, go = function() menu() end })
	Screen.page(l, true)
end
function won()
	local n = G.n
	if G.choice ~= "" then save.last = G.choice end
	local k = C.stars(G)
	save.stars[n + 1] = max(save.stars[n + 1] or 0, k)
	if n < MISSIONS then save.open = max(save.open, min(MISSIONS - 1, n + 1)) end
	fresh = {}
	for i = 0, C.JOBS[n].n - 1 do local id = n .. "." .. i if C.job(G, C.JOBS[n][i]) and not table.find(save.jobs, id) then table.insert(save.jobs, id) fresh[id] = true end end
	send()
	mode = "won"
	for i, q in ipairs({ 1, 1.26, 1.5 }) do snd("ping", q, 0.4, i * 0.1) end
	if race.on then race.mine = G.t remote:FireServer("raced", G.t) end
	after, afterT = function() if n == MISSIONS - 1 then ending() else result(n, k) end end, if G.choice ~= "" then 10 elseif n == MISSIONS - 1 then 1.6 else 2.6
end
function result(n, k)
	hudOn(false)
	local st = false
	for i = 0, W.steps.n - 1 do if W.steps[i].stealth then st = true end end
	local t = string.format("%d:%02d", G.t // 60, G.t % 60)
	local l = { { title = Story.SUB[n] }, { say = name(n) .. " done" .. (if st then (if G.ghost then ". Nobody saw you!" else ". They saw you") else "") }, { stars = k }, { say = "Time " .. t .. ". Knocked down " .. G.deaths .. "." .. (if W.tapes.n > 0 then " Tapes " .. G.tapes.n .. " of " .. W.tapes.n .. "." else "") .. (if k < 3 then " For all 3 stars, " .. (if W.tapes.n > 0 then "find every tape and " else "") .. "go down " .. (if W.planes or W.ride then "twice" else "once") .. " at most." else ""), lines = if k < 3 then 3 else 1 } }
	jobLines(l, n)
	if race.on then racePage(true) return end
	if n < MISSIONS then table.insert(l, { text = "Next mission", small = Story.SUB[n + 1], go = function() go(n + 1) end }) end
	for _, q in ipairs({ { text = "Dot's workshop", small = tokenText(), ghost = true, size = 20, h = 50, go = function() workshop(function() result(n, k) end) end }, { row = { { text = "Play it again", on = false, go = function() go(n) end }, { text = "Menu", on = false, go = function() menu() end } } } }) do table.insert(l, q) end
	Screen.page(l, true)
end
function clockText(t) return string.format("%d:%02d.%d", t // 60, t // 1 % 60, t * 10 // 1 % 10) end
function racePage(done)
	local n = race.n
	local l = { { title = "Today's race" }, { say = "Mission " .. n + 1 .. ": " .. Story.SUB[n] .. ". No gear, same for everybody. Fastest wins!", lines = 2 } }
	if done and race.mine then table.insert(l, { say = "Your time: " .. clockText(race.mine) }) end
	if race.best then table.insert(l, { say = "Your best today: " .. clockText(race.best) }) end
	for i = 1, math.min(5, #race.top) do local q = race.top[i] table.insert(l, { say = i .. ". " .. q[1] .. "   " .. clockText(q[2]) }) end
	if #race.top == 0 then table.insert(l, { say = "Nobody has finished it yet today. Be the first!" }) end
	table.insert(l, { text = if done then "Race again" else "Race", go = function() go(n, nil, true) end })
	table.insert(l, { text = if done then "Menu" else "Back", ghost = true, size = 20, h = 50, go = function() menu(not done) end })
	race.page = done and "done" or "open"
	Screen.page(l, true)
end
function choose()
	mode = "choice"
	hudOn(false)
	local n = #save.tapes
	local all = n >= TAPES
	local function pick(c) return function() hush() Screen.close() hudOn(true) C.choose(G, c) events() end end
	Screen.page({ { title = "The switch is in your hand", size = 34 }, { say = "What do you do with it?" }, { text = "Give it to Dot", go = pick("dot") }, { text = "Press it", c = Screen.CORAL, go = pick("pull") }, { text = if all then "Ask Dot what she wants" else "Something is missing", small = if all then "" else n .. " of " .. TAPES .. " tapes heard", ghost = true, off = not all, size = 20, go = pick("ask") } }, true)
end
local ENDN = { dot = { "Loose in the sky", "Dot kept the switch, and flew away with the biggest plane in the world." }, pull = { "Quiet radio", "Dot is gone. Captain Vale's sky has nobody left to say no." }, ask = { "A hundred pieces", "Nobody holds the switch now. Dot stayed because she wanted to." } }
function ending()
	local c = if save.last ~= "" then save.last else "dot"
	mode = "end"
	hush()
	say(({ dot = { [0] = "k1", "k2", "k3", n = 3 }, pull = { [0] = "l1", "l2", n = 2 }, ask = { [0] = "m1", "m2", "m3", "m4", n = 4 } })[c])
	if not table.find(save.ends, c) then table.insert(save.ends, c) end
	send()
	chute = { a = Rig.prop(Models.THINGS.chute, folder), b = Rig.prop(Models.THINGS.wren, folder), t0 = T, c = c }
	Screen.film("", "", function() theEnd(c) end)
end
function theEnd(c)
	if mode ~= "end" then return end
	mode = "over"
	hush() Screen.endfilm() hudOn(false)
	Screen.page({ { title = ENDN[c][1] }, { say = ENDN[c][2], lines = 2 }, { say = "Endings found: " .. #save.ends .. " of 3. Tapes: " .. #save.tapes .. " of " .. TAPES .. ". Stars: " .. stars() .. " of " .. (MISSIONS + 1) * 3 .. ".", lines = 2 }, { say = if table.find(save.ends, "ask") then "You've seen the best one." else "One ending only opens when you've heard all " .. TAPES .. " tapes.", lines = 2 }, { text = "Choose again", small = "Mission 7", go = function() go(6) end }, { text = "Menu", ghost = true, size = 20, h = 50, go = function() menu() end } }, false, true)
end
local SAYS = { [0] = "Sneak into the villa", "A motorbike and a lot of bullets", "The Gatekeeper", "Inside Goliath", "The Hornet", "Nine planes and the Swifts", "Captain Vale", "No parachute" }
local function jobsDone(n) local d = 0 for i = 0, C.JOBS[n].n - 1 do if table.find(save.jobs, n .. "." .. i) then d += 1 end end return d end
local function missions()
	local l = { { title = "Missions" } }
	for i = 0, MISSIONS - 1 do local lock = i > save.open table.insert(l, { text = i + 1 .. ". " .. (if lock then "Locked" else Story.SUB[i]), small = if lock then "Finish mission " .. i else "Stars " .. (save.stars[i + 1] or 0) .. "/3  Jobs " .. jobsDone(i) .. "/3\n" .. SAYS[i], off = lock, c = Screen.PAPER, h = 54, size = 22, go = function() go(i) end }) end
	table.insert(l, { text = "Extra job. " .. Story.SUB[JACK], small = "Stars " .. (save.stars[JACK + 1] or 0) .. "/3  Jobs " .. jobsDone(JACK) .. "/3\nRob a plane", c = Screen.CORAL, h = 54, size = 22, go = function() go(JACK) end })
	table.insert(l, { text = "Back", ghost = true, size = 20, h = 50, go = function() menu(true) end })
	Screen.page(l, true)
end
local function tapes()
	local l = { { title = "Dr Marlow's tapes" }, { say = "Two are hidden in every mission but the chase and the fall.", lines = 2 } }
	for i = 1, TAPES do local id = "t" .. i local h = table.find(save.tapes, id) ~= nil table.insert(l, { text = if h then string.gsub(Story.L[id][1], "^Tape %a+%. ", "") else i .. ". Not found yet. Mission " .. (if i > 10 then 1 else math.ceil(i / 2) + 2), ghost = true, off = not h, h = 50, size = 16, go = function() hush() say({ [0] = id, n = 1 }) end }) end
	table.insert(l, { text = "Back", size = 20, h = 50, go = function() menu(true) end })
	Screen.page(l, true)
end
local function settings() local l = { { title = "Settings" } } for _, q in ipairs(options(settings)) do table.insert(l, q) end table.insert(l, { text = "Done", go = function() menu(true) end }) Screen.page(l, true) end
function menu(keep)
	hush() after, film = nil, nil
	mode = "menu" race.page = nil
	hudOn(false) Screen.endfilm()
	if not keep or W.id ~= "roof" then stage(C.start(4, {})) for i = 0, G.foes.n - 1 do G.foes[i].st = "off" end end
	local n, all = save.open, #save.ends > 0
	local new = stars() == 0
	Screen.page({ { title = "SKYHOOK", size = 84 }, { say = "One courier, one hook, and a man who owns the sky.", lines = 2 }, { text = if new then "Start the story" elseif all then "Play again" else "Continue", small = if new then "8 missions" else "Mission " .. (if all then 1 else n + 1) .. "\n" .. Story.SUB[if all then 0 else n], go = function() go(if all then 0 else n) end }, { text = Story.SUB[JACK], small = "New extra job\nRob a plane", c = Screen.CORAL, go = function() go(JACK) end },
		{ row = { { text = "Easy", on = save.diff == "easy", go = function() save.diff = "easy" send() menu(true) end }, { text = "Agent", on = save.diff == "normal", go = function() save.diff = "normal" send() menu(true) end }, { text = "Legend", on = save.diff == "hard", go = function() save.diff = "hard" send() menu(true) end } } },
		{ row = { { text = "Missions", on = false, go = missions }, { text = "Tapes " .. #save.tapes .. "/" .. TAPES, on = false, go = tapes }, { text = "Settings", on = false, go = settings } } }, { row = { { text = "Dot's workshop", on = false, go = function() workshop(function() menu(true) end) end }, { text = "Today's race", on = false, go = function() racePage() end } } } }, false, true)
end

---------------------------------------------------------------- the clock
local acc, STEP = 0, 1 / 60
local function tick(dt)
	input(dt)
	C.step(G, I, dt)
	I.jump, I.hook, I.swap, I.reload, I.dash, I.emp, I.focus = false, false, false, false, false, false, false
	tips(dt)
	local hot = G.fall ~= nil or G.ride ~= nil
	for i = 0, G.foes.n - 1 do local f = G.foes[i] if f.st == "idle" and f.alert and (f.los or f.boss) then hot = true end end
	heat += ((if hot then 1 else 0) - heat) * dt * 0.8
	events()
end
RunService.RenderStepped:Connect(function(dt)
	dt = min(dt, 0.1)
	if not G then return end
	if cam.CameraType ~= Enum.CameraType.Scriptable then cam.CameraType = Enum.CameraType.Scriptable end
	if fin > 0 and not film then fin -= dt dt *= 0.28 end
	view.lag *= 1 - min(1, dt * 9)
	if film then
		film.t += dt
		if film.skip then endFilm() elseif film.t >= film.len then if film.boss or film.i >= film.shots.n - 1 then endFilm() else film.i += 1 film.t = 0 end end
	elseif mode == "play" then
		acc = min(acc + dt, 0.1)
		while acc >= STEP do acc -= STEP tick(STEP) if mode ~= "play" or film then break end end
	end
	if after then afterT -= dt if afterT <= 0 and not (mode == "won" and (talking or #queue > 0) and afterT > (if G.choice ~= "" then -14 else -4)) then local f = after after = nil f() end end
	if mode == "end" and not talking and #queue == 0 and T - chute.t0 > 7 then theEnd(chute.c) end
	if mode ~= "pause" and not (film and mode ~= "end") then talk(dt) end
	if next(tunes) then
		local w = if mode == "menu" then "gala" elseif mode == "end" or mode == "over" then "home" else TUNE[G.W.id]
		if mode ~= "menu" and mode ~= "end" and mode ~= "over" then for i = 0, G.foes.n - 1 do local f = G.foes[i] if f.boss and f.st == "idle" and f.alert then w = if f.kind == "vale" then "vale" else "boss" break end end end
		music(dt, w, if mode == "pause" then 0.12 elseif mode == "menu" then 0.4 else 0.32 + min(1, heat) * 0.1)
	elseif mode ~= "pause" then band(os.clock(), heat > 0.4 and mode == "play") end
	draw(dt)
	if (mode == "play" or mode == "won") and not film then hud(dt) end
end)
-- the mouse: held in the middle while playing, free on every page. Last in the frame, so Roblox's own camera can't change it back
local function mouse()
	local lock = playing() and not TOUCH and (not UIS.GamepadEnabled or UIS.MouseEnabled and UIS.KeyboardEnabled)
	local want = if lock then Enum.MouseBehavior.LockCenter else Enum.MouseBehavior.Default
	if UIS.MouseBehavior ~= want then UIS.MouseBehavior = want end
	if UIS.MouseIconEnabled ~= not lock then UIS.MouseIconEnabled = not lock end
end
pcall(function() RunService:BindToRenderStep("SkyMouse", Enum.RenderPriority.Last.Value, mouse) end)
cam:GetPropertyChangedSignal("ViewportSize"):Connect(function() if G and cam.ViewportSize.X > 50 then if mode ~= "menu" then Screen.build(cam.ViewportSize, W.fall) end Screen.fit() end end)
-- a pause button, always in the corner
local pb = Screen.new("TextButton", { Text = "II", Font = Enum.Font.GothamBold, TextScaled = true, TextColor3 = Screen.PAPER, BackgroundColor3 = Screen.INK, BackgroundTransparency = 0.25, BorderSizePixel = 0, Size = UDim2.fromOffset(46, 46), Position = UDim2.new(1, -10, 0, 8), AnchorPoint = Vector2.new(1, 0) })
Screen.new("UICorner", { CornerRadius = UDim.new(0, 8) }, pb) Screen.new("UIPadding", { PaddingTop = UDim.new(0, 13), PaddingBottom = UDim.new(0, 13) }, pb)
local pg = Screen.new("ScreenGui", { Name = "Corner", ResetOnSpawn = false, DisplayOrder = 2 }, me:WaitForChild("PlayerGui"))
pb.Parent = pg
pb.Activated:Connect(function() if playing() then pause() end end)
RunService.Heartbeat:Connect(function() pg.Enabled = playing() end)
local started = false
local function start() if started then return end started = true while cam.ViewportSize.X < 50 do task.wait() end menu() end -- the screen has no size for the first moment
remote.OnClientEvent:Connect(function(what, d) if what == "race" then race.n, race.day, race.top, race.best = d.n, d.day, d.top, d.best if race.page and (mode == "menu" or mode == "won") then racePage(race.page == "done") end return end if what == "load" then for k in pairs(save) do if d[k] ~= nil then save[k] = d[k] end end if started then if mode == "menu" then menu(true) end else start() end end end)
task.delay(6, start)
if _G.SkyTest then _G.SkyTest({ C = C, view = view, I = I, joy = joy, save = save, get = function() return G, mode, film end, go = function(n, f, r) go(n, f, r) end, tick = tick, menu = function() menu() end, missions = missions, race = race, racePage = function(d) racePage(d) end, tapes = tapes, workshop = workshop, stage = stage, film = function(v) film = v end, pause = function() pause() end, choose = function() choose() end, ending = function() ending() end }) end -- only the tests use this

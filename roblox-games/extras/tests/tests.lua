local M = MOCK
local raw, env = M.raw, M.env
local game, typeof = M.game, env.typeof
local get = function(n) return game:GetService(n) end
local failed = 0
local function check(ok, what) if ok then print("  ok   " .. what) else failed += 1 print("  FAIL " .. what) end end
local function errors() for _, e in ipairs(M.errors) do failed += 1 print("  ERROR " .. e) end M.errors = {} end
local function run(secs) local e = M.clock + secs while M.clock < e do M.tick(1 / 15) if #M.errors > 3 then break end end errors() end
function DUMP(name)
	if not dumpFile then return end
	-- parts joined to something that moved follow it, as Roblox's physics would do
	local welds = {}
	for _, o in ipairs(get("Workspace"):GetDescendants()) do if raw[o].c == "Weld" then local a = raw[o].p.Part0 welds[a] = welds[a] or {} table.insert(welds[a], o) end end
	local function follow(part) for _, w in ipairs(welds[part] or {}) do raw[raw[w].p.Part1].p.CFrame = raw[part].p.CFrame * raw[w].p.C0 follow(raw[w].p.Part1) end end
	for _, c in ipairs(M.bodies()) do
		local r, h = c:FindFirstChild("HumanoidRootPart"), c:FindFirstChildOfClass("Tool")
		if h then raw[h:FindFirstChild("Handle")].p.CFrame = r.CFrame * env.CFrame.new(1.4, 0.4, -1.7) follow(h:FindFirstChild("Handle")) end
		follow(r)
	end
	local lx = get("Workspace").CurrentCamera.CFrame.p
	local P, n = {}, function(x) return string.format("%.3f", x) end
	for _, o in ipairs(get("Workspace"):GetDescendants()) do
		if o:IsA("BasePart") and raw[o].p.Transparency < 1 and (raw[o].p.LocalTransparencyModifier or 0) < 1 then
			local r, mesh = raw[o].p, o:FindFirstChildOfClass("SpecialMesh")
			local f, c, z = r.CFrame, r.Color or env.Color3.new(.6, .6, .6), o.Size
			if (f.p - lx).Magnitude < 330 then table.insert(P, string.format('["%s",[%s,%s,%s],[%s],[%s,%s,%s],[%s,%s,%s],%s,"%s"]', mesh and "Ell" or raw[o].c == "CornerWedgePart" and "Cor" or r.Shape and r.Shape.Name or "Block", n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), n(z.Z), n(c.R), n(c.G), n(c.B), n(r.Transparency), r.Material and r.Material.Name or "Plastic")) end
		end
	end
	local boards = {}
	for _, o in ipairs(get("Workspace"):GetDescendants()) do if raw[o].c == "TextLabel" then local g = o.Parent local b = g.Parent if raw[g].c == "SurfaceGui" then local f, z = b.CFrame, b.Size table.insert(boards, string.format('[%s,[%s,%s,%s],[%s],%s,%s,"%s"]', JSON.encode(o.Text), n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), g.Face.Name)) end end end
	local function vp(o)
		local L, c = {}, raw[o].p.CurrentCamera
		for _, d in ipairs(o:GetDescendants()) do if d:IsA("BasePart") then local r, f, z = raw[d].p, raw[d].p.CFrame, d.Size table.insert(L, string.format('["%s",[%s,%s,%s],[%s],[%s,%s,%s],[%s,%s,%s],%s,"%s"]', d:FindFirstChildOfClass("SpecialMesh") and "Ell" or raw[d].c == "CornerWedgePart" and "Cor" or r.Shape and r.Shape.Name or "Block", n(f.p.X), n(f.p.Y), n(f.p.Z), table.concat(f.r, ","), n(z.X), n(z.Y), n(z.Z), n(r.Color.R), n(r.Color.G), n(r.Color.B), n(r.Transparency), r.Material and r.Material.Name or "Plastic")) end end
		return string.format('{"parts":[%s],"boards":[],"cam":{"p":[%s,%s,%s],"r":[%s],"fov":30}}', table.concat(L, ","), n(c.CFrame.p.X), n(c.CFrame.p.Y), n(c.CFrame.p.Z), table.concat(c.CFrame.r, ","))
	end
	local U = {}
	local function u2(v) return v and string.format("[%s,%s,%s,%s]", n(v.X.Scale), n(v.X.Offset), n(v.Y.Scale), n(v.Y.Offset)) or "[0,0,0,0]" end
	local function go(o)
		local r = raw[o] local p, kids = r.p, {}
		if p.Visible == false or p.Enabled == false and r.c ~= "UIStroke" then return nil end
		for _, c in ipairs(r.kids) do local k = go(c) if k then table.insert(kids, k) end end
		local c = p.BackgroundColor3 or p.Color local t = p.TextColor3
		if typeof(c) ~= "Color3" then c = nil end
		local rgb = function(q) return q and string.format('"rgb(%d,%d,%d)"', q.R * 255, q.G * 255, q.B * 255) or "null" end
		return string.format('{"vp":%s,"c":"%s","pos":%s,"size":%s,"a":[%s,%s],"bg":%s,"bt":%s,"t":%s,"tc":%s,"tt":%s,"ts":%s,"scaled":%s,"pt":%s,"pl":%s,"xa":"%s","ya":"%s","z":%s,"order":%s,"r":%s,"th":%s,"en":%s,"s":%s,"cell":%s,"pad":%s,"auto":"%s","clip":%s,"font":"%s","wrap":%s,"max":%s,"mt":%s,"kids":[%s]}', r.c == "ViewportFrame" and vp(o) or "null", r.c, u2(p.Position and p.Position.X and typeof(p.Position.X) == "UDim" and p.Position or nil), u2(p.Size and typeof(p.Size) == "UDim2" and p.Size or nil), n(p.AnchorPoint and p.AnchorPoint.X or 0), n(p.AnchorPoint and p.AnchorPoint.Y or 0), rgb(c), n(p.BackgroundTransparency or p.Transparency and type(p.Transparency) == "number" and p.Transparency or 0), JSON.encode(p.Text or ""), rgb(t), n(p.TextTransparency or 0), n(p.TextSize or 14), tostring(p.TextScaled == true), p.PaddingTop and n(p.PaddingTop.Scale) or 0, p.PaddingLeft and n(p.PaddingLeft.Scale) or 0, p.TextXAlignment and p.TextXAlignment.Name or "Center", p.TextYAlignment and p.TextYAlignment.Name or "Center", p.ZIndex or 1, p.LayoutOrder or 0, p.CornerRadius and n(p.CornerRadius.Offset) or 0, n(p.Thickness or 0), tostring(p.Enabled ~= false), n(p.Scale or 1), u2(p.CellSize), typeof(p.Padding) == "UDim" and n(p.Padding.Offset) or p.CellPadding and n(p.CellPadding.X.Offset) or 0, p.AutomaticSize and p.AutomaticSize.Name or "None", tostring(p.ClipsDescendants == true or r.c == "ScrollingFrame"), p.Font and p.Font.Name or "", tostring(p.TextWrapped == true), p.FillDirectionMaxCells or 0, o:FindFirstChildOfClass("UITextSizeConstraint") and raw[o:FindFirstChildOfClass("UITextSizeConstraint")].p.MaxTextSize or 100, table.concat(kids, ","))
	end
	local cam = get("Workspace").CurrentCamera
	dumpFile(name, string.format('{"cam":{"p":[%s,%s,%s],"r":[%s],"fov":%s},"parts":[%s],"boards":[%s],"gui":%s}', n(cam.CFrame.p.X), n(cam.CFrame.p.Y), n(cam.CFrame.p.Z), table.concat(cam.CFrame.r, ","), raw[cam].p.FieldOfView or 70, table.concat(P, ","), table.concat(boards, ","), '{"kids":[' .. (go(raw[M.me].kids[1]:FindFirstChild("Old")) or "null") .. "," .. (go(raw[M.me].kids[1]:FindFirstChild("Extras")) or "null") .. "]}"))
end

local CS = env.ColorSequence.new
env.ColorSequence.new = function(a, b) if type(a) == "table" and a[1] and typeof(a) == "table" then return CS(a[1], a[#a]) end return CS(a, b) end
env.ColorSequenceKeypoint = { new = function(_, c) return c end }
if not env.Color3.fromRGB then env.Color3.fromRGB = function(r, g, b) return env.Color3.new(r / 255, g / 255, b / 255) end end
M.free = true
local me, V = M.me, env.Vector3.new
local pg, ws = raw[me].kids[1], get("Workspace")
local ls = M.make("Folder", me, "leaderstats")
for _, n in ipairs({ "Kills", "Wins", "Coins", "Minutes" }) do raw[M.make("IntValue", ls, n)].p.Value = 0 end
raw[ls.Coins].p.Value = 500
-- the buttons that are already in each game, where the game puts them
local g = M.make("ScreenGui", pg, "Old") raw[g].p.Enabled = true
local function b(up, cls, text, p, s, a) local o = M.make(cls, up, text) raw[o].p.Text, raw[o].p.Position, raw[o].p.Size, raw[o].p.AnchorPoint, raw[o].p.Visible, raw[o].p.TextSize, raw[o].p.TextScaled, raw[o].p.BackgroundTransparency, raw[o].p.BackgroundColor3, raw[o].p.TextColor3 = text, p, s, a or env.Vector2.new(0, 0), true, 15, false, cls == "TextLabel" and 1 or 0, env.Color3.new(.2, .4, .8), env.Color3.new(1, 1, 1) return o end
local U, O = env.UDim2.new, env.UDim2.fromOffset
local old = {}
if GAME == "fds-game" then
	for t, y in pairs({ ["🎮 Modes"] = -176, ["🧰 Spawn [G]"] = -132, ["🔨 Build [B]"] = -88, ["🏃 Run: off"] = -44, ["📍 Teleport"] = 0 }) do table.insert(old, b(g, "TextButton", t, U(0, 12, 0.35, y), O(110, 36))) end
elseif GAME == "dig-to-the-vault" then
	local stats = M.make("Frame", g, "Stats") raw[stats].p.Position, raw[stats].p.Size, raw[stats].p.Visible, raw[stats].p.BackgroundColor3, raw[stats].p.BackgroundTransparency = O(10, 10), O(230, 156), true, env.Color3.new(.1, .1, .15), 0.2
	b(stats, "TextLabel", "💰 200", O(8, 4), O(200, 32))
	local side = M.make("Frame", g, "SideL") raw[side].p.Position, raw[side].p.AnchorPoint, raw[side].p.Size, raw[side].p.Visible, raw[side].p.BackgroundTransparency = U(0, 10, 0.55, 0), env.Vector2.new(0, 0.5), O(120, 286), true, 1
	local l = M.make("UIListLayout", side, "L") raw[l].p.Padding = env.UDim.new(0, 8)
	for _, t in ipairs({ "⬆️ SURFACE", "🛒 SHOP", "⭐ VIP", "🌟 REBIRTH", "🎁 CODES" }) do table.insert(old, b(side, "TextButton", t, O(0, 0), U(1, 0, 0, 50))) end
	table.insert(old, b(g, "TextButton", "👑 PRESTIGE", U(0, 10, 0.55, 151), O(120, 50)))
	b(g, "TextButton", "👥 INVITE", U(1, -10, 0.42, 72), O(130, 50), env.Vector2.new(1, 0)) b(g, "TextButton", "⚔️ VAULTBREAKERS", U(1, -10, 0.42, 148), O(130, 44), env.Vector2.new(1, 0)) b(g, "TextLabel", "Friends join = +gold!", U(1, -10, 0.42, 124), O(130, 18), env.Vector2.new(1, 0))
end
M.free = false
local function attr(k, v) me:SetAttribute(k, v) end
if GAME == "battles" then attr("StatsLoaded", true) elseif GAME == "fds-game" then attr("FDLoaded", true) else attr("Gold", 0) attr("Backpack", 0) attr("MaxDepth", 0) attr("Treasures", 0) attr("Rebirths", 0) end
local runS, runC = M.side(SERVER), M.side(CLIENT)
env.task.spawn(function() runS("Server", M.make("Script", get("ServerScriptService"), "Server")) end)
run(0.3)
M.enter(me)
run(1)
env.task.spawn(function() runC("Client", M.make("LocalScript", raw[me].kids[2], "Client")) end)
local remote = get("ReplicatedStorage"):FindFirstChild("Extras")
local st, said = nil, {}
remote.OnClientEvent:Connect(function(k, a, x) if k == "me" then st = a elseif k ~= "top" then table.insert(said, k .. " " .. tostring(a) .. " " .. tostring(x)) end end)
run(6)
check(st and st.level == 1 and st.have == 40 and st.days == 1, "a new player gets the first daily gift (40 XP)")
local gui = pg:FindFirstChild("Extras")
local function btn(t) for _, o in ipairs(gui:GetDescendants()) do if o:IsA("TextButton") and (o.Text == t or (o:FindFirstChildOfClass("TextLabel") and o:FindFirstChildOfClass("TextLabel").Text == t)) then return o end end return nil end
local function press(t) local o = btn(t) check(o ~= nil, "button: " .. t) if o then M.fire(o.Activated) end run(0.3) end
local H = VIEW[2] - 58
local function box(o) -- where it really is on the screen
	local p, s, a = o.Position, o.Size, o.AnchorPoint local up = o.Parent
	local x0, y0, w0, h0 = 0, 0, VIEW[1], H
	if up and not up:IsA("ScreenGui") then x0, y0, w0, h0 = box(up) end
	local w, h = s.X.Scale * w0 + s.X.Offset, s.Y.Scale * h0 + s.Y.Offset
	local x, y = x0 + p.X.Scale * w0 + p.X.Offset - (a and a.X or 0) * w, y0 + p.Y.Scale * h0 + p.Y.Offset - (a and a.Y or 0) * h
	local grid, list = up and up:FindFirstChildOfClass("UIGridLayout"), up and up:FindFirstChildOfClass("UIListLayout")
	if grid or list then
		local n = 0 for _, k in ipairs(up:GetChildren()) do if k ~= o and k:IsA("GuiObject") and (k.LayoutOrder or 0) < (o.LayoutOrder or 0) then n += 1 end end
		if grid then w, h = grid.CellSize.X.Offset, grid.CellSize.Y.Offset local cols = math.floor((w0 + grid.CellPadding.X.Offset) / (w + grid.CellPadding.X.Offset)) x, y = x0 + n % cols * (w + 6), y0 + math.floor(n / cols) * (h + 5) else x, y = x0, y0 + n * (h + list.Padding.Offset) end
	end
	return x, y, w, h
end
local all = { gui.ExtrasButton } for _, o in ipairs(old) do table.insert(all, o) end
local bad = 0
for i, o in ipairs(all) do local x, y, w, h = box(o) if x < 0 or y < 0 or x + w > VIEW[1] or y + h > H then bad += 1 print("       off the screen: " .. o.Text, x, y) end
	for k = i + 1, #all do local X, Y, W, Q = box(all[k]) if x < X + W and X < x + w and y < Y + Q and Y < y + h then bad += 1 print("       overlap: " .. o.Text .. " and " .. all[k].Text) end end end
check(bad == 0, "every button is on the screen and none overlap (" .. VIEW[1] .. "x" .. VIEW[2] .. ")")
M.fire(gui.ExtrasButton.Activated) run(0.3)
ws.CurrentCamera.CFrame = env.CFrame.lookAt(V(6, 12, 78), V(0, 6, 60))
DUMP(GAME .. "-quests")
-- do what a player does
local root = me.Character.HumanoidRootPart
for i = 1, 200 do
	root.CFrame = env.CFrame.new(math.sin(i) * 40, 8, 60)
	if GAME == "battles" then ls.Coins.Value += 5 attr("InMatch", i % 10 < 5 or nil)
	elseif GAME == "fds-game" then attr("FDRole", i % 20 < 10 and "Human" or nil) if i % 60 == 0 then ls.Wins.Value += 1 end
	else attr("Backpack", i % 10 * 12) attr("MaxDepth", i) end
	run(1.5)
end
check(st.level >= 3, "after 5 minutes of busy play: level " .. st.level)
local done = 0 for _, q in ipairs(st.q) do check(q[2] <= q[3], q[1] .. ": " .. q[2] .. " of " .. q[3]) if q[2] >= q[3] then done += 1 end end
check(done >= 1 and #said >= 2, done .. " quests done")
attr("FDRole", nil) attr("InMatch", nil)
local x0 = me:GetAttribute("XTrail")
check(x0 == 1 and me:GetAttribute("XPet") == 1, "the first trail and pet are put on by themselves")
run(0.5) check(root:FindFirstChildOfClass("Trail") and ws:FindFirstChild("ExtraPets"):FindFirstChild("ExtraPet"), "they can be seen")
DUMP(GAME .. "-world")
remote:FireServer("pet", 8) remote:FireServer("pet", 1.5) remote:FireServer("trail", -1) remote:FireServer("trail", "x") remote:FireServer("nope") run(1.5)
check(me:GetAttribute("XPet") == 1 and me:GetAttribute("XTrail") == 1, "locked ones and nonsense are refused")
if GAME == "fds-game" then attr("FDRole", "Hider") run(0.3) check(not root:FindFirstChildOfClass("Trail") and not ws.ExtraPets:FindFirstChild("ExtraPet"), "trails and pets are hidden in game modes, so they can't give you away") attr("FDRole", nil) run(0.3) end
press("TRAILS") DUMP(GAME .. "-trails") press("PETS") DUMP(GAME .. "-pets") press("TOP 10") DUMP(GAME .. "-top")
press("PETS") press("Bean") run(1.5) check(me:GetAttribute("XPet") == 0, "tapping it again takes it off")
env.task.spawn(M.closing) run(3)
local s = JSON.decode(M.disk.u1) check(s and s.xp > 100 and s.pet == 0 and s.trail == 1, "everything is saved")
print(failed == 0 and "ALL GOOD" or failed .. " FAILED")
return failed == 0

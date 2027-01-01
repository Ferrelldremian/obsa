-- Writes down what is on the screen (world, menus), in the format that cats-vs-dogs/tools/tests/view.py draws
local fmt = string.format
local function n(x) return fmt("%.3f", x == x and math.clamp(x, -1e6, 1e6) or 0) end
local function esc(s) return '"' .. tostring(s):gsub('[%c"\\]', function(c) return fmt("\\u%04x", c:byte()) end) .. '"' end
local function part(o) local f, z, c = o.CFrame, o.Size, o.Color local s = rawget(o, "p").Shape
	return fmt('["%s",[%s,%s,%s],[%s],[%s,%s,%s],[%s,%s,%s],%s,"%s"]', o:FindFirstChildOfClass("SpecialMesh") and "Ell" or o.class == "CornerWedgePart" and "Cor" or s and s.Name or "Block", n(f.P.X), n(f.P.Y), n(f.P.Z), table.concat(f.R, ","), n(z.X), n(z.Y), n(z.Z), n(c.R), n(c.G), n(c.B), n(o.Transparency), o.Material and o.Material.Name or "Plastic") end
local function cam(c) local f = c.CFrame return fmt('{"p":[%s,%s,%s],"r":[%s],"fov":%s}', n(f.P.X), n(f.P.Y), n(f.P.Z), table.concat(f.R, ","), n(c.FieldOfView or 70)) end
local function u2(v) return typeof(v) == "table" and v.X and type(v.X) == "table" and fmt("[%s,%s,%s,%s]", n(v.X.Scale), n(v.X.Offset), n(v.Y.Scale), n(v.Y.Offset)) or "[0,0,0,0]" end
local function rgb(q) return q and fmt('"rgb(%d,%d,%d)"', math.clamp(q.R, 0, 1) * 255, math.clamp(q.G, 0, 1) * 255, math.clamp(q.B, 0, 1) * 255) or "null" end
local function gui(o)
	local p = rawget(o, "p")
	if p.Visible == false or p.Enabled == false and o.class ~= "UIStroke" or o.class == "BillboardGui" then return nil end
	local kids, ts = {}, nil
	for _, c in ipairs(o:GetChildren()) do local k = gui(c) if k then table.insert(kids, k) end end
	local isText = o.class:sub(1, 4) == "Text"
	local layout = o.class:sub(1, 2) == "UI"
	local ap = p.AnchorPoint
	local vp = "null"
	if o.class == "ViewportFrame" and p.CurrentCamera then local l = {} for _, d in ipairs(o:GetDescendants()) do if d:IsA("BasePart") then table.insert(l, part(d)) end end vp = fmt('{"parts":[%s],"boards":[],"cam":%s}', table.concat(l, ","), cam(p.CurrentCamera)) end
	local bt = p.BackgroundTransparency or type(p.Transparency) == "number" and p.Transparency or 0
	local bg = p.BackgroundColor3 or (typeof(p.Color) == "Color3" and p.Color or nil)
	local mt = o:FindFirstChildOfClass("UITextSizeConstraint")
	local text = p.Text or "" if o.class == "TextBox" and text == "" then text = p.PlaceholderText or "" end
	return fmt('{"vp":%s,"c":"%s","pos":%s,"size":%s,"a":[%s,%s],"bg":%s,"bt":%s,"t":%s,"tc":%s,"tt":%s,"ts":%s,"scaled":%s,"pt":%s,"pl":%s,"xa":"%s","ya":"%s","z":%s,"order":%s,"r":%s,"th":%s,"en":%s,"s":%s,"cell":%s,"pad":%s,"auto":"%s","clip":%s,"font":"%s","wrap":%s,"max":%s,"mt":%s,"kids":[%s]}',
		vp, o.class, u2(p.Position), u2(p.Size), n(ap and ap.X or 0), n(ap and ap.Y or 0), rgb(bg), n(bt), esc(text), rgb(p.TextColor3), n(p.TextTransparency or 0), n(p.TextSize or 14), tostring(p.TextScaled == true),
		p.PaddingTop and n(p.PaddingTop.Scale) or 0, p.PaddingLeft and n(p.PaddingLeft.Scale) or 0, p.TextXAlignment and p.TextXAlignment.Name or "Center", p.TextYAlignment and p.TextYAlignment.Name or "Center", p.ZIndex or 1, p.LayoutOrder or 0,
		p.CornerRadius and n(math.max(p.CornerRadius.Offset, p.CornerRadius.Scale * 200)) or 0, n(p.Thickness or 0), tostring(p.Enabled ~= false), n(p.Scale or 1), u2(p.CellSize), type(p.Padding) == "table" and p.Padding.Offset and n(p.Padding.Offset) or 0, p.AutomaticSize and p.AutomaticSize.Name or "None",
		tostring(p.ClipsDescendants == true or o.class == "ScrollingFrame"), p.Font and p.Font.Name or "", tostring(p.TextWrapped == true), p.FillDirectionMaxCells or 0, mt and mt.MaxTextSize or 100, table.concat(kids, ","))
end
local me = HOLD().ME
function SHOT(name)
	local c = workspace.CurrentCamera
	local r = me.Character and me.Character:FindFirstChild("HumanoidRootPart")
	local kind = rawget(c, "p").CameraType
	if r and not (type(kind) == "table" and kind.Name == "Scriptable") then local a = r.CFrame c.CFrame = CFrame.lookAt((a * CFrame.new(0, 7, 15)).Position, a.Position + Vector3.new(0, 2, 0)) end
	local P, at = {}, c.CFrame.P
	for _, o in ipairs(workspace:GetDescendants()) do if o:IsA("BasePart") and o.Transparency < 1 and ((o.Position - at).Magnitude < 420 or o.Size.Magnitude > 300) then table.insert(P, part(o)) end end
	local L = {}
	local s = table.clone(me.PlayerGui:GetChildren()) table.sort(s, function(a, b) return (a.DisplayOrder or 0) < (b.DisplayOrder or 0) end)
	for _, g in ipairs(s) do local k = g.class == "ScreenGui" and gui(g) if k then table.insert(L, k) end end
	save(KEY .. "-" .. name, fmt('{"cam":%s,"parts":[%s],"boards":[],"gui":{"kids":[%s]}}', cam(c), table.concat(P, ","), table.concat(L, ",")))
end
local UI = require(game:GetService("ReplicatedStorage").Shared.UI)
local rng = Random.new(SEED)
local function stroll(secs) local go = 0 STEP(secs, function() local t = os.clock() if t > go then go = t + 2.5 local r, h = me.Character and me.Character:FindFirstChild("HumanoidRootPart"), me.Character and me.Character:FindFirstChild("Humanoid") if r and h then h:MoveTo(r.Position + Vector3.new(rng:NextNumber(-25, 25), 0, rng:NextNumber(-25, 25))) end end end) end
SHOT("0open") stroll(4) SHOT("1start") stroll(16) SHOT("2play") stroll(25) SHOT("3later")
for i = 1, (ALLTABS and 8 or 3) do UI.open(i) STEP(0.7) SHOT("menu" .. i) end
UI.close()
if ALLTABS then UI.on.fav() STEP(0.5) SHOT("fav")
	local K, P, r = require(game:GetService("ReplicatedStorage").Shared.Kit), require(game:GetService("ReplicatedStorage").Shared.Pets), me.Character.HumanoidRootPart
	r.CFrame = CFrame.new(0, 300, 0) for i = #P - 2, #P do K.static(P[i].art, CFrame.new((i - #P + 1) * 4, 304, 6) * CFrame.Angles(0, math.pi + 0.5, 0), 1, workspace, false) end me.PlayerGui.Main.Enabled = false STEP(0.1) SHOT("newpets")
end

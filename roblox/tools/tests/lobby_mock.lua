-- A stricter stand-in for Roblox, for running the lobby: instances only accept properties that exist on the real
-- class (so a typo fails here instead of in the game), and parts keep their size and position so the layout can be checked.
table.find = table.find or function(t, v) for i, x in ipairs(t) do if x == v then return i end end return nil end
math.clamp = math.clamp or function(x, a, b) return math.max(a, math.min(b, x)) end
math.round = math.round or function(x) return math.floor(x + 0.5) end
local V = {}
V.__index = function(v, k)
	if k == "Magnitude" then return math.sqrt(v.X * v.X + v.Y * v.Y + v.Z * v.Z) end
	if k == "Unit" then local m = math.sqrt(v.X * v.X + v.Y * v.Y + v.Z * v.Z) assert(m > 0, "Unit of a zero vector") return setmetatable({ X = v.X / m, Y = v.Y / m, Z = v.Z / m }, V) end
	return rawget(V, k)
end
local function isV(x) return getmetatable(x) == V end
function V.new(x, y, z) assert(type(x or 0) == "number" and type(y or 0) == "number" and type(z or 0) == "number", "Vector3.new needs numbers") return setmetatable({ X = x or 0, Y = y or 0, Z = z or 0 }, V) end
V.__add = function(a, b) assert(isV(a) and isV(b), "Vector3 + non-vector") return V.new(a.X + b.X, a.Y + b.Y, a.Z + b.Z) end
V.__sub = function(a, b) assert(isV(a) and isV(b), "Vector3 - non-vector") return V.new(a.X - b.X, a.Y - b.Y, a.Z - b.Z) end
V.__unm = function(a) return V.new(-a.X, -a.Y, -a.Z) end
V.__mul = function(a, b) if type(a) == "number" then return V.new(a * b.X, a * b.Y, a * b.Z) elseif type(b) == "number" then return V.new(a.X * b, a.Y * b, a.Z * b) end return V.new(a.X * b.X, a.Y * b.Y, a.Z * b.Z) end
V.__div = function(a, b) assert(type(b) == "number") return V.new(a.X / b, a.Y / b, a.Z / b) end
V.__eq = function(a, b) return a.X == b.X and a.Y == b.Y and a.Z == b.Z end
Vector3 = { new = V.new, zero = V.new() }
Vector2 = { new = function(x, y) assert(type(x) == "number" and type(y) == "number") return { X = x, Y = y, _t = "Vector2" } end }
local C3 = {} C3.__index = C3
local function c3(r, g, b) assert(type(r) == "number" and type(g) == "number" and type(b) == "number", "Color3 needs numbers") return setmetatable({ R = r, G = g, B = b }, C3) end
function C3.Lerp(a, b, t) assert(getmetatable(b) == C3 and type(t) == "number", "Color3:Lerp") return c3(a.R + (b.R - a.R) * t, a.G + (b.G - a.G) * t, a.B + (b.B - a.B) * t) end
local function isC(x) return getmetatable(x) == C3 end
Color3 = { fromRGB = function(r, g, b) return c3(r / 255, g / 255, b / 255) end, new = function(r, g, b) return c3(r or 0, g or 0, b or 0) end }
local CF = {} CF.__index = CF
local function isCF(x) return getmetatable(x) == CF end
local function cf(pos, rot) return setmetatable({ Position = pos or V.new(), rot = rot or false, LookVector = V.new(0, 0, -1) }, CF) end
CF.__mul = function(a, b) if isV(b) then return a.Position + b end assert(isCF(a) and isCF(b), "CFrame * non-CFrame") return cf(a.Position + b.Position, a.rot or b.rot) end
CF.__add = function(a, b) assert(isCF(a) and isV(b), "CFrame + non-vector") return cf(a.Position + b, a.rot) end
CFrame = {
	new = function(x, y, z) if isV(x) then return cf(x) end return cf(V.new(x, y, z)) end,
	Angles = function(x, y, z) assert(type(x) == "number" and type(y) == "number" and type(z) == "number") return cf(V.new(), true) end,
	lookAt = function(p, at) assert(isV(p) and isV(at), "CFrame.lookAt needs two vectors") assert((at - p).Magnitude > 0.01, "CFrame.lookAt at itself") local c = cf(p, true) c.facing = (at - p).Unit return c end,
}
UDim2 = { fromScale = function(x, y) assert(type(x) == "number" and type(y) == "number") return { _t = "UDim2" } end, fromOffset = function(x, y) assert(type(x) == "number" and type(y) == "number") return { _t = "UDim2" } end, new = function() return { _t = "UDim2" } end }
UDim = { new = function(s, o) assert(type(s) == "number" and type(o) == "number") return { _t = "UDim" } end }
NumberRange = { new = function(a, b) assert(type(a) == "number") return { _t = "NumberRange" } end }
NumberSequenceKeypoint = { new = function(t, v) assert(type(t) == "number" and type(v) == "number") return { _t = "NSK" } end }
NumberSequence = { new = function(a) assert(type(a) == "number" or type(a) == "table") return { _t = "NumberSequence" } end }
ColorSequence = { new = function(a) assert(isC(a), "ColorSequence.new needs a Color3") return { _t = "ColorSequence" } end }
TweenInfo = { new = function() return { _t = "TweenInfo" } end }
Enum = setmetatable({}, { __index = function(t, k) local e = setmetatable({}, { __index = function(_, k2) return k .. "." .. k2 end }) rawset(t, k, e) return e end })
Random = { new = function(seed) local st = seed or 1 local function nx() st = (st * 1103515245 + 12345) % 2147483648 return st / 2147483648 end
	return { NextNumber = function() return nx() end, NextInteger = function(_, a, b) assert(a <= b) return a + math.floor(nx() * (b - a + 1)) end } end }

-- property name -> expected kind, per class
local vec, col, num, bool, str, any = "vec", "col", "num", "bool", "str", "any"
local gui = { Size = "UDim2", Position = "UDim2", BackgroundTransparency = num, BackgroundColor3 = col, BorderSizePixel = num, Name = str }
local CLASS = {
	Part = { Name = str, Size = vec, Position = vec, Orientation = vec, CFrame = "cf", Color = col, Material = str, Transparency = num, Reflectance = num, CanCollide = bool, CanQuery = bool, CanTouch = bool, CastShadow = bool, Anchored = bool, Shape = str, TopSurface = str, BottomSurface = str, Massless = bool, AssemblyLinearVelocity = vec },
	Folder = { Name = str }, Model = { Name = str, PrimaryPart = any }, Workspace = {},
	PointLight = { Color = col, Range = num, Brightness = num, Shadows = bool, Name = str },
	SpotLight = { Color = col, Range = num, Brightness = num, Shadows = bool, Face = str, Angle = num },
	Fire = { Size = num, Heat = num, Color = col },
	ParticleEmitter = { Texture = str, Rate = num, Lifetime = "NumberRange", Speed = "NumberRange", SpreadAngle = "Vector2", Rotation = "NumberRange", RotSpeed = "NumberRange", Size = "NumberSequence", Transparency = "NumberSequence", Color = "ColorSequence", LightInfluence = num, LightEmission = num, EmissionDirection = str, Acceleration = vec },
	BillboardGui = { Name = str, Size = "UDim2", StudsOffset = vec, MaxDistance = num, LightInfluence = num, AlwaysOnTop = bool, Adornee = any },
	SurfaceGui = { Face = str, SizingMode = str, PixelsPerStud = num, LightInfluence = num },
	TextLabel = { Size = "UDim2", BackgroundTransparency = num, BackgroundColor3 = col, BorderSizePixel = num, Text = str, TextColor3 = col, TextStrokeTransparency = num, TextScaled = bool, TextWrapped = bool, Font = str, RichText = bool },
	ProximityPrompt = { Name = str, ActionText = str, ObjectText = str, HoldDuration = num, MaxActivationDistance = num, RequiresLineOfSight = bool },
	Sound = { SoundId = str, Volume = num, PlaybackSpeed = num, RollOffMaxDistance = num, Looped = bool },
	UICorner = { CornerRadius = "UDim" }, UIPadding = { PaddingLeft = "UDim", PaddingRight = "UDim", PaddingTop = "UDim", PaddingBottom = "UDim" },
	UIStroke = { ApplyStrokeMode = str, Color = col, Thickness = num },
	HumanoidDescription = { HeadColor = col, LeftArmColor = col, RightArmColor = col, TorsoColor = col, LeftLegColor = col, RightLegColor = col, HeightScale = num, WidthScale = num },
	Humanoid = { DisplayName = str, NameDisplayDistance = num, HealthDisplayType = str, WalkSpeed = num, HipHeight = num },
	Animator = {}, Animation = { AnimationId = str }, WeldConstraint = { Part0 = any, Part1 = any }, Script = { Name = str },
}
local function kindOk(kind, v)
	if kind == any then return true end
	if kind == vec then return isV(v) elseif kind == col then return isC(v) elseif kind == "cf" then return isCF(v) end
	if kind == num then return type(v) == "number" elseif kind == bool then return type(v) == "boolean" elseif kind == str then return type(v) == "string" end
	return type(v) == "table" and v._t == kind
end
ALL = {}
SAID = {}
local I = {}
local function shift(inst, d)
	for _, c in ipairs(inst:GetDescendants()) do
		if c.ClassName == "Part" then local p = rawget(c, "_p") p.Position = p.Position + d end
	end
end
local M = {}
function M.FindFirstChild(self, name) for _, c in ipairs(rawget(self, "_kids")) do if c.Name == name then return c end end return nil end
function M.FindFirstChildOfClass(self, class) for _, c in ipairs(rawget(self, "_kids")) do if c.ClassName == class then return c end end return nil end
function M.WaitForChild(self, name) return assert(M.FindFirstChild(self, name), "WaitForChild: no " .. name) end
function M.GetChildren(self) local o = {} for _, c in ipairs(rawget(self, "_kids")) do o[#o + 1] = c end return o end
function M.GetDescendants(self) local o = {} local function walk(x) for _, c in ipairs(rawget(x, "_kids")) do o[#o + 1] = c walk(c) end end walk(self) return o end
function M.IsA(self, class) return self.ClassName == class or (class == "BasePart" and self.ClassName == "Part") or (class == "GuiObject" and self.ClassName == "TextLabel") end
function M.Destroy(self) self.Parent = nil rawset(self, "_dead", true) end
function M.SetAttribute(self, k, v) rawget(self, "_attr")[k] = v end
function M.GetAttribute(self, k) return rawget(self, "_attr")[k] end
-- models
function M.GetPivot(self) local pp = self.PrimaryPart or self:FindFirstChildOfClass("Part") return CFrame.new(pp.Position) end
function M.PivotTo(self, c) assert(isCF(c), "PivotTo needs a CFrame") local pp = self.PrimaryPart or self:FindFirstChildOfClass("Part") rawset(self, "_facing", c.facing or rawget(self, "_facing")) shift(self, c.Position - pp.Position) end
function M.GetBoundingBox(self)
	local lo, hi
	for _, c in ipairs(self:GetDescendants()) do
		if c.ClassName == "Part" then
			local p, s = c.Position, c.Size
			lo = lo and V.new(math.min(lo.X, p.X - s.X / 2), math.min(lo.Y, p.Y - s.Y / 2), math.min(lo.Z, p.Z - s.Z / 2)) or p - s / 2
			hi = hi and V.new(math.max(hi.X, p.X + s.X / 2), math.max(hi.Y, p.Y + s.Y / 2), math.max(hi.Z, p.Z + s.Z / 2)) or p + s / 2
		end
	end
	return CFrame.new((lo + hi) / 2), hi - lo
end
-- humanoids, animators, emitters, sounds
function M.MoveTo(self, goal) assert(self.ClassName == "Humanoid" and isV(goal), "MoveTo needs a Vector3") rawset(self, "_goal", goal) end
function M.LoadAnimation(self, a) assert(self.ClassName == "Animator" and a.ClassName == "Animation") return { IsPlaying = false, Looped = false, Play = function(t) t.IsPlaying = true PLAYED = (PLAYED or 0) + 1 end, Stop = function(t) t.IsPlaying = false end } end
function M.Emit(self, n) assert(self.ClassName == "ParticleEmitter" and type(n) == "number") EMITS = (EMITS or 0) + 1 end
function M.Play(self) assert(self.ClassName == "Sound") CLANGS = (CLANGS or 0) + 1 end
I.__index = function(self, k)
	if M[k] then return M[k] end
	local p = rawget(self, "_p")
	if p[k] ~= nil then return p[k] end
	if k == "Parent" then return rawget(self, "_parent") end
	local cls = rawget(self, "ClassName")
	if k == "CFrame" and cls == "Part" then return CFrame.new(p.Position) end
	if CLASS[cls][k] ~= nil or k == "Name" then return nil end
	error("read of unknown property " .. cls .. "." .. tostring(k), 2)
end
I.__newindex = function(self, k, v)
	local cls = rawget(self, "ClassName")
	if k == "Parent" then
		local old = rawget(self, "_parent")
		if old then local kids = rawget(old, "_kids") for i, c in ipairs(kids) do if c == self then table.remove(kids, i) break end end end
		rawset(self, "_parent", v)
		if v then assert(type(v) == "table" and rawget(v, "_kids"), "Parent must be an instance") table.insert(rawget(v, "_kids"), self) end
		return
	end
	local kind = CLASS[cls][k]
	if kind == nil then error("unknown property " .. cls .. "." .. tostring(k), 2) end
	if not kindOk(kind, v) then error("wrong value for " .. cls .. "." .. k .. " (wanted " .. kind .. ", got " .. type(v) .. ")", 2) end
	local p = rawget(self, "_p")
	if cls == "Part" and k == "CFrame" then
		local was = p.Position
		p.Position = v.Position p.rot = v.rot
		-- an anchored root being turned or moved carries the rest of its model
		return
	end
	p[k] = v
end
local function inst(class)
	assert(CLASS[class], "unknown class " .. tostring(class))
	local o = setmetatable({ ClassName = class, _p = {}, _kids = {}, _attr = {} }, I)
	local p = rawget(o, "_p")
	p.Name = class
	if class == "Part" then p.Size = V.new(4, 1, 2) p.Position = V.new() p.CanCollide = true p.Transparency = 0 p.Anchored = false p.AssemblyLinearVelocity = V.new() end
	if class == "Humanoid" then p.WalkSpeed = 16 p.HipHeight = 2 end
	if class == "TextLabel" then p.Text = "" end
	table.insert(ALL, o)
	return o
end
Instance = { new = inst }
workspace = inst("Workspace")
DELAYED = {}
task = { delay = function(t, f) table.insert(DELAYED, { at = (CLOCK or 0) + t, f = f }) end, spawn = function(f, ...) return f(...) end, defer = function(f, ...) return f(...) end, wait = function() end }
CLOCK = 100
os.clock = function() return CLOCK end
DEBRIS = {}
PLAYERS = {}
FAIL_AVATAR = {}
AVATARS = 0
local function avatar()
	local m = inst("Model")
	local function bp(name, sx, sy, sz, x, y, z) local p = inst("Part") p.Name = name p.Size = V.new(sx, sy, sz) p.Position = V.new(x, y, z) p.Parent = m return p end
	local root = bp("HumanoidRootPart", 2, 2, 1, 0, 3, 0)
	bp("Head", 1.2, 1.2, 1.2, 0, 4.6, 0) bp("UpperTorso", 2, 1.6, 1, 0, 3.4, 0) bp("LowerTorso", 2, 0.4, 1, 0, 2.2, 0)
	bp("RightHand", 0.8, 0.3, 0.8, 1.5, 2.1, 0) bp("LeftHand", 0.8, 0.3, 0.8, -1.5, 2.1, 0) bp("LeftFoot", 1, 0.3, 1, -0.5, 0.15, 0) bp("RightFoot", 1, 0.3, 1, 0.5, 0.15, 0)
	m.PrimaryPart = root
	inst("Humanoid").Parent = m
	local a = inst("Script") a.Name = "Animate" a.Parent = m
	return m
end
local services = {
	CollectionService = { AddTag = function(_, i, tag) assert(type(tag) == "string" and rawget(i, "_kids")) end },
	Debris = { AddItem = function(_, i, t) assert(type(t) == "number") table.insert(DEBRIS, { at = CLOCK + t, i = i }) end },
	TweenService = { Create = function(_, i, info, props) assert(info._t == "TweenInfo") return { Play = function() for k, v in pairs(props) do i[k] = v end end } end },
	Players = {
		GetPlayers = function() return PLAYERS end,
		FindFirstChild = function() return nil end,
		CreateHumanoidModelFromDescription = function(_, desc, rig)
			assert(desc.ClassName == "HumanoidDescription" and rig == "HumanoidRigType.R15")
			AVATARS = AVATARS + 1
			if FAIL_AVATAR[AVATARS] then error("avatar service unavailable") end
			return avatar()
		end,
	},
}
game = { GetService = function(_, name) return assert(services[name], "no service " .. name) end }
MODULES = {}
script = { Parent = { WaitForChild = function(_, n) return { _module = n } end } }
require = function(m) return assert(MODULES[m._module], "module " .. tostring(m._module) .. " not loaded") end
string.split = string.split or function(s, sep) local o = {} for piece in string.gmatch(s, "([^" .. sep .. "]+)") do o[#o + 1] = piece end return o end

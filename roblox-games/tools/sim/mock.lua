__rt = type
local rtypeof = typeof
typeof = function(v) if __rt(v) == "table" then if rawget(v, "vec") then return "Vector3" elseif rawget(v, "cfr") then return "CFrame" elseif rawget(v, "col") then return "Color3" elseif rawget(v, "inst") then return "Instance" elseif rawget(v, "EnumType") then return "EnumItem" end end return rtypeof(v) end
local rtype = type
type = function(v) local t = rtype(v) if t == "table" then if rawget(v, "vec") then return "vector" elseif rawget(v, "cfr") or rawget(v, "col") or rawget(v, "inst") or rawget(v, "EnumType") or rawget(v, "v2") then return "userdata" end end return t end
local realclock, unknown = os.clock, {}
local T, errors, seenErr = 0, {}, {}
local function note(e) e = tostring(e):gsub("%s+$", "") if not seenErr[e] then seenErr[e] = 0 table.insert(errors, e) end seenErr[e] += 1 end
---------------- numbers
local VM = {} local V3
local function v3(x, y, z) return setmetatable({ X = x or 0, Y = y or 0, Z = z or 0, vec = true }, VM) end
local function isV(a) return rtype(a) == "table" and rawget(a, "vec") end
local vf = {}
VM.__index = function(s, k) if k == "Magnitude" then return math.sqrt(s.X * s.X + s.Y * s.Y + s.Z * s.Z) elseif k == "Unit" then local m = s.Magnitude return v3(s.X / m, s.Y / m, s.Z / m) end if vf[k] then return vf[k] end error("Vector3 has no " .. tostring(k), 2) end
VM.__add = function(a, b) if not isV(a) or not isV(b) then error("bad Vector3 add", 2) end return v3(a.X + b.X, a.Y + b.Y, a.Z + b.Z) end
VM.__sub = function(a, b) if not isV(a) or not isV(b) then error("bad Vector3 sub", 2) end return v3(a.X - b.X, a.Y - b.Y, a.Z - b.Z) end
VM.__mul = function(a, b) if rtype(a) == "number" then return v3(a * b.X, a * b.Y, a * b.Z) elseif rtype(b) == "number" then return v3(a.X * b, a.Y * b, a.Z * b) elseif isV(b) then return v3(a.X * b.X, a.Y * b.Y, a.Z * b.Z) end error("bad Vector3 mul", 2) end
VM.__div = function(a, b) if rtype(b) == "number" then return v3(a.X / b, a.Y / b, a.Z / b) end return v3(a.X / b.X, a.Y / b.Y, a.Z / b.Z) end
VM.__unm = function(a) return v3(-a.X, -a.Y, -a.Z) end
VM.__eq = function(a, b) return a.X == b.X and a.Y == b.Y and a.Z == b.Z end
VM.__tostring = function(a) return ("%.2f, %.2f, %.2f"):format(a.X, a.Y, a.Z) end
function vf.Lerp(a, b, k) return v3(a.X + (b.X - a.X) * k, a.Y + (b.Y - a.Y) * k, a.Z + (b.Z - a.Z) * k) end
function vf.Dot(a, b) return a.X * b.X + a.Y * b.Y + a.Z * b.Z end
function vf.Cross(a, b) return v3(a.Y * b.Z - a.Z * b.Y, a.Z * b.X - a.X * b.Z, a.X * b.Y - a.Y * b.X) end
Vector3 = { new = v3, zero = v3(), one = v3(1, 1, 1), xAxis = v3(1, 0, 0), yAxis = v3(0, 1, 0), zAxis = v3(0, 0, 1) }
local CM, cfm = {}, {}
local function cf(p, r) return setmetatable({ P = p, R = r, cfr = true }, CM) end
local ID = { 1, 0, 0, 0, 1, 0, 0, 0, 1 }
local function mm(a, b) local o = {} for i = 0, 2 do for j = 1, 3 do o[i * 3 + j] = a[i * 3 + 1] * b[j] + a[i * 3 + 2] * b[3 + j] + a[i * 3 + 3] * b[6 + j] end end return o end
local function mv(a, v) return v3(a[1] * v.X + a[2] * v.Y + a[3] * v.Z, a[4] * v.X + a[5] * v.Y + a[6] * v.Z, a[7] * v.X + a[8] * v.Y + a[9] * v.Z) end
local function tr(a) return { a[1], a[4], a[7], a[2], a[5], a[8], a[3], a[6], a[9] } end
CM.__index = function(s, k) local r = s.R
	if k == "Position" or k == "p" then return s.P elseif k == "X" or k == "Y" or k == "Z" then return s.P[k] elseif k == "LookVector" then return v3(-r[3], -r[6], -r[9]) elseif k == "RightVector" then return v3(r[1], r[4], r[7]) elseif k == "UpVector" then return v3(r[2], r[5], r[8]) elseif k == "Rotation" then return cf(v3(), r) end
	if cfm[k] then return cfm[k] end error("CFrame has no " .. tostring(k), 2) end
CM.__mul = function(a, b) if isV(b) then return mv(a.R, b) + a.P elseif rtype(b) == "table" and rawget(b, "cfr") then return cf(mv(a.R, b.P) + a.P, mm(a.R, b.R)) end error("bad CFrame mul", 2) end
CM.__add = function(a, b) if not isV(b) then error("bad CFrame add", 2) end return cf(a.P + b, a.R) end
CM.__sub = function(a, b) return cf(a.P - b, a.R) end
CM.__tostring = function(a) return tostring(a.P) end
function cfm.Inverse(a) local t = tr(a.R) return cf(-mv(t, a.P), t) end
function cfm.ToObjectSpace(a, b) return a:Inverse() * b end
function cfm.PointToObjectSpace(a, b) return a:Inverse() * b end
function cfm.PointToWorldSpace(a, b) return a * b end
function cfm.VectorToWorldSpace(a, b) return mv(a.R, b) end
function cfm.VectorToObjectSpace(a, b) return mv(tr(a.R), b) end
function cfm.ToEulerAnglesYXZ(a) return math.asin(math.clamp(-a.R[6], -1, 1)), math.atan2(a.R[3], a.R[9]), math.atan2(a.R[4], a.R[5]) end
function cfm.Lerp(a, b, k) if k >= 1 then return b end if k <= 0 then return a end local z = (v3(a.R[3], a.R[6], a.R[9])):Lerp(v3(b.R[3], b.R[6], b.R[9]), k) local y = (v3(a.R[2], a.R[5], a.R[8])):Lerp(v3(b.R[2], b.R[5], b.R[8]), k) z = z.Magnitude > 1e-6 and z.Unit or v3(0, 0, 1) local x = y:Cross(z) x = x.Magnitude > 1e-6 and x.Unit or v3(1, 0, 0) y = z:Cross(x) return cf(a.P:Lerp(b.P, k), { x.X, y.X, z.X, x.Y, y.Y, z.Y, x.Z, y.Z, z.Z }) end
local function ang(x, y, z) local a, b = math.cos(x), math.sin(x) local c, d = math.cos(y), math.sin(y) local e, f = math.cos(z), math.sin(z) return mm(mm({ 1, 0, 0, 0, a, -b, 0, b, a }, { c, 0, d, 0, 1, 0, -d, 0, c }), { e, -f, 0, f, e, 0, 0, 0, 1 }) end
CFrame = { new = function(x, y, z) if x == nil then return cf(v3(), ID) elseif isV(x) then if y ~= nil then return CFrame.lookAt(x, y) end return cf(x, ID) end if rtype(x) ~= "number" or rtype(y) ~= "number" or rtype(z) ~= "number" then error("CFrame.new needs 3 numbers", 2) end return cf(v3(x, y, z), ID) end,
	Angles = function(x, y, z) if rtype(x) ~= "number" or rtype(y) ~= "number" or rtype(z) ~= "number" then error("CFrame.Angles needs 3 numbers", 2) end return cf(v3(), ang(x, y, z)) end,
	lookAt = function(p, q) local z = (p - q) if z.Magnitude < 1e-6 then return cf(p, ID) end z = z.Unit local x = v3(0, 1, 0):Cross(z) x = x.Magnitude < 1e-6 and v3(1, 0, 0) or x.Unit local y = z:Cross(x) return cf(p, { x.X, y.X, z.X, x.Y, y.Y, z.Y, x.Z, y.Z, z.Z }) end, identity = cf(v3(), ID) }
CFrame.fromEulerAnglesXYZ = CFrame.Angles CFrame.fromOrientation = CFrame.Angles
local C3 = {} C3.__index = C3
local function c3(r, g, b) return setmetatable({ R = r or 0, G = g or 0, B = b or 0, col = true }, C3) end
function C3.Lerp(a, b, k) return c3(a.R + (b.R - a.R) * k, a.G + (b.G - a.G) * k, a.B + (b.B - a.B) * k) end
function C3.ToHex(a) return ("%02x%02x%02x"):format(math.clamp(math.round(a.R * 255), 0, 255), math.clamp(math.round(a.G * 255), 0, 255), math.clamp(math.round(a.B * 255), 0, 255)) end
function C3.ToHSV(a) return 0, 0, a.R end
Color3 = { new = c3, fromRGB = function(r, g, b) return c3(r / 255, g / 255, b / 255) end, fromHSV = function(h, s, v) return c3(v, v, v) end, fromHex = function(h) if rtype(h) ~= "string" then error("fromHex needs text, got " .. rtype(h), 2) end h = h:gsub("#", "") if #h ~= 6 or not h:match("^%x+$") then error("bad hex " .. h, 2) end return c3(tonumber(h:sub(1, 2), 16) / 255, tonumber(h:sub(3, 4), 16) / 255, tonumber(h:sub(5, 6), 16) / 255) end }
local function box(kind, names) local M = {} M.__index = function(s, k) if k == "Lerp" then return function(a) return a end elseif k == "Magnitude" then return math.sqrt(s.X * s.X + s.Y * s.Y) end error(kind .. " has no " .. tostring(k), 2) end M.__add = function(a, b) local o = {} for k, v in pairs(a) do o[k] = rtype(v) == "number" and v + b[k] or v end return setmetatable(o, M) end M.__sub = function(a) return a end M.__mul = function(a) return a end M.__div = function(a) return a end return function(...) local o = {} for i, n in ipairs(names) do local v = select(i, ...) if v == nil then v = 0 end o[n] = v end return setmetatable(o, M) end end
local ud = box("UDim", { "Scale", "Offset" }) UDim = { new = ud }
local ud2 = box("UDim2", { "X", "Y" })
UDim2 = { new = function(a, b, c, d) if rtype(a) == "table" then return ud2(a, b) end return ud2(ud(a, b), ud(c, d)) end, fromScale = function(a, b) if rtype(a) ~= "number" or rtype(b) ~= "number" then error("fromScale numbers", 2) end return ud2(ud(a, 0), ud(b, 0)) end, fromOffset = function(a, b) if rtype(a) ~= "number" or rtype(b) ~= "number" then error("fromOffset numbers", 2) end return ud2(ud(0, a), ud(0, b)) end }
getmetatable(UDim2.new(0, 0, 0, 0)).__add = function(a, b) return UDim2.new(a.X.Scale + b.X.Scale, a.X.Offset + b.X.Offset, a.Y.Scale + b.Y.Scale, a.Y.Offset + b.Y.Offset) end
local v2 = box("Vector2", { "X", "Y" }) Vector2 = { new = v2, zero = v2(0, 0), one = v2(1, 1) }
local function plain(...) return { args = { ... } } end
NumberRange = { new = plain } NumberSequence = { new = plain } ColorSequence = { new = plain } NumberSequenceKeypoint = { new = plain } ColorSequenceKeypoint = { new = plain } TweenInfo = { new = function(t) return { Time = t or 1 } end } RaycastParams = { new = plain } Rect = { new = plain } Region3 = { new = plain } PhysicalProperties = { new = plain } BrickColor = { new = plain } Ray = { new = plain } OverlapParams = { new = plain } Font = { new = plain, fromEnum = plain }
Random = { new = function(s) local x = math.floor((s or math.random(1, 2 ^ 30)) % 2147483647) + 1 local r = {} local function nx() x = x * 48271 % 2147483647 return x / 2147483647 end nx() function r:NextNumber(a, b) if a then if not b then error("NextNumber needs 2", 2) end return a + (b - a) * nx() end return nx() end function r:NextInteger(a, b) if rtype(a) ~= "number" or rtype(b) ~= "number" or a > b then error(("NextInteger(%s,%s)"):format(tostring(a), tostring(b)), 2) end return math.floor(a + nx() * (b - a + 1)) end function r:Shuffle(t) end function r:NextUnitVector() return v3(nx() - 0.5, nx() - 0.5, nx() - 0.5).Unit end return r end }
local enums = {}
Enum = setmetatable({}, { __index = function(_, e) local E = enums[e] if not E then E = setmetatable({ _n = e }, { __index = function(s, k) if k == "GetEnumItems" then return function() return {} end end local base = ({ KeyCode = { One = 49, Zero = 48, E = 101 }, RenderPriority = { Camera = 200 } })[e] local it = { Name = k, Value = base and base[k] or #k + string.byte(k), EnumType = e } rawset(s, k, it) return it end }) enums[e] = E end return E end })
---------------- time
local queue = {}
local function run(co, ...) local ok, w = coroutine.resume(co, ...) if not ok then note(debug.traceback(co, tostring(w))) elseif coroutine.status(co) ~= "dead" and rtype(w) == "table" and w.at then table.insert(queue, { at = w.at, co = co, from = T }) end end
task = {}
function task.spawn(f, ...) local co = rtype(f) == "thread" and f or coroutine.create(f) run(co, ...) return co end
task.defer = function(f, ...) local a = { ... } table.insert(queue, { at = T, co = coroutine.create(function() f(table.unpack(a)) end), from = T }) end
function task.delay(t, f, ...) local a, n = { ... }, select("#", ...) local co = coroutine.create(function() f(table.unpack(a, 1, n)) end) table.insert(queue, { at = T + (t or 0), co = co, from = T }) return co end
function task.wait(t) local s = T coroutine.yield({ at = T + math.max(t or 0, 0.001) }) return T - s end
function task.cancel(co) for i, q in ipairs(queue) do if q.co == co then table.remove(queue, i) break end end end
wait, spawn, delay = task.wait, task.spawn, task.delay
local ros = os
os = { clock = function() return T end, time = function(...) return (NOW or 1798120000) + math.floor(T) end, date = ros.date }
tick = function() return T end time = os.clock
local function signal(name) local s = { list = {}, n = name } function s:Connect(f) if rtype(f) ~= "function" then error("Connect needs a function", 2) end local c = { f = f, on = true, Connected = true } function c:Disconnect() c.on = false for i, x in ipairs(s.list) do if x == c then table.remove(s.list, i) break end end end table.insert(s.list, c) return c end function s:Once(f) local c c = s:Connect(function(...) c:Disconnect() f(...) end) return c end function s:Wait() local got local co = coroutine.running() local n = #s.list + 1 local c c = s:Connect(function(...) got = { ... } c:Disconnect() end) while not got do task.wait() end return table.unpack(got) end function s:Fire(...) for _, c in ipairs(table.clone(s.list)) do if c.on then task.spawn(c.f, ...) end end end return s end
---------------- things
local PARENT = { Part = "BasePart", CornerWedgePart = "BasePart", WedgePart = "BasePart", MeshPart = "BasePart", SpawnLocation = "BasePart", TrussPart = "BasePart", Seat = "BasePart", BasePart = "PVInstance", Model = "PVInstance", Workspace = "Model", TextLabel = "GuiObject", TextButton = "GuiObject", TextBox = "GuiObject", Frame = "GuiObject", ScrollingFrame = "GuiObject", ImageLabel = "GuiObject", ImageButton = "GuiObject", ViewportFrame = "GuiObject", CanvasGroup = "GuiObject", Script = "LuaSourceContainer" }
local CLASSES = {} for c in ("TeleportOptions Part CornerWedgePart WedgePart MeshPart SpawnLocation Seat TrussPart Model Folder TextLabel TextButton TextBox Frame ScrollingFrame ImageLabel ViewportFrame CanvasGroup SpecialMesh SurfaceGui BillboardGui ScreenGui UIScale UICorner UIStroke UIPadding UIGradient UIListLayout UIGridLayout UIAspectRatioConstraint UISizeConstraint UITextSizeConstraint Weld WeldConstraint Motor6D Attachment Sound ParticleEmitter PointLight SpotLight SurfaceLight Beam Trail Camera RemoteEvent RemoteFunction UnreliableRemoteEvent BindableEvent IntValue NumberValue StringValue BoolValue ObjectValue Highlight ColorCorrectionEffect BlurEffect BloomEffect SunRaysEffect Atmosphere Clouds Sky Humanoid HumanoidDescription Animation Animator ProximityPrompt ClickDetector Decal Texture Fire Smoke Sparkles Explosion Tool Accessory LinearVelocity AlignPosition AlignOrientation AngularVelocity VectorForce BodyVelocity BodyGyro ForceField Configuration LocalScript Script ModuleScript"):gmatch("%S+") do CLASSES[c] = true end
local DEF = {
	BasePart = { Size = v3(4, 1, 2), CFrame = CFrame.new(), Anchored = false, CanCollide = true, CanQuery = true, CanTouch = true, Transparency = 0, Color = c3(), Material = Enum.Material.Plastic, CastShadow = true, Massless = false, AssemblyLinearVelocity = v3(), AssemblyAngularVelocity = v3(), Reflectance = 0, LocalTransparencyModifier = 0, Shape = Enum.PartType.Block, TopSurface = 0, BottomSurface = 0, CollisionGroup = "Default", CustomPhysicalProperties = false, Neutral = true, Duration = 0, Mass = 1, AssemblyMass = 1 },
	GuiObject = { Visible = true, Position = UDim2.new(0, 0, 0, 0), Size = UDim2.new(0, 0, 0, 0), BackgroundTransparency = 0, BackgroundColor3 = c3(), Rotation = 0, ZIndex = 1, Text = "", TextColor3 = c3(), TextTransparency = 0, AbsoluteSize = v2(200, 50), AbsolutePosition = v2(100, 100), AnchorPoint = v2(0, 0), LayoutOrder = 0, CanvasPosition = v2(0, 0), CanvasSize = 0, AutomaticCanvasSize = 0, ScrollBarThickness = 0, ScrollingDirection = 0, BorderSizePixel = 0, Font = 0, TextScaled = false, TextXAlignment = 0, TextYAlignment = 0, TextWrapped = false, TextSize = 14, ClipsDescendants = false, Active = false, AutoButtonColor = true, Image = "", ImageTransparency = 0, ImageColor3 = 0, PlaceholderText = "", ClearTextOnFocus = true, CurrentCamera = false, Ambient = 0, LightColor = 0, LightDirection = 0, Selectable = true, Interactable = true, Modal = false, RichText = false, TextStrokeTransparency = 1, TextStrokeColor3 = 0, AutomaticSize = 0, FontFace = 0, MultiLine = false, TextEditable = true, PlaceholderColor3 = 0, ScrollingEnabled = true, ScrollBarImageColor3 = 0, GroupTransparency = 0, TextTruncate = 0, LineHeight = 1, SizeConstraint = 0, ScrollBarImageTransparency = 0, ElasticBehavior = 0 },
	Humanoid = { Health = 100, MaxHealth = 100, WalkSpeed = 16, JumpPower = 50, JumpHeight = 7.2, Sit = false, MoveDirection = v3(), FloorMaterial = Enum.Material.Plastic, RigType = Enum.HumanoidRigType.R15, HipHeight = 2, AutoRotate = true, PlatformStand = false, UseJumpPower = true, DisplayDistanceType = 0, CameraOffset = v3(), Jump = false, DisplayName = "", NameDisplayDistance = 100, HealthDisplayDistance = 100, HealthDisplayType = 0, AutoJumpEnabled = true, BreakJointsOnDeath = true, RequiresNeck = true, EvaluateStateMachine = true },
	Sound = { SoundId = "", Volume = 0.5, PlaybackSpeed = 1, Looped = false, Playing = false, TimeLength = 10, IsLoaded = true, TimePosition = 0, RollOffMaxDistance = 1, RollOffMinDistance = 1, RollOffMode = 0, PlaybackLoudness = 0, SoundGroup = false },
	Camera = { CFrame = CFrame.new(0, 20, 0), FieldOfView = 70, ViewportSize = v2(1280, 720), CameraType = 0, CameraSubject = false, Focus = CFrame.new() },
	IntValue = { Value = 0 }, NumberValue = { Value = 0 }, StringValue = { Value = "" }, BoolValue = { Value = false },
}
local EV = { TeleportInitFailed = 1, Activated = 1, InputBegan = 1, InputEnded = 1, InputChanged = 1, MouseEnter = 1, MouseLeave = 1, MouseButton1Down = 1, MouseButton1Up = 1, MouseButton1Click = 1, FocusLost = 1, Focused = 1, Touched = 1, TouchEnded = 1, ChildAdded = 1, ChildRemoved = 1, DescendantAdded = 1, AncestryChanged = 1, Changed = 1, OnServerEvent = 1, OnClientEvent = 1, Event = 1, Ended = 1, Died = 1, StateChanged = 1, Seated = 1, Jumping = 1, HealthChanged = 1, PlayerAdded = 1, PlayerRemoving = 1, CharacterAdded = 1, CharacterRemoving = 1, CharacterAppearanceLoaded = 1, RenderStepped = 1, Heartbeat = 1, Stepped = 1, PreRender = 1, PreSimulation = 1, PostSimulation = 1, JumpRequest = 1, TouchPinch = 1, TouchTap = 1, TouchMoved = 1, TouchStarted = 1, Triggered = 1, MouseClick = 1, Completed = 1, MoveToFinished = 1, Chatted = 1, Idled = 1, WindowFocused = 1, WindowFocusReleased = 1, TouchSwipe = 1, TouchPan = 1, LastInputTypeChanged = 1, GamepadConnected = 1, FreeFalling = 1, Running = 1, Destroying = 1, Loaded = 1, PromptGamePassPurchaseFinished = 1, PromptProductPurchaseFinished = 1, MessageReceived = 1, Close = 1 }
local IM, meth = {}, {}
local function isa(c, w) while c do if c == w then return true end c = PARENT[c] end return w == "Instance" end
local count = 0
local function make(class) count += 1 return setmetatable({ inst = true, class = class, p = { Name = class, ClassName = class }, kids = {}, ev = {}, at = {}, sig = {}, dead = false, src = false, mod = false }, IM) end
local function def(c, k) while c do local d = DEF[c] if d and d[k] ~= nil then return d[k] end c = PARENT[c] end end
IM.__index = function(s, k)
	local p = rawget(s, "p") local v = p[k] if v ~= nil then return v end
	if k == "Parent" then return nil end
	if k == "Position" and isa(s.class, "BasePart") then return s.CFrame.Position end
	if meth[k] then return meth[k] end
	if EV[k] then local e = s.ev[k] if not e then e = signal(k) s.ev[k] = e end return e end
	local d = def(s.class, k) if d ~= nil then return d end
	for _, c in ipairs(s.kids) do if c.p.Name == k then return c end end
	if k == "WorldPosition" and s.class == "Attachment" then return s.p.Parent.CFrame * (p.Position or v3()) end
	if k == "PrimaryPart" or k == "Character" or k == "Adornee" or k == "LocalPlayer" or k == "OnServerInvoke" then return nil end
	local u = s.class .. "." .. tostring(k) unknown[u] = (unknown[u] or 0) + 1
	if s.class ~= "Folder" and s.class ~= "Model" then return nil end
	error(("%s is not a valid member of %s \"%s\""):format(tostring(k), s.class, p.Name), 2)
end
local function setParent(s, to) local old = s.p.Parent if old == to then return end if s.dead and to then error("The Parent property of " .. s.p.Name .. " is locked", 3) end if old then for i, c in ipairs(old.kids) do if c == s then table.remove(old.kids, i) break end end end s.p.Parent = to if to then if rtype(to) ~= "table" or not rawget(to, "kids") then error("bad Parent", 3) end table.insert(to.kids, s) if to.ev.ChildAdded then to.ev.ChildAdded:Fire(s) end end end
IM.__newindex = function(s, k, v)
	if k == "Parent" then setParent(s, v) return end
	if isa(s.class, "BasePart") then
		if k == "CFrame" and not (rtype(v) == "table" and rawget(v, "cfr")) then error("CFrame expected for part", 2) end
		if (k == "Size" or k == "Position") and not isV(v) then error(k .. " needs Vector3", 2) end
		if k == "Position" then s.p.CFrame = cf(v, s.CFrame.R) return end
		if k == "Color" and not (rtype(v) == "table" and rawget(v, "col")) then error("Color3 expected", 2) end
	end
	if (k == "Text" or k == "Name") and rtype(v) ~= "string" and rtype(v) ~= "number" then error(k .. " needs text, got " .. rtype(v), 2) end
	if (k == "TextColor3" or k == "BackgroundColor3" or k == "TintColor") and not (rtype(v) == "table" and rawget(v, "col")) then error(k .. " needs Color3", 2) end
	if (k == "Transparency" or k == "BackgroundTransparency") and s.class ~= "ParticleEmitter" and s.class ~= "Trail" and s.class ~= "Beam" and s.class ~= "UIGradient" and rtype(v) ~= "number" then error(k .. " needs number", 2) end
	if k == "Visible" or k == "Enabled" or k == "Anchored" then if rtype(v) ~= "boolean" then error(k .. " needs true/false, got " .. rtype(v), 2) end end
	if v == nil and k ~= "Character" and k ~= "CurrentCamera" and k ~= "Adornee" and k ~= "PrimaryPart" and k ~= "OnServerInvoke" then error(k .. " set to nil", 2) end
	local old = s.p[k] s.p[k] = v if old ~= v and s.sig[k] then s.sig[k]:Fire() end
end
IM.__tostring = function(s) return s.p.Name end
function meth.GetChildren(s) return table.clone(s.kids) end
function meth.GetDescendants(s) local o = {} local function go(x) for _, c in ipairs(x.kids) do table.insert(o, c) go(c) end end go(s) return o end
function meth.FindFirstChild(s, n, deep) for _, c in ipairs(s.kids) do if c.p.Name == n then return c end end if deep then for _, c in ipairs(s:GetDescendants()) do if c.p.Name == n then return c end end end end
function meth.FindFirstChildOfClass(s, n) for _, c in ipairs(s.kids) do if c.class == n then return c end end end
function meth.FindFirstChildWhichIsA(s, n, deep) for _, c in ipairs(deep and s:GetDescendants() or s.kids) do if isa(c.class, n) then return c end end end
function meth.FindFirstAncestorOfClass(s, n) local p = s.p.Parent while p do if p.class == n then return p end p = p.p.Parent end end
function meth.FindFirstAncestorWhichIsA(s, n) local p = s.p.Parent while p do if isa(p.class, n) then return p end p = p.p.Parent end end
function meth.WaitForChild(s, n, t) local e = T + (t or 20) while T < e do local c = s:FindFirstChild(n) if c then return c end task.wait(0.05) end if not t then note("Infinite yield possible on WaitForChild " .. n .. " in " .. s.p.Name) coroutine.yield({}) end end
function meth.IsA(s, n) return isa(s.class, n) end
function meth.IsDescendantOf(s, a) local p = s.p.Parent while p do if p == a then return true end p = p.p.Parent end return false end
function meth.Destroy(s) if s.dead then return end if s.ev.Destroying then s.ev.Destroying:Fire() end for _, c in ipairs(table.clone(s.kids)) do c:Destroy() end setParent(s, nil) s.dead = true for _, e in pairs(s.ev) do e.list = {} end end
IM.__iter = function(s) return next, s.kids end
function meth.ClearAllChildren(s) for _, c in ipairs(table.clone(s.kids)) do c:Destroy() end end
function meth.Clone(s) local o = make(s.class) for k, v in pairs(s.p) do if k ~= "Parent" then o.p[k] = v end end for k, v in pairs(s.at) do o.at[k] = v end for _, c in ipairs(s.kids) do c:Clone().Parent = o end return o end
function meth.GetAttribute(s, k) return s.at[k] end
function meth.GetAttributes(s) return table.clone(s.at) end
function meth.SetAttribute(s, k, v) if rtype(v) == "table" and not (rawget(v, "vec") or rawget(v, "cfr") or rawget(v, "col")) then error("attribute " .. k .. " can't be a table", 2) end local old = s.at[k] s.at[k] = v if old ~= v then local e = s.sig["@" .. k] if e then e:Fire() end end end
function meth.GetAttributeChangedSignal(s, k) local e = s.sig["@" .. k] if not e then e = signal(k) s.sig["@" .. k] = e end return e end
function meth.GetPropertyChangedSignal(s, k) local e = s.sig[k] if not e then e = signal(k) s.sig[k] = e end return e end
function meth.GetPivot(s) if isa(s.class, "BasePart") then return s.CFrame end return s.p.WorldPivot or CFrame.new() end
function meth.PivotTo(s, c) if rtype(c) ~= "table" or not rawget(c, "cfr") then error("PivotTo needs CFrame", 2) end if c.P.X ~= c.P.X then error("PivotTo got NaN", 2) end if isa(s.class, "BasePart") then s.CFrame = c else if s.dead then return end s.p.WorldPivot = c end end
function meth.ScaleTo(s, k) if rtype(k) ~= "number" or k ~= k or k <= 0 then error("ScaleTo " .. tostring(k), 2) end end function meth.GetScale() return 1 end function meth.SetPrimaryPartCFrame(s, c) end
function meth.Play(s) s.p.Playing = true end meth.Stop = function(s) s.p.Playing = false end meth.Pause = meth.Stop meth.Resume = meth.Play meth.Emit = function() end meth.Clear = function() end
function meth.GetMass() return 1 end function meth.ApplyImpulse() end function meth.SetNetworkOwner() end function meth.GetNetworkOwner() end function meth.GetTouchingParts() return {} end
function meth.TakeDamage(s, n) s.Health = math.max(0, s.Health - n) end function meth.ChangeState() end function meth.GetState() return Enum.HumanoidStateType.Running end function meth.SetStateEnabled() end function meth.UnequipTools() end function meth.LoadAnimation() return make("Sound") end function meth.MoveTo(s, v) if s.class == "Humanoid" then s.p.goal = v end end function meth.Move() end function meth.AddAccessory() end
local function copy(v, d) if rtype(v) ~= "table" or rawget(v, "vec") or rawget(v, "cfr") or rawget(v, "col") or rawget(v, "inst") or v.EnumType then return v end if (d or 0) > 12 then error("remote table too deep") end local n, ints, max = 0, true, 0 for k in pairs(v) do n += 1 if rtype(k) ~= "number" then ints = false else max = math.max(max, k) end end local o = {} if ints and max == n then for i = 1, n do o[i] = copy(v[i], (d or 0) + 1) end else for k, x in pairs(v) do if rtype(k) == "table" then error("remote table with an object key") end o[tostring(k)] = copy(x, (d or 0) + 1) end end return o end
local function pack(...) local n = select("#", ...) local a = {} for i = 1, n do a[i] = copy((select(i, ...))) end return a, n end
local ME
function meth.FireServer(s, ...) local a, n = pack(...) task.delay(0.03, function() s.OnServerEvent:Fire(ME, table.unpack(a, 1, n)) end) end
function meth.FireClient(s, plr, ...) if plr ~= ME then return end local a, n = pack(...) task.delay(0.03, function() s.OnClientEvent:Fire(table.unpack(a, 1, n)) end) end
function meth.FireAllClients(s, ...) if ME then s:FireClient(ME, ...) end end
function meth.Fire(s, ...) s.Event:Fire(...) end
---------------- services
Instance = { new = function(c, parent) if not CLASSES[c] then error("Unable to create an Instance of type " .. tostring(c), 2) end local o = make(c) if parent then o.Parent = parent end return o end }
local services = {}
local function svc(n) local s = services[n] if not s then s = make(n) s.p.Name = n services[n] = s end return s end
game = make("DataModel") game.p.PlaceId, game.p.GameId, game.p.JobId, game.p.CreatorId, game.p.PlaceVersion = 1, 1, "x", 1, 1
function meth.GetService(_, n) return svc(n) end function meth.FindService(_, n) return svc(n) end function meth.BindToClose() end function meth.IsLoaded() return true end
PARENT.Workspace = "Model"
workspace = svc("Workspace") workspace.p.Gravity = 196.2 workspace.p.FallenPartsDestroyHeight = -400 Workspace = workspace game.p.Workspace = workspace
workspace.p.CurrentCamera = make("Camera") local terrain = make("Terrain") terrain.p.Name = "Terrain" setParent(terrain, workspace) DEF.Terrain = {}
function meth.GetServerTimeNow() return 1798120000 + T end function meth.Raycast() return nil end function meth.GetPartBoundsInRadius() return {} end function meth.GetPartBoundsInBox() return {} end function meth.BulkMoveTo() end
for _, n in ipairs({ "ReplicatedStorage", "ServerScriptService", "ServerStorage", "StarterGui", "Lighting", "SoundService", "Players", "StarterPlayer" }) do game.p[n] = svc(n) end
local lt = svc("Lighting") lt.p.ClockTime = 14 lt.p.Brightness = 2 lt.p.Ambient = c3() lt.p.OutdoorAmbient = c3() lt.p.FogEnd = 1e5 lt.p.FogColor = c3() lt.p.ExposureCompensation = 0 for _, n in ipairs({ "Atmosphere", "ColorCorrectionEffect", "BloomEffect", "SunRaysEffect" }) do Instance.new(n, lt) end
DEF.Atmosphere = { Color = c3(), Density = 0.3, Haze = 1, Decay = c3(), Glare = 0, Offset = 0 } DEF.ColorCorrectionEffect = { TintColor = c3(1, 1, 1), Brightness = 0, Saturation = 0, Contrast = 0, Enabled = true } DEF.BloomEffect = { Intensity = 1, Size = 1, Threshold = 1 } DEF.SunRaysEffect = { Intensity = 1, Spread = 1 }
DEF.PointLight = { Brightness = 1, Range = 8, Color = c3(), Enabled = true, Shadows = false } DEF.SpotLight = DEF.PointLight DEF.ParticleEmitter = { Rate = 1, Enabled = true, Color = 0, Size = 0, Speed = 0, Transparency = 0, Lifetime = 0 } DEF.UIScale = { Scale = 1 } DEF.UIStroke = { Color = c3(), Thickness = 1, Transparency = 0, Enabled = true } DEF.BillboardGui = { Enabled = true, Size = UDim2.new(0, 0, 0, 0), StudsOffset = v3(), StudsOffsetWorldSpace = v3() } DEF.ScreenGui = { Enabled = true, AbsoluteSize = v2(1280, 720) } DEF.SurfaceGui = { Enabled = true } DEF.Clouds = { Cover = 0.5, Density = 0.5 } DEF.SpecialMesh = { Scale = v3(1, 1, 1) } DEF.Highlight = { Enabled = true, FillTransparency = 0, OutlineTransparency = 0 } DEF.Beam = { Enabled = true } DEF.Trail = { Enabled = true }
DEF.BlurEffect = { Size = 0, Enabled = true } DEF.Attachment = { Position = v3(), CFrame = CFrame.new() } DEF.UIGradient = { Rotation = 0, Offset = v2(0, 0), Color = 0, Transparency = 0 }
local tcs = svc("TextChatService") local cw = make("ChatWindowConfiguration") cw.p.Name = "ChatWindowConfiguration" setParent(cw, tcs)
local binds = {}
local RSv = svc("RunService")
function meth.RegisterCollisionGroup() end function meth.CollisionGroupSetCollidable() end function meth.IsStudio() return true end function meth.IsServer() return true end function meth.IsClient() return true end function meth.IsRunning() return true end
function meth.BindToRenderStep(_, n, p, f) table.insert(binds, { n = n, p = p, f = f }) table.sort(binds, function(a, b) return a.p < b.p end) end function meth.UnbindFromRenderStep(_, n) for i, b in ipairs(binds) do if b.n == n then table.remove(binds, i) break end end end
local TSv = svc("TweenService")
function meth.Create(_, o, info, props) if rtype(o) ~= "table" or not rawget(o, "inst") then error("Tween needs an Instance", 2) end for k in pairs(props) do if o[k] == nil then note("tween of unknown property " .. o.class .. "." .. k) end end local tw = make("Sound") tw.p.Name = "Tween" tw.p.go = function() task.delay(info.Time, function() if not o.dead then for k, v in pairs(props) do o[k] = v end end tw.Completed:Fire() end) end return setmetatable({}, { __index = function(_, k) if k == "Play" then return tw.p.go elseif k == "Cancel" or k == "Pause" then return function() end end return tw.Completed end }) end
function meth.GetValue(_, k) return k end
local DS = {} local store = {} SAVES = store
-- JOIN: how the player came in. HOPS: where he was sent. HOPFAIL: pretend that Roblox refuses
HOPS = {} function meth.GetJoinData() return JOIN or {} end function meth.SetTeleportData(o, d) o.p.data = d end function meth.TeleportAsync(_, place, who, o) if HOPFAIL then error("teleport refused") end table.insert(HOPS, place) end
function meth.CanSendGameInviteAsync() return true end function meth.PromptGameInvite() INVITED = true end function meth.PromptSetFavorite(_, id) FAVED = id end
function meth.GetDataStore(_, n) return { GetAsync = function(_, k) return store[n .. k] end, SetAsync = function(_, k, v) store[n .. k] = copy(v) end, UpdateAsync = function(_, k, f) store[n .. k] = f(store[n .. k]) end } end
function meth.GetOrderedDataStore(_, n) return { GetAsync = function() end, SetAsync = function(_, k, v) if rtype(v) ~= "number" or v ~= math.floor(v) then error("ordered store needs a whole number") end store["o" .. n] = { { key = k, value = v } } end, GetSortedAsync = function() return { GetCurrentPage = function() return store["o" .. n] or {} end } end } end
local UISv = svc("UserInputService") UISv.p.TouchEnabled = true UISv.p.KeyboardEnabled = true UISv.p.MouseEnabled = true UISv.p.GamepadEnabled = false UISv.p.PreferredInput = Enum.PreferredInput.Touch UISv.p.MouseBehavior = 0 UISv.p.MouseIconEnabled = true
function meth.GetFocusedTextBox() end function meth.IsKeyDown() return false end function meth.GetMouseLocation() return v2(10, 10) end function meth.IsMouseButtonPressed() return false end function meth.GetLastInputType() return Enum.UserInputType.Touch end function meth.GetStringForKeyCode() return "E" end
function meth.SetCoreGuiEnabled() end function meth.SetCore() end function meth.GetCore() end function meth.AddItem(_, o, t) task.delay(t or 10, function() o:Destroy() end) end function meth.BindAction() end function meth.UnbindAction() end function meth.PreloadAsync() end function meth.GetGuiInset() return v2(0, 36), v2(0, 0) end
local PS = svc("Players") DEF.Players = { MaxPlayers = 8, RespawnTime = 2 }
function meth.GetPlayers() return ME and { ME } or {} end function meth.GetPlayerByUserId(_, id) if ME and id == ME.UserId then return ME end end function meth.GetPlayerFromCharacter(_, c) if ME and c == ME.Character then return ME end end function meth.GetNameFromUserIdAsync() return "Somebody" end function meth.GetUserThumbnailAsync() return "" end function meth.IsFriendsWith() return true end function meth.GetFriendsAsync() return { IsFinished = true, GetCurrentPage = function() return {} end } end function meth.GetHumanoidDescriptionFromUserId() return make("HumanoidDescription") end function meth.CreateHumanoidModelFromUserId() error("no web") end function meth.GetMouse() return make("Mouse") end function meth.Kick() end function meth.DistanceFromCharacter() return 5 end
function meth.LoadCharacter(p) SPAWN() end meth.LoadCharacterAsync = meth.LoadCharacter
local function character() local m = make("Model") m.p.Name = "Tester" for _, n in ipairs({ "HumanoidRootPart", "Head", "UpperTorso", "LowerTorso", "Torso", "RightHand", "LeftHand", "RightUpperArm", "LeftUpperArm", "RightLowerArm", "LeftLowerArm", "RightFoot", "LeftFoot", "RightUpperLeg", "LeftUpperLeg", "RightLowerLeg", "LeftLowerLeg" }) do local q = make("Part") q.p.Name = n q.p.Size = v3(2, 2, 1) q.p.CFrame = CFrame.new(0, 4, 0) setParent(q, m) end local h = make("Humanoid") h.p.Name = "Humanoid" setParent(h, m) local a = make("Animator") a.p.Name = "Animator" setParent(a, h) m.p.PrimaryPart = m.HumanoidRootPart return m end
function SPAWN() local old = ME.Character if old then old:Destroy() end local c = character() ME.Character = c setParent(c, workspace) local h, r = c.Humanoid, c.HumanoidRootPart for _, s in ipairs(workspace:GetDescendants()) do if s.class == "SpawnLocation" then r.CFrame = s.CFrame + v3(0, 3, 0) end end ME.CharacterAdded:Fire(c) end
local CONTROLS = { x = 0 }
local MODS = {}
function require(m) if rtype(m) ~= "table" or not rawget(m, "inst") then error("require needs a ModuleScript", 2) end if not m.mod then if not m.src then error("nothing to require in " .. m.p.Name, 2) end m.mod = m.src(m) end return m.mod end
printed = {} print = function(...) table.insert(printed, table.concat({ ... }, " ")) end warn = print
local function module(parent, name, f, class) local m = make(class or "ModuleScript") m.p.Name = name m.src = f or false setParent(m, parent) return m end
function HOLD() return { ME = ME, CONTROLS = CONTROLS } end
function BEGIN(mods, main, client) -- start the server, then a player, then his screen
	local rs = svc("ReplicatedStorage") local sh = make("Folder") sh.p.Name = "Shared" setParent(sh, rs)
	for n, f in pairs(mods) do if n ~= "Base" then module(sh, n, f) end end
	local sf = make("Folder") sf.p.Name = "Server" setParent(sf, svc("ServerScriptService"))
	module(sf, "Base", mods.Base)
	local ms = module(sf, "Main", nil, "Script") task.spawn(main, ms)
	STEP(1)
	ME = make("Player") ME.p.Name, ME.p.DisplayName, ME.p.UserId, ME.p.AccountAge = "Tester", "Tester", 12345, 10 DEF.Player = { CameraMaxZoomDistance = 60, CameraMinZoomDistance = 0.5, CameraMode = 0, Team = false, RespawnLocation = false }
	setParent(ME, PS) local pg = make("PlayerGui") pg.p.Name = "PlayerGui" setParent(pg, ME)
	local ps = make("Folder") ps.p.Name = "PlayerScripts" setParent(ps, ME) module(ps, "PlayerModule", function() return { GetControls = function() return { GetMoveVector = function() return v3(CONTROLS.x, 0, 0) end, Enable = function() end, Disable = function() end } end } end)
	PS.p.LocalPlayer = ME
	local cs = module(ps, "Client", nil, "LocalScript") task.spawn(client, cs)
	SPAWN() PS.PlayerAdded:Fire(ME)
	STEP(3)
end
function STEP(secs, each)
	local e = T + secs
	while T < e do
		local dt = 1 / 30 T += dt
		local due, rest = {}, {}
		for _, q in ipairs(queue) do if q.at <= T then table.insert(due, q) else table.insert(rest, q) end end
		queue = rest table.sort(due, function(a, b) return a.at < b.at end)
		for _, q in ipairs(due) do run(q.co, T - q.from) end
		if ME and ME.Character then local r, h = ME.Character:FindFirstChild("HumanoidRootPart"), ME.Character:FindFirstChild("Humanoid") if h and h.Health <= 0 and not h.p.gone then h.p.gone = true h.Died:Fire() task.delay(2, SPAWN) end if r and h and h.p.goal and not r.Anchored then local v = (h.p.goal - r.Position) * v3(1, 0, 1) local s = h.WalkSpeed * dt if v.Magnitude > s then h.p.MoveDirection = v.Unit r.CFrame = CFrame.lookAt(r.Position + v.Unit * s, r.Position + v.Unit * (s + 1)) else h.p.MoveDirection = v3() h.p.goal = nil end end end
		if ME then for _, b in ipairs(table.clone(binds)) do task.spawn(b.f, dt) end RSv.RenderStepped:Fire(dt) RSv.PreRender:Fire(dt) end
		RSv.Stepped:Fire(T, dt) RSv.Heartbeat:Fire(dt)
		if each then each(dt) end
	end
end
function MONKEY(rng) -- press something at random, as a child would
	local l = {} for _, o in ipairs(ME.PlayerGui:GetDescendants()) do if o.class == "TextButton" then local v, p = true, o while p and p.class ~= "ScreenGui" do if p.Visible == false then v = false break end p = p.p.Parent end if v then table.insert(l, o) end end end
	if #l == 0 then return end
	local o = l[rng:NextInteger(1, #l)]
	local i = { UserInputType = Enum.UserInputType.Touch, KeyCode = Enum.KeyCode.Unknown, Position = v3(5, 5, 0), UserInputState = Enum.UserInputState.Begin }
	o.Activated:Fire(i, 1) o.InputBegan:Fire(i) UISv.InputBegan:Fire(i, true) task.delay(0.2, function() o.InputEnded:Fire(i) UISv.InputEnded:Fire(i, true) end)
	if rng:NextNumber() < 0.3 then local k = ({ "E", "F", "One", "Two", "Zero", "Space", "Q", "R" })[rng:NextInteger(1, 8)] UISv.InputBegan:Fire({ UserInputType = Enum.UserInputType.Keyboard, KeyCode = Enum.KeyCode[k] }, false) end
	if rng:NextNumber() < 0.2 then UISv.JumpRequest:Fire() end
end
function REPORT() local o = {} table.insert(o, ("  %.0f s played, %d things made, %d errors"):format(T, count, #errors)) for i, e in ipairs(errors) do if i <= 6 then table.insert(o, "  x" .. seenErr[e] .. " " .. e:sub(1, 700)) end end local u = {} for k, n in pairs(unknown) do table.insert(u, k .. "=" .. n) end table.sort(u) if #u > 0 then table.insert(o, "  unknown reads: " .. table.concat(u, " "):sub(1, 700)) end if #printed > 0 then table.insert(o, "  printed: " .. table.concat(printed, " | "):sub(1, 400)) end return table.concat(o, "\n") end

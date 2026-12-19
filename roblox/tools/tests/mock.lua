-- a tiny stand-in for the parts of Roblox these modules touch, so their logic can run in a plain Lua VM
table.find = table.find or function(t, v) for i, x in ipairs(t) do if x == v then return i end end return nil end
table.clone = table.clone or function(t) local o = {} for k, v in pairs(t) do o[k] = v end return o end
math.clamp = math.clamp or function(x, a, b) return math.max(a, math.min(b, x)) end
math.round = math.round or function(x) return math.floor(x + 0.5) end
local V = {} V.__index = function(v, k)
	if k == "Magnitude" then return math.sqrt(v.X * v.X + v.Y * v.Y + v.Z * v.Z) end
	if k == "Unit" then local m = math.sqrt(v.X * v.X + v.Y * v.Y + v.Z * v.Z) return setmetatable({ X = v.X / m, Y = v.Y / m, Z = v.Z / m }, V) end
	return rawget(V, k) end
function V.new(x, y, z) return setmetatable({ X = x or 0, Y = y or 0, Z = z or 0 }, V) end
V.__add = function(a, b) return V.new(a.X + b.X, a.Y + b.Y, a.Z + b.Z) end
V.__sub = function(a, b) return V.new(a.X - b.X, a.Y - b.Y, a.Z - b.Z) end
V.__unm = function(a) return V.new(-a.X, -a.Y, -a.Z) end
V.__mul = function(a, b) if type(a) == "number" then return V.new(a * b.X, a * b.Y, a * b.Z) elseif type(b) == "number" then return V.new(a.X * b, a.Y * b, a.Z * b) end return V.new(a.X * b.X, a.Y * b.Y, a.Z * b.Z) end
V.__eq = function(a, b) return a.X == b.X and a.Y == b.Y and a.Z == b.Z end
function V.Dot(a, b) return a.X * b.X + a.Y * b.Y + a.Z * b.Z end
Vector3 = { new = V.new, yAxis = V.new(0, 1, 0), zero = V.new(0, 0, 0) }
local CF = {} CF.__index = CF
CF.__mul = function(a, b) if getmetatable(b) == V then return b end return a end   -- rotations are ignored: directions pass through unchanged
local function cf(pos) return setmetatable({ Position = pos or V.new(), LookVector = V.new(0, 0, -1) }, CF) end
CFrame = { new = cf, Angles = function() return cf() end, lookAt = function(p) return cf(p) end, fromAxisAngle = function() return cf() end }
Color3 = { fromRGB = function(r, g, b) return { R = r / 255, G = g / 255, B = b / 255 } end, new = function(r, g, b) return { R = r, G = g, B = b } end }
Enum = setmetatable({}, { __index = function(t, k) local e = setmetatable({}, { __index = function(_, k2) return k .. "." .. k2 end }) rawset(t, k, e) return e end })
MADE = {}
local function inst(class) local o = { ClassName = class } o.FindFirstChild = function() return nil end o.Destroy = function() end MADE[class] = (MADE[class] or 0) + 1 return o end
Instance = { new = inst }
TweenInfo = { new = function() return {} end }
RaycastParams = { new = function() return {} end }
Random = { new = function() return { NextNumber = function() return math.random() end, NextInteger = function(_, a, b) return math.random(a, b) end } end }
workspace = { Raycast = function() return nil end }
DELAYED = {}
task = { delay = function(t, f) table.insert(DELAYED, f) end, spawn = function(f) f() end, wait = function() end }
function runDelayed() local d = DELAYED DELAYED = {} for _, f in ipairs(d) do f() end end
local services = { Debris = { AddItem = function() end }, TweenService = { Create = function() return { Play = function() end } end } }
game = { GetService = function(_, name) return services[name] or {} end }
CLOCK = 100
local realClock = os.clock
os.clock = function() return CLOCK end

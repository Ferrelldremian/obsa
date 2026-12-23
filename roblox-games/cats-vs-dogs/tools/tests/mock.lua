-- A stand-in for Roblox, strict about names: every class, property, method and enum is checked against Roblox's own API list (API, given by run.mjs).
local M = { errors = {}, clock = 1000, tasks = {}, sent = 0 }
local realtype = type
local function err(m) error(m, 3) end
local function class(name, mt) mt.__type = name return mt end
local function typeof2(v) local mt = realtype(v) == "table" and getmetatable(v) return realtype(mt) == "table" and mt.__type or realtype(v) end
M.typeof = typeof2
---------------------------------------------------------------- numbers with names
local V3 = class("Vector3", {})
local function v3(x, y, z) return setmetatable({ X = x or 0, Y = y or 0, Z = z or 0 }, V3) end
V3.__index = function(s, k)
	if k == "Magnitude" then return math.sqrt(s.X ^ 2 + s.Y ^ 2 + s.Z ^ 2) elseif k == "Unit" then return s / s.Magnitude end
	if k == "X" or k == "Y" or k == "Z" then return 0 end if k == "Lerp" then return function(a, b, t) return a + (b - a) * t end elseif k == "Cross" then return function(a, b) return v3(a.Y * b.Z - a.Z * b.Y, a.Z * b.X - a.X * b.Z, a.X * b.Y - a.Y * b.X) end elseif k == "Dot" then return function(a, b) return a.X * b.X + a.Y * b.Y + a.Z * b.Z end end
	err("Vector3 has no " .. tostring(k))
end
V3.__add = function(a, b) return v3(a.X + b.X, a.Y + b.Y, a.Z + b.Z) end
V3.__sub = function(a, b) return v3(a.X - b.X, a.Y - b.Y, a.Z - b.Z) end
V3.__unm = function(a) return v3(-a.X, -a.Y, -a.Z) end
V3.__mul = function(a, b) if realtype(a) == "number" then a, b = b, a end if realtype(b) == "number" then return v3(a.X * b, a.Y * b, a.Z * b) end return v3(a.X * b.X, a.Y * b.Y, a.Z * b.Z) end
V3.__eq = function(a, b) return a.X == b.X and a.Y == b.Y and a.Z == b.Z end
V3.__div = function(a, b) return v3(a.X / b, a.Y / b, a.Z / b) end
local CF = class("CFrame", {})
local function cf(p, r) return setmetatable({ p = p, r = r }, CF) end
local ID = { 1, 0, 0, 0, 1, 0, 0, 0, 1 }
local function mul(a, b) local o = {} for i = 0, 2 do for j = 0, 2 do o[i * 3 + j + 1] = a[i * 3 + 1] * b[j + 1] + a[i * 3 + 2] * b[j + 4] + a[i * 3 + 3] * b[j + 7] end end return o end
local function app(r, v) return v3(r[1] * v.X + r[2] * v.Y + r[3] * v.Z, r[4] * v.X + r[5] * v.Y + r[6] * v.Z, r[7] * v.X + r[8] * v.Y + r[9] * v.Z) end
local function tr(r) return { r[1], r[4], r[7], r[2], r[5], r[8], r[3], r[6], r[9] } end
CF.__mul = function(a, b) if typeof2(b) == "Vector3" then return app(a.r, b) + a.p end return cf(app(a.r, b.p) + a.p, mul(a.r, b.r)) end
CF.__add = function(a, b) return cf(a.p + b, a.r) end
CF.__index = function(s, k)
	if k == "Position" then return s.p elseif k == "Rotation" then return cf(v3(), s.r) elseif k == "RightVector" then return v3(s.r[1], s.r[4], s.r[7]) elseif k == "UpVector" then return v3(s.r[2], s.r[5], s.r[8]) elseif k == "LookVector" then return v3(-s.r[3], -s.r[6], -s.r[9]) elseif k == "X" or k == "Y" or k == "Z" then return s.p[k] end
	if k == "Inverse" then return function(a) local t = tr(a.r) return cf(-app(t, a.p), t) end elseif k == "Lerp" then return function(a, b, t) return cf(a.p:Lerp(b.p, t), b.r) end end
	err("CFrame has no " .. tostring(k))
end
local CFrame = { new = function(x, y, z) if x == nil then return cf(v3(), ID) elseif typeof2(x) == "Vector3" then return cf(x, ID) end return cf(v3(x, y, z), ID) end }
function CFrame.Angles(x, y, z)
	local a, b, c, d, e, f = math.cos(x), math.sin(x), math.cos(y), math.sin(y), math.cos(z), math.sin(z)
	return cf(v3(), mul(mul({ 1, 0, 0, 0, a, -b, 0, b, a }, { c, 0, d, 0, 1, 0, -d, 0, c }), { e, -f, 0, f, e, 0, 0, 0, 1 }))
end
function CFrame.lookAt(a, b)
	if (a - b).Magnitude < 1e-9 then return cf(a, ID) end
	local z = (a - b).Unit local up = math.abs(z.Y) > 0.999 and v3(1, 0, 0) or v3(0, 1, 0) local x = up:Cross(z).Unit local y = z:Cross(x)
	return cf(a, { x.X, y.X, z.X, x.Y, y.Y, z.Y, x.Z, y.Z, z.Z })
end
local C3 = class("Color3", {})
local function c3(r, g, b) return setmetatable({ R = r or 0, G = g or 0, B = b or 0 }, C3) end
C3.__index = { Lerp = function(a, b, t) return c3(a.R + (b.R - a.R) * t, a.G + (b.G - a.G) * t, a.B + (b.B - a.B) * t) end, ToHSV = function(c) local m = math.max(c.R, c.G, c.B) return 0, 0, m end }
local Color3 = { new = c3, fromRGB = function(r, g, b) return c3(r / 255, g / 255, b / 255) end, fromHex = function(h) assert(#h == 6, "bad colour " .. h) return c3(tonumber(h:sub(1, 2), 16) / 255, tonumber(h:sub(3, 4), 16) / 255, tonumber(h:sub(5, 6), 16) / 255) end }
function Color3.fromHSV(h, s, v) local i = math.floor(h * 6) local f = h * 6 - i local p, q, t = v * (1 - s), v * (1 - f * s), v * (1 - (1 - f) * s) i %= 6 if i == 0 then return c3(v, t, p) elseif i == 1 then return c3(q, v, p) elseif i == 2 then return c3(p, v, t) elseif i == 3 then return c3(p, q, v) elseif i == 4 then return c3(t, p, v) end return c3(v, p, q) end
local function simple(name, ...) local keys = { ... } local mt = class(name, {}) mt.__index = function(_, k) err(name .. " has no " .. tostring(k)) end return function(...) local a, o = { ... }, {} for i, k in ipairs(keys) do o[k] = a[i] == nil and 0 or a[i] end return setmetatable(o, mt) end end
local V2 = simple("Vector2", "X", "Y") local UD, U2, TI, NR, CS, NS, NK = simple("UDim", "Scale", "Offset"), simple("UDim2", "X", "Y"), simple("TweenInfo", "Time", "Style", "Dir"), simple("NumberRange", "Min", "Max"), simple("ColorSequence", "A", "B"), simple("NumberSequence", "K"), simple("NumberSequenceKeypoint", "Time", "Value")
---------------------------------------------------------------- enums
local Enum = setmetatable({}, { __index = function(_, e)
	local list = API.enums[e] or err("no Enum." .. tostring(e))
	return setmetatable({}, { __index = function(_, i) if not list[i] then err("no Enum." .. e .. "." .. tostring(i)) end local k = e .. "." .. i M.enum = M.enum or {} M.enum[k] = M.enum[k] or setmetatable({ Name = i, e = e }, class("EnumItem", {})) return M.enum[k] end })
end })
---------------------------------------------------------------- time
function M.report(e, co) local m = tostring(e) if co then m ..= "\n" .. debug.traceback(co) end table.insert(M.errors, m) end
local function resume(co, ...) local ok, e = coroutine.resume(co, ...) if not ok then M.report(e, co) end end
local task = {}
function task.spawn(f, ...) local co = realtype(f) == "thread" and f or coroutine.create(f) resume(co, ...) return co end
function task.delay(t, f, ...) local a = { ... } M.count = (M.count or 0) + 1 table.insert(M.tasks, { n = M.count, at = M.clock + t, f = function() task.spawn(f, table.unpack(a)) end }) end
function task.defer(f, ...) task.delay(0, f, ...) end
function task.wait(t) local co, s = coroutine.running(), M.clock M.count = (M.count or 0) + 1 table.insert(M.tasks, { n = M.count, at = M.clock + math.max(t or 0, 1 / 60), f = function() resume(co, M.clock - s) end }) return coroutine.yield() end
---------------------------------------------------------------- signals
local SIG = class("RBXScriptSignal", {})
SIG.__index = {
	Connect = function(s, f) assert(realtype(f) == "function", "Connect needs a function") local c = { on = true } c.Disconnect = function() c.on = false s.l[c] = nil end s.l[c] = f return c end,
	Wait = function(s) local co, c = coroutine.running(), nil c = s:Connect(function(...) c.Disconnect() resume(co, ...) end) return coroutine.yield() end,
}
SIG.__index.Once = SIG.__index.Connect
local function signal() return setmetatable({ l = {} }, SIG) end
function M.fire(s, ...) local list = {} for _, f in pairs(s.l) do table.insert(list, f) end for _, f in ipairs(list) do task.spawn(f, ...) end end
---------------------------------------------------------------- instances
local INST = class("Instance", {})
local raw = setmetatable({}, { __mode = "k" })
M.raw = raw
local function find(cls, m) local c = API.classes[cls] while c do if c.m[m] then return c.m[m] end c = API.classes[c.s] end end
local function isA(cls, want) while cls and API.classes[cls] do if cls == want then return true end cls = API.classes[cls].s end return false end
local DEF = { boolean = false, number = 0, string = "" }
local START = { Vector3 = v3(4, 1, 2), CFrame = cf(v3(), ID), Color3 = c3(1, 1, 1), UDim2 = U2(UD(0, 0), UD(0, 0)), Vector2 = V2(0, 0), UDim = UD(0, 0) }
local OK = { float = "number", double = "number", int = "number", int64 = "number", bool = "boolean", string = "string", Content = "string", ContentId = "string", BinaryString = "string" }
local Methods, make = {}, nil
local function setProp(o, r, k, v)
	local p = find(r.c, k)
	if p and p.t == "Callback" then assert(realtype(v) == "function") M.callbacks = M.callbacks or {} M.callbacks[k] = v return end
	if not p or p.t ~= "Property" then err(r.c .. " has no property " .. tostring(k)) end
	if p.ro and not M.free then err(r.c .. "." .. k .. " can't be written by a script") end
	local want, got = OK[p.v] or p.v, typeof2(v)
	if p.k == "Enum" then if got ~= "EnumItem" or v.e ~= p.v then err(r.c .. "." .. k .. " needs Enum." .. p.v .. ", got " .. got) end
	elseif p.k == "Class" then if v ~= nil and (got ~= "Instance" or not isA(raw[v].c, p.v)) then err(r.c .. "." .. k .. " needs a " .. p.v) end
	elseif want ~= got and not (want == "Rect") then err(r.c .. "." .. k .. " needs " .. tostring(want) .. ", got " .. got) end
	if got == "number" and v ~= v then err(r.c .. "." .. k .. " was given NaN") end
	if p.v == "int" and v % 1 ~= 0 then v = math.floor(v) end
	if got == "Vector3" and (v.X ~= v.X or v.Y ~= v.Y or v.Z ~= v.Z) or got == "CFrame" and v.p.X ~= v.p.X then err(r.c .. "." .. k .. " was given NaN") end
	if k == "Parent" then
		if r.dead and v then err("tried to use a destroyed " .. r.c) end
		if r.parent then local l = raw[r.parent].kids local i = table.find(l, o) if i then table.remove(l, i) end end
		r.parent = v
		if v then table.insert(raw[v].kids, o) end
		return
	end
	if k == "CFrame" and r.p.CFrame and r.c ~= "Camera" and r.p.Anchored then M.assembly(o, r, v) end
	r.p[k] = v
	if k == "Position" then r.p.CFrame = cf(v, (r.p.CFrame or START.CFrame).r) end
	if k == "Value" and r.sig.Changed then M.fire(r.sig.Changed, v) end
	if r.sig["@" .. k] then M.fire(r.sig["@" .. k]) end
end
function M.assembly() end
INST.__index = function(o, k)
	local r = raw[o]
	if k == "Parent" then return r.parent elseif k == "ClassName" then return r.c end
	if Methods[k] and (find(r.c, k) or k == "GetService") then return Methods[k] end
	local p = find(r.c, k)
	if p then
		if p.t == "Property" then
			if k == "Position" and r.p.CFrame then return r.p.CFrame.p end
			local v = r.p[k]
			if v == nil and p.k == "Enum" then return nil end
			if v == nil and p.k ~= "Class" then v = DEF[OK[p.v]] if v == nil then v = START[p.v] end end
			return v
		elseif p.t == "Event" then r.sig[k] = r.sig[k] or signal() return r.sig[k] end
		err("the stand-in has no method " .. r.c .. ":" .. k)
	end
	for _, c in ipairs(r.kids) do if raw[c].p.Name == k then return c end end
	err(tostring(k) .. " is not a member of " .. r.c .. " " .. tostring(r.p.Name))
end
INST.__newindex = function(o, k, v) setProp(o, raw[o], k, v) end
INST.__tostring = function(o) return raw[o].p.Name end
function make(cls, parent, name)
	if not API.classes[cls] then err("no class " .. tostring(cls)) end
	local o = setmetatable({}, INST)
	raw[o] = { c = cls, p = { Name = name or cls }, kids = {}, sig = {}, attr = {} }
	if isA(cls, "BasePart") then raw[o].p.CFrame = START.CFrame raw[o].p.Transparency = 0 raw[o].p.CanCollide = true end
	if isA(cls, "GuiObject") then raw[o].p.Visible = true raw[o].p.ZIndex = 1 end
	if parent then setProp(o, raw[o], "Parent", parent) end
	return o
end
M.make = make
function M.new(cls) local c = API.classes[cls] if not c then err("no class " .. tostring(cls)) end if c.no then err(cls .. " can't be made by a script") end return make(cls) end
function Methods.IsA(o, c) if not API.classes[c] then err("no class " .. c) end return isA(raw[o].c, c) end
function Methods.GetChildren(o) return table.clone(raw[o].kids) end
function Methods.GetDescendants(o) local l = {} local function go(x) for _, c in ipairs(raw[x].kids) do table.insert(l, c) go(c) end end go(o) return l end
function Methods.FindFirstChild(o, n, deep) for _, c in ipairs(raw[o].kids) do if raw[c].p.Name == n then return c end end if deep then for _, c in ipairs(raw[o].kids) do local f = Methods.FindFirstChild(c, n, true) if f then return f end end end end
function Methods.FindFirstChildOfClass(o, n) if not API.classes[n] then err("no class " .. n) end for _, c in ipairs(raw[o].kids) do if raw[c].c == n then return c end end end
function Methods.WaitForChild(o, n, t) local s = M.clock while true do local c = Methods.FindFirstChild(o, n) if c then return c end if M.clock - s > (t or 10) then if t then return nil end error("waited too long for " .. n) end task.wait(0.05) end end
function Methods.Destroy(o) local r = raw[o] r.dead = true for _, c in ipairs(table.clone(r.kids)) do Methods.Destroy(c) end setProp(o, r, "Parent", nil) end
function Methods.Clone(o)
	local map = {}
	local function go(x) local r = raw[x] local n = setmetatable({}, INST) map[x] = n raw[n] = { c = r.c, p = table.clone(r.p), kids = {}, sig = {}, attr = table.clone(r.attr) } for _, c in ipairs(r.kids) do local k = go(c) raw[k].parent = n table.insert(raw[n].kids, k) end return n end
	local n = go(o)
	for _, q in pairs(map) do for k, v in pairs(raw[q].p) do if map[v] then raw[q].p[k] = map[v] end end end
	return n
end
function Methods.SetAttribute(o, k, v) local r = raw[o] r.attr[k] = v if r.sig["#" .. k] then M.fire(r.sig["#" .. k]) end end
function Methods.GetAttribute(o, k) return raw[o].attr[k] end
function Methods.GetAttributeChangedSignal(o, k) local r = raw[o] r.sig["#" .. k] = r.sig["#" .. k] or signal() return r.sig["#" .. k] end
function Methods.GetPropertyChangedSignal(o, k) if not find(raw[o].c, k) then err("no property " .. k) end local r = raw[o] r.sig["@" .. k] = r.sig["@" .. k] or signal() return r.sig["@" .. k] end
function Methods.GetPivot(o) local r = raw[o] if r.c == "Model" then if r.p.PrimaryPart then return r.p.PrimaryPart.CFrame end for _, d in ipairs(Methods.GetDescendants(o)) do if isA(raw[d].c, "BasePart") then return d.CFrame end end return START.CFrame end return r.p.CFrame end
function Methods.PivotTo(o, to) local by = to * Methods.GetPivot(o):Inverse() if raw[o].c ~= "Model" then raw[o].p.CFrame = to end for _, d in ipairs(Methods.GetDescendants(o)) do if isA(raw[d].c, "BasePart") then raw[d].p.CFrame = by * raw[d].p.CFrame end end end
function Methods.Emit(o, n) assert(realtype(n) == "number") end
function Methods.Play() end
function Methods.Create(_, o, info, goal) assert(typeof2(info) == "TweenInfo") return { Play = function() for k, v in pairs(goal) do setProp(o, raw[o], k, v) end end } end
function Methods.GetServerTimeNow() return 1.8e9 + M.clock end
function Methods.GetPlayers(o) local l = {} for _, c in ipairs(raw[o].kids) do if raw[c].c == "Player" then table.insert(l, c) end end return l end
-- messages between the server and the screens: copied, as Roblox does, so nothing is shared by accident
local function copy(v, seen)
	local t = typeof2(v)
	if t == "function" then err("a function can't be sent") end
	if t ~= "table" then return v end
	local o, arr, dict = {}, false, false
	for k, x in pairs(v) do if realtype(k) == "number" then arr = true else dict = true end o[k] = copy(x) end
	if arr and dict then err("a table with both numbers and names loses data when sent") end
	if arr and #v ~= (function() local n = 0 for _ in pairs(v) do n += 1 end return n end)() then err("a list with gaps loses data when sent") end
	return o
end
function Methods.FireClient(o, plr, ...) M.sent += 1 if M.others[plr] then return end local a = table.pack(...) for i = 1, a.n do a[i] = copy(a[i]) end task.delay(0.05, function() M.fire(o.OnClientEvent, table.unpack(a, 1, a.n)) end) end
function Methods.FireAllClients(o, ...) Methods.FireClient(o, M.me, ...) end
function Methods.FireServer(o, ...) local a = table.pack(...) for i = 1, a.n do a[i] = copy(a[i]) end task.delay(0.05, function() M.fire(o.OnServerEvent, M.me, table.unpack(a, 1, a.n)) end) end
M.owned = {}
function Methods.UserOwnsGamePassAsync(_, u, id) task.wait(0.05) return M.owned[u .. ":" .. id] == true end
function Methods.GetProductInfo(_, id, kind) assert(typeof2(kind) == "EnumItem") task.wait(0.05) return { PriceInRobux = id } end
function Methods.PromptGamePassPurchase(_, p, id) M.prompt = id end
function Methods.PromptProductPurchase(_, p, id) M.prompt = id end
function Methods.GetPlayerByUserId(o, id) for _, p in ipairs(Methods.GetPlayers(o)) do if raw[p].p.UserId == id then return p end end end
function Methods.BulkMoveTo(_, l, c, m) assert(#l == #c and typeof2(m) == "EnumItem") for i, p in ipairs(l) do assert(typeof2(c[i]) == "CFrame") raw[p].p.CFrame = c[i] end end
function Methods.BindToClose(_, f) M.closing = f end
M.disk = {}
function Methods.GetDataStore(_, n) return { GetAsync = function(_, k) task.wait(0.1) if M.noStore then error("store down") end return M.disk[k] and JSON.decode(M.disk[k]) end, SetAsync = function(_, k, v) task.wait(0.1) if M.noStore then error("store down") end M.disk[k] = JSON.encode(v) end } end
M.top, M.pool = {}, setmetatable({}, { __mode = "k" })
function Methods.GetOrderedDataStore(_, n)
	M.top[n] = M.top[n] or {}
	return { SetAsync = function(_, k, v) task.wait(0.05) assert(type(k) == "string" and v % 1 == 0) if M.noStore then error("store down") end M.top[n][k] = v end, GetSortedAsync = function(_, up, size)
		task.wait(0.05) if M.noStore then error("store down") end
		local l = {} for k, v in pairs(M.top[n]) do table.insert(l, { key = k, value = v }) end table.sort(l, function(a, b) if up then return a.value < b.value end return a.value > b.value end)
		while #l > size do table.remove(l) end return { GetCurrentPage = function() return l end } end }
end
function Methods.GetNameFromUserIdAsync(o, id) task.wait(0.05) local p = Methods.GetPlayerByUserId(o, id) if not p then error("no such player") end return raw[p].p.Name end
function Methods.JSONEncode(_, v) return JSON.encode(v) end
function Methods.JSONDecode(_, v) return JSON.decode(v) end
---------------------------------------------------------------- bodies: walking, falling, being pushed, and lines that hit walls
local boxes = setmetatable({}, { __mode = "k" })
local function solids(folder)
	local b = boxes[folder]
	if not b then b = {} for _, d in ipairs(Methods.GetDescendants(folder)) do local r = raw[d] if isA(r.c, "BasePart") and r.p.Anchored then table.insert(b, r) end end boxes[folder] = b end
	return b
end
local function ray(a, d, folder, bodies)
	local best, n, who
	for _, r in ipairs(solids(folder)) do
		if (bodies and r.p.CanCollide ~= false) or (not bodies and r.p.CanQuery ~= false) then
			local f, s = r.p.CFrame, r.p.Size
			local reach = (s.X + s.Y + s.Z) * 0.5
			local m = f.p - a
			local len = d.X * d.X + d.Y * d.Y + d.Z * d.Z
			local t = len > 0 and math.clamp((m.X * d.X + m.Y * d.Y + m.Z * d.Z) / len, 0, 1) or 0
			local ex, ey, ez = m.X - d.X * t, m.Y - d.Y * t, m.Z - d.Z * t
			if ex * ex + ey * ey + ez * ez < reach * reach then
				local q = tr(f.r)
				local o, v = app(q, -m), app(q, d)
				local lo, hi, axis, sign = 0, 1, nil, 1
				local miss = false
				for _, k in ipairs({ "X", "Y", "Z" }) do
					local half = s[k] / 2
					if math.abs(v[k]) < 1e-9 then if math.abs(o[k]) > half then miss = true break end
					else local t1, t2 = (-half - o[k]) / v[k], (half - o[k]) / v[k] local sg = -1 if t1 > t2 then t1, t2, sg = t2, t1, 1 end if t1 > lo then lo, axis, sign = t1, k, sg end hi = math.min(hi, t2) if lo > hi then miss = true break end end
				end
				if not miss and axis and (not best or lo < best) then best, n, who = lo, app(f.r, v3(axis == "X" and sign or 0, axis == "Y" and sign or 0, axis == "Z" and sign or 0)), r end
			end
		end
	end
	if best then return { Position = a + d * best, Normal = n, Distance = d.Magnitude * best, Instance = who } end
end
function Methods.Raycast(_, a, d, q) assert(typeof2(a) == "Vector3" and typeof2(d) == "Vector3" and q.FilterType == M.enum["RaycastFilterType.Include"]) return ray(a, d, q.FilterDescendantsInstances[1]) end
function Methods.SetNetworkOwner() end
function Methods.SetCoreGuiEnabled(_, a, b) assert(typeof2(a) == "EnumItem" and type(b) == "boolean") end
function Methods.MoveTo(o, p) raw[o].goal = p end
function Methods.CreatePath() return setmetatable({}, { __index = function(_, k) if k == "Status" then return M.env.Enum.PathStatus.NoPath elseif k == "ComputeAsync" then return function() end end err("path " .. k) end }) end
function M.physics(dt)
	local ws = M.game:GetService("Workspace")
	for _, c in ipairs(M.bodies()) do
		local h, root = Methods.FindFirstChild(c, "Humanoid"), Methods.FindFirstChild(c, "HumanoidRootPart")
		if h and root and raw[c].parent then
			local r, hr = raw[root], raw[h]
			local folder = r.p.CFrame.p.Y > 200 and M.near(r.p.CFrame.p) or Methods.FindFirstChild(ws, "Lobby")
			local v = r.p.AssemblyLinearVelocity or v3()
			local p = r.p.CFrame.p
			local d = hr.p.MoveDirection or v3()
			if hr.goal then local g = hr.goal - p g = v3(g.X, 0, g.Z) d = g.Magnitude > 1 and g.Unit or v3() end
			local down = folder and ray(p, v3(0, -3.3, 0), folder, true)
			local ground = down and v.Y <= 1
			local free = hr.p.PlatformStand
			local grav = raw[c].parent == ws and (ws.Gravity ~= 0 and ws.Gravity or 196.2) or 196.2
			local sp = hr.p.WalkSpeed or 16
			local ease = math.min(1, dt * (ground and 12 or 4))
			local x, z = v.X + ((free and 0 or d.X * sp) - v.X) * ease, v.Z + ((free and 0 or d.Z * sp) - v.Z) * ease
			local y = v.Y
			if ground then y = 0 p = v3(p.X, down.Position.Y + 3, p.Z) if hr.p.Jump and (hr.p.JumpPower or 0) > 0 then y = hr.p.JumpPower end else y -= grav * dt end
			hr.p.Jump = false
			hr.p.FloorMaterial = ground and Enum.Material.Plastic or Enum.Material.Air
			local step = v3(x, 0, z) * dt
			local hit = folder and step.Magnitude > 0 and (ray(p - v3(0, 1.6, 0), step + step.Unit * 1.2, folder, true) or ray(p + v3(0, 1, 0), step + step.Unit * 1.2, folder, true))
			if hit then local n = hit.Normal step = step - n * (step.X * n.X + step.Z * n.Z) step = v3(step.X, 0, step.Z) if ray(p, step + (step.Magnitude > 0 and step.Unit or v3()), folder, true) then step = v3() end end
			r.p.CFrame = cf(p + step + v3(0, y * dt, 0), r.p.CFrame.r)
			r.p.AssemblyLinearVelocity = v3(x, y, z)
		end
	end
end
function M.near(p) local ws = M.game:GetService("Workspace") for _, f in ipairs(raw[ws].kids) do local n = raw[f].p.Name if n:sub(1, 5) == "Arena" and math.abs(tonumber(n:sub(6)) * 700 - p.X) < 340 then return f end end end
function M.bodies() local l = {} for _, c in ipairs(raw[M.game:GetService("Workspace")].kids) do if raw[c].c == "Model" and raw[c].p.PrimaryPart then table.insert(l, c) elseif raw[c].c == "Folder" and raw[c].p.Name:sub(1, 5) == "Arena" then for _, q in ipairs(raw[c].kids) do if raw[q].c == "Model" and raw[q].p.PrimaryPart then table.insert(l, q) end end end end return l end
---------------------------------------------------------------- the game itself
M.free = true
local game = make("DataModel", nil, "Game")
M.game = game
local services = {}
function Methods.GetService(_, n) if not API.classes[n] then err("no service " .. n) end services[n] = services[n] or make(n, game, n) return services[n] end
local get = function(n) return Methods.GetService(game, n) end
local workspace = get("Workspace")
raw[workspace].p.CurrentCamera = make("Camera", workspace)
raw[workspace.CurrentCamera].p.ViewportSize = V2(VIEW[1], VIEW[2])
raw[workspace.CurrentCamera].p.CFrame = CFrame.lookAt(v3(0, 22, 84), v3(0, 6, 40))
M.others = {}
function M.join(a, b, off) local w = make("Weld", b, "W") raw[w].p.Part0, raw[w].p.Part1, raw[w].p.C0 = a, b, off end
function M.player(name, id)
	local p = make("Player", nil, name)
	raw[p].p.UserId, raw[p].p.DisplayName = id, name
	make("PlayerGui", p) make("PlayerScripts", p)
	local c = make("Model", workspace, name)
	local r = make("Part", c, "HumanoidRootPart")
	raw[r].p.CFrame = CFrame.new(0, 8, 64)
	raw[c].p.PrimaryPart = r
	raw[r].p.Size, raw[r].p.Transparency = v3(2, 2, 1), 1
	local hd = make("Part", c, "Head") raw[hd].p.Size, raw[hd].p.Shape, raw[hd].p.Color = v3(1.2, 1.2, 1.2), Enum.PartType.Ball, c3(1, 0.85, 0.7)
	local tor = make("Part", c, "Torso") raw[tor].p.Size, raw[tor].p.Color = v3(2, 2, 1), c3(0.3, 0.75, 0.7)
	for i = -1, 1, 2 do local l = make("Part", c, "Leg") raw[l].p.Size, raw[l].p.Color = v3(0.9, 2, 1), c3(0.25, 0.3, 0.5) M.join(r, l, CFrame.new(i * 0.5, -2, 0)) local a = make("Part", c, "Arm") raw[a].p.Size, raw[a].p.Color = v3(0.8, 0.8, 2), c3(1, 0.85, 0.7) M.join(r, a, CFrame.new(i * 1.4, 0.4, i == 1 and -0.7 or 0)) end
	M.join(r, hd, CFrame.new(0, 1.6, 0)) M.join(r, tor, CFrame.new())
	local h = make("Humanoid", c, "Humanoid") raw[h].p.WalkSpeed, raw[h].p.JumpPower, raw[h].p.MaxHealth, raw[h].p.Health, raw[h].p.MoveDirection = 16, 50, 100, 100, v3()
	raw[p].p.Character = c
	return p
end
function M.enter(p) M.free = true setProp(p, raw[p], "Parent", get("Players")) M.free = false M.fire(get("Players").PlayerAdded, p) end
M.me = M.player("Drex", 1)
raw[get("Players")].p.LocalPlayer = M.me
M.free = false
local os2 = { clock = function() return M.clock end, time = function() return math.floor(1.8e9 + M.clock) end }
M.env = { game = game, workspace = workspace, Enum = Enum, Vector3 = { new = v3, zero = v3(), one = v3(1, 1, 1), xAxis = v3(1, 0, 0) }, Vector2 = { new = V2, zero = V2(0, 0) }, CFrame = CFrame, Color3 = Color3, UDim = { new = UD }, NumberRange = { new = function(a, b) return NR(a, b or a) end }, NumberSequence = { new = NS }, NumberSequenceKeypoint = { new = NK },
	UDim2 = { new = function(a, b, c, d) return U2(UD(a, b), UD(c, d)) end, fromScale = function(a, b) return U2(UD(a, 0), UD(b, 0)) end, fromOffset = function(a, b) return U2(UD(0, a), UD(0, b)) end }, ColorSequence = { new = function(a, b) return CS(a, b or a) end }, TweenInfo = { new = TI }, Instance = { new = M.new }, task = task, typeof = typeof2, os = os2,
	RaycastParams = { new = function() return { FilterType = 0, FilterDescendantsInstances = {} } end },
	Random = { new = function(s) local n = s or 11 return { NextNumber = function() n = (n * 16807) % 2147483647 return n / 2147483647 end, NextInteger = function(r, a, b) return a + math.floor(r:NextNumber() * (b - a + 1)) end } end } }
-- modules: one copy for the server, one for the screen, as in Roblox
function M.side(sources)
	local cache, env = {}, setmetatable({}, { __index = function(_, k) local v = M.env[k] if v ~= nil then return v end return getfenv(0)[k] end })
	local function run(name, scr) local f = sources[name] setfenv(f, env) env.script = scr return f() end
	env.require = function(m) local n = raw[m].p.Name if n == "PlayerModule" then return { GetControls = function() return { Enable = function() M.walking = true end, Disable = function() M.walking = false end } end } end if cache[n] == nil then local keep = env.script cache[n] = run(n, m) env.script = keep end return cache[n] end
	return run, env
end
function M.tick(dt)
	M.clock += dt
	local due = {}
	for i = #M.tasks, 1, -1 do if M.tasks[i].at <= M.clock then table.insert(due, table.remove(M.tasks, i)) end end
	table.sort(due, function(a, b) if a.at ~= b.at then return a.at < b.at end return a.n < b.n end)
	for _, t in ipairs(due) do t.f() end
	-- drawing code runs every frame, so each function keeps one coroutine instead of getting a new one (the test's memory is limited)
	local list = {} for _, f in pairs(get("RunService").RenderStepped.l) do table.insert(list, f) end M.physics(dt) for _, f in pairs(get("RunService").Heartbeat.l) do table.insert(list, f) end
	for _, f in ipairs(list) do
		local co = M.pool[f]
		if not co or coroutine.status(co) ~= "suspended" then co = coroutine.create(function(a) while true do f(a) a = coroutine.yield() end end) M.pool[f] = co end
		resume(co, dt)
	end
end
M.methods = Methods
return M

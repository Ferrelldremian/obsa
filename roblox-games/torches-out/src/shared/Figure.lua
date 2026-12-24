-- The hunters and the hooded runaways: bodies made from simple shapes, moved piece by piece on each screen
local Kit, Models, Data = require(script.Parent.Kit), require(script.Parent.Models), require(script.Parent.Data)
local K = Data.K
local M = {}
local A = CFrame.Angles
local function at(x, y, z) return CFrame.new(x * K, y * K, z * K) end
local function paint(list, a, b) local o = {} for i, q in ipairs(list) do q = table.clone(q) if q[8] == "COAT_A" then q[8] = a elseif q[8] == "COAT_B" then q[8] = b end o[i] = q end return o end
function M.new(kind, coat, parent) -- kind: a hunter, or nil for a runaway
	local f = { kind = kind, ph = (coat or 0) * 1.7, mv = 0, low = 0, hid = 0, groups = {}, model = Instance.new("Model"), t = 0 }
	f.model.Name = kind or "Runaway"
	local function group(list, k, glow)
		local g = { p = {}, o = {} }
		for _, q in ipairs(list or {}) do Kit.shape(q, k or K, function(p, off)
			p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.CastShadow = true, false, false, false, false
			if glow then p.Material = Enum.Material.Neon end
			p.Parent = f.model
			table.insert(g.p, p) table.insert(g.o, off)
		end) end
		table.insert(f.groups, g)
		return g
	end
	if kind then
		local P = Models.HUNT[kind]
		f.P, f.hip = P, P.hip
		f.legAt = P.four and { { -1, 0.5 }, { 1, 0.5 }, { -1, -0.6 }, { 1, -0.6 } } or P.float and { { 0, 0 } } or { { -1, 0 }, { 1, 0 } }
		f.legs = {} for i in ipairs(f.legAt) do f.legs[i] = group(P.leg) end
		f.body, f.head, f.glow = group(P.body), group(P.head), group(P.glow, K, true)
		if P.arm then f.arms = { group(P.arm), group(P.arm) } end
		if P.wing then f.wings = { group(P.wing), group(P.wing) } end
	else
		local c = Models.COATS[(coat or 0) % 8 + 1]
		local R, k = Models.runner, K * 1.12
		f.hip, f.s = 0.46, 1.12
		f.legs = { group(R.leg, k), group(R.leg, k) }
		f.body, f.head = group(paint(R.body, c[1]:gsub("#", ""), (c[2]:gsub("#", ""))), k), group(paint(R.head, c[1]:gsub("#", ""), nil), k)
		f.arms = { group(paint(R.arm, c[1]:gsub("#", ""), nil), k), group(paint(R.arm, c[1]:gsub("#", ""), nil), k) }
		f.torch = group(R.torch, k)
	end
	f.root = Instance.new("Part") -- what the camera, the light and the name hold on to
	f.root.Size, f.root.Transparency, f.root.Anchored, f.root.CanCollide, f.root.CanQuery, f.root.CanTouch, f.root.Name = Vector3.new(1, 1, 1), 1, true, false, false, false, "Middle"
	f.root.Parent = f.model
	f.fire = f.root:Clone() f.fire.Name = "Flame" f.fire.Size = Vector3.new(0.6, 0.6, 0.6) f.fire.Parent = f.model
	f.model.Parent = parent
	return f
end
local parts, frames = {}, {}
local function set(g, cf) for i, p in ipairs(g.p) do table.insert(parts, p) table.insert(frames, cf * g.o[i]) end end
-- cf: where its feet are and which way it faces. p: { mv, grab, dash, hide, busy, torch, caged, low }
function M.pose(f, cf, p, dt)
	f.t += dt
	local t = f.t
	f.mv += ((p.mv or 0) - f.mv) * math.min(1, dt * 10)
	local mv = f.mv
	f.ph += dt * (f.kind and 7.5 or 11) * mv
	local k = f.ph
	local s = math.sin(k)
	if not f.kind then
		local z = f.s
		f.low += ((p.low and 1 or 0) - f.low) * math.min(1, dt * 12)
		local low = f.low
		set(f.legs[1], cf * at(-0.16 * z, 0.48 * z, 0) * A(s * 0.8 * mv, 0, 0)) set(f.legs[2], cf * at(0.16 * z, 0.48 * z, 0) * A(-s * 0.8 * mv, 0, 0))
		local body = cf * at(0, (f.hip + math.abs(math.cos(k)) * 0.05 * mv - low * 0.2) * z, 0) * A(mv * 0.13 + low * 0.9 + (p.busy and 0.12 or 0), 0, 0)
		set(f.body, body * at(0, 0.06 * z, 0)) set(f.head, body * at(0, 0.72 * z, 0) * A(-low * 0.7, math.sin(t * 1.1 + f.ph * 0.1) * 0.2 * (1 - mv), 0))
		set(f.arms[1], body * at(-0.37 * z, 0.62 * z, 0) * A(p.busy and -1.3 + math.sin(t * 9) * 0.2 or p.caged and -2.5 + math.sin(t * 13) * 0.12 or -s * 0.8 * mv, 0, 0))
		local arm = body * at(0.37 * z, 0.62 * z, 0) * A(p.torch and -1.55 + math.sin(k * 2) * 0.05 * mv or p.caged and -2.5 - math.sin(t * 13) * 0.12 or s * 0.8 * mv, 0, p.torch and 0.12 or 0)
		set(f.arms[2], arm)
		local tor = arm * at(0, -0.42 * z, 0.05 * z) * A(p.torch and 1.5 or 0.2, 0, 0)
		set(f.torch, tor)
		table.insert(parts, f.fire) table.insert(frames, tor * at(0, 0.58 * z, 0))
		table.insert(parts, f.root) table.insert(frames, cf * at(0, 0.9, 0))
	else
		local P, n = f.P, f.kind
		local by, bx, hx, hy, hz, headY, headZ = f.hip, 0, 0, 0, 0, 1.16, 0.06
		local lift, hideLegs = 0, false
		if n == "hound" then
			headY, headZ = 0.62, 0.8
			by = f.hip + math.abs(math.sin(k * 1.3)) * 0.12 * mv + math.sin(t * 2) * 0.02
			bx = math.sin(k * 1.3) * 0.08 * mv - (p.dash and 0.3 or 0)
			hy, hx = math.sin(t * 1.3) * 0.25 * (1 - mv), p.grab and -0.5 or 0.05
		elseif n == "moth" then headY = 1.12 by = f.hip + 0.14 + math.sin(t * 2.2) * 0.1 lift = by - f.hip bx = mv * 0.16 hz = math.sin(t * 0.9) * 0.14
		elseif n == "mimic" then
			headY, headZ = 0.7, -0.42
			f.hid += ((p.hide and 1 or 0) - f.hid) * math.min(1, dt * 12)
			local o = 1 - f.hid
			hideLegs = f.hid > 0.6
			by = (f.hip + math.abs(math.cos(k)) * 0.1 * mv) * o + 0.01
			hx = -(p.grab and 1.25 or 0.5 + math.abs(math.sin(k)) * 0.35 * mv + math.sin(t * 2) * 0.06) * o
		else by = f.hip + math.abs(math.cos(k)) * 0.05 * mv bx = mv * 0.13 hy = math.sin(t * 0.8) * 0.3 * (1 - mv) end
		if f.gone ~= hideLegs then
			f.gone = hideLegs
			for _, l in ipairs({ f.legs, f.arms or {}, { f.glow } }) do for _, g in ipairs(l) do for _, q in ipairs(g.p) do q.Transparency = hideLegs and 1 or 0 end end end
		end
		for i, q in ipairs(f.legAt) do
			local turn = n == "hound" and math.sin(k * 1.3 + ((i - 1) % 3 ~= 0 and 0 or math.pi)) * 0.9 or n == "moth" and 0.16 or (i == 1 and s or -s) * 0.8
			set(f.legs[i], cf * at(q[1] * P.gap, f.hip + lift, q[2]) * A(turn * mv, 0, 0))
		end
		local body = cf * at(0, by, 0) * A(bx, 0, 0)
		set(f.body, body * at(0, 0.02, 0))
		local head = body * at(0, headY, headZ) * A(hx, hy, hz)
		set(f.head, head) set(f.glow, head)
		if f.arms then
			for i, g in ipairs(f.arms) do
				local e = i == 1 and -1 or 1
				local rx, rz
				if n == "moth" then rx, rz = p.grab and -1.7 or -0.35 + math.sin(t * 1.7 + i) * 0.1, e * 0.3
				elseif n == "mimic" then rx, rz = p.grab and -2 or (i == 1 and -s or s) * 0.5 * mv - 0.4, e * 0.5
				else rx, rz = p.grab and -1.6 or (i == 1 and s or -s) * 0.5 * mv - 0.1, e * 0.16 end
				set(g, body * at(e * P.reach, n == "moth" and 0.82 or n == "mimic" and 0.5 or 0.96, 0.05) * A(rx, 0, rz))
			end
		end
		if f.wings then
			local w = 0.45 + math.sin(t * (p.dash and 26 or 5 + mv * 6)) * 0.5
			set(f.wings[1], body * at(-0.12, 0.7, -0.3) * A(0, math.pi - w, 0)) set(f.wings[2], body * at(0.12, 0.7, -0.3) * A(0, w, 0))
		end
		table.insert(parts, f.fire) table.insert(frames, head * at(0, 0.3, 0.3))
		table.insert(parts, f.root) table.insert(frames, cf * at(0, P.tall * 0.6, 0))
	end
end
function M.flush() -- move everything that was posed this frame in one go
	if #parts > 0 then workspace:BulkMoveTo(parts, frames, Enum.BulkMoveMode.FireCFrameChanged) end
	table.clear(parts) table.clear(frames)
end
return M

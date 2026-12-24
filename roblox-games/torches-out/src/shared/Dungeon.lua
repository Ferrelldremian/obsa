-- Builds the dungeon on this screen from the seed. Everybody gets the same one.
local Kit, Models, Data, C = require(script.Parent.Kit), require(script.Parent.Models), require(script.Parent.Data), require(script.Parent.Core)
local K, AT = Data.K, Data.AT
local S = C.T * K -- one tile in studs
local HIGH = 12
local M = { S = S }
function M.pos(x, z, y) return AT + Vector3.new(x * K, y or 0, z * K) end
local function fire(parent, col, core, size, range, bright)
	local f = Instance.new("Fire") f.Size, f.Heat, f.Color, f.SecondaryColor, f.Parent = size, 6, col, core, parent
	local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness, l.Parent = col, range, bright, parent
	return f, l
end
M.fire = fire
function M.build(seed, hunting)
	local D = C.dungeon(seed)
	local L = Data.LOOK[D.theme]
	local dir = Instance.new("Folder")
	dir.Name = "Arena1"
	local W = { D = D, dir = dir, gates = {}, runes = {}, cages = {}, exits = {}, drops = {}, air = L[5] }
	local function box(cx, cy, cz, w, h, d, col, mat, ghost)
		local p = Instance.new("Part")
		p.Anchored, p.Size, p.CFrame, p.Color, p.Material = true, Vector3.new(w, h, d), CFrame.new(AT + Vector3.new(cx, cy, cz)), Color3.fromHex(col), mat
		p.TopSurface, p.BottomSurface, p.CanTouch = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth, false
		if ghost then p.Transparency, p.CastShadow = 1, false end
		p.Parent = dir
		return p
	end
	local function thing(name, x, z, turn, solid) return Kit.static(Models.THINGS[name], CFrame.new(M.pos(x, z)) * CFrame.Angles(0, turn or 0, 0), K, dir, solid) end
	local TW, TH = C.W, C.H
	box(TW * S / 2, -2, TH * S / 2, TW * S + 40, 4, TH * S + 40, L[3], Enum.Material.Cobblestone)
	-- walls: as few big blocks as possible
	local done = {}
	local function wall(x, z) return x < TW and z < TH and not done[z * TW + x] and D.g[C.id(x, z)] == C.WALL end
	for z = 0, TH - 1 do for x = 0, TW - 1 do if wall(x, z) then
		local w, h = 1, 1
		while wall(x + w, z) do w += 1 end
		if w == 1 then while wall(x, z + h) and not wall(x + 1, z + h) do h += 1 end end
		for b = 0, h - 1 do for a = 0, w - 1 do done[(z + b) * TW + x + a] = true end end
		local cx, cz = (x + w / 2) * S, (z + h / 2) * S
		box(cx, HIGH / 2, cz, w * S, HIGH, h * S, L[1], Enum.Material.Brick)
		box(cx, HIGH + 0.35, cz, w * S + 0.5, 0.7, h * S + 0.5, L[2], Enum.Material.Slate)
		box(cx, 0.5, cz, w * S + 0.4, 1, h * S + 0.4, L[2], Enum.Material.Slate).CanCollide = false
	end end end
	local function each(l, f) for i = 0, l.n - 1 do f(l[i], i + 1) end end
	local mid = function(v) return (v + 0.5) * S end
	each(D.holes, function(q)
		thing("hole", C.mid(q.x), C.mid(q.z), math.atan2(q.dx, q.dz))
		box(mid(q.x), HIGH / 2, mid(q.z), S, HIGH, S, L[1], Enum.Material.Brick, true).CanCollide = hunting == true
	end)
	each(D.gates, function(q, i)
		local a = math.atan2(q.dx, q.dz)
		thing("lintel", C.mid(q.x), C.mid(q.z), a)
		local m = thing("gate", C.mid(q.x), C.mid(q.z), a)
		m:PivotTo(m:GetPivot() + Vector3.new(0, 9, 0))
		local b = box(mid(q.x), HIGH / 2, mid(q.z), S, HIGH, S, L[1], Enum.Material.Metal, true)
		b.CanCollide = false
		W.gates[i] = { m = m, b = b, up = 9, x = C.mid(q.x), z = C.mid(q.z) }
	end)
	each(D.exits, function(q, i)
		local a = math.atan2(-q.dx, -q.dz)
		thing("exitFrame", q.x, q.z, a)
		local m = thing("exit", q.x, q.z, a)
		local b = box(q.x * K, HIGH / 2, q.z * K, S, HIGH, S, L[1], Enum.Material.Wood, true)
		local lamp = box(q.x * K - q.dx * S * 0.7, 9, q.z * K - q.dz * S * 0.7, 1, 1, 1, "5dff9a", Enum.Material.Neon, true) lamp.CanCollide = false
		local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness, l.Enabled, l.Parent = Color3.fromRGB(93, 255, 154), 30, 2.4, false, lamp
		W.exits[i] = { m = m, b = b, up = 0, lamp = lamp, light = l, x = q.x, z = q.z }
	end)
	each(D.runes, function(q, i)
		thing("rune", q.x, q.z)
		box(q.x * K, 2, q.z * K, S * 0.98, 5, S * 0.98, L[1], Enum.Material.Slate, true)
		local o = box(q.x * K, 4.4, q.z * K, 1.5, 1.5, 1.7, "5a6cff", Enum.Material.Neon) o.CanCollide = false
		local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness, l.Parent = Color3.fromRGB(110, 130, 255), 14, 0.9, o
		W.runes[i] = { o = o, light = l, x = q.x, z = q.z }
	end)
	each(D.cages, function(q, i)
		thing("cage", q.x, q.z)
		local b = box(q.x * K, 2, q.z * K, S * 0.98, 5, S * 0.98, L[1], Enum.Material.Metal, true)
		W.cages[i] = { x = q.x, z = q.z, b = b }
	end)
	each(D.props, function(q)
		thing("p" .. q.k, C.mid(q.x), C.mid(q.z), q.a)
		box(mid(q.x), 2, mid(q.z), S * 0.94, 5, S * 0.94, L[1], Enum.Material.Wood, true)
	end)
	each(D.lamps, function(q)
		if D.g[C.id(q.q.x, q.q.z)] == C.SOLID then return end
		thing("lamp", q.x, q.z)
		local b = box(q.x * K, 2.8 * K, q.z * K, 0.4, 0.4, 0.4, "ffb35c", Enum.Material.Neon) b.CanCollide = false
		fire(b, Color3.fromRGB(255, 160, 80), Color3.fromRGB(255, 230, 170), 3, 24, 1)
	end)
	each(D.drops, function(q, i)
		local m = thing(q.k, q.x, q.z)
		local b = box(q.x * K, 2, q.z * K, 0.4, 0.4, 0.4, "ffffff", Enum.Material.Neon, true) b.CanCollide = false
		local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness, l.Parent = q.k == "dash" and Color3.fromRGB(92, 255, 154) or q.k == "decoy" and Color3.fromRGB(255, 170, 80) or Color3.fromRGB(190, 205, 225), 9, 1.2, b
		W.drops[i] = { m = m, b = b }
	end)
	local r = Random.new(seed)
	each(D.rooms, function(q) if r:NextNumber() < 0.45 then local x, z = q.x + r:NextInteger(-2, 2), q.z + r:NextInteger(-2, 2) if D.g[C.id(x, z)] == 0 then thing("bones", C.mid(x) + 0.5, C.mid(z) + 0.4, r:NextNumber() * 6) end end end)
	dir.Parent = workspace
	return W
end
return M

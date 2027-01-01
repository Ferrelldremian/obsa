-- The flying bank as detailed models (made by tools/skyhook/bank/roblox.py). The light is baked into their colours.
local Store = game:GetService("ReplicatedStorage"):FindFirstChild("Bank") -- without it the mission is built from plain boxes
local M = {}
local S, V, A = 3, Vector3.new, CFrame.Angles
local Mat = Enum.Material
local DULL = { Plastic = Mat.SmoothPlastic, Glow = Mat.Neon, Glass = Mat.Glass }
local by = {}
if Store then for _, p in ipairs(Store:GetChildren()) do local g = p:GetAttribute("g") if g then by[g] = by[g] or {} table.insert(by[g], p) end end end
function M.has() return by.main ~= nil and by.main[1] ~= nil end
local function dress(p, k)
	p.Anchored, p.CanCollide, p.CanTouch, p.CanQuery = true, false, false, false
	if DULL[k] then p.Material = DULL[k] if k == "Glass" then p.Transparency = 0.25 p.Reflectance = 0.15 p.CastShadow = false elseif k == "Glow" then p.CastShadow = false end
	else p.Material = Mat.Metal p.MaterialVariant = "Bank" .. k if k == "Burnt" then p.Color = Color3.fromRGB(104, 88, 82) end end
end
local function copy(q, parent, cf, scale)
	local p = q:Clone()
	dress(p, q:GetAttribute("k"))
	if scale then p.Size *= scale end
	p.CFrame = cf
	p.Parent = parent
	return p
end
-- home(name) gives the folder for a part of the plane that can move or vanish
function M.build(W, home)
	for _, g in ipairs({ "main", "side", "lid", "vd", "hole", "torn", "sp" }) do
		for _, q in ipairs(by[g] or {}) do local p = copy(q, home(if g == "main" then "" else g), q.CFrame) if g == "main" and q:GetAttribute("k") ~= "Hull" then p.CastShadow = false end end
	end
	local z = string.split(Store:GetAttribute("rows"), ",")
	for _, g in ipairs({ "rowL", "rowR" }) do
		for _, t in ipairs(z) do
			t = tonumber(t)
			local torn = g == "rowL" and t / S > -46.6 and t / S < -33.4
			for _, q in ipairs(by[g] or {}) do copy(q, home(if torn then "side" else ""), q.CFrame + V(0, 0, t)).CastShadow = false end
		end
	end
	-- fire round the two holes
	local function fire(gn, x, y, zz, w)
		local p = Instance.new("Part")
		p.Size, p.Transparency, p.Anchored, p.CanCollide, p.CanTouch, p.CanQuery, p.CastShadow = V(w, 0.2, w) * S, 1, true, false, false, false, false
		p.CFrame = CFrame.new(x * S, y * S, zz * S)
		p.Parent = home(gn)
		local e = Instance.new("ParticleEmitter")
		e.Texture = "rbxasset://textures/particles/fire_main.dds"
		e.Color = ColorSequence.new(Color3.fromRGB(255, 214, 130), Color3.fromRGB(255, 90, 24))
		e.Size = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1.1 * w * S), NumberSequenceKeypoint.new(1, 0.25 * S) })
		e.Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0.9), NumberSequenceKeypoint.new(0.15, 0.25), NumberSequenceKeypoint.new(1, 1) })
		e.Lifetime, e.Rate, e.Speed, e.SpreadAngle = NumberRange.new(0.35, 0.7), 26, NumberRange.new(4, 8), Vector2.new(14, 14)
		e.Acceleration, e.LightEmission, e.LightInfluence, e.Rotation, e.RotSpeed = V(0, 4, 10), 1, 0, NumberRange.new(-20, 20), NumberRange.new(-60, 60)
		e.Parent = p
		local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness, l.Shadows = Color3.fromRGB(255, 150, 70), 14, 0.3, false l.Parent = p
	end
	for i = 0, 7 do local a = i / 8 * math.pi * 2 fire("hole", math.sin(a) * 2.05, -0.35, -20 + math.cos(a) * 2.05, 0.6) end
	for i = 0, 5 do fire("torn", -4.9, -4.85, -45 + i * 2.1, 0.8) end
	for _, zz in ipairs({ -46, -34 }) do for i = 0, 1 do fire("torn", -4.8, -4 + i * 1.5, zz, 0.6) end end
end
-- a thing in somebody's hands or in the air: the same kind of table as Rig.prop makes. at = where it sits in the thing it stands in for
function M.rig(Rig, name, parent, at, scale)
	if not by[name] then return nil end
	local r = Rig.new(parent)
	r.j.a = CFrame.new()
	for _, q in ipairs(by[name]) do
		local p = copy(q, r.m, CFrame.new(), scale)
		p.CastShadow = false
		r.n += 1
		r.parts[r.n], r.off[r.n], r.joint[r.n], r.col[r.n], r.neon[r.n] = p, at * CFrame.new(q.Position * (scale or 1)), "a", p.Color, false
	end
	r.hi = true
	return r
end
function M.onto(Rig, r, name, joint, turn) -- adds it to a figure
	for _, q in ipairs(by[name]) do
		local p = copy(q, r.m, CFrame.new())
		r.n += 1
		r.parts[r.n], r.off[r.n], r.joint[r.n], r.col[r.n], r.neon[r.n] = p, turn * CFrame.new(q.Position), joint, p.Color, false
	end
	r.j[joint] = r.j[joint] or CFrame.new()
	r.hi = true
end
M.cloud = Store and Store:GetAttribute("cloud") and string.split(Store:GetAttribute("cloud"), ",") or nil
return M

-- Makes parts. One line is one part
local M, cache = {}, {}
function M.hex(c) local h = cache[c] if not h then h = Color3.fromHex(c) cache[c] = h end return h end
local E = Enum.Material
M.MAT = { s = E.SmoothPlastic, w = E.WoodPlanks, l = E.Wood, m = E.Metal, c = E.Concrete, b = E.Brick, g = E.Glass, n = E.Neon, a = E.Asphalt, f = E.Fabric, r = E.Slate, k = E.CorrodedMetal, d = E.DiamondPlate, p = E.Pebble, o = E.Rock, t = E.Cobblestone }
local KIND = { Wedge = "WedgePart", Corner = "CornerWedgePart" }
function M.part(parent, cf, size, c, mat, kind, solid)
	local p = Instance.new(KIND[kind] or "Part")
	p.Anchored, p.TopSurface, p.BottomSurface = true, Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
	if kind == "Cyl" or kind == "Post" then p.Shape = Enum.PartType.Cylinder elseif kind == "Ball" then p.Shape = Enum.PartType.Ball end
	if kind == "Post" then p.Size = Vector3.new(size.Y, size.X, size.Z) cf = cf * CFrame.Angles(0, 0, math.pi / 2) else p.Size = size end -- a cylinder that stands up
	p.CFrame, p.Color, p.Material = cf, M.hex(c), M.MAT[mat or "s"]
	if mat == "g" then p.Transparency, p.Reflectance = 0.45, 0.15 end
	if mat == "n" then p.CastShadow = false end
	if solid == false then p.CanCollide, p.CanQuery = false, false end
	p.CanTouch = false
	p.Parent = parent
	return p
end
-- a hand that puts things down around one point: b(x, y, z, width, height, depth, colour, material, turnY, turnX, turnZ, kind, solid)
function M.at(parent, origin)
	return function(x, y, z, w, h, d, c, mat, ry, rx, rz, kind, solid)
		return M.part(parent, origin * CFrame.new(x, y, z) * CFrame.Angles(0, ry or 0, 0) * CFrame.Angles(rx or 0, 0, rz or 0), Vector3.new(w, h, d), c, mat, kind, solid)
	end
end
function M.words(part, face, text, c, font)
	local g = Instance.new("SurfaceGui") g.Face, g.SizingMode, g.PixelsPerStud = face, Enum.SurfaceGuiSizingMode.PixelsPerStud, 22
	local t = Instance.new("TextLabel") t.Size, t.BackgroundTransparency, t.TextScaled, t.Font, t.TextColor3, t.Text = UDim2.fromScale(1, 1), 1, true, font or Enum.Font.Oswald, M.hex(c), text
	t.Parent = g g.Parent = part
	return t
end
function M.light(parent, at, c, range, bright)
	local p = M.part(parent, CFrame.new(at), Vector3.new(0.4, 0.4, 0.4), c, "s", nil, false) p.Transparency, p.Name = 1, "Glow"
	local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness, l.Parent = M.hex(c), range, bright, p
	return l
end
return M

-- What every gun looks like. Pieces around the grip: { x, y, z, width, height, depth, colour, material, turnX, kind }. The barrel points to -z
local G = {}
local BLK, STEEL, MID, WOOD, TAN, GOLD, GREEN = "141517", "2b2e33", "1d1f22", "5b3d22", "8a7a58", "d8a52a", "46503a"
local function long(l, stock) -- a body, a barrel and a stock, which most long guns share
	return { { 0, 0.55, -l * 0.2, 0.4, 0.52, l * 0.62, MID, "m" }, { 0, 0.62, -l * 0.72, 0.18, 0.18, l * 0.56, BLK, "m" }, { 0, 0.42, l * 0.27, 0.32, 0.6, l * 0.34, stock, stock == WOOD and "l" or "s" } }
end
local MAKE = {
	pistol = function(l, a) a({ 0, 0.6, -l * 0.35, 0.34, 0.42, l, STEEL, "m" }, { 0, 0.36, -l * 0.3, 0.26, 0.16, l * 0.7, BLK, "s" }, { 0, 0.86, -l * 0.78, 0.08, 0.1, 0.1, "e8e4d8", "s" }) end,
	revolver = function(l, a) a({ 0, 0.62, -l * 0.62, 0.22, 0.3, l * 0.8, "8d9299", "m" }, { 0, 0.55, -l * 0.12, 0.5, 0.5, 0.6, "6d7276", "m", 0, "Cyl" }, { 0, 0.4, 0.05, 0.3, 0.7, 0.4, WOOD, "l", 0.2 }, { 0, 0.82, -l * 0.95, 0.07, 0.12, 0.12, BLK, "s" }) end,
	gold = function(l, a) a({ 0, 0.62, -l * 0.6, 0.26, 0.36, l * 0.82, GOLD, "m" }, { 0, 0.55, -l * 0.12, 0.52, 0.52, 0.62, "f0c85a", "m", 0, "Cyl" }, { 0, 0.4, 0.05, 0.32, 0.72, 0.42, "3f5a3a", "l", 0.2 }, { 0, 0.84, -l * 0.5, 0.1, 0.1, l * 0.6, "fff0b0", "m" }) end,
	wasp = function(l, a) a({ 0, 0.6, -l * 0.3, 0.38, 0.5, l, MID, "s" }, { 0, 0.62, -l * 0.9, 0.18, 0.18, 0.4, BLK, "m" }, { 0, -0.15, -0.25, 0.26, 1, 0.34, STEEL, "m", 0.12 }, { 0, 0.62, 0.5, 0.1, 0.14, 0.9, STEEL, "m" }) end,
	smg = function(l, a) a({ 0, 0.58, -l * 0.2, 0.38, 0.52, l * 0.8, MID, "m" }, { 0, 0.62, -l * 0.76, 0.18, 0.18, l * 0.46, BLK, "m" }, { 0, 0, -l * 0.34, 0.26, 1.1, 0.36, STEEL, "s", -0.2 }, { 0, 0.5, l * 0.32, 0.14, 0.5, l * 0.3, STEEL, "m" }, { 0, 0.94, -l * 0.2, 0.14, 0.18, 0.4, BLK, "m" }) end,
	shotgun = function(l, a) a(table.unpack(long(l, WOOD))) a({ 0, 0.36, -l * 0.6, 0.34, 0.32, l * 0.3, WOOD, "l" }, { 0, 0.4, -l * 0.78, 0.16, 0.16, l * 0.4, STEEL, "m" }) end,
	sweeper = function(l, a) a(table.unpack(long(l, BLK))) a({ 0, 0.16, -l * 0.36, 0.55, 1.05, 1.05, STEEL, "m", 0, "Cyl" }, { 0, 0.3, -l * 0.72, 0.3, 0.7, 0.3, BLK, "s" }, { 0, 0.62, -l * 0.98, 0.3, 0.3, 0.24, STEEL, "m" }) end,
	rifle = function(l, a) a(table.unpack(long(l, MID))) a({ 0, 0.02, -l * 0.3, 0.26, 1.05, 0.42, STEEL, "s", -0.22 }, { 0, 0.52, -l * 0.58, 0.4, 0.4, l * 0.26, GREEN, "s" }, { 0, 0.98, -l * 0.15, 0.24, 0.3, 0.6, BLK, "m" }) end,
	dmr = function(l, a) a(table.unpack(long(l, TAN))) a({ 0, 0.08, -l * 0.26, 0.26, 0.8, 0.4, STEEL, "s", -0.1 }, { 0, 0.5, -l * 0.5, 0.42, 0.4, l * 0.3, TAN, "s" }, { 0, 1, -l * 0.16, 0.28, 0.28, 1.1, BLK, "m" }, { 0, 1, -l * 0.16 - 0.56, 0.36, 0.36, 0.14, "3a5a7a", "g" }) end,
	sniper = function(l, a) a(table.unpack(long(l, WOOD))) a({ 0, 1.05, -l * 0.18, 0.32, 0.32, 1.5, BLK, "m" }, { 0, 1.05, -l * 0.18 - 0.75, 0.4, 0.4, 0.2, "3a5a7a", "g" }, { 0, 0.2, -l * 0.24, 0.26, 0.5, 0.5, STEEL, "s" }, { 0.2, 0.2, -l * 0.62, 0.08, 0.9, 0.08, BLK, "m", 0.5 }, { -0.2, 0.2, -l * 0.62, 0.08, 0.9, 0.08, BLK, "m", 0.5 }) end,
	lmg = function(l, a) a(table.unpack(long(l, BLK))) a({ 0, 0.1, -l * 0.24, 0.8, 0.8, 0.9, GREEN, "s" }, { 0, 0.62, -l * 0.62, 0.36, 0.36, l * 0.34, STEEL, "m" }, { 0, 1, -l * 0.3, 0.12, 0.4, 0.8, STEEL, "m" }, { 0.24, 0.16, -l * 0.86, 0.09, 1.1, 0.09, BLK, "m", 0.4 }, { -0.24, 0.16, -l * 0.86, 0.09, 1.1, 0.09, BLK, "m", 0.4 }) end,
	thumper = function(l, a) a({ 0, 0.6, -l * 0.62, 0.66, l * 0.6, 0.66, GREEN, "m", math.pi / 2, "Tube" }, { 0, 0.5, -l * 0.18, 0.95, 1, 1, STEEL, "m", 0, "Cyl" }, { 0, 0.45, l * 0.26, 0.3, 0.6, l * 0.36, WOOD, "l" }, { 0, 0.2, -l * 0.55, 0.28, 0.7, 0.3, BLK, "s" }, { 0, 1.05, -l * 0.3, 0.1, 0.4, 0.1, BLK, "m" }) end,
	rocket = function(l, a) a({ 0, 0.95, -0.2, 0.7, l, 0.7, GREEN, "m", math.pi / 2, "Tube" }, { 0, 0.95, -l * 0.55, 0.95, 0.5, 0.95, "38402e", "m", math.pi / 2, "Tube" }, { 0, 0.95, l * 0.5, 1, 0.5, 1, "38402e", "m", math.pi / 2, "Tube" }, { 0, 0.95, -l * 0.62, 0.5, 0.7, 0.5, "a82a1c", "s", math.pi / 2, "Tube" }, { 0.45, 1.3, -0.5, 0.2, 0.4, 0.5, BLK, "s" }, { 0, 0.3, -0.9, 0.26, 0.7, 0.3, BLK, "s" }) end,
	bat = function(l, a) a({ 0, 0.3, -l * 0.62, 0.46, l * 0.62, 0.46, "b98a52", "l", math.pi / 2, "Tube" }, { 0, 0.3, -l * 0.2, 0.28, l * 0.5, 0.28, "a87a44", "l", math.pi / 2, "Tube" }, { 0, 0.3, 0.12, 0.4, 0.14, 0.4, BLK, "s", math.pi / 2, "Tube" }) end,
}
function G.pieces(id, l) local o = {} MAKE[id](l, function(...) for _, q in ipairs({ ... }) do table.insert(o, q) end end) return o end
-- puts the pieces on a part, welded
function G.dress(M, base, id, l, parent, scale)
	local k = scale or 1
	for _, q in ipairs(G.pieces(id, l)) do
		local tube = q[10] == "Tube" -- a cylinder with its length along the second size
		local size = tube and Vector3.new(q[5], q[4], q[6]) or Vector3.new(q[4], q[5], q[6])
		local e = M.part(nil, base.CFrame, size * k, q[7], q[8], (tube or q[10] == "Cyl") and "Cyl" or nil, false)
		e.Anchored, e.Massless = false, true
		local w = Instance.new("Weld") w.Part0, w.Part1 = base, e
		w.C0 = CFrame.new(q[1] * k, q[2] * k, q[3] * k) * (tube and CFrame.Angles(0, math.pi / 2, 0) or CFrame.Angles(q[9] or 0, 0, 0))
		e.CFrame = base.CFrame * w.C0 w.Parent = e e.Parent = parent
	end
end
return G

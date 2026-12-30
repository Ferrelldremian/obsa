-- Cars: how they look and how they drive. The same code builds the real ones (server) and the drawn ones (screens)
local M = require(script.Parent:WaitForChild("Make"))
local V, hex = Vector3.new, M.hex
local C = {}
-- top in studs a second (about km/h on the dial), acc in studs a second squared
C.LIST = {
	dart = { n = "Old Dart", look = "sedan", price = 0, top = 98, acc = 40, grip = 0.86, hp = 220, c = "7d6248", rust = true },
	mule = { n = "Mule Pickup", look = "pickup", price = 2500, top = 108, acc = 46, grip = 0.9, hp = 380, c = "35506b" },
	county = { n = "County Wagon", look = "suv", price = 5200, top = 118, acc = 50, grip = 0.94, hp = 400, c = "3d4a3a" },
	brawler = { n = "Brawler 440", look = "muscle", price = 11000, top = 146, acc = 68, grip = 0.9, hp = 320, c = "8f1f1c" },
	kaido = { n = "Kaido RS", look = "coupe", price = 19000, top = 156, acc = 70, grip = 1.08, hp = 260, c = "e8e8ea" },
	sable = { n = "Sable GT", look = "coupe", price = 34000, top = 170, acc = 78, grip = 1.12, hp = 280, c = "20242c" },
	vanta = { n = "Vanta V12", look = "super", price = 78000, top = 192, acc = 92, grip = 1.22, hp = 280, c = "c98a12" },
	cruiser = { n = "Sheriff Cruiser", look = "sedan", top = 148, acc = 68, grip = 1.04, hp = 360, c = "20242c", police = true },
	vault = { n = "Cash Truck", look = "van", top = 84, acc = 34, grip = 0.9, hp = 700, c = "5d6660", cash = true },
	quad = { n = "Mudcat Quad", look = "quad", price = 1600, top = 104, acc = 62, grip = 0.98, hp = 160, c = "a34a1e" },
	goat = { n = "Goat 250", look = "dirt", price = 3200, top = 128, acc = 78, grip = 1, hp = 130, c = "3f7a3a" },
	hornet = { n = "Hornet 600", look = "bike", price = 9500, top = 178, acc = 92, grip = 1.08, hp = 130, c = "c9a227" },
	ridge = { n = "Ridgeback 4x4", look = "lifted", price = 14500, top = 128, acc = 60, grip = 1, hp = 640, c = "8f1f1c" },
	duchess = { n = "Duchess '59", look = "classic", price = 15500, top = 138, acc = 58, grip = 0.9, hp = 360, c = "6fa8a0" },
	rally = { n = "Comet Rally", look = "hatch", price = 26000, top = 158, acc = 86, grip = 1.24, hp = 300, c = "2f5a8f", stripe = "f2e9d2" },
	rig = { n = "Big Rig", look = "rig", price = 29000, top = 112, acc = 48, grip = 0.96, hp = 1500, c = "2f3f5a" },
	bastion = { n = "Bastion", look = "armour", price = 62000, top = 126, acc = 54, grip = 0.98, hp = 1700, c = "3b4046" },
	heli = { n = "Dragonfly", look = "heli", price = 120000, top = 150, acc = 60, grip = 1, hp = 420, c = "a8332a", fly = true },
	phantom = { n = "Phantom GT-X", look = "hyper", price = 165000, top = 214, acc = 106, grip = 1.3, hp = 300, c = "2a2c33" },
	eagle = { n = "Police Helicopter", look = "heli", top = 150, acc = 60, grip = 1, hp = 380, c = "20242c", police = true, fly = true },
	taxi = { n = "County Cab", look = "sedan", top = 116, acc = 48, grip = 0.92, hp = 260, c = "d8a52a", taxi = true },
	bus = { n = "County Bus", look = "bus", top = 92, acc = 32, grip = 0.9, hp = 900, c = "d89a1e" },
	van = { n = "Hauler Van", look = "van", price = 3800, top = 100, acc = 40, grip = 0.86, hp = 460, c = "b9b5aa" },
}
C.SHOP = { "quad", "mule", "goat", "van", "county", "hornet", "brawler", "ridge", "duchess", "kaido", "rally", "rig", "sable", "bastion", "vanta", "heli", "phantom" }
C.TRAFFIC = { "dart", "mule", "county", "van", "brawler", "county", "dart", "mule", "taxi", "bus", "duchess", "ridge", "hornet", "kaido", "taxi", "rig" }
C.PAINT = { "7d6248", "35506b", "3d4a3a", "8f1f1c", "e8e8ea", "20242c", "c98a12", "5c5f66", "1f5b50", "6a3f73", "b9b5aa", "a34a1e" }
C.R = 1.4 -- wheel
-- L length, W width, hood and trunk lengths, ch cabin height, wl and rl how long the front and rear windows lean
C.LOOK = {
	sedan = { L = 18.4, W = 7.4, hood = 5, trunk = 3.4, ch = 2.55, wl = 2.4, rl = 1.9 }, coupe = { L = 17.4, W = 7.4, hood = 5.4, trunk = 1.9, ch = 2.35, wl = 2.9, rl = 3.6, wing = 0.9 },
	muscle = { L = 18.8, W = 7.7, hood = 6.6, trunk = 2.6, ch = 2.35, wl = 2.3, rl = 3, scoop = true }, super = { L = 17.6, W = 8, hood = 3.7, trunk = 1, ch = 2.2, wl = 4, rl = 5.2, wing = 1.5, low = 0.15 },
	pickup = { L = 20, W = 7.8, hood = 5, trunk = 7, ch = 2.8, wl = 1.8, rl = 0.5, bed = true, up = 0.35 }, suv = { L = 18.6, W = 7.8, hood = 4.6, trunk = 0.4, ch = 2.95, wl = 2, rl = 0.9, up = 0.3, rack = true },
	van = { L = 21, W = 8.2, hood = 2.6, trunk = 0.2, ch = 4.6, wl = 1.9, rl = 0.2, box = true, up = 0.3 },
	hatch = { L = 15.8, W = 7.2, hood = 4.2, trunk = 0.4, ch = 2.6, wl = 2.4, rl = 1.7, lid = true }, hyper = { L = 18.4, W = 8.2, hood = 3.4, trunk = 0.8, ch = 2, wl = 4.8, rl = 6.2, wing = 1, low = 0.2, glow = true },
	classic = { L = 20.4, W = 7.8, hood = 6.4, trunk = 5.2, ch = 2.3, wl = 1.9, rl = 1.4, open = true }, lifted = { L = 20, W = 8.2, hood = 5, trunk = 6.6, ch = 2.9, wl = 1.8, rl = 0.5, bed = true, up = 0.9, R = 1.9, bars = true },
	armour = { L = 19.4, W = 8.4, hood = 4.4, trunk = 0.4, ch = 3.1, wl = 1.4, rl = 0.6, up = 0.45, R = 1.65, plates = true },
	-- these have a shape of their own. seats: x, y, z · at: where the wheels are drawn
	bike = { L = 8.8, W = 3.6, R = 1.35, own = "bike", lean = true, seats = { { 0, 0.9, 0.7 }, { 0, 1.15, 2.1 } }, axle = 2.9 }, dirt = { L = 8.6, W = 3.6, R = 1.4, own = "bike", lean = true, dirt = true, seats = { { 0, 1.15, 0.7 }, { 0, 1.2, 2 } }, axle = 2.85 },
	quad = { L = 9.4, W = 6.2, R = 1.3, own = "quad", seats = { { 0, 1, 0.8 }, { 0, 1.1, 2.4 } }, axle = 2.9 },
	rig = { L = 24, W = 8.4, R = 1.75, own = "rig", seats = { { -1.7, 2.4, -1.8 }, { 1.7, 2.4, -1.8 } }, axle = 8 }, bus = { L = 30, W = 8.8, R = 1.7, own = "bus", seats = { { -2.2, 1.4, -11.4 }, { 2.4, 1.4, -6 }, { -2.4, 1.4, -2 }, { 2.4, 1.4, 2 } }, axle = 9.6 },
	heli = { L = 16, W = 6.4, own = "heli", seats = { { -1.2, -0.1, -3 }, { 1.2, -0.1, -3 }, { -1.2, -0.1, 0.6 }, { 1.2, -0.1, 0.6 } }, axle = 3.6 },
}
local OWN = {}
function OWN.bike(q, k, c, add)
	local dark, chrome = "17181b", "8d9299"
	local up = k.dirt and 0.4 or 0
	add("Block", 0, 0.7 + up, -0.7, 1.05, 0.8, 2, c, "s") add("Block", 0, -0.3, 0.05, 0.9, 1.2, 1.9, "2a2c30", "m") add("Block", 0, 0.62 + up, 1.3, 0.85, 0.36, k.dirt and 3 or 2.2, dark, "f")
	add("Wedge", 0, 1 + up, 2.9, 0.7, 0.55, 1.6, c, "s", math.pi) add("Block", 0, 0.2, 1.9, 0.5, 0.4, 2.2, "2a2c30", "m", 0, 0.35)
	for s = -1, 1, 2 do add("Block", s * 0.36, 0.1, -2.5, 0.16, 2.6, 0.16, chrome, "m", 0, -0.32) add("Block", s * 0.95, 1.5 + up, -1.85, 0.7, 0.2, 0.2, dark, "s") add("Block", s * 0.7, -0.75, 0.5, 0.5, 0.12, 0.5, chrome, "m") end
	add("Block", 0, 1.45 + up, -1.9, 2, 0.12, 0.12, chrome, "m") add("Cyl", 0.62, -0.4 + up, 1.9, 2.6, 0.42, 0.42, chrome, "m", math.pi / 2)
	if k.dirt then add("Block", 0, 0.75, -2.9, 0.7, 0.12, 2.2, c, "s", 0, 0.1) add("Block", 0, 1.35, -2.35, 1, 0.9, 0.2, c, "s", 0, -0.25) add("Block", 0, 1.35, -2.5, 0.5, 0.4, 0.16, "fff3d6", "n", 0, 0, 0, "head")
	else add("Wedge", 0, 0.95, -2.35, 1.25, 1.2, 1.5, c, "s") add("Wedge", 0, 1.75, -2.05, 0.9, 0.5, 0.8, "3a5a7a", "g") add("Block", 0, 0.7, -3.08, 0.7, 0.34, 0.16, "fff3d6", "n", 0, 0, 0, "head") for s = -1, 1, 2 do add("Block", s * 0.56, 0.15, -0.9, 0.12, 1.1, 2, c, "s") end end
	add("Block", 0, 1.05 + up, 3.66, 0.5, 0.18, 0.12, "c01818", "n", 0, 0, 0, "tail")
end
function OWN.quad(q, k, c, add)
	local dark, chrome = "17181b", "8d9299"
	add("Block", 0, 0.35, 0, 2.1, 1, 6.4, dark, "s") add("Block", 0, 0.95, -1.4, 1.9, 0.8, 2.6, c, "s") add("Block", 0, 1, 1.4, 1.5, 0.5, 2.8, dark, "f")
	for s = -1, 1, 2 do for e = -1, 1, 2 do add("Block", s * 2.1, 0.75, e * 2.9, 2, 0.24, 3, c, "s", 0, e * 0.12) end add("Block", s * 0.8, 1.9, -1.7, 1.2, 0.2, 0.2, dark, "s") add("Block", s * 1, 0.85, -4.1, 0.8, 0.45, 0.2, "fff3d6", "n", 0, 0, 0, "head") add("Block", s * 0.8, 0.8, 4.2, 0.7, 0.3, 0.2, "c01818", "n", 0, 0, 0, "tail") end
	add("Block", 0, 1.5, -1.8, 0.24, 1, 0.24, chrome, "m", 0, -0.3) for e = -1, 1, 2 do for i = -2, 2 do add("Block", i * 0.6, 1.2, e * 3.4, 0.12, 0.12, 1.7, chrome, "m") end add("Block", 0, 1.2, e * 3.4, 2.7, 0.12, 0.12, chrome, "m") end
	add("Block", 0, 0.3, -4.4, 2.6, 0.9, 0.2, chrome, "m")
end
function OWN.rig(q, k, c, add)
	local dark, chrome, glass = "17181b", "9aa0a8", "1b222b"
	add("Block", 0, -0.2, 1, 3.4, 0.9, 22, dark, "s") add("Block", 0, 1.6, -8.6, 5, 3, 6.4, c, "s") add("Block", 0, 1.5, -11.9, 4.6, 2.8, 0.3, chrome, "d") add("Block", 0, -0.2, -11.9, 8, 1.3, 0.7, chrome, "m")
	add("Block", 0, 2.4, -2, 7.6, 4.6, 7, c, "s") add("Wedge", 0, 5.7, -4, 7.2, 2, 3, glass, "g") add("Block", 0, 5.7, -0.5, 7.4, 2, 4, c, "s") add("Block", 0, 7.4, 0.4, 6.8, 1.6, 2.6, c, "s", 0, -0.25) add("Block", 0, 4.5, 3.4, 7.4, 6.4, 3.8, c, "s")
	for s = -1, 1, 2 do
		add("Block", s * 3.82, 4.9, -2.4, 0.12, 1.9, 3.2, glass, "g") add("Block", s * 3.3, 0.5, -8.6, 1.8, 0.4, 5, c, "s") add("Cyl", s * 3.4, -0.2, 1.4, 5.2, 1.9, 1.9, chrome, "m", math.pi / 2) add("Cyl", s * 4, 5.6, 1.4, 9, 0.6, 0.6, chrome, "m", 0, 0, math.pi / 2)
		add("Block", s * 2.9, 1, -12, 1.5, 0.8, 0.2, "fff3d6", "n", 0, 0, 0, "head") add("Block", s * 2, 0.3, 12, 1.4, 0.4, 0.2, "c01818", "n", 0, 0, 0, "tail") add("Block", s * 3.4, 0.9, 8.3, 1.7, 0.2, 7, dark, "s") add("Block", s * 4.3, 4.6, -4.6, 0.3, 1.6, 0.8, chrome, "m")
	end
	for i = -2, 2 do add("Block", i * 1.4, 8.35, -0.7, 0.5, 0.25, 0.3, "ffb040", "n") end add("Block", 0, 0.7, 8, 3.2, 0.5, 4, chrome, "m")
end
function OWN.bus(q, k, c, add)
	local dark, glass = "17181b", "1b222b"
	add("Block", 0, 1.5, 0, 8.6, 4, 29, c, "s") add("Block", 0, 4.6, 0, 8.4, 2.4, 28.6, glass, "g") add("Block", 0, 6.4, 0, 8.6, 1.3, 29, c, "s") add("Block", 0, 7.2, 0, 7.4, 0.4, 27, "e8e4d8", "s") add("Block", 0, -0.7, 0, 7.6, 0.6, 28, dark, "s")
	for i = -4, 4 do for s = -1, 1, 2 do add("Block", s * 4.2, 4.6, i * 3.1, 0.24, 2.4, 0.5, c, "s") end end
	for s = -1, 1, 2 do add("Block", s * 4.32, 1.8, 0, 0.1, 0.5, 28, dark, "s") add("Block", s * 3.3, 0.8, -14.55, 1.3, 0.8, 0.2, "fff3d6", "n", 0, 0, 0, "head") add("Block", s * 3.4, 1.2, 14.55, 1, 1.2, 0.2, "c01818", "n", 0, 0, 0, "tail") for _, z in ipairs({ -9.6, 9.6 }) do add("Cyl", s * 3.9, -0.6, z, 1.1, 4.1, 4.1, "0c0d0f", "s") end end
	add("Block", 0, -0.2, -14.7, 8.6, 0.8, 0.5, dark, "s") add("Block", 0, 6.5, -14.55, 5, 0.9, 0.2, "ffce6b", "n") add("Block", 4.33, 3.2, -11.6, 0.1, 5, 2.8, glass, "g")
end
function OWN.heli(q, k, c, add)
	local dark, chrome, glass = "17181b", "8d9299", "1f2a36"
	add("Block", 0, 0.9, -1.2, 5.4, 3, 6.6, c, "s") add("Block", 0, 2.7, -1.6, 5.2, 1.6, 5.4, glass, "g") add("Wedge", 0, 1.9, -6, 5.2, 3.2, 3, glass, "g") add("Wedge", 0, -0.05, -5.7, 5.2, 1.2, 2.4, c, "s", math.pi, 0, math.pi) add("Block", 0, 3.7, -0.8, 4.4, 0.7, 5.6, c, "s")
	add("Wedge", 0, 1.9, 3.3, 5, 3.4, 2.6, c, "s", math.pi) add("Block", 0, 2, 7.6, 1.2, 1.2, 9.4, c, "s") add("Wedge", 0, 4, 11.8, 0.35, 3.2, 2.2, c, "s") add("Block", 0, 2.4, 10.4, 5, 0.2, 1.3, dark, "s")
	for s = -1, 1, 2 do add("Block", s * 2.5, -2.05, -0.8, 0.34, 0.34, 10, dark, "m") add("Block", s * 2.5, -1.9, -6, 0.34, 0.34, 1.2, dark, "m", 0, 0.6) for e = -1, 1, 2 do add("Block", s * 2.3, -1.3, -0.8 + e * 2.6, 0.24, 1.7, 0.24, dark, "m", 0, 0, s * 0.25) end add("Block", s * 2.73, 0.9, -1.2, 0.1, 0.4, 6.4, q.police and "e8e4d8" or "f2e9d2", "s") end
	add("Block", 0, 4.5, -0.8, 0.5, 1.2, 0.5, chrome, "m") add("Block", 0, 5.1, -0.8, 24, 0.12, 0.9, dark, "s", 0, 0, 0, "Rotor") add("Block", 0, 5.1, -0.8, 0.9, 0.12, 24, dark, "s", 0, 0, 0, "Rotor") add("Block", 0.45, 3.4, 12, 0.1, 4.4, 0.35, dark, "s", 0, 0, 0, "Tail")
	add("Block", 0, -0.7, -5.6, 1, 0.4, 0.4, "fff3d6", "n", 0, 0, 0, "head")
	if q.police then add("Block", -0.6, -0.9, 0.4, 0.9, 0.3, 0.9, "ff2a2a", "n", 0, 0, 0, "red") add("Block", 0.6, -0.9, 0.4, 0.9, 0.3, 0.9, "2a5bff", "n", 0, 0, 0, "blue") end
end
-- the pieces of one car around the middle of its body: { kind, x, y, z, w, h, d, colour, material, turnY, turnX, turnZ, tag }
function C.pieces(key, paint)
	local q, o = C.LIST[key], {}
	local k = C.LOOK[q.look]
	local c = paint or q.c
	local L, W, up = k.L, k.W, k.up or 0
	local function add(...) table.insert(o, { ... }) end
	if k.own then OWN[k.own](q, k, c, add) return o, k end
	local dark, chrome = "15171b", "8d9299"
	local f, b = -L / 2, L / 2
	add("Block", 0, 0.05 + up, 0, W, 1.5, L - 1, c, "s") -- body
	add("Block", 0, -0.75 + up, 0, W - 0.7, 0.5, L - 1.6, dark, "s")
	add("Block", 0, -0.15 + up, f + 0.45, W - 0.2, 1.1, 0.9, c, "s") add("Block", 0, -0.15 + up, b - 0.45, W - 0.2, 1.1, 0.9, c, "s") -- noses
	add("Block", 0, -0.5 + up, f - 0.05, W - 0.9, 0.55, 0.5, dark, "s") add("Block", 0, -0.5 + up, b + 0.05, W - 0.9, 0.55, 0.5, dark, "s")
	add("Block", 0, 0.12 + up, f + 0.02, W * 0.42, 0.55, 0.2, dark, "d") -- grille
	for s = -1, 1, 2 do
		add("Block", s * (W / 2 - 1.05), 0.22 + up, f + 0.02, 1.5, 0.42, 0.2, "fff3d6", "n", 0, 0, 0, "head")
		add("Block", s * (W / 2 - 1), 0.25 + up, b - 0.02, 1.5, 0.34, 0.2, "c01818", "n", 0, 0, 0, "tail")
		add("Block", s * (W / 2 + 0.02), -0.25 + up, 0, 0.12, 0.3, L * 0.42, dark, "s") -- sills
		add("Block", s * (W / 2 + 0.3), 1.35 + up, f + k.hood + k.wl * 0.7, 0.6, 0.42, 0.35, c, "s") -- mirrors
		add("Block", s * (W / 2 + 0.03), 0.4 + up, 1.3, 0.1, 0.14, 0.8, chrome, "m")
		for _, z in ipairs({ f + 3.35, b - 3.45 }) do add("Cyl", s * (W / 2 - 0.42), -0.7 + up * 0.5, z, 0.95, 3.35 * (k.R or 1.4) / 1.4, 3.35 * (k.R or 1.4) / 1.4, "0c0d0f", "s") end -- wheel arches
	end
	local hy = 0.8 + up
	add("Wedge", 0, hy + 0.17, f + 0.5 + k.hood / 2, W - 0.5, 0.36, k.hood, c, "s") -- the bonnet rises to the window
	if k.bed then
		add("Block", 0, hy - 0.35, b - k.trunk / 2 - 0.4, W - 1, 0.2, k.trunk, dark, "d")
		for s = -1, 1, 2 do add("Block", s * (W / 2 - 0.25), hy + 0.35, b - k.trunk / 2 - 0.3, 0.5, 0.9, k.trunk + 0.4, c, "s") end
		add("Block", 0, hy + 0.35, b - 0.35, W, 0.9, 0.4, c, "s")
	elseif k.trunk > 0.6 then add("Wedge", 0, hy + 0.17, b - 0.5 - k.trunk / 2, W - 0.5, 0.36, k.trunk, c, "s", math.pi) end
	local z0, z1 = f + 0.5 + k.hood, b - 0.5 - k.trunk
	local cw, y = W - 0.7, hy + k.ch / 2
	local m0, m1 = z0 + k.wl, z1 - k.rl
	if k.open then -- no roof: a low windscreen, two benches and fins
		add("Wedge", 0, hy + 0.75, z0 + k.wl / 2, cw, 1.5, k.wl, "1b222b", "g") add("Block", 0, hy + 0.05, (z0 + z1) / 2 + 0.4, W - 1.4, 0.2, z1 - z0 - 1.6, "2a1c18", "f")
		for _, z in ipairs({ m0 + 2.3, m0 + 5.2 }) do add("Block", 0, hy + 0.5, z, W - 1.6, 1.3, 0.7, "e8e0cc", "f") end
		for s = -1, 1, 2 do add("Wedge", s * (W / 2 - 0.35), hy + 0.5, b - 2.6, 0.4, 1, 4.6, c, "s") add("Block", s * (W / 2 + 0.03), 0.05, 0, 0.1, 0.3, L - 2, "e8e4d8", "m") end add("Block", 0, -0.35, f - 0.1, W - 0.4, 0.4, 0.4, chrome, "m") add("Block", 0, -0.35, b + 0.1, W - 0.4, 0.4, 0.4, chrome, "m")
		return o, k
	end
	add("Wedge", 0, y, z0 + k.wl / 2, cw, k.ch, k.wl, "1b222b", "g")
	add("Wedge", 0, y, z1 - k.rl / 2, cw, k.ch, k.rl, "1b222b", "g", math.pi)
	if k.box then
		local cut = m0 + 3.4
		add("Block", 0, y, (m0 + cut) / 2, cw, k.ch, cut - m0, "1b222b", "g") add("Block", 0, y, (cut + m1) / 2, W - 0.2, k.ch, m1 - cut, c, "s")
		if q.cash then for s = -1, 1, 2 do add("Block", s * (W / 2), y, (cut + m1) / 2, 0.3, 0.7, m1 - cut - 0.6, "c9a227", "s") end add("Block", 0, y - 0.3, b - 0.5, W * 0.6, k.ch * 0.75, 0.3, "3b413d", "d") end
	else
		add("Block", 0, y - 0.1, (m0 + m1) / 2, cw, k.ch - 0.2, m1 - m0, "1b222b", "g")
		for s = -1, 1, 2 do add("Block", s * (cw / 2 - 0.05), y - 0.1, (m0 + m1) / 2 + 0.2, 0.24, k.ch - 0.1, 0.5, c, "s") end
	end
	add("Block", 0, hy + k.ch + 0.02, (m0 + m1) / 2, cw + 0.05, 0.26, m1 - m0 + 0.3, c, "s") -- roof
	if k.scoop then add("Wedge", 0, hy + 0.55, f + 4.2, 2.2, 0.5, 2.6, dark, "s") for s = -1, 1, 2 do add("Block", s * 1.4, hy + 0.36, f + 3.8, 0.9, 0.06, k.hood * 0.9, "e9e4d6", "s", 0, -0.052) end end
	if k.wing then add("Block", 0, hy + 0.5 + k.wing, b - 0.9, W - 0.6, 0.16, 1.4, dark, "s") for s = -1, 1, 2 do add("Block", s * (W / 2 - 1.2), hy + 0.2 + k.wing / 2, b - 0.9, 0.2, k.wing + 0.4, 0.8, dark, "s") end end
	if k.rack then for s = -1, 1, 2 do add("Block", s * (cw / 2 - 0.5), hy + k.ch + 0.35, (m0 + m1) / 2, 0.18, 0.18, m1 - m0, dark, "m") end end
	if q.rust then add("Block", W / 2 + 0.01, 0.2 + up, 3, 0.08, 0.8, 3, "5a3420", "k") add("Block", 0, hy + 0.24, f + 3, 3, 0.3, 2.4, "5a3420", "k") end
	if q.police then
		add("Block", 0, 0.2 + up, 0.6, W + 0.06, 1.2, 6.4, "e8e4d8", "s") add("Block", 0, hy + k.ch + 0.35, (m0 + m1) / 2, 4.6, 0.3, 0.9, dark, "s")
		add("Block", -1.3, hy + k.ch + 0.45, (m0 + m1) / 2, 1.9, 0.4, 0.8, "ff2a2a", "n", 0, 0, 0, "red") add("Block", 1.3, hy + k.ch + 0.45, (m0 + m1) / 2, 1.9, 0.4, 0.8, "2a5bff", "n", 0, 0, 0, "blue")
		add("Block", 0, -0.2 + up, f - 0.45, W * 0.55, 1.5, 0.3, dark, "m")
	end
	if q.taxi then add("Block", 0, hy + k.ch + 0.4, (m0 + m1) / 2, 2.8, 0.7, 0.9, "ffe9a8", "n") for s = -1, 1, 2 do for i = -4, 4 do add("Block", s * (W / 2 + 0.04), 0.45, i * 1.1, 0.06, 0.36, 0.55, i % 2 == 0 and "15171b" or "f2e9d2", "s") end end end
	if q.stripe then add("Block", 0, hy + k.ch + 0.17, (m0 + m1) / 2, 1.8, 0.06, m1 - m0, q.stripe, "s") for s = -1, 1, 2 do add("Block", s * (W / 2 + 0.04), 0.1, 0, 0.06, 0.5, L - 2.4, q.stripe, "s") end for i = -1, 1, 2 do add("Cyl", i * 1, 0.5, f - 0.2, 0.3, 1, 1, "ffe9a8", "n", math.pi / 2) end end
	if k.lid then add("Block", 0, hy + k.ch + 0.3, m1 + 0.8, cw, 0.14, 1.5, dark, "s", 0, -0.15) end
	if k.glow then for s = -1, 1, 2 do add("Block", s * (W / 2 - 0.3), -0.72, 0, 0.16, 0.1, L * 0.5, "4ad0ff", "n") add("Wedge", s * (W / 2 - 0.5), hy + 0.35, b - 2.2, 0.3, 0.9, 3.4, dark, "s") end add("Block", 0, 0.35, b - 0.02, W * 0.7, 0.12, 0.2, "ff3a2a", "n") end
	if k.bars then for s = -1, 1, 2 do add("Block", s * (cw / 2 - 0.3), hy + 1.6, m1 + 0.9, 0.3, 3.2, 0.3, chrome, "m") end add("Block", 0, hy + 3.2, m1 + 0.9, cw - 0.3, 0.3, 0.3, chrome, "m") for i = -1.5, 1.5 do add("Block", i * 1.4, hy + 3.6, m1 + 0.8, 0.9, 0.5, 0.4, "fff3d6", "n") end add("Block", 0, -0.1 + up, f - 0.5, W * 0.8, 1.6, 0.3, dark, "m") end
	if k.plates then for s = -1, 1, 2 do add("Block", s * (W / 2 + 0.1), 0.5 + up, 0.6, 0.3, 1.8, L * 0.46, "2a2d32", "d") add("Block", s * (cw / 2 + 0.05), y, (m0 + m1) / 2, 0.16, 0.9, (m1 - m0) * 0.8, "2a2d32", "d") end add("Block", 0, 0.1 + up, f - 0.6, W * 0.86, 1.8, 0.4, "2a2d32", "d") add("Block", 0, hy + k.ch + 0.4, (m0 + m1) / 2 + 1, 3, 0.6, 3, "2a2d32", "d") end
	for s = -1, 1, 2 do add("Cyl", s * 1.6, -0.75 + up, b + 0.1, 0.9, 0.4, 0.4, chrome, "m", math.pi / 2) end
	return o, k
end
function C.size(key) local k = C.LOOK[C.LIST[key].look] return V(k.W - 0.3, 2, k.L - 0.8), k end
function C.seat(key, i) -- where somebody sits
	local k = C.LOOK[C.LIST[key].look]
	if k.seats then local p = k.seats[i] return p and V(p[1], p[2], p[3]) end
	return V(i == 1 and -1.65 or 1.65, -0.55 + (k.up or 0) - (k.low or 0), -k.L / 2 + 1.5 + k.hood + k.wl)
end
function C.rad(key) return C.LOOK[C.LIST[key].look].R or C.R end
function C.shown(key) local k = C.LOOK[C.LIST[key].look] if k.lean then return { V(0, -0.95, -k.axle), V(0, -0.95, k.axle) } elseif k.own == "heli" then return {} end return C.wheels(key) end -- the wheels that are drawn
function C.wheels(key) local k = C.LOOK[C.LIST[key].look] local x, a, b = k.W / 2 - (k.lean and 0.3 or 0.45), k.axle and -k.axle or -k.L / 2 + 3.35, k.axle or k.L / 2 - 3.45 return { V(-x, -0.95, a), V(x, -0.95, a), V(-x, -0.95, b), V(x, -0.95, b) } end
-- builds a car. real = one that somebody can drive
function C.build(key, paint, cf, parent, real)
	local q = C.LIST[key]
	local size, k = C.size(key)
	local m = Instance.new("Model") m.Name = "Car"
	local root = Instance.new("Part")
	root.Name, root.Size, root.CFrame, root.Transparency, root.Anchored, root.CanTouch = "Root", size, cf, 1, true, false
	root.CustomPhysicalProperties = PhysicalProperties.new(1, 0.15, 0.1, 100, 1)
	root.CanCollide, root.CanQuery = real == true, true
	root.Parent = m m.PrimaryPart = root
	local list = C.pieces(key, paint)
	local hold, R = root, k.R or C.R
	if k.lean then -- a motorbike leans: everything sits on one part that every screen can tilt
		hold = Instance.new("Part") hold.Name, hold.Size, hold.Transparency, hold.Anchored, hold.CanCollide, hold.CanTouch, hold.CanQuery, hold.Massless, hold.CFrame = "Lean", V(0.4, 0.4, 0.4), 1, false, false, false, false, true, cf
		local w = Instance.new("Weld") w.Part0, w.Part1 = root, hold w.Parent = hold hold.Parent = m
	end
	local function stick(p, off, name) p.Name, p.Anchored, p.CanCollide, p.CanTouch, p.CanQuery, p.Massless = name or "P", false, false, false, false, true p.CFrame = cf * off local w = Instance.new("Weld") w.Part0, w.Part1, w.C0 = hold, p, off w.Parent = p p.Parent = m return w end
	for _, e in ipairs(list) do
		local p = M.part(nil, cf, V(e[5], e[6], e[7]), e[8], e[9], e[1], false)
		if e[9] == "g" then p.Transparency = 0.5 elseif e[8] == (paint or q.c) and e[9] == "s" and not q.rust then p.Reflectance = 0.06 end
		if e[13] == "head" then local l = Instance.new("SpotLight") l.Name, l.Face, l.Range, l.Angle, l.Brightness, l.Color, l.Enabled, l.Parent = "Beam", Enum.NormalId.Front, 60, 70, 2.4, hex("fff0d0"), false, p end
		stick(p, CFrame.new(e[2], e[3], e[4]) * CFrame.Angles(0, e[10] or 0, 0) * CFrame.Angles(e[11] or 0, 0, e[12] or 0), e[13])
	end
	for i, o in ipairs(C.shown(key)) do
		local thin = k.lean and 0.55 or 1
		local t = M.part(nil, cf, V(1.05 * thin, R * 2, R * 2), "17181a", "s", "Cyl", false) stick(t, CFrame.new(o), "Wheel" .. i)
		for n = 0, 1 do -- rims turn with the tyre
			local r = M.part(nil, cf, n == 0 and V(1.12 * thin, R * 1.3, R * 1.3) or V(1.16 * thin, R * 1.24, 0.42), n == 0 and "9aa0a8" or "4b4f56", "m", n == 0 and "Cyl" or nil, false)
			r.Name, r.Anchored, r.Massless = "Rim", false, true r.CFrame = cf * CFrame.new(o) local w = Instance.new("Weld") w.Part0, w.Part1 = t, r w.Parent = r r.Parent = m
		end
	end
	if real then
		for i, p in ipairs(k.seats or { { -1.65, 0 }, { 1.65, 0 }, { -1.65, 3.6 }, { 1.65, 3.6 } }) do
			if not k.seats and i > 2 and (k.bed or k.box or k.wl > 2.8) then break end
			local s = Instance.new(i == 1 and "VehicleSeat" or "Seat")
			s.Name, s.Size, s.Transparency, s.TopSurface = i == 1 and "Drive" or "Ride", V(2, 0.4, 2), 1, Enum.SurfaceType.Smooth
			if i == 1 then s.HeadsUpDisplay, s.MaxSpeed, s.Torque, s.TurnSpeed = false, 0, 0, 0 end
			stick(s, k.seats and CFrame.new(p[1], p[2], p[3]) or CFrame.new(p[1], -0.55 + (k.up or 0) - (k.low or 0), -k.L / 2 + 0.5 + k.hood + k.wl + 1 + p[2]))
			s.Name = i == 1 and "Drive" or "Ride" -- CanTouch is off: you get in with the button, never by bumping into it
		end
	end
	m.Parent = parent
	return m, root
end
---------------------------------------------------------------- driving. Four rays look for the road; each is a spring and a tyre
local SAG = 0.55
function C.new(root, key) return { root = root, q = C.LIST[key], w = C.wheels(key), R = C.rad(key), k = C.LOOK[C.LIST[key].look], I = math.min(1, C.LOOK[C.LIST[key].look].L ^ 2 / 320), rpm = 0, steer = 0, hit = { 0, 0, 0, 0 }, down = 0, slide = 0, boost = 1 } end
-- a helicopter: it wants a speed, a height and a direction, and leans to get them. climb: -1 to 1, nil without a pilot
local function fly(c, dt, gas, turn, climb, eng, cast)
	local r, q = c.root, c.q
	local cf, m, g, v = r.CFrame, r.AssemblyMass, workspace.Gravity, r.AssemblyLinearVelocity
	c.rpm += math.clamp((climb and 1 or 0) - c.rpm, -0.35 * dt, 0.7 * dt)
	local down = 0
	for _, o in ipairs(c.w) do
		local from = cf * V(o.X, 0.7, o.Z) local len = 0.7 + 0.95 + C.R + SAG
		local at, _, d = cast(from, -cf.UpVector * len)
		if at then down += 1 r:ApplyImpulseAtPosition(cf.UpVector * math.clamp(m * g / 4 / SAG * (len - d) - m * 4.4 * r:GetVelocityAtPosition(from).Y, 0, m * g * 1.5) * dt, from) end
	end
	local look = V(cf.LookVector.X, 0, cf.LookVector.Z) look = look.Magnitude > 0.05 and look.Unit or V(0, 0, -1)
	local flat = V(v.X, 0, v.Z)
	local top = q.top * (1 + 0.04 * (eng or 0))
	if climb and c.rpm > 0.75 then
		local ground = down > 0 and climb <= 0
		local want = ground and Vector3.zero or look * (gas > 0 and gas * top or gas * top * 0.45)
		local up = climb * (climb > 0 and 38 or 30) if cf.Position.Y > 560 then up = math.min(up, 0) end
		local a = (want - flat) * (ground and 3 or 0.9) if a.Magnitude > q.acc then a = a.Unit * q.acc end
		r:ApplyImpulse((a + V(0, ground and 0 or math.clamp((up - v.Y) * 3, -90, 90) + g, 0)) * m * dt)
	else -- no power: it sinks, but not like a stone
		if down == 0 then r:ApplyImpulse(V(-v.X * 0.5, g + math.clamp((-17 - v.Y) * 3, -g, 90), -v.Z * 0.5) * m * dt) else r:ApplyImpulse(-flat * m * math.min(1, dt * 5)) end
	end
	local f = down == 0 and math.clamp(flat:Dot(look) / top, -0.5, 1) or 0
	local side = look:Cross(Vector3.yAxis)
	local goal = (Vector3.yAxis + look * (f * 0.2 + (down == 0 and gas * 0.16 or 0)) + side * (down == 0 and turn * (0.12 + math.abs(f) * 0.3) or 0)).Unit
	local av, up = r.AssemblyAngularVelocity, cf.UpVector
	local yaw = down == 0 and -turn * 1.7 or 0
	local z = r.Size local e = cf:VectorToObjectSpace(up:Cross(goal) * 3.4 + up * yaw - av) -- how much faster it should turn, around each of its own axes
	r:ApplyAngularImpulse(cf:VectorToWorldSpace(V(e.X * (z.Y ^ 2 + z.Z ^ 2), e.Y * (z.X ^ 2 + z.Z ^ 2), e.Z * (z.X ^ 2 + z.Y ^ 2)) / 12) * m * math.min(1, 7 * dt))
	c.down, c.slide, c.speed, c.steer = down, 0, flat:Dot(look), 0
	return down
end
function C.step(c, dt, gas, turn, hand, nitro, eng, tyre, cast, climb)
	local r, q = c.root, c.q
	dt = math.min(dt, 1 / 30)
	if q.fly then return fly(c, dt, gas, turn, climb, eng, cast) end
	local cf, m, g = r.CFrame, r.AssemblyMass, workspace.Gravity
	local v = r.AssemblyLinearVelocity
	local up, look = cf.UpVector, cf.LookVector
	local speed = v:Dot(look)
	local fast = math.abs(speed)
	local top = q.top * (1 + 0.05 * (eng or 0)) * (nitro and 1.18 or 1)
	local pull = q.acc * (1 + 0.08 * (eng or 0)) * (nitro and 1.8 or 1)
	local grip = q.grip * (1 + 0.045 * (tyre or 0))
	c.steer += (turn * 0.62 / (1 + (fast / 46) ^ 1.35) - c.steer) * math.min(1, dt * 9)
	local down, slide = 0, 0
	local front = (cf * CFrame.Angles(0, -c.steer, 0)).LookVector
	for i = 1, 4 do
		local o = c.w[i]
		local from = cf * V(o.X, 0.7, o.Z)
		local len = 0.7 - o.Y + c.R + SAG
		local at, n, dist = cast(from, -up * len)
		c.hit[i] = 0
		if at then
			down += 1
			local press = len - dist
			c.hit[i] = press - SAG
			local pv = r:GetVelocityAtPosition(from)
			local f = math.clamp(m * g / 4 / SAG * press - m * 4.4 * pv:Dot(up), 0, m * g * 1.5)
			local dir = i <= 2 and front or look
			local side = dir:Cross(n)
			if side.Magnitude > 0.05 then
				side = side.Unit dir = n:Cross(side)
				local vs, vf = pv:Dot(side), pv:Dot(dir)
				local most = math.max(f, m * g * 0.12) * grip * (i > 2 and (hand and 0.4 or 1) or 1.02)
				local long = 0
				if gas ~= 0 and (gas > 0) == (speed > -2) and not (gas < 0 and speed < -38) then long = i > 2 and m * pull / 2 * gas * math.max(0, 1 - (fast / top) ^ 2) or 0
				elseif gas ~= 0 then long = -math.sign(vf) * m * 30 * math.min(1, math.abs(vf) / 4)
				else long = -math.clamp(vf * 1.2, -1, 1) * m * 2.4 end
				if gas > 0 and look.Y > 0 and i > 2 then long += m * g * look.Y * 0.65 / 2 * gas end -- weak cars still climb the mountain
				if fast > top then long -= math.sign(vf) * m * 6 end
				if hand and i > 2 then long -= math.sign(vf) * m * 9 * math.min(1, math.abs(vf) / 6) end
				if hand and gas == 0 and fast < 8 then long = -vf * m / 4 / dt * 0.42 end -- parked: it stays, also on a hill
				long = math.clamp(long, -most, most)
				local lat = -vs * m / 4 / dt * 0.42
				local left = math.sqrt(math.max(0, most * most - long * long * 0.5))
				if math.abs(lat) > left then slide = math.max(slide, math.abs(lat) / left - 1) lat = math.sign(lat) * left * 0.9 end
				r:ApplyImpulseAtPosition(up * f * dt, from)
				r:ApplyImpulseAtPosition((side * lat + dir * long) * dt, at + up * (c.R + 0.55)) -- high up, so it leans but doesn't roll over
			end
		end
	end
	c.down, c.slide, c.speed = down, slide, speed
	local av = r.AssemblyAngularVelocity
	if down >= 2 then
		r:ApplyImpulse(-up * m * fast * 0.22 * dt)
		r:ApplyAngularImpulse(-up * av:Dot(up) * m * c.I * (hand and 16 or 34) * dt)
		if c.k.lean then local tilt = up:Cross(Vector3.yAxis) r:ApplyAngularImpulse((look * tilt:Dot(look) * 420 - look * av:Dot(look) * 40) * m * c.I * dt) end -- somebody keeps a motorbike upright
	else -- in the air it slowly levels out
		local tilt = up:Cross(Vector3.yAxis)
		r:ApplyAngularImpulse((tilt * 260 - av * 40) * m * c.I * dt)
	end
	return down
end
return C

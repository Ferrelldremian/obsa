-- My Pet Black Hole: the eight places, everything there is to eat, the numbers and the words
local D = { LEN = 240, W = 150, TOP = 64 }
-- one thing: name, level needed, how many in its place, how wide it is, shapes in studs
local function T(n, need, count, r, s) return { n = n, need = need, count = count, r = r, s = s } end
local function wheels(x, z, d, c) local o = {} for _, q in ipairs({ { x, z }, { -x, z }, { x, -z }, { -x, -z } }) do table.insert(o, { "c", q[1], d / 2, q[2], d, d * 0.35, d, c or "22242c", 0, 0, math.pi / 2 }) end return o end
local function plus(a, b) local o = {} for _, v in ipairs(a) do table.insert(o, v) end for _, v in ipairs(b) do table.insert(o, v) end return o end
local function windows(w, h, d, c, rows, cols) -- lit windows on all four sides of a block that stands on the floor
	local o = {}
	for r = 1, rows do local y = h * (r - 0.35) / rows for k = 1, cols do
		local u = (k - 0.5) / cols - 0.5
		if (r * 7 + k * 3) % 5 ~= 0 then
			table.insert(o, { "b", u * w, y, d / 2 + 0.05, w / cols * 0.55, h / rows * 0.5, 0.2, c, 0, 0, 0, "n" }) table.insert(o, { "b", u * w, y, -d / 2 - 0.05, w / cols * 0.55, h / rows * 0.5, 0.2, c, 0, 0, 0, "n" })
			table.insert(o, { "b", w / 2 + 0.05, y, u * d, 0.2, h / rows * 0.5, d / cols * 0.55, c, 0, 0, 0, "n" }) table.insert(o, { "b", -w / 2 - 0.05, y, u * d, 0.2, h / rows * 0.5, d / cols * 0.55, c, 0, 0, 0, "n" })
		end
	end end
	return o
end
D.ZONES = {
	{ n = "Messy Bedroom", lv = 1, floor = "e8c9a0", floor2 = "d9b488", wall = "8fb8e8", mat = "w", things = {
		T("Sock", 1, 60, 0.8, { { "b", 0, 0.35, 0, 0.7, 0.7, 1.8, "ff6f8a" }, { "b", 0, 0.9, -0.6, 0.7, 1, 0.7, "ffffff" }, { "b", 0, 1.3, -0.6, 0.75, 0.25, 0.75, "ff6f8a" } }),
		T("Crayon", 1, 56, 0.8, { { "c", 0, 0.3, 0, 0.5, 2.2, 0.5, "4bb3ff", math.pi / 2 }, { "k", 0, 0.3, 1.35, 0.5, 0.6, 0.5, "2f7fd0", math.pi / 2 } }),
		T("Book", 2, 44, 1.2, { { "b", 0, 0.3, 0, 2, 0.5, 2.8, "e0483f" }, { "b", 0.12, 0.3, 0, 1.9, 0.36, 2.6, "fff6e4" }, { "b", 0, 0.75, 0.2, 2, 0.4, 2.8, "3fae6a", 0, 0.5, 0 } }),
		T("Teddy", 3, 26, 1.6, { { "s", 0, 1.3, 0, 2.2, 2.4, 1.9, "b07a48" }, { "s", 0, 3, 0, 1.9, 1.8, 1.7, "b07a48" }, { "s", 0.75, 3.8, 0, 0.7, 0.7, 0.5, "8f5f35" }, { "s", -0.75, 3.8, 0, 0.7, 0.7, 0.5, "8f5f35" }, { "s", 0, 2.8, 0.75, 0.8, 0.6, 0.5, "f0d0a0" }, { "s", 0.35, 3.3, 0.8, 0.2, 0.25, 0.2, "20242e" }, { "s", -0.35, 3.3, 0.8, 0.2, 0.25, 0.2, "20242e" }, { "s", 0.7, 0.5, 0.9, 0.9, 0.9, 1.3, "9c6a3c" }, { "s", -0.7, 0.5, 0.9, 0.9, 0.9, 1.3, "9c6a3c" } }),
		T("Lamp", 4, 18, 1.4, { { "c", 0, 0.2, 0, 1.8, 0.4, 1.8, "6a5fa8" }, { "c", 0, 2, 0, 0.3, 3.4, 0.3, "d9d4f2" }, { "k", 0, 4.6, 0, 2.8, 2.2, 2.8, "ffe45c", 0, 0, 0, "n" } }),
		T("Bed", 6, 6, 5, { { "b", 0, 1, 0, 7, 1.2, 11, "8a5a3c", 0, 0, 0, "w" }, { "b", 0, 2, 0, 6.6, 1, 10.4, "ffffff", 0, 0, 0, "f" }, { "b", 0, 2.4, 1.6, 6.9, 0.9, 7.4, "7d5cff", 0, 0, 0, "f" }, { "b", 0, 2.8, -3.9, 4.6, 0.8, 2, "ffe8f0", 0, 0, 0, "f" }, { "b", 0, 2.8, -5.5, 7, 4.6, 0.6, "6f452c", 0, 0, 0, "w" } }) } },
	{ n = "Back Garden", lv = 6, floor = "5fb84f", floor2 = "6fca5a", wall = "8a5a3c", mat = "g", things = {
		T("Flower pot", 6, 46, 1.3, { { "c", 0, 0.8, 0, 1.8, 1.6, 1.8, "d9703f" }, { "c", 0, 2.2, 0, 0.25, 1.6, 0.25, "3f9f45" }, { "s", 0, 3.3, 0, 1.6, 1.2, 1.6, "ff7ac4" }, { "s", 0, 3.6, 0, 0.7, 0.7, 0.7, "ffe45c" } }),
		T("Gnome", 7, 36, 1.3, { { "c", 0, 1, 0, 1.6, 2, 1.6, "3f6fd0" }, { "s", 0, 2.4, 0, 1.5, 1.4, 1.5, "f5c8a0" }, { "k", 0, 3.8, 0, 1.7, 2.4, 1.7, "e0302f" }, { "s", 0, 1.9, 0.55, 1.3, 1.5, 0.8, "ffffff" }, { "s", 0, 2.5, 0.8, 0.4, 0.4, 0.4, "f08f7a" } }),
		T("Bush", 8, 24, 2.6, { { "s", 0, 1.6, 0, 4.4, 3.8, 4.4, "3f9a45" }, { "s", 1.4, 1.2, 0.8, 3, 2.6, 3, "4fae52" }, { "s", -1.3, 1.3, -0.7, 3.2, 2.8, 3, "35883c" }, { "s", 0.8, 2.8, 1.4, 0.5, 0.5, 0.5, "ff4b5f" }, { "s", -1, 2.4, 1.5, 0.5, 0.5, 0.5, "ff4b5f" } }),
		T("Dog house", 9, 12, 3.4, { { "b", 0, 2, 0, 5, 4, 5.6, "e8b060", 0, 0, 0, "w" }, { "b", 1.6, 4.9, 0, 4.2, 0.5, 6.6, "c9403a", 0, 0, -0.7 }, { "b", -1.6, 4.9, 0, 4.2, 0.5, 6.6, "c9403a", 0, 0, 0.7 }, { "b", 0, 1.5, 2.75, 2.2, 3, 0.3, "3a2a20" }, { "b", 0, 3.8, 2.85, 2, 0.6, 0.2, "ffffff" } }),
		T("Apple tree", 11, 12, 3.6, { { "c", 0, 3, 0, 1.4, 6, 1.4, "7a5033", 0, 0, 0, "w" }, { "s", 0, 8, 0, 8, 7, 8, "4aa94f" }, { "s", 2, 6.6, 1.6, 4.6, 4, 4.6, "5cbf5a" }, { "s", 3, 7.4, 2.4, 0.9, 0.9, 0.9, "ff3b3f" }, { "s", -2.4, 7, 2.9, 0.9, 0.9, 0.9, "ff3b3f" }, { "s", 1, 9, 3.7, 0.9, 0.9, 0.9, "ff3b3f" } }),
		T("Shed", 13, 6, 5.4, { { "b", 0, 4, 0, 9, 8, 8, "b0764a", 0, 0, 0, "w" }, { "b", 2.6, 9, 0, 6.6, 0.6, 9.4, "5a6a7a", 0, 0, -0.6 }, { "b", -2.6, 9, 0, 6.6, 0.6, 9.4, "5a6a7a", 0, 0, 0.6 }, { "b", 0, 3, 4.1, 3.4, 6, 0.3, "6f4528", 0, 0, 0, "w" }, { "b", 3, 5, 4.1, 1.8, 1.8, 0.3, "bfe8ff", 0, 0, 0, "n" } }) } },
	{ n = "Main Street", lv = 13, floor = "5a6070", floor2 = "4c5262", wall = "c98a6a", mat = "o", things = {
		T("Traffic cone", 13, 44, 1.2, { { "b", 0, 0.15, 0, 2, 0.3, 2, "ff7a2f" }, { "k", 0, 1.7, 0, 1.5, 2.8, 1.5, "ff7a2f" }, { "b", 0, 1.3, 0, 1.05, 0.5, 1.05, "ffffff" } }),
		T("Bin", 14, 24, 1.5, { { "c", 0, 1.7, 0, 2.4, 3.4, 2.4, "3f8f5a" }, { "c", 0, 3.6, 0, 2.7, 0.5, 2.7, "2f6f45" }, { "s", 0.5, 4, 0.3, 1, 0.8, 1, "ffe45c" } }),
		T("Bench", 15, 20, 3, { { "b", 0, 1.6, 0, 6, 0.4, 2, "b0764a", 0, 0, 0, "w" }, { "b", 0, 2.9, -0.9, 6, 1.6, 0.3, "b0764a", 0.15, 0, 0, "w" }, { "b", 2.4, 0.8, 0, 0.4, 1.6, 1.8, "2b2f3a" }, { "b", -2.4, 0.8, 0, 0.4, 1.6, 1.8, "2b2f3a" } }),
		T("Ice cream cart", 17, 14, 3.2, plus({ { "b", 0, 2.6, 0, 3.6, 3, 5.4, "ffd6ea" }, { "b", 0, 4.3, 0, 3.9, 0.5, 5.8, "ff7ab8" }, { "c", 0, 6.4, 0, 0.25, 4, 0.25, "ffffff" }, { "k", 0, 8.6, 0, 6.4, 1.8, 6.4, "4bd0e0" } }, wheels(1.7, 1.6, 1.8))),
		T("Car", 19, 14, 5, plus({ { "b", 0, 1.9, 0, 5, 1.9, 11, "ff4b5f" }, { "b", 0, 3.6, -0.5, 4.4, 1.7, 5.6, "ffb0b8" }, { "b", 0, 3.6, 2.35, 4, 1.3, 0.2, "bfe8ff", -0.2, 0, 0, "n" }, { "b", 1.6, 2, 5.55, 1, 0.6, 0.2, "fff6b0", 0, 0, 0, "n" }, { "b", -1.6, 2, 5.55, 1, 0.6, 0.2, "fff6b0", 0, 0, 0, "n" } }, wheels(2.4, 3.4, 2.2))),
		T("Shop", 22, 7, 8.6, { { "b", 0, 6, 0, 15, 12, 13, "f0b27a", 0, 0, 0, "r" }, { "b", 0, 12.4, 0, 16, 1, 14, "8f4a35" }, { "b", 0, 4, 6.6, 12, 5.4, 0.3, "bfe8ff", 0, 0, 0, "n" }, { "b", 0, 7.6, 8, 14, 0.5, 3.6, "ff5f6f", 0.35 }, { "b", 0, 10, 6.8, 9, 2, 0.4, "2b2140" }, { "b", 0, 10, 7.05, 7.6, 0.9, 0.2, "ffe45c", 0, 0, 0, "n" } }) } },
	{ n = "Funny Farm", lv = 22, floor = "a9c85a", floor2 = "9aba4c", wall = "c0503f", mat = "g", things = {
		T("Hay bale", 22, 28, 2.4, { { "c", 0, 2, 0, 4, 3.6, 4, "e8c24a", 0, 0, math.pi / 2 }, { "c", 0, 2, 0, 4.1, 0.4, 4.1, "b8923a", 0, 0, math.pi / 2 } }),
		T("Pumpkin", 23, 24, 2.2, { { "s", 0, 1.7, 0, 4, 3.2, 4, "ff8a2f" }, { "s", 1, 1.7, 0, 2.6, 3.3, 3.8, "f07a20" }, { "s", -1, 1.7, 0, 2.6, 3.3, 3.8, "f07a20" }, { "c", 0, 3.6, 0, 0.6, 1.2, 0.6, "4f8f3a", 0.2 } }),
		T("Wool robot", 25, 20, 2.8, { { "s", 0, 3, 0, 4.4, 3.8, 5.6, "ffffff" }, { "s", 1, 3.8, 1.4, 2.4, 2.2, 2.4, "f2f2ff" }, { "s", -1, 3.8, -1.2, 2.4, 2.2, 2.4, "f2f2ff" }, { "b", 0, 3.6, 3.2, 2, 2, 1.6, "4a4458" }, { "b", 0.5, 3.8, 4.05, 0.4, 0.4, 0.1, "4bffd0", 0, 0, 0, "n" }, { "b", -0.5, 3.8, 4.05, 0.4, 0.4, 0.1, "4bffd0", 0, 0, 0, "n" }, { "b", 1.2, 0.7, 1.6, 0.6, 1.6, 0.6, "4a4458" }, { "b", -1.2, 0.7, 1.6, 0.6, 1.6, 0.6, "4a4458" }, { "b", 1.2, 0.7, -1.6, 0.6, 1.6, 0.6, "4a4458" }, { "b", -1.2, 0.7, -1.6, 0.6, 1.6, 0.6, "4a4458" } }),
		T("Tractor", 27, 13, 5, { { "b", 0, 4, 1.8, 3.4, 2.8, 6, "3f9f45" }, { "b", 0, 6, -2.4, 4.6, 5.6, 3.8, "2f7f38" }, { "b", 0, 7, -0.4, 4, 2.4, 0.2, "bfe8ff", 0, 0, 0, "n" }, { "c", 1, 7, 3, 0.5, 3.4, 0.5, "3a3f4a" }, { "c", 2.8, 2.8, -2.4, 5.6, 1.6, 5.6, "22242c", 0, 0, math.pi / 2 }, { "c", -2.8, 2.8, -2.4, 5.6, 1.6, 5.6, "22242c", 0, 0, math.pi / 2 }, { "c", 2.1, 1.6, 3.4, 3.2, 1, 3.2, "22242c", 0, 0, math.pi / 2 }, { "c", -2.1, 1.6, 3.4, 3.2, 1, 3.2, "22242c", 0, 0, math.pi / 2 } }),
		T("Windmill", 30, 9, 6, { { "k", 0, 11, 0, 11, 22, 11, "f2ead8" }, { "k", 0, 21, 0, 6, 5, 6, "c0503f" }, { "b", 0, 17, 4.2, 2, 20, 0.5, "b0764a", 0, 0, 0.5, "w" }, { "b", 0, 17, 4.2, 2, 20, 0.5, "b0764a", 0, 0, 2.07, "w" }, { "c", 0, 17, 4.6, 2, 1, 2, "4a3226", math.pi / 2 } }),
		T("Barn", 33, 5, 12, { { "b", 0, 8, 0, 20, 16, 24, "c0392f", 0, 0, 0, "w" }, { "b", 5.6, 18.6, 0, 14, 1, 26, "5a4a48", 0, 0, -0.62 }, { "b", -5.6, 18.6, 0, 14, 1, 26, "5a4a48", 0, 0, 0.62 }, { "b", 0, 6, 12.2, 9, 12, 0.5, "ffffff", 0, 0, 0, "w" }, { "b", 0, 6, 12.5, 8, 11, 0.4, "a02f28", 0, 0, 0, "w" }, { "b", 0, 6, 12.8, 0.8, 13, 0.3, "ffffff", 0, 0, 0.62 }, { "b", 0, 6, 12.8, 0.8, 13, 0.3, "ffffff", 0, 0, -0.62 } }) } },
	{ n = "Big City", lv = 33, floor = "3f4658", floor2 = "363c4c", wall = "2b3350", mat = "o", things = {
		T("Taxi", 33, 26, 5, plus({ { "b", 0, 2, 0, 5.2, 2, 11.4, "ffc92f" }, { "b", 0, 3.8, -0.4, 4.6, 1.8, 6, "2b2f3a" }, { "b", 0, 5, -0.4, 1.8, 0.7, 0.8, "ffffff", 0, 0, 0, "n" }, { "b", 0, 2.2, 0, 5.3, 0.5, 9, "20242e" } }, wheels(2.5, 3.6, 2.3))),
		T("Billboard", 35, 20, 5, { { "c", 0, 5, 0, 1.2, 10, 1.2, "6a7080" }, { "b", 0, 13, 0, 14, 7, 0.8, "2b2140" }, { "b", 0, 13, 0.5, 13, 6, 0.2, "ff4bd0", 0, 0, 0, "n" }, { "b", 0, 13, 0.7, 8, 2, 0.2, "ffffff", 0, 0, 0, "n" } }),
		T("Bus", 37, 18, 8, plus({ { "b", 0, 5, 0, 6.4, 7.6, 20, "e0302f" }, { "b", 0, 6.4, 0, 6.6, 2.2, 18, "bfe8ff", 0, 0, 0, "n" }, { "b", 0, 9, 0, 6, 0.6, 19, "ffffff" } }, wheels(3, 6, 3))),
		T("Office", 40, 13, 9, plus({ { "b", 0, 14, 0, 14, 28, 14, "5a78b0" }, { "b", 0, 28.6, 0, 15, 1.2, 15, "3a4f7a" } }, windows(14, 28, 14, "ffe9a0", 5, 3))),
		T("Skyscraper", 43, 8, 11, plus({ { "b", 0, 24, 0, 17, 48, 17, "7a5fd0" }, { "b", 0, 51, 0, 12, 7, 12, "5a45a0" }, { "c", 0, 60, 0, 0.8, 13, 0.8, "ff5f6f", 0, 0, 0, "n" } }, windows(17, 48, 17, "9ff0ff", 7, 3))),
		T("Clock tower", 46, 5, 11, { { "b", 0, 22, 0, 13, 44, 13, "c9a26a", 0, 0, 0, "r" }, { "b", 0, 40, 0, 15.6, 14, 15.6, "e0bd84", 0, 0, 0, "r" }, { "c", 0, 40, 7.9, 11, 0.6, 11, "fff6d0", math.pi / 2, 0, 0, "n" }, { "b", 0, 42, 8.4, 0.8, 5, 0.3, "20242e" }, { "b", 1.6, 40, 8.4, 4, 0.8, 0.3, "20242e" }, { "k", 0, 55, 0, 17, 16, 17, "3f7f8a" } }) } },
	{ n = "Theme Park", lv = 46, floor = "c98fb4", floor2 = "bb80a6", wall = "d8639c", mat = "g", things = {
		T("Balloon stand", 46, 26, 4, { { "b", 0, 2.4, 0, 4.4, 4.8, 3.4, "ffffff" }, { "b", 0, 5, 0, 5, 0.7, 4, "ff5f6f" }, { "s", 0, 11, 0, 4, 4.8, 4, "ff4b5f" }, { "s", 2.8, 9.4, 0.8, 3.6, 4.4, 3.6, "4bb3ff" }, { "s", -2.8, 9.6, -0.6, 3.6, 4.4, 3.6, "ffd23f" }, { "s", 0.6, 9, 2.4, 3.4, 4, 3.4, "8dff7a" } }),
		T("Giant ice cream", 48, 22, 4.6, { { "k", 0, 5, 0, 7, 11, 7, "d99a5a", math.pi }, { "s", 0, 12, 0, 9, 8, 9, "ffb0d8" }, { "s", 0, 17, 0, 7, 6.4, 7, "fff6e4" }, { "s", 0, 21, 0, 2.4, 2.4, 2.4, "ff3b4f" } }),
		T("Bouncy castle", 50, 16, 8.5, { { "b", 0, 1.6, 0, 16, 3.2, 14, "7d5cff" }, { "b", 0, 5, -6, 16, 6, 2, "ff7ab8" }, { "c", 7, 6, 6, 3.4, 12, 3.4, "ffd23f" }, { "c", -7, 6, 6, 3.4, 12, 3.4, "ffd23f" }, { "c", 7, 7, -6, 3.4, 14, 3.4, "4bd0e0" }, { "c", -7, 7, -6, 3.4, 14, 3.4, "4bd0e0" }, { "k", 7, 14, 6, 4.4, 4, 4.4, "ff5f6f" }, { "k", -7, 14, 6, 4.4, 4, 4.4, "ff5f6f" }, { "k", 7, 16, -6, 4.4, 4, 4.4, "ff5f6f" }, { "k", -7, 16, -6, 4.4, 4, 4.4, "ff5f6f" } }),
		T("Carousel", 53, 12, 10, { { "c", 0, 0.8, 0, 19, 1.6, 19, "ffd23f" }, { "c", 0, 7, 0, 2.4, 11, 2.4, "ffffff" }, { "c", 0, 12.6, 0, 20, 1.2, 20, "ff5f8a" }, { "k", 0, 16.4, 0, 18, 6.4, 18, "ff8ab0" }, { "c", 7, 6.6, 0, 0.5, 11, 0.5, "ffe45c" }, { "c", -7, 6.6, 0, 0.5, 11, 0.5, "ffe45c" }, { "c", 0, 6.6, 7, 0.5, 11, 0.5, "ffe45c" }, { "c", 0, 6.6, -7, 0.5, 11, 0.5, "ffe45c" }, { "s", 7, 4.4, 0, 1.8, 2.4, 4, "ffffff" }, { "s", -7, 5.4, 0, 1.8, 2.4, 4, "b8a0ff" }, { "s", 0, 4.4, 7, 4, 2.4, 1.8, "9ff0ff" }, { "s", 0, 5.4, -7, 4, 2.4, 1.8, "ffc0d8" } }),
		T("Ferris wheel", 57, 7, 13, { { "t", 0, 25, 0, 46, 46, 0, "ff7ab8" }, { "b", 0, 25, 0, 38, 1, 1, "ffffff" }, { "b", 0, 25, 0, 1, 38, 1, "ffffff" }, { "b", 5, 12, 3, 1.6, 26, 1.6, "7d5cff", 0, 0, 0.36 }, { "b", -5, 12, 3, 1.6, 26, 1.6, "7d5cff", 0, 0, -0.36 }, { "c", 0, 25, 0, 4, 5, 4, "ffd23f", math.pi / 2 }, { "b", 19, 22, 0, 4.4, 4.4, 4.4, "4bb3ff" }, { "b", -19, 22, 0, 4.4, 4.4, 4.4, "ff5f6f" }, { "b", 0, 41, 0, 4.4, 4.4, 4.4, "8dff7a" }, { "b", 0, 4, 0, 4.4, 4.4, 4.4, "ffe45c" } }),
		T("Dream castle", 60, 4, 15, { { "b", 0, 10, 0, 22, 20, 20, "ffe0f0" }, { "c", 11, 14, 10, 7, 28, 7, "ffc6e4" }, { "c", -11, 14, 10, 7, 28, 7, "ffc6e4" }, { "c", 0, 22, -2, 10, 44, 10, "fff0f8" }, { "k", 11, 32, 10, 9, 10, 9, "7d5cff" }, { "k", -11, 32, 10, 9, 10, 9, "7d5cff" }, { "k", 0, 51, -2, 13, 16, 13, "ff5fa8" }, { "b", 0, 5, 10.3, 7, 10, 0.6, "8a5a9a" }, { "s", 0, 60, -2, 2.4, 2.4, 2.4, "ffe45c", 0, 0, 0, "n" } }) } },
	{ n = "Wild Mountains", lv = 60, floor = "8f9a7a", floor2 = "828d6e", wall = "5f6a78", mat = "g", things = {
		T("Giant pine", 60, 26, 6, { { "c", 0, 5, 0, 3, 10, 3, "6b4a33", 0, 0, 0, "w" }, { "k", 0, 15, 0, 19, 14, 19, "2f6f4a" }, { "k", 0, 23, 0, 14, 12, 14, "3a8055" }, { "k", 0, 30, 0, 9, 10, 9, "e8f4f0" } }),
		T("Boulder", 62, 22, 8, { { "s", 0, 6, 0, 17, 14, 15, "7a8088" }, { "s", 5, 4, 3, 10, 9, 10, "6a7078" }, { "s", -4, 3.6, -3, 10, 8, 10, "8a9098" }, { "s", 0, 12, 0, 8, 3, 7, "6fa85a" } }),
		T("Lost ship", 65, 14, 13, { { "b", 0, 5, 0, 12, 9, 30, "7a4f33", 0, 0, 0.12, "w" }, { "k", 0, 5, 18.5, 11, 9, 9, "6b4229", math.pi / 2, 0, 0, "w" }, { "c", 0, 20, 2, 1.4, 28, 1.4, "5a3a26" }, { "b", 0, 23, 2.6, 18, 15, 0.6, "f2ead8", 0.1, 0, 0, "f" }, { "b", 0, 23, 3, 6, 6, 0.3, "d0403a", 0.1, 0, 0.78 } }),
		T("Old temple", 68, 11, 14, { { "b", 0, 2, 0, 28, 4, 24, "d0bd94" }, { "b", 0, 5, 0, 24, 3, 20, "dccaa2" }, { "c", 9, 13, 7, 3, 14, 3, "eadbb8" }, { "c", -9, 13, 7, 3, 14, 3, "eadbb8" }, { "c", 9, 13, -7, 3, 14, 3, "eadbb8" }, { "c", -9, 13, -7, 3, 14, 3, "eadbb8" }, { "c", 0, 13, 7, 3, 14, 3, "eadbb8" }, { "b", 0, 21, 0, 25, 3, 21, "dccaa2" }, { "k", 0, 26, 0, 25, 8, 21, "c0563f" } }),
		T("Volcano", 72, 6, 20, { { "k", 0, 15, 0, 48, 34, 48, "5a4038" }, { "b", 0, 23, 0, 16, 3, 16, "3f2b28" }, { "b", 0, 24.8, 0, 12, 1, 12, "ff6a1f", 0, 0, 0, "n" }, { "b", 9, 12, 9, 2, 26, 2, "ff8a2f", 0.5, 0, -0.5, "n" }, { "s", 0, 36, 0, 14, 10, 14, "4a4650" } }),
		T("Snow peak", 76, 4, 24, { { "k", 0, 24, 0, 58, 50, 58, "6a7488" }, { "k", 0, 40.5, 0, 22, 19, 22, "ffffff" }, { "k", 16, 12, 14, 30, 26, 30, "5d667a" }, { "k", -16, 10, 12, 26, 22, 26, "727c92" } }) } },
	{ n = "Outer Space", lv = 76, floor = "4a3d86", floor2 = "57489a", wall = "2b2160", mat = "l", things = {
		T("Asteroid", 76, 26, 8, { { "s", 0, 9, 0, 16, 14, 15, "7a6a78" }, { "s", 4, 12, 3, 8, 7, 8, "6a5a68" }, { "s", -4, 7, 4, 7, 6, 6, "8a7a88" } }),
		T("Satellite", 78, 22, 9, { { "b", 0, 14, 0, 7, 8, 7, "d9dde8", 0.3 }, { "b", 11, 14, 0, 14, 7, 0.6, "3f6fff", 0.3 }, { "b", -11, 14, 0, 14, 7, 0.6, "3f6fff", 0.3 }, { "s", 0, 20, 0, 6, 3, 6, "ffffff" }, { "s", 0, 19, 4, 1.4, 1.4, 1.4, "ff4b5f", 0, 0, 0, "n" } }),
		T("Flying saucer", 81, 16, 11, { { "s", 0, 13, 0, 26, 7, 26, "b8c4d8" }, { "s", 0, 17, 0, 12, 11, 12, "8dffd0", 0, 0, 0, "l" }, { "c", 0, 10.4, 0, 16, 1, 16, "4bffb0", 0, 0, 0, "n" }, { "s", 12, 13, 0, 2, 2, 2, "ffe45c", 0, 0, 0, "n" }, { "s", -12, 13, 0, 2, 2, 2, "ffe45c", 0, 0, 0, "n" }, { "s", 0, 13, 12, 2, 2, 2, "ffe45c", 0, 0, 0, "n" }, { "s", 0, 13, -12, 2, 2, 2, "ffe45c", 0, 0, 0, "n" } }),
		T("Moon", 85, 10, 14, { { "s", 0, 20, 0, 28, 28, 28, "e6e2d4" }, { "s", 7, 26, 10, 8, 8, 5, "c9c4b4" }, { "s", -8, 16, 10, 7, 7, 5, "c9c4b4" }, { "s", 3, 12, 12, 5, 5, 4, "c9c4b4" } }),
		T("Ringed planet", 90, 6, 18, { { "s", 0, 26, 0, 34, 34, 34, "ff9a5a" }, { "s", 0, 30, 0, 34.6, 8, 34.6, "ffc08a" }, { "c", 0, 26, 0, 62, 0.8, 62, "ffe0a0", 0.35, 0, 0.2, "l" } }),
		T("Star", 96, 3, 24, { { "s", 0, 32, 0, 48, 48, 48, "ffd23f", 0, 0, 0, "n" }, { "s", 0, 32, 0, 54, 54, 54, "ff9a2f", 0, 0, 0, "x" } }) } },
}
function D.start(z) return (z - 1) * D.LEN end -- where a place begins, along Z
function D.zoneAt(z) return math.clamp(math.floor(z / D.LEN) + 1, 1, #D.ZONES) end
D.PLACES, D.BY = {}, {}
for zi, k in pairs({ [5] = 0.8, [6] = 0.8, [7] = 0.72, [8] = 0.66 }) do D.ZONES[zi].k = k for _, t in ipairs(D.ZONES[zi].things) do t.r *= k end end -- the giant places are drawn a little smaller so pets stay in view
do -- the same spots on every machine, so only numbers travel
	local rnd = Random.new(20261224)
	for zi, z in ipairs(D.ZONES) do
		D.BY[zi] = {}
		local taken = {}
		for ti = #z.things, 1, -1 do -- big ones first
			local t = z.things[ti]
			for _ = 1, t.count do
				for try = 1, 40 do
					local x, y = rnd:NextNumber(-D.W / 2 + t.r + 2, D.W / 2 - t.r - 2), rnd:NextNumber(26 + t.r, D.LEN - 10 - t.r)
					local ok = true
					for _, q in ipairs(taken) do if (q[1] - x) ^ 2 + (q[2] - y) ^ 2 < ((q[3] + t.r) * (try > 25 and 0.7 or 1.02)) ^ 2 then ok = false break end end
					if ok then
						table.insert(taken, { x, y, t.r })
						local id = #D.PLACES + 1
						D.PLACES[id] = { z = zi, t = ti, at = Vector3.new(x, 0, D.start(zi) + y), a = ti >= 5 and rnd:NextInteger(0, 3) * math.pi / 2 or rnd:NextNumber(0, 6.28) }
						table.insert(D.BY[zi], id)
						break
					end
				end
			end
		end
	end
end
function D.need(l) return 7 * (l - 1) ^ 2.6 end -- everything eaten so far to be this big
function D.level(m) return math.max(1, math.floor((m / 7) ^ (1 / 2.6) + 1.0001)) end
function D.wide(l) return 2 + math.min(l, 110) * 0.3 end -- how wide the pet is
function D.reach(l, pull) return D.wide(l) * 0.5 + 8.5 + pull * 0.8 end
D.FORMS = { { 1, "Crumb" }, { 6, "Nibbler" }, { 13, "Muncher" }, { 22, "Gobbler" }, { 33, "Devourer" }, { 46, "Monster" }, { 60, "Titan" }, { 76, "World Eater" }, { 96, "Star Eater" } }
function D.form(l) local n = "Crumb" for _, f in ipairs(D.FORMS) do if l >= f[1] then n = f[2] end end return n end
D.CFG = {
	store = "Hole_v1", music = { 1845742740, 1837710635 }, title = "MY PET BLACK HOLE", how = "Walk near things and your pet eats them. The bigger it gets, the bigger it eats!", gift = 60, star = 60000, starName = "SUPERNOVA: start again as a crumb", board = "Eaten", show = { "Level", "Eaten", "Stars" },
	upgrades = {
		{ id = "pull", n = "Stronger pull", d = "Eats from further away", icon = "🧲", max = 15, cost = 30, grow = 1.5 }, { id = "belly", n = "Hungrier", d = "10% more growth from every bite", icon = "😋", max = 25, cost = 40, grow = 1.42 },
		{ id = "bite", n = "Bigger bites", d = "Eats more things at once", icon = "👄", max = 6, cost = 150, grow = 2.6 }, { id = "legs", n = "Quick legs", d = "You run faster", icon = "🏃", max = 12, cost = 40, grow = 1.55 },
		{ id = "tips", n = "Richer crumbs", d = "15% more coins", icon = "💰", max = 25, cost = 60, grow = 1.45 }, { id = "gulp", n = "Mega Gulp", d = "Longer, and ready sooner", icon = "🌪", max = 8, cost = 120, grow = 1.9 },
	},
	looks = {
		{ n = "Purple ring", c = "b06bff", c2 = "ff7ae0", price = 0, d = "Where every black hole begins" }, { n = "Fire ring", c = "ff8a2f", c2 = "ffe45c", price = 300, d = "Hot and hungry" }, { n = "Ocean ring", c = "2fb8ff", c2 = "8dffef", price = 800, d = "Cool and deep" }, { n = "Slime ring", c = "5fdc4f", c2 = "d8ff5f", price = 1800, d = "It drips a bit" },
		{ n = "Candy ring", c = "ff7ab8", c2 = "9ff0ff", price = 4500, d = "Sweet tooth" }, { n = "Gold ring", c = "ffc21f", c2 = "fff6b0", price = 12000, d = "Only eats the best" }, { n = "Ghost ring", c = "dfe8ff", c2 = "8f9cff", price = 26000, d = "Boo. Burp." }, { n = "Rainbow ring", c = "ff4b5f", c2 = "4bffb0", price = 60000, d = "Every colour at once", rainbow = true },
	},
	quests = { { "eat", 150, "Eat 150 things", 120 }, { "gold", 3, "Eat 3 golden things", 180 }, { "grow", 4, "Grow 4 levels", 200 }, { "gulp", 5, "Use Mega Gulp 5 times", 120 }, { "snack", 1, "Help eat a Mega Snack", 220 }, { "eat", 400, "Eat 400 things", 320 }, { "big", 8, "Eat 8 of the biggest thing you can", 200 } },
}
-- the Mega Snacks that fall from the sky: name and shapes, about 30 studs wide
D.SNACKS = {
	{ "GIANT DOUGHNUT", { { "t", 0, 14, 0, 34, 34, 0, "d99a5a" }, { "t", 0, 14, 1.4, 34, 34, 0, "ff7ab8" }, { "b", 11, 20, 5, 0.8, 2.6, 0.8, "ffe45c", 0, 0, 0.8 }, { "b", -10, 22, 5, 0.8, 2.6, 0.8, "4bd0ff", 0, 0, -0.5 }, { "b", 9, 5, 5, 0.8, 2.6, 0.8, "8dff7a", 0, 0, 0.2 }, { "b", -12, 9, 5, 0.8, 2.6, 0.8, "ffffff", 0, 0, 1.3 } } },
	{ "GIANT BURGER", { { "c", 0, 3, 0, 28, 6, 28, "e0a050" }, { "c", 0, 7, 0, 30, 3, 30, "6b3a24" }, { "b", 0, 9, 0, 27, 0.8, 27, "ffc92f" }, { "c", 0, 10.4, 0, 31, 2, 31, "5fc24a" }, { "c", 0, 12.4, 0, 28, 2, 28, "e8402f" }, { "s", 0, 16, 0, 30, 17, 30, "e8ab5a" }, { "s", 6, 23, 6, 1.4, 0.8, 1.4, "fff6e4" }, { "s", -5, 24, 3, 1.4, 0.8, 1.4, "fff6e4" }, { "s", 1, 24, -6, 1.4, 0.8, 1.4, "fff6e4" } } },
	{ "GIANT CAKE", { { "c", 0, 5, 0, 30, 10, 30, "ffb0d0" }, { "c", 0, 10.4, 0, 31, 1.6, 31, "ffffff" }, { "c", 0, 15, 0, 20, 8, 20, "ff8ab8" }, { "c", 0, 19.4, 0, 21, 1.4, 21, "ffffff" }, { "c", 0, 24, 0, 1.6, 8, 1.6, "4bb3ff" }, { "s", 0, 29, 0, 2.4, 3.6, 2.4, "ffd23f", 0, 0, 0, "n" }, { "s", 7, 21, 0, 3, 3, 3, "ff2f4f" }, { "s", -7, 21, 0, 3, 3, 3, "ff2f4f" }, { "s", 0, 21, 7, 3, 3, 3, "ff2f4f" } } },
}
return D

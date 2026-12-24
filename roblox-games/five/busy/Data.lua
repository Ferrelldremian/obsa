-- Look Busy!: the desks, the bosses, the ways to waste time, and the numbers
local D = { SHIFT = 90, BREAK = 9 }
D.DESKS = {} -- where every worker sits; everybody faces the front (-Z)
for row = 0, 1 do for i = 0, 3 do table.insert(D.DESKS, Vector3.new(-27 + i * 18, 0, -2 + row * 19)) end end
D.DOOR = Vector3.new(0, 0, -33)
D.AISLE = { -14, 8, 29 } -- the three paths between the desks (Z)
D.ACTS = { -- name, sign, fun each second, seconds needed to hide it, coins ever earned to unlock it
	{ n = "Phone", e = "📱", pay = 1, stop = 0.15, at = 0 }, { n = "Doughnuts", e = "🍩", pay = 1.8, stop = 0.3, at = 150 }, { n = "Paper planes", e = "✈️", pay = 3, stop = 0.45, at = 900 },
	{ n = "Nap", e = "😴", pay = 5, stop = 0.7, at = 4000 }, { n = "Video games", e = "🎮", pay = 8, stop = 0.95, at = 15000 }, { n = "Desk party", e = "🎉", pay = 13, stop = 1.3, at = 50000 },
}
D.BOSSES = { -- one for each day
	{ n = "Mr Grumble", day = "MONDAY", d = "Slow and loud. Listen for his feet", speed = 15, fov = 74, range = 34, tell = 1.3, away = { 5, 9 }, loud = 1, suit = "5a4538", tie = "e0302f", skin = "f0b890", size = 1.25, hair = "8a8078", round = true },
	{ n = "Ms Sneaks", day = "TUESDAY", d = "She makes no sound at all. Watch the door", speed = 18, fov = 66, range = 34, tell = 1.0, away = { 4, 8 }, loud = 0, suit = "7d3fae", tie = "ffd23f", skin = "c98a62", size = 1.05, hair = "2b1a14", bun = true },
	{ n = "Robo Boss 3000", day = "WEDNESDAY", d = "BEEP means its head is about to turn", speed = 13, fov = 52, range = 48, tell = 0.8, away = { 3, 6 }, loud = 0.6, spin = true, suit = "8a94a8", tie = "4bffd0", skin = "c8d0dc", size = 1.15, robot = true },
	{ n = "The Twins", day = "THURSDAY", d = "There are two of them!", speed = 15, fov = 62, range = 32, tell = 1.0, away = { 4, 8 }, loud = 0.7, two = true, suit = "2f6fd0", tie = "ffffff", skin = "f5c8a0", size = 1, hair = "d0703a" },
	{ n = "The Big Chief", day = "FRIDAY", d = "He pretends to leave. Never trust him", speed = 19, fov = 80, range = 38, tell = 0.85, away = { 3, 6 }, loud = 1, fake = 0.55, suit = "20242e", tie = "ffc21f", skin = "8a5a3c", size = 1.45, hair = "f4f4f8", hat = true },
}
D.PLACES = { -- a new workplace every week
	{ n = "Boring Office", floor = "7c8ca0", floor2 = "6a7a90", wall = "c4b8a4", trim = "4b8dff", desk = "c99a66" }, { n = "Pizza Kitchen", floor = "e8d8c0", floor2 = "c9503f", wall = "ffe6c4", trim = "e0302f", desk = "d9dde8" },
	{ n = "Space Station", floor = "3a4460", floor2 = "2f3850", wall = "55628a", trim = "4bffd0", desk = "9fb0d0" }, { n = "Royal Library", floor = "7a3f3a", floor2 = "6b3431", wall = "c9a26a", trim = "ffd23f", desk = "6f452c" },
}
function D.streak(t) return 1 + math.min(4, math.floor(t / 3.5) * 0.5) end -- the longer you dare, the more it pays
D.CFG = {
	store = "Busy_v1", music = { 1842173073, 1839181181 }, title = "LOOK BUSY!", how = "HOLD the button to have fun at work. LET GO before the boss sees you!", gift = 60, star = 30000, starName = "PROMOTION: start again as a new worker", board = "Best", show = { "Best", "Caught", "Stars" },
	upgrades = {
		{ id = "fast", n = "Quick hands", d = "Hide your fun 8% faster", icon = "🖐", max = 8, cost = 60, grow = 1.75 }, { id = "fun", n = "Fun lover", d = "15% more fun every second", icon = "🎉", max = 25, cost = 50, grow = 1.45 },
		{ id = "excuse", n = "Good excuses", d = "Keep more of your fun when caught", icon = "🙊", max = 8, cost = 80, grow = 1.7 }, { id = "throw", n = "Paper aim", d = "Throw paper balls more often", icon = "📄", max = 8, cost = 60, grow = 1.6 },
		{ id = "mirror", n = "Desk mirror", d = "Warns you when a boss comes close", icon = "👀", max = 3, cost = 150, grow = 3 }, { id = "over", n = "Bell bonus", d = "10% more coins when the bell rings", icon = "🔔", max = 15, cost = 70, grow = 1.5 },
	},
	looks = {
		{ n = "Plain chair", c = "5a6078", c2 = "8a90a0", price = 0, d = "It squeaks" }, { n = "Red racer", c = "e0302f", c2 = "20242e", price = 250, d = "For fast workers" }, { n = "Pink fluff", c = "ff8ac4", c2 = "ffffff", price = 700, d = "So soft" }, { n = "Slime chair", c = "5fdc4f", c2 = "d8ff5f", price = 1800, d = "Do not touch" },
		{ n = "Neon gamer", c = "7d5cff", c2 = "4bffd0", price = 4500, d = "It glows", glow = true }, { n = "Royal throne", c = "ffc21f", c2 = "c9203f", price = 12000, d = "You are the real boss", glow = true }, { n = "Rocket chair", c = "f4f4f8", c2 = "ff7a2f", price = 30000, d = "Three, two, one...", glow = true },
	},
	quests = { { "fun", 300, "Bank 300 fun", 140 }, { "clean", 2, "Finish 2 days without being caught", 200 }, { "throw", 6, "Throw 6 paper balls", 110 }, { "close", 5, "Stop just in time 5 times", 180 }, { "day", 4, "Finish 4 days", 160 }, { "top", 1, "Be worker of the day", 220 }, { "streak", 4, "Reach a x3 streak 4 times", 170 } },
}
return D

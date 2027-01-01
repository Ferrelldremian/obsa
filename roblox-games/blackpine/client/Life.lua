-- Everything that makes the county alive and that only this screen needs to know: townspeople with something to do, animals, birds,
-- lamps, windows, neon and traffic lights. Nobody here can be hurt: they run, jump aside, fall over and get up again
local RS, W, UIS = game:GetService("ReplicatedStorage"), workspace, game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, M, X, N, H = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Make")), require(Shared:WaitForChild("Draw")), require(Shared:WaitForChild("Noise")), require(Shared:WaitForChild("Hud"))
local V, clock, hex, sin = Vector3.new, os.clock, M.hex, math.sin
local L = { people = {}, max = H.touch and 30 or 46 }
pcall(function() local q = UserSettings():GetService("UserGameSettings").SavedQualityLevel.Value if q > 0 and q < 4 then L.max = 18 end end) -- a weak phone draws fewer
local function hour() return D.hour(W:GetServerTimeNow()) end
L.hour = hour
---------------------------------------------------------------- looks
local SKIN = { "c99a78", "8a5a3c", "e0b898", "a87858", "6b4630", "d8a888" }
local HAIR = { "2a1d14", "6a4a2a", "17130f", "b88a4a", "8a8a88", "7a2f1a" }
local SHIRT = { "7a3b34", "3f5a78", "8a8468", "4a6a4a", "c0b49a", "5a4a6a", "a8763a", "e0dcd0", "2f3a4c", "b85a6a", "3a7a7a", "d8a52a" }
local LEGS = { "2f3a4c", "5a4c3a", "23262d", "6b6a62", "3d4a3a", "8a7a5c" }
local HATS = { "3a3f48", "8a6a42", "a82a1c", "e8dcc0", "2f5a3a" }
local ROLE = {
	cook = { c = "f2f0ea", c2 = "2a2a2e", hat = "ffffff", arm = "f2f0ea" }, waitress = { c = "8fc0c8", c2 = "8fc0c8", skirt = "8fc0c8", vest = nil, long = true }, dale = { c = "6b3a2a", c2 = "3d4a3a", hat = "4a3a28", vest = "5b4a30", hair = "8a8a88" }, teller = { c = "e8e4d8", c2 = "23262d", vest = "2f3a52" }, guard = { c = "2f3a52", c2 = "23262e", hat = "1c2230" },
	deputy = { c = "c2ac84", c2 = "4a3b2a", hat = "6b5638", brim = 1.9 }, nurse = { c = "7ac0c0", c2 = "7ac0c0", long = true }, tess = { c = "a34a1e", c2 = "2f3a4c", hair = "7a2f1a", long = true, arm = "skin" }, mechanic = { c = "3f5a78", c2 = "3f5a78", hat = "23262d" }, seller = { c = "e8d8a0", c2 = "6b5a44", vest = "8f2f2a", hair = "6a4a2a" }, clerk = { c = "3f5a3a", c2 = "3d3a34" }, goldie = { c = "8a3a7a", c2 = "8a3a7a", skirt = "8a3a7a", long = true, hair = "e8c86a" },
	dealer = { c = "f2f0ea", c2 = "17181b", vest = "8f1f2a" }, bouncer = { c = "17181b", c2 = "17181b", big = 1.15 }, rich = { c = "23262d", c2 = "23262d", vest = "e8e4d8" }, gown = { c = "a8203a", c2 = "a8203a", skirt = "a8203a", long = true, arm = "skin" }, gold = { c = "c9a227", c2 = "c9a227", skirt = "c9a227", long = true, arm = "skin" }, birdie = { c = "6b4a2e", c2 = "3d4a3a", hair = "b88a4a", long = true, vest = "4a3624" }, farmer = { c = "3f5a78", c2 = "3f5a78", hat = "d8b86a", brim = 2.1 }, worker = { c = "e87a1e", c2 = "3a3f48", hat = "f2d03a" },
	inmate = { c = "e87a1e", c2 = "e87a1e" }, jogger = { c = "5ad0c0", c2 = "23262d", arm = "skin" }, marlow = { c = "e4dccb", c2 = "3a3f4a", vest = "8f2f2a", hair = "8a8a88" }, master = { c = "23304a", c2 = "23304a", hat = "23304a" }, dj = { c = "4a2a6a", c2 = "2f3a4c", hat = "e85a2a" }, fisher = { c = "4a5a3a", c2 = "5a4c3a", hat = "8a7a4a", brim = 2 }, biker = { c = "1b1b1e", c2 = "2f3a4c", vest = "4a2f1e" }, tourist = { c = "f2c04a", c2 = "d8ccb0", hat = "f2f0ea", arm = "skin" },
}
local function outfit(seed, role) -- the same number always gives the same person
	local r = Random.new(seed * 97 + 13)
	local skin = SKIN[r:NextInteger(1, #SKIN)]
	local o = { skin = skin, hair = HAIR[r:NextInteger(1, #HAIR)], c = SHIRT[r:NextInteger(1, #SHIRT)], c2 = LEGS[r:NextInteger(1, #LEGS)], k = r:NextNumber(0.93, 1.04) }
	local a = r:NextNumber()
	if role then for k, v in pairs(ROLE[role]) do o[k] = v end else
		if a < 0.45 then o.long = true if a < 0.16 then o.skirt = SHIRT[r:NextInteger(1, #SHIRT)] o.c2 = skin end end
		if r:NextNumber() < 0.3 and not o.long then o.hat = HATS[r:NextInteger(1, #HATS)] end
		if r:NextNumber() < 0.45 then o.arm = "skin" end if r:NextNumber() < 0.2 then o.vest = SHIRT[r:NextInteger(1, #SHIRT)] end if r:NextNumber() < 0.22 then o.pack = SHIRT[r:NextInteger(1, #SHIRT)] end
	end
	if o.arm == "skin" then o.arm = skin end
	o.big = o.big or o.k
	return o
end
---------------------------------------------------------------- poses. t: time, everything turns around shoulders and hips
local PI = math.pi
local arm, leg = X.arm, X.leg
local MODE = {}
function MODE.walk(h, t, p) h.sink = X.gait(h, h.p or t * 6, 0.46, false) end
function MODE.run(h, t) h.sink = X.gait(h, h.p or t * 11, 0.85, true) end
function MODE.panic(h, t) h.sink = X.gait(h, h.p or t * 11, 0.9, true, 0, false) arm(h, -1, 2.6 + sin(t * 15) * 0.2, 0.25, 0.5) arm(h, 1, 2.6 - sin(t * 14) * 0.2, 0.25, 0.5) end
function MODE.idle(h, t) local w = sin(t * 0.5) * 0.05 leg(h, -1, 0.03 + w, 0.1 + math.max(0, w) * 2) leg(h, 1, 0.03 - w, 0.1 + math.max(0, -w) * 2) arm(h, -1, sin(t * 1.3) * 0.04, 0, 0.25) arm(h, 1, -sin(t * 1.2) * 0.04, 0, 0.3) end
function MODE.talk(h, t) leg(h, -1, 0) leg(h, 1, 0) local on = sin(t * 0.7) > -0.2 arm(h, -1, on and 0.7 + sin(t * 4.1) * 0.35 or 0.05, 0.15) arm(h, 1, on and 0.8 + sin(t * 3.3 + 1) * 0.4 or 0.05, 0.1) end
function MODE.phone(h, t) leg(h, -1, 0) leg(h, 1, 0) arm(h, 1, 1.5 + sin(t * 2) * 0.03, -0.3, 1.9) arm(h, -1, 0.03) end
function MODE.sit(h, t) leg(h, -1, 1.45, 1.4) leg(h, 1, 1.42, 1.3) arm(h, -1, 0.75 + sin(t * 0.9) * 0.06, -0.1) arm(h, 1, 0.75 - sin(t * 0.8) * 0.06, -0.1) end
function MODE.eat(h, t) leg(h, -1, 1.45, 1.4) leg(h, 1, 1.42, 1.3) arm(h, -1, 0.95, -0.1) arm(h, 1, 1.1 + math.max(0, sin(t * 1.4)) * 1, -0.3) end
function MODE.play(h, t) leg(h, -1, 0) leg(h, 1, 0) arm(h, -1, 0.4) arm(h, 1, 1.5 - math.max(0, sin(t * 2.2)) * 0.7) end
function MODE.work(h, t) leg(h, -1, 0) leg(h, 1, 0) arm(h, -1, 1.1 + sin(t * 3) * 0.2, -0.15) arm(h, 1, 1.1 - sin(t * 3) * 0.25, -0.15) end
function MODE.hands(h, t) leg(h, -1, 0) leg(h, 1, 0) arm(h, -1, 2.9 + sin(t * 9) * 0.04, 0.2) arm(h, 1, 2.9 - sin(t * 9) * 0.04, 0.2) end
function MODE.dance(h, t) local s = sin(t * 7) leg(h, -1, s * 0.3) leg(h, 1, -s * 0.3) arm(h, -1, 2 + s * 0.8, 0.3) arm(h, 1, 2 - s * 0.8, 0.3) end
function MODE.wave(h, t) leg(h, -1, 0) leg(h, 1, 0) arm(h, -1, 0.05) arm(h, 1, 2.8, 0.2 + sin(t * 9) * 0.3) end
function MODE.fold(h, t) leg(h, -1, 0) leg(h, 1, 0) X.reach(h, -1, V(0.55, 3.05, -0.72), V(-0.6, -1, -0.2)) X.reach(h, 1, V(-0.5, 3.2, -0.8), V(0.6, -1, -0.2)) end
function MODE.lie(h, t) leg(h, -1, 0.15) leg(h, 1, -0.1) arm(h, -1, 0.3, 0.5) arm(h, 1, 0.3, 0.5) end
---------------------------------------------------------------- what they say
local SAY = {
	any = { "Morning.", "Nice weather for it.", "Did you hear about the bank?", "Harden is up to something.", "My cousin saw a deer. Twice.", "I'm late.", "That's not my car.", "Don't look at me like that.", "The pie is good today.", "I only came for milk.", "They raised the rent again.", "Is that thing loaded?", "Somebody took my pickup!", "I love this town. Mostly.", "Tess fixed my truck. It's faster now. Too fast.", "Never bet on the casino.", "Watch the bend by the tower.", "Cute shoes.", "My back hurts." },
	night = { "Quiet night.", "Can't sleep either?", "The Spur is still open.", "Lock your doors, they say.", "Look at those stars.", "One more and I'm going home." },
	morning = { "Coffee first.", "Look at that sunrise.", "Too early for this.", "The birds are loud today.", "Good morning, Blackpine!" },
	scared = { "He's got a gun!", "RUN!", "Call the sheriff!", "Not again!", "Get down!", "I have a family! Of cats!" },
	car = { "HEY! Watch it!", "Are you crazy?!", "Learn to drive!", "I'm WALKING here!", "My ice cream!", "That's a sidewalk!" },
	hello = { "Hey.", "Howdy.", "You're new.", "Boss.", "Be careful out there." },
	cone = { "Take my car, just don't hurt it!", "That's a rental!", "You'll hear from my lawyer!", "Not the Duchess!", "At least leave my sandwich!" },
}
local bubbles = {}
local function speak(p, text, secs)
	if #bubbles >= 5 or not p.h then return end
	for _, b in ipairs(bubbles) do if b.p == p then return end end
	local g = Instance.new("BillboardGui") g.Size, g.StudsOffsetWorldSpace, g.MaxDistance, g.Adornee, g.AlwaysOnTop = UDim2.fromScale(7.5, 1.5), V(0, 6.9 * p.h.k, 0), 60, p.h.root, false
	local t = Instance.new("TextLabel") t.Size, t.BackgroundColor3, t.BackgroundTransparency, t.TextScaled, t.TextWrapped, t.Font, t.TextColor3, t.Text = UDim2.fromScale(1, 1), hex("f5f2ea"), 0.08, true, true, Enum.Font.GothamMedium, hex("1a1f24"), text
	local c, q = Instance.new("UICorner"), Instance.new("UIPadding") c.CornerRadius = UDim.new(0.3, 0) c.Parent = t q.PaddingLeft, q.PaddingRight, q.PaddingTop, q.PaddingBottom = UDim.new(0.05, 0), UDim.new(0.05, 0), UDim.new(0.12, 0), UDim.new(0.12, 0) q.Parent = t
	t.Parent = g g.Parent = X.folder
	table.insert(bubbles, { p = p, g = g, till = clock() + (secs or 2.6) })
end
local function pick(l) return l[math.random(#l)] end
---------------------------------------------------------------- who is where. a: which way they look inside the building, h: from what hour to what hour
local function base(k) -- the same directions the buildings have
	local at = D.at(k)
	if k == "cars" or k == "store" or k == "jewel" then return CFrame.new(at) end
	if k == "diner" or k == "guns" or k == "bank" or k == "police" or k == "clinic" or k == "garage" then return CFrame.lookAt(at, at + V(0, 0, 1)) end
	if k == "casino" then return CFrame.lookAt(D.at("casino", 6, 10), D.at("casino", -34, -20)) end
	if k == "gas" or k == "farm" or k == "quarry" or k == "mill" or k == "cabin" then local _, ro, i = D.near(at.X, at.Z) local p = D.line(ro)[i] return CFrame.lookAt(at, V(p.X, at.Y, p.Z)) end
	return CFrame.new(at)
end
local B, F, NIGHT, DAY = PI, 0, { 18, 6 }, { 6, 21 }
local LIST = {
	{ "diner", 0, 8.4, F, "work", "waitress", say = { "Refill, hon?", "Pie's fresh. Mostly.", "Sit anywhere you like." } }, { "diner", 9, 8.6, F, "work", "cook" }, { "diner", -11, 8.4, F, "fold", "marlow", name = "Marlow", story = { 1, 9 }, say = { "You again. Good.", "Money sleeps in a stash, kid.", "Coffee's free. Advice isn't." } },
	{ "diner", -8, 1.6, B, "eat", y = 0.7 }, { "diner", 0, 1.6, B, "eat", y = 0.7, h = DAY }, { "diner", 8, 1.6, B, "sit", y = 0.7 }, { "diner", -17, -11.3, B, "eat", y = 0.5, h = DAY }, { "diner", -17, -4.8, F, "eat", y = 0.5, h = DAY }, { "diner", 17, -11.3, B, "sit", y = 0.5 },
	{ "guns", 0, 9.4, F, "fold", "dale", name = "Dale", say = { "Everything here is legal. Today.", "Point it that way, please.", "No refunds on rockets." } }, { "guns", -9, -3, B, "idle" },
	{ "bank", -16, 0.6, F, "work", "teller", rob = "bank" }, { "bank", 16, 0.6, F, "work", "teller", rob = "bank" }, { "bank", 8, -18, F, "fold", "guard", rob = "bank" }, { "bank", -16, -6.6, B, "idle", rob = "bank", h = DAY }, { "bank", 15, -6.6, B, "phone", rob = "bank", h = DAY }, { "bank", 13, -10, B, "idle", rob = "bank", h = DAY },
	{ "police", -10, 6.6, F, "work", "deputy", say = { "Nothing to see here.", "Is that your car?", "Keep walking." } }, { "police", 18, 9, F, "idle", "inmate", say = { "Psst. You got a file?" } }, { "police", 2, -20, F, "fold", "deputy" },
	{ "clinic", -4, 0, F, "idle", "nurse", say = { "You again? Sit down.", "Stop getting shot." } }, { "clinic", 11, 7, F, "sit", y = 0.5 },
	{ "garage", -13, 2, F, "fold", "tess", name = "Tess", story = { 4, 99 }, say = { "Don't scratch it.", "Bring me something fast.", "I can fix that. I can fix anything.", "Hey, boss." } }, { "garage", 9, 3, B, "work", "mechanic" },
	{ "cars", 0, -4, F, "wave", "seller", say = { "No questions, no refunds!", "She only had one owner. He ran.", "For you? Full price." } }, { "cars", 14, 2, B, "idle", h = DAY }, { "store", -12, 3.2, F, "work", "clerk" }, { "store", 6, -6, B, "idle", h = DAY }, { "store", 12, -4, 1, "phone", h = DAY },
	{ "jewel", 0, 11.4, F, "fold", "goldie", name = "Goldie", rob = "jewel", say = { "Look with your eyes, dear.", "That one costs more than your house." } }, { "jewel", -9, -7, B, "idle", rob = "jewel", h = DAY },
	{ "gas", 12, 29.6, F, "fold", "clerk", say = { "Pump two is broken. So is three.", "Buy something or leave." } }, { "gas", 14, -6, 1.5, "work" }, { "gas", -26, 10, F, "phone", h = NIGHT },
	{ "casino", -22.5, 0.4, F, "work", "dealer", rob = "casino" }, { "casino", 22.5, 0.4, F, "work", "dealer", rob = "casino" }, { "casino", 7.5, 14.4, F, "work", "dealer", rob = "casino" }, { "casino", -24.5, -8, B, "talk", "rich", rob = "casino" }, { "casino", -20.5, -8, B, "idle", "gown", rob = "casino" }, { "casino", 22.5, -8, B, "talk", rob = "casino" }, { "casino", 9.6, 5.8, B, "idle", "gold", rob = "casino", h = NIGHT }, { "casino", -7.5, -8, B, "play", rob = "casino" }, { "casino", 4.5, -8, B, "play", rob = "casino" }, { "casino", 7.7, -8, B, "play", rob = "casino", h = NIGHT }, { "casino", -22, 6, B, "play", rob = "casino" }, { "casino", -5, 6, B, "play", rob = "casino", h = NIGHT }, { "casino", 22.6, 6, B, "play", rob = "casino" }, { "casino", -26, 18.9, F, "work", "dealer" }, { "casino", -30, 13.6, B, "idle", "rich", h = NIGHT }, { "casino", -22, 13.6, B, "talk", "gown", h = NIGHT },
	{ "casino", -8, -25, F, "fold", "bouncer", say = { "Name?", "Not in those shoes.", "The house always wins." } }, { "casino", 8, -25, F, "fold", "bouncer" }, { "casino", -3, -33, 0.6, "talk", "rich", h = NIGHT }, { "casino", 0, -35, 2.8, "talk", "gown", h = NIGHT }, { "casino", 14, -30, 1.2, "phone" },
	{ "farm", -30, -26, 1, "work", "farmer", say = { "Kessler's land. Keep off.", "Cows don't care about crime." } }, { "air", -40, -26, B, "talk", "birdie", name = "Birdie", story = { 14, 99 }, say = { "Wind's good today.", "You break it, you bought it.", "Helicopters are just angry fans." } }, { "air", -56, -30, F, "work", "mechanic" }, { "air", 18, -44, B, "idle", "mechanic" }, { "air", 40, -20, 2.4, "phone" },
	{ "mill", 0, 16, F, "work", "worker" }, { "mill", 14, 18, B, "work", "worker" }, { "mill", -30, 0, 1.4, "talk", "worker" }, { "mill", -33.5, 0.6, -1.5, "fold", "worker" }, { "quarry", 14, -24, 1, "work", "worker" }, { "quarry", -8, 14, 2, "talk", "worker" }, { "quarry", -11, 16, -0.6, "idle", "worker" },
	{ "station", 12, -8, B, "wave", "master", say = { "Next train: soon. Probably.", "Mind the gap. There is no gap.", "Don't touch the lever." } }, { "station", -14, 12.2, B, "sit", y = 0.6 }, { "station", 14, 12.2, B, "phone" }, { "station", -4, 14, B, "idle", h = DAY },
	{ "look", -14, -24, F, "phone", "tourist", h = DAY, say = { "Honey, look! Another chase!", "You can see our car from here. Oh no." } }, { "look", -10, -24, F, "wave", "tourist", h = DAY }, { "tower", -30, -16, 0.6, "dance", "dj", say = { "KBPN! All the hits! Some of them songs!" } }, { "cabin", 8, -14, F, "sit", "fisher", y = 1 },
	{ "park", 5, 4, 0.9, "talk", h = NIGHT }, { "park", -5, 4, -0.9, "sit", y = -0.9, h = NIGHT }, { "park", 0, -6.5, B, "dance", h = NIGHT }, { "park", -30, 6, 1.2, "phone" }, { "park", 24, 20, 2, "talk", "biker" }, { "park", 21, 22, -1, "fold", "biker" },
	{ "prison", 20, -6, 0, "play", "inmate" }, { "prison", 26, -12, 2, "run", "inmate" }, { "prison", 14, -14, 4, "talk", "inmate" }, { "prison", 11, -16, 1, "fold", "inmate" }, { "prison", -50, -26, 0, "sit", "inmate", y = 0.3 }, { "prison", -34, -26, 0, "work", "inmate" }, { "prison", 0, -72, F, "fold", "guard" }, { "prison", 50, 20, 1.6, "fold", "guard" }, { "prison", -52, 44, F, "idle", "guard" },
}
-- people of the main street, in world places: { x, z, way they look, pose, role }
for _, q in ipairs({ { -32, 503.6, B, "work", "clerk", say = { "What'll it be?", "Your tab is longer than the road." } }, { -36, 507.8, F, "eat", "biker", y = 0.7 }, { -32.4, 507.8, F, "eat", y = 0.7 }, { -28.8, 507.8, F, "sit", y = 0.7, h = NIGHT }, { -39, 516, 1, "dance", h = NIGHT }, { -36, 519, 3, "dance", h = NIGHT }, { -30, 520, 2, "talk", "biker", h = NIGHT }, { -38, 530.6, B, "phone", h = NIGHT },
	{ 40, 507, B, "work", "teller", say = { "One for Cars That Explode?" } }, { 36, 532, 0, "idle", h = NIGHT }, { 36, 535, 0, "phone", h = NIGHT }, { 36.4, 538, 0.3, "talk", h = NIGHT }, { 39.4, 538, 1.4, "talk", h = NIGHT }, { 57, 604.6, F, "phone", y = 0 }, { 62, 604.6, F, "sit", y = -0.5 }, { -110, 538.2, B, "sit", y = -0.5 }, { 30, 538.2, B, "sit", y = -0.5, h = DAY }, { -40, 581.8, F, "sit", y = -0.5 }, { 120, 581.8, F, "eat", y = -0.5, h = DAY },
	{ -131, 533, 1.5, "talk" }, { -134, 533, -1.5, "talk" }, { 190, 589, 1.4, "talk", h = DAY }, { 187, 589.6, -1.4, "fold", h = DAY }, { 142, 602, -1.6, "work", "mechanic" }, { -150, 664.4, B, "phone" }, { -186, 664, B, "talk" }, { 128, 670, 2.6, "talk" }, { 131.5, 670.6, 1.6, "talk" }, { -216, 722, B, "wave", h = { 6, 10 } }, { 144, 722, B, "work", h = DAY }, { 72, 721, B, "sit", y = -0.7, h = { 5, 12 } } }) do q.world = true table.insert(LIST, q) end
-- the ones who walk: along a line, there and back, or round. n people, h hours
local WALK = {
	{ p = { { -246, 534.4 }, { 246, 534.4 } }, n = 16 }, { p = { { -243, 589 }, { 243, 589 }, { 243, 687 }, { -243, 687 } }, round = true, n = 20 }, { p = { { -232, 719 }, { 20, 719 }, { 232, 719 } }, n = 9 }, { p = { { 52, 722 }, { 52, 812 }, { 24, 838 }, { -26, 838 } }, n = 3 },
	{ p = { { -243, 589 }, { 243, 589 }, { 243, 687 }, { -243, 687 } }, round = true, n = 5, run = true, role = "jogger", h = { 5, 10 } }, { p = { { -246, 534 }, { 246, 534 } }, n = 7, h = NIGHT }, { p = { { 232, 720 }, { -232, 720 } }, n = 3, dog = true },
	{ k = "casino", p = { { -26, -31 }, { 26, -31 } }, n = 4 }, { k = "casino", p = { { -46, -40 }, { -10, -34 }, { 0, -20 }, { 0, -2 } }, n = 3, h = NIGHT }, { k = "park", p = { { -26, -26 }, { 28, -20 }, { 24, 22 }, { -22, 26 } }, round = true, n = 3 }, { k = "gas", p = { { -20, 8 }, { 24, 8 } }, n = 2 }, { k = "air", p = { { -70, -10 }, { 40, -16 } }, n = 2, role = "mechanic" }, { k = "prison", p = { { -80, -78 }, { 80, -78 }, { 80, 20 }, { -80, 20 } }, round = true, n = 3, role = "guard" }, { k = "mill", p = { { -36, -30 }, { 34, -30 } }, n = 2, role = "worker" }, { k = "look", p = { { -26, -20 }, { 24, -16 } }, n = 2, role = "tourist", h = DAY },
}
local function during(h, t) return not h or h[1] < h[2] and t >= h[1] and t < h[2] or h[1] > h[2] and (t >= h[1] or t < h[2]) end
local function groundAt(p) local h = W:Raycast(p + V(0, 5, 0), V(0, -14, 0), X.solid) return h and h.Position.Y or p.Y end
---------------------------------------------------------------- setting everybody up, without drawing anybody yet
function L.start()
	local seed = 0
	for _, q in ipairs(LIST) do
		seed += 1
		local cf = q.world and CFrame.new(q[1], 24, q[2]) * CFrame.Angles(0, q[3], 0) or base(q[1]) * CFrame.new(q[2], 0, q[3]) * CFrame.Angles(0, q[4], 0)
		local mode, role = q.world and q[4] or q[5], q.world and q[5] or q[6]
		table.insert(L.people, { seed = seed, at = cf.Position, a = select(2, cf:ToEulerAnglesYXZ()), y = q.y, mode = mode, role = role, h2 = q.h, say = q.say, name = q.name, rob = q.rob, story = q.story, ph = seed * 1.7, home = cf.Position, home_a = select(2, cf:ToEulerAnglesYXZ()) })
	end
	for wi, w in ipairs(WALK) do
		local b = w.k and base(w.k) or CFrame.new(0, 24, 0)
		local pts = {} for i, q in ipairs(w.p) do pts[i] = (b * CFrame.new(q[1], 0, q[2])).Position end
		if w.round then table.insert(pts, pts[1]) end
		local len = { 0 } for i = 2, #pts do len[i] = len[i - 1] + (pts[i] - pts[i - 1]).Magnitude end
		for i = 1, w.n do seed += 1
			table.insert(L.people, { seed = seed, walk = w, pts = pts, len = len, s = len[#len] * ((i - 0.5) / w.n + (wi * 0.31)) % len[#len], d = (seed % 2 == 0 or w.run) and 1 or -1, v = w.run and 15 or 5 + seed % 4 * 0.9, off = (seed % 5 - 2) * 0.9, role = w.role, h2 = w.h, dog = w.dog, ph = seed * 1.7, at = pts[1], a = 0, mode = "walk" })
		end
	end
	L.ready = true
end
local function along(p, dt) -- one step of a walker
	local n = #p.pts local total = p.len[n]
	p.s += p.d * p.v * (p.run and 3 or 1) * dt
	if p.walk.round then p.s %= total elseif p.s > total then p.s, p.d = total, -1 elseif p.s < 0 then p.s, p.d = 0, 1 end
	local i = 1 while i < n - 1 and p.len[i + 1] < p.s do i += 1 end
	local a, b = p.pts[i], p.pts[i + 1] local k = (b - a).Unit
	p.at = a + k * (p.s - p.len[i]) + V(-k.Z, 0, k.X) * (p.off + p.d * 1.1)
	return math.atan2(-k.X * p.d, -k.Z * p.d)
end
---------------------------------------------------------------- animals: a few blocks that move together
local function beast(kind, seed)
	local c = kind == "dog" and ({ "8a5a34", "2a2624", "d8c8a8", "6b6a66" })[seed % 4 + 1] or kind == "cow" and "efe9dc" or kind == "deer" and "9a6a42" or "f2efe6"
	local l
	if kind == "dog" then l = { { 0, 1.3, 0, 0.8, 0.8, 2, c }, { 0, 1.9, -1.3, 0.75, 0.75, 0.8, c }, { 0, 1.8, -1.8, 0.4, 0.35, 0.5, "2a2624" }, { -0.3, 2.4, -1.2, 0.2, 0.4, 0.2, c }, { 0.3, 2.4, -1.2, 0.2, 0.4, 0.2, c }, { 0, 1.7, 1.2, 0.2, 0.2, 0.9, c, "tail" }, { -0.28, 0.5, -0.7, 0.25, 1, 0.25, c, "l1" }, { 0.28, 0.5, -0.7, 0.25, 1, 0.25, c, "l2" }, { -0.28, 0.5, 0.7, 0.25, 1, 0.25, c, "l2" }, { 0.28, 0.5, 0.7, 0.25, 1, 0.25, c, "l1" } }
	elseif kind == "cow" then l = { { 0, 3.4, 0, 2.6, 2.6, 5.4, c }, { 0.9, 3.9, 0.8, 1, 1.7, 2, "2a2624" }, { -1, 3.3, -1.2, 0.8, 1.4, 1.6, "2a2624" }, { 0, 4.4, -3.4, 1.5, 1.5, 1.8, c, "head" }, { 0, 4, -4.4, 1.2, 0.9, 0.6, "e0a8a0", "head" }, { 0, 2, 1.4, 1.2, 0.6, 1.2, "e0a8a0" }, { 0, 3.4, 2.9, 0.25, 2.2, 0.25, "2a2624", "tail" }, { -0.9, 1.1, -2, 0.6, 2.2, 0.6, c, "l1" }, { 0.9, 1.1, -2, 0.6, 2.2, 0.6, c, "l2" }, { -0.9, 1.1, 2, 0.6, 2.2, 0.6, c, "l2" }, { 0.9, 1.1, 2, 0.6, 2.2, 0.6, c, "l1" } }
	elseif kind == "deer" then l = { { 0, 3, 0, 1.4, 1.5, 3.4, c }, { 0, 4.2, -1.9, 0.7, 1.9, 0.8, c }, { 0, 5.3, -2.4, 0.8, 0.8, 1.5, c, "head" }, { -0.6, 6.4, -2.1, 0.15, 1.7, 0.15, "d8c8a0", "head" }, { 0.6, 6.4, -2.1, 0.15, 1.7, 0.15, "d8c8a0", "head" }, { 0, 3.5, 1.9, 0.5, 0.6, 0.4, "f2efe6", "tail" }, { -0.45, 1.2, -1.3, 0.3, 2.4, 0.3, c, "l1" }, { 0.45, 1.2, -1.3, 0.3, 2.4, 0.3, c, "l2" }, { -0.45, 1.2, 1.3, 0.3, 2.4, 0.3, c, "l2" }, { 0.45, 1.2, 1.3, 0.3, 2.4, 0.3, c, "l1" } }
	else l = { { 0, 0.9, 0, 0.8, 0.8, 1.1, c }, { 0, 1.6, -0.5, 0.4, 0.6, 0.4, c, "head" }, { 0, 2, -0.5, 0.15, 0.25, 0.3, "c4302a", "head" }, { 0, 1.5, -0.8, 0.2, 0.15, 0.25, "e8a52a", "head" }, { 0, 1.3, 0.7, 0.5, 0.7, 0.3, c } } end
	local o = {} for i, q in ipairs(l) do o[i] = { M.part(X.folder, CFrame.new(0, -500, 0), V(q[4], q[5], q[6]), q[7], "s", nil, false), CFrame.new(q[1], q[2], q[3]), q[8], q[2] + q[5] / 2 } o[i][1].CastShadow = i == 1 end
	return o
end
local function trot(o, cf, t, going, graze)
	for _, q in ipairs(o) do
		local c = q[2] local s = q[3]
		if s == "l1" or s == "l2" then local a = going and sin(t * 11 + (s == "l1" and 0 or PI)) * 0.6 or 0 c = CFrame.new(c.X, q[4], c.Z) * CFrame.Angles(a, 0, 0) * CFrame.new(0, c.Y - q[4], 0)
		elseif s == "tail" then c = c * CFrame.Angles(0, sin(t * 6) * 0.5, 0) elseif s == "head" and graze then c = CFrame.new(0, -1.9 * graze, -0.7 * graze) * c end
		q[1].CFrame = cf * c
	end
end
local HERD = { { "cow", "farm", -50, -36 }, { "cow", "farm", -60, -22 }, { "cow", "farm", -42, -44 }, { "cow", "farm", -58, -44 }, { "hen", "farm", 14, -24 }, { "hen", "farm", 18, -27 }, { "hen", "farm", 11, -29 }, { "hen", "farm", 20, -21 }, { "dog", "farm", 6, -14 }, { "dog", "garage", 10, -14 }, { "deer", nil, -560, 200 }, { "deer", nil, -548, 210 }, { "deer", nil, 480, -300 }, { "deer", nil, 492, -292 }, { "deer", nil, -420, -400 }, { "deer", nil, 620, 300 }, { "deer", nil, -260, 40 }, { "deer", nil, -250, 52 } }
local herd = {}
---------------------------------------------------------------- birds in a loose flock, fireflies in the dark woods
local flock, flies
local function birds(now, cam, h)
	local on = h > 5.4 and h < 19 and cam.Y < 420
	if not on then if flock then for _, b in ipairs(flock) do for _, p in ipairs(b) do p:Destroy() end end flock = nil end return end
	if not flock then flock = {} for i = 1, H.touch and 6 or 10 do flock[i] = {} for k = 1, 3 do flock[i][k] = M.part(X.folder, CFrame.new(), k == 1 and V(0.4, 0.35, 1.5) or V(1.6, 0.1, 0.8), "22252a", "s", nil, false) flock[i][k].CastShadow = false end end end
	for i, b in ipairs(flock) do
		local g = i <= 5 and 0 or 2.4 local a = now * 0.13 + g + (i % 5) * 0.045 local r = 120 + g * 20 + (i % 3) * 5
		local c = V(math.floor(cam.X / 300 + 0.5) * 300, 0, math.floor(cam.Z / 300 + 0.5) * 300)
		local p = c + V(math.cos(a) * r, math.max(cam.Y, 30) + 46 + sin(now * 0.6 + i) * 4, math.sin(a) * r)
		local cf = CFrame.new(p) * CFrame.Angles(0, -a + PI, 0) local f = sin(now * 9 + i * 1.3) * 0.7
		b[1].CFrame = cf b[2].CFrame = cf * CFrame.Angles(0, 0, f) * CFrame.new(0.9, 0, 0) b[3].CFrame = cf * CFrame.Angles(0, 0, -f) * CFrame.new(-0.9, 0, 0)
	end
end
local function fireflies(now, at, h, road)
	local on = (h > 19.5 or h < 5) and road > 34
	if not on then if flies then for _, f in ipairs(flies) do f[1]:Destroy() end flies = nil end return end
	if not flies then flies = {} for i = 1, 16 do local p = M.part(X.folder, CFrame.new(at), V(0.28, 0.28, 0.28), "d8ff7a", "n", "Ball", false) flies[i] = { p, V(0, -900, 0), i * 2.1 } end end
	for _, f in ipairs(flies) do
		if (f[2] - at).Magnitude > 46 then local a, d = math.random() * 6.283, 10 + math.random() * 32 local p = at + V(math.cos(a) * d, 0, math.sin(a) * d) f[2] = V(p.X, groundAt(p + V(0, 6, 0)) + 2.5, p.Z) end
		f[1].CFrame = CFrame.new(f[2] + V(sin(now * 0.7 + f[3]) * 3, sin(now * 1.1 + f[3] * 2) * 1.4, math.cos(now * 0.6 + f[3]) * 3)) f[1].Transparency = 0.5 - sin(now * 2.4 + f[3]) * 0.5
	end
end
---------------------------------------------------------------- lamps, windows, neon, traffic lights
local lamps, wins, chase, neon, signs, bulbs, tl
local function collect()
	lamps, wins, chase, neon, signs, bulbs, tl = {}, {}, { {}, {} }, {}, {}, {}, {}
	for _, o in ipairs(W.World:GetDescendants()) do
		local n = o.Name
		if n == "Lamp" or n == "Glow" then local l = o:FindFirstChildWhichIsA("SpotLight") or o:FindFirstChildWhichIsA("PointLight") if l then l.Enabled = false table.insert(lamps, { l, o.Position, n == "Lamp", o, b = l.Brightness }) end
		elseif n == "Win" then table.insert(wins, { o, (o.Position.X * 12.99 + o.Position.Z * 78.2 + o.Position.Y * 37.7) % 1, o.Color, o.Material, o.Transparency })
		elseif n == "ChaseA" then table.insert(chase[1], o) elseif n == "ChaseB" then table.insert(chase[2], o) elseif n == "Neon" then table.insert(neon, { o, o.Material }) elseif n == "Bulb" then table.insert(bulbs, o)
		elseif n == "Sign" then local g = o:FindFirstChildWhichIsA("SurfaceGui") table.insert(signs, { o, g })
		elseif n:sub(1, 2) == "TL" then tl[n] = o end
	end
end
local last, windowAt, chaseAt = {}, 1, 0
local NEON, PLAIN = Enum.Material.Neon, Enum.Material.SmoothPlastic
local WARM, COLD, TV = hex("ffcf85"), hex("fff0d0"), hex("7aa8ff")
local function lights(now, cam, h)
	if not lamps then collect() end
	local dark = (h < 7.1 or h > 18) and not X.nopower
	local night = h < 5.6 or h > 18.7
	-- the nearest lamps really shine, the others only glow
	if now > (last.lamp or 0) then last.lamp = now + 0.5
		local l = {} for _, q in ipairs(lamps) do local d = (q[2] - cam).Magnitude q.d = d if d < (q[3] and 330 or 130) and not X.nopower and (not q[3] or dark) then table.insert(l, q) else if q.on then q.on = nil q[1].Enabled = false end end end
		table.sort(l, function(a, b) return a.d < b.d end) for i, q in ipairs(l) do local on = i <= (H.touch and 18 or 40) if on ~= q.on then q.on = on q[1].Enabled = on end if on then q[1].Brightness = q.b * (q[3] and (night and 0.85 or 1) or night and 1.35 or 1) end end
		if last.dark ~= dark then last.dark = dark for _, q in ipairs(lamps) do if q[3] then q[4].Material = dark and NEON or PLAIN end end for _, o in ipairs(bulbs) do o.Material = dark and NEON or PLAIN end end
		if last.power ~= X.nopower then last.power = X.nopower for _, q in ipairs(neon) do q[1].Material = X.nopower and PLAIN or NEON end for _, l2 in ipairs(chase) do for _, o in ipairs(l2) do o.Material = PLAIN end end end
		if last.sign ~= dark then last.sign = dark for _, q in ipairs(signs) do if q[2] then q[2].LightInfluence, q[2].Brightness = dark and 0 or 1, dark and 2.2 or 1 end end end
	end
	-- windows: people come home, watch television, go to bed, get up
	local share = X.nopower and 0 or h > 17.8 and h < 22.6 and math.min(0.82, (h - 17.8) * 1.4) or h >= 22.6 and 0.36 or h < 4.8 and 0.2 or h < 7.6 and 0.55 or 0
	for _ = 1, 9 do
		windowAt = windowAt % math.max(1, #wins) + 1 local q = wins[windowAt] if not q then break end
		local on = (q[2] + math.floor(h * 0.7) * 0.37) % 1 < share local tv = on and q[2] * 91 % 1 < 0.14
		if on ~= q.on or tv then q.on = on local p = q[1] p.Material, p.Transparency = on and NEON or q[4], on and 0.12 or q[5] p.Color = on and (tv and TV:Lerp(Color3.new(0.1, 0.12, 0.2), math.random() * 0.6) or (q[2] * 53 % 1 < 0.3 and COLD or WARM)) or q[3] end
	end
	if now > chaseAt and not X.nopower then chaseAt = now + 0.42 last.a = not last.a for i, l in ipairs(chase) do local on = (i == 1) == (last.a == true) for _, o in ipairs(l) do o.Material = on and NEON or PLAIN end end end
	-- traffic lights
	if now > (last.tl or 0) then last.tl = now + 0.25 local t = W:GetServerTimeNow()
		for j in ipairs(D.CROSS) do local a, b = D.signal(j, t) if X.nopower then a, b = "", "" end for ax, s in ipairs({ a, b }) do if last[j * 10 + ax] ~= s then last[j * 10 + ax] = s for _, c in ipairs({ "r", "y", "g" }) do local on = c == s for _, o in ipairs(tl["TL" .. j .. ax .. c] and { tl["TL" .. j .. ax .. c] } or {}) do o.Material = on and NEON or PLAIN o.Color = on and hex(({ r = "ff3a2a", y = "ffc02a", g = "3fdc5a" })[c]) or hex("2a2c30") end end end end end
	end
end
---------------------------------------------------------------- something happens
function L.scare(at, r) -- shots, explosions
	for _, p in ipairs(L.people) do if p.h and (p.at - at).Magnitude < (r or 130) and p.role ~= "bouncer" then
		p.fear = clock() + 7 + (p.seed % 5) if p.walk then local k = p.at - at p.d = k:Dot(p.at + V(1, 0, 1) - at) > 0 and p.d or -p.d end
		if math.random() < 0.3 then speak(p, pick(SAY.scared)) end
	end end
end
function L.thrown(at) -- a driver who has just lost his car
	local a = math.random() * 6.283
	table.insert(L.people, { seed = math.random(500, 9000), at = at, a = a, ph = math.random() * 9, mode = "panic", free = V(-sin(a), 0, -math.cos(a)), till = clock() + 14, line = pick(SAY.cone) })
end
---------------------------------------------------------------- every frame
local order, sortAt, flip = {}, 0, 0
local function drop(p) if p.h then p.h.m:Destroy() p.h = nil end if p.tag then p.tag:Destroy() p.tag = nil end if p.pet then for _, q in ipairs(p.pet) do q[1]:Destroy() end p.pet = nil end end
function L.step(dt, now, root, car)
	if not L.ready then return end
	local cam = W.CurrentCamera.CFrame.Position
	local h = hour()
	lights(now, cam, h) birds(now, cam, h)
	local me = root and root.Position or cam
	if now > (last.road or 0) then last.road = now + 0.5 last.roadD = D.near(me.X, me.Z) N.air(h, X.nopower, math.max(0, 1 - (me - V(0, 24, 600)).Magnitude / 420), (me - D.at("casino")).Magnitude, (me - D.at("farm")).Magnitude, (me - V(-32, 24, 512)).Magnitude) end
	fireflies(now, me, h, last.roadD or 0)
	-- who is near enough to be drawn
	if now > sortAt then sortAt = now + 0.35
		local story = H.me and H.me.story or 1
		local war = {} for _, f in pairs(X.foes) do if not f.t.cop and #war < 12 then table.insert(war, f.at) end end
		order = {}
		for i = #L.people, 1, -1 do local p = L.people[i]
			if p.till and now > p.till then drop(p) table.remove(L.people, i) else
				p.dist = (p.at - cam).Magnitude
				local ok = p.dist < 250 and during(p.h2, h) and (not p.story or story >= p.story[1] and story <= p.story[2])
				if ok then for _, q in ipairs(war) do if (q - p.at).Magnitude < 75 then ok = false break end end end
				if ok then table.insert(order, p) elseif p.h then drop(p) end
			end
		end
		table.sort(order, function(a, b) return a.dist < b.dist end)
		for i, p in ipairs(order) do if i > L.max then drop(p) elseif not p.h then
			p.h = X.human(outfit(p.seed, p.role)) if p.dog then p.pet = beast("dog", p.seed) end
			if not p.walk and not p.free then p.y0 = groundAt(p.home) end
			if p.name then local g = Instance.new("BillboardGui") g.Size, g.StudsOffsetWorldSpace, g.MaxDistance, g.Adornee = UDim2.fromScale(4, 0.8), V(0, 5.9, 0), 70, p.h.root local t = Instance.new("TextLabel") t.Size, t.BackgroundTransparency, t.TextScaled, t.Font, t.TextColor3, t.TextStrokeTransparency, t.Text, t.Parent = UDim2.fromScale(1, 1), 1, true, Enum.Font.Oswald, hex("f2b84b"), 0.4, p.name, g g.Parent = X.folder p.tag = g end
		end end
	end
	-- fast cars, to jump away from
	local danger = {}
	if car and car.root and car.root.Parent then local v = car.root.AssemblyLinearVelocity if v.Magnitude > 13 then table.insert(danger, { car.root.Position, v, true }) end end
	for _, n in pairs(X.nums) do if n.v and n.v > 15 and n.kind ~= 6 and (n.at - cam).Magnitude < 200 then table.insert(danger, { n.at, CFrame.Angles(0, n.a, 0).LookVector * n.v }) end end
	flip += 1
	for i, p in ipairs(L.people) do
		local mode, yy = p.mode, p.y or 0
		local fear = p.fear and now < p.fear
		if p.free then p.at += p.free * 17 * dt if p.h then p.at = V(p.at.X, groundAt(p.at), p.at.Z) end if p.line and p.h then speak(p, p.line, 3) p.line = nil end mode = "panic"
		elseif p.walk then
			local stop = not fear and not p.walk.run and (now * 0.9 + p.ph * 11) % 41 < 4.5
			p.run = fear and not p.down
			if not p.down and not stop then p.ta = along(p, dt) end
			mode = fear and "panic" or stop and (p.seed % 3 == 0 and "phone" or "idle") or p.walk.run and "run" or "walk"
			p.a += (((p.ta or 0) - p.a + PI) % (2 * PI) - PI) * math.min(1, dt * 7)
		else
			if p.rob and (RS:GetAttribute("H_" .. p.rob) or 0) == -1 and not X.nopower or fear then mode = "hands" yy = (p.mode == "sit" or p.mode == "eat") and p.y or 0 if p.y then mode = p.mode end end
		end
		if p.h then
			-- aside!
			if not p.down and (p.walk or p.free or not p.y) then
				for _, q in ipairs(danger) do local o = p.at - q[1] local l = V(o.X, 0, o.Z) local sp = q[2].Magnitude local k = q[2] / sp
					if math.abs(o.Y) < 8 and l.Magnitude < 7 + sp * 0.28 and l:Dot(k) > -2 then local side = l - k * l:Dot(k) if side.Magnitude < 5 then
						local away = side.Magnitude > 0.3 and side.Unit or V(-k.Z, 0, k.X) p.down = { now, away, p.shove or V(0, 0, 0), l.Magnitude < 5 } if q[3] then speak(p, pick(SAY.car), 2.4) end break
					end end
				end
			end
			local at, tilt = p.at, 0
			if p.down then -- a dive to the side, a moment on the ground, up again and back to the path
				local e = now - p.down[1] local far = p.down[4] and 11 or 7.5
				local k = e < 0.4 and e / 0.4 or e < 2.4 and 1 or math.max(0, 1 - (e - 2.4) / 1.6)
				at += p.down[2] * far * k + V(0, e < 0.4 and sin(e / 0.4 * PI) * 1.6 or 0, 0)
				tilt = e < 0.4 and e / 0.4 or e < 1.7 and 1 or e < 2.2 and 1 - (e - 1.7) / 0.5 or 0
				if tilt > 0 then mode = "lie" elseif e < 2.4 then mode = "wave" else mode = "walk" end
				if e > 4 then p.down = nil end
			end
			if p.dist < 110 or (flip + i) % 3 == 0 then
				if p.walk and (flip + i) % 12 == 0 or not p.gy then p.gy = p.walk and groundAt(V(at.X, p.pts[1].Y, at.Z)) or p.free and at.Y or p.y0 or at.Y end
				local y = p.free and at.Y or p.gy
				local o = p.h.was p.h.was = at local gone = o and V(at.X - o.X, 0, at.Z - o.Z).Magnitude or 0
				if mode == "walk" or mode == "run" or mode == "panic" then p.h.p = (p.h.p or p.ph) + math.min(gone, 3) / p.h.k * X.stride(mode == "walk" and 0.46 or 0.87) end
				p.h.sink = 0 MODE[mode](p.h, now + p.ph) local sink = p.h.sink
				p.h.root.CFrame = CFrame.new(at.X, y + sink + yy + (at.Y - p.at.Y) + tilt * 0.5, at.Z) * CFrame.Angles(0, p.a, 0) * CFrame.Angles(-tilt * 1.5 - (mode == "walk" and 0.04 or (mode == "run" or mode == "panic") and 0.16 or 0), 0, 0)
			end
			if p.pet then local b = CFrame.new(at.X, p.gy or at.Y, at.Z) * CFrame.Angles(0, p.a, 0) trot(p.pet, b * CFrame.new(2.4, 0, -2.6), now, mode == "walk" or mode == "panic") end
			-- a word when you come close
			if p.dist < 60 and not fear and not p.down and root and (p.at - me).Magnitude < 15 and now > (p.spoke or 0) then p.spoke = now + 14 + (p.seed % 7) * 3 if math.random() < (p.say and 0.9 or 0.42) then speak(p, p.say and pick(p.say) or pick(h < 9 and h > 5 and math.random() < 0.5 and SAY.morning or (h > 20 or h < 5) and SAY.night or math.random() < 0.25 and SAY.hello or SAY.any)) end end
		end
	end
	for i = #bubbles, 1, -1 do local b = bubbles[i] if now > b.till or not b.p.h then b.g:Destroy() table.remove(bubbles, i) end end
	-- animals
	for i, q in ipairs(HERD) do
		local o = herd[i]
		if not o then local b = q[2] and base(q[2]) * CFrame.new(q[3], 0, q[4]) or CFrame.new(q[3], 0, q[4]) o = { at = b.Position, home = b.Position, a = i * 1.3 } herd[i] = o end
		local d = math.sqrt((o.at.X - cam.X) ^ 2 + (o.at.Z - cam.Z) ^ 2)
		if d < (q[1] == "deer" and 230 or 180) then
			if not o.b then o.b = beast(q[1], i) o.y = nil end
			local shy = q[1] == "deer" and (o.at - V(me.X, o.at.Y, me.Z)).Magnitude < 46 or q[1] == "hen" and (o.at - me).Magnitude < 9
			if shy then local k = o.at - V(me.X, o.at.Y, me.Z) k = k.Magnitude > 0.1 and k.Unit or V(1, 0, 0) o.go, o.till = V(k.X, 0, k.Z), now + 1.6 end
			local going = o.till and now < o.till
			if not going and (now + i * 5) % 17 < 0.03 then local a = math.random() * 6.283 o.go, o.till, o.slow = V(-sin(a), 0, -math.cos(a)), now + 2.2, true if (o.at - o.home).Magnitude > 22 then local k = o.home - o.at o.go = V(k.X, 0, k.Z).Unit end going = true end
			if going then o.at += o.go * (shy and q[1] == "deer" and 30 or o.slow and 3 or 11) * dt o.a += ((math.atan2(-o.go.X, -o.go.Z) - o.a + PI) % (2 * PI) - PI) * math.min(1, dt * 6) else o.slow = nil end
			if not o.y or going and (flip + i) % 5 == 0 then local g = W:Raycast(V(o.at.X, 460, o.at.Z), V(0, -600, 0), X.solid) o.y = g and g.Position.Y or 24 end
			trot(o.b, CFrame.new(o.at.X, o.y, o.at.Z) * CFrame.Angles(0, o.a, 0), now + i, going, (q[1] == "cow" or q[1] == "deer") and not going and math.max(0, sin(now * 0.4 + i * 2)) or q[1] == "hen" and math.max(0, sin(now * 5 + i)) * 0.35 or nil)
		elseif o.b then for _, p in ipairs(o.b) do p[1]:Destroy() end o.b = nil if (o.at - o.home).Magnitude > 60 then o.at = o.home end end
	end
end
return L

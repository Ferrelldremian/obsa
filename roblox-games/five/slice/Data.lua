-- Last Slice: the pizzas, the numbers and the words
local D = { SLICES = 12, R = 74, AT = Vector3.new(0, 100, 0), SEATS = 10, WAIT = 12 }
D.PIZZA = {
	{ id = "classic", n = "Margherita", d = "Push everyone off. Last topping wins!", cheese = "ffd35a", crust = "c98b45", sauce = "d8402c", spot = "e04a32" },
	{ id = "ice", n = "Frozen Pizza", d = "Straight from the freezer. Very slippery!", cheese = "bfeaff", crust = "8fb4d8", sauce = "5b8fd9", spot = "e6f6ff", slip = true },
	{ id = "spin", n = "Spinning Pizza", d = "The whole pizza turns. Hold on!", cheese = "ffc83f", crust = "b8743a", sauce = "c9304a", spot = "6cc04a", spin = 0.16 },
	{ id = "volcano", n = "Volcano Pizza", d = "Chilli bursts out of the red circles!", cheese = "ff9a3c", crust = "6b3a2a", sauce = "a01f1f", spot = "ff3b2f", burst = 1.6 },
	{ id = "moon", n = "Moon Pizza", d = "Low gravity. Shoves send you to space!", cheese = "d9d4f2", crust = "6a5fa8", sauce = "3d2f80", spot = "8a7fe0", gravity = 70, push = 0.8 },
	{ id = "tiny", n = "Pizza Bite", d = "Small pizza. Big trouble!", cheese = "ffd35a", crust = "c98b45", sauce = "d8402c", spot = "3f7f3a", small = 0.66 },
	{ id = "olive", n = "Rolling Olives", d = "Giant olives roll across. Jump!", cheese = "ffe08a", crust = "a86f3a", sauce = "d8402c", spot = "2f3a2a", olives = 2.4 },
	{ id = "fast", n = "Hungry Giant", d = "He eats twice as fast!", cheese = "ffbf4a", crust = "8a5a3c", sauce = "e0483f", spot = "ff8f3a", quick = 0.55 },
}
D.NAMES = { "Pepper Ronny", "Olive Oyelle", "Mush Room", "Basil", "Annie Chovy", "Pine Apple", "Tom Ato", "Jalapeno Joe", "Moz Zarella", "Hammy", "Corny", "Spinach Sid", "Garlic Gary", "Chili Billy" }
D.BOT = { "e04a32", "2f3a2a", "f2e6d0", "3f9f45", "9db8c9", "ffd23f", "ff5f4a", "5fae3a", "fff6e4", "ff8fa8", "ffe45c", "2f7f45", "f6efe0", "c9201f" }
D.POWER = { -- things to grab: name, colour, what it does
	{ id = "chili", n = "CHILLI! Super fast", c = "ff3b2f", t = 7 }, { id = "garlic", n = "GARLIC! Giant shove", c = "fff6e4", t = 8 }, { id = "cheese", n = "CHEESE! You can't be pushed", c = "ffd23f", t = 6 }, { id = "soda", n = "SODA! Double jump", c = "4bb3ff", t = 9 },
}
D.CFG = {
	store = "Slice_v1", music = { 1846743916, 1842172845 }, title = "LAST SLICE", how = "SHOVE others off the pizza. Run when your slice turns red!", gift = 50, star = 30000, starName = "Become a master topping", board = "Wins", show = { "Wins", "Shoves", "Stars" },
	upgrades = {
		{ id = "shove", n = "Stronger shove", d = "Send them further", icon = "💪", max = 12, cost = 40, grow = 1.55 }, { id = "legs", n = "Quick legs", d = "Run faster", icon = "🏃", max = 12, cost = 40, grow = 1.55 },
		{ id = "heavy", n = "Extra cheese", d = "Harder to push", icon = "🧀", max = 12, cost = 50, grow = 1.6 }, { id = "dash", n = "Oil slide", d = "Slide again sooner", icon = "💨", max = 10, cost = 60, grow = 1.6 },
		{ id = "tips", n = "Bigger prize", d = "15% more coins", icon = "💰", max = 20, cost = 80, grow = 1.5 }, { id = "luck", n = "Second chance", d = "Bounce back once a round (first level), higher after that", icon = "🍀", max = 4, cost = 400, grow = 2.6 },
	},
	looks = {
		{ n = "Plain topping", c = "e8d8b8", price = 0, d = "Just you" }, { n = "Pepperoni hat", c = "e04a32", c2 = "ff8f7a", price = 200, d = "A classic on every pizza" }, { n = "Mushroom cap", c = "f2e6d0", c2 = "b08a5a", price = 500, d = "A fun guy" }, { n = "Olive helmet", c = "2f3a2a", c2 = "6b8a4a", price = 1000, d = "Rolls well" },
		{ n = "Pineapple crown", c = "ffd23f", c2 = "3f9f45", price = 2500, d = "Yes, on pizza" }, { n = "Chilli horns", c = "e0201f", c2 = "3f9f45", price = 6000, d = "Too hot to touch" }, { n = "Chef's hat", c = "ffffff", c2 = "e0483f", price = 14000, d = "You made this pizza" }, { n = "Golden slice", c = "ffc21f", c2 = "ffffff", price = 40000, d = "The last one, for ever" },
	},
	quests = { { "round", 5, "Play 5 rounds", 100 }, { "win", 1, "Win a round", 150 }, { "ko", 8, "Shove 8 toppings off", 160 }, { "power", 6, "Grab 6 power-ups", 120 }, { "top3", 3, "Finish in the top 3 three times", 160 }, { "win", 3, "Win 3 rounds", 320 }, { "ko", 20, "Shove 20 toppings off", 300 } },
}
-- hats, in studs above the head's middle
D.HAT = {
	{}, { { "c", 0, 0.75, 0, 2.6, 0.4, 2.6, "e04a32" }, { "s", 0.5, 0.95, 0.3, 0.5, 0.2, 0.5, "ff8f7a" }, { "s", -0.4, 0.95, -0.4, 0.4, 0.2, 0.4, "ff8f7a" } }, { { "s", 0, 1, 0, 3, 1.7, 3, "f2e6d0" }, { "s", 0.7, 1.55, 0.5, 0.7, 0.4, 0.7, "b08a5a" }, { "s", -0.7, 1.5, -0.4, 0.6, 0.4, 0.6, "b08a5a" } },
	{ { "s", 0, 0.7, 0, 2, 1.8, 2, "2f3a2a" }, { "c", 0, 1.5, 0, 0.7, 0.3, 0.7, "e0483f" } }, { { "s", 0, 1.2, 0, 1.5, 2, 1.5, "ffd23f" }, { "k", 0, 2.7, 0, 0.9, 1.5, 0.9, "3f9f45" }, { "k", 0.5, 2.4, 0, 0.5, 1.2, 0.5, "58bb55", 0, 0, -0.6 }, { "k", -0.5, 2.4, 0, 0.5, 1.2, 0.5, "58bb55", 0, 0, 0.6 } },
	{ { "k", 0.7, 1.1, 0, 0.6, 1.8, 0.6, "e0201f", 0, 0, -0.5 }, { "k", -0.7, 1.1, 0, 0.6, 1.8, 0.6, "e0201f", 0, 0, 0.5 } }, { { "c", 0, 1, 0, 1.5, 1, 1.5, "ffffff" }, { "s", 0, 1.9, 0, 2.4, 1.4, 2.4, "ffffff" }, { "c", 0, 0.65, 0, 1.6, 0.25, 1.6, "e0483f" } },
	{ { "k", 0, 1.6, 0, 2.4, 2.4, 0.5, "ffc21f", 0, 0, 0, "m" }, { "b", 0, 2.7, 0, 2.6, 0.5, 0.7, "c98b45" }, { "s", 0.3, 1.9, 0.3, 0.5, 0.5, 0.2, "e04a32" } },
}
return D

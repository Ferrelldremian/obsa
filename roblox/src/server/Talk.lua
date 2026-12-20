-- What the people of the hall say. Plain data: Bots.lua picks from these.
-- {name} is replaced with the player's display name.
local Talk = {}

-- two adventurers chatting: the lines alternate, the one who walked over speaks first
Talk.patrons = {
	{ "Heard the Lich King fell again last night.", "He never stays down. Bring potions.", "And a friend." },
	{ "Lost my whole kit on floor six.", "Should have taken the blue portal.", "One more chest, I said." },
	{ "What's the trick with the red flash?", "Tap Shift just before it lands.", "Too early and it still hurts.", "Then practise on the dummy." },
	{ "Someone was hunting raiders in the Crypt.", "A Hunter? Did they get you?", "Nearly. I rolled and ran for the portal." },
	{ "Are the Depths worth it?", "Better loot. Meaner monsters.", "So yes, then." },
	{ "Gold's safe when you die, right?", "Gold and stash, always.", "Good. I'm carrying everything.", "...Bad idea." },
	{ "The Ash Lord cooked my boots off.", "Stay out of the lava, then.", "Great advice. Truly." },
	{ "Bram put an edge on my sword.", "Costs like a new one, though.", "Worth every coin." },
	{ "You run with a party?", "Tavern table. Old Tolly keeps the list.", "Maybe tonight, then." },
	{ "Third floor, there's a Sanctuary.", "Every third floor. Safe, with a portal out.", "Best door in the whole Vault." },
	{ "I saw the board. You're climbing.", "Top raider or bust.", "Bust is more likely." },
	{ "The Cave Troll hits like a falling wall.", "Roll through it. Don't block it.", "I blocked it.", "I can tell." },
	{ "Ever seen the bottom of the Vault?", "Nobody has. That's the point.", "Somebody will." },
	{ "Mara says potions are cheap today.", "She says that every day.", "And every day I buy them." },
	{ "Survival Waves. How far did you get?", "Far enough to regret it.", "That's the spirit." },
	{ "Why do skeletons carry bows?", "Why do you carry three swords?", "...Fair." },
	{ "I only take what I can afford to lose.", "Smart. I take everything.", "And how is that going?", "I'm here borrowing a sword." },
	{ "What class are you trying next?", "Whatever the mirror shows me.", "It showed me a Rogue. I'm keeping it." },
}

-- an adventurer walks up to someone who works here: the adventurer speaks first
Talk.staff = {
	Merchant = {
		{ "Any potions left?", "For you? Always. For a price.", "There it is." },
		{ "What'll you give me for this ring?", "Less than you hope. More than Bram would.", "Deal." },
		{ "Prices went up.", "So did the monsters." },
	},
	Blacksmith = {
		{ "Can you fix this?", "I can fix anything but your aim." },
		{ "Make it sharper.", "Bring me the parts and the gold.", "Always the gold." },
		{ "What's the best steel?", "The kind you bring back alive." },
	},
	Stash = {
		{ "Hold my spare armour?", "The stash is safe. Nothing leaves without you." },
		{ "Which helm should I take?", "The one you can afford to lose." },
	},
	Mirror = {
		{ "Does this cloak suit me?", "Better than the last one.", "The last one was on fire." },
		{ "I want to walk a different path.", "Then look in the mirror and choose." },
	},
	Quests = {
		{ "Any work, Captain?", "The board is full. Pick one and get moving." },
		{ "I finished that job.", "Then claim it at the board. Well fought." },
	},
	Party = {
		{ "Anyone looking for a group?", "Check the table. Folk sign up all night." },
		{ "The usual, Tolly.", "The usual is water. You owe me gold.", "Water, then." },
	},
	Guide = {
		{ "How do I get out alive?", "The blue portal takes you home.", "And the others?", "Deeper." },
		{ "What's down there, really?", "Read the handbook. Then you tell me." },
	},
	Play = {
		{ "Where should a beginner start?", "The campaign. Floor one. Don't skip it." },
		{ "Is this map right?", "It was when I drew it. The Vault moves." },
	},
	Warden = {
		{ "Gates are quiet today.", "Quiet is when I worry." },
		{ "Anyone come back from the Inferno?", "Some. Warmer than they left." },
	},
}

-- said to a player who walks close
Talk.bark = {
	Merchant = { "Potions, gear, fair prices!", "Sell me your loot, {name}.", "Don't go down there empty-handed." },
	Blacksmith = { "Bring me parts and I'll make it worth carrying.", "That blade could use some work.", "Mind the sparks, {name}." },
	Stash = { "Your gear is all here, {name}.", "Check your kit before you leave.", "Take only what you can afford to lose." },
	Mirror = { "Have a look at yourself, {name}.", "New class? New look? The mirror is free." },
	Quests = { "New notices on the board.", "Work for those who want it, {name}." },
	Party = { "Looking for a party? Pull up a chair.", "Friends make the Vault shorter." },
	Guide = { "New here? The handbook has everything.", "Knowledge weighs nothing, {name}." },
	Play = { "Ready when you are, {name}.", "Pick a road. They all go down." },
	Warden = { "The gates are open. Come back alive.", "Blue portal home. Remember it, {name}." },
}

-- said when a player uses that person's station
Talk.greet = {
	Merchant = { "Let's trade.", "What'll it be, {name}?" },
	Blacksmith = { "Let's see what you've got.", "The forge is hot." },
	Stash = { "Here's your kit.", "All accounted for." },
	Mirror = { "Take your time.", "Who will you be today?" },
	Quests = { "Pick your work." },
	Party = { "Who's joining you tonight?" },
	Guide = { "Read well. It'll keep you alive." },
	Play = { "Where to, {name}?" },
}

-- an adventurer to a player passing by
Talk.toPlayer = { "Good luck down there.", "Careful in the Crypt, {name}.", "Watch for the red flash.", "See you at the portal.", "Evening, {name}.", "Bring back something shiny." }

return Talk

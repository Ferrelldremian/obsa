-- Bluff Tavern: the dice rules and the bots' thinking. Pure Lua, no Roblox calls,
-- so it can be tested outside Roblox (tools/test_rules.py).
--
-- Everyone has up to 5 hidden dice. A bid is { q = how many, f = which face 2..6 }.
-- Ones are wild (count as any face). Raise = more dice, or the same amount of a higher face.
-- LIAR: fewer than q on the table -> the bidder loses a die, otherwise the caller does.
-- SPOT ON: exactly q -> the caller wins a die back (max 5), otherwise the caller loses one.

local Rules = {}

Rules.START_DICE = 5
Rules.MAX_DICE = 5
Rules.SEATS = 4
Rules.TURN_SECONDS = 25

function Rules.higher(a, b)
	if not b then
		return a.q >= 1 and a.f >= 2 and a.f <= 6
	end
	return a.f >= 2 and a.f <= 6 and (a.q > b.q or (a.q == b.q and a.f > b.f))
end

function Rules.countFace(dice, f)
	local n = 0
	for _, d in ipairs(dice) do
		if d == f or d == 1 then
			n += 1
		end
	end
	return n
end

local function choose(n, k)
	local r = 1
	for i = 1, k do
		r = r * (n - k + i) / i
	end
	return r
end

-- chance that at least `need` of `unknown` dice show the face (a third: the face or a one)
function Rules.atLeast(need, unknown)
	if need <= 0 then
		return 1
	end
	if need > unknown then
		return 0
	end
	local p, s = 1 / 3, 0
	for k = need, unknown do
		s += choose(unknown, k) * p ^ k * (1 - p) ^ (unknown - k)
	end
	return s
end

function Rules.exactly(need, unknown)
	if need < 0 or need > unknown then
		return 0
	end
	local p = 1 / 3
	return choose(unknown, need) * p ^ need * (1 - p) ^ (unknown - need)
end

function Rules.smallestRaise(bid)
	if not bid then
		return { q = 1, f = 2 }
	end
	if bid.f < 6 then
		return { q = bid.q, f = bid.f + 1 }
	end
	return { q = bid.q + 1, f = 2 }
end

-- What the table shows: returns (true if the bid holds, how many there are)
function Rules.check(allDice, bid)
	local n = 0
	for _, dice in ipairs(allDice) do
		n += Rules.countFace(dice, bid.f)
	end
	return n >= bid.q, n
end

-- Bot personalities. tell = the habit that gives a bluff away.
Rules.BOTS = {
	{ name = "Patrick", call = 0.42, bluff = 0.30, tell = "slow", note = "thinks for ages before a bluff" },
	{ name = "Nova", call = 0.36, bluff = 0.42, tell = "bigtalk", note = "talks big when bluffing" },
	{ name = "Ghost", call = 0.48, bluff = 0.22, tell = "sixes", note = "bluffs on sixes" },
	{ name = "Mira", call = 0.55, bluff = 0.12, tell = "none", note = "almost never bluffs, calls a lot" },
	{ name = "Rex", call = 0.30, bluff = 0.50, tell = "hmm", note = "says \"hmm\" before a bluff" },
}
Rules.BIG_TALK = { "Easy.", "Too easy.", "Trust me.", "Obviously.", "Read it and weep." }
Rules.SMALL_TALK = { "Okay.", "Fine.", "Sure.", "Mm.", "..." }

-- Decide a bot's move.
-- bot: personality table; myDice: list; totalDice: all dice on the table; bid: current bid or nil
-- rnd: function() -> 0..1 ; returns action ("bid" | "liar" | "spot"), bid, info { lying, wait, talk }
function Rules.botMove(bot, myDice, totalDice, bid, rnd)
	local unknown = totalDice - #myDice
	local function chance(b)
		return Rules.atLeast(b.q - Rules.countFace(myDice, b.f), unknown)
	end
	if bid then
		local pt = chance(bid)
		local pe = Rules.exactly(bid.q - Rules.countFace(myDice, bid.f), unknown)
		if pe > 0.38 and rnd() < 0.5 then
			return "spot", nil, { wait = 1.2 }
		end
		if pt < bot.call then
			return "liar", nil, { wait = 1.2 }
		end
	end
	local options = {}
	local minQ = bid and bid.q or 1
	for q = minQ, minQ + 2 do
		for f = 2, 6 do
			local b = { q = q, f = f }
			if Rules.higher(b, bid) then
				table.insert(options, { b = b, pt = chance(b) })
			end
		end
	end
	if #options == 0 then
		return "liar", nil, { wait = 1 }
	end
	local pick
	if rnd() < bot.bluff then
		local pool = {}
		for _, o in ipairs(options) do
			if Rules.countFace(myDice, o.b.f) <= 1 and o.pt > 0.2 then
				table.insert(pool, o)
			end
		end
		if bot.tell == "sixes" then
			local six = {}
			for _, o in ipairs(pool) do
				if o.b.f == 6 then
					table.insert(six, o)
				end
			end
			if #six > 0 then
				pool = six
			end
		end
		if #pool > 0 then
			pick = pool[math.min(#pool, 1 + math.floor(rnd() * math.min(#pool, 4)))]
		end
	end
	if not pick then
		table.sort(options, function(a, b)
			if a.pt ~= b.pt then
				return a.pt > b.pt
			end
			return a.b.q < b.b.q
		end)
		local top = {}
		for _, o in ipairs(options) do
			if o.pt >= options[1].pt - 0.08 then
				table.insert(top, o)
			end
		end
		pick = top[math.min(#top, 1 + math.floor(rnd() * #top))]
		if bid and pick.pt < 0.3 then
			return "liar", nil, { wait = 1.2 }
		end
	end
	local lying = Rules.countFace(myDice, pick.b.f) + unknown / 3 < pick.b.q - 0.5
	local info = { lying = lying, wait = 1 + rnd() * 0.8 }
	if bot.tell == "slow" then
		info.wait = lying and (3.2 + rnd()) or (0.7 + rnd() * 0.3)
	elseif bot.tell == "bigtalk" then
		info.talk = lying and Rules.BIG_TALK[1 + math.floor(rnd() * #Rules.BIG_TALK)] or nil
	elseif bot.tell == "hmm" then
		info.talk = lying and "Hmm..." or nil
	end
	if not info.talk and rnd() < 0.25 then
		info.talk = Rules.SMALL_TALK[1 + math.floor(rnd() * #Rules.SMALL_TALK)]
	end
	return "bid", pick.b, info
end

return Rules

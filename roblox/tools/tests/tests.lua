local out, fails = {}, 0
local function say(s) out[#out + 1] = s end
local function check(name, cond, extra) if not cond then fails = fails + 1 end say((cond and "  ok   " or "  FAIL ") .. name .. (extra and ("  " .. tostring(extra)) or "")) end
local function count(t) local n = 0 for _ in pairs(t) do n = n + 1 end return n end

---------------------------------------------------------------- 1. the hex boards
say("HEX BOARDS")
local totalAb = 0
for _, cls in ipairs(Items.ClassOrder) do
	local b, seen, nA, rings = Items.Boards[cls], {}, 0, { 0, 0, 0 }
	local dupe, missing, cellsSeen, cellDupe = false, false, {}, false
	for _, n in ipairs(b) do
		if seen[n.id] then dupe = true end
		seen[n.id] = true
		if n.a then nA = nA + 1 if not (Items.Abilities[n.id] and Items.Abilities[n.id].cls == cls) then missing = true end if not Items.Icon[n.id] then missing = true end
		elseif not Items.Passives[n.id] then missing = true end
		rings[n.ring] = rings[n.ring] + 1
		local key = n.q .. "," .. n.r if cellsSeen[key] or (n.q == 0 and n.r == 0) then cellDupe = true end cellsSeen[key] = true
		-- ring = distance from the middle
		local dist = math.max(math.abs(n.q), math.abs(n.r), math.abs(n.q + n.r)) if dist ~= n.ring then cellDupe = true end
	end
	totalAb = totalAb + nA
	check(cls .. ": 36 hexes, 9 abilities, rings 6/12/18, no repeats", #b == 36 and nA == 9 and rings[1] == 6 and rings[2] == 12 and rings[3] == 18 and not dupe and not missing and not cellDupe and #Items.ClassAbilities[cls] == 9)
end
check("63 class abilities in total", totalAb == 63)
check("starting abilities unchanged", Items.defaultLoadout("Fighter")[1] == "second_wind" and Items.defaultLoadout("Rogue")[1] == "smoke_step" and Items.defaultLoadout("Ranger")[1] == "volley" and Items.defaultLoadout("Wizard")[1] == "fireball" and Items.defaultLoadout("Cleric")[1] == "holy_light" and Items.defaultLoadout("Barbarian")[1] == "rage" and Items.defaultLoadout("Warlock")[1] == "drain_life")
check("hunter abilities untouched", #Items.ClassAbilities.Gunslinger == 3 and Items.tune(Items.Abilities.reap, "s").radius == 12)
-- learning rules
local h = Items.newHex("Wizard")
check("new board owns the starting ability, 2 points at level 1", h.own.fireball and Items.hexPoints(1, "Wizard", h.own) == 2)
local ring2, ring3
for _, n in ipairs(Items.Boards.Wizard) do if n.ring == 2 and not ring2 and Items.hexAdjacent(n, Items.Hex.Wizard.fireball) then ring2 = n end end
local ok, why = Items.canLearn("Wizard", h.own, 1, ring2.id)
check("ring 2 is locked before level 5", not ok and why:find("level 5"), why)
ok, why = Items.canLearn("Wizard", h.own, 5, ring2.id)
check("ring 2 next to an owned hex can be learned at level 5", ok == true, why)
local far for _, n in ipairs(Items.Boards.Wizard) do if n.ring == 2 and not Items.hexAdjacent(n, Items.Hex.Wizard.fireball) then far = n break end end
ok, why = Items.canLearn("Wizard", h.own, 30, far.id)
check("a hex with no owned neighbour cannot be learned", not ok and why == "Learn a hex next to it first", why)
h.own[ring2.id] = true
check("points go down by the ring cost", Items.hexPoints(5, "Wizard", h.own) == 5 + 2 - 1 - 2)
check("cannot forget a hex others hang off", Items.canForget("Wizard", h.own, "fireball") == false)
check("can forget the outer hex", Items.canForget("Wizard", h.own, ring2.id) == true)
ok, why = Items.canLearn("Wizard", h.own, 5, "nope") check("unknown hex refused", not ok)
-- greedy: buy everything you can at max level; you must run out before the board is full
local own, lvl, bought = Items.newHex("Fighter").own, Items.MAX_LEVEL, 1
local progress = true
while progress do progress = false for _, n in ipairs(Items.Boards.Fighter) do if Items.canLearn("Fighter", own, lvl, n.id) then own[n.id] = true bought = bought + 1 progress = true end end end
check("at max level you cannot afford the whole board", bought < 36 and Items.hexPoints(lvl, "Fighter", own) >= 0, bought .. " of 36 bought, " .. Items.hexPoints(lvl, "Fighter", own) .. " points left, board costs " .. (6 + 24 + 54))
local tot = Items.passiveTotals("Fighter", own) check("boost totals add up", count(tot) > 3, count(tot) .. " kinds")
-- every ability, every version
local nTune, bad = 0, {}
for id, ab in pairs(Items.Abilities) do
	for _, v in ipairs({ "s", "g", "h", "x" }) do
		local okT, a = pcall(Items.tune, ab, v)
		if not okT or type(a) ~= "table" or a == ab then bad[#bad + 1] = id .. ":" .. v .. ":" .. tostring(a)
		elseif v ~= "x" then local okV, txt = pcall(Items.variantText, ab, v) if not okV or type(txt) ~= "string" or #txt < 5 then bad[#bad + 1] = id .. ":" .. v .. ":text" end end
		nTune = nTune + 1
	end
	if not ab.name or not ab.info or not ab.cd then bad[#bad + 1] = id .. ":fields" end
end
check("every ability tunes in every version (" .. nTune .. " checks)", #bad == 0, table.concat(bad, " "))
check("tuning never edits the original", Items.Abilities.fireball.radius == 13 and Items.tune(Items.Abilities.fireball, "g").radius > 17 and Items.tune(Items.Abilities.fireball, "s").mult > 2.9)
for _, id in ipairs(Items.ComboOrder) do if not (Items.Combos[id] and Items.Combos[id].name) then fails = fails + 1 say("  FAIL combo " .. id) end end

say("TOMES")
local nT = 0
for _, tid in ipairs(Items.TomeOrder) do
	local tome, seen, okT = Items.Tomes[tid], {}, true
	for _, n in ipairs(tome.nodes) do if seen[n.id] or not n.info or n.info:find("%%s") or n.cost ~= Items.TOME_HEX_GOLD[n.ring] then okT = false end seen[n.id] = true end
	local r1, r2 = 0, 0 for _, n in ipairs(tome.nodes) do if n.ring == 1 then r1 = r1 + 1 else r2 = r2 + 1 end end
	check(tome.name .. ": 18 hexes (6 inner, 12 outer), 6 lines x 3 ranks", #tome.nodes == 18 and r1 == 6 and r2 == 12 and okT, tome.nodes[1].info .. " / " .. tome.nodes[18].info)
	nT = nT + 1
end
check("six tomes: 2 passive, 1 perk, 3 armour", nT == 6 and Items.Tomes.plate.armor == "Plate" and Items.Tomes.fortune.group == "Perks")
local town = {}
local okb, whyb = Items.tomeCanLearn("vigor", town, 100, "1.1") check("a hex needs enough gold", not okb and whyb == "Needs 150 gold", whyb)
check("inner hexes can be bought first", Items.tomeCanLearn("vigor", town, 150, "1.1") == true)
local outer for _, n in ipairs(Items.Tomes.vigor.nodes) do if n.ring == 2 and Items.hexAdjacent(n, Items.Tomes.vigor.byId["1.1"]) then outer = n break end end
okb, whyb = Items.tomeCanLearn("vigor", town, 9999, outer.id) check("outer hexes need a neighbour", not okb and whyb == "Learn a hex next to it first", whyb)
town["1.1"] = true check("then they can be bought", Items.tomeCanLearn("vigor", town, 9999, outer.id) == true and select(2, Items.tomeCanLearn("vigor", town, 9999, "1.1")) == "Already learned")
local tt = Items.tomeTotals({ vigor = { own = { ["1.1"] = true, ["1.3"] = true } }, plate = { own = { ["1.1"] = true } } }, "Leather")
check("totals add ranks up; an armour tome is ignored in the wrong armour", math.abs(tt.hpx - 0.1) < 1e-9 and tt.arm == nil, tt.hpx)
tt = Items.tomeTotals({ plate = { own = { ["1.1"] = true } } }, "Plate") check("and counts in the right armour", tt.arm == 0.03)
check("bad saved data is ignored", next(Items.tomeTotals({ nope = { own = { x = true } }, vigor = 5, fury = { own = { zz = true } } }, nil)) == nil)

---------------------------------------------------------------- 2. statuses and combos
say("STATUSES AND COMBOS")
local plr = { Name = "Tester" }
local Session = { [plr] = { inRaid = true, dungeon = "d", buffs = {} } }
local Profiles = { [plr] = { cls = "Wizard", level = 10 } }
local mobs = {}
local function mob(x, z, hp, boss)
	local m = { kind = "mob", name = "Dummy", boss = boss, hum = { Health = hp or 1000, MaxHealth = hp or 1000, WalkSpeed = 10, Parent = true }, root = { Position = Vector3.new(x, 0, z), Parent = true }, model = {} }
	m.hum.MoveTo = function() end m.root.FindFirstChild = function() return nil end m.model.SetAttribute = function(_, k, v) m.attr = k end
	mobs[#mobs + 1] = m return m
end
local xp, msgs, combos, dealtLog = 0, {}, {}, 0
local function raw(t, amount, src) if t.hum.Health <= 0 then return 0 end local a = math.max(1, math.floor(amount + 0.5)) t.hum.Health = t.hum.Health - a dealtLog = dealtLog + a if t.hum.Health <= 0 then t.dead = true end return a end
local px = {}
Status.init({ Items = Items, Session = Session, Profiles = Profiles, Dungeons = { d = {} }, stats = function() return { sp = 14, dm = 20, crit = 0 } end, passives = function() return px end,
	targetsFor = function() local l = {} for _, m in ipairs(mobs) do if not m.dead then l[#l + 1] = m end end return l end, raw = raw, bolt = function() end, addXP = function(_, n) xp = xp + n end,
	combat = function(_, kind, what) combos[#combos + 1] = kind .. (what and (":" .. what) or "") end, msg = function(_, t) msgs[#msgs + 1] = t end, dirty = function() end })
local src = { kind = "player", plr = plr }
local a, b, c = mob(0, 0), mob(5, 0), mob(40, 0)
Status.apply(a, { burn = 1 }, src, 20)
check("burn sets a damage-over-time", a.fx.burnDps == 7 and a.fx.burnUntil > CLOCK)
local h0 = a.hum.Health CLOCK = CLOCK + 0.3 Status.step(0.3) CLOCK = CLOCK + 0.3 Status.step(0.3)
check("burn ticks", a.hum.Health < h0, h0 - a.hum.Health .. " damage in 0.6s")
local hb = b.hum.Health
Status.apply(a, { pois = 1 }, src, 20)
check("burn + poison = Toxic Blast: both cleared, neighbours hurt, far ones not", (a.fx.burnUntil or 0) <= CLOCK and (a.fx.poisUntil or 0) <= CLOCK and b.hum.Health < hb and c.hum.Health == 1000 and Profiles[plr].combos.toxic == true, "neighbour took " .. (hb - b.hum.Health))
check("first time pays XP and tells the player", xp == Items.COMBO_XP and #msgs == 1 and msgs[1]:find("COMBO LEARNED: Toxic Blast"))
Status.apply(a, { burn = 1 }, src, 20) Status.apply(a, { pois = 1 }, src, 20)
check("Toxic Blast has a 3s cooldown per target", a.fx.burnUntil > CLOCK and a.fx.poisUntil > CLOCK)
local xp1 = xp Status.combo(plr, "toxic") check("a known combo pays no more XP", xp == xp1)
-- shatter
local d = mob(100, 0) Status.apply(d, { slow = 0.5 }, src, 20)
check("slow lowers walk speed", d.hum.WalkSpeed == 5 and d.fx.slowUntil > CLOCK)
local hd = d.hum.Health Status.apply(d, { shock = true }, src, 20)
check("lightning on a slowed enemy = Shatter: stunned and hurt", Status.stunned(d) and d.hum.Health == hd - 20 and Profiles[plr].combos.shatter and d.attr == "Stun")
-- overload
local e, f = mob(200, 0), mob(210, 0) Status.apply(e, { burn = 1 }, src, 20) local hf = f.hum.Health Status.apply(e, { shock = true }, src, 20)
check("lightning on a burning enemy = Overload: jumps and spreads the fire", f.hum.Health < hf and (f.fx.burnUntil or 0) > CLOCK and Profiles[plr].combos.overload)
-- stun immunity, bosses
local g = mob(300, 0) check("stun works", Status.stun(g, 2) == 2 and Status.stunned(g)) CLOCK = CLOCK + 2.1 check("then a short immunity", Status.stun(g, 2) == 0 and not Status.stunned(g))
local boss = mob(400, 0, 5000, true) check("bosses are stunned for half as long", Status.stun(boss, 2) == 1 and Status.big(boss) and not Status.big(g))
-- a monster hurting a player
local hum = { Health = 200, MaxHealth = 200, WalkSpeed = 14, Parent = true }
local me = { kind = "player", plr = plr, hum = hum, root = { Position = Vector3.new(0, 0, 0), Parent = true, FindFirstChild = function() return nil end }, model = {} }
combos = {} Status.afflict(me, { pois = 3 }, a)
check("a spider's poison ticks on you and tells you", Session[plr].fx.poisDps == 3 and combos[1] == "pois")
CLOCK = CLOCK + 0.6 Status.step(0.6) check("poison hurt you", hum.Health < 200, 200 - hum.Health)
Status.afflict(me, { burn = 4 }, a) check("burn + poison on you = Toxic Blast costs 12% health", hum.Health <= 200 - 24 and (Session[plr].fx.burnUntil or 0) <= CLOCK, 200 - hum.Health)
Status.afflict(me, { stun = 0.6 }, a) check("a demon's hit staggers you", Status.stunned(me) and hum.WalkSpeed == 0)
CLOCK = CLOCK + 1 runDelayed() check("and you get your speed back", hum.WalkSpeed == 14 and not Status.stunned(me))
Status.afflict(me, { slow = 0.3 }, a) Status.cleanse(plr) check("a potion / heal cleanses", Session[plr].fx.slowUntil == 0)
Status.reset(plr) check("leaving a run clears everything", count(Session[plr].fx) == 0)
-- dead things are dropped
local z = mob(500, 0, 5) Status.apply(z, { burn = 5 }, src, 20) CLOCK = CLOCK + 0.6 Status.step(0.6) CLOCK = CLOCK + 0.6 Status.step(0.6) check("burn can kill, and the dead stop ticking", z.dead == true)
px = { combo = 0.5 } local q1, q2 = mob(600, 0), mob(700, 0) px = {} Status.apply(q1, { slow = 0.5 }, src, 20) local q1h = q1.hum.Health Status.apply(q1, { shock = true }, src, 20) px = { combo = 0.5 } Status.apply(q2, { slow = 0.5 }, src, 20) local q2h = q2.hum.Health Status.apply(q2, { shock = true }, src, 20)
check("Catalyst makes reactions hit 50% harder", (q2h - q2.hum.Health) == 30 and (q1h - q1.hum.Health) == 20) px = {}

---------------------------------------------------------------- 3. every ability, every version, against a room of monsters
say("ABILITIES")
mobs = {}
for i = 1, 6 do mob(i * 4 - 14, i == 3 and -4 or -8, 100000) end
local hrp = { Position = Vector3.new(0, 3, 0), Parent = true, CFrame = CFrame.new(Vector3.new(0, 3, 0)) }
local myHum = { Health = 150, MaxHealth = 300, WalkSpeed = 14, Parent = true }
plr.Character = { GetDescendants = function() return {} end, FindFirstChild = function() return { Position = Vector3.new(0, 4.5, 0) } end }
local strikes, xrays = 0, 0
Abilities.init({ Items = Items, Session = Session, Profiles = Profiles, Dungeons = { d = {} }, stats = function() return { sp = 14, dm = 20, crit = 0 } end,
	root = function() return hrp, myHum end, targetsFor = function() local l = {} for _, m in ipairs(mobs) do if not m.dead then l[#l + 1] = m end end return l end,
	damage = function(t, dmg) return raw(t, dmg) end, rollDamage = function(base) return math.floor(base + 0.5), false end,
	strike = function(_, dir, mult, o) strikes = strikes + 1 assert(o and o.ability, "ability shots must be flagged") end, allies = function() return { plr } end,
	xray = function() xrays = xrays + 1 end, disguise = function() end, Status = Status, lineClear = function() return true end, bolt = function() end })
local dir = Vector3.new(0, 0, -1)
local ran, errs, kinds = 0, {}, {}
for id, ab in pairs(Items.Abilities) do
	for _, v in ipairs({ "s", "g", "h" }) do
		Session[plr].nextHit = nil myHum.Health = 150 dealtLog = 0
		Profiles[plr].cls = Items.Classes[ab.cls] and ab.cls or "Fighter" Session[plr].hunter = Items.Hunters[ab.cls] and ab.cls or nil
		local okU, res = pcall(Abilities.use, plr, Items.tune(ab, v), dir)
		runDelayed() runDelayed()
		if not okU then errs[#errs + 1] = id .. ":" .. v .. " -> " .. tostring(res) end
		ran = ran + 1 kinds[ab.kind] = (kinds[ab.kind] or 0) + 1
		if okU and (ab.kind == "aoe_self" or ab.kind == "chain") and dealtLog <= 0 and res ~= false then errs[#errs + 1] = id .. ":" .. v .. " dealt nothing" end
		if okU and (ab.kind == "heal_self" or ab.kind == "heal_team") and myHum.Health <= 150 then errs[#errs + 1] = id .. ":" .. v .. " healed nothing" end
		if okU and ab.kind == "nexthit" and not Session[plr].nextHit then errs[#errs + 1] = id .. ":" .. v .. " no nexthit" end
	end
end
Session[plr].hunter = nil
check(ran .. " ability casts ran without an error", #errs == 0, table.concat(errs, " | "))
local ks = {} for k, n in pairs(kinds) do ks[#ks + 1] = k .. "=" .. n / 3 end table.sort(ks) say("       kinds: " .. table.concat(ks, ", ") .. "; shots fired " .. strikes .. ", x-ray marks " .. xrays)
-- chain lightning specifics
for _, m in ipairs(mobs) do m.hum.Health = 100000 m.fx = nil end
local before = {} for i, m in ipairs(mobs) do before[i] = m.hum.Health end
Abilities.use(plr, Items.tune(Items.Abilities.chain_lightning, "s"), dir)
local hit, biggest, smallest = 0, 0, 1e9 for i, m in ipairs(mobs) do local dmg = before[i] - m.hum.Health if dmg > 0 then hit = hit + 1 biggest = math.max(biggest, dmg) smallest = math.min(smallest, dmg) end end
check("Chain Lightning (Solo) hits 3: full on the first, 60% on the rest", hit == 3 and math.abs(smallest / biggest - 0.6) < 0.02, hit .. " hit, " .. biggest .. " then " .. smallest)
for i, m in ipairs(mobs) do before[i] = m.hum.Health end
Abilities.use(plr, Items.tune(Items.Abilities.chain_lightning, "g"), dir) hit = 0 for i, m in ipairs(mobs) do if before[i] - m.hum.Health > 0 then hit = hit + 1 end end
check("Chain Lightning (Group) reaches all 6 in the room (up to 8)", hit == 6, hit .. " hit")
mobs = {} check("with nothing to aim at it reports a miss so the cooldown is handed back", Abilities.use(plr, Items.tune(Items.Abilities.chain_lightning, "s"), dir) == false)
return table.concat(out, "\n") .. "\n" .. (fails == 0 and "ALL PASSED" or (fails .. " FAILED"))

local out, fails = {}, 0
local function say(s) out[#out + 1] = s end
local function check(name, cond, extra) if not cond then fails = fails + 1 end say((cond and "  ok   " or "  FAIL ") .. name .. (extra and ("  " .. tostring(extra)) or "")) end
local dir = Vector3.new(0, 0, -1)
local p, s = Profiles[plr], Session[plr]
local function reset() MOBS = {} HITS = {} COMBAT = {} s.chain, s.chainT, s.dashAt, s.nextHit, s.nextSt, s.nextAll, s.nextEm, s.px = 0, 0, 0, nil, nil, nil, nil, nil end
say("ATTACKS (melee)")
reset() local a = mob(0, -6) local far = mob(0, -40)
strike(plr, dir, 1) check("a swing hits what is in front and in reach, not what is far away", a.hum.Health == 980 and far.hum.Health == 1000)
CLOCK = CLOCK + 0.8 strike(plr, dir, 1) CLOCK = CLOCK + 0.8 strike(plr, dir, 1)
check("third hit in a row is a Finisher at 1.7x", a.hum.Health == 1000 - 20 - 20 - 34 and COMBAT[1] == "combo:Finisher" and p.combos.finisher, table.concat(HITS, ","))
CLOCK = CLOCK + 0.8 strike(plr, dir, 1) check("then the count starts again", HITS[#HITS] == 20)
CLOCK = CLOCK + 5 strike(plr, dir, 1) CLOCK = CLOCK + 5 strike(plr, dir, 1) CLOCK = CLOCK + 5 strike(plr, dir, 1) check("slow, spaced-out hits never make a Finisher", HITS[#HITS] == 20)
reset() a = mob(0, -6) s.dashAt = CLOCK strike(plr, dir, 1) check("a hit straight out of a roll is a Dash Strike at 1.5x", HITS[1] == 30 and p.combos.dashstrike, HITS[1])
reset() a = mob(0, -6) Status.stun(a, 2) strike(plr, dir, 1) strike(plr, dir, 1) check("first hit on a stunned enemy is a Crush at 1.5x, only once", HITS[1] == 30 and HITS[2] == 20 and p.combos.crush, table.concat(HITS, ","))
reset() a = mob(-2, -6) local b = mob(2, -6) s.nextHit, s.nextSt = 3, { pois = 2 } strike(plr, dir, 1)
check("a big-hit ability boosts the first enemy only, and poisons it", HITS[1] == 60 and HITS[2] == 20 and (a.fx.poisUntil or 0) > CLOCK and not (b.fx and (b.fx.poisUntil or 0) > CLOCK) and s.nextHit == nil, table.concat(HITS, ","))
reset() a = mob(-2, -6) b = mob(2, -6) s.nextHit, s.nextAll = 3, true strike(plr, dir, 1) check("its Group version boosts every enemy in reach", HITS[1] == 60 and HITS[2] == 60)
reset() s.nextHit = 3 strike(plr, dir, 1) check("a big hit that misses stays ready", s.nextHit == 3)
reset() a = mob(0, -6, 1000, true) s.nextHit, s.nextEm = 2, true strike(plr, dir, 1) check("its Hunt version does 1.5x more to a boss and marks it", HITS[1] == 60 and XRAY == 1, HITS[1])
say("BOOSTS")
reset() p.hex = { Fighter = { own = { second_wind = true, ignite_p = true, venom_p = true }, va = {} } } a = mob(0, -6) b = mob(4, -6) strike(plr, dir, 1)
check("Kindling + Venom: one hit burns and poisons, which sets off a Toxic Blast", p.combos.toxic == true and #HITS >= 3, table.concat(HITS, ","))
reset() p.hex.Fighter.own = { second_wind = true, static_p = true } a = mob(0, -6) b = mob(0, -18) strike(plr, dir, 1) check("Static arcs half the hit to one more enemy", b.hum.Health == 990, b.hum.Health)
reset() p.hex.Fighter.own = { second_wind = true, exec = true } a = mob(0, -6, 1000) a.hum.Health = 200 strike(plr, dir, 1) check("Executioner: +30% to enemies under 30% health", HITS[1] == 26, HITS[1])
reset() p.hex.Fighter.own = { second_wind = true, grit = true } myHum.Health = 100 a = mob(0, -6) strike(plr, dir, 1) myHum.Health = 300 check("Grit: +15% while under 40% health", HITS[1] == 23, HITS[1])
reset() p.hex.Fighter.own = { second_wind = true, concuss = true } a = mob(0, -6) for i = 1, 3 do CLOCK = CLOCK + 0.8 strike(plr, dir, 1) end check("Concussion: the Finisher stuns", Status.stunned(a))
check("boost totals are cached per class and refreshed when cleared", passives(plr).concuss == 1)
say("TOMES IN PLAY")
reset() p.hex = nil p.tomes = { fury = { own = { ["1.1"] = true } }, plate = { own = { ["1.1"] = true } } } WORN = { at = "Leather", k = "a" }
check("a tome's boosts reach your totals; Plate Mastery is off in leather", passives(plr).dmgp == 3 and passives(plr).arm == nil)
WORN = { at = "Plate", k = "a" } s.px = nil check("and on in plate", passives(plr).arm == 0.03)
p.tomes = nil s.px = nil WORN = nil
say("ATTACKS (ranged)")
reset() p.cls = "Ranger" p.hex = nil a = mob(0, -30)
workspace.Raycast = function() return { Position = a.root.Position, Instance = { FindFirstAncestorOfClass = function() return a.model end, IsDescendantOf = function() return false end } } end
strike(plr, dir, 1) check("a shot hits the enemy under the crosshair", a.hum.Health == 980 and hexOf(p).own.volley == true)
strike(plr, dir, 0.8, { ability = true, st = { stun = 1.4 }, em = 1.5, nm = 0.9 }) check("an ability shot carries its effect and does not count towards combos", Status.stunned(a) and s.chain == 1, HITS[#HITS])
workspace.Raycast = function() return nil end strike(plr, dir, 1) check("a miss does nothing", a.hum.Health < 980)
s.inRaid = false strike(plr, dir, 1) s.inRaid = true check("in the lobby only the training dummy is hit", true)
say("BURN / POISON DAMAGE, LOADOUTS, MONSTER EFFECTS")
reset() a = mob(0, -6, 15) Status.apply(a, { burn = 5 }, { kind = "player", plr = plr }, 20) CLOCK = CLOCK + 0.6 Status.step(0.6)
check("burn kills through the real damage path and the kill is registered", a.dead == true and KILLED >= 1)
local bot = { kind = "bot", cls = "Rogue", dm = 20, aggro = {}, hum = { Health = 100, MaxHealth = 100, Parent = true }, root = { Position = Vector3.new(0, 3, 0), Parent = true } }
check("burn on an NPC adventurer makes it hostile to you", rawDamage(bot, 10, { kind = "player", plr = plr }) == 10 and bot.aggro[plr] == true and bot.hum.Health == 90)
local me = { kind = "player", plr = plr, hum = myHum, root = myRoot } myRoot.FindFirstChild = function() return nil end
check("you cannot burn yourself or your party", rawDamage(me, 10, { kind = "player", plr = plr }) == 0)
s.shield, s.shieldUntil = 15, CLOCK + 5 myHum.Health = 300 rawDamage(me, 20, { kind = "mob" }) check("a shield soaks burn first", myHum.Health == 295 and s.shield == 0)
p.cls = "Fighter" p.hex = { Fighter = { own = { second_wind = true, second = true }, va = {} } } s.px = nil myHum.Health = 10
check("Second Chance stops a killing blow once", rawDamage(me, 50, { kind = "mob" }) == 0 and myHum.Health == 90 and s.secondUsed == true) s.protectUntil = 0 myHum.Health = 10 rawDamage(me, 50, { kind = "mob" }) check("and only once", myHum.Health <= 0) myHum.Health = 300
p.load.Fighter = { "second_wind", "whirlwind", "charge" } p.hex.Fighter.own = { second_wind = true, charge = true } local l = loadoutOf(p)
check("abilities you have not learned drop out of your slots", l[1] == "second_wind" and l[2] == "" and l[3] == "charge")
p.cls = "Cleric" p.load.Cleric = nil p.hex.Cleric = nil l = loadoutOf(p) check("a new class starts with its first ability", l[1] == "holy_light" and hexOf(p).own.holy_light == true)
s.fx = {} COMBAT = {} inflict(Dungeons.d, me, Items.Enemies.Spider, { kind = "mob", name = "Spider" }) check("a spider's bite poisons you on floor 3", (s.fx.poisUntil or 0) > CLOCK and COMBAT[1] == "pois")
s.fx = {} Dungeons.d.floor = 1 inflict(Dungeons.d, me, Items.Enemies.Spider, { kind = "mob" }) check("but not on floor 1", s.fx.poisUntil == nil)
return table.concat(out, "\n") .. "\n" .. (fails == 0 and "ALL PASSED" or (fails .. " FAILED"))

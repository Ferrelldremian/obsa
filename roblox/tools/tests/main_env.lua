-- everything the extracted functions expect to find around them in Main
plr = { Name = "Tester", Character = { FindFirstChild = function() return { Position = Vector3.new(0, 4.5, 0) } end } }
Profiles = { [plr] = { cls = "Fighter", level = 20, load = {}, eq = { a = 7 } } }
WORN = nil
function find() return nil, nil, WORN end
Session = { [plr] = { inRaid = true, dungeon = "d", buffs = {} } }
Classes = Items.Classes
Dungeons = { d = { floor = 3, bracket = 1 } }
Ctx = {}
Lobby = { dummy = { Position = Vector3.new(0, 4, -5) } }
LOBBY_FOLDER = {}
rayParams = {}
HITS, XRAY, COMBAT, MSGS, XP, KILLED = {}, 0, {}, {}, 0, 0
HitEvent = { FireClient = function(_, p, pos, amount, crit) HITS[#HITS + 1] = amount end }
XrayEvent = { FireClient = function() XRAY = XRAY + 1 end }
MsgEvent = { FireClient = function(_, p, t) MSGS[#MSGS + 1] = t end }
Mobs = { kill = function(m) m.dead = true KILLED = KILLED + 1 end }
myHum = { Health = 300, MaxHealth = 300, WalkSpeed = 14, Parent = true }
myRoot = { Position = Vector3.new(0, 3, 0), Parent = true }
function root() return myRoot, myHum end
STAT = { dm = 20, crit = 0, cd = 0.7, rg = 11, sp = 14 }
function stats(p) local st = {} for k, v in pairs(STAT) do st[k] = v end st.px = passives(p) st.ign, st.ven = st.px.ign ~= nil, st.px.ven ~= nil return st end
function rollDamage(base) return math.floor(base + 0.5), false end
function samePartyOrSelf(a, b) return a == b end
function damage(t, amount, src, crit) if t.hum.Health <= 0 then return 0 end local a = math.floor(amount + 0.5) t.hum.Health = t.hum.Health - a HITS[#HITS + 1] = a if t.hum.Health <= 0 and t.kind == "mob" then Mobs.kill(t) end return a end
function lineClear() return true end
function bolt() end
function shotFx() end
function arrowFx() return 0 end
function revealRogue() end
MOBS = {}
function targetsFor() local l = {} for _, m in ipairs(MOBS) do if not m.dead then l[#l + 1] = m end end return l end
function targetByModel(list, model) for _, t in ipairs(list) do if t.model == model then return t end end end
function mob(x, z, hp, boss)
	local m = { kind = "mob", name = "Dummy", boss = boss, hum = { Health = hp or 1000, MaxHealth = hp or 1000, WalkSpeed = 10, Parent = true }, root = { Position = Vector3.new(x, 3, z), Parent = true }, model = { Parent = workspace } }
	m.hum.MoveTo = function() end m.root.FindFirstChild = function() return nil end m.model.SetAttribute = function() end m.model.IsA = function() return false end
	MOBS[#MOBS + 1] = m return m
end
Status.init({ Items = Items, Session = Session, Profiles = Profiles, Dungeons = Dungeons, stats = function(p) return stats(p) end, passives = function(p) return passives(p) end,
	targetsFor = function(p, D) return targetsFor(p, D) end, raw = function(t, a, s) return rawDamage(t, a, s) end, bolt = bolt, addXP = function(_, n) XP = XP + n end,
	combat = function(_, kind, what) COMBAT[#COMBAT + 1] = kind .. (what and (":" .. what) or "") end, msg = function(_, t) MSGS[#MSGS + 1] = t end, dirty = function() end })

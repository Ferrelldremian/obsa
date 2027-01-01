-- Checks what all small games share: old saves, daily and weekly goals, welcome coins, the GAMES tab, invites, the weekend
local out, bad = {}, 0
local function ok(name, yes, more) if not yes then bad += 1 end table.insert(out, (yes and "  ok   " or "  BAD  ") .. name .. (more and "  (" .. tostring(more) .. ")" or "")) end
local me, PS = HOLD().ME, game:GetService("Players")
local Sh = game:GetService("ReplicatedStorage").Shared
local R, B, D, Kit, GAMES, UI = game:GetService("ReplicatedStorage").Game, require(game:GetService("ServerScriptService").Server.Base), require(Sh.Data).CFG, require(Sh.Kit), require(Sh.Games), require(Sh.UI)
local said, last = {}, nil
R.OnClientEvent:Connect(function(w, a, b) said[w] = a if w == "nohop" then NOHOP = true end if w == "me" then last = a end if w == "say" then table.insert(said, a) end end)
local function heard(t) for _, s in ipairs(said) do if type(s) == "string" and s:find(t, 1, true) then return true end end return false end
local function back(join) -- leave and come back
	STEP(0.5) PS.PlayerRemoving:Fire(me) STEP(1)
	local ls = me:FindFirstChild("leaderstats") if ls then ls:Destroy() end
	JOIN, said = join, {} PS.PlayerAdded:Fire(me) STEP(1) R:FireServer("hello") STEP(12)
	return B.people[me]
end
local p = B.people[me]
ok("an old save keeps its coins, upgrades, pet, trophies and codes", p.s.coins >= 5000 and p.s.up[D.upgrades[1].id] == 1 and p.s.pets[2] and p.s.pet == 2 and p.s.codes.DREX and p.s.st.Stars == 1, p.s.coins)
ok("it starts this week at nothing", p.s.wk > 0 and p.s.wq == 0)
ok("an old player gets no newcomer's invite coins", not heard("friend's invite"))
STEP(1)
ok("the screen knows the weekly goal", last == nil or last.week ~= nil)
-- the weekly goal
local l, seen = {}, {} for _, t in ipairs(D.quests) do if not seen[t[1]] then seen[t[1]] = true table.insert(l, t) end end
local t = l[p.s.wk % #l + 1]
B.count(me, t[1], t[2] * 10 - 1) STEP(1)
ok("one short of the goal: not paid", said.week == nil and p.s.wq == t[2] * 10 - 1)
p = back({}) ok("the weekly count is still there after coming back", p.s.wq == t[2] * 10 - 1)
local c = p.s.coins B.count(me, t[1], 5) STEP(1)
ok("goal reached: paid once", said.week == t[4] * 8 and p.s.wq == t[2] * 10 and p.s.coins >= c + t[4] * 8, Kit.goal(t, t[2] * 10) .. " +" .. t[4] * 8)
said = {} B.count(me, t[1], 50) STEP(1) ok("not paid twice", said.week == nil)
NOW += 7 * 86400 p = back({}) ok("a new week starts at nothing", p.s.wq == 0)
-- coming from another game
local from = GAMES[1].place
c = p.s.coins p = back({ SourcePlaceId = from }) ok("welcome coins from " .. GAMES[1].n, p.s.coins >= c + D.gift * 2 and heard("Welcome from"), p.s.coins - c)
c = p.s.coins p = back({ SourcePlaceId = from }) ok("only the first time", not heard("Welcome from"))
c = p.s.coins p = back({ TeleportData = { from = GAMES[2].place } }) ok("also with the note that we send along", p.s.coins >= c + D.gift * 2 and heard("Welcome from"))
c = p.s.coins p = back({ SourcePlaceId = 999, TeleportData = { from = "x" } }) ok("nothing from a strange place", not heard("Welcome from"))
p = back({ TeleportData = "rubbish", ReferredByPlayerId = 5 }) ok("rubbish does no harm", not heard("Welcome from") and p.s.coins >= c)
-- off to another game
R:FireServer("hop", 3) STEP(1) ok("PLAY sends you to the right place", HOPS[1] == GAMES[3].place)
R:FireServer("hop", 4) STEP(1) ok("not twice in a row", #HOPS == 1)
STEP(9) HOPFAIL = true R:FireServer("hop", 4) STEP(1) ok("a refusal is told", said.nohop ~= nil or NOHOP == true)
for _, v in ipairs({ 0, 99, 1.5, "a", -1 }) do STEP(9) R:FireServer("hop", v) end STEP(1) ok("nonsense is ignored", #HOPS == 1)
-- two taps in the menu, and the invite button
HOPFAIL = false STEP(9) UI.open(8) STEP(0.3)
local function press(text) for _, o in ipairs(me.PlayerGui:GetDescendants()) do if o.class == "TextButton" and o.Text == text then o.Activated:Fire() STEP(0.4) return true end end return false end
ok("PLAY asks first", press("PLAY") and #HOPS == 1) ok("GO? takes you there", press("GO?") and #HOPS == 2)
UI.open(7) STEP(0.3) ok("INVITE opens Roblox's window", press("INVITE") and INVITED == true)
-- the favourite question: once
p = back({}) STEP(600) ok("asks for a favourite after eight minutes", p.s.fav == true and said.fav == nil and me.PlayerGui.Main:FindFirstChild("Favourite") == nil)
p = back({}) ok("never asks again", p.s.fav == true)
-- the weekend
local m = B.mult(me) local day = (math.floor(os.time() / 86400) + 4) % 7
NOW += ((6 - day) % 7) * 86400 ok("Saturday pays half as much again", math.abs(B.mult(me) / m - 1.5) < 0.01, m .. " -> " .. B.mult(me))
NOW += 86400 ok("Sunday too", math.abs(B.mult(me) / m - 1.5) < 0.01) NOW += 86400 ok("Monday not", math.abs(B.mult(me) - m) < 0.01)
-- somebody brand new who came with an invite
PS.PlayerRemoving:Fire(me) STEP(1) for k in pairs(SAVES) do SAVES[k] = nil end
p = back({ ReferredByPlayerId = 777 }) ok("a newcomer with an invite gets coins", heard("friend's invite"), p.s.coins)
p = back({ ReferredByPlayerId = 777 }) ok("but only as a newcomer", not heard("friend's invite"))
R:FireServer("code", "happy2027") STEP(1) ok("the new code works", p.s.codes.HAPPY2027 == true)
for i, t in ipairs(l) do local s = Kit.goal(t, t[2] * 10) if not s:find(tostring(t[2] * 10), 1, true) then ok("weekly text", false, s) end end
return table.concat(out, "\n") .. ("\n  %d problems\n"):format(bad) .. REPORT()

"""Plays thousands of bot-only Bluff Dice games with src/shared/Rules.lua to check the rules and bots.
Needs: pip install lupa"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / "roblox/tools/tests"))
from check import to_lua
from lupa import LuaRuntime
ROOT = pathlib.Path(__file__).resolve().parent.parent
lua = LuaRuntime()
Rules = lua.execute(to_lua((ROOT / "src/shared/Rules.lua").read_text()))
sim = lua.execute(to_lua('''
return function(Rules, seed)
  math.randomseed(seed)
  local rnd = math.random
  local P = {}
  for i = 1, 4 do P[i] = { bot = Rules.BOTS[i], n = 5, dice = {} } end
  local function alive() local c = 0 for _, p in ipairs(P) do if p.n > 0 then c = c + 1 end end return c end
  local function total() local t = 0 for _, p in ipairs(P) do t = t + p.n end return t end
  local function nxt(k) for i = 1, 4 do local j = (k + i - 1) % 4 + 1 if P[j].n > 0 then return j end end end
  local turn, rounds, bids, liars, spots, caught = 1, 0, 0, 0, 0, 0
  while alive() > 1 do
    rounds += 1
    if rounds > 400 then return -1 end
    for _, p in ipairs(P) do p.dice = {} for i = 1, p.n do p.dice[i] = math.random(1, 6) end end
    local bid, bidder = nil, nil
    local steps = 0
    while true do
      steps += 1
      if steps > 200 then return -2 end
      local p = P[turn]
      local kind, b = Rules.botMove(p.bot, p.dice, total(), bid, rnd)
      if kind == "bid" then
        assert(Rules.higher(b, bid), "illegal raise")
        bid, bidder = b, turn
        bids += 1
        turn = nxt(turn)
      else
        assert(bid, "call with no bid")
        local all = {}
        for _, q in ipairs(P) do if q.n > 0 then table.insert(all, q.dice) end end
        local holds, count = Rules.check(all, bid)
        local loser
        if kind == "liar" then
          liars += 1
          if holds then loser = turn else loser = bidder caught = caught + 1 end
        else
          spots += 1
          if count == bid.q then if P[turn].n < 5 then P[turn].n = P[turn].n + 1 end else loser = turn end
        end
        if loser then P[loser].n = P[loser].n - 1 end
        local first = loser or turn
        if P[first].n == 0 then first = nxt(first) end
        turn = first
        break
      end
    end
  end
  local w = 0 for i, p in ipairs(P) do if p.n > 0 then w = i end end
  return w, rounds, bids, liars, spots, caught
end
'''))
f = sim
wins = {}
tot = dict(rounds=0, bids=0, liars=0, spots=0, caught=0)
N = 2000
for s in range(1, N + 1):
    r = f(Rules, s)
    w = r[0] if isinstance(r, tuple) else r
    assert w > 0, ("stuck", s, r)
    wins[w] = wins.get(w, 0) + 1
    for k, v in zip(tot, r[1:]): tot[k] += v
names = [Rules.BOTS[i]["name"] for i in range(1, 5)]
print("games", N, "wins", {names[k - 1]: v for k, v in sorted(wins.items())})
print("per game: rounds %.1f, bids %.1f, liar calls %.1f (%.0f%% catch a bluff), spot on %.2f" % (
    tot["rounds"] / N, tot["bids"] / N, tot["liars"] / N, 100 * tot["caught"] / max(1, tot["liars"]), tot["spots"] / N))
# a few rule checks
H = Rules.higher
assert H(lua.table_from({"q": 1, "f": 2}), None)
assert not H(lua.table_from({"q": 3, "f": 4}), lua.table_from({"q": 3, "f": 4}))
assert H(lua.table_from({"q": 3, "f": 5}), lua.table_from({"q": 3, "f": 4}))
assert H(lua.table_from({"q": 4, "f": 2}), lua.table_from({"q": 3, "f": 6}))
assert not H(lua.table_from({"q": 3, "f": 1}), None)
print("ALL PASSED")

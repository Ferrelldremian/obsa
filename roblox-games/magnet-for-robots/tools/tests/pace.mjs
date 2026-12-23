// Plays whole games without a screen to see how long everything takes:  node tools/tests/pace.mjs /tmp/lu [passes]
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const dep = path.resolve(process.argv[2]), here = path.dirname(new URL(import.meta.url).pathname), { LuauState } = await import(pathToFileURL(path.join(dep, "node_modules/luau-web/src/index.js")).href);
const S = await LuauState.createAsync({ print: (...a) => console.log(...a.map(String)) });
const code = "PAID=" + (process.argv[3] ? "true" : "false") + "\nlocal R=(function()\n" + fs.readFileSync(path.join(here, "../../src/shared/Rules.lua"), "utf8") + "\nend)()\n" + `
local seed=7 local function rnd() seed=(seed*16807)%2147483647 return seed/2147483647 end
local function pull(ratio) local g=R.tug(ratio,rnd) local hold,r,seen=true,nil,0 while not r and g.t<60 do seen=g.yank>0 and seen+1/60 or 0 if g.s>.75 or seen>.28 then hold=false elseif g.s<.3 and g.yank<=0 then hold=true end r=R.tugStep(g,hold,1/60,rnd) end return r,g.t end
local function game(aim,hours)
 local s=R.fresh() if PAID then s.own={double=true,spots=true} end local t,marks,drone=0,{},0
 local function mark(k) if not marks[k] then marks[k]=true print(string.format("  %6.1f min  %s   (%s/s, book %d)",t/60,k,R.short(R.rate(s)),s.n)) end end
 local function put(b) if not s.found[R.key(b)] then s.found[R.key(b)]=true s.n+=1 end
  if #s.work<R.slots(s) then table.insert(s.work,b) else local i=R.lowest(s) if R.income(b)>R.income(s.work[i]) then if #s.bag<R.bag(s) then table.insert(s.bag,s.work[i]) else R.earn(s,R.price(s,s.work[i])) end s.work[i]=b elseif #s.bag<R.bag(s) then table.insert(s.bag,b) else R.earn(s,R.price(s,b)) s.sold+=1 end end end
 while t<hours*3600 do
  local far=math.min(R.reachOf(s.up.reach),20+(R.LANES-1)*20) local lane=math.max(1,(far-20)//20+1-(rnd()<.3 and 1 or 0)) local z=R.zoneOfLane(lane) local dt=2.4+R.flight(R.laneZ(lane))
  if rnd()<aim then local r,pt=pull(R.ratio(z,s.up.grip)) dt+=pt if r=="won" then dt+=2.5 s.caught+=1 put(R.roll(R.spawn(z,rnd),R.luckOf(s.up.luck),rnd)) end end
  t+=dt R.earn(s,R.rate(s)*dt)
  if s.perk.drone>0 then drone-=dt if drone<0 then drone=R.droneTime(s.perk.drone) put(R.roll(R.spawn(z,rnd),R.luckOf(s.up.luck),rnd)) end end
  local pure={} for _,l in ipairs({s.bag,s.work}) do for _,b in ipairs(l) do if not b.b then table.insert(pure,b) end end end table.sort(pure,function(a,b) return R.income(a)>R.income(b) end)
  local x,y=pure[1],nil for _,b in ipairs(pure) do if R.canMix(x,b) then y=b break end end
  if y and s.coins>R.mixCost(s,x,y)*1.5 then s.coins-=R.mixCost(s,x,y) for _,l in ipairs({s.work,s.bag}) do for i=#l,1,-1 do if l[i]==x or l[i]==y then table.remove(l,i) end end end s.mixes+=1 put(R.mix(x,y)) t+=6 while #s.work<R.slots(s) and #s.bag>0 do table.insert(s.work,table.remove(s.bag)) end end
  while R.GOALS[s.goal] and R.GOALS[s.goal].n(s)>=R.GOALS[s.goal].to do R.earn(s,R.GOALS[s.goal].pay) s.goal+=1 end
  for _=1,6 do local zr=R.ratio(R.zoneAt(R.reachOf(s.up.reach)),s.up.grip) local o for _,k in ipairs(zr>.9 and {"grip","reach","slots","size","luck"} or {"reach","slots","size","luck","grip"}) do if R.upCost(s,k)<=s.coins then o=k break end end if not o then break end s.coins-=R.upCost(s,o) s.up[o]+=1 end
  for _=1,3 do local b for _,q in ipairs(s.work) do if not b or R.trainCost(s,q)/R.income(q)<R.trainCost(s,b)/R.income(b) then b=q end end if b and R.trainCost(s,b)<s.coins*.25 then s.coins-=R.trainCost(s,b) b.l=(b.l or 0)+1 s.trained+=1 end end
  for _=1,3 do for _,k in ipairs({"drone","star","deal","bag"}) do if R.perkCost(s,k)<=s.volts then s.volts-=R.perkCost(s,k) s.perk[k]+=1 break end end end
  mark("Overdrive "..s.over..": "..R.ZONES[R.zoneAt(R.reachOf(s.up.reach))+1].name)
  if s.up.reach>=R.maxOf(s,"reach") then mark("OVERDRIVE "..(s.over+1).." ready") s=R.overdrive(s) if PAID then s.own={double=true,spots=true} end end
  if s.over>=6 then break end
 end print("  goal "..s.goal.." of "..#R.GOALS..", caught "..s.caught..", trained "..s.trained)
end
print("average player") game(.6,14)`;
await S.loadstring(code, "pace", true)();

"""Plays Torches Out in a phone-size browser and saves pictures to /tmp/to. Needs a web server in the repo: python3 -m http.server 8765"""
import os, sys
from playwright.sync_api import sync_playwright
os.makedirs("/tmp/to", exist_ok=True); W, H = (int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else "390x780").split("x"))
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); c = b.new_context(viewport={"width": W, "height": H}, has_touch=True, is_mobile=True, service_workers="block"); g = c.new_page(); bad = []; n = 0
    g.on("pageerror", lambda e: bad.append(str(e))); g.on("console", lambda m: bad.append(m.text[:400]) if m.type in ("error", "warning") and "ERR_" not in m.text and "Failed to load" not in m.text and "GPU stall" not in m.text and "swiftshader" not in m.text.lower() and "GL Driver" not in m.text else None); g.route("**/fonts.g*/**", lambda r: r.abort())
    g.add_init_script("window.__stop=1;window.__dpr=1;let q=77;Math.random=()=>(q=(q*16807)%2147483647)/2147483647"); g.goto("http://localhost:8765/games/torches.html"); g.wait_for_function("window.TO", timeout=60000)
    def shot(name, steps=0):
        global n
        g.evaluate("k=>{if(k)TO.step(k);TO.view.d=4.4;for(let i=0;i<4;i++)TO.draw()}", steps); n += 1; g.screenshot(path=f"/tmp/to/{W}-{n:02d}-{name}.jpg", type="jpeg", quality=85)
    g.evaluate("TO.idle(150);TO.view.yaw=TO.G.p[0].a"); shot("menu"); g.click("#pR"); shot("start", 60); shot("walk", 90)
    # let a computer player drive my own thief, but through my own screen
    AUTO = """n=>{const G=TO.G,p=G.p[TO.me];p.bot=true;p.ai=p.ai||{t:0};for(let i=0;i<n&&!G.over;i++){TO.step(1);if(window.until&&until())break}p.bot=false;TO.view.yaw=p.a;}"""
    g.evaluate("window.until=()=>TO.G.p[TO.me].rune>=0"); g.evaluate(AUTO, 4000); g.evaluate("TO.G.p[TO.me].q={g:3,o:[2,3,0,1]}"); shot("rune")
    before = g.evaluate("TO.G.runes[TO.G.p[TO.me].rune]"); g.wait_for_timeout(50); g.evaluate("TO.step(12)"); g.evaluate("TO.draw()"); g.evaluate("(()=>{const q=TO.G.p[TO.me].q;document.querySelectorAll('#rO button')[q.o.indexOf(q.g)].click()})()"); g.evaluate("TO.step(1)"); print("matching a rune:", before, "->", g.evaluate("TO.G.runes[TO.G.p[TO.me].rune]"))
    g.evaluate("window.until=()=>{const h=TO.C.hunterOf(TO.G),p=TO.G.p[TO.me];return p.st=='run'&&h.slow<=0&&TO.C.dist(h,p)<6&&TO.C.clear(TO.G,h.x,h.z,p.x,p.z)}"); g.evaluate(AUTO, 6000); g.evaluate("(()=>{const h=TO.C.hunterOf(TO.G),p=TO.G.p[TO.me];TO.view.yaw=Math.atan2(h.x-p.x,h.z-p.z)})()"); shot("hunter")
    g.evaluate("window.until=()=>TO.G.p.some(p=>p.st=='caged')"); g.evaluate(AUTO, 6000); shot("caged");
    # caught, then a while in the cage
    g.evaluate("(()=>{TO.solo('run');TO.step(220);const G=TO.G,p=G.p[0],h=TO.C.hunterOf(G);h.bot=false;h.x=p.x;h.z=p.z+1.2;h.a=Math.PI;h.slow=0;h.grab=0;p.safe=0;TO.C.act(G,h.n,'grab')})()"); g.evaluate("TO.step(3)"); assert g.evaluate("TO.G.p[0].st") == "caged"; shot("incage", 20)
    g.evaluate("(()=>{const G=TO.G,h=TO.C.hunterOf(G);const f=G.M.den[0];h.x=f[0];h.z=f[1]})()"); g.evaluate("TO.step(1400)"); print("after a while in the cage:", g.evaluate("TO.G?TO.G.p[0].st:'over'"))
    # power on: open a door and walk out, with my own controls
    g.evaluate("(()=>{TO.solo('run');const G=TO.G;G.p.forEach(p=>p.bot=false);G.runes=G.runes.map((_,i)=>i<5?1:0);G.power=true;const e=G.M.exits[0],p=G.p[0];p.x=e.x-e.dx*3.4;p.z=e.z-e.dz*3.4;TO.view.yaw=Math.atan2(e.dx,e.dz)})()"); shot("door"); g.evaluate("(()=>{const e=TO.G.M.exits[0],p=TO.G.p[0];p.x=e.x-e.dx*2;p.z=e.z-e.dz*2})()"); g.evaluate("TO.ask('use',true)"); shot("opening", 100); g.evaluate("TO.step(100)"); assert g.evaluate("TO.G.exits[0]") >= 1; g.evaluate("TO.joy.dy=-1;TO.view.yaw=Math.atan2(TO.G.M.exits[0].dx,TO.G.M.exits[0].dz);TO.view.look=9"); shot("run", 8); g.evaluate("TO.step(40)"); assert g.evaluate("TO.G.p[0].st") == "free"; g.evaluate("TO.joy.dy=0"); print("walked out")
    g.evaluate("(()=>{TO.G.p.forEach(p=>{if(p.role=='run'&&p.st=='run')p.st='out'})})()"); g.evaluate("TO.step(100)"); shot("end"); g.click("#bk"); g.click("#pT"); shot("torches"); g.click("#bk"); g.click("#pH"); shot("pick")
    over = g.evaluate("[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&b.scrollWidth>b.clientWidth+2).map(b=>b.textContent)"); print("cut-off buttons:", over)
    for h in ("warden", "hound", "moth", "mimic"):
        g.evaluate(f"TO.S.hunter='{h}';TO.solo('hunt')"); g.evaluate("TO.step(200)"); g.evaluate("(()=>{const G=TO.G,h=G.p[TO.me],p=G.p[0];const r=G.M.rooms.find(q=>q.kind=='hall'&&!q.use)||G.M.rooms[0];h.x=TO.C.mid(r.x);h.z=TO.C.mid(r.z)+2;[0,1].forEach(i=>{const o=G.p[i];o.bot=false;o.st='run';o.x=TO.C.mid(r.x)-1.5+i*3;o.z=TO.C.mid(r.z)-3;o.torch=i==0;o.a=.4});h.a=TO.view.yaw=Math.PI})()"); shot("as-" + h)
        g.evaluate("(()=>{TO.me=0;TO.view.yaw=0;TO.view.pitch=.12;TO.G.p[TO.G.p.length-1].a=Math.PI})()"); shot("see-" + h)
    # items, the hiding mimic, and every look
    for th in range(4):
        g.evaluate("t=>{TO.G&&0;let s=t;const w=TO.G.p.map(p=>({id:p.id,name:p.name,role:p.role,bot:false,c:p.c||0,f:0}));w[0].id='me';w[w.length-1].id='h';for(;;s+=4){const M=TO.C.dungeon(s);if(M.rooms.some(q=>q.kind=='hall'&&!q.use))break}TO.begin({seed:s,hunter:'mimic',who:w,level:1});const G=TO.G,r=G.M.rooms.find(q=>q.kind=='hall'&&!q.use),X=TO.C.mid(r.x),Z=TO.C.mid(r.z),h=TO.C.hunterOf(G);TO.G.p.forEach((p,i)=>{if(p!==h){p.x=X-2+i*1.4;p.z=Z-2.5}});G.p[0].x=X;G.p[0].z=Z-3;h.x=X+1.6;h.z=Z+2.4;h.a=Math.PI;h.hide=t%2?9:0;h.slow=t%2?0:9;TO.view.yaw=0;G.M.drops.forEach((q,i)=>{if(i<3){q.x=X-2+i*1.3;q.z=Z+.6}})}", th)
        g.evaluate("TO.figs().forEach((f,i)=>f.a=TO.G.p[i].a);TO.G.M.drops.slice(0,3).forEach((q,i)=>{})"); g.evaluate("t=>{if(t==2){TO.G.p[0].item='smoke';TO.ask('item');TO.G.p[1].item='decoy';TO.C.act(TO.G,1,'item');for(let i=0;i<40;i++)TO.draw()}else TO.G.p[0].item='decoy'}", th); shot("look%d" % th, 6)
    print("draw", g.evaluate("JSON.stringify(TO.info())")); print("errors:", bad[:6]); b.close()

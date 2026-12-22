"""Plays Magnet for Robots in a phone-size browser and saves pictures to /tmp/mg. Needs a web server in the repo: python3 -m http.server 8765"""
import os, sys, time
from playwright.sync_api import sync_playwright
os.makedirs("/tmp/mg", exist_ok=True); W, H = (int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else "390x780").split("x"))
AIM = """()=>{const L=MG.lanes.filter(l=>-l.z<=MG.reach()&&l.bots.length&&l.bots[0].g.visible);let best=null;for(const l of L)for(const b of l.bots){const d=-l.z,x=b.g.position.x+l.dir*l.sp*MG.C.flight(d);if(Math.abs(x)<18&&(!best||d>best[1]||Math.abs(x)<Math.abs(best[0])))best=[x,d]}if(!best)return false;MG.aim(best[0],best[1]);return true}"""
RUN = """n=>{for(let i=0;i<n;i++){const t=MG.tug;if(t)MG.hold(t.st.yank<=0&&t.st.s<.62);MG.step(1/60)}MG.draw()}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); c = b.new_context(viewport={"width": W, "height": H}, device_scale_factor=1, has_touch=True, service_workers="block"); g = c.new_page(); bad = []
    g.on("pageerror", lambda e: bad.append(str(e))); g.on("console", lambda m: bad.append(m.text[:300]) if m.type == "error" and "ERR_" not in m.text and "Failed to load" not in m.text else None); g.route("**/fonts.g*/**", lambda r: r.abort())
    g.add_init_script("window.__stop=1"); g.goto("http://localhost:8765/games/magnet.html"); g.wait_for_function("window.MG&&!document.getElementById('go').disabled", timeout=60000)
    n = 0
    def shot(name, frames=0):
        global n
        if frames: g.evaluate(RUN, frames)
        g.evaluate("MG.draw()"); n += 1; g.screenshot(path=f"/tmp/mg/{n:02d}-{name}.jpg", type="jpeg", quality=82)
    shot("start", 20); g.click("#go"); shot("hunt", 40)
    # a real finger: press, drag, let go
    g.mouse.move(W / 2, H * .6); g.mouse.down(); g.mouse.move(W / 2 + 30, H * .5, steps=4); g.evaluate(RUN, 10); g.mouse.up(); assert g.evaluate("!!MG.shot"), "letting go should fire"; g.evaluate(RUN, 90)
    def catch(pic=""):
        for _ in range(40):
            if g.evaluate("MG.mode") != "play": return
            if g.evaluate("!MG.shot&&!MG.tug"): g.evaluate(RUN, 12); g.evaluate(AIM) and g.evaluate("MG.fire()")
            if pic: shot(pic + "-fly", 22)
            g.evaluate(RUN, 45 if pic else 100)
            if pic and g.evaluate("!!MG.tug"): shot(pic + "-tug", 26); pic = ""
            g.evaluate(RUN, 200)
        raise SystemExit("never caught one")
    catch("first"); shot("caught", 50); g.click("#got button >> nth=0"); g.evaluate(RUN, 30)
    for _ in range(4): catch(); g.click("#got button >> nth=0"); g.evaluate(RUN, 10)
    print("after 5:", g.evaluate("JSON.stringify({c:Math.round(MG.S.coins),g:MG.S.goal,w:MG.S.work.length,b:MG.S.bag.length,m:MG.S.missed})"))
    g.click("[data-t=up]"); shot("upgrades", 5); was = g.evaluate("MG.S.up.reach"); g.evaluate("MG.S.coins+=5000"); g.evaluate("MG.open('up')"); g.click("[data-u=reach]"); assert g.evaluate("MG.S.up.reach") == was + 1
    g.click("[data-t=mix]"); g.evaluate("MG.S={...MG.S,coins:1e8,bag:[{a:'donut',s:0,f:0},{a:'king',s:1,f:2}]}"); g.evaluate("MG.open('mix')"); g.click("[data-m='0']"); g.click("[data-m='1']"); shot("mixer", 5); g.click("#doMix"); shot("mixed", 60); assert g.evaluate("MG.S.mixes") == 1; g.click("#got button >> nth=0"); shot("mix-after", 5)
    F = "Object.fromEntries(MG.C.BOTS.slice(0,17).map(b=>[b.id,1]).concat([['donut+king',1],['cone+crab',1],['duck+drill',1]]))"
    g.evaluate("MG.S={...MG.S,coins:3.4e7,up:{reach:29,grip:20,size:6,luck:7,slots:6},work:['donut+king+0','cone+crab+2','duck+drill+0','shark+toaster+4','saucer+duck+3','king+fridge+0','rocket++1','dragon++0','boom+jack+0'].map(x=>{const[a,b,f]=x.split('+');return{a,...(b?{b}:{}),s:x[0]=='s'?2:0,f:+f}}),found:" + F + ",caught:60,goal:11}"); g.evaluate("MG.open('work')"); shot("workshop", 60); g.click("[data-w='0']"); shot("one", 2); g.click("#bk"); g.evaluate("MG.open('book')"); shot("book", 2); g.click("#shX")
    for i, d in enumerate((80, 140, 200, 260, 320)): g.evaluate(f"MG.aim({(-1)**i*3},{d})"); shot("zone%d" % (i + 2), 150)
    g.evaluate("MG.event()"); shot("goldrush", 60); print("draw", g.evaluate("JSON.stringify(MG.info())"))
    g.evaluate("MG.S={...MG.S,coins:1,up:{...MG.S.up,reach:32}}"); g.evaluate("MG.open('up')"); g.click("#ovr"); g.click("#ovr"); assert g.evaluate("MG.S.over") == 1 and g.evaluate("MG.S.up.reach") == 0; shot("overdrive", 20)
    over = g.evaluate("[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&(b.scrollWidth>b.clientWidth+2)).map(b=>b.textContent)"); print("cut-off buttons:", over)
    g.evaluate("window.dispatchEvent(new Event('pagehide'))"); g.reload(); g.wait_for_function("window.MG&&!document.getElementById('go').disabled"); assert g.evaluate("MG.S.over") == 1, "save"; print("saved ok; errors:", bad); b.close()

"""Taps through Skyhook like a person: opening shots, thumbs, hook, pause, results, the choice and all three endings. Pictures in /tmp/sk. Needs: python3 -m http.server 8765"""
import os, sys
from playwright.sync_api import sync_playwright
os.makedirs("/tmp/sk", exist_ok=True); W, H = (int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else "390x780").split("x"))
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--autoplay-policy=no-user-gesture-required"]); c = b.new_context(viewport={"width": W, "height": H}, has_touch=True, is_mobile=True, service_workers="block"); g = c.new_page(); bad = []; miss = []
    g.on("pageerror", lambda e: bad.append(str(e))); g.on("response", lambda r: miss.append(r.url) if r.status >= 400 else None); g.route("**/fonts.g*/**", lambda r: r.abort())
    g.add_init_script("window.__stop=1;window.__dpr=1"); g.goto("http://localhost:8765/games/skyhook.html"); g.wait_for_function("window.SK", timeout=60000); shot = lambda n: g.screenshot(path=f"/tmp/sk/{W}-f-{n}.jpg", type="jpeg", quality=85)
    run = lambda s: g.evaluate("s=>{for(let t=0;t<s;t+=.05){const R=SK.R.render;if(t+.05<s)SK.R.render=()=>{};SK.frame(.05);SK.R.render=R}}", s)
    run(.2); g.click("#mp"); g.wait_for_timeout(1500); run(1); shot("film1"); run(2.7); shot("film2"); run(5); assert g.evaluate("SK.film===null"), "film didn't end"
    run(1.2); print("speaking:", g.evaluate("SK.talking&&SK.talking.id"), "with sound:", g.evaluate("!!(SK.talking&&SK.talking.src)"), round(g.evaluate("SK.talking.t"), 1)); shot("talk")
    g.evaluate("SK.go(2,{nofilm:1})"); run(.5)
    # two thumbs, through the real touch events
    cd = c.new_cdp_session(g); T = lambda k, pts: cd.send("Input.dispatchTouchEvent", {"type": k, "touchPoints": [{"x": x, "y": y, "id": i} for i, x, y in pts]})
    T("touchStart", [(0, 90, H - 110)]); T("touchMove", [(0, 90, H - 170)]); z = g.evaluate("SK.G.p.z"); run(1.5); print("left thumb walks:", round(z, 1), "->", round(g.evaluate("SK.G.p.z"), 1)); y = g.evaluate("SK.view.yaw"); X = W - 90
    T("touchStart", [(0, 90, H - 170), (1, X, H * .4)]); T("touchMove", [(0, 90, H - 170), (1, X - 60, H * .4)]); g.wait_for_timeout(200); T("touchMove", [(0, 90, H - 170), (1, X - 90, H * .4)]); g.wait_for_timeout(200); print("right thumb looks:", round(y, 2), "->", round(g.evaluate("SK.view.yaw"), 2)); T("touchEnd", []); run(.2); assert g.evaluate("SK.I.mz") == 0
    m = g.evaluate("SK.G.p.mag.pistol"); g.evaluate("SK.G.foes.forEach(f=>f.st=f.st=='off'?'off':f.st)"); r = g.evaluate("(()=>{const q=document.getElementById('bF').getBoundingClientRect();return[q.x+40,q.y+40]})()"); T("touchStart", [(0, *r)]); run(.1); T("touchEnd", []); print("fire button:", m, "->", g.evaluate("SK.G.p.mag.pistol"))
    g.evaluate("(()=>{const p=SK.G.p;p.x=0;p.z=-80;p.y=.02;SK.view.yaw=0;SK.view.pitch=.6})()"); run(.1); r = g.evaluate("(()=>{const q=document.getElementById('bH').getBoundingClientRect();return[q.x+30,q.y+30]})()"); T("touchStart", [(0, *r)]); T("touchEnd", []); run(.25); shot("zip"); run(1.2); print("hook button took me to height:", round(g.evaluate("SK.G.p.y"), 1)); r = g.evaluate("(()=>{const q=document.getElementById('bJ').getBoundingClientRect();return[q.x+30,q.y+30]})()"); T("touchStart", [(0, *r)]); T("touchEnd", []); run(.2); print("jump:", round(g.evaluate("SK.G.p.y"), 1))
    tap = lambda i: (lambda r: (T("touchStart", [(0, *r)]), T("touchEnd", [])))(g.evaluate("i=>{const q=document.getElementById(i).getBoundingClientRect();return[q.x+28,q.y+28]}", i))
    e = g.evaluate("SK.G.p.emp"); tap("bE"); run(.2); print("EMP button:", e, "->", g.evaluate("SK.G.p.emp")); tap("bS"); run(.1); print("slow button:", g.evaluate("!!SK.G.p.focusOn")); tap("bS"); run(.1); z = g.evaluate("[SK.G.p.x,SK.G.p.z]"); T("touchStart", [(0, 90, H - 110)]); T("touchMove", [(0, 90, H - 170)]); tap2 = g.evaluate("SK.G.p.dashT"); g.evaluate("SK.I.dash=true"); run(.3); T("touchEnd", []); print("dodge:", tap2, "->", g.evaluate("SK.G.p.dashT"), z, g.evaluate("[SK.G.p.x,SK.G.p.z]"))
    g.click("#bP"); shot("pause"); t = g.evaluate("SK.G.t"); run(1); assert g.evaluate("SK.G.t") == t; g.click("#pr"); run(.3); assert g.evaluate("SK.G.t") > t; print("pause works")
    # fall off and get put back
    g.evaluate("SK.go(4,{nofilm:1})"); run(.3); g.evaluate("SK.G.p.x=30"); run(4.5); print("fell off the plane:", g.evaluate("[SK.G.deaths,SK.G.p.x.toFixed(1),SK.G.p.z.toFixed(1)].join()")); shot("back")
    # finish a chapter
    g.evaluate("SK.go(0,{nofilm:1});SK.G.step=6;SK.G.stepT=9;SK.G.W.steps[6].wait=.1"); run(9); shot("result"); print("chapter opened:", g.evaluate("SK.S.open")); g.click("#rn"); run(.2); print("next chapter:", g.evaluate("SK.G.n"))
    for i, (e, bt) in enumerate((("dot", "#c1"), ("pull", "#c2"), ("ask", "#c3"))):
        if e == "ask": g.evaluate("SK.S.tapes=Array.from({length:12},(_,i)=>'t'+(i+1))")
        g.evaluate("SK.go(6,{nofilm:1});SK.G.foes.forEach(f=>{f.st=f.kind=='vale'?'idle':'dead'});SK.G.step=3;SK.G.foes.find(f=>f.kind=='vale').st='dead'"); run(.5); 
        for k in range(60):
            if g.query_selector(bt): break
            run(.5)
        run(.5); shot("choice" + str(i)); g.click(bt); run(1.5); shot("say" + e)
        for k in range(120):
            if g.query_selector("#rn"): break
            run(.5)
        g.click("#rn"); run(.3); g.evaluate("SK.endFilm()"); run(1); print(e, "falling with radio:", not g.evaluate("SK.G.fall.silent")); g.evaluate("SK.G.fall.bhp=0;SK.G.fall.over=true;SK.G.fall.bon=false;SK.G.fall.hp=5;SK.G.fall.d=3235;SK.G.W.things.forEach(t=>{if(t.k!='chute')t.done=true})"); run(.5)
        for k in range(60):
            if g.evaluate("SK.mode") == "end": break
            run(.5)
        run(9); shot("end" + e)
        for k in range(120):
            if g.query_selector("#ec"): break
            run(.5)
        shot("over" + e); print("ending:", g.inner_text("#page h2"))
    g.click("#em"); run(.2); shot("menu2"); g.click("#mc"); shot("chapters2")
    print("cut-off:", g.evaluate("[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&b.scrollWidth>b.clientWidth+2).map(b=>b.textContent)")); print("errors:", bad[:5], "missing:", [m for m in miss if "favicon" not in m][:5]); b.close()

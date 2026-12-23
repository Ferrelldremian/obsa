"""Two players in one round, over a pretend network (two tabs). Needs a web server in the repo on port 8765."""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); c = b.new_context(viewport={"width": 300, "height": 520}, service_workers="block"); bad = []; T = []
    for n in ("Ann", "Bo"):
        g = c.new_page(); g.on("pageerror", lambda e: bad.append(str(e))); g.route("**/fonts.g*/**", lambda r: r.abort()); g.add_init_script("window.__dpr=.5"); g.goto("http://localhost:8765/games/torches.html?net=local"); g.wait_for_function("window.TO"); g.click("#pF"); g.fill("#nbN", n); T.append(g)
    a, z = T; a.click("#nbH"); a.wait_for_selector(".code"); code = a.inner_text(".code"); z.fill("#nbC", code); z.click("#nbJ"); z.wait_for_selector("text=Ann"); a.wait_for_selector("text=Bo"); z.click("#wt"); a.wait_for_selector("small:has-text('Hunter')"); a.screenshot(path="/tmp/to/lobby.jpg", type="jpeg"); a.click("#st")
    for g in T: g.wait_for_function("TO.mode==='play'")
    print("roles:", [g.evaluate("TO.G.p[TO.me].role") for g in T], "same dungeon:", len({g.evaluate("TO.G.seed") for g in T}) == 1)
    c.pages[0].bring_to_front(); z.evaluate("TO.joy.dy=-1"); z.wait_for_timeout(300)
    # both tabs draw only while in front, so push them along by hand
    for i in range(60):
        for g in T: g.evaluate("TO.step(4)")
        a.wait_for_timeout(15)
    pos = lambda g, i: g.evaluate(f"[TO.G.p[{i}].x,TO.G.p[{i}].z].map(q=>+q.toFixed(1))"); hi = z.evaluate("TO.me"); z.evaluate("TO.joy.dy=0")
    for i in range(12):
        for g in T: g.evaluate("TO.step(4)")
        a.wait_for_timeout(15)
    print("hunter on both phones:", pos(a, hi), pos(z, hi)); 
    a.evaluate("(()=>{const G=TO.G,h=G.p[G.p.length-1],r=G.p[0];r.x=h.x+1;r.z=h.z;r.bot=true;r.bot=false;h.slow=0;h.grab=0;r.safe=0})()"); z.evaluate("(()=>{TO.G.p[TO.me].a=Math.PI/2;TO.view.yaw=Math.PI/2})()")
    for i in range(6):
        for g in T: g.evaluate("TO.step(3)")
        z.wait_for_timeout(30)
    z.evaluate("TO.ask('grab')")
    for i in range(10):
        for g in T: g.evaluate("TO.step(3)")
        z.wait_for_timeout(30)
    print("Ann on both phones:", a.evaluate("TO.G.p[0].st"), z.evaluate("TO.G.p[0].st")); z.evaluate("document.getElementById('quit').click()"); a.wait_for_timeout(800); print("Bo left, a computer hunts now:", a.evaluate("TO.G.p[TO.G.p.length-1].bot")); print("errors", bad); b.close()

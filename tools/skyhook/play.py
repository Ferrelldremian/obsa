"""Plays Skyhook in a phone-size browser and saves pictures to /tmp/sk. Needs a web server in the repo: python3 -m http.server 8765
python3 tools/skyhook/play.py 390x780 [scene ...]"""
import os, sys
from playwright.sync_api import sync_playwright
os.makedirs("/tmp/sk", exist_ok=True); W, H = (int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else "390x780").split("x")); want = sys.argv[2:]
# chapter, step to skip to, where to stand [x, y, z], which way to look [yaw, pitch], how many ticks to run
SC = dict(gate=(0, 0, [0, 0, -3], [0, 0], 30), guard=(0, 1, [0, 0, -17], [-.1, 0], 30), yard=(0, 2, [2, 0, -33], [0.1, 0], 70), hangar=(0, 3, [0, 0, -80], [0, .3], 20), roof1=(0, 4, [0, 8, -99], [0, 0], 60), goliath=(0, 5, [4, 8, -129], [-.05, .12], 200), ramp=(0, 5, [9, 11.5, -156], [.32, -.05], 260),
  hold=(1, 0, [0, 0, -5], [0, 0], 50), walk=(1, 1, [2, 0, -8], [1.2, .5], 20), dark=(1, 3, [0, 0, -40], [0, .1], 120), brute=(1, 5, [0, 0, -76], [0, .05], 50), vault=(1, 7, [0, 0, -120], [0, .05], 30), hatch=(1, 10, [0, 0, -119], [0, .5], 20),
  top=(2, 0, [0, 0, -6], [0, 0], 30), gap=(2, 2, [0, 0, -61], [0, 0], 20), wing=(2, 4, [-14, 0, -101.4], [1.3, 0], 20), jets=(2, 5, [-27, 0, -106], [0, .3], 180), front=(2, 8, [0, 0, -158], [.5, -.05], 20),
  hop=(3, 0, [0, 0, -8], [.25, .02], 40), hop2=(3, 3, [9, 5, -121], [.3, 0], 30), tanker=(3, 4, [0, 9, -219], [0, 0], 60), window=(3, 8, [3, 19, -424], [.05, .02], 30),
  crew=(4, 0, [0, 0, -5], [0, 0], 40), deck=(4, 3, [-4, 0, -64], [-.1, .06], 40), fall=(5, 0, None, None, 700), fall2=(5, 0, None, None, 2300), fall3=(5, 0, None, None, 3150))
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); c = b.new_context(viewport={"width": W, "height": H}, has_touch=True, is_mobile=True, service_workers="block"); g = c.new_page(); bad = []
    g.on("pageerror", lambda e: bad.append(str(e))); g.on("console", lambda m: bad.append(m.text[:700]) if m.type in ("error", "warning") and not any(k in m.text for k in ("ERR_", "Failed to load", "GPU stall", "GL Driver")) and "swiftshader" not in m.text.lower() else None); g.route("**/fonts.g*/**", lambda r: r.abort())
    g.add_init_script("window.__stop=1;window.__dpr=1;let q=77;Math.random=()=>(q=(q*16807)%2147483647)/2147483647"); g.goto("http://localhost:8765/games/skyhook.html"); g.wait_for_function("window.SK", timeout=60000)
    shot = lambda n: g.screenshot(path=f"/tmp/sk/{W}-{n}.jpg", type="jpeg", quality=85)
    if not want or "menu" in want: g.evaluate("SK.frame(.05);SK.frame(.05)"); shot("menu"); g.evaluate("SK.chapters()"); shot("chapters"); g.evaluate("SK.S.tapes=['t1','t2'];SK.tapes()"); shot("tapes")
    for n, (ch, st, at, look, k) in SC.items():
        if want and n not in want: continue
        g.evaluate("""([ch,st,at,look,k])=>{SK.go(ch,{nofilm:1});const G=SK.G,p=G.p;for(let i=0;i<st;i++){const s=G.W.steps[i];for(const f of G.foes)if(s.kill===f.tag&&f.kind!=='vale'){f.st='dead';f.deadT=9}
          if(s.item||s.kill&&ch==2&&i>4){if(!p.guns.includes('rocket'))p.guns.push('rocket')}G.step=i;const n=G.W.steps[i+1];G.step=i+1;if(n.enter)n.enter(G);for(const w of n.wake||[])for(const f of G.foes)if(f.tag===w)f.st='idle';if(n.cp)G.cp=n.cp;if(n.time)G.left=n.time;G.stepT=0}
          if(ch==1&&st>=4)G.dark=0;for(const id of ['d1','d2','d3'])if(ch==1&&G.W.groups[id].open)G.W.groups[id].y=3.7;G.ev.length=0;if(ch==1&&st>=2&&!p.guns.includes('rifle'))p.guns.push('rifle');if(ch==1&&st>=3)p.gun='rifle';if(ch==2&&st==5)p.gun='rocket';if(at){p.x=at[0];p.y=at[1]+.02;p.z=at[2];SK.view.y=at[1];SK.view.yaw=look[0];SK.view.pitch=look[1]}p.safe=99;
          for(let i=0;i<k&&G.step<=st+(st==0?1:0);i++){SK.tick(1/60);if(SK.G.fall&&i%4==0){const f=G.fall,r=G.W.things.find(t=>!t.done&&t.k=='ring')||{x:0,z:0};SK.joy.dx=(r.x-f.x)*.4;SK.joy.dy=(r.z-f.z)*.4}}document.getElementById('big').classList.remove('on');if(look){SK.view.yaw=look[0];SK.view.pitch=look[1]}for(let i=0;i<6;i++)SK.draw(.03);SK.frame(.001)}""", [ch, st, at, look, k]); shot(n)
    print("draw", g.evaluate("JSON.stringify(SK.info())")); print("errors:", bad[:6]); b.close()

"""Pictures of Skyhook's scenes in /tmp/sk. Needs a web server in the repo: python3 -m http.server 8765
python3 tools/skyhook/play.py 390x780 [scene ...]"""
import os, sys
from playwright.sync_api import sync_playwright
os.makedirs("/tmp/sk", exist_ok=True); W, H = (int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else "390x780").split("x")); want = sys.argv[2:]
# mission, step to skip to, where to stand, which way to look, ticks, and something to do first (JS with G, p, f = first living foe)
SC = dict(garden=("gala", 0, [0, 0, -5], [0, 0], 60, ""), sneak=("gala", 0, [0, 0, -5], [0, 0], 5, "f.patrol=null;f.x=0;f.z=-7;f.yaw=0;f.sus=0"), casino=("gala", 1, [0, 0, -46], [0, 0], 40, ""), lasers=("gala", 2, [0, 0, -71.6], [0, 0], 20, ""), duo=("gala", 4, [0, 0, -100], [0, 0], 150, ""),
  ride=("chase", 0, None, [0, -.04], 200, ""), van=("chase", 1, None, [0, -.02], 330, ""), kestrel=("chase", 4, None, [0, .12], 300, ""),
  yard=("runway", 2, [2, 0, -33], [.1, 0], 70, ""), gate=("runway", 3, [6, 0, -48], [.15, .09], 90, ""), beam=("runway", 3, [6, 0, -57], [.2, .05], 70, "f.phase=1;f.mode='';f.pi=0;f.modeT=0"), core=("runway", 3, [6, 0, -56], [.2, .1], 60, "f.pi=1;f.modeT=0;f.mode='gun'"), goliath=("runway", 6, [4, 8, -129], [-.05, .12], 200, ""),
  hold=("belly", 0, [0, 0, -5], [0, 0], 60, ""), foreman=("belly", 5, [0, 0, -78], [0, .05], 70, ""), top=("roof", 1, [0, 0, -24], [0, 0], 60, ""), hornet=("roof", 7, [0, 0, -128], [.3, .1], 160, ""),
  swifts=("planes", 5, [0, 9, -226], [0, .1], 200, ""), vale=("captain", 3, [0, 0, -66], [0, .06], 60, "f.z=-78"), fall=("fall", 0, None, None, 700, ""), skyfight=("fall", 0, None, None, 1700, ""),
  bank=("jack", 0, [13, 8, 42], [.5, -.16], 50, ""), back=("jack", 1, [0, 0, 12], [0, -.04], 60, ""), plate=("jack", 3, [0, 0, -14], [0, -.5], 60, ""), hole=("jack", 4, [0, 0, -15], [0, -.6], 60, "G.W.steps[3].done(G)"), cabin=("jack", 5, [0, -4.9, -19], [0, 0], 70, "G.W.steps[3].done(G)"), vault=("jack", 9, [0, -4.9, -56], [0, 0], 60, "G.W.steps[3].done(G);G.W.steps[8].done(G)"), vultures=("jack", 11, [1, -4.9, -44], [1.25, .02], 200, "G.W.steps[3].done(G);G.W.steps[8].done(G);G.W.steps[10].done(G)"), out=("jack", 12, [.9, -4.9, -42], [1.2, 0], 170, "G.W.steps[3].done(G);G.W.steps[8].done(G);G.W.steps[10].done(G)"), away=("jack", 13, None, [-1.3, -.1], 190, "G.W.steps[10].done(G);const o=G.W.groups.sp;o.x=-29.4;o.y=-13.4;o.z=-89;p.x=-14.4;p.y=-5.4;p.z=-40;p.on=o"),
  reload=("runway", 2, [2, 0, -33], [.1, 0], 34, "p.mag.rifle=3;I.reload=true"), slow=("runway", 2, [2, 0, -33], [.1, 0], 30, "I.focus=true"), kill=("runway", 2, [2, 0, -33], [.1, 0], 14, "f.x=2;f.z=-38;f.hp=1;f.shield=false;I.fire=true;keep=true"))
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); c = b.new_context(viewport={"width": W, "height": H}, has_touch=True, is_mobile=True, service_workers="block"); g = c.new_page(); bad = []
    g.on("pageerror", lambda e: bad.append(str(e)[:300])); g.on("console", lambda m: bad.append(m.text[:700]) if m.type in ("error", "warning") and not any(k in m.text for k in ("ERR_", "Failed to load", "GPU stall", "GL Driver")) and "swiftshader" not in m.text.lower() else None); g.route("**/fonts.g*/**", lambda r: r.abort())
    g.add_init_script("window.__stop=1;window.__dpr=1;let q=77;Math.random=()=>(q=(q*16807)%2147483647)/2147483647"); g.goto("http://localhost:8765/games/skyhook.html"); g.wait_for_function("window.SK", timeout=60000)
    shot = lambda n: g.screenshot(path=f"/tmp/sk/{W}-{n}.jpg", type="jpeg", quality=85)
    if not want or "menu" in want: g.evaluate("SK.frame(.05);SK.frame(.05)"); shot("menu"); g.evaluate("SK.S.open=7;SK.chapters()"); shot("chapters")
    for n, (ch, st, at, look, k, js) in SC.items():
        if want and n not in want and "boss" not in want: continue
        intro = "boss" in want; ok = g.evaluate("""([ch,st,at,look,k,js,intro])=>{const C=SK.C,n=C.CHAPTERS.findIndex((c,i)=>C.start(i,{}).W.id===ch);SK.go(n,{nofilm:1});const G=SK.G,p=G.p,I=SK.I;for(let i=0;i<st;i++){const s=G.W.steps[i];for(const f of G.foes)if(s.kill===f.tag||(f.st=='idle'&&i<st)){f.st='dead';f.deadT=9}if(s.item)(p.guns.includes(s.item)||s.item=='plan')||p.guns.push(s.item);
          G.step=i+1;const q=G.W.steps[i+1];if(q.enter)q.enter(G);for(const w of (q.wake||[]).concat(q.kill||[]))for(const f of G.foes)if(f.tag===w&&(f.st=='off')){f.st='idle';if(f.boss){f.alert=true;f.modeT=1.2}}if(q.cp)G.cp=q.cp;if(q.time)G.left=q.time;G.stepT=0}
          if(at){p.x=at[0];p.y=at[1]+.02;p.z=at[2];SK.view.y=at[1]}else if(G.ride&&G.cp){p.z=G.cp[2]}G.ev.length=0;const f=G.foes.find(f=>f.st=='idle');if(intro){const s=G.W.steps[G.step];if(!s||!s.boss)return false;G.ev.push({t:'boss',name:s.name[0],sub:s.name[1],tag:s.boss});SK.tick(1/60);for(let i=0;i<22;i++)SK.frame(.05);return true}
          if(look){SK.view.yaw=look[0];SK.view.pitch=look[1]}for(let i=0;i<k;i++){p.safe=9;let keep=false;if(i==0||0)eval(js);SK.tick(1/60);SK.film=null;SK.draw.dry=1;if(G.fall){const f=G.fall,r=f.bon?{x:f.bx,z:f.bz}:G.W.things.find(t=>!t.done&&t.k=='ring')||{x:0,z:0};SK.joy.dx=(r.x-f.x)*.4;SK.joy.dy=(r.z-f.z)*.4}else if(i%3==0)SK.draw(.05)}
          if(look){SK.view.yaw=look[0];SK.view.pitch=look[1]}document.getElementById('big').classList.remove('on');for(let i=0;i<3;i++)SK.draw(.016);return true}""", [ch, st, at, look, k, js, intro])
        if ok: shot(("b-" if intro else "") + n)
    print("draw", g.evaluate("JSON.stringify(SK.info())")); print("errors:", bad[:6]); b.close()

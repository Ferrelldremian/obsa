#!/usr/bin/env python3
"""The DREX Touge card picture: python3 tools/touge/cover.py  (needs playwright and Pillow)"""
import functools, http.server, io, os, threading
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../..")
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory=R)); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]); g = b.new_page(viewport=dict(width=1200, height=750)); g.set_default_timeout(240000); g.on("pageerror", lambda e: print("ERROR", e))
    g.add_init_script("window.__noloop=1;localStorage.setItem('drex-touge-1',JSON.stringify({gfx:1,v:3,course:'momiji',time:'noon',car:'okami',mode:'tandem',best:{seen:1}}))")
    g.goto(f"http://127.0.0.1:{srv.server_port}/games/touge.html?test"); g.wait_for_function("window.__g&&__g.state=='menu'"); g.add_style_tag(content="body>*:not(canvas){display:none!important}")
    # two cars sideways through the same bend, seen from the side of the road
    g.evaluate("""()=>{const G=__g,T=G.T,q=T.corners.filter(c=>c.ang>80&&c.mid>300)[0];G.begin();for(let i=0;i<30;i++)G.update(1/60);G.count=0;const at=q.mid+4,a=G.me;G.leadT=T.line.t[at+9-34];a.place(at-34,0);a.vx=15;const inp=G.ctl;inp.live=true;
      for(let i=0;i<118;i++){a.place(Math.round(at-34+i*.29),0);a.yaw=T.h[a.i]+q.dir*.62;a.vx=12;a.vy=-q.dir*8.5;a.w=70;G.S.smoke='white';G.update(1/60);G.leadT=T.line.t[Math.min(T.n-9,Math.round(at-34+i*.29)+8)];}
      const m=G.lead,C=G.cam,h=T.h[a.i]+q.dir*2.1,x=(a.x+m.x)/2,z=(a.z+m.z)/2;C.fov=34;C.near=2;C.up.set(0,1,0);C.position.set(x+Math.sin(h)*17,a.y+15.5,z+Math.cos(h)*17);C.lookAt(x,a.y+.3,z);C.updateProjectionMatrix();G.scene.fog.near=60;G.scene.fog.far=260;G.draw()}""")
    Image.open(io.BytesIO(g.locator("#view").screenshot())).convert("RGB").resize((480, 300), Image.LANCZOS).save(os.path.join(R, "games/covers/touge.webp"), quality=86, method=6); b.close()

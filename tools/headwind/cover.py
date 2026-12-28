#!/usr/bin/env python3
"""The Headwind card picture: python3 tools/headwind/cover.py  (needs playwright and Pillow)"""
import functools, http.server, io, os, threading
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../..")
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8791), functools.partial(Q, directory=R)); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]); g = b.new_page(viewport=dict(width=1200, height=750)); g.set_default_timeout(240000); g.on("pageerror", lambda e: print("ERROR", e))
    g.goto("http://127.0.0.1:8791/games/headwind.html#test"); g.wait_for_function("window.HW"); g.add_style_tag(content="body>*:not(canvas){display:none!important}")
    g.evaluate("""()=>{const {G,camera}=HW,V=(x,y,z)=>new HW.THREE.Vector3(x,y,z);HW.load(HW.ix('engine'),false);HW.show('play');const w=G.raid,v=w.vault,P=G.player,c=w.me;for(let i=0;i<20;i++)HW.step(.033);
      w.guards.forEach(f=>f.pos.y=-99);G.cine={update(){},s:{},skip(){}};G.passive=true;v.thr=0;P.on=null;P.held=true;const h=(x,z)=>G.map.height(x,z);
      const x=v.pos.x-30,z=v.pos.z+9;P.pos.set(x,h(x,z),z);P.ground=true;P.yaw=P.face=-Math.PI/2+.5;P.vel.set(0,0,0);
      for(let i=0;i<40;i++){P.ground=true;P.face=P.yaw;P.pos.set(x,h(x,z),z);HW.step(.033)}
      camera.clearViewOffset();camera.position.set(x-3.6,h(x,z)+.75,z+1.9);camera.rotation.order='XYZ';camera.fov=60;camera.updateProjectionMatrix();camera.lookAt(x+7,h(x,z)+4.1,z-1.6);camera.updateMatrixWorld();HW.render()}""")
    Image.open(io.BytesIO(g.locator("#view").screenshot())).convert("RGB").resize((480, 300), Image.LANCZOS).save(os.path.join(R, "games/covers/headwind.webp"), quality=86, method=6); b.close()

"""Makes the Games app picture for Skyhook from the game itself. Needs a web server in the repo on port 8765."""
import io, os
from PIL import Image
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); g = b.new_page(viewport={"width": 1440, "height": 900}); g.route("**/fonts.g*/**", lambda r: r.abort()); g.add_init_script("window.__stop=1;window.__dpr=1;let q=5;Math.random=()=>(q=(q*16807)%2147483647)/2147483647"); g.goto("http://localhost:8765/games/skyhook.html"); g.wait_for_function("window.SK")
    g.evaluate("""()=>{SK.go(2,{nofilm:1});const G=SK.G,p=G.p,f=G.foes.find(f=>f.boss);G.foes.forEach(q=>{if(q!==f)q.st='off'});for(let i=0;i<G.W.steps.length;i++)if(G.W.steps[i].boss){G.step=i;p.x=G.W.steps[i].cp[0];p.z=G.W.steps[i].cp[2]}
      p.y=.02;p.gun='rifle';p.safe=99;f.st='idle';f.alert=true;f.x=p.x-1.4;f.z=p.z-11;f.y=0;f.flash=0;f.yaw=Math.atan2(f.x-p.x,f.z-p.z);SK.view.yaw=0;SK.view.pitch=.12;SK.view.y=p.y;f.shot=.05;for(let i=0;i<3;i++)SK.draw(.02);document.querySelectorAll('#hud,#page,#film,#talk,#hurt').forEach(e=>e.hidden=true)}""")
    im = Image.open(io.BytesIO(g.screenshot())).convert("RGB"); b.close()
im.resize((480, 300), Image.LANCZOS).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../games/covers/skyhook.webp"), quality=88, method=6); im.resize((844, 528)).save("/tmp/sk/cover.jpg")

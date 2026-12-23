"""Makes the Games app picture for Skyhook from the game itself. Needs a web server in the repo on port 8765."""
import io, os
from PIL import Image
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); g = b.new_page(viewport={"width": 1440, "height": 900}); g.route("**/fonts.g*/**", lambda r: r.abort()); g.add_init_script("window.__stop=1;window.__dpr=1;let q=5;Math.random=()=>(q=(q*16807)%2147483647)/2147483647"); g.goto("http://localhost:8765/games/skyhook.html"); g.wait_for_function("window.SK")
    g.evaluate("""()=>{SK.go(5,{nofilm:1});const G=SK.G,p=G.p;p.x=0;p.y=.02;p.z=-9;p.safe=99;SK.view.yaw=.26;SK.view.pitch=.03;for(let i=0;i<30;i++)SK.tick(1/60);G.foes.forEach(f=>{if(f.tag!='p1'&&f.tag!='p2')f.st='off'});p.gun='rifle';const f=G.foes.find(f=>f.tag=='p1');f.x=-9.4;f.z=-50;f.y=2;f.alert=true;f.yaw=2.7;SK.I.hook=true;SK.tick(1/60);for(let i=0;i<34;i++)SK.tick(1/60);G.shots.length=0;f.x=-10.6;f.z=-47;f.flash=0;f.yaw=2.6;SK.view.yaw=.12;SK.view.pitch=-.02;for(let i=0;i<4;i++)SK.draw(.02);document.querySelectorAll('#hud,#page,#film,#talk,#hurt').forEach(e=>e.hidden=true)}""")
    im = Image.open(io.BytesIO(g.screenshot())).convert("RGB"); b.close()
im.resize((480, 300), Image.LANCZOS).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../games/covers/skyhook.webp"), quality=88, method=6); im.resize((844, 528)).save("/tmp/sk/cover.jpg")

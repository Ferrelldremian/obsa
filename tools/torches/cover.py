"""Makes the Games app picture for Torches Out from the game itself. Needs a web server in the repo on port 8765."""
import io, os
from PIL import Image
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); g = b.new_page(viewport={"width": 1440, "height": 900}); g.route("**/fonts.g*/**", lambda r: r.abort()); g.add_init_script("window.__stop=1;window.__dpr=1"); g.goto("http://localhost:8765/games/torches.html"); g.wait_for_function("window.TO")
    g.evaluate("""()=>{TO.S.hunter='warden';let s=3;TO.solo('run');for(;;){TO.begin({seed:s++,hunter:'warden',level:1,who:[0,1,2].map(i=>({id:i?'b'+i:'me',name:'x',role:'run',bot:false,c:[1,0,2][i],f:0})).concat({id:'h',name:'h',role:'hunt',bot:false})});const G=TO.G,r=G.M.rooms.find(q=>q.kind=='hall'&&!q.use);if(!r||[-1,0,1].some(a=>G.M.g[TO.C.id(r.x+a,r.z+3)]))continue;const x=TO.C.mid(r.x),z=TO.C.mid(r.z),[a,c,d,h]=G.p;Object.assign(a,{x:x-.55,z:z+2.6,a:.25,torch:true,mv:1});Object.assign(c,{x:x+1.9,z:z+1.3,a:-.2,torch:true,mv:1});Object.assign(d,{x:x-2.6,z:z+.6,a:.5,torch:false,mv:1});Object.assign(h,{x:x+.35,z:z-2.4,a:.0,mv:.6});TO.at=[x,z];break}
      TO.figs().forEach((f,i)=>f.a=TO.G.p[i].a);TO.view.d=1;TO.draw();for(let i=0;i<9;i++){TO.G.p.forEach(p=>p.mv=p.role=='hunt'?.5:1);TO.draw()}}""")
    g.evaluate("""()=>{const c=TO.cam,[x,z]=TO.at;TO.figs().forEach(f=>f.g.visible=true);c.fov=44;c.position.set(x+.2,1.75,z+7.4);c.lookAt(x+.1,1.45,z);c.updateProjectionMatrix();TO.shoot();document.querySelectorAll('#hud,#page,#rune').forEach(e=>e.hidden=true)}""")
    im = Image.open(io.BytesIO(g.screenshot())).convert("RGB"); b.close()
im.resize((480, 300), Image.LANCZOS).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../games/covers/torches.webp"), quality=88, method=6); im.resize((960, 600)).save("/tmp/tcover.jpg")

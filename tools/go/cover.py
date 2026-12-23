"""Makes the picture for the Games app: games/covers/go.webp. Needs a web server in the repo on port 8765."""
import io, os
from PIL import Image
from playwright.sync_api import sync_playwright
PAGE = """<!DOCTYPE html><body style="margin:0"><script src="/games/magnet/core.js"></script><script type="module">
import {figure,THREE} from "/games/go/models.js"; import {build,materials} from "/games/magnet/models.js";
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(1440,900);document.body.append(r.domElement);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
const s=new THREE.Scene();s.background=new THREE.Color("#5b46c9");s.fog=new THREE.Fog("#5b46c9",13,34);s.add(new THREE.HemisphereLight("#fff","#7a6cc0",2.1));const d=new THREE.DirectionalLight("#fff0d0",2.8);d.position.set(-5,11,9);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-12,right:12,top:12,bottom:-6});s.add(d);
const c=new THREE.PerspectiveCamera(30,1.6,.1,100);c.position.set(0,2.5,11);c.lookAt(0,1.45,0);
const f=new THREE.Mesh(new THREE.CircleGeometry(60,40),new THREE.MeshLambertMaterial({color:"#3f9a78"}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;s.add(f);const w=new THREE.Mesh(new THREE.PlaneGeometry(4,80),new THREE.MeshLambertMaterial({color:"#efe0b8"}));w.rotation.x=-Math.PI/2;w.position.set(0,.01,-20);w.receiveShadow=true;s.add(w);
const T=[];for(let i=0;i<14;i++){const x=(i%2?1:-1)*(5+(i*37%50)/10),z=-6-i*1.4;T.push(["c",x,.7,z,.4,1.4,.4,"#7a5230"],["s",x,2.3,z,2.6,2.4,2.6,i%3?"#2f8a63":"#48ab72"])}const M=new THREE.Mesh(build(T),materials[0]);M.castShadow=true;s.add(M);
const put=(id,x,z,ry,k=1,t=.3)=>{const q=figure(id,0);q.move(t,.35);q.g.traverse(o=>{if(o.isMesh)o.castShadow=true});q.g.position.set(x,0,z);q.g.rotation.y=ry;q.g.scale.multiplyScalar(k);s.add(q.g)};
put("werewolf",-.95,1.3,.25,1.02);put("bot-donut",1.25,1.5,-.3,1.15);put("witch",-3,.4,.4);put("seal",3.35,-.5,-.35,.95);put("seer",.35,-1.6,0,1.05);put("moth",-4.7,-2,.5,1);put("bot-king",5.1,-2.4,-.4,1.2);
const m=new THREE.Mesh(build([["b",0,0,0,.3,.3,.3,"#6a4bff"],["b",0,0,0,.315,.07,.315,"#ffd24a"],["b",0,0,0,.07,.315,.315,"#ffd24a"]]),materials[0]);m.position.set(.18,2.9,3);m.rotation.set(.5,.7,.3);m.scale.setScalar(2);s.add(m);
r.render(s,c);window.ok=1</script>"""
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); g = b.new_page(viewport={"width": 1440, "height": 900}); g.on("pageerror", lambda e: print("ERROR", e))
    g.route("**/cover-page.html", lambda r: r.fulfill(body=PAGE, content_type="text/html")); g.goto("http://localhost:8765/cover-page.html"); g.wait_for_function("window.ok", timeout=60000)
    im = Image.open(io.BytesIO(g.screenshot())).convert("RGB"); b.close()
im.resize((480, 300), Image.LANCZOS).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../games/covers/go.webp"), quality=88, method=6); im.resize((720,450)).save("/home/claude/t/cover.png")

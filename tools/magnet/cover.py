"""Makes the picture for the Games app from the game's own robots: games/covers/magnet.webp. Needs a web server in the repo on port 8765."""
import io, os
from PIL import Image
from playwright.sync_api import sync_playwright
PAGE = """<!DOCTYPE html><body style="margin:0"><script type="module">
import * as THREE from "/vendor/three.module.min.js"; import {robot,build,materials,HERO} from "/games/magnet/models.js";
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(1440,900);document.body.append(r.domElement);r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
const s=new THREE.Scene();s.background=new THREE.Color("#ff8f5a");s.fog=new THREE.Fog("#ff8f5a",18,42);s.add(new THREE.HemisphereLight("#fff0dd","#7a4a9c",1.8));const d=new THREE.DirectionalLight("#ffe2b8",3);d.position.set(-6,12,9);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-14,right:14,top:14,bottom:-10});s.add(d);
const c=new THREE.PerspectiveCamera(34,1.6,.1,100);c.position.set(0,3.6,15);c.lookAt(0,3.1,0);
const f=new THREE.Mesh(new THREE.PlaneGeometry(80,60),new THREE.MeshLambertMaterial({color:"#6a3fb0"}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;s.add(f);
const w=[];for(let i=0;i<9;i++)for(let y=0;y<3;y++)w.push(["b",-20+i*5,2.4+y*4.8,-14-(i*y%3),4.8,4.6,3,["#7a3fc8","#5b2ea6","#8f52dd"][(i+y*2)%3]]);const W=new THREE.Mesh(build(w),materials[0]);s.add(W);
const put=(b,x,y,z,ry,k,rz=0)=>{const g=robot(b,k);g.position.set(x,y,z);g.rotation.set(0,ry,rz);s.add(g);return g};
put({a:"toaster",b:"shark",f:0},0,1.05,1.2,.1,1.05,.13);put({a:"donut",b:"king"},-5.3,0,.5,.45,.92);put({a:"cone",b:"crab"},4.9,0,1,-.35,.95);put({a:"duck",b:"drill"},-2.75,0,-2.2,.3,.95);put({a:"saucer",b:"burger"},7.1,0,-2.4,-.3,.9);put({a:"dragon"},2.9,0,-3.2,-.15,1);put({a:"boom",b:"jack"},-7.4,0,-3.4,.4,.95);
const m=new THREE.Mesh(build(HERO.magnet),materials[0]);m.position.set(-.35,5.6,1.2);m.rotation.z=Math.PI+.13;m.scale.setScalar(1.7);m.castShadow=true;s.add(m);const l=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,6),new THREE.MeshBasicMaterial({color:"#fff2c4"}));l.position.set(-.78,9.4,1.2);l.rotation.z=.13;s.add(l);
r.render(s,c);window.ok=1</script>"""
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); g = b.new_page(viewport={"width": 1440, "height": 900}); g.on("pageerror", lambda e: print("ERROR", e))
    g.route("**/cover-page.html", lambda r: r.fulfill(body=PAGE, content_type="text/html")); g.goto("http://localhost:8765/cover-page.html"); g.wait_for_function("window.ok", timeout=60000)
    im = Image.open(io.BytesIO(g.screenshot())).convert("RGB"); b.close()
im.resize((480, 300), Image.LANCZOS).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../games/covers/magnet.webp"), quality=88, method=6); im.save("/tmp/cover.png")

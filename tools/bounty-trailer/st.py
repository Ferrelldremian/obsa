import sys,json,base64,io,time; from playwright.sync_api import sync_playwright; from PIL import Image
A=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]
L=json.loads(sys.argv[1]); N=int(sys.argv[2]) if len(sys.argv)>2 else 6; k=int(sys.argv[3]) if len(sys.argv)>3 else 3
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=A); pg=b.new_page(viewport={"width":400,"height":400}); pg.set_default_timeout(200000); pg.on("pageerror",lambda e:print("ERR",str(e)[:700])); pg.on("console",lambda m:print("con",m.text[:900]) if m.type=="error" and "404" not in m.text else 0)
    pg.goto("http://localhost:8767/page.html"); pg.wait_for_function("window.ready",timeout=60000); I=[]
    for w,i,t in L:
        q=time.time(); ms,d=pg.evaluate("([w,i,t,n])=>still(w,i,t,n)",[w,i,t,N]); I.append(Image.open(io.BytesIO(base64.b64decode(d.split(",")[1])))); print(w,i,t,ms,"ms",round(time.time()-q,1),flush=True)
    b.close()
w=1980//k; h=int(I[0].height*w/I[0].width); o=Image.new("RGB",(k*w,-(-len(I)//k)*h))
for i,x in enumerate(I): o.paste(x.resize((w,h),Image.LANCZOS),((i%k)*w,(i//k)*h))
o.save("a.jpg",quality=88)

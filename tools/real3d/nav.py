# Rebuilds games/tamarind_nav.js. Needs playwright. Run from the repo root after games/real3d.js is built.
import asyncio, functools, http.server, json, os, threading
from playwright.async_api import async_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
PAGE = '<canvas id=c></canvas><script src="/games/tamarind.js"></script><script src="/games/route.js"></script><script src="/games/real3d.js"></script><script>const p=DREX_PLACES[0];A=Real3D.open({canvas:document.getElementById("c"),place:p,real:p.real,col:Array(9).fill("#ccc"),people:()=>[],chara(){},onMove(){},onLevel(){},onTap(){},onPerson(){},onSteer(){}});A.hold(true);window.ok=1</script>'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        if self.path != "/_nav": return super().do_GET()
        self.send_response(200); self.send_header("Content-Type", "text/html"); self.end_headers(); self.wfile.write(PAGE.encode())
async def main():
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); q = await b.new_page(); q.on("pageerror", lambda e: print("ERR", e, (e.stack or "")[:600]))
        await q.goto(f"http://127.0.0.1:{srv.server_port}/_nav"); await q.wait_for_function("window.ok", timeout=90000); r = await q.evaluate(open(os.path.join(ROOT, "tools/real3d/nav.js")).read()); await b.close()
    open(os.path.join(ROOT, "games/tamarind_nav.js"), "w").write(r.pop("file")); print(json.dumps(r, indent=0), os.path.getsize(os.path.join(ROOT, "games/tamarind_nav.js")), "bytes")
asyncio.run(main())

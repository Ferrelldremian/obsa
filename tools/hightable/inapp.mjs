// Opens the five games inside DREX as a guest, from the shelf "High skill": node tools/hightable/inapp.mjs <folder for pictures>
import { createRequire } from "module"; import http from "http"; import fs from "fs"; import path from "path";
const { chromium } = createRequire(import.meta.url)("playwright"), dir = process.argv[2], root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../.."), T = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml" };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split("?")[0].replace(/\/$/, "/index.html"))); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": T[f.split(".").pop()] || "application/octet-stream" }); r.end(d); }); }).listen(0);
const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" }), p = await c.newPage(), errs = []; p.on("pageerror", e => errs.push(e.message));
await c.route(u => u.hostname !== "localhost", r => r.abort()); await p.addInitScript(() => { localStorage.setItem("drex-guest", "Tester"); localStorage.setItem("drex-party-name", "Tester"); }); await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForTimeout(2500); await p.screenshot({ path: dir + "/app-home.png" });
const games = ["No Luck Poker", "Two Flags", "Return to Sender", "Twelve Cups", "My Trap, Your Gold"];
for (const g of games) {
  await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForTimeout(2500); await p.locator('[aria-label="Games"]:visible, :text-is("Games"):visible').first().click({ timeout: 8000 }); await p.waitForTimeout(700);
  await p.locator('.arcf button[data-f="High skill"]').click(); await p.waitForTimeout(400); if (g === games[0]) { await p.screenshot({ path: dir + "/app-shelf.png" }); console.log("shelf:", await p.$$eval("#arcB .arcg b", l => l.map(x => x.textContent).join(", "))); }
  await p.locator(`#arcB .arcg:has(b:text-is("${g}"))`).first().click(); await p.waitForTimeout(1500); const f = p.frames().find(f => /\/games\//.test(f.url())); await f.click("#pSolo"); await p.waitForTimeout(1200); console.log(g, "->", f.url().split("/").pop(), await f.locator("#pme").isVisible());
}
console.log("errors:", [...new Set(errs)].join(" | ") || "none"); await p.screenshot({ path: dir + "/app-game.png" }); await b.close(); srv.close();

// node tools/overlay/test.cjs [folder for pictures]   The game overlay at phone size, as a guest and with a pretend owner, pretend friends and a pretend says.json
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, "../.."), out = process.argv[2];
const TY = { html: "text/html", js: "text/javascript", css: "text/css", json: "application/json", webp: "image/webp", png: "image/png", webmanifest: "application/json", svg: "image/svg+xml" };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; fs.readFile(path.join(ROOT, p), (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": TY[p.split(".").pop()] || "application/octet-stream" }); r.end(d); }); });
const wait = ms => new Promise(r => setTimeout(r, ms)); let bad = 0, n = 0; const ok = (name, v) => { n++; if (!v) bad++; console.log((v ? "ok   " : "FAIL ") + name); };
(async () => {
  await new Promise(r => srv.listen(0, r)); const U = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), errs = [];
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: "block" }); let says = { list: [] };
  await c.route(u => !u.href.startsWith(U), r => /claude-says/.test(r.request().url()) ? r.fulfill({ json: says, headers: { "access-control-allow-origin": "*" } }) : r.abort());
  await c.addInitScript(() => { localStorage.setItem("drex-guest", "Test"); });
  const p = await c.newPage(); p.on("pageerror", e => errs.push(e.message)); const shot = async k => out && p.screenshot({ path: path.join(out, k + ".png") });
  await p.goto(U); await wait(2500);
  const game = async name => { await p.evaluate(() => Phone.isOpen() || Phone.open()); await p.evaluate(() => Phone.openApp("arcade")); await wait(500); await p.fill("#arcS", name); await wait(300); await p.evaluate(nm => [...document.querySelectorAll("#phScr .arcg")].find(x => (x.querySelector("b") || x).textContent.trim() === nm).click(), name); await wait(700); if (await p.$(".arcinfo [data-a=play]")) await p.click(".arcinfo [data-a=play]"); await wait(1800); };
  const txt = s => p.evaluate(s => (document.querySelector(s) || {}).textContent || "", s), has = s => p.evaluate(s => { const e = document.querySelector(s); return !!e && getComputedStyle(e).display !== "none"; }, s);
  await game("Blocks"); ok("tab is there in a game", await has("#gtab")); await shot("1-tab");
  const fr = () => p.frames().find(f => /games\/blocks/.test(f.url()));
  await p.evaluate(() => localStorage.setItem("drex-arcade-blocks", "50")); await fr().evaluate(() => 0);
  await p.click("#gtab"); ok("how to play comes from the game", /Drag to move, tap to turn/.test(await txt("#gpan"))); await shot("2-panel"); await p.click("#gpan .gx"); ok("panel closes", !(await has("#gpan")));
  await p.evaluate(() => { const f = document.querySelector("#phScr iframe"); const m = d => dispatchEvent(new MessageEvent("message", { data: { drexPlay: { g: "blocks", ...d } }, source: f.contentWindow, origin: location.origin })); m({ start: 1, best: 50 }); m({ s: 60, best: 50 }); });
  await wait(300); ok("says when you beat your best", /best ever. The old one was 50/.test(await txt("#gcard"))); await shot("3-best"); await wait(6500); ok("news goes away by itself", !(await has("#gcard")));
  // the real game sends its score
  await p.evaluate(() => { window.got = []; addEventListener("message", e => e.data && e.data.drexPlay && got.push(e.data.drexPlay)); }); await fr().click("#aGo"); for (let i = 0; i < 6; i++) { await fr().evaluate(() => dispatchEvent(new KeyboardEvent("keydown", { key: " " }))); await wait(150); } await wait(700);
  ok("the real game reports start and score", await p.evaluate(() => got.some(g => g.start) && got.some(g => !g.start && g.s > 0)));
  await p.evaluate(() => { document.querySelector("#gcard .gx")?.click(); window.ans = []; Over.ask({ from: "Titan", text: "Your job is ready to check: a night mode. It isn't live yet.", acts: [{ t: "Check it", go: () => ans.push("check") }, { t: "After the game" }] }); }); await wait(500);
  ok("a question has buttons", (await txt("#gcard .ga")) === "Check itAfter the game"); await shot("4-question"); ok("the game can still be touched under it", await p.evaluate(() => document.elementFromPoint(195, 600).tagName === "IFRAME"));
  await wait(12600); ok("no answer: folds into the tab with a number", !(await has("#gcard")) && await txt("#gtab span") === "1"); await shot("5-folded");
  await p.click("#gtab"); await wait(250); await shot("6-waiting"); await p.click("#gpan .ga button.main"); ok("answer works from the panel", await p.evaluate(() => ans[0] === "check") && await txt("#gtab span") === ""); await p.click("#gpan .gx");
  ok("the keys go back to the game", await p.evaluate(() => document.activeElement.tagName === "IFRAME"));
  // a friend
  await p.evaluate(() => { window.sent = []; Cloud.sb = { from: () => ({ insert: m => { sent.push(m); return Promise.resolve({ error: null }); }, select: () => ({}) }), rpc: () => Promise.resolve({}) }; Over.message({ id: 1, sender: "u1", body: "are you <b>coming</b> tonight?" }, "mia"); }); await wait(500);
  ok("a message shows as plain text", /are you <b>coming<\/b> tonight/.test(await txt("#gcard"))); await shot("7-message");
  // planner
  await p.evaluate(() => { document.querySelector("#gcard .gx").click(); const d = new Date(), z = v => String(v).padStart(2, "0"); localStorage.setItem("drex-plan", JSON.stringify({ tasks: [{ i: "a", t: "Maths homework", d: `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`, tm: z(d.getHours()) + ":" + z(d.getMinutes()), r: 1 }] })); }); await wait(11000);
  ok("a reminder is a card, not a full window", /Maths homework/.test(await txt("#gcard")) && !(await has(".phring"))); await shot("8-planner"); await p.click("#gcard button.main"); ok("Done ticks it", await p.evaluate(() => !!JSON.parse(localStorage.getItem("drex-plan")).tasks[0].done));
  // Claude's agents, owner only
  says = { list: [{ id: "t1", agent: "Games", kind: "asks", at: Date.now() }, { id: "t2", agent: "<img>", kind: "asks", at: Date.now() }] };
  await wait(6000); ok("not for anybody but the owner", !/Claude/.test(await txt("#gcard")));
  await p.evaluate(() => { Cloud.isOwner = () => true; window.open = u => { window.went = u; }; }); await p.waitForSelector("#gcard", { timeout: 8000 }); ok("Claude's question shows for the owner", /Games has a question/.test(await txt("#gcard"))); await shot("9-claude");
  await p.click("#gcard .ga button:nth-child(2)"); await wait(600); ok("only once, and bad names are dropped", !(await has("#gcard")));
  await p.goBack(); await wait(1200); ok("closing the game takes the overlay away", !(await has("#gtab")) && !(await p.evaluate(() => document.documentElement.classList.contains("gplay"))));
  await p.waitForSelector("#gcard", { timeout: 7000 }); ok("after the game the question comes back", /Games has a question/.test(await txt("#gcard"))); await wait(13000); ok("and stays until it's answered", await has("#gcard")); await shot("10-after"); await p.click("#gcard .ga button.main"); ok("Open Control opens the page", /claude.ai\/artifact/.test(await p.evaluate(() => window.went || "")));
  // reminder unanswered when the game closes: rings again
  await game("Stack"); await p.evaluate(() => { const d = new Date(), z = v => String(v).padStart(2, "0"); localStorage.setItem("drex-plan", JSON.stringify({ tasks: [{ i: "b", t: "Call gran", d: `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`, tm: z(d.getHours()) + ":" + z(d.getMinutes()), r: 1 }] })); }); await p.waitForFunction(() => /Call gran/.test((document.querySelector("#gcard") || {}).textContent || ""), null, { timeout: 12000 });
  await p.goBack(); await p.waitForSelector(".phring", { timeout: 14000 }); ok("an unanswered reminder rings again after the game", /Call gran/.test(await txt(".phring"))); await p.click(".phring [data-r=ok]");
  // apps have no overlay, Off means off
  await p.evaluate(() => Phone.openApp("plan")); await wait(1200); ok("no tab in the planner", !(await has("#gtab"))); await p.evaluate(() => localStorage.setItem("drex-phone-over", '"off"')); await game("Stack"); ok("Off: no tab", !(await has("#gtab")));
  await p.evaluate(() => Phone.openApp("gear")); await wait(500); ok("switch in Settings", /Overlay in games\s*Off/.test(await txt("#phOver"))); await p.click("#phOver"); ok("switch turns it back on", await p.evaluate(() => localStorage.getItem("drex-phone-over") === '"all"'));
  // sideways
  await p.setViewportSize({ width: 844, height: 390 }); await game("DREX Touge"); await p.click("#gtab"); await wait(400); ok("sideways the panel fits", await p.evaluate(() => { const r = document.querySelector("#gpan").getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1; })); await shot("11-sideways");
  ok("no page errors", !errs.length); errs.length && console.log([...new Set(errs)].slice(0, 6)); console.log(`${n - bad} of ${n}`); await b.close(); srv.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });

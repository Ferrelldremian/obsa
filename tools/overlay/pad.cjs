// node tools/overlay/pad.cjs [folder for pictures]   Answering the game overlay with a pretend controller, in DREX Touge, Snow Rally and a game without controller support
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, "../.."), out = process.argv[2];
const TY = { html: "text/html", js: "text/javascript", css: "text/css", json: "application/json", webp: "image/webp", png: "image/png", webmanifest: "application/json", svg: "image/svg+xml" };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; fs.readFile(path.join(ROOT, p), (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": TY[p.split(".").pop()] || "application/octet-stream" }); r.end(d); }); });
const wait = ms => new Promise(r => setTimeout(r, ms)); let bad = 0, n = 0; const ok = (name, v) => { n++; if (!v) bad++; console.log((v ? "ok   " : "FAIL ") + name); };
const XBOX = "Xbox 360 Controller (XInput STANDARD GAMEPAD)", PS5 = "DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)", G29 = "G29 Driving Force Racing Wheel (Vendor: 046d Product: c24f)";
(async () => {
  await new Promise(r => srv.listen(0, r)); const U = `http://localhost:${srv.address().port}/`, b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] }), errs = [];
  const c = await b.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, serviceWorkers: "block" });
  await c.route(u => !u.href.startsWith(U), r => r.abort());
  await c.addInitScript(() => { try { localStorage.setItem("drex-guest", "Test"); } catch (e) {} const T = () => { let w = window; while (w.parent !== w) w = w.parent; return w; }; navigator.getGamepads = () => { const P = T().PAD, only = T().ONLYFRAME; return P && !(only && window === T()) ? [{ ...P, connected: true, axes: [...P.axes], buttons: P.b.map(v => ({ pressed: !!v, value: +!!v, touched: !!v })) }, null] : [null]; }; });
  const p = await c.newPage(); p.on("pageerror", e => errs.push(e.message)); const shot = async k => out && p.screenshot({ path: path.join(out, k + ".png") });
  await p.goto(U); await wait(2500);
  const plug = (id, std = true) => p.evaluate(([id, std]) => { window.PAD = id && { id, index: 0, mapping: std ? "standard" : "", axes: std ? [0, 0, 0, 0] : [0, 1, 1, 0, 0, 1, 0, 0, 0, 1.2857], b: Array(std ? 17 : 25).fill(0) }; }, [id, std]);
  // it waits for real frames, because a 3D game is slow on a computer without a graphics card
  const frames = k => p.evaluate(k => new Promise(r => { const f = () => k-- ? requestAnimationFrame(f) : r(); f(); }), k);
  const tap = async (i, ms = 90) => { await p.evaluate(i => { PAD.b[i] = 1; }, i); await frames(2); await wait(ms); await p.evaluate(i => { PAD.b[i] = 0; }, i); await frames(3); await wait(60); };
  const game = async name => { await p.evaluate(() => Phone.isOpen() || Phone.open()); await p.evaluate(() => Phone.openApp("arcade")); await wait(500); await p.fill("#arcS", name); await wait(300); await p.evaluate(nm => [...document.querySelectorAll("#phScr .arcg")].find(x => (x.querySelector("b") || x).textContent.trim() === nm).click(), name); await wait(700); if (await p.$(".arcinfo [data-a=play]")) await p.click(".arcinfo [data-a=play]"); await wait(1800); };
  const txt = s => p.evaluate(s => (document.querySelector(s) || {}).textContent || "", s), has = s => p.evaluate(s => !!document.querySelector(s), s), mark = () => p.evaluate(() => { const e = document.querySelector(".psel"); return e ? e.dataset.pad + "|" + e.textContent : ""; }), ans = () => p.evaluate(() => (window.ans || []).join());
  const ask = (t = "Put the night mode live?") => p.evaluate(t => { window.ans = []; Over.ask({ from: "Titan", text: t, acts: ["Yes", "In 10 minutes", "No"].map(t => ({ t, go: () => ans.push(t) })) }); }, t);

  await game("Blocks"); await ask(); await wait(900); ok("no controller: no mark and no extra words", !(await mark()) && !(await has(".gh"))); await p.click("#gcard .ga button");
  await plug(XBOX); await wait(1100); ok("the first time it says which button", /Press View to open this overlay/.test(await txt("#gcard"))); await shot("pad-1-first"); await tap(8); ok("a press closes news", !(await has("#gcard"))); await wait(500);
  await ask(); await wait(600); ok("the answer is marked with the button's name", (await mark()) === "View|Yes"); ok("and it says how to choose", /D-pad: choose. Hold View: later/.test(await txt(".gh"))); await shot("pad-2-question");
  await tap(0); await tap(7); ok("the game's buttons answer nothing", (await ans()) === "" && await has("#gcard")); await tap(8); ok("a press gives the marked answer", (await ans()) === "Yes" && !(await has("#gcard"))); await wait(500);
  await ask(); await wait(500); await tap(15); await tap(15); ok("the D-pad moves the mark", (await mark()) === "View|No"); await tap(14); await tap(8); ok("and the press gives that answer", (await ans()) === "In 10 minutes"); await wait(500);
  await p.evaluate(() => { PAD.b[8] = 1; }); await wait(100); await ask(); await wait(150); await p.evaluate(() => { PAD.b[8] = 0; }); await wait(200); ok("a press from before the question came answers nothing", (await ans()) === "" && await has("#gcard"));
  await tap(8, 800); ok("holding: later, it waits in the tab", !(await has("#gcard")) && (await ans()) === "" && await txt("#gtab span") === "1");
  await wait(500); await tap(8); ok("a press opens the panel with the question marked", await has("#gpan") && (await mark()) === "View|Yes"); await wait(400); await shot("pad-3-panel");
  await tap(13); await p.evaluate(() => Over.ask({ from: "Mia", text: "Are you coming?", acts: [{ t: "Yes" }, { t: "No" }] })); await wait(450); ok("a new question doesn't move the mark", (await mark()) === "View|In 10 minutes"); await tap(8); ok("answered from the panel", (await ans()) === "In 10 minutes"); await wait(300); await tap(8); ok("then the next question", await txt("#gtab span") === ""); await wait(300); ok("nothing left: the mark is on close", /✕/.test(await mark())); await tap(8); ok("a press closes the panel", !(await has("#gpan")));
  // another button
  const learn = () => p.evaluate(() => [...document.querySelectorAll("#gpan button")].find(b => b.textContent === "Use another button").click());
  await wait(500); await tap(8); await learn(); await tap(12); ok("the D-pad can't be the button", /The D-pad moves the mark/.test(await txt("#gpan"))); await tap(3); ok("another button can", /Y opens this/.test(await txt("#gpan"))); await tap(3, 800); ok("holding closes the panel", !(await has("#gpan")));
  await ask(); await wait(500); ok("the new name is on the answer", (await mark()) === "Y|Yes"); await tap(8); ok("the old button does nothing now", (await ans()) === ""); await tap(3); ok("the new one answers", (await ans()) === "Yes"); await p.goBack(); await wait(900);

  // Touge: Y is the camera there, so the overlay goes back to a free button by itself
  await plug(PS5); await game("DREX Touge"); await wait(2500); await ask(); await wait(900); ok("Touge uses that button: a free one is taken, with its PlayStation name", (await mark()) === "Create|Yes"); await shot("pad-4-touge");
  await tap(3, 250); ok("Touge's own button doesn't answer", (await ans()) === ""); await tap(8, 250); ok("Create answers in Touge", (await ans()) === "Yes"); await wait(500);
  await tap(8, 250); await learn(); await tap(7, 250); ok("it says when Touge needs a button", /DREX Touge uses R2/.test(await txt("#gpan"))); await tap(11, 250); ok("R3 is free", /R3 opens this/.test(await txt("#gpan"))); await p.evaluate(() => document.querySelector("#gpan .gx").click());
  const src = fs.readFileSync(path.join(ROOT, "games/touge/main.js"), "utf8"), used = new Set([...src.matchAll(/(?:\bB|edge)\((\d+)/g)].map(m => +m[1])); ok("Touge's code still doesn't use 8, 10 or 11", ![8, 10, 11].some(i => used.has(i)));
  const rs = fs.readFileSync(path.join(ROOT, "games/rally.html"), "utf8").match(/const B=\(\)=>.*/)[0]; ok("nor does Snow Rally's", !/\b(8|10|11)\b/.test(rs)); await p.goBack(); await wait(900);

  // Snow Rally with a wheel: a browser that gives the controller only to the game's frame
  await p.evaluate(() => { localStorage.setItem("drex-over-pad", "14"); window.ONLYFRAME = true; }); await plug(G29, false); await game("DREX Snow Rally"); await wait(2500); await ask(); await wait(900); ok("G29: the gear stick is left alone, Share answers", (await mark()) === "Share|Yes"); await shot("pad-5-rally");
  await p.evaluate(() => { PAD.axes[9] = -1 + 2 * 2 / 7; }); await frames(3); await p.evaluate(() => { PAD.axes[9] = 1.2857; }); await frames(3); ok("the wheel's D-pad moves the mark", (await mark()) === "Share|In 10 minutes"); await tap(8, 250); ok("Share answers", (await ans()) === "In 10 minutes"); await wait(500);
  // Open Control needs a real touch in some browsers
  await p.evaluate(() => { window.went = ""; window.open = u => { window.went = u; }; window.ACT = false; Object.defineProperty(navigator, "userActivation", { get: () => ({ isActive: window.ACT }) }); Over._t.claude({ id: "x1", agent: "Games", kind: "asks", at: 1 }); }); await wait(700); await tap(8, 250); ok("a page the browser won't open: it says so, and the question stays", /Tap the button/.test(await txt("#gcard")) && !(await p.evaluate(() => went)));
  await p.evaluate(() => { window.ACT = true; }); await wait(400); await tap(8, 250); ok("where it may, Control opens", /claude.ai/.test(await p.evaluate(() => went)));
  await ask(); await wait(500); await plug(""); await wait(1000); ok("controller unplugged: the marks go away", !(await mark()) && !(await has(".gh")) && await has("#gcard"));
  await p.goBack(); await wait(900); ok("game closed: the overlay is gone", !(await has("#gtab")));
  ok("no page errors", !errs.length); errs.length && console.log([...new Set(errs)].slice(0, 6)); console.log(`${n - bad} of ${n}`); await b.close(); srv.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });

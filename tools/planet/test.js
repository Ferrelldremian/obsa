// the same word must always give the same planet
const fs = require("fs"), s = fs.readFileSync(__dirname + "/../../games/planet.html", "utf8");
const code = s.slice(s.lastIndexOf("<script>\n{") + 10, s.indexOf("/* ---------- views"));
const WANT = { canyon: 1717427549, drex: -324094489 };
new Function("done", "document", "words", code + `;(async()=>{for(const q of words){const w=terrain(q),g=geology(q,w),h=await history(q,w,async()=>{});let x=0;for(const v of h.snap[100])x=Math.imul(x,31)+v|0;for(const v of g.ores)x=Math.imul(x,31)+v.c|0;done(q,x)}})()`)(
  (q, x) => { const ok = x === WANT[q]; console.log(ok ? "ok  " : "FAIL", q, x); if (!ok) process.exitCode = 1; }, { getElementById() {} }, Object.keys(WANT));

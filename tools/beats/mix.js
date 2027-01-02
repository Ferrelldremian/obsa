// Measures the mix of every ready song, because nobody here can listen: node tools/beats/mix.js [song numbers] [--full] [--wav folder]. Without --full only the loop is measured
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path"), root = path.join(__dirname, "../..");
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split("?")[0]); if (q.url === "/x") { r.writeHead(200, { "content-type": "text/html" }); return r.end('<script src="/games/beats/synth.js"></script><script src="/games/beats/songs.js"></script><script src="/games/beats/engine.js"></script>'); } if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": "text/javascript" }); r.end(fs.readFileSync(f)); });
const wi = process.argv.indexOf("--wav"), full = wi > 0 || process.argv.includes("--full"), out = wi > 0 ? process.argv[wi + 1] : "", pick = process.argv.slice(2, wi > 0 ? wi : undefined).map(Number).filter(x => x >= 0);
(async () => {
  await new Promise(r => srv.listen(0, r)); const b = await chromium.launch(), p = await b.newPage(); p.on("pageerror", e => console.log("ERROR", e.message)); p.on("console", m => console.log(m.text())); await p.goto(`http://localhost:${srv.address().port}/x`);
  const n = await p.evaluate(() => SG.READY.length);
  console.log("song".padEnd(24), "secs  made  peak  loud  crest | share of the sound in %: <60 60-150 150-500 .5-2k 2-6k 6k+ | wide | each track alone, dB under the whole loop");
  for (let k = 0; k < n; k++) { if (pick.length && !pick.includes(k)) continue;
    const r = await p.evaluate(async ([k, w, full]) => {
      const o = SG.clone(SG.READY[k]), t0 = performance.now(), B = await (full ? BE.render(o) : BE.render(o, "loop", 4)), took = performance.now() - t0, L = B.getChannelData(0), R = B.getChannelData(1); let pk = 0, bad = 0, clip = 0; for (const c of [L, R]) for (const x of c) { const a = Math.abs(x); if (a > pk) pk = a; if (!isFinite(x)) bad++; if (a > .938) clip++; }
      const st = async (song, bars) => { const B = await BE.render(song, "loop", bars), L = B.getChannelData(0), R = B.getChannelData(1); let e = 0, s = 0; for (let i = 0; i < L.length; i++) { e += L[i] * L[i] + R[i] * R[i]; s += (L[i] - R[i]) ** 2; } return [B, 10 * Math.log10(e / L.length / 2 + 1e-12), s / (2 * e + 1e-12)]; };
      const [l, loud, wide] = await st(o, 4); let lp = 0; for (const x of l.getChannelData(0)) lp = Math.max(lp, Math.abs(x));
      const each = []; for (let t = 0; t < 5; t++) { const q = SG.clone(o); q.now = "-----".split("").map((c, i) => i === t ? "A" : c).join(""); each.push(((await st(q, 4))[1] - loud).toFixed(0)); }
      const edges = [20, 60, 150, 500, 2000, 6000, 18000], pow = []; for (let i = 0; i < 6; i++) { const c = new OfflineAudioContext(1, l.length, l.sampleRate), s = c.createBufferSource(); s.buffer = l; let nd = s; for (let q = 0; q < 2; q++) { const h = c.createBiquadFilter(); h.type = "highpass"; h.frequency.value = edges[i]; const w = c.createBiquadFilter(); w.type = "lowpass"; w.frequency.value = edges[i + 1]; nd.connect(h); h.connect(w); nd = w; } nd.connect(c.destination); s.start(); const d = (await c.startRendering()).getChannelData(0); let e = 0; for (const x of d) e += x * x; pow.push(e); }
      const sum = pow.reduce((a, b) => a + b, 0); let wav = ""; if (w) { const u = new Uint8Array(BE.wav(B)); for (let i = 0; i < u.length; i += 32768) wav += String.fromCharCode(...u.subarray(i, i + 32768)); wav = btoa(wav); }
      return { n: o.n, d: B.duration, took, pk, loud, crest: 20 * Math.log10(lp) - loud, pow: pow.map(x => (x / sum * 100).toFixed(0)), wide, each, bad, clip, wav };
    }, [k, !!out, full]);
    if (out) fs.writeFileSync(path.join(out, r.n.replace(/[^a-z0-9 ]/gi, "") + ".wav"), Buffer.from(r.wav, "base64"));
    console.log(String(k).padStart(2), r.n.padEnd(21), r.d.toFixed(0).padStart(4), (r.took / 1000).toFixed(1).padStart(5), r.pk.toFixed(2).padStart(5), r.loud.toFixed(1).padStart(6), r.crest.toFixed(1).padStart(5), "|", r.pow.map(x => x.padStart(3)).join(" "), "|", r.wide.toFixed(2), "|", r.each.map(x => x.padStart(4)).join(""), r.bad ? "NOT A NUMBER " + r.bad : "", r.clip ? "ceiling " + r.clip : ""); }
  await b.close(); srv.close();
})().catch(e => { console.log("STOPPED", e.message.slice(0, 800)); process.exit(1); });

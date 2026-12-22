"use strict";
// Titan's own voices: the same on every phone. Speech is made in vendor/voice/worker.js; this file plays it, with the voice types (deep, robot, radio, hall).
const TitanVoice = (() => {
  const V = (id, sid, n, d, p = "people") => ({ id, sid, n, d, p });
  // two sets: "human" (Supertonic 2: natural, bigger download) and "people" (the classic ones: smaller, more robotic, more accents)
  const VOICES = [
    V("james", 6, "James", "Deep, calm man. Titan's main voice", "human"), V("robert", 7, "Robert", "Polished, confident man", "human"), V("daniel", 9, "Daniel", "Warm, relaxed man", "human"), V("alex", 5, "Alex", "Lively man", "human"),
    V("sam", 8, "Sam", "Soft, young man", "human"), V("sarah", 0, "Sarah", "Calm, steady woman", "human"), V("jessica", 2, "Jessica", "Clear, professional woman", "human"), V("olivia", 3, "Olivia", "Crisp, confident woman", "human"),
    V("winston", 76, "Winston", "Deep, calm British man"), V("george", 10, "George", "Smooth British man"), V("harry", 104, "Harry", "Low, steady British man"), V("grace", 90, "Grace", "British woman"),
    V("callum", 79, "Callum", "Scottish man"), V("sean", 97, "Sean", "Irish man"), V("max", 38, "Max", "American man"), V("ava", 68, "Ava", "American woman"), V("priya", 87, "Priya", "Indian woman"), V("arjun", 92, "Arjun", "Indian man"), V("jack", 71, "Jack", "Australian man"),
  ];
  const of = id => VOICES.find(v => v.id === id) || VOICES[0], PROBE = { human: "h-letters.bin", people: "people.onnx" };
  const TYPES = [["clean", "Natural"], ["butler", "Butler"], ["deep", "Deep"], ["robot", "Robot"], ["radio", "Radio"], ["hall", "Big hall"]];
  const RATE = { deep: .84, robot: .94, butler: .97 };
  const ok = typeof WebAssembly === "object" && typeof Worker !== "undefined" && !!(window.AudioContext || window.webkitAudioContext) && "caches" in window;
  let w = null, ctx = null, an = null, buf = null, job = null, srcs = [], ready = "", waits = [], onload = null, seq = 0;
  const base = new URL("vendor/voice/", document.baseURI).href;
  function audio() { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); an = ctx.createAnalyser(); an.fftSize = 512; buf = new Uint8Array(an.fftSize); const lim = ctx.createDynamicsCompressor(), g = ctx.createGain(); g.gain.value = .88; lim.threshold.value = -4; lim.knee.value = 4; lim.ratio.value = 14; lim.attack.value = .002; lim.release.value = .12; an.connect(g); g.connect(lim); lim.connect(ctx.destination); } if (ctx.state !== "running") ctx.resume().catch(() => {}); return ctx; }
  function worker() {
    if (w) return w; w = new Worker(base + "worker.js?v=2", { type: "module" });
    w.onmessage = ({ data: d }) => {
      if (d.t === "load") onload && onload(d.p);
      else if (d.t === "ready") { ready = d.v; settle(d.v, true); }
      else if (d.t === "part" && job && d.id === job.id) { ready = job.v; const b = ctx.createBuffer(1, d.a.length, d.rate); b.copyToChannel(d.a, 0); play(b, job.type, d.last, job); }
      else if (d.t === "fail") { settle(d.v, false, d.e); if (job && d.id === job.id) { const j = job; job = null; j.fail(d.e); } }
    };
    w.onerror = e => { const x = w; w = null; try { x.terminate(); } catch (er) {} waits.splice(0).forEach(q => q.r(false)); if (job) { const j = job; job = null; j.fail(e.message || "worker"); } };
    return w;
  }
  const settle = (v, good) => { waits = waits.filter(q => { if (q.v !== v) return true; q.r(good); return false; }); };
  let hallIR = null;
  function chain(type) {   // the sound of each voice type; returns where to plug the speech in
    const c = ctx, F = (k, f, q, g) => { const x = c.createBiquadFilter(); x.type = k; x.frequency.value = f; if (q) x.Q.value = q; if (g) x.gain.value = g; return x; }, G = v => { const x = c.createGain(); x.gain.value = v; return x; }, line = (...a) => { a.reduce((p, q) => (p.connect(q), q)); return a[0]; };
    if (type === "butler") { const i = G(1), d = c.createDelay(.1), e = G(.13); d.delayTime.value = .021; line(i, F("lowshelf", 180, 0, 3), F("highshelf", 5200, 0, 2.5), an); line(i, d, F("lowpass", 3200), e, an); return i; }
    if (type === "deep") return line(F("lowshelf", 160, 0, 6), F("highshelf", 6000, 0, 2), G(.85), an);
    if (type === "robot") { const i = G(1), ring = G(0), o = c.createOscillator(), dry = G(.45), d = c.createDelay(.05), fb = G(.55), out = G(.8); o.frequency.value = 52; o.connect(ring.gain); o.start(); srcs.push(o); i.connect(ring); line(ring, G(.9), out); line(i, dry, out); d.delayTime.value = .0095; out.connect(d); d.connect(fb); fb.connect(d); line(d, G(.5), an); out.connect(an); return i; }
    if (type === "radio") { const s = c.createWaveShaper(), k = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 128 - 1; k[i] = Math.tanh(x * 3.2) * .8; } s.curve = k; return line(F("highpass", 420), F("lowpass", 2900), F("peaking", 1500, 1, 6), s, G(.7), an); }
    if (type === "hall") { const i = G(1), v = c.createConvolver(); if (!hallIR) { const n = ctx.sampleRate * 1.8 | 0; hallIR = ctx.createBuffer(2, n, ctx.sampleRate); for (let ch = 0; ch < 2; ch++) { const a = hallIR.getChannelData(ch); for (let j = 0; j < n; j++) a[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / n, 3.2); } } v.buffer = hallIR; line(i, G(.8), an); line(i, v, G(.42), an); return i; }
    return line(G(1), an);
  }
  function play(b, type, last, j) {
    const s = ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = RATE[type] || 1; if (!j.into) j.into = chain(type); s.connect(j.into);
    const t = Math.max(ctx.currentTime + .03, j.next || 0); s.start(t); j.next = t + b.duration / s.playbackRate.value + .1; srcs.push(s);
    if (!j.started) { j.started = true; j.start && j.start(); }
    if (last) { const n = seq; j.end = setTimeout(() => { if (n === seq && job === j) { job = null; j.done(); } }, (j.next - ctx.currentTime) * 1000 + 60); }
  }
  function stop() { seq++; if (job) { clearTimeout(job.end); if (w) w.postMessage({ t: "stop", id: 0 }); job = null; } srcs.splice(0).forEach(s => { try { s.stop(); } catch (e) {} }); }
  const slowOf = (type, speed) => ({ slow: 1.18, normal: 1, fast: .82 }[speed] || 1) * (RATE[type] || 1);   // a deeper voice plays slower, so it's made faster to keep the pace
  return {
    ok, VOICES, TYPES, stop, unlock: () => { if (ok) audio(); },
    has: async set => { try { const c = await caches.open("drex-voice-1"); return !!(await c.match(base + PROBE[set])); } catch (e) { return false; } },
    // download (first time) and wake up a voice
    use: (set, prog) => new Promise(r => { if (!ok) return r(false); onload = prog || null; if (ready === set && w) return r(true); waits.push({ v: set, r }); worker().postMessage({ t: "use", v: set }); }),
    setOf: id => of(id).p,
    say(parts, v, type, speed, { start, done, fail }) { stop(); audio(); const o = of(v); job = { id: ++seq, v: o.p, type, start, done, fail }; worker().postMessage({ t: "say", id: seq, v: o.p, sid: o.sid, parts, slow: slowOf(type, speed) }); },
    // a short recording of each voice, so you can listen before downloading them
    async sample(v, type) { stop(); audio(); const n = seq, r = await fetch(`${base}${v}.mp3`), a = await r.arrayBuffer(), b = await new Promise((y, z) => ctx.decodeAudioData(a, y, z)); if (n !== seq) return 0; const j = job = { id: ++seq, done() {} }; play(b, type, true, j); return b.duration * 1000; },
    level() { if (!an || !job) return 0; an.getByteTimeDomainData(buf); let s = 0; for (const x of buf) s += (x - 128) ** 2; return Math.min(1, Math.sqrt(s / buf.length) / 34); },
    _ctx: () => ({ ctx, an }),
  };
})();

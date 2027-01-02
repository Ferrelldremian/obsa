// Beats: turns a song into sound. The same code plays live and makes the sound file, so they are always the same.
(() => {
  const db = x => 10 ** (x / 20), { S, MOODS, VO, DIG, BASS } = SG, mod = (a, b) => ((a % b) + b) % b;
  const scale = (o, deg) => { const s = MOODS[o.m].s; return s[mod(deg, 7)] + 12 * Math.floor(deg / 7); };
  const fold = (m, lo) => lo + mod(m - lo, 12);
  const TON = o => 60 + o.key - (o.key > 6 ? 12 : 0);   // the home note of the tune
  const chord = (o, deg, lo = 54) => { const c = S[o.st].ch, k = c === 7 ? [0, 2, 4, 6] : c === 9 ? [0, 2, 4, 1] : [0, 2, 4]; return [...new Set(k.map(x => fold(60 + o.key + scale(o, deg + x), lo)))].sort((a, b) => a - b); };
  const bassNote = (o, deg, row) => { const r = fold(36 + o.key + scale(o, deg), 29); return r + scale(o, deg + row) - scale(o, deg); };
  const tuneNote = (o, row) => TON(o) + S[o.st].oc + scale(o, row);
  const extraNote = (o, deg, row) => { const r = fold(60 + o.key + scale(o, deg), 67); return r + scale(o, deg + [0, 2, 4, 7, 9, 11][row]) - scale(o, deg); };
  // the notes of one bar of one loop: [step, how long, [pitches], tied to the one before?]
  function notes(o, t, l, bar) {
    const L = o.L[t][l]; if (!L) return []; const b = L[bar % L.length], deg = o.pr[bar % o.pr.length], out = []; let prev = -9;
    for (let i = 0; i < 16; i++) { const c = b[i]; if (c === "." || c === "-") continue; let n = 1; while (i + n < 16 && b[i + n] === "-") n++;
      const row = DIG.indexOf(c), ps = t === 2 ? chord(o, deg) : t === 1 ? [bassNote(o, deg, row)] : t === 3 ? [tuneNote(o, row)] : [extraNote(o, deg, row)];
      out.push([i, n, ps, prev === i]); prev = i + n; }
    return out;
  }
  // ---------- the store of finished notes ----------
  const store = new Map(), AC = window.AudioContext || window.webkitAudioContext, OC = window.OfflineAudioContext || window.webkitOfflineAudioContext; let mk;
  const toBuf = chs => { mk = mk || new OC(1, 1, BS.SR); const b = mk.createBuffer(chs.length, chs[0].length, BS.SR); chs.forEach((c, i) => b.copyToChannel ? b.copyToChannel(c, i) : b.getChannelData(i).set(c)); return b; };
  const get = (k, f) => { let b = store.get(k); if (!b) store.set(k, b = toBuf(f())); return b; };
  const noteBuf = (i, m) => get(i + ":" + m, () => BS.note(i, m)), drumBuf = (k, v) => get("d:" + k + v, () => BS.drum(k, v)), fxBuf = k => get("f:" + k, () => BS.fx[k]());
  const roomBuf = o => { const [s, d] = S[o.st].room; return get(`r:${s}:${d}`, () => BS.fx.room(s, d)); };
  function needs(o) { const n = new Map(); for (const v of VO) n.set("d:" + o.kit + v, () => drumBuf(o.kit, v)); for (const k of ["crash", "boom", "rise"]) n.set("f:" + k, () => fxBuf(k)); if (S[o.st].dust) n.set("f:dust", () => fxBuf("dust")); const r = S[o.st].room; n.set(`r:${r[0]}:${r[1]}`, () => roomBuf(o));
    for (let t = 1; t < 5; t++) for (let l = 0; l < 3; l++) for (let b = 0; b < 4; b++) for (const [, , ps] of notes(o, t, l, b)) for (const p of ps) n.set(o.i[t - 1] + ":" + p, () => noteBuf(o.i[t - 1], p)); for (const p of chord(o, 0)) n.set(o.i[1] + ":" + p, () => noteBuf(o.i[1], p)); const e = [o.i[0], bassNote(o, 0, 0)]; n.set(e.join(":"), () => noteBuf(...e)); return n; }
  // work out all sounds of a song without freezing the screen. Sounds the song doesn't use are thrown away
  async function prep(o, on) { const n = needs(o); for (const k of store.keys()) if (!n.has(k) && /^(?!f:|r:)/.test(k) && store.size > 90) store.delete(k); const todo = [...n].filter(([k]) => !store.has(k)); let t = performance.now(); for (let i = 0; i < todo.length; i++) { todo[i][1](); if (performance.now() - t > 24) { on && on((i + 1) / todo.length); await new Promise(r => setTimeout(r)); t = performance.now(); } } }

  // ---------- one mixing desk ----------
  const hush = (g, t, r) => g.gain.setTargetAtTime(0, t, r);
  class Desk {
    constructor(ctx, o) {
      this.c = ctx; this.o = o; const s = S[o.st], G = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; }, F = (type, f, q, to) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
      this.out = G(.92, ctx.destination);
      // the end of the chain: glue, then a soft ceiling so that it never crackles
      const n = 2048, cv = new Float32Array(n), dr = s.grit ? 1.5 : 1.15; for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; cv[i] = Math.tanh(x * dr * 1.25) / Math.tanh(dr * 1.25) * .94; }
      const sh = ctx.createWaveShaper(); sh.curve = cv; try { sh.oversample = "2x"; } catch (e) {} sh.connect(this.out);
      const co = ctx.createDynamicsCompressor(); co.threshold.value = -15; co.ratio.value = 2.6; co.attack.value = .012; co.release.value = .16; co.knee.value = 9; co.connect(sh);
      const air = ctx.createBiquadFilter(), low = ctx.createBiquadFilter(); air.type = "highshelf"; air.frequency.value = 4200; air.gain.value = s.air == null ? 4 : s.air; low.type = "lowshelf"; low.frequency.value = 72; low.gain.value = -5; air.connect(low); low.connect(co);
      this.main = G(db(s.gain == null ? -3 : s.gain), F("highpass", 35, .75, air)); this.hp = F("highpass", 18, .6, this.main); this.lp = F("lowpass", 20000, .6, this.hp); this.duck = G(1, this.lp); this.tone = s.lp ? F("lowpass", s.lp, .5, this.duck) : this.duck;
      this.room = ctx.createConvolver(); this.room.normalize = true; this.room.buffer = roomBuf(o); this.room.connect(G(1.5, this.tone));
      const st = 60 / o.bpm / 4; this.dl = ctx.createDelay(2); this.dl.delayTime.value = Math.min(1.9, st * 3); const fb = G(.36), dlp = F("lowpass", 3000, .5, fb); F("highpass", 320, .5, dlp); this.dl.connect(dlp); fb.connect(this.dl);
      // the echo jumps from left to right, and chords and extras are spread out a little
      const P = (v, to) => { if (!ctx.createStereoPanner) return to; const p = ctx.createStereoPanner(); p.pan.value = v; p.connect(to); return p; }, D = (sec, to) => { const d = ctx.createDelay(.5); d.delayTime.value = sec; d.connect(to); return d; };
      const d2 = ctx.createDelay(2); d2.delayTime.value = Math.min(1.9, st * 3); this.dl.connect(G(.8, P(-.75, this.tone))); dlp.connect(d2); d2.connect(G(.5, P(.75, this.tone)));
      this.tr = [0, 1, 2, 3, 4].map(t => { const g = G(1, t ? t === 1 ? this.duck : this.tone : this.main); if (s.rv[t]) g.connect(G(s.rv[t], this.room)); if (s.dl[t]) g.connect(G(s.dl[t], this.dl)); return g; });
      for (const [t, v] of [[2, .5], [3, .2], [4, .6]]) { this.tr[t].connect(D(.013, G(v, P(-.9, this.tone)))); this.tr[t].connect(D(.022, G(v, P(.9, this.tone)))); }
      this.fx = G(.7, this.main); this.live = [[], [], [], [], []]; this.vols();
      if (s.dust) { const d = ctx.createBufferSource(); d.buffer = fxBuf("dust"); d.loop = true; this.dustG = G(.9, this.main); d.connect(this.dustG); this.dust = d; }
    }
    vols() { const o = this.o, s = S[o.st]; this.tr.forEach((g, t) => { const v = db(s.g[t]) * o.vol[t] ** 1.5; if (this.c.currentTime) g.gain.setTargetAtTime(v, this.c.currentTime, .02); else g.gain.value = v; }); }
    hit(buf, t, v, to, rate = 1, pan = 0) { const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = buf; s.playbackRate.value = rate; g.gain.value = v; s.connect(g); if (pan && this.c.createStereoPanner) { const p = this.c.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(to); } else g.connect(to); s.start(t); return [s, g]; }
    note(t, m, at, len, v, from) {
      const id = this.o.i[t - 1], I = BS.I[id], [s, g] = this.hit(noteBuf(id, m), at, v, this.tr[t]), end = at + len;
      if (from && from !== m) { s.playbackRate.setValueAtTime(2 ** ((from - m) / 12), at); s.playbackRate.exponentialRampToValueAtTime(1, at + .07); }
      g.gain.setValueAtTime(v, end); hush(g, end, I.r); s.stop(end + I.r * 7); const a = this.live[t]; a.push([s, g, end]); if (a.length > 40) a.splice(0, 20);
    }
    cut(t) { const n = this.c.currentTime; for (const [s, g, end] of this.live[t]) if (end > n) try { g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0, n, .03); s.stop(n + .2); } catch (e) {} this.live[t] = []; }
    // one sixteenth of one bar. m: which loop each track plays. x: what else happens (fill, rise, crash)
    step(m, bar, i, at, st, x = {}) {
      const o = this.o, s = S[o.st], sw = i % 2 ? s.sw * st : 0, T = at + sw, lean = (i % 4 ? .86 : 1) * (1 - .07 * mod(i * 7 + bar * 3, 5) / 4);
      const l0 = "ABC".indexOf(m[0]);
      if (l0 >= 0) { const L = o.L[0][l0], r = L[bar % L.length].split("/"), fill = x.fill && i >= 12;
        for (let v = 0; v < 5; v++) { let c = r[v][i]; if (fill && v < 2) c = v ? "x" : "."; if (c === ".") continue; const g = (c === "X" ? 1 : c === "o" ? .42 : .8) * (fill && v === 1 ? .35 + (i - 12) * .2 : 1) * (v > 1 ? lean : 1), b = drumBuf(o.kit, VO[v]), pan = [0, 0, .12, .12, -.22][v];
          if (c === "r") for (let k = 0; k < 3; k++) this.hit(b, T + k * st / 3, g * (.7 + k * .12), this.tr[0], 1 + k * .03, pan); else this.hit(b, v > 1 ? T : at + sw, g, this.tr[0], 1, pan);
          if (v === 0 && s.du) { const d = this.duck.gain; d.setTargetAtTime(1 - s.du * (c === "o" ? .5 : 1), T, .006); d.setTargetAtTime(1, T + .05, Math.min(.11, st * .8)); } } }
      for (let t = 1; t < 5; t++) { const l = "ABC".indexOf(m[t]); if (l < 0) continue; for (const [q, n, ps, tie] of notes(o, t, l, bar)) if (q === i) { const len = n * st * (t === 2 ? .97 : .95), gl = tie && BS.I[o.i[t - 1]].gl; ps.forEach((p, k) => this.note(t, p, T + (t === 2 && s.ch !== 3 ? k * .007 : 0), len, lean * (t === 2 ? .75 / Math.sqrt(ps.length / 3) : 1), gl ? this.last && this.last[t] : 0)); (this.last = this.last || {})[t] = ps[0]; } }
      if (x.crash) this.hit(fxBuf("crash"), at, .8, this.fx); if (x.boom) this.hit(fxBuf("boom"), at, .8, this.fx); if (x.rise) this.hit(fxBuf("rise"), at, .9, this.fx, 4 / (st * 16));
      if (x.sweep) { const f = this.hp.frequency; f.setValueAtTime(20, at); f.exponentialRampToValueAtTime(420, at + st * 16 * x.sweep - .02); f.setValueAtTime(18, at + st * 16 * x.sweep); }
      if (x.open) { const f = this.lp.frequency; f.setValueAtTime(700, at); f.exponentialRampToValueAtTime(18000, at + st * 16 * x.open); }
    }
    end(at, st) { const o = this.o; this.hit(fxBuf("crash"), at, .7, this.fx); this.hit(drumBuf(o.kit, "k"), at, .9, this.tr[0]); this.note(1, bassNote(o, 0, 0), at, st * 12, .9); for (const p of chord(o, 0)) this.note(2, p, at, st * 14, .7); }
    off() { try { this.out.gain.setTargetAtTime(0, this.c.currentTime, .02); setTimeout(() => { try { this.out.disconnect(); this.dust && this.dust.stop(); } catch (e) {} }, 160); } catch (e) {} }
  }
  // the whole song as a list of bars, with what happens in each
  const power = p => p ? p.m.split("").filter(c => c !== "-").length + (/[AC]/.test(p.m[0]) ? 2 : 0) : 0;
  function plan(o) { const out = []; o.parts.forEach((p, k) => { const nx = o.parts[k + 1], pv = o.parts[k - 1], n = p.r * 4, up = nx && power(nx) > power(p) && /[AC]/.test(nx.m[0]); for (let b = 0; b < n; b++) { const x = {}; if (b === 0 && /[AC]/.test(p.m[0]) && power(p) >= power(pv)) { x.crash = 1; x.boom = power(p) > power(pv); } if (b === 0 && k === 0 && p.m[0] === "-" && o.parts.length > 1) x.open = n; if (b === n - 1 && nx) { x.fill = /[AC]/.test(p.m[0]) || (up && p.m[0] !== "-"); x.rise = up; } if (up && b === n - 2 && n > 2) x.sweep = 2; out.push({ k, b, m: p.m, x }); } }); return out; }
  const bars = o => o.parts.reduce((a, p) => a + p.r * 4, 0), secs = o => bars(o) * 240 / o.bpm;

  // ---------- playing live ----------
  let ctx, desk, tm = 0, nextAt = 0, pos = 0, cur, mode, queue = [], onPos = () => {}, onEnd = () => {}, list, run = 0, endAt = 0;
  const wake = () => { if (!ctx) { try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {} ctx = new AC({ latencyHint: "interactive" }); } if (ctx.state !== "running") ctx.resume(); return ctx; };
  function tick() {
    const o = cur, st = 60 / o.bpm / 4, far = ctx.currentTime + (document.hidden ? 1.6 : .2); if (nextAt < ctx.currentTime - .3) nextAt = ctx.currentTime + .05;   // the phone slept: carry on from here
    while (nextAt < far) {
      const i = pos % 16, bar = pos / 16 | 0;
      if (mode === "song") { if (bar >= list.length) { desk.end(nextAt, st); endAt = nextAt + st * 15; clearInterval(tm); tm = setInterval(ends, 60); return; } const b = list[bar]; desk.step(b.m, b.b, i, nextAt, st, i ? { fill: b.x.fill } : b.x); queue.push([nextAt, b.k, b.b, i, bar]); }
      else { desk.step(o.now, bar % 4, i, nextAt, st); queue.push([nextAt, -1, bar % 4, i, bar]); }
      pos++; nextAt += st;
    }
  }
  function ends() { if (ctx.currentTime > endAt) { stop(); onEnd(); } }
  function watch(n) { if (n !== run) return; let q; while (queue.length && queue[0][0] <= ctx.currentTime) q = queue.shift(); if (q) onPos({ part: q[1], bar: q[2], step: q[3], at: q[4] }); requestAnimationFrame(() => watch(n)); }
  async function play(o, how = "loop", from = 0, say) {
    wake(); const n = ++run; halt(); await prep(o, p => n === run && say && say(p)); if (n !== run) return false; wake();
    cur = o; mode = how; list = how === "song" ? plan(o) : null; pos = from * 16; queue = []; desk = new Desk(ctx, o); if (desk.dust) desk.dust.start(); nextAt = ctx.currentTime + .09; tick(); tm = setInterval(tick, 40); watch(n); return true;
  }
  function halt() { clearInterval(tm); tm = 0; if (desk) desk.off(); desk = null; queue = []; }
  const stop = () => { run++; halt(); };
  // the sound file
  async function render(o, how = "song", n = 0, say) { await prep(o); const L = how === "song" ? plan(o) : Array.from({ length: n || 4 }, (_, b) => ({ m: o.now, b: b % 4, x: {} })), st = 60 / o.bpm / 4, tail = how === "song" ? st * 16 + 2 : 0, c = new OC(2, Math.ceil((L.length * 16 * st + tail) * BS.SR), BS.SR), d = new Desk(c, o); if (d.dust) { d.dust.start(); d.dustG.gain.setValueAtTime(.9, L.length * 16 * st); d.dustG.gain.linearRampToValueAtTime(0, L.length * 16 * st + 1); } 
    // one bar at a time: with every note of a song waiting at once a phone would need minutes. A browser that can't pause gets them all
    const bar = k => { const b = L[k]; if (b) for (let i = 0; i < 16; i++) d.step(b.m, b.b, i, (k * 16 + i) * st + .005, st, i ? { fill: b.x.fill } : b.x); else if (k === L.length && how === "song") d.end(L.length * 16 * st + .005, st); say && say(Math.min(1, k / L.length)); };
    bar(0); for (let k = 1; k <= L.length; k++) if (c.suspend) { const at = k * 16 * st - .05; if (at < c.length / BS.SR) c.suspend(at).then(() => { bar(k); c.resume(); }); } else bar(k);
    return new Promise((ok, no) => { c.oncomplete = e => ok(e.renderedBuffer); const p = c.startRendering(); p && p.catch && p.catch(no); }); }
  function wav(b) { const L = b.getChannelData(0), R = b.getChannelData(1), n = L.length, v = new DataView(new ArrayBuffer(44 + n * 4)), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); }; w(0, "RIFF"); v.setUint32(4, 36 + n * 4, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true); v.setUint32(24, BS.SR, true); v.setUint32(28, BS.SR * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 4, true); const q = new Int16Array(v.buffer, 44); for (let i = 0; i < n; i++) { q[i * 2] = Math.max(-1, Math.min(1, L[i])) * 32767; q[i * 2 + 1] = Math.max(-1, Math.min(1, R[i])) * 32767; } return v.buffer; }
  // hear one note or drum while you edit
  async function tap(o, t, v, bar = 0) { wake(); const own = desk && cur === o; if (own) return; if (!tap.d || tap.o !== o || tap.i !== o.i + o.kit) { if (tap.d) tap.d.off(); tap.d = new Desk(ctx, o); tap.o = o; tap.i = o.i + o.kit; } const d = tap.d, at = ctx.currentTime + .01, deg = o.pr[bar % o.pr.length]; if (t === 0) d.hit(drumBuf(o.kit, VO[v]), at, .9, d.tr[0]); else if (t === 2) chord(o, v == null ? deg : v).forEach(p => d.note(2, p, at, .7, .75)); else d.note(t, t === 1 ? bassNote(o, deg, v) : t === 3 ? tuneNote(o, v) : extraNote(o, deg, v), at, .35, 1); }
  window.BE = { relist: () => { if (mode === "song" && cur) list = plan(cur); }, play, stop, render, wav, tap, prep, wake, bars, secs, plan, notes, chord, get on() { return !!tm; }, get mode() { return mode; }, get song() { return cur; }, get desk() { return desk; }, get ctx() { return ctx; }, set onPos(f) { onPos = f; }, set onEnd(f) { onEnd = f; }, cut: t => desk && desk.cut(t), vols: () => desk && desk.vols(), notesKept: () => store.size };
})();

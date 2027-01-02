// Beats: every sound is worked out here with maths, so there are no sound files and nothing belongs to anybody else.
// BS.note(instrument, midi) and BS.drum(kit, voice) give channels (Float32Array) that the engine plays back.
(() => {
  const SR = 44100, TAU = Math.PI * 2, hz = m => 440 * 2 ** ((m - 69) / 12), exp = Math.exp, sin = Math.sin, tanh = Math.tanh;
  const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const len = s => new Float32Array(Math.ceil(s * SR));
  const fill = (s, f) => { const b = len(s); for (let i = 0; i < b.length; i++) b[i] = f(i / SR, i); return b; };
  // a clean saw: the step in the wave is rounded off, otherwise high notes whistle
  const blep = (p, d) => p < d ? (p /= d, p + p - p * p - 1) : p > 1 - d ? (p = (p - 1) / d, p * p + p + p + 1) : 0;
  const addSaw = (b, f, amp, ph, wob) => { let p = ph, d = f / SR; for (let i = 0; i < b.length; i++) { const e = wob ? d * wob(i / SR) : d; b[i] += amp * (2 * p - 1 - blep(p, e)); p += e; if (p >= 1) p -= 1; } return b; };
  const addPulse = (b, f, amp, w, wob) => { let p = 0, d = f / SR; for (let i = 0; i < b.length; i++) { const e = wob ? d * wob(i / SR) : d, q = (p + 1 - w) % 1; b[i] += amp * ((p < w ? 1 : -1) + blep(p, e) - blep(q, e) + 1 - 2 * w); p += e; if (p >= 1) p -= 1; } return b; };
  // filter. mode 0 low pass, 1 band pass, 2 high pass. fc may move
  const filt = (b, fc, q = .7, mode = 0) => { let a = 0, c = 0, g, k = 1 / q, a1, a2, a3; const mv = typeof fc === "function"; for (let i = 0; i < b.length; i++) { if (!(i & 15) && (mv || !i)) { g = Math.tan(Math.PI * Math.min(.45, (mv ? fc(i / SR) : fc) / SR)); a1 = 1 / (1 + g * (g + k)); a2 = g * a1; a3 = g * a2; } const v3 = b[i] - c, v1 = a1 * a + a2 * v3, v2 = c + a2 * a + a3 * v3; a = 2 * v1 - a; c = 2 * v2 - c; b[i] = mode ? mode > 1 ? b[i] - k * v1 - v2 : v1 * k : v2; } return b; };
  const env = (b, f) => { for (let i = 0; i < b.length; i++) b[i] *= f(i / SR); return b; };
  const mix = (b, c, g = 1) => { for (let i = 0; i < c.length && i < b.length; i++) b[i] += c[i] * g; return b; };
  const noise = (s, seed = 7) => { const r = rng(seed); return fill(s, () => r() * 2 - 1); };
  const drive = (b, g) => { const n = tanh(g); for (let i = 0; i < b.length; i++) b[i] = tanh(b[i] * g) / n; return b; };
  // soft start, and never a click at the end
  const edge = (b, a = .002, z = .03) => { const A = a * SR, Z = z * SR, n = b.length; for (let i = 0; i < A && i < n; i++) b[i] *= i / A; for (let i = 0; i < Z && i < n; i++) b[n - 1 - i] *= i / Z; return b; };
  // a plucked string
  const string = (f, s, bright, damp, seed) => { const r = rng(seed), n = SR / f - 1.5, N = Math.floor(n), fr = n - N, L = new Float32Array(N + 2), b = len(s); let y = 0; for (let i = 0; i < N + 2; i++) { y += bright * ((r() * 2 - 1) - y); L[i] = y; } const pick = Math.max(1, Math.round(N * .21)), M = L.slice(); for (let i = 0; i < L.length; i++) L[i] = M[i] - .8 * M[(i + pick) % L.length];
    let p = 0, last = 0, W = L.length; const g = Math.pow(.001, 1 / (f * damp)); for (let i = 0; i < b.length; i++) { const a = L[p], c = L[(p + 1) % W], o = a + (c - a) * (1 - fr); const v = g * (o * .5 + last * .5); last = o; L[p] = v; b[i] = o; p = (p + 1) % W; } return b; };
  const vowels = { ah: [[730, 1, 9], [1090, .6, 10], [2440, .3, 12]], oo: [[330, 1, 8], [870, .35, 9], [2240, .1, 12]], eh: [[530, 1, 9], [1840, .5, 11], [2480, .3, 12]] };
  const voice = (b, v, from) => { const o = new Float32Array(b.length); vowels[v].forEach(([f, a, q], i) => { const s = from ? vowels[from][i][0] : f, c = filt(b.slice(), from ? t => f + (s - f) * exp(-t * 14) : f, q, 1); mix(o, c, a); }); mix(o, filt(b.slice(), 500), .15); return o; };
  const vib = (r, d, w = .25) => t => 1 + d * Math.min(1, Math.max(0, (t - w) * 3)) * sin(TAU * r * t);

  // ---------- instruments: n name, s longest note in seconds, r how it fades after you let go, f(hz, midi) ----------
  const I = {
    piano: { n: "Piano", s: 3.2, r: .09, f: (f, m) => [0, 1].map(c => { const b = len(3.2), B = .00035, k = (f / 260) ** .45; for (let n = 1; n < 15; n++) { const g = n * f * Math.sqrt(1 + B * n * n) * (1 + (c ? .00022 : -.00022) * (n & 1 ? 1 : -1)); if (g > 15000) break; const a = Math.abs(sin(n * Math.PI / 7.6)) / n ** 1.25 * exp(-Math.max(0, m - 60) * n * .004), d1 = (.9 + n * .42) * k, d2 = d1 * .28, w = TAU * g / SR, q = 2 * Math.cos(w); let y1 = sin(.3 * n - w), y2 = sin(.3 * n - 2 * w), e1 = .72 * a, e2 = .28 * a; const x1 = exp(-d1 * 3 / SR), x2 = exp(-d2 * 2.2 / SR); for (let i = 0; i < b.length; i++) { const y = q * y1 - y2; y2 = y1; y1 = y; b[i] += y * (e1 + e2); e1 *= x1; e2 *= x2; } } mix(b, env(filt(noise(.05, 3 + c), 900), t => exp(-t * 90)), .5); return edge(b, .0015); }) },
    keys: { n: "Soft keys", s: 3, r: .12, f: f => [0, 1].map(c => { const d = .8 * (f / 260) ** .4, w = TAU * f, tr = c ? 1 : -1; return edge(fill(3, t => (sin(w * t + 1.05 * exp(-t * 2.6) * sin(w * t) + .1) * .8 + .1 * exp(-t * 9) * sin(w * 14 * t * .9987) * (f < 700 ? 1 : .2) + .25 * sin(w * 1.0012 * t)) * exp(-t * d) * (1 + .13 * tr * sin(TAU * 4.6 * t))), .003); }) },
    organ: { n: "Organ", s: 3, r: .03, f: f => [edge(fill(3, t => { const v = 1 + .0006 * sin(TAU * 6.2 * t), w = TAU * f * t * v; return .5 * sin(w * .5) + .7 * sin(w) + .45 * sin(w * 2) + .3 * sin(w * 3) + .16 * sin(w * 4) + .25 * exp(-t * 30) * sin(w * 6); }), .004)] },
    guitar: { n: "Guitar", s: 2.6, r: .07, f: (f, m) => { const b = string(f, 2.6, .55, 3.2, m), body = filt(b.slice(), 190, 2, 1); return [edge(mix(b, body, .5), .001)]; } },
    harp: { n: "Harp", s: 2.6, r: .25, f: (f, m) => [0, 1].map(c => edge(string(f * (c ? 1.0007 : .9993), 2.6, .85, 3.6, m * 2 + c), .001)) },
    marimba: { n: "Marimba", s: 1.1, r: .2, f: f => { const k = (f / 300) ** .5; return [edge(mix(fill(1.1, t => sin(TAU * f * t) * exp(-t * 5 * k) + .32 * sin(TAU * f * 3.93 * t) * exp(-t * 17 * k) + .1 * sin(TAU * f * 9.2 * t) * exp(-t * 40)), env(noise(.02), t => exp(-t * 260)), .2), .001)]; } },
    bell: { n: "Bell", s: 2.8, r: .3, f: f => [0, 1].map(c => { const w = TAU * f; return edge(fill(2.8, t => sin(w * t + 2.1 * exp(-t * 3.4) * sin(w * 3.5 * t * (c ? 1.001 : .999))) * exp(-t * 2) * .8 + .2 * sin(w * 2.004 * t) * exp(-t * 3.2)), .002); }) },
    pluck: { n: "Pluck", s: 1.2, r: .1, f: f => [0, 1].map(c => { const b = len(1.2); [-.006, 0, .0065].forEach((d, i) => addSaw(b, f * (1 + d * (c ? 1 : -1)), .33, (i * .37 + c * .21) % 1)); return edge(env(filt(b, t => 300 + f + 7500 * exp(-t * 17), 1.1), t => exp(-t * 4.2)), .002); }) },
    saws: { n: "Big synth", s: 3.6, r: .09, f: f => [0, 1].map(c => { const b = len(3.6), r = rng(11 + c); for (let i = -3; i < 4; i++) addSaw(b, f * (1 + i * .0031 + (c ? .0004 : -.0004) * i), i ? .2 : .26, r()); filt(b, t => 2600 + 6200 * exp(-t * 2.2), .8); return edge(filt(b, 130, .7, 2), .006); }) },
    pad: { n: "Warm pad", s: 4.4, r: .35, f: f => [0, 1].map(c => { const b = len(4.4), r = rng(21 + c); for (const d of [-.0045, -.0013, .0017, .0049]) addSaw(b, f * (1 + d), .25, r()); mix(b, fill(4.4, t => .3 * sin(TAU * f * t))); filt(b, t => 500 + 900 * Math.min(1, t * .8) + 200 * sin(TAU * .23 * t + c), .8); return edge(env(b, t => 1 - exp(-t * 9)), .02, .4); }) },
    strings: { n: "Strings", s: 4.2, r: .22, f: f => [0, 1].map(c => { const b = len(4.2), r = rng(31 + c); for (const d of [-.0032, .0006, .0038]) addSaw(b, f * (1 + d), .33, r(), vib(5.1 + r() * .7, .0035)); filt(b, Math.min(6500, 1500 + f * 2.4), .7); filt(b, 170, .7, 2); return edge(env(b, t => 1 - exp(-t * 16)), .02, .3); }) },
    choir: { n: "Choir", s: 4.2, r: .3, f: f => [0, 1].map(c => { const b = len(4.2), r = rng(41 + c); for (const d of [-.005, .001, .0056]) addSaw(b, f * (1 + d), .33, r(), vib(4.7 + r(), .005, .1)); return edge(env(voice(b, "ah"), t => 1 - exp(-t * 11)), .02, .4); }) },
    vox: { n: "Voice chop", s: 1.5, r: .05, f: f => [0, 1].map(c => { const b = len(1.5), sl = t => 1 - .06 * exp(-t * 28); addSaw(b, f * (c ? 1.003 : .997), .6, .1, t => sl(t) * vib(5.6, .008, .12)(t)); mix(b, filt(noise(1.5, 5 + c), 3000), .03); return edge(env(voice(b, "ah", "oo"), t => exp(-t * 1.4)), .008); }) },
    brass: { n: "Brass", s: 2.4, r: .05, f: f => [0, 1].map(c => { const b = len(2.4); for (const d of [-.0035, .0002, .004]) addSaw(b, f * (1 + d * (c ? 1 : -1)), .33, .2 + d * 50, t => 1 - .012 * exp(-t * 30)); return edge(filt(b, t => 500 + f + 4200 * (1 - exp(-t * 55)) * (.35 + .65 * exp(-t * 5)), 1), .006); }) },
    lead: { n: "Lead", s: 3, r: .05, gl: 1, f: f => { const b = len(3), v = vib(5.4, .006, .2); addSaw(b, f * 1.002, .5, 0, v); addPulse(b, f * .998, .35, .32, v); return [edge(filt(b, t => 1800 + f + 3500 * exp(-t * 5), 1.2), .004)]; } },
    flute: { n: "Flute", s: 3, r: .08, f: (f, m) => { const v = vib(4.9, .005, .3), n = filt(noise(3, m), f * 2, 1.4, 1); let p = 0; return [edge(fill(3, (t, i) => { p += TAU * f * v(t) / SR; return (sin(p) + .22 * sin(2 * p) + .07 * sin(3 * p)) * (1 - exp(-t * 26)) + n[i] * (.1 + .5 * exp(-t * 22)); }), .012)]; } },
    cowbell: { n: "Phonk bell", s: .9, r: .05, f: f => { const b = len(.9); addPulse(b, f, .55, .5); addPulse(b, f * 1.4815, .42, .5); filt(b, Math.max(900, f * 1.9), 1.1, 1); env(b, t => .35 * exp(-t * 5) + .75 * exp(-t * 28)); return [edge(drive(b, 3.2), .001)]; } },
    chip: { n: "Game console", s: 1.6, r: .015, f: f => [edge(env(addPulse(len(1.6), f, .7, .25, t => 1 + .006 * sin(TAU * 6 * t) * Math.min(1, t * 4)), t => .35 + .65 * exp(-t * 6)), .001)] },
    // basses
    sub: { n: "808", s: 2.6, r: .06, gl: 1, b: 1, f: f => { let p = 0; return [edge(drive(mix(fill(2.6, t => { p += TAU * f * (1 + 2.2 * exp(-t * 45)) / SR; return sin(p) * exp(-t * 1.15); }), env(filt(noise(.02), 2500), t => exp(-t * 300)), .3), 2.3), .001)]; } },
    hard808: { n: "Dirty 808", s: 2, r: .05, gl: 1, b: 1, f: f => { let p = 0; const b = drive(fill(2, t => { p += TAU * f * (1 + 2.4 * exp(-t * 42)) / SR; return sin(p) * exp(-t * 1.3); }), 7); return [edge(filt(b, 2600), .001)]; } },
    synthb: { n: "Synth bass", s: 1.8, r: .03, b: 1, f: f => { const b = len(1.8); addSaw(b, f, .5, 0); addPulse(b, f * 1.003, .4, .5); filt(b, t => 180 + f + 1900 * exp(-t * 11), 1.5); return [edge(drive(mix(b, fill(1.8, t => .6 * sin(TAU * f * t))), 1.5), .002)]; } },
    finger: { n: "Bass guitar", s: 2, r: .04, b: 1, f: (f, m) => { const b = string(f, 2, .33, 2.6, m); return [edge(drive(mix(b, fill(2, t => .5 * sin(TAU * f * t) * exp(-t * 1.8))), 1.6), .002)]; } },
    donk: { n: "House bass", s: 1, r: .04, b: 1, f: f => { const w = TAU * f; return [edge(drive(fill(1, t => sin(w * t + 2.6 * exp(-t * 15) * sin(w * 2 * t)) * exp(-t * 2.6) + .5 * sin(w * t)), 1.5), .002)]; } },
    reese: { n: "Growl", s: 3, r: .05, gl: 1, b: 1, f: f => { const b = len(3); for (const d of [-.011, .0005, .012]) addSaw(b, f * (1 + d), .33, .3 + d * 9); filt(b, t => 420 + 260 * sin(TAU * .7 * t), 1.3); return [edge(drive(mix(b, fill(3, t => .7 * sin(TAU * f * t))), 1.8), .004)]; } },
    log: { n: "Log drum", s: 1.3, r: .06, gl: 1, b: 1, f: f => { let p = 0; return [edge(drive(fill(1.3, t => { p += TAU * f * (1 + 1.1 * exp(-t * 36)) / SR; return sin(p + .9 * exp(-t * 20) * sin(2 * p)) * exp(-t * 3.4); }), 3.4), .001)]; } },
  };
  // all notes about equally loud: the first part of the note decides
  const level = (chs, want) => { let p = 0, e = 0, n = Math.min(chs[0].length, .35 * SR | 0); for (const b of chs) { for (let i = 0; i < b.length; i++) { const a = Math.abs(b[i]); if (a > p) p = a; } for (let i = 0; i < n; i++) e += b[i] * b[i]; } const g = Math.min(want / Math.sqrt(e / n / chs.length + 1e-9), .98 / (p + 1e-9)); for (const b of chs) for (let i = 0; i < b.length; i++) b[i] *= g; return chs; };
  const note = (id, m) => level(I[id].f(hz(m), m), .24);

  // ---------- drums ----------
  const kick = (f0, drop, dec, drv, click) => { let p = 0; const b = fill(.7, t => { p += TAU * (f0 + drop * exp(-t * 38) + drop * 2.2 * exp(-t * 190)) / SR; return sin(p) * exp(-t * dec); }); mix(b, env(filt(noise(.02, 9), 3500), t => exp(-t * 420)), click); return edge(drive(b, drv), .0005); };
  const snare = (f, body, dec, hp, drv, ring = .5) => { const b = fill(.45, t => body * (sin(TAU * f * t * (1 + .35 * exp(-t * 60))) * exp(-t * 24) + ring * sin(TAU * f * 1.72 * t) * exp(-t * 30))); mix(b, env(filt(filt(noise(.45, 13), hp, .7, 2), 9500), t => exp(-t * dec)), .85); return edge(drive(b, drv), .0005); };
  const clap = (dec, f = 1500) => { const n = noise(.4, 17), b = env(n, t => [0, .011, .021, .032].reduce((a, o, i) => t >= o ? a + exp(-(t - o) * (i < 3 ? 190 : dec)) * (i < 3 ? .8 : 1) : a, 0)); return edge(drive(filt(filt(b, f, .9, 1), 700, .7, 2), 2), .0005); };
  const hat = (dec, hp = 7000, s = .35) => { const b = len(s); [2.01, 3.03, 4.17, 5.43, 6.79, 8.21].forEach((r, i) => addPulse(b, 263 * r, .12, .5)); mix(b, noise(s, 23), .55); return edge(env(filt(filt(b, hp, .8, 2), hp * .9, .7, 2), t => exp(-t * dec)), .0005); };
  const shaker = () => edge(env(filt(noise(.14, 29), 5200, .9, 1), t => Math.min(1, t * 45) * exp(-Math.max(0, t - .025) * 38)), .001);
  const rim = () => edge(drive(fill(.12, t => sin(TAU * 1720 * t) * exp(-t * 75) + .7 * sin(TAU * 470 * t) * exp(-t * 60)), 1.8), .0005);
  const conga = (f = 210) => { let p = 0; return edge(mix(fill(.45, t => { p += TAU * f * (1 + .22 * exp(-t * 32)) / SR; return sin(p) * exp(-t * 12) + .25 * sin(p * 1.51) * exp(-t * 30); }), env(filt(noise(.03, 31), 2600, 1, 1), t => exp(-t * 170)), .5), .0005); };
  const snap = () => edge(env(filt(noise(.16, 37), 2300, 1.6, 1), t => exp(-Math.abs(t - .012) * 75)), .001);
  const tamb = () => edge(env(filt(hat(1, 5200, .25), 7800, 1.5, 1), t => exp(-t * 20)), .001);
  const block = () => edge(fill(.2, t => sin(TAU * 830 * t) * exp(-t * 34) + .4 * sin(TAU * 1240 * t) * exp(-t * 50)), .0005);
  const blip = (a, b, d) => { let p = 0; return edge(fill(d, t => { p += (b + (a - b) * exp(-t * 34)) / SR; return (p % 1 < .5 ? .7 : -.7) * exp(-t * 9 / d * .5); }), .0005); };
  const crush = b => { let h = 0; for (let i = 0; i < b.length; i++) { if (!(i % 5)) h = Math.round(b[i] * 12) / 12; b[i] = h; } return b; };
  // five voices: k kick, s snare, h hat, o open hat, p extra
  const K = {
    phonk: { n: "Phonk", k: () => kick(54, 130, 10, 3.6, .6), s: () => mix(snare(205, .7, 15, 1500, 3), clap(20), .7), h: () => hat(48, 7600), o: () => hat(11, 6800), p: () => clap(16, 1900) },
    dusty: { n: "Dusty", k: () => filt(kick(54, 75, 13, 1.8, .25), 3200), s: () => filt(mix(snare(185, .8, 21, 1000, 1.7), rim(), .5), 6200), h: () => filt(hat(62, 6200), 9000), o: () => filt(hat(17, 5800), 8800), p: () => rim() },
    club: { n: "Club", k: () => kick(54, 165, 11, 2.2, .7), s: () => mix(clap(15), snare(220, .25, 20, 2200, 1.5), .5), h: () => hat(52, 8200), o: () => hat(13, 7200), p: () => conga(260) },
    trap: { n: "Trap", k: () => kick(52, 185, 12, 2.4, .8), s: () => mix(snare(215, .5, 17, 1900, 2), clap(18), .8), h: () => hat(75, 8600), o: () => hat(13, 7600), p: () => snap() },
    afro: { n: "Afro", k: () => kick(52, 110, 12, 1.8, .4), s: () => rim(), h: () => shaker(), o: () => hat(16, 7000), p: () => conga(205) },
    pop: { n: "Pop", k: () => kick(53, 150, 10.5, 2, .7), s: () => mix(snare(200, .8, 15, 1300, 1.9), clap(16), .6), h: () => hat(58, 8000), o: () => hat(12, 7000), p: () => tamb() },
    retro: { n: "Eighties", k: () => kick(56, 120, 12, 2, .6), s: () => { const a = snare(178, 1, 8.5, 900, 2.2), b = len(.45); return mix(b, a); }, h: () => hat(50, 7400), o: () => hat(12, 6800), p: () => conga(150) },
    latin: { n: "Latin", k: () => kick(57, 130, 14, 2, .6), s: () => mix(snare(240, .6, 23, 1700, 1.8), rim(), .5), h: () => hat(60, 7800), o: () => shaker(), p: () => block() },
    jungle: { n: "Jungle", k: () => kick(58, 145, 15, 2.2, .7), s: () => snare(232, .9, 17, 1100, 2.4, .8), h: () => hat(40, 7000), o: () => hat(12, 6300), p: () => filt(snare(260, .6, 32, 1500, 1.3), 7000) },
    soft: { n: "Soft", k: () => filt(kick(50, 60, 12, 1.2, .1), 1600), s: () => filt(snap(), 5000), h: () => filt(shaker(), 8000), o: () => filt(hat(15, 6200), 8000), p: () => rim() },
    funk: { n: "Funk", k: () => kick(60, 95, 15, 1.9, .5), s: () => snare(212, 1, 19, 1000, 2, .7), h: () => hat(56, 7000), o: () => hat(15, 6400), p: () => tamb() },
    arcade: { n: "Arcade", k: () => blip(330, 45, .2), s: () => crush(env(noise(.2, 41), t => exp(-t * 20))), h: () => crush(env(filt(noise(.05, 43), 6000, .7, 2), t => exp(-t * 80))), o: () => crush(env(filt(noise(.16, 43), 5000, .7, 2), t => exp(-t * 22))), p: () => blip(1400, 700, .1) },
  };
  const DL = { k: .8, s: .78, h: .46, o: .42, p: .55 };
  const drum = (kit, v) => { const b = K[kit][v](); let p = 0; for (const x of b) p = Math.max(p, Math.abs(x)); for (let i = 0; i < b.length; i++) b[i] *= DL[v] / p; return [b]; };
  // the sounds between the parts of a song
  const fx = {
    crash: () => [0, 1].map(c => { const b = len(2.6); [2.3, 3.6, 4.9, 6.3, 7.7].forEach((r, i) => addPulse(b, (311 + c * 7) * r, .08, .5)); mix(b, noise(2.6, 51 + c), .6); return edge(env(filt(b, 4800, .7, 2), t => .32 * exp(-t * 2.3)), .001, .2); }),
    boom: () => { let p = 0; return [edge(fill(1.6, t => { p += TAU * (34 + 52 * exp(-t * 5)) / SR; return .6 * sin(p) * exp(-t * 2.6); }), .003)]; },
    rise: () => [0, 1].map(c => edge(env(filt(noise(4, 61 + c), t => 400 * 2 ** (t * 1.15), 2.2, 1), t => .5 * (t / 4) ** 2.2), .01, .02)),   // four seconds, the engine stretches it to one bar
    dust: () => [0, 1].map(c => { const r = rng(71 + c), b = filt(noise(6, 73 + c), 2400, .5, 1); for (let i = 0; i < b.length; i++) b[i] *= .02; for (let k = 0; k < 46; k++) { const a = r() * b.length * .99 | 0, g = .05 + r() * .12; for (let i = 0; i < 40; i++) b[a + i] += g * (r() * 2 - 1) * exp(-i / 9); } return b; }),
    // the room: an echo that gets darker
    room: (s, dark) => [0, 1].map(c => { const r = rng(81 + c), b = len(s); let y = 0; for (let i = 0; i < b.length; i++) { const t = i / SR, k = Math.max(.04, .6 - t / s * dark); y += k * ((r() * 2 - 1) - y); b[i] = t < .012 ? 0 : y * exp(-t * 6.2 / s); } return filt(b, 220, .7, 2); }),
  };
  const api = { SR, I, K, note, drum, fx, rng, hz };
  if (typeof module !== "undefined") module.exports = api; else window.BS = api;
})();

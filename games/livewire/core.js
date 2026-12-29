// Live Wire: the rules, without any drawing, so tools/livewire/test.mjs can play them.
// Places are in "stage units": the shorter side of the camera picture is 1. y goes down.
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
// where the way p>q crosses a>b: how far along each (0..1), or null
export function cross(p, q, a, b) {
  const rx = q.x - p.x, ry = q.y - p.y, sx = b.x - a.x, sy = b.y - a.y, d = rx * sy - ry * sx; if (Math.abs(d) < 1e-9) return null;
  const t = ((a.x - p.x) * sy - (a.y - p.y) * sx) / d, u = ((a.x - p.x) * ry - (a.y - p.y) * rx) / d; return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? { t, u } : null;
}
export function near(p, a, b) { const dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy || 1e-9, u = clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / l, 0, 1); return { u, d: Math.hypot(p.x - a.x - dx * u, p.y - a.y - dy * u) }; }

// ---------- notes ----------
const N = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const noteName = m => N[m % 12] + (Math.floor(m / 12) - 1), midi = s => { const r = /^([A-G]#?)(\d)$/.exec(s); if (!r) throw new Error("note " + s); return N.indexOf(r[1]) + 12 * (+r[2] + 1); };
export const MOODS = [{ n: "Dark", root: 45, s: [0, 3, 5, 7, 10] }, { n: "Bright", root: 48, s: [0, 2, 4, 7, 9] }, { n: "Desert", root: 45, s: [0, 1, 4, 5, 7, 8, 10] }, { n: "Space", root: 48, s: [0, 2, 4, 6, 7, 9, 11] }];
// a long wire is a low note, a short one a high note, always one from the mood
export function pitch(len, mood = MOODS[0]) { const steps = Math.round(clamp((1.05 - len) / .9, 0, 1) * mood.s.length * 2.6), k = mood.s.length; return mood.root + 12 * Math.floor(steps / k) + mood.s[steps % k]; }

// ---------- Blackout: join the sockets, then flick the wire ----------
export const REACH = .13;
export function blackout(w, h, o = {}) {
  const rnd = o.rnd || Math.random, ease = o.touch ? .72 : 1, G = { w, h, t: 0, score: 0, fuses: 3, level: 1, fired: 0, made: 0, pairs: [], wires: [], ev: [], over: false, chain: 0, chainAt: -9, top: 0, next: .3, n: 0, lone: new Map(), free: null, reach: o.touch ? .1 : REACH };
  const say = (k, d = {}) => G.ev.push({ k, ...d }), hurt = why => { G.fuses--; G.chain = 0; if (G.fuses <= 0) { G.over = true; say("over", { why }); } };
  const cap = () => G.level < 2 ? 1 : G.level < 5 ? 2 : G.level < 9 ? 3 : 4;
  function spawn() {
    const used = new Set([...G.pairs, ...G.wires].map(p => p.c)), free = [0, 1, 2, 3, 4, 5, 6].filter(c => !used.has(c)); if (!free.length) return false;
    const pts = [...G.pairs, ...G.wires].flatMap(p => [p.a, p.b]), mx = .13, top = G.pad || .15, bot = Math.min(.2, G.h * .16), far = Math.min(1, Math.hypot(G.w, G.h) * .62);
    for (let i = 0; i < 60; i++) {
      const q = () => ({ x: mx + rnd() * (G.w - mx * 2), y: top + rnd() * (G.h - top - bot), vx: 0, vy: 0 }), a = q(), b = q(), d = dist(a, b); if (d < .36 || d > far || pts.some(p => dist(p, a) < .2 || dist(p, b) < .2)) continue;
      G.n++; const gold = G.level >= 3 && G.n % 9 === 0, life = Math.max(4.4, 10.5 - G.level * .5) * ease * (gold ? .7 : 1);
      if (G.level >= 4 && !gold && rnd() < Math.min(.7, .12 * G.level - .2)) for (const p of [a, b]) { const r = rnd() * 6.28, v = .035 + Math.min(.05, G.level * .005); p.vx = Math.cos(r) * v; p.vy = Math.sin(r) * v; }
      const p = { id: G.n, c: free[Math.floor(rnd() * free.length)], a, b, life, max: life, gold, hold: null, born: G.t }; G.pairs.push(p); say("pair", { p }); return true;
    } return false;
  }
  function join(p) {
    G.pairs.splice(G.pairs.indexOf(p), 1); const len = dist(p.a, p.b), hit = G.wires.find(q => { const c = cross(p.a, p.b, q.a, q.b); return c && c.t > .02 && c.t < .98 && c.u > .02 && c.u < .98; });
    if (hit) { const c = cross(p.a, p.b, hit.a, hit.b); G.wires.splice(G.wires.indexOf(hit), 1); say("short", { p, q: hit, x: p.a.x + (p.b.x - p.a.x) * c.t, y: p.a.y + (p.b.y - p.a.y) * c.t }); return hurt("short"); }
    const max = Math.max(6, 11 - G.level * .35), q = { id: p.id, c: p.c, a: { x: p.a.x, y: p.a.y }, b: { x: p.b.x, y: p.b.y }, len, gold: p.gold, life: max, max, born: G.t }, pts = Math.round(20 + 60 * len * p.life / p.max); G.wires.push(q); G.made++; G.score += pts; say("join", { q, pts });
  }
  const other = e => e === "a" ? "b" : "a", idle = id => !G.pairs.some(p => p.hold && p.hold.by === id) && !(G.free && (G.free.a.by === id || G.free.b.by === id));
  const tryFree = () => { const f = G.free; if (!f) return; for (const p of G.pairs) for (const [e, g] of [["a", "b"], ["b", "a"]]) if (dist(f.a, p[e]) < G.reach && dist(f.b, p[g]) < G.reach) { G.free = null; p.hold = null; return join(p); } };
  Object.assign(G, {
    grab(id, x, y) {
      if (G.over) return; let best = null, bd = G.reach * 1.15; for (const p of G.pairs) for (const e of ["a", "b"]) { const d = dist(p[e], { x, y }); if (d < bd) { bd = d; best = [p, e]; } }
      // the camera lost the hand for a moment: pick the loose end up again
      if (!best) for (const p of G.pairs) if (p.hold && p.hold.loose != null && dist(p.hold, { x, y }) < .22) { p.hold = { ...p.hold, by: id, x, y, loose: null }; return; }
      if (best) { const [p, e] = best; if (p.hold && p.hold.end !== e && (p.hold.loose == null || dist(p[e], p.hold) < .3)) return join(p); if (!p.hold || p.hold.loose != null) { p.hold = { end: e, by: id, x, y, loose: null }; say("grab", { p, id }); } return; }
      // two empty hands pinching: a wire between them, to be put on two sockets
      for (const [k, q] of G.lone) if (k !== id) { G.lone.clear(); G.free = { a: { by: k, x: q.x, y: q.y }, b: { by: id, x, y } }; say("pull", {}); return tryFree(); } G.lone.set(id, { x, y });
    },
    move(id, x, y) {
      if (G.over) return; const l = G.lone.get(id); if (l) { l.x = x; l.y = y; }
      for (const p of G.pairs) if (p.hold && p.hold.by === id && p.hold.loose == null) { p.hold.x = x; p.hold.y = y; if (dist(p[other(p.hold.end)], { x, y }) < G.reach * .8) return join(p); }
      if (G.free) for (const e of ["a", "b"]) if (G.free[e].by === id) { G.free[e].x = x; G.free[e].y = y; tryFree(); if (!G.free) return; }
    },
    drop(id) { G.lone.delete(id); for (const p of G.pairs) if (p.hold && p.hold.by === id) p.hold.loose = o.touch ? 0 : .45; if (G.free && (G.free.a.by === id || G.free.b.by === id)) { G.free = null; say("fizz", {}); } },
    // a finger went from p to q. Gives back the wires it fired
    swipe(id, p, q, speed = 1) {
      if (G.over || !idle(id)) return []; const out = []; for (const s of [...G.wires]) { if (G.t - s.born < .3) continue; const c = cross(p, q, s.a, s.b); if (!c) continue;
        G.wires.splice(G.wires.indexOf(s), 1); G.chain = G.t - G.chainAt < 1.2 ? G.chain + 1 : 1; G.chainAt = G.t; G.top = Math.max(G.top, G.chain); const pts = Math.round(100 * (1 + s.len) * G.chain * (s.gold ? 3 : 1)); G.score += pts; G.fired++; if (s.gold && G.fuses < 3) { G.fuses++; say("fuse", {}); }
        say("fire", { q: s, u: c.u, pts, chain: G.chain, speed }); out.push(s); const lv = 1 + Math.floor(G.fired / 5); if (lv > G.level) { G.level = lv; say("level", { n: lv }); } } return out;
    },
    step(dt) {
      if (G.over) return; G.t += dt; G.next -= dt;
      for (const p of [...G.pairs]) { p.life -= dt; for (const e of ["a", "b"]) { const s = p[e]; if (p.hold && p.hold.end === e) continue; s.x += s.vx * dt; s.y += s.vy * dt; if (s.x < .12 || s.x > G.w - .12) { s.vx *= -1; s.x = clamp(s.x, .12, G.w - .12); } if (s.y < .13 || s.y > G.h - .15) { s.vy *= -1; s.y = clamp(s.y, .13, G.h - .15); } }
        if (p.hold && p.hold.loose != null && (p.hold.loose -= dt) <= 0) { p.hold = null; say("fizz", {}); } if (p.life <= 0) { G.pairs.splice(G.pairs.indexOf(p), 1); say("dark", { p }); hurt("dark"); if (G.over) return; } }
      for (const q of [...G.wires]) { q.life -= dt; if (q.life <= 0) { G.wires.splice(G.wires.indexOf(q), 1); say("burn", { q }); } }
      if ((G.next <= 0 || !G.pairs.length && !G.wires.length && G.next > .5) && G.pairs.length < cap() && G.pairs.length + G.wires.length < 6) G.next = spawn() ? Math.max(1, 3.1 - G.level * .2) * ease : .3;
    },
    resize(W, H) { const kx = W / G.w, ky = H / G.h; for (const p of [...G.pairs, ...G.wires]) for (const e of ["a", "b"]) { p[e].x *= kx; p[e].y *= ky; } G.w = W; G.h = H; },
  }); return G;
}

// ---------- Songs: a spark meets in the middle of a wire, flick it then ----------
export const LEVELS = [{ n: "Easy", lanes: 3, gap: .72 }, { n: "Normal", lanes: 4, gap: .46 }, { n: "Hard", lanes: 6, gap: .28 }];
// the wires of a level from low to high. side: which hand is close (0 left, 1 right, .5 either)
export const LANES = { 3: [{ x: [.3, .7], y: [.8, .8], side: .5 }, { x: [.06, .4], y: [.5, .44], side: 0 }, { x: [.6, .94], y: [.44, .5], side: 1 }], 4: [{ x: [.05, .41], y: [.72, .67], side: 0 }, { x: [.59, .95], y: [.67, .72], side: 1 }, { x: [.05, .41], y: [.4, .35], side: 0 }, { x: [.59, .95], y: [.35, .4], side: 1 }], 6: [{ x: [.31, .69], y: [.85, .85], side: .5 }, { x: [.04, .37], y: [.7, .65], side: 0 }, { x: [.63, .96], y: [.65, .7], side: 1 }, { x: [.04, .37], y: [.41, .36], side: 0 }, { x: [.63, .96], y: [.36, .41], side: 1 }, { x: [.31, .69], y: [.16, .16], side: .5 }] };
export function chart(notes, level) {
  const L = LEVELS[level], lanes = LANES[L.lanes], out = notes.map(n => ({ ...n, auto: true })), taken = []; const fits = t => taken.every(q => Math.abs(q - t) >= L.gap - .01);
  for (const strong of [2, 1, 0]) for (const n of out) if (n.auto && n.w >= strong && fits(n.t)) { n.auto = false; taken.push(n.t); }
  const ms = out.filter(n => !n.auto).map(n => n.m).sort((a, b) => a - b); let last = null;
  for (const n of out) { if (n.auto) continue; const lo = ms.indexOf(n.m), hi = ms.lastIndexOf(n.m), rank = (lo + hi + 1) / 2 / ms.length; let k = Math.min(lanes.length - 1, Math.floor(rank * lanes.length));
    if (last) { const dt = n.t - last.t, bad = j => j === last.lane && (dt < .6 || n.m !== last.m) || dt < .5 && lanes[j].side === lanes[last.lane].side && lanes[j].side !== .5; if (bad(k)) k = lanes.map((_, j) => j).filter(j => !bad(j)).sort((a, b) => Math.abs(a - k) - Math.abs(b - k) || (n.m >= last.m ? b - a : a - b))[0]; } n.lane = k; last = n; }
  return out;
}
export function play(notes, o = {}) {
  const cam = !!o.cam, win = cam ? .25 : .17, fine = cam ? .11 : .075, G = { t: -2, notes, list: notes.filter(n => !n.auto), i: 0, score: 0, combo: 0, top: 0, perfect: 0, good: 0, miss: 0, lag: cam ? o.lag ?? .1 : .02, ev: [], over: false, sing: true };
  G.end = notes.length ? notes[notes.length - 1].t + notes[notes.length - 1].d + 1.2 : 1; for (const n of notes) n.done = 0;
  G.mult = () => 1 + Math.min(3, Math.floor(G.combo / 10));
  G.hit = lane => { let b = null; for (const n of G.list) { if (n.done || n.lane !== lane) continue; if (n.t - (G.t - G.lag) > win) break; if (Math.abs(G.t - G.lag - n.t) <= win) { b = n; break; } } if (!b) return null;
    const e = G.t - G.lag - b.t, ok = Math.abs(e) <= fine; b.done = 1; G.combo++; G.top = Math.max(G.top, G.combo); G[ok ? "perfect" : "good"]++; const pts = (ok ? 100 : 60) * G.mult(); G.score += pts; G.sing = true; G.lag = clamp(G.lag + e * .12, cam ? .02 : -.03, cam ? .24 : .08); return { n: b, ok, e, pts }; };
  G.step = t => { G.t = t; for (const n of G.list) { if (n.t - (t - G.lag) > 0) break; if (!n.done && t - G.lag - n.t > win) { n.done = -1; G.miss++; G.combo = 0; G.sing = false; G.ev.push({ k: "miss", n }); } } if (t > G.end) G.over = true; };
  G.acc = () => { const n = G.perfect + G.good + G.miss; return n ? (G.perfect + G.good * .7) / n : 0; }; G.stars = () => { const a = (G.perfect + G.good * .7) / Math.max(1, G.list.length); return a >= .88 ? 3 : a >= .7 ? 2 : a >= .45 ? 1 : 0; }; return G;
}

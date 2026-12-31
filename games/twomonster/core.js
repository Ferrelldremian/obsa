// Two Phones, One Monster: the room behind the glass, without screen. X = 0 is the crack between the phones, left is minus. Y counts up from the lower edge.
// Everything that moves is a way with a starting time, so both phones can work out where it is without asking each other all the time
export const FLOOR = 132, GAP = 13, K = 1.55, { min, max, abs, exp, floor, random, sign, round, hypot } = Math;
export const KIND = { a: 1, b: 1, c: 1, d: 1, h: -1, s: -1 }; // apple, banana, cake, fish. chilli, sock
export const clamp = (v, a, b) => max(a, min(b, v)), size = s => min(150, 74 + s * 1.7);
export const at = (o, t) => { const d = max(0, t - o[6]) / 1000, f = (1 - exp(-K * d)) / K; return { x: o[2] + o[4] * f, y: o[3] + o[5] * f }; }; // o: [id, kind, x, y, vx, vy, since, born]
export const mon = (m, t) => m.t1 <= m.t0 ? m.x1 : m.x0 + (m.x1 - m.x0) * clamp((t - m.t0) / (m.t1 - m.t0), 0, 1);
export const LIFE = 9500;
// w: [width of the left phone, width of the right one], h: the lower of both heights
export function world(w, h, t, rnd = random) { const S = { w, h, t0: t, m: { x0: -w[0] / 2, x1: -w[0] / 2, t0: t, t1: t }, it: [], sc: 0, hu: .75, sl: 0, ov: 0, ev: [], no: 0 }; let id = 1, nextIt = t + 900, nextGo = t + 9000, nextSl = t + 26000, last = t, kn = [], aim = 0, busy = 0;
  const ev = (...a) => { S.ev.push([++S.no, ...a]); if (S.ev.length > 10) S.ev.shift(); }, side = x => x < 0 ? 0 : 1, lim = x => clamp(x, -w[0] + 34, w[1] - 34), here = q => mon(S.m, q), speed = q => 74 + min(90, (q - S.t0) / 1000 * .75), go = (x, q, v) => { const a = here(q); x = lim(x); S.m = { x0: a, x1: x, t0: q, t1: q + abs(x - a) / (v || speed(q)) * 1000 }; };
  const spawn = q => { const mx = here(q), bad = rnd() < min(.42, .2 + (q - S.t0) / 4e5), far = rnd() < (bad ? .25 : .78), sd = far ? 1 - side(mx) : side(mx), ww = w[sd], x = (sd ? 1 : -1) * (44 + rnd() * (ww - 88)), y = FLOOR + 90 + rnd() * max(40, h - FLOOR - 270); S.it.push([id++, bad ? "hs"[floor(rnd() * 2)] : "abcd"[floor(rnd() * 4)], round(x), round(y), 0, 0, q, q]); ev("new", round(x)); };
  return { S, flick(i, x, y, vx, vy, q) { const o = S.it.find(o => o[0] === i); if (!o || S.ov) return; const v = hypot(vx, vy), f = v > 1900 ? 1900 / v : 1; o[2] = x; o[3] = y; o[4] = round(vx * f); o[5] = round(vy * f); o[6] = q; o[7] = max(o[7], q - LIFE + 3500); },
    // after a pause everything happens later by d
    shift(d) { S.t0 += d; S.m.t0 += d; S.m.t1 += d; if (S.sl) S.sl += d; for (const o of S.it) { o[6] += d; o[7] += d; } nextIt += d; nextGo += d; nextSl += d; last += d; busy += d; },
    // who: 0 or 1, the phone that felt a knock. Both within a third of a second count as one
    knock(who, q) { if (!S.sl) return; kn[who] = q; if (kn[0] && kn[1] && abs(kn[0] - kn[1]) < 380) { S.sl = 0; S.hu = min(1, S.hu + .2); kn = []; nextSl = q + 24000 + rnd() * 9000; ev("wake", 0); S.sc += 2; } },
    // a game for one: a tap on the sleeping monster wakes it
    tap(q) { if (S.sl) { kn = [q, q]; this.knock(0, q); } },
    step(q) { if (S.ov) return; const dt = clamp((q - last) / 1000, 0, .5); last = q; const age = (q - S.t0) / 1000, mx = here(q), R = size(S.sc); S.hu -= dt * (.021 + min(.03, age * .00016)) * (S.sl ? 1.9 : 1); if (S.hu <= 0) { S.hu = 0; S.ov = q; ev("over", 0); return; }
      if (!S.sl && q > nextSl) { S.sl = q; go(0, q, 170); nextGo = q + 9000; ev("sleep", 0); } if (q > nextIt) { if (S.it.length < 7) spawn(q); nextIt = q + max(900, 2500 - age * 13) * (.7 + rnd() * .6); }
      S.it = S.it.filter(o => { const p = at(o, q); if (p.x < -w[0] - 40 || p.x > w[1] + 40 || p.y > h + 50 || q - o[7] > LIFE) return false; if (p.y < FLOOR + 26 && o[5] < 0) { o[2] = p.x; o[3] = FLOOR + 26; o[4] *= .5; o[5] = 0; o[6] = q; } if (S.sl || q < busy) return true; if (abs(p.x - mx) < 46 + R * .32 && p.y < FLOOR + R * 1.35 + 200) { const g = KIND[o[1]] > 0; busy = q + 420; S.hu = clamp(S.hu + (g ? .15 : -.2), 0, 1); if (g) S.sc++; ev(g ? "yum" : "bah", round(p.x), round(p.y), o[1]); aim = 0; if (!g) go(mx + (mx < 0 ? 1 : -1) * min(260, w[side(mx)] * .8), q, 260); return false; } return true; });
      if (S.sl) return; if (q > nextGo) { nextGo = q + 9000 + rnd() * 7000; const o = side(mx) ? -1 : 1; go(o * w[o < 0 ? 0 : 1] * (.3 + rnd() * .4), q, speed(q) * 1.7); aim = -1; ev("cross", 0); return; } if (aim === -1 && q < S.m.t1) return; if (q < busy) return;
      // he walks to whatever is nearest on his own phone, and he isn't clever: chillies too
      const own = S.it.map(o => [o, at(o, q)]).filter(([, p]) => side(p.x) === side(mx) && p.y < h).sort((a, b) => abs(a[1].x - mx) - abs(b[1].x - mx))[0]; if (own) { if (aim !== own[0][0] || abs(S.m.x1 - lim(own[1].x)) > 26) { aim = own[0][0]; go(own[1].x, q); } } else if (q > S.m.t1 + 900) { aim = 0; const s = side(mx); go((s ? 1 : -1) * w[s] * (.2 + rnd() * .6), q, 60); } } }; }
// two clocks that don't agree: everybody tells the smallest delay they saw, half the difference is how far the clocks are apart
export function clock() { let l = []; return { heard(theirs, mine) { l.push(mine - theirs); if (l.length > 60) l.shift(); }, get least() { return l.length ? min(...l) : null; }, get n() { return l.length; } }; }
export const apart = (mine, theirs) => mine === null || theirs === null || theirs === undefined ? 0 : (mine - theirs) / 2; // my clock minus theirs

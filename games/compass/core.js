// Compass Arena rules without a screen: angles, the bots, city directions. Checked by tools/compass/test.js
(function (root) {
  const rng = seed => { let s = seed >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const turn = (a, b) => ((b - a + 540) % 360 + 360) % 360 - 180;   // how far to turn from a to b, -180 to 180
  const CONE = 16;
  // each bot is decided by its number alone, so two phones with the same seed meet exactly the same ones at the same second
  const KIND = [{ n: "walker", sp: 1, hp: 1, pts: 50 }, { n: "runner", sp: 1.9, hp: 1, pts: 90 }, { n: "tank", sp: .6, hp: 3, pts: 160 }, { n: "ghost", sp: 1, hp: 1, pts: 120 }];
  function bot(seed, i, race) {
    const r = rng(seed * 7919 + i * 104729), wave = race ? 3 + (i / 14 | 0) : 1 + (i / 8 | 0), x = r(), k = wave > 3 && x < .16 ? 2 : wave > 2 && x < .3 ? 3 : wave > 1 && x < .55 ? 1 : 0;
    return { i, k, kind: KIND[k], hp: KIND[k].hp, at: race ? i * 1.15 : bornAt(i), b: r() * 360, drift: (r() - .5) * 14, d: 1, sp: .085 * KIND[k].sp * (1 + wave * .07), hit: 0 };
  }
  const bornAt = i => { let t = 0; for (let q = 1; q <= i; q++) t += Math.max(.55, 2.5 - (q / 8 | 0) * .17); return t; };
  function hunt(seed, race) { return { seed, race, t: 0, i: 0, bots: [], score: 0, hits: 0, shots: 0, lives: 3, combo: 0, over: false, ev: [], fire: 0 }; }
  function step(g, dt) {
    if (g.over) return; g.t += dt; g.fire = Math.max(0, g.fire - dt);
    for (;;) { const b = bot(g.seed, g.i, g.race); if (b.at > g.t) break; g.bots.push(b); g.i++; g.ev.push({ t: "in", b }); }
    for (const b of g.bots) { b.d -= b.sp * dt; b.b = (b.b + b.drift * dt + 360) % 360; b.hit = Math.max(0, b.hit - dt);
      if (b.d <= .1 && b.hp > 0) { b.hp = 0; b.gone = 1; g.combo = 0; g.ev.push({ t: "ouch", b }); if (!g.race && --g.lives <= 0) { g.over = true; g.ev.push({ t: "over" }); } } }
    g.bots = g.bots.filter(b => b.hp > 0);
    if (g.race && g.t >= 60) { g.over = true; g.ev.push({ t: "over" }); }
  }
  const aimed = (g, h) => g.bots.filter(b => Math.abs(turn(h, b.b)) < CONE && b.d < .97).sort((a, b) => a.d - b.d)[0] || null;
  function fire(g, h) {
    if (g.over || g.fire > 0) return null; g.fire = .22; g.shots++; const b = aimed(g, h);
    if (!b) { g.combo = 0; g.ev.push({ t: "miss" }); return null; }
    b.hp--; b.hit = .15; if (b.hp > 0) { b.d = Math.min(1, b.d + .06); g.ev.push({ t: "hurt", b }); return b; }
    g.combo++; g.hits++; const p = Math.round(b.kind.pts * (1 + Math.min(g.combo - 1, 10) * .1)); g.score += g.race ? 1 : p; g.ev.push({ t: "down", b, p }); return b;
  }
  // the real direction along the shortest way round the globe, and the distance in km
  const CITIES = [["Tokyo", 35.68, 139.69], ["London", 51.51, -.13], ["New York", 40.71, -74.01], ["Sydney", -33.87, 151.21], ["Cairo", 30.04, 31.24], ["Rio de Janeiro", -22.91, -43.17], ["Paris", 48.86, 2.35], ["Dubai", 25.2, 55.27], ["Moscow", 55.76, 37.62], ["Cape Town", -33.92, 18.42], ["Singapore", 1.35, 103.82], ["Bangkok", 13.76, 100.5], ["Seoul", 37.57, 126.98], ["Jakarta", -6.21, 106.85], ["Mumbai", 19.08, 72.88], ["Beijing", 39.9, 116.41], ["Manila", 14.6, 120.98], ["Istanbul", 41.01, 28.98], ["Los Angeles", 34.05, -118.24], ["Perth", -31.95, 115.86], ["Riyadh", 24.71, 46.68], ["Auckland", -36.85, 174.76], ["Nairobi", -1.29, 36.82], ["Mexico City", 19.43, -99.13]];
  const HOMES = [["Kuala Lumpur", 3.14, 101.69], ...CITIES];
  const R = Math.PI / 180;
  const bearing = (a, b, c, d) => { const y = Math.sin((d - b) * R) * Math.cos(c * R), x = Math.cos(a * R) * Math.sin(c * R) - Math.sin(a * R) * Math.cos(c * R) * Math.cos((d - b) * R); return (Math.atan2(y, x) / R + 360) % 360; };
  const km = (a, b, c, d) => { const h = Math.sin((c - a) * R / 2) ** 2 + Math.cos(a * R) * Math.cos(c * R) * Math.sin((d - b) * R / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
  const points = off => Math.max(0, Math.round(1000 * (1 - Math.min(1, Math.abs(off) / 90)) ** 1.6));
  const C = { rng, turn, CONE, KIND, bot, hunt, step, aimed, fire, CITIES, HOMES, bearing, km, points };
  if (typeof module !== "undefined") module.exports = C; else root.CA = C;
})(this);

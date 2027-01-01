// Skyhook: the eight missions and the extra job (the flying bank), moving, shooting, the hook, the robots and the captain. No drawing in here, so tools/skyhook/test.js can play it without a screen.
// Forward is -z. A box is x and z in the middle, y at the bottom. Looks (k): 0 plain, 1 metal panels, 2 wood crate, 3 hazard stripes, 4 glowing, 5 tarmac, 6 grating, 7 container ribs, 8 plane skin, 9 glass
(function (root) {
  "use strict";
  const C = {}, hyp = Math.hypot, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), PI = Math.PI;
  C.DIFF = { easy: { n: "Easy", dmg: .6, hp: .8, acc: .15, busy: 2, cool: 1.25, regen: 30 }, normal: { n: "Agent", dmg: 1.25, hp: 1.1, acc: .085, busy: 3, cool: 1, regen: 22 }, hard: { n: "Legend", dmg: 2.1, hp: 1.35, acc: .05, busy: 4, cool: .75, regen: 12 } };
  C.GUNS = { pistol: { n: "Pistol", dmg: 26, rate: .26, mag: 12, rel: .9, spread: .006 }, rifle: { n: "Rifle", dmg: 17, rate: .095, mag: 30, rel: 1.3, spread: .02, auto: true }, rocket: { n: "Launcher", dmg: 170, rate: .5, mag: 1, rel: 1.7, spread: 0 } };
  const FOE = { tin: { hp: 66, r: .5, h: 1.8, sp: 3.1 }, shield: { hp: 90, r: .55, h: 1.8, sp: 2 }, sniper: { hp: 50, r: .5, h: 1.8, sp: 0 }, elite: { hp: 120, r: .5, h: 1.8, sp: 4.6 }, drone: { hp: 38, r: .55, h: .7, sp: 5.4, fly: true }, brute: { hp: 380, r: .95, h: 2.7, sp: 3.4 },
    biker: { hp: 70, r: .8, h: 1.7, sp: 0, ride: true }, van: { hp: 420, r: 1.7, h: 2.6, sp: 0, ride: true }, jet: { hp: 150, r: 3.2, h: 2, sp: 46, fly: true },
    ace: { hp: 900, r: .55, h: 1.95, sp: 4.4, boss: true }, deuce: { hp: 1100, r: .7, h: 2.1, sp: 4, boss: true }, heli: { hp: 1500, r: 2.6, h: 2.4, sp: 9, fly: true, boss: true }, walker: { hp: 2400, r: 1.9, h: 5, sp: 2.6, boss: true }, foreman: { hp: 1900, r: 1.05, h: 3, sp: 3.6, boss: true }, twin: { hp: 850, r: .6, h: 1.9, sp: 7, fly: true, boss: true }, vale: { hp: 2600, r: .55, h: 1.95, sp: 4.4, boss: true }, raptor: { hp: 620, r: 2.7, h: 2, sp: 14, fly: true, boss: true } };
  C.FOE = FOE;
  // side jobs: three extra things to try in each mission. Each one pays one token, once. [kind, number, words]
  C.JOBS = [
    [["sneak", 4, "Take down 4 guards from behind"], ["heads", 5, "Land 5 headshots"], ["time", 180, "Finish in under 3:00"]],
    [["deaths", 0, "Never go down"], ["took", 120, "Take less than 120 damage"], ["dodges", 4, "Dodge 4 shots at the last moment"]],
    [["heads", 6, "Land 6 headshots"], ["kicks", 3, "Kick 3 robots"], ["deaths", 0, "Never go down"]],
    [["emps", 4, "Zap 4 robots with sparks"], ["heads", 8, "Land 8 headshots"], ["deaths", 0, "Never go down"]],
    [["yanks", 4, "Hook 4 robots off their feet"], ["took", 150, "Take less than 150 damage"], ["time", 150, "Finish in under 2:30"]],
    [["deaths", 0, "Never go down"], ["dodges", 5, "Dodge 5 shots at the last moment"], ["time", 150, "Finish in under 2:30"]],
    [["yanks", 3, "Hook Vale out of the air 3 times"], ["took", 150, "Take less than 150 damage"], ["deaths", 0, "Never go down"]],
    [["rings", 18, "Fly through 18 rings"], ["deaths", 0, "Never go down"], ["bumps", 0, "Never get hit"]],
    [["heads", 6, "Land 6 headshots"], ["took", 150, "Take less than 150 damage"], ["time", 150, "Finish in under 2:30"]]];
  // Dot's workshop: gear bought with those tokens. [id, name, words, price]
  C.GEAR = [["vest", "Padded coat", "Hits hurt 15% less", 2], ["hands", "Quick hands", "Reload a third faster", 2], ["soles", "Soft shoes", "Pistol shots are silent and guards notice you slower", 2], ["pouch", "Spark pouch", "Carry 4 sparks, and they come back faster", 3], ["boots", "Spring boots", "Dodge again sooner", 3], ["sights", "Sharp sights", "Headshots hit much harder", 3], ["line", "Long line", "Your hook reaches further", 4], ["clock", "Dot's pocket watch", "Slow motion lasts longer", 4]];
  C.job = (G, j) => { const k = j[0], n = j[1]; if (k === "time") return G.t < n; if (k === "deaths") return G.deaths <= n; if (k === "took") return G.took < n; if (k === "rings") return !!G.fall && G.fall.rings >= n; if (k === "bumps") return G.bumps <= n; if (k === "sneak") return G.sneaks >= n; if (k === "heads") return G.heads >= n; if (k === "kicks") return G.kicks >= n; if (k === "yanks") return G.yanks >= n; if (k === "emps") return G.emps >= n; if (k === "dodges") return G.dodges >= n; return false; };

  // ---------- building ----------
  function maker() {
    const W = { boxes: [], decor: [], hooks: [], foes: [], tapes: [], items: [], steps: [], groups: { "": { x: 0, y: 0, z: 0 } }, killY: -14, sky: 0, lamps: [], lasers: [], cars: [], guns: ["pistol"] };
    W.B = (x, y, z, w, h, d, c, k = 0, o = {}) => { const b = { x0: x - w / 2, x1: x + w / 2, y0: y, y1: y + h, z0: z - d / 2, z1: z + d / 2, c, k, g: W.groups[o.g || ""] || (W.groups[o.g] = { x: 0, y: 0, z: 0, n: o.g }), gn: o.g || "", ghost: !!o.ghost, id: o.id }; W.boxes.push(b); return b; };
    W.D = (x, y, z, w, h, d, c, k = 0, rx = 0, ry = 0, rz = 0, g = "") => { W.groups[g] = W.groups[g] || { x: 0, y: 0, z: 0, n: g }; W.decor.push({ x, y, z, w, h, d, c, k, rx, ry, rz, gn: g }); };   // only for looks: y in the middle, can be turned
    W.H = (x, y, z, to, o = {}) => { const h = { x, y, z, to, g: W.groups[o.g || ""] || (W.groups[o.g] = { x: 0, y: 0, z: 0, n: o.g }), on: !o.off, id: o.id, reach: o.reach || 46 }; W.hooks.push(h); return h; };
    W.F = (kind, x, y, z, tag, o = {}) => W.foes.push({ kind, x, y, z, tag, ...o });
    W.T = (x, y, z, id, g) => W.tapes.push({ x, y, z, id, g: W.groups[g || ""] || (W.groups[g] = { x: 0, y: 0, z: 0, n: g }) });
    W.I = (x, y, z, kind) => W.items.push({ x, y, z, kind });
    W.L = (x0, y, z0, x1, z1, o = {}) => W.lasers.push({ x0, z0, x1, z1, y, h: o.h || 0, on: true, t: o.t || 0, up: o.up || 0, off: o.off || 0, move: o.move || 0, dz: 0 });   // a red beam. up/off: seconds on and off; move: how far it slides
    W.S = o => { W.steps.push(o); return o; };
    return W;
  }
  const CR = ["#c98a4b", "#b97a3e", "#d59a5a"], CT = ["#d8553a", "#2f8f86", "#e0a52e", "#4a63b0", "#8d4a78"];
  // the outside of a big plane, flat on top so it can be walked on. z0 is the tail, going to z0-len at the nose
  function hull(W, x, y, z0, len, w, c, c2, g) {
    W.B(x, y - 3, z0 - len / 2, w, 3, len, c, 8, { g }); W.D(x, y - 6, z0 - len / 2, w + 5, 5, len - 2, c, 8, 0, 0, 0, g); for (const s of [-1, 1]) W.D(x + s * (w / 2 + .85), y - 1.95, z0 - len / 2, 3.6, 3.6, len - .6, c, 8, 0, 0, PI / 4, g); W.D(x, y - 9, z0 - len / 2, w - 1, 3, len - 6, c2, 8, 0, 0, 0, g);
    for (const s of [-1, 1]) W.D(x + s * (w / 2 + 2.52), y - 5.2, z0 - len / 2, .1, .7, len - 12, c2, 0, 0, 0, 0, g);
  }
  function nose(W, x, y, z, w, c, c2, g) { W.D(x, y - 4.2, z - 3, w + 2.6, 6.6, 8, c, 8, 0, 0, 0, g); W.D(x, y - 4.8, z - 8, w - .6, 5, 7, c, 8, 0, 0, 0, g); W.D(x, y - 5.4, z - 12, w - 4, 3.2, 4, c2, 8, 0, 0, 0, g); W.D(x, y - 2.5, z - 5.4, w - 1.4, 2.1, 5, "#1d3246", 9, -.42, 0, 0, g); }
  function tail(W, x, y, z, k, c, c2, g) { W.D(x, y + 5 * k, z - 4 * k, .8 * k, 11 * k, 8 * k, c, 8, -.3, 0, 0, g); W.D(x, y + 9.6 * k, z - 1.8 * k, 1 * k, 3 * k, 6.4 * k, c2, 0, -.3, 0, 0, g); W.D(x, y + 1 * k, z - 3 * k, 20 * k, .5 * k, 4.6 * k, c, 8, 0, 0, 0, g); }
  // a small plane: 26 long, a flat back and wide wings to stand on. (x, z) is its middle
  function jumper(W, n, x, y, z, c, c2, o = {}) {
    const g = "p" + n, L = o.len || 26, w = o.w || 6; hull(W, x, y, z + L / 2, L, w, c, c2, g); nose(W, x, y, z - L / 2, w, c, c2, g); for (const s of [-1, 1]) { W.D(x + s * 4.6, y + 1.9, z + L / 2 - 1.6, .5, 5.4, 4, c, 8, -.3, 0, s * -.2, g); W.D(x + s * 5.1, y + 4.5, z + L / 2 - .7, .6, 1.5, 3.4, c2, 0, -.3, 0, s * -.2, g); } W.D(x, y - .9, z + L / 2 - 1.4, 13, .4, 3.4, c, 8, 0, 0, 0, g);
    W.B(x, y - .7, z, w + 26, .7, 7, c, 8, { g }); for (const s of [-1, 1]) { W.D(x + s * 8.4, y - 2, z - 1.4, 2.2, 2.2, 6, c2, 8, 0, 0, 0, g); W.D(x + s * 8.4, y - 2, z - 4.6, 1.5, 1.5, .5, "#20222c", 0, 0, 0, 0, g); W.B(x + s * (w / 2 + 12.2), y, z, 1, .06, 6.6, c2, 0, { g, ghost: true }); }
    W.H(x, y + 1.6, z + L / 2 - 1.2, [x, y, z + L / 2 - 4], { g, id: g, reach: 60 }); W.D(x, y + .7, z + L / 2 - 1.2, .22, 1.5, .22, "#ffd23f", 3, 0, 0, 0, g);
    W.planes = W.planes || []; W.planes.push({ n: g, x, y, z, L, w, sink: o.sink ?? 15, t: -1, sway: o.sway || 0 }); return g;
  }

  // ---------- 1. the gala: get in, get the flight plan, get out ----------
  function gala() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.id = "gala"; W.sky = 5; W.spawn = [0, 0, -3, 0]; W.killY = -12; W.guns = ["pistol"]; const stone = "#cfc4d8", dark = "#2b2a45", gold = "#ffd23f", wall = "#e8dccb", red = "#a8324a";
    // the garden on the cliff
    B(0, -8, -22, 46, 8, 48, "#5d6a7a", 1); D(0, .03, -22, 6, .06, 44, "#e8dccb", 1); for (const q of [-1, 1]) { D(q * 13, .04, -22, 18, .08, 40, "#3f7f5a", 0); B(q * 22.6, 0, -22, .8, 1.1, 48, stone, 1); } B(0, 0, 1.6, 46, 1.1, .8, stone, 1);
    B(0, 0, -22, 5.6, .7, 5.6, stone, 1); B(0, .7, -22, 2, 1.5, 2, stone, 1); D(0, 2.4, -22, 3, .3, 3, stone, 0); D(0, .74, -22, 4.8, .06, 4.8, "#6fd0e0", 4);
    const hedge = (x, z, w, d) => { B(x, 0, z, w, 1.5, d, "#2f6b4a", 0); }; hedge(-7, -9, 6, 1.4); hedge(7, -9, 6, 1.4); hedge(-8, -16, 1.4, 6); hedge(8, -16, 1.4, 6); hedge(-13, -24, 7, 1.4); hedge(13, -24, 7, 1.4); hedge(-7, -31, 6, 1.4); hedge(7, -31, 6, 1.4); hedge(-16, -33, 1.4, 6); hedge(16, -33, 1.4, 6);
    for (const q of [-1, 1]) for (const z of [-5, -20, -36]) { B(q * 4.4, 0, z, .4, 2.6, .4, dark, 0); D(q * 4.4, 2.8, z, .7, .6, .7, "#ffdf9a", 4); }
    // the villa
    B(0, -8, -84, 46, 8, 80, "#5d6a7a", 1); for (const q of [-1, 1]) { B(q * 11.5, 0, -44, 17, 8, .8, wall, 1); B(q * 19.6, 0, -57, .8, 8, 26, wall, 1); for (let i = 0; i < 3; i++) { D(q * (6.6 + i * 4.6), 4, -43.5, 2.4, 4.4, .12, "#ffcf87", 4); D(q * (6.6 + i * 4.6), 4, -43.4, .2, 4.4, .14, dark, 0); } D(q * 3.4, 3.6, -42.8, .9, 7.2, .9, "#fff6ea", 0); } B(0, 4.6, -44, 6, 3.4, .8, wall, 1); D(0, 8.3, -43.4, 42, .7, 1.4, gold, 0); B(0, 8, -57, 40, .5, 27, "#d8c6b4", 1); D(0, .03, -57, 38, .04, 25, "#7a2438", 0); D(0, .05, -56, 5, .04, 25, gold, 0); D(0, .06, -56, 4.4, .05, 25, red, 0);
    for (const q of [-1, 1]) for (const z of [-50, -64]) { B(q * 8, 0, z, 1.3, 8, 1.3, "#fff6ea", 0); D(q * 8, .4, z, 1.8, .8, 1.8, gold, 0); D(q * 8, 7.6, z, 1.8, .8, 1.8, gold, 0); }
    for (const [x, z] of [[-13, -51], [13, -51], [-13, -62], [13, -62], [-4.4, -57], [4.4, -57]]) { B(x, 0, z, 3.4, 1.05, 2, "#5a3424", 2); D(x, 1.08, z, 3.1, .08, 1.7, "#1f7a58", 0); D(x + .6, 1.2, z, .5, .2, .3, red, 0); D(x - .7, 1.18, z + .3, .3, .14, .3, gold, 0); } for (const z of [-50, -57, -64]) { D(0, 7, z, 2.2, .3, 2.2, gold, 0); D(0, 6.6, z, 1.6, .5, 1.6, "#fff0c4", 4); }
    for (const q of [-1, 1]) B(q * 11.4, 0, -70, 17.2, 8, .8, wall, 1); B(0, 4, -70, 5.8, 4, .8, wall, 1); D(0, 4.1, -69.5, 5, .3, .2, gold, 0);
    // the laser hall
    for (const q of [-1, 1]) { B(q * 3.4, 0, -83, .8, 5, 26, "#4a4668", 1); D(q * 2.95, 2.4, -83, .08, .3, 25, "#ff5a4a", 0); } B(0, 4.6, -83, 7.6, .5, 26, "#4a4668", 1); D(0, .03, -83, 6, .05, 26, "#3a3a58", 1); for (let i = 0; i < 4; i++) D(0, 4.5, -74 - i * 6, 1.6, .12, .5, "#bfe6ff", 4);
    W.L(-3, .5, -74, 3, -74, { up: 1.6, off: 1.5 }); W.L(-3, 1.3, -74, 3, -74, { up: 1.6, off: 1.5 }); W.L(-3, .45, -78.4, 3, -78.4); W.L(-3, .5, -82, 3, -82, { up: 1.1, off: 1.2, t: .6 }); W.L(-3, 1.3, -82, 3, -82, { up: 1.1, off: 1.2, t: .6 }); W.L(-3, .5, -86, 3, -86, { move: 2.6 }); W.L(-3, .45, -91, 3, -91); W.L(-3, 1.3, -93, 3, -93, { up: 1, off: 1.1 }); W.L(-3, .5, -93, 3, -93, { up: 1, off: 1.1 });
    // the vault room, all glass at the far end
    for (const q of [-1, 1]) { B(q * 9.6, 0, -96, 11.8, 9, .8, wall, 1); B(q * 15.4, 0, -109, .8, 9, 27, wall, 1); B(q * 10.6, 0, -122.4, 9.4, 9, .8, wall, 1); for (const z of [-102, -116]) { B(q * 9, 0, z, 1.5, 9, 1.5, "#fff6ea", 0); D(q * 9, .5, z, 2.1, 1, 2.1, gold, 0); } D(q * 14.9, 4.5, -109, .12, 4, 18, "#ffcf87", 4); } B(0, 4.6, -96, 7.6, 4.4, .8, wall, 1); B(0, 9, -109, 31.6, .5, 27.6, "#d8c6b4", 1); D(0, .03, -109, 30, .05, 26, "#2f3358", 1); D(0, .06, -109, 14, .05, 14, gold, 0, 0, .785); D(0, .08, -109, 13, .05, 13, "#3d4270", 1, 0, .785);
    B(0, 0, -109, 2, 1, 2, dark, 1); D(0, 1.05, -109, 1.6, .1, 1.6, "#bfe6ff", 4); B(0, 0, -122.4, 12, 9, .4, "#bfe6ff", 9, { g: "glass" }); for (let i = 0; i < 5; i++) D(-4.8 + i * 2.4, 4.5, -122.1, .16, 9, .2, dark, 0, 0, 0, 0, "glass"); I(0, 1.7, -109, "plan");
    B(0, -1, -127, 13, 1, 9, stone, 1); for (const q of [-1, 1]) B(q * 6.2, 0, -127, .5, 1, 9, stone, 1); H(0, 3.4, -146, [0, -5, -176], { id: "wire", off: true, reach: 60 }); D(0, 3.9, -146, .3, 1, .3, dark); D(0, -1.2, -161, .1, .1, 33, dark, 0, -.27); B(0, -6, -180, 12, 1, 12, "#5d6a7a", 5); D(0, -4.3, -183, .8, 1.3, 2.6, gold, 0); D(0, -4.7, -181.6, .3, 1, 1, dark, 0); D(0, -4.7, -184.4, .3, 1, 1, dark, 0); D(0, -3.6, -183.7, 1.4, .1, .1, dark, 0);
    F("tin", -8, 0, -13, "out", { patrol: [[-10, -12], [-10, -20], [-5, -20], [-5, -12]] }); F("tin", 10, 0, -28, "out", { patrol: [[11, -28], [3, -28], [3, -17], [11, -20]] }); F("tin", 0, 0, -39, "out", { patrol: [[-6, -39], [6, -39]] }); F("shield", -14, 0, -38, "out", { patrol: [[-19, -38], [-12, -38], [-12, -28], [-19, -28]] });
    F("tin", -10, 0, -56, "in", { patrol: [[-10, -48], [-10, -66], [-3, -66], [-3, -48]] }); F("elite", 10, 0, -58, "in", { patrol: [[10, -66], [10, -48], [2, -48], [2, -66]] }); F("shield", 0, 0, -67, "in"); F("tin", 16, 0, -56, "in", { patrol: [[17, -48], [17, -66]] });
    for (const [x, z] of [[-3, -47], [3, -47], [0, -49]]) F("elite", x, 0, z, "alarm"); F("ace", -8, 0, -118, "duo"); F("deuce", 8, 0, -118, "duo"); T(-20, .9, -8, "t11"); T(17, .9, -67.6, "t12"); I(-18, .8, -20, "health"); I(-17, .8, -67, "health"); I(-13, .8, -98.4, "health"); I(13, .8, -98.4, "health"); I(13, .8, -119, "health"); I(-13, .8, -119, "health");
    S({ goal: "Get into the villa unseen", at: [0, 0, -47], r: 3, stealth: true, cp: [0, 0, -3, 0], say: ["n0", "n1", "n2", "n3"], wake: ["out"], way: [[0, -6], [3.2, -12], [3.4, -26], [2, -34], [0, -40], [0, -47]] });
    S({ goal: "Cross the casino", at: [0, 0, -72], r: 2.2, stealth: true, cp: [0, 0, -46.4, 0], say: ["n4"], wake: ["in"], way: [[0, -50], [1, -60], [0, -69], [0, -72]] });
    S({ goal: "Get past the lasers", at: [0, 0, -98], r: 2.4, cp: [0, 0, -71.6, 0], say: ["n5"], lasers: true, way: [["gate", 0, -72.6, 0], [0, -76.2], ["jump", 0, -79.6], ["gate", 0, -80.6, 3], [0, -83.6], ["gate2", 0, -84, 5], [0, -89.8], ["jump", 0, -92.05], ["gate", 0, -92.05, 7], [0, -96], [0, -98]] });
    S({ goal: "Take the flight plan", item: "plan", cp: [0, 0, -98, 0], way: [[0, -106.4]] });
    S({ goal: "Beat Ace and Deuce", kill: "duo", boss: "duo", name: ["Ace and Deuce", "Vale's bodyguards"], cp: [0, 0, -100, 0], say: ["n6", "n7"], enter: G => ev(G, "alarm"), way: [[-4, -101], [4, -101], [6, -109], [-6, -109]], loop: true });
    S({ goal: "Jump out and hook the wire", at: [0, -5, -176], r: 6, cp: [0, 0, -112, 0], say: ["n8", "n9"], enter: G => { G.W.groups.glass.y = -60; ev(G, "smash", { x: 0, y: 4, z: -122 }); hookOn(G, "wire"); }, way: [[4, -112], [4, -118], [0, -127], ["hook"]] });
    S({ goal: "", wait: 2.6, say: ["n10"] });
    W.intro = [[[-30, 14, 16], [0, 4, -40]], [[18, 5, -48], [0, 1, -60]], [[0, 3, 3], [0, 1, -14]]]; W.lamps = [[0, 6, -57, "#ffd9a0", 40], [0, 3.6, -83, "#9fc4ff", 14], [0, 7, -109, "#ffdcae", 44]]; return W;
  }

  // ---------- 2. the chase: a motorbike, a mountain road, and everyone shooting ----------
  function chase() {
    const W = maker(), { B, D, F, S } = W, P = 240; W.id = "chase"; W.sky = 6; W.ride = true; W.P = P; W.spawn = [0, 0, 0, 0]; W.killY = -30; W.guns = ["pistol", "rifle"]; W.half = 7.2; W.gaps = [];
    // the same 240 metres of coast road, over and over, so a boss fight can go on for as long as it needs
    for (let k = -1; k < 12; k++) { const z = -k * P, broken = k === 5; if (broken) { W.gaps.push([z - 96, z - 118]); B(0, -1, z - 48, 17, 1, 96, "#6a6880", 5); B(0, -1, z - 179, 17, 1, 122, "#6a6880", 5); D(0, .5, z - 90, 12, .3, 12, "#ffd23f", 3, .19); W.ramp = [z - 84, z - 96]; for (const q of [-1, 1]) D(q * 4, -14, z - 107, 2, 26, 2, "#8a8fa6", 1); } else B(0, -1, z - P / 2, 17, 1, P, "#6a6880", 5);
      for (let i = 0; i < 24; i++) if (!(broken && i > 8 && i < 12)) { D(0, .03, z - i * 10 - 3, .3, .04, 4, "#fff1dc", 0); for (const q of [-1, 1]) D(q * 8.6, .55, z - i * 10 - 5, .3, .5, 9.4, i % 6 ? "#c9c0d4" : "#ff6f4f", 0); }
      for (let i = 0; i < 8; i++) { const h = 12 + (i * 53 % 17), zz = z - i * 30 - 14; D(24 + i % 3 * 3, h / 2 - 3, zz, 26, h, 28, i % 2 ? "#6b4a70" : "#7c5478", 0, 0, i % 3 * .1 - .1); D(33 + i % 2 * 6, h * .9, zz - 8, 24, h * 1.3, 24, "#5a3f68", 0, 0, .2); D(12.4 + i % 2, 1.6, zz + 6, 1, 4, 1, "#5a3424", 0); D(12.4 + i % 2, 4.6, zz + 6, 3.4, 3.4, 3.4, i % 2 ? "#3f7f5a" : "#4f9266", 0, .2, i, .2); }
      D(-9.4, 3.4, z - 40, .3, 7, .3, "#2b2a45"); D(-8.2, 6.8, z - 40, 2.6, .2, .3, "#2b2a45"); D(-7.4, 6.6, z - 40, .9, .2, .5, "#ffdf9a", 4); D(-9.4, 3.4, z - 160, .3, 7, .3, "#2b2a45"); D(-8.2, 6.8, z - 160, 2.6, .2, .3, "#2b2a45"); D(-7.4, 6.6, z - 160, .9, .2, .5, "#ffdf9a", 4);
      if (k % 4 === 2) { for (const q of [-1, 1]) D(q * 10, 4, z - 200, 3, 8, 40, "#5a3f68", 0); D(0, 9, z - 200, 23, 3, 40, "#5a3f68", 0); D(0, 7.4, z - 200, 3, .1, 36, "#ffdf9a", 4); } }
    for (let i = 0; i < 3; i++) F("biker", 0, 0, 14, "k1", { n2: i }); for (let i = 0; i < 2; i++) F("biker", 0, 0, 14, "k2", { n2: i }); F("van", 0, 0, -80, "k2", { n2: 0 }); for (let i = 0; i < 3; i++) F("biker", 0, 0, 14, "k3", { n2: i }); F("van", 0, 0, -80, "k3", { n2: 0 }); F("van", 0, 0, -110, "k3", { n2: 1 }); F("heli", 30, 16, -40, "hx");
    S({ goal: "Lose them", kill: "k1", cp: [0, 0, 0, 0], say: ["o0", "o1", "o2"], loopz: -480, cars: 1 });
    S({ goal: "Stop the van", kill: "k2", cp: [0, 0, -240, 0], say: ["o3"], loopz: -480, cars: 1 });
    S({ goal: "The bridge is out. Hit the ramp!", reach: -1330, cp: [0, 0, -960, 0], say: ["o4", "o5"], cars: 1 });
    S({ goal: "Stop both vans", kill: "k3", cp: [0, 0, -1440, 0], say: ["o6"], loopz: -1920, cars: 1 });
    S({ goal: "Bring down the helicopter", kill: "hx", boss: "hx", name: ["The Kestrel", "Hook it when it drops low"], cp: [0, 0, -1680, 0], say: ["o7"], loopz: -2160 });
    S({ goal: "", wait: 3, say: ["o8", "o9"] });
    W.intro = [[[-20, 6, -40], [0, 1, -6]], [[6, 2, -22], [0, 1, 0]], [[0, 3, 7], [0, 1.4, -12]]]; return W;
  }

  // ---------- 3. the runway ----------
  function runway() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.id = "runway"; W.guns = ["pistol", "rifle"]; W.sky = 0; W.spawn = [0, 0, -3, 0]; W.killY = -8;
    B(0, -1, -150, 190, 1, 420, "#5a5a70", 5); D(0, .02, -240, 26, .04, 260, "#3e3e52", 5); for (let i = 0; i < 14; i++) D(0, .05, -130 - i * 17, .8, .04, 8, "#fff1dc", 0);
    for (const s of [-1, 1]) for (let i = 0; i < 11; i++) { D(s * 13.6, .25, -120 - i * 24, .4, .5, .4, i % 2 ? "#ffd23f" : "#ff6f4f", 4); }
    // the fence and the gate
    for (const s of [-1, 1]) { B(s * 13, 0, -14, 20, 3.4, .5, "#7b7f97", 6); B(s * 3.4, 0, -14, 1, 4.2, 1, "#ffd23f", 3); } D(0, 4.5, -14, 8, .7, .8, "#2b2a45", 1); D(0, 4.5, -13.55, 5.6, .34, .06, "#ffd23f", 4); for (const s of [-1, 1]) B(s * 23, 0, 6, .5, 3.4, 41, "#7b7f97", 6);
    B(-10, 0, -4, 7, 3.6, 6, "#c7533b", 7); D(-10, 3.8, -4, 7.6, .4, 6.6, "#2b2a45", 1); B(8, 0, -6, 2, 1.6, 2, CR[0], 2); B(9.8, 0, -7, 1.6, 1.2, 1.6, CR[1], 2);
    F("tin", 2, 0, -27, "gate", { sleepy: true }); B(-3, 0, -23, 2.4, 1.2, 1.2, "#ffd23f", 3);
    // the container yard
    const cont = (x, z, r, c, y = 0) => B(x, y, z, r ? 9 : 3, 3, r ? 3 : 9, c, 7);
    cont(-9, -40, 0, CT[0]); cont(-9, -40, 0, CT[2], 3); cont(8, -39, 1, CT[1]); cont(14, -52, 0, CT[3]); cont(-2, -52, 1, CT[4]); cont(-15, -58, 1, CT[1]); cont(6, -64, 0, CT[2]); cont(6, -64, 0, CT[0], 3); cont(-7, -70, 1, CT[3]); cont(17, -70, 1, CT[4]); cont(-20, -46, 0, CT[3]);
    for (const [x, z] of [[1, -40], [2.4, -40.4], [-12, -49], [11, -61], [0, -62], [-1.4, -61.6], [13, -76], [-13, -77], [1, -77]]) B(x, 0, z, 1.3, 1.3, 1.3, CR[(x * 7 + 99 | 0) % 3], 2);
    for (const s of [-1, 1]) B(s * 26, 0, -60, .5, 3.4, 92, "#7b7f97", 6);
    F("tin", 3, 0, -47, "yard", { patrol: [[3, -47], [3, -34]] }); F("shield", -6, 0, -60, "yard"); F("tin", 11, 0, -68, "yard"); F("elite", -2, 0, -80, "yard"); F("tin", -12, 0, -74, "yard"); F("sniper", 6, 6, -64, "yard"); F("walker", 0, 0, -86, "gk"); I(-21, .8, -80, "health"); I(21, .8, -38, "health"); I(-22, .8, -36, "ammo"); I(20, .8, -78, "ammo"); T(19, .9, -47, "t1");
    // the hangar
    B(0, 0, -112, 38, 8, 40, "#d9cdbb", 1); D(0, 3.2, -91.9, 22, 6.4, .3, "#2b2a45", 7); D(0, 7.1, -91.9, 38, .5, .4, "#ff6f4f", 3); D(-13.5, 5.2, -91.8, 7, 2.2, .1, "#ff6f4f", 0); for (const s of [-1, 1]) B(s * 18.6, 8, -112, .8, .9, 40, "#a49a8c", 1);
    H(0, 9.6, -92.4, [0, 8, -95.5]); D(0, 8.8, -92.4, .25, 1.8, .25, "#ffd23f", 3); B(-8, 8, -106, 5, 1.6, 3.4, "#8a8fa6", 1); B(7, 8, -112, 4, 1.7, 5, "#8a8fa6", 1); B(-4, 8, -121, 6, 1.5, 2, "#8a8fa6", 1); B(12, 8, -101, 2, 1.3, 2, CR[0], 2);
    F("shield", -9, 8, -112, "roof"); F("tin", 8, 8, -119, "roof"); F("sniper", 0, 8, -128, "roof"); F("drone", 0, 12, -118, "roof"); F("drone", 8, 12, -112, "roof"); I(-14, 8.8, -100, "health"); I(12, 8.8, -106, "ammo"); T(-15, 8.9, -127, "t2");
    // the light tower, then Goliath itself rolling away
    B(9, 0, -156, 3.4, 11, 3.4, "#8a8fa6", 6); B(9, 11, -156, 6, .5, 6, "#ffd23f", 3); H(9, 13.6, -154, [9, 11.5, -155.4], { id: "tower" }); D(9, 12.6, -153.6, .3, 2.2, .3, "#2b2a45", 0); for (const s of [-1, 1]) D(9 + s * 2.2, 14, -157, 1.6, 1, .5, "#fff1dc", 4);
    const g = "go"; hull(W, 0, 17, -196, 118, 11, "#d8d3e0", "#ff6f4f", g); tail(W, 0, 17, -198, 1.7, "#d8d3e0", "#ff6f4f", g); D(0, 11.8, -244, 128, 1, 17, "#c4bfd0", 8, 0, 0, 0, g); for (const s of [-1, 1]) for (const e of [22, 42]) { D(s * e, 9.6, -249, 4.4, 4.4, 10, "#ff6f4f", 8, 0, 0, 0, g); D(s * e, 9.6, -254.2, 3.4, 3.4, .6, "#1b1a2c", 0, 0, 0, 0, g); }
    B(0, 5.4, -186, 9, .5, 12, "#4c4d63", 6, { g }); D(0, 4.1, -179, 9, .4, 6, "#ffd23f", 3, .42, 0, 0, g); D(0, 9.5, -193, 9.6, 7.6, .3, "#1b1a2c", 0, 0, 0, 0, g); for (const s of [-1, 1]) D(s * 4.6, 8, -187, .3, 5.6, 12, "#a9a4b6", 1, 0, 0, 0, g); D(0, 11.6, -181.2, 7, .3, .3, "#ffd23f", 4, 0, 0, 0, g); for (const [x, z] of [[-6, -215], [6, -215], [0, -300]]) D(x, 4.5, z, 2.4, 9, 6, "#20222c", 0, 0, 0, 0, g);
    H(0, 8.8, -181.4, [0, 5.9, -185], { g, off: true, id: "ramp", reach: 70 });
    S({ goal: "Walk to the gate", at: [0, 0, -14.5], r: 3.4, cp: [0, 0, -3, 0], say: ["a0", "a1", "a2", "a3"], way: [[0, -14.5]] });
    S({ goal: "Take out the guard", kill: "gate", say: ["a4"], way: [[0, -17]] });
    S({ goal: "Clear the yard", kill: "yard", cp: [0, 0, -20, 0], say: ["a5"], wake: ["yard"], way: [[0, -20], [2, -33], [2, -44], [5, -49], [5, -56], [1, -58], [1, -67], [1, -74]] });
    S({ goal: "Bring down the Gatekeeper", kill: "gk", boss: "gk", name: ["The Gatekeeper", "It guards the only runway"], cp: [0, 0, -36, 0], say: ["a12", "a13"], way: [[0, -36], [-6, -34], [0, -46], [6, -44]], loop: true });
    S({ goal: "Hook up to the hangar roof", at: [0, 8, -96], r: 5, cp: [0, 0, -78, 0], say: ["a6"], way: [[2, -72], [0, -82], ["hook"]] });
    S({ goal: "Clear the roof", kill: "roof", cp: [0, 8, -96, 0], say: ["a7"], wake: ["roof"], way: [[0, -99], [0, -112], [2, -122]] });
    S({ goal: "Catch Goliath's tail ramp", ride: "go", cp: [0, 8, -122, 0], time: 60, say: ["a8", "a9", "a10"], enter: G => { G.W.hooks.find(h => h.id === "ramp").on = true; G.roll = 0; ev(G, "engine"); }, way: [[4, -129], ["hook"], ["face", 0, -190], ["hook"]] });
    S({ goal: "", wait: 3.4, say: ["a11"] });
    W.tick = (G, dt) => { const o = W.groups.go; if (G.step >= 6) { G.roll += dt; o.z -= Math.min(G.step > 6 ? 12 : 2.1, G.roll * .4) * dt; } }; W.reset = G => { if (G.step === 6) { W.groups.go.z = 0; G.roll = 0; } };
    W.intro = [[[-34, 7, -150], [0, 9, -215]], [[30, 13, -168], [0, 10, -225]], [[4, 3.2, 2], [0, 3, -20]]]; return W;
  }

  // ---------- 4. the belly ----------
  function belly() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.id = "belly"; W.guns = ["pistol", "rifle"]; W.sky = 1; W.inside = true; W.spawn = [0, 0, -3, 0]; W.killY = -10; const X = 8, Y = 8.4, wall = "#7a7f98", rib = "#5b5f78";
    B(0, -1, -66, 18, 1, 146, "#6c7088", 1); B(0, Y, -58, 18, .6, 124, "#62667e", 1, { id: "ceil" }); B(-6.5, Y, -130, 5, .6, 20, "#62667e", 1); B(6.5, Y, -130, 5, .6, 20, "#62667e", 1); B(0, Y, -135.5, 8, .6, 9, "#62667e", 1); B(0, Y, -121.6, 8, .6, 3.2, "#62667e", 1);
    for (const s of [-1, 1]) { B(s * (X + .4), 0, -66, .8, Y, 146, wall, 1); for (let i = 0; i < 25; i++) { D(s * (X - .1), Y / 2, -i * 5.9, .3, Y, .5, rib, 0); D(s * (X - 1.1), Y - .7, -i * 5.9, 2.8, .34, .46, rib, 0, 0, 0, s * -.7); } D(s * (X - .06), 1.1, -66, .1, .28, 144, "#ffd23f", 3); }
    for (let i = 0; i < 22; i++) for (const s of [-1, 1]) D(s * 3, Y - .12, -3 - i * 6.2, .3, .16, 3, "#ffe8bd", 4);
    B(0, 0, 6.6, 17, Y, .8, "#4c4d63", 7);
    const bulk = (z, id) => { for (const s of [-1, 1]) B(s * 5.2, 0, z, 6.6, Y, .8, "#8b90aa", 1); B(0, 4, z, 3.9, Y - 4, .8, "#8b90aa", 1); for (const s of [-1, 1]) D(s * 2.1, 2, z, .34, 4, 1, "#ffd23f", 3); D(0, 4.1, z, 4.6, .34, 1, "#ffd23f", 3); if (id) B(0, 0, z, 3.8, 4, .5, "#c7533b", 7, { id, g: id }); };
    bulk(-32, "d1"); bulk(-67, "d2"); bulk(-100, "d3");
    const cr = (x, z, s = 1.6, y = 0, k = 0) => B(x, y, z, s, s, s, CR[k], 2);
    // bay one, with a walkway up on the left
    cr(-3, -10); cr(-3, -10, 1.2, 1.6, 1); cr(4, -12, 2, 0, 2); cr(1, -18, 1.4); cr(-4.4, -21, 2, 0, 1); cr(5, -23, 1.6); cr(5, -23, 1.2, 1.6, 2); B(3.6, 0, -4, 3, 1.1, 2, "#ffd23f", 3);
    B(-6.6, 3.9, -18, 2.8, .3, 25, "#9aa0b8", 6); D(-5.25, 4.9, -18, .08, .08, 25, "#ffd23f", 0); for (let i = 0; i < 7; i++) D(-5.25, 4.5, -6.5 - i * 3.9, .08, .9, .08, "#ffd23f", 0);
    H(-5.4, 6.2, -7.2, [-6.6, 4.2, -9], { id: "walk", off: true, reach: 40 }); W.key = { x: -6.6, y: 5.1, z: -28.6, got: false, on: false }; T(6.6, .9, -30, "t3");
    F("tin", -1, 0, -17, "b1", { patrol: [[-1, -17], [-1, -26]] }); F("shield", 4.6, 0, -19, "b1"); F("tin", -2, 0, -27, "b1"); F("elite", 3, 0, -28, "b1"); I(7, .8, -12, "health"); I(-6.8, .8, -46, "health"); I(6.8, .8, -108, "health"); I(-6.8, .8, -84, "health");
    // bay two goes dark
    cr(-4, -40, 2); cr(3, -43, 2, 0, 1); cr(3, -43, 1.3, 2, 0); cr(-1, -50, 1.7, 0, 2); cr(5.4, -53, 2); cr(-5.6, -56, 2.4, 0, 1); cr(1.6, -60, 1.5); I(0, .9, -36.5, "rifle"); T(-7, .9, -64, "t4"); cr(-5.4, -63, 1.5, 0, 2);
    F("drone", -3, 4, -52, "b2"); F("drone", 4, 4.6, -56, "b2"); F("drone", 0, 5, -62, "b2"); F("tin", 4, 0, -62, "b2"); F("elite", -3, 0, -64, "b2"); F("drone", 5, 5, -46, "b2");
    // bay three, the brute
    for (const [x, z] of [[-5, -76], [5, -76], [-5, -90], [5, -90]]) B(x, 0, z, 2.2, Y, 2.2, "#8b90aa", 1); cr(0, -72, 1.3); cr(-1.4, -96, 1.6, 0, 1); cr(1.6, -95, 1.3, 0, 2); I(-6.6, .8, -70, "ammo"); I(6.6, .8, -96, "ammo");
    F("foreman", 0, 0, -92, "b3"); F("tin", -5, 0, -96, "b3b"); F("tin", 5.4, 0, -96, "b3b"); F("drone", 0, 5, -96, "b3b");
    // bay four, the vault and the hatch
    B(0, 0, -133, 7, 5, 4, "#4c4d63", 1); D(0, 2.5, -130.9, 4, 4, .3, "#d8a63a", 1); D(0, 2.5, -130.7, 1.5, 1.5, .3, "#fff1dc", 0, 0, 0, .78); cr(-5, -108, 2); cr(5, -110, 2, 0, 1); cr(-5.5, -118, 1.6, 0, 2); cr(5.6, -120, 1.5); cr(-2, -112, 1.3, 0, 1); cr(2.6, -116, 1.3); I(-6.8, .8, -104, "ammo"); I(6.8, .8, -125, "ammo"); B(0, 0, -139.4, 17, Y, .8, "#8b90aa", 1);
    for (const [x, z] of [[-5, -104], [5, -104], [0, -105]]) F(x ? "tin" : "shield", x, 0, z, "b4"); F("elite", 2, 0, -103, "b4"); F("drone", 0, 6, -108, "b4"); F("drone", -5, 5, -110, "b5"); F("drone", 5, 5, -110, "b5"); F("brute", 0, 0, -106, "b5"); F("elite", -4, 0, -104, "b5"); F("shield", 4, 0, -104, "b5");
    H(0, 7.7, -127.2, [0, 9, -125.4], { id: "hatch", off: true, reach: 40 }); B(0, 8.4, -124.6, 8, .6, 2.8, "#d8d3e0", 8); D(0, 9.4, -127.2, .12, 3, .12, "#ffd23f", 0);
    const open = id => G => { const g = G.W.groups[id]; g.open = true; ev(G, "door", { x: 0, y: 2, z: g.id0 }); };
    S({ goal: "Clear the first bay", kill: "b1", cp: [0, 0, -3, 0], say: ["b0", "b1"], wake: ["b1"], way: [[0, -6], [1.4, -14.6], [2.6, -20], [1, -25]] });
    S({ goal: "Hook up and find the key card", key: true, cp: [0, 0, -6, 0], say: ["b2"], enter: G => { G.W.key.on = true; hookOn(G, "walk"); }, way: [[2, -16], [1, -6], ["hook"], [-6.6, -28.6]] });
    S({ goal: "Go into the next bay", at: [0, 0, -36.5], r: 2.6, say: ["b3"], cp: [0, 0, -28, 0], enter: open("d1"), way: [[-4.4, -28.8], [0, -28.8], [0, -36.5]] });
    S({ goal: "Shoot down the drones", kill: "b2", cp: [0, 0, -35, 0], say: ["b4", "b5"], wake: ["b2"], enter: G => { G.dark = 1; ev(G, "dark"); }, way: [[0, -40], [.5, -46], [1.4, -51], [3, -56], [1.4, -51], [.5, -46]], loop: true });
    S({ goal: "Keep going", at: [0, 0, -70], r: 2.6, cp: [0, 0, -62, 0], enter: G => { open("d2")(G); G.dark = 0; }, way: [[.4, -38], [.4, -46], [1.4, -51], [3.2, -56], [3.4, -58], [-.6, -61.2], [0, -64], [0, -70]] });
    S({ goal: "Beat the Foreman", kill: "b3", boss: "b3", name: ["The Foreman", "Make him run into something hard"], cp: [0, 0, -69.6, 0], say: ["b6"], wake: ["b3"], way: [[-2, -72], [-2, -80], [2, -84]] });
    S({ goal: "Get to the vault", at: [0, 0, -128], r: 3, cp: [0, 0, -92, 0], enter: open("d3"), say: ["b7"], way: [[0, -92], [0, -98], [0, -108], [.4, -114], [0, -122], [0, -128]] });
    S({ goal: "Hold them off", kill: "b4", hold: 9, cp: [0, 0, -127, PI], say: ["b8"], wake: ["b4"], enter: G => ev(G, "alarm"), way: [[0, -124]] });
    S({ goal: "Look inside box 19", at: [0, 0, -130], r: 2.6, cp: [0, 0, -127, 0], enter: G => ev(G, "vault"), way: [[0, -129.4]] });
    S({ goal: "More of them!", kill: "b5", cp: [0, 0, -127, PI], say: ["b9", "b10", "b11"], wake: ["b5"], way: [[0, -124]] });
    S({ goal: "Hook up through the roof hatch", at: [0, 9, -125], r: 4, cp: [0, 0, -117, 0], say: ["b12"], enter: G => { hookOn(G, "hatch"); ev(G, "vault"); }, way: [[0, -121], [0, -118.4], ["hook"]] });
    W.tick = (G, dt) => { for (const id of ["d1", "d2", "d3"]) { const g = W.groups[id]; if (g.open && g.y < 3.7) g.y += dt * 3.2; } };
    W.intro = [[[6, 6.5, 3], [-2, 2, -16]], [[-6, 2, -20], [0, 2, -32]], [[0, 1.6, 2], [0, 1.6, -12]]]; W.lamps = [[0, 6.6, -14, "#ffd9a0", 26], [0, 6.6, -84, "#ff9d6a", 30], [0, 6.4, -118, "#bfe6ff", 30]]; return W;
  }

  // ---------- 5. the roof ----------
  function roof() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.id = "roof"; W.guns = ["pistol", "rifle"]; W.sky = 2; W.spawn = [0, 0, -6, 0]; W.killY = -16; W.wind = true; W.arena = [0, 0, -132, 4]; const c = "#d8d3e0", c2 = "#ff6f4f";
    hull(W, 0, 0, 0, 66, 11, c, c2); hull(W, 0, 0, -74, 92, 11, c, c2); nose(W, 0, 0, -166, 11, c, c2); D(0, 7, 8, 1.5, 20, 14, c, 8, -.3); D(0, 16, 12, 1.7, 5, 11, c2, 0, -.3); D(0, 1, 9, 40, .9, 8, c, 8);
    for (const z of [-66, -74]) D(0, -.1, z, 11, .3, .5, "#ffd23f", 3); D(0, -5, -70, 9, 4, 9, "#2b2a45", 1);   // the split you hook across
    B(0, -.8, -106, 104, .8, 17, c, 8); for (const s of [-1, 1]) { B(s * 51.4, -.8, -106, 1.2, 3.4, 15, c2, 0); for (const e of [20, 38]) { B(s * e, 0, -108, 4.4, 1.7, 9, c2, 8); D(s * e, .8, -112.7, 3.2, 1.6, .5, "#1b1a2c", 0); } }
    const box = (x, z, w, h, d, k = "#a9a4b6") => B(x, 0, z, w, h, d, k, 1);
    box(-2.6, -18, 3, 1.5, 1.6); box(2.8, -26, 3, 1.6, 1.6); box(-2.4, -36, 3.4, 1.6, 1.8); box(3, -44, 2.6, 1.5, 2); box(-2.8, -53, 3, 1.5, 1.6); box(2.4, -80, 3.4, 1.6, 1.8); box(-3, -90, 2.6, 1.5, 2); box(2.6, -96, 2.6, 1.5, 1.6); box(-2.6, -122, 3, 1.6, 1.8); box(2.8, -131, 3, 1.5, 1.6); box(-2.4, -140, 3.2, 1.6, 1.8); box(2.6, -149, 2.8, 1.5, 1.6);
    for (const z of [-12, -40, -86, -127]) { D(-4.9, 1.4, z, .16, 2.8, .16, "#2b2a45"); D(-4.9, 2.9, z, .4, .4, .4, "#ff6f4f", 4); }
    H(0, 1.8, -75, [0, 0, -77.4], { reach: 40 }); D(0, .9, -75, .25, 1.7, .25, "#ffd23f", 3);
    F("tin", 2, 0, -32, "r1"); F("shield", -2, 0, -46, "r1"); F("elite", 1, 0, -58, "r1"); F("drone", 0, 6, -50, "r1"); I(4, .8, -30, "health"); I(-3.8, .8, -98, "health"); I(-3.8, .8, -132, "health"); T(3.8, .9, -47.4, "t5"); F("sniper", 0, 0, -114, "r2"); F("shield", 0, 0, -88, "r2"); F("drone", 3, 5, -96, "r2"); F("tin", -14, 0, -103, "r2");
    I(-29, .9, -106, "rocket"); T(47, .9, -106, "t6"); I(3, .8, -84, "ammo"); I(-30, .8, -102, "ammo"); I(0, .8, -118, "ammo"); for (let i = 0; i < 3; i++) F("jet", 0, 14, -106, "jets", { n: i });
    F("elite", -1, 0, -128, "r3"); F("shield", 2, 0, -140, "r3"); F("tin", 0, 0, -150, "r3"); F("heli", 30, 9, -140, "hn");
    H(-13, -1.4, -182, [-13, -4, -190], { g: "sp", id: "sparrow", off: true, reach: 70 }); hull(W, -13, -4, -176, 30, 6, "#ffd9a0", "#2f8f86", "sp"); nose(W, -13, -4, -206, 6, "#ffd9a0", "#2f8f86", "sp"); D(-13, -4.4, -190, 34, .7, 7, "#ffd9a0", 8, 0, 0, 0, "sp"); for (const s of [-1, 1]) D(-13 + s * 3.2, -1.6, -177.6, .5, 5.4, 4, "#2f8f86", 0, -.3, 0, s * -.2, "sp");
    S({ goal: "Walk to the front of the plane", at: [0, 0, -24], r: 4, cp: [0, 0, -6, 0], say: ["c0", "c1"], way: [[0, -24]] });
    S({ goal: "Clear the tail", kill: "r1", cp: [0, 0, -22, 0], say: ["c2", "c3"], wake: ["r1"], way: [[0, -24], [0, -40], [.2, -50], [0, -56]] });
    S({ goal: "Hook across the gap", at: [0, 0, -78], r: 5, cp: [0, 0, -58, 0], way: [[0, -62], ["hook"]] });
    S({ goal: "Clear the way to the wings", kill: "r2", cp: [0, 0, -78, 0], wake: ["r2"], way: [[-.4, -80], [0, -92]] });
    S({ goal: "Get the rocket launcher on the left wing", item: "rocket", cp: [0, 0, -100, 0], say: ["c4"], wake: ["jets"], way: [[0, -92], [-.2, -101.4], [-14, -101.4], [-29, -101.6], [-29, -106]] });
    S({ goal: "Shoot down the 3 jets", kill: "jets", cp: [-29, 0, -106, 0], say: ["c5"], way: [[-27, -106]] });
    S({ goal: "Keep going to the front", kill: "r3", cp: [0, 0, -112, 0], say: ["c7", "c8"], wake: ["r3"], way: [[-29, -101.6], [0, -101.6], [0, -118], [0, -130], [0, -142]] });
    S({ goal: "Bring down the Hornet", kill: "hn", boss: "hn", name: ["The Hornet", "Hook it when it drops low"], cp: [0, 0, -120, 0], say: ["c11"], way: [[0, -122], [0, -128], [-.5, -134], [0, -128]], loop: true });
    S({ goal: "Get to the front hatch", at: [0, 0, -162], r: 3.4, cp: [0, 0, -146, 0], way: [[0, -146], [0, -162]] });
    S({ goal: "Hook on to the little plane", at: [-13, -4, -190], r: 5, cp: [0, 0, -160, .4], say: ["c9", "c10"], enter: G => hookOn(G, "sparrow"), way: [["face", -13, -182], ["hook"]] });
    W.tick = (G, dt) => { const s = W.groups.sp; s.x = Math.sin(G.t * .5) * 1.6; s.y = Math.sin(G.t * .8) * .5; };
    W.intro = [[[40, 14, -60], [0, 0, -90]], [[-46, 6, -150], [0, 0, -120]], [[2.6, 2.8, 2], [0, 1.5, -20]]]; return W;
  }

  // ---------- 6. plane to plane ----------
  function planes() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.id = "planes"; W.guns = ["pistol", "rifle"]; W.sky = 3; W.spawn = [0, 0, 6, 0]; W.killY = -60;
    const P = [[0, 0, 0, "#ffd9a0", "#2f8f86", { sink: 0 }], [-13, 2, -56, "#e8c9d6", "#8d4a78", {}], [10, 5, -112, "#cfe0e6", "#4a63b0", {}], [-6, 4, -168, "#ffe3b0", "#d8553a", { sway: 3 }], [0, 9, -236, "#d5d0dc", "#e0a52e", { sink: 0, len: 50, w: 11 }], [16, 12, -306, "#cfe6d8", "#2f8f86", { sink: 13 }], [-8, 15, -360, "#f0cdbb", "#d8553a", { sink: 13, sway: 4 }], [4, 19, -414, "#e8c9d6", "#4a63b0", { sink: 13 }]];
    P.forEach(([x, y, z, c, c2, o], i) => { const g = jumper(W, i, x, y, z, c, c2, o); if (i && i !== 4) { B(x - 1.5, y, z + 1, 2, 1.4, 1.6, "#a9a4b6", 1, { g }); if (i % 2) B(x + 9, y, z + 1.6, 1.6, 1.4, 1.6, CR[0], 2, { g }); } });
    F("tin", -13, 2, -60, "p1"); F("drone", 8, 10, -114, "p2"); F("tin", 13, 5, -117, "p2"); F("tin", -4, 4, -174, "p3"); F("drone", -9, 9, -172, "p3");
    const g4 = "p4"; for (const [x, z] of [[-3, -226], [3.4, -234], [-3.2, -242], [2.6, -250]]) B(x, 9, z, 2.6, 1.6, 2, "#a9a4b6", 1, { g: g4 }); F("elite", 0, 9, -250, "p4"); F("shield", -3, 9, -232, "p4"); F("tin", 11, 9, -237, "p4"); F("twin", -9, 16, -262, "tw", { n2: 0 }); F("twin", 9, 16, -262, "tw", { n2: 1 }); I(-11, 9.8, -237, "health"); I(11, 9.8, -234, "health"); I(4, 9.8, -222, "ammo"); I(-4, 9.8, -256, "ammo");
    F("elite", 17, 12, -311, "p5"); F("drone", 12, 17, -308, "p5"); F("drone", -8, 20, -362, "p6"); F("tin", -6, 15, -366, "p6"); F("drone", 4, 25, -416, "p7"); F("drone", 9, 24, -420, "p7"); T(-13 + 14, 2.9, -56, "t7", "p1"); T(-15, 9.9, -236, "t8", "p4");
    // Goliath's nose, and the captain's window
    hull(W, 0, 24, -470, 90, 11, "#d8d3e0", "#ff6f4f", "go"); D(0, 19, -469.6, 15, 9, 1, "#d8d3e0", 8, 0, 0, 0, "go"); D(0, 21.4, -469, 10.4, 3.8, .3, "#ffe8bd", 4, 0, 0, 0, "go"); for (const x of [-2.6, 0, 2.6]) D(x, 21.4, -468.8, .3, 3.8, .3, "#2b2a45", 0, 0, 0, 0, "go"); D(0, 16, -520, 130, 1, 17, "#c4bfd0", 8, 0, 0, 0, "go"); for (const s of [-1, 1]) for (const e of [22, 42]) D(s * e, 13.8, -516, 4.4, 4.4, 10, "#ff6f4f", 8, 0, 0, 0, "go");
    B(0, 19, -467, 9, .5, 3.4, "#ffd23f", 3, { g: "go" }); H(0, 22.8, -466, [0, 19.5, -467], { g: "go", id: "win", reach: 66 });
    const land = (i, o) => S({ on: "p" + i, ...o });
    S({ goal: "Hook on to the next plane", on: "p1", cp: [0, 0, 6, 0], time: 0, say: ["d0", "d1"], wake: ["p1"], way: [[0, -9], ["hook", "p1"]] });
    land(2, { goal: "Keep moving, it's sinking!", cp: [0, 0, 6, 0], back: 1, say: ["d2", "d3"], wake: ["p2"], way: [[-10.6, -58], [-12, -66], ["hook", "p2"]] });
    land(3, { goal: "Next plane", wake: ["p3"], back: 2, way: [[12, -113], [9, -122], ["hook", "p3"]] });
    land(4, { goal: "Get to the tanker", wake: ["p4"], back: 3, say: ["d4", "d5", "d6"], way: [[-4, -170], [-5, -178], ["hook", "p4"]] });
    S({ goal: "Clear the tanker", kill: "p4", cp: [0, 9, -216, 0], say: ["d7"], way: [[0, -220], [0, -230], [0, -238]] });
    S({ goal: "Beat the Swifts", kill: "tw", boss: "tw", name: ["The Swifts", "Two jetpacks. One brain."], cp: [0, 9, -222, 0], say: ["d9"], way: [[0, -224], [0, -236], [-1, -230], [1, -240]], loop: true });
    land(5, { goal: "Hook on to the next plane", cp: [0, 9, -240, 0], wake: ["p5"], way: [[0, -246], [0, -258], ["hook", "p5"]] });
    land(6, { goal: "Don't stop!", wake: ["p6"], back: 5, way: [[18, -307], [15, -316], ["hook", "p6"]] });
    land(7, { goal: "Nearly there", wake: ["p7"], back: 6, way: [[-6, -361], [-7, -370], ["hook", "p7"]] });
    S({ goal: "Go in through the captain's window", on: "go", back: 7, say: ["d8"], way: [[6, -415], [3, -424], ["hook", "win"]] });
    W.tick = (G, dt) => { for (const p of W.planes) { const g = W.groups[p.n]; if (p.sway && p.t < 0) g.x = Math.sin(G.t * .45 + p.z) * p.sway; const here = G.p.on === g; if (here && p.sink && p.t < 0) p.t = p.sink; if (p.t >= 0) { p.t -= dt; if (p.t < p.sink - 1.5 && p.t > 0) g.y = -(1 - p.t / p.sink) * 1.6 + Math.sin(G.t * 21) * .03 * (1 - p.t / p.sink); if (p.t <= 0) { p.t = 0; p.v = Math.min(24, (p.v || 0) + dt * 5); g.y -= p.v * dt; g.z += p.v * .6 * dt; p.gone = g.y < -90; for (const h of W.hooks) if (h.id === p.n) h.on = false; } } } };
    W.reset = G => { for (const p of W.planes) { p.t = -1; p.v = 0; p.gone = false; const g = W.groups[p.n]; g.x = 0; g.y = 0; g.z = 0; for (const h of W.hooks) if (h.id === p.n) h.on = true; } };
    W.intro = [[[44, 24, -30], [0, 4, -120]], [[-30, 30, -210], [2, 12, -330]], [[5, 4, 17], [0, 1, -8]]]; return W;
  }

  // ---------- 7. the captain ----------
  function captain() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.id = "captain"; W.guns = ["pistol", "rifle"]; W.sky = 1; W.inside = true; W.spawn = [0, 0, -2, 0]; W.killY = -10;
    // the crew rooms
    B(0, -1, -28, 14, 1, 62, "#6d4b58", 1); B(0, 5, -28, 14, .5, 62, "#4f3b52", 1); for (const s of [-1, 1]) { B(s * 6.4, 0, -28, .8, 5, 62, "#b0697a", 1); D(s * 5.95, 1, -28, .1, .24, 60, "#ffd23f", 0); } B(0, 0, 3, 13, 5, .8, "#d8d3e0", 1); D(0, 2.8, 2.5, 8, 2.6, .1, "#ffb27a", 4);
    for (let i = 0; i < 5; i++) { D(0, 4.9, -5 - i * 11, 2.4, .14, .5, "#ffe8bd", 4); for (const s of [-1, 1]) D(s * 5.9, 2.5, -i * 11.5 - 4, .2, 5, .5, "#4f3b52"); }
    const bulk = (z, id) => { for (const s of [-1, 1]) B(s * 3.9, 0, z, 4.4, 5, .8, "#b0697a", 1); B(0, 3.6, z, 3.5, 1.4, .8, "#b0697a", 1); if (id) B(0, 0, z, 3.4, 3.6, .5, "#2b2a45", 7, { id, g: id }); }; bulk(-29); bulk(-58.6, "d9");
    B(-3.4, 0, -11, 3, 1.1, 1.4, "#7a4f2c", 2); B(3.4, 0, -16, 3, 1.1, 1.4, "#7a4f2c", 2); B(-3, 0, -22, 2.6, 1.6, 1.2, "#4f3b52", 1); B(3.6, 0, -36, 2.4, 1.6, 1.2, "#4f3b52", 1); B(-3.4, 0, -41, 3, 1.1, 1.4, "#7a4f2c", 2); B(2.8, 0, -48, 2.8, 1.3, 1.2, "#4f3b52", 1); T(5.2, .9, -26.6, "t9"); T(-5.2, .9, -56, "t10"); I(4.8, .8, -4, "rifle"); I(-4.8, .8, -33, "ammo"); I(4.8, .8, -54, "ammo");
    F("shield", 1, 0, -20, "c1"); F("elite", -2.6, 0, -26, "c1"); F("tin", 3.4, 0, -25, "c1"); F("brute", 0, 0, -46, "c2"); F("elite", -4, 0, -52, "c2"); W.L(-6, .5, -32, 6, -32, { up: 1.5, off: 1.3 }); W.L(-6, 1.3, -34, 6, -34, { up: 1.5, off: 1.3, t: 1.4 }); I(-4.8, .8, -20, "health"); I(-4.8, .8, -48, "health"); I(0, .8, -62.4, "health"); I(-19, .8, -80, "health"); I(19, .8, -80, "health"); F("drone", 2, 3.4, -50, "c2");
    // the big deck: a round-ish room of windows
    const cz = -80, R = 21; B(0, -1, cz, 46, 1, 46, "#4a3a5c", 1); B(0, 12, cz, 46, .6, 46, "#3a2c4a", 1); D(0, .03, cz, 20, .05, 20, "#ff6f4f", 0, 0, .785); D(0, .05, cz, 18.6, .05, 18.6, "#5b466e", 1, 0, .785); D(0, .07, cz, 6, .05, 6, "#ffd23f", 0, 0, .785);
    for (const s of [-1, 1]) { B(s * 22.4, 0, cz, .8, 12, 46, "#6a5480", 1); D(s * 21.9, 6, cz, .1, 6.4, 36, "#ff9d6a", 4); for (let i = 0; i < 7; i++) D(s * 21.7, 6, cz - 18 + i * 6, .4, 7, .5, "#2b2a45"); B(s * 12.6, 0, -58.6, 14, 12, .8, "#6a5480", 1); } B(0, 5, -58.6, 14, 7, .8, "#6a5480", 1); B(0, 0, -102.6, 46, 12, .8, "#6a5480", 1); D(0, 6, -102.1, 36, 6.4, .1, "#ffc27a", 4); for (let i = 0; i < 7; i++) D(-18 + i * 6, 6, -101.9, .5, 7, .4, "#2b2a45");
    for (const [x, z] of [[-9, -71], [9, -71], [-9, -89], [9, -89]]) { B(x, 0, z, 2.6, 12, 2.6, "#8a6fa0", 1); D(x, 2.6, z, 2.9, .4, 2.9, "#ffd23f", 3); } B(0, 0, -96, 9, 1.5, 2.4, "#2b2a45", 1); D(0, 1.7, -95.4, 8, .5, 1.2, "#6fe0d0", 4, .4); B(-15.5, 0, -80, 2, 1.4, 5, "#2b2a45", 1); B(15.5, 0, -80, 2, 1.4, 5, "#2b2a45", 1);
    for (const [x, z] of [[-16, -66], [16, -66], [-16, -94], [16, -94]]) I(x, .8, z, "ammo"); I(12, .9, -62, "rocket");
    F("vale", 0, 0, -90, "vale"); for (const [x, z] of [[-16, -92], [16, -92]]) F("elite", x, 0, z, "v1"); F("drone", -12, 7, -92, "v2"); F("drone", 12, 7, -92, "v2"); F("shield", 0, 0, -99, "v2");
    S({ goal: "Fight to the captain's deck", kill: "c1", cp: [0, 0, -2, 0], say: ["e0", "e1"], wake: ["c1"], way: [[0, -6], [0, -14], [0, -20]] });
    S({ goal: "Keep going", kill: "c2", cp: [0, 0, -24, 0], wake: ["c2"], say: ["e2", "e3", "e4"], way: [[0, -26], [0, -32], [.4, -40]] });
    S({ goal: "Go in", at: [0, 0, -64], r: 4, cp: [0, 0, -50, 0], enter: G => { G.W.groups.d9.open = true; ev(G, "door", { x: 0, y: 2, z: -58.6 }); }, way: [[0, -44], [-.4, -50], [0, -56], [0, -64]] });
    S({ goal: "Beat Captain Vale", kill: "vale", boss: "vale", name: ["Captain Vale", "The man who stole the sky"], cp: [0, 0, -64, 0], say: ["e5", "e6"], wake: ["vale"], way: [[-4, -66], [-5, -76], [4, -70], [5, -80], [0, -66]], loop: true, enter: G => { G.W.groups.d9.open = false; } });
    S({ goal: "", choice: true, cp: [0, 0, -72, 0], say: ["e9", "e10"] });
    W.tick = (G, dt) => { const g = W.groups.d9; g.y = clamp(g.y + (g.open ? 3.4 : -6) * dt, 0, 3.4); };
    W.intro = [[[0, 3.4, 1.4], [0, 1.6, -14]], [[14, 8, -64], [0, 2, -90]], [[0, 1.6, 0], [0, 1.6, -12]]]; W.lamps = [[0, 4, -12, "#ffd9a0", 22], [0, 4, -44, "#ff8f7a", 22], [0, 9, -80, "#ffb27a", 60]]; return W;
  }

  // ---------- 8. the long fall: its own little game ----------
  function fall(seed = 5) {
    const W = { id: "fall", lasers: [], cars: [], guns: ["pistol"], fall: true, sky: 4, steps: [{ goal: "Catch your parachute" }], boxes: [], decor: [], hooks: [], foes: [], tapes: [], items: [], groups: { "": { x: 0, y: 0, z: 0 } }, lamps: [], things: [], R: 13, len: 3300, spawn: [0, 0, 0, 0] }; let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; let px = 0, pz = 0;
    for (let d = 260; d < 3150; d += 150) { const a = r() * 6.283, k = 3 + r() * 5; px = clamp(px + Math.cos(a) * k, -9, 9); pz = clamp(pz + Math.sin(a) * k, -9, 9); W.things.push({ k: "ring", d, x: px, z: pz, r: 3.1 }); }
    for (let d = 420; d < 3120; d += 150 - d * .024) { const n = 2 + (d / 900 | 0), rg = W.things.filter(t => t.k === "ring").reduce((a, b) => Math.abs(b.d - d) < Math.abs(a.d - d) ? b : a); for (let i = 0; i < n; i++) { let x, z, m = 0; do { const a = r() * 6.283, q = Math.sqrt(r()) * 12; x = Math.cos(a) * q; z = Math.sin(a) * q; } while (hyp(x - rg.x, z - rg.z) < 5.4 && m++ < 30); W.things.push({ k: ["crate", "wing", "engine", "panel"][r() * 4 | 0], d: d + r() * 26, x, z, r: 2.1, a: r() * 6, v: (r() - .5) * 2 }); } }
    W.things.push({ k: "chute", d: 3240, x: 0, z: 0, r: 3 }); return W;
  }

  // ---------- the extra job, open from the start: a bank that flies. Hook on, blow a hole in its back, fight through the cabin, empty the vault, get out ----------
  function jack() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.id = "jack"; W.guns = ["pistol", "rifle"]; W.sky = 7; W.spawn = [13, 8, 42, .5]; W.killY = -19; W.alt = 2947; W.kmh = 817; W.vents = []; const f = -4.9, c = "#efe7da", c2 = "#c8452f", gold = "#e8b13a", grey = "#8f95a3", HZ = -20, DZ = -60, T0 = -46, T1 = -34;
    // the round body: plates from the edge of the walkway down to the keel, in pieces so that parts of it can come off
    const P = [[4.8, 0], [5.6, -.9], [6.05, -2.5], [5.95, -4.3], [5.1, -6], [3.3, -7.2], [0, -7.7]];
    const plates = (z0, z1, k, dy, sides, g = "", from = 0) => { for (const s of sides) for (let i = from; i < 6; i++) { const a = P[i], b = P[i + 1], x0 = a[0] * k, x1 = b[0] * k, y0 = a[1] * k + dy, y1 = b[1] * k + dy, L = hyp(x1 - x0, y1 - y0); D(s * (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, .16, L + .07, z1 - z0, i === 3 ? c2 : i > 3 ? grey : c, 8, 0, 0, s * Math.atan2(x1 - x0, y0 - y1), g); } };
    plates(T1, 26, 1, 0, [1, -1]); plates(T0, T1, 1, 0, [1]); plates(T0, T1, 1, 0, [-1], "side"); plates(-84, T0, 1, 0, [1, -1]);
    for (let i = 0; i < 12; i++) { const z = 22 - i * 9; if (z < T1 + 1 && z > T0 - 1) continue; for (const s of [-1, 1]) { D(s * 5.28, -.44, z, .1, 1.25, .1, grey, 1, 0, 0, s * .73); D(s * 5.92, -1.7, z, .1, 1.66, .1, grey, 1, 0, 0, s * .27); D(s * 6.1, -3.4, z, .1, 1.8, .1, grey, 1, 0, 0, s * -.06); } }
    for (let i = 0; i < 44; i++) { const z = 22 - i * 2.4; for (const s of [-1, 1]) { const g = s < 0 && z < T1 && z > T0 ? "side" : ""; D(s * 6.02, -2.75, z, .12, .74, .56, "#1d3246", 9, 0, 0, 0, g); if (z < 15 && z > DZ + 1) D(s * 4.36, -2.75, z, .08, .8, .6, "#cfe6ff", 4, 0, 0, 0, g); } }
    // nose, tail, wings and engines
    for (const [z0, z1, k, dy] of [[-87, -84, .97, -.1], [-90, -87, .88, -.5], [-92.4, -90, .74, -1.1], [-94.2, -92.4, .55, -1.9], [-95.4, -94.2, .32, -2.8]]) { plates(z0, z1, k, dy, [1, -1]); D(0, dy - .08, (z0 + z1) / 2, 9.8 * k, .2, z1 - z0, c, 8); } D(0, -3.9, -95.5, 2.6, 2.4, .3, c, 8); D(0, -1.1, -90.6, 6.4, .2, 3.4, "#1d3246", 9, -.34);
    for (const [z0, z1, k, dy] of [[26, 30, .96, .1], [30, 34, .84, .6], [34, 38, .68, 1.3], [38, 42, .5, 2], [42, 45, .3, 2.7]]) { plates(z0, z1, k, dy, [1, -1]); D(0, dy - .08, (z0 + z1) / 2, 9.8 * k, .2, z1 - z0, c, 8); } D(0, 8, 37, .7, 12, 8, c, 8, -.42); D(0, 12.4, 39.6, .8, 3.2, 7.2, c2, 0, -.42); D(0, 1.6, 39, 22, .4, 5, c, 8); for (const s of [-1, 1]) D(s * 10.6, 2.4, 39.6, .4, 2, 4, c2, 0, 0, 0, s * .2);
    for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) { const x = 8 + i * 5.2, w = 12 - i * 1.25; D(s * x, -5.6 + i * .28, -24 + i * 2.6, 5.6, .9 - i * .09, w, i % 2 ? c : "#e2d9ca", 8, 0, s * -.42, s * .055); } D(s * 41, -2.6, -6.4, .4, 2.8, 3.6, c2, 0, 0, 0, s * -.25); for (const [x, z] of [[13.5, -30], [25, -23]]) { D(s * x, -7.5, z, 2.7, 2.7, 6.4, c, 8); D(s * x, -7.5, z, 2.7, 2.7, 6.3, c, 8, 0, 0, .785); D(s * x, -7.5, z - 3.2, 2.1, 2.1, .3, "#20222c", 0, 0, 0, .785); D(s * x, -7.5, z + 3.3, 1.5, 1.5, .4, "#ffb45c", 4); D(s * x, -6.2, z + 1, .4, 1.6, 3, grey, 1); } }
    // the walkway on top, with a loose plate in it
    B(0, -.7, 4, 9.6, .7, 44, c, 8); B(0, -.7, -53, 9.6, .7, 62, c, 8); for (const s of [-1, 1]) { B(s * 3.4, -.7, HZ, 2.8, .7, 4, c, 8); D(s * 4.3, .04, -29, .12, .06, 108, c2, 0); } for (let i = 0; i < 26; i++) { const z = 23 - i * 4.1; if (Math.abs(z - HZ) > 3) D(0, .03, z, 1.9, .05, 2.6, "#4c4d63", 6); }
    B(0, -.72, HZ, 4, .7, 4, "#a9a4b6", 1, { g: "lid" }); for (const s of [-1, 1]) { D(s * 1.85, .03, HZ, .3, .1, 4, "#ffd23f", 3, 0, 0, 0, "lid"); D(0, .03, HZ + s * 1.85, 3.4, .1, .3, "#ffd23f", 3, 0, 0, 0, "lid"); }
    const roofBox = (x, z, w, h, d) => B(x, 0, z, w, h, d, "#a9a4b6", 1); roofBox(-2.6, 2, 2.6, 1.5, 1.6); roofBox(2.7, -5, 2.6, 1.5, 1.8); roofBox(-2.4, -12, 2.4, 1.4, 1.6); roofBox(2.8, -28, 2.6, 1.6, 2); for (const z of [8, -32, -52, -70]) { D(-3.9, 1.1, z, .14, 2.2, .14, "#2b2a45"); D(-3.9, 2.3, z, .36, .36, .36, "#ff5a3c", 4); }
    H(0, 1.8, 21, [0, 0, 16], { id: "tail", reach: 70 }); D(0, .9, 21, .22, 1.8, .22, "#ffd23f", 3);
    // the hole's burnt edge and the torn side: only there after the bang
    for (const s of [-1, 1]) { D(s * 2.05, -.3, HZ, .5, .5, 4.4, "#2a2326", 0, 0, 0, s * .3, "hole"); D(0, -.3, HZ + s * 2.05, 4.2, .5, .5, "#2a2326", 0, s * .3, 0, 0, "hole"); for (let i = 0; i < 3; i++) { D(s * 1.9, .12, HZ - 1.4 + i * 1.4, .9, .08, 1, "#5b4038", 1, 0, i * .3, s * (.5 + i * .16), "hole"); D(s * 1.75, -1, HZ - 1.5 + i * 1.5, .1, .9 + i * .3, .1, "#ff8a3c", 4, .2 * i, 0, s * .2, "hole"); } }
    for (let i = 0; i < 7; i++) { const z = T0 + 1 + i * 1.7; D(-5.1, -.9 - i % 2 * .3, z, 1.7, .08, 1.5, "#5b4038", 1, .2 * (i % 3 - 1), .2, .7 + i % 3 * .25, "torn"); D(-5, f - .1, z, 1.5, .1, 1.4, "#4a3a3a", 1, 0, .3, -.3 - i % 3 * .2, "torn"); } for (const z of [T0, T1]) for (let i = 0; i < 4; i++) D(-5.2, -1.2 - i * 1.1, z, .9, 1, .5, "#2a2326", 0, .3 * i, .4, .5 * i, "torn"); for (let i = 0; i < 5; i++) D(-4.5, -1 - i % 3 * .5, T0 + 1.5 + i * 2.2, .07, 1.2 + i % 2 * .7, .07, "#ff8a3c", 4, .1 * i, 0, .3, "torn");
    // the cabin
    B(0, f - .5, -30.5, 9.4, .5, 97, "#4a3b4c", 1); D(0, f + .02, -21, 1.6, .04, 76, "#8e3038", 0); for (const s of [-1, 1]) D(s * .86, f + .03, -21, .07, .05, 76, gold, 4); const wall = (s, z0, z1, g = "") => { B(s * 4.55, f, (z0 + z1) / 2, .3, 4.2, z1 - z0, "#e9dcc6", 1, { g }); if (z0 >= DZ) { D(s * 3.75, -1.36, (z0 + z1) / 2, 1.3, .7, z1 - z0 - .1, "#f4ead8", 0, 0, 0, s * .16, g); D(s * 3.06, -1.72, (z0 + z1) / 2, .1, .07, z1 - z0 - .1, "#ffe2b0", 4, 0, 0, 0, g); D(s * 4.34, f + .5, (z0 + z1) / 2, .1, 1, z1 - z0, "#7a5f4c", 2, 0, 0, 0, g); } };
    wall(1, -78, DZ); wall(-1, -78, DZ); wall(1, DZ, 16); wall(-1, DZ, T0); wall(-1, T0, T1, "side"); wall(-1, T1, 16); B(0, f, 16.4, 9.4, 4.2, .8, "#d9ccb6", 1); B(0, f, -78.4, 9.4, 4.2, .8, "#4c4d63", 1); for (let i = 0; i < 17; i++) { const z = 13 - i * 4.4; if (Math.abs(z - HZ) > 2.6) D(0, -.76, z, 1.7, .1, 2.2, "#fff0d2", 4); }
    for (let i = 0; i < 21; i++) { const z = 12 - i * 3.3; if (Math.abs(z - HZ) < 3 || z < DZ + 5) continue; for (const s of [-1, 1]) { const b = s < 0 && z < T1 + .6 && z > T0 - .6 ? "side" : ""; B(s * 2.95, f, z, 2.6, .55, .9, "#27405c", 0, { g: b }); B(s * 2.95, f, z + .5, 2.6, 1.28, .22, "#2f4d6e", 0, { g: b }); for (const e of [2.3, 3.6]) { D(s * e, f + 1.36, z + .48, .74, .42, .2, "#f4ead8", 0, 0, 0, 0, b); D(s * e, f + .9, z + .37, 1.08, .8, .06, "#3a5d84", 0, 0, 0, 0, b); } } }
    // the vault
    for (const s of [-1, 1]) B(s * 3, f, DZ, 3.3, 4.2, .6, "#5d6274", 1); B(0, f + 3, DZ, 2.8, 1.2, .6, "#5d6274", 1); for (const s of [-1, 1]) D(s * 1.42, f + 1.5, DZ, .2, 3.1, .8, gold, 3); D(0, f + 3.08, DZ, 3, .2, .8, gold, 3); B(0, f, DZ, 2.7, 3, .5, "#3d4150", 1, { g: "vd" }); D(0, f + 1.55, DZ + .32, 1.5, 1.5, .16, gold, 1, 0, 0, .785, "vd"); D(0, f + 1.55, DZ + .32, 1.5, 1.5, .15, gold, 1, 0, 0, 0, "vd"); D(0, f + 1.55, DZ + .44, .5, .5, .2, "#2b2a45", 1, 0, 0, .4, "vd"); for (const a of [0, 1.05, 2.1]) D(0, f + 1.55, DZ + .5, 1.3, .12, .1, "#2b2a45", 1, 0, 0, a, "vd");
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = -63.4 - i * 3.1, n = 3 + (i * 2 + (s > 0 ? 1 : 0)) % 3; B(s * 3.55, f, z, 1.6, .24, 2.3, "#5a4030", 2); for (let y = 0; y < n; y++) for (let k = 0; k < 3; k++) D(s * (3.06 + k * .5), f + .36 + y * .25, z + (y % 2 ? .05 : -.05), .44, .22, 2 - y * .16, k % 2 ? "#ffc64a" : gold, 1, 0, .02 * (k - 1), 0); D(s * 2.62, -2.9, z + 1.5, .08, 4, .08, grey, 1); D(s * 3.4, f + .36 + n * .25 + .02, z, .1, .1, 1.6, "#fff2b8", 4); }
    for (const [x, z] of [[-1.3, -64.5], [1.3, -69.5], [-.2, -74.5]]) I(x, f + .7, z, "gold"); I(.9, f + .8, -61.9, "health"); I(-2, .8, -1, "ammo"); I(-1, f + .8, -25, "health"); I(1, f + .8, -53, "ammo"); I(1.1, f + .8, -33, "health"); I(-3.8, .8, -15.4, "health");
    // the robots
    F("tin", .6, 0, 0, "r"); F("shield", -1.2, 0, -8, "r"); F("drone", 0, 4, -14, "r"); F("elite", 1, 0, -14, "r"); F("tin", -.4, f, -31, "c"); F("tin", .7, f, -37, "c"); F("shield", 0, f, -43, "c"); F("elite", -.5, f, -50, "c"); F("brute", 0, f, -56, "c2"); F("tin", .5, f, 4, "c2"); F("elite", -.6, f, 8, "c2"); F("raptor", -17, -4, -42, "j", { n2: 0 }); F("raptor", -23, -2.4, -36, "j", { n2: 1 });
    // Dot's plane: you start on it, and it comes back for you
    hull(W, 15, 8, 62, 26, 6, "#ffd9a0", "#2f8f86", "sp"); nose(W, 15, 8, 36, 6, "#ffd9a0", "#2f8f86", "sp"); D(15, 7.5, 48, 16, .5, 5, "#ffd9a0", 8, 0, 0, 0, "sp"); for (const s of [-1, 1]) { D(15 + s * 7.6, 7.8, 48, 1, .6, 5, "#2f8f86", 0, 0, 0, 0, "sp"); D(15 + s * 3.2, 10.4, 60.4, .5, 5.4, 4, "#2f8f86", 0, -.3, 0, s * -.2, "sp"); } H(15, 9.5, 42, [15, 8, 48], { g: "sp", id: "sp", off: true, reach: 64 }); D(15, 8.7, 42, .22, 1.5, .22, "#ffd23f", 3, 0, 0, 0, "sp");
    const bang = (G, x, y, z) => { boom(G, x, y, z, 3.3, 30, false); W.vents.push([x, y, z]); ev(G, "blown", { x, y, z }); G.fuse = null; }, set = (x, y, z) => G => { G.fuse = { x, y, z, t: 2.5 }; ev(G, "fuse"); };
    S({ goal: "Hook on to the flying bank", at: [0, 0, 15], r: 6, cp: [13, 8, 42, .5], say: ["q0", "q1", "q2"], way: [["hook"], [0, 12]] });
    S({ goal: "Clear the roof", kill: "r", cp: [0, 0, 15, 0], wake: ["r"], way: [[0, 12], [.4, 4], [-.4, -4]] });
    S({ goal: "Put a charge on the loose plate", at: [0, 0, HZ], r: 1.9, cp: [0, 0, -6, 0], say: ["q3"], way: [[.2, -8], [0, -15], [0, HZ]] });
    S({ goal: "Get back!", wait: 2.5, cp: [0, 0, -13, 0], say: ["q4"], enter: set(0, .1, HZ), done: G => { W.groups.lid.y = -400; W.groups.hole.y = 0; bang(G, 0, .2, HZ); }, way: [[0, -13]] });
    S({ goal: "Drop into the cabin", at: [0, f, HZ], r: 4, cp: [0, 0, -12, 0], way: [[0, -14], [0, HZ]] });
    S({ goal: "Fight to the vault", kill: "c", cp: [0, f, -19, 0], say: ["q5", "q6"], wake: ["c"], way: [[0, -22], [0, -28], [0, -34], [0, -40]] });
    S({ goal: "The steward isn't happy", kill: "c2", cp: [0, f, -38, 0], say: ["q7"], wake: ["c2"], way: [[0, -40], [0, -28], [0, -14], [0, -4], [0, -14], [0, -28]], loop: true });
    S({ goal: "Put the last charge on the vault", at: [0, f, DZ + 1.6], r: 1.9, cp: [0, f, -48, 0], say: ["q8"], way: [[0, -46], [0, -54], [0, DZ + 1.7]] });
    S({ goal: "Get back!", wait: 2.5, cp: [0, f, -50, 0], enter: set(0, f + 1.5, DZ + .5), done: G => { W.groups.vd.y = -400; bang(G, 0, f + 1.6, DZ); }, way: [[0, -52]] });
    S({ goal: "Fill the bag", gold: 3, cp: [0, f, -56, 0], say: ["q9", "q10"], way: [[0, -58], [0, -61.6], [-1.3, -64.5], [1.3, -69.5], [-.2, -74.5]] });
    S({ goal: "Jets! Back to the cabin", at: [.5, f, -54], r: 3, cp: [0, f, -66, PI], say: ["q11"], enter: G => ev(G, "alarm"), done: G => { W.groups.side.y = -400; W.groups.torn.y = 0; for (let i = 0; i < 4; i++) ev(G, "boom", { x: -4.8, y: -2.8 + i % 2, z: T0 + 1.5 + i * 3, R: 3 }); W.vents.push([-4.8, -2.6, -40]); W.torn = true; }, way: [[0, -66], [0, -62], [0, -58], [.5, -54]] });
    S({ goal: "Shoot down the jets", kill: "j", boss: "j", name: ["The Vultures", "Shoot them through the hole"], cp: [1, f, -48, .9], say: ["q12"], wake: ["j"], way: [[.9, -47], [.9, -42], [.9, -37], [.9, -42]], loop: true });
    S({ goal: "Hook on to Dot's plane", on: "sp", cp: [.9, f, -44, 1.3], time: 45, say: ["q13"], enter: G => { hookOn(G, "sp"); const o = W.groups.sp; o.x = -70; o.y = -1; o.z = -94; }, way: [[.9, -42], [-1.2, -41], ["face", -14, -47], ["hook", "sp"]] });
    S({ goal: "", wait: 5.2, say: ["q14", "q15", "q16"], enter: G => { G.p.safe = 9; ev(G, "goodbye"); } });
    W.tick = (G, dt) => {
      const o = W.groups.sp, n = G.step, k = Math.min(1, dt * 1.3), sway = Math.sin(G.t * .7) * .4; if (G.fuse) G.fuse.t -= dt; if (W.torn) { G.alt = Math.max(430, G.alt - dt * (n > 11 ? 42 : 17)); G.kmh += (742 - G.kmh) * dt * .2; }
      if (n === 0) { o.x = sway; o.y = Math.sin(G.t * .9) * .25; } else if (n < 12) { o.x += dt * 16; o.y += dt * 9; if (o.x > 160) o.y = -400; } else if (n === 12) { o.x += (-29.4 + sway - o.x) * k; o.y += (-13.4 - o.y) * k; o.z += (-89 - o.z) * k; } else { const q = Math.min(14, G.stepT * 5); o.x -= dt * q * .8; o.y += dt * q * .55; o.z -= dt * q * .5; }
      if (n >= 11) { G.roll -= dt; if (G.roll <= 0) { const a = n > 12, q = G.t * 7.3 % 1, e = G.t * 3.1 % 1; G.roll = a ? .2 : 1.1 + q; ev(G, "boom", { x: a ? (q - .5) * 12 : q < .5 ? -9 : 8, y: a ? -7 + e * 8 : -9.5, z: a ? -84 + e * 104 : G.p.z - 12 + e * 24, R: a ? 5 : 1.6 }); } }
    };
    W.groups.hole.y = -400; W.groups.torn.y = -400; W.signs = [{ x: 6.25, y: -1.55, z: -2, w: 17, h: 1.5, side: 1, t: "VALE AIR BANK" }, { x: -6.25, y: -1.55, z: -2, w: 17, h: 1.5, side: -1, t: "VALE AIR BANK" }];
    W.intro = [[[40, 9, -58], [0, -3, -30]], [[-34, 7, 10], [0, -2, -22]], [[7, 15, 66], [3, 1, 6]]]; W.lamps = [[0, -1.6, -44, "#ffd9a0", 26], [0, -1.6, -8, "#ffd9a0", 24], [0, -1.4, -69, "#ffcf7a", 26]]; return W;
  }
  C.CHAPTERS = [gala, chase, runway, belly, roof, planes, captain, fall, jack]; C.STORY = 8;

  // ---------- starting a mission ----------
  function ev(G, t, o) { const e = { ...(o || {}) }; e.t = t; G.ev.push(e); }
  function hookOn(G, id) { for (const h of G.W.hooks) if (h.id === id) h.on = true; }
  function rand(G) { G.rnd = (G.rnd * 16807) % 2147483647; return G.rnd / 2147483647; }
  function wrap(a) { return Math.atan2(Math.sin(a), Math.cos(a)); }
  function wake(G, tag) { for (const f of G.foes) if (f.tag === tag && f.st === "off") { f.st = "idle"; if (f.boss) { f.alert = true; f.sus = 1; f.modeT = 1.2; } ev(G, "wake", { n: f.n }); } }
  function buckets(W) {   // which boxes are near which 10 metres of the level, so shots only look at those
    W.near = {}; W.loose = []; for (const b of W.boxes) { if (b.ghost) continue; if (b.gn !== "") { W.loose.push(b); continue; } const a = Math.floor(b.z0 / 10), c = Math.floor(b.z1 / 10); for (let i = a; i <= c; i++) { const k = "z" + i; if (!W.near[k]) W.near[k] = []; W.near[k].push(b); } } W.none = [];
  }
  C.start = (n, o) => {
    if (!o) o = {}; const W = C.CHAPTERS[n](o.seed), D = C.DIFF[o.diff] || C.DIFF.normal; const G = { n, W, D, t: 0, step: -1, st: "play", ev: [], tapes: [], deaths: 0, dark: 0, gust: 0, gustT: 8, gx: 1, warned: false, cover: false, shots: [], rings: [], beams: [], marks: [], mines: [], choice: "", kills: 0, rnd: o.seed ? o.seed : 7, alarm: false, ghost: !!W.steps.find(s => s.stealth), slow: 1, stepT: 0, left: 0, roll: 0, laserT: 0, ride: null, fall: null, sneaks: 0, heads: 0, kicks: 0, yanks: 0, emps: 0, dodges: 0, took: 0, bumps: 0, gold: 0, fuse: null, alt: W.alt || 0, kmh: W.kmh || 0, gear: o.gear || {},
      p: { x: W.spawn[0], y: W.spawn[1], z: W.spawn[2], vx: 0, vy: 0, vz: 0, r: .4, h: 1.7, yaw: W.spawn[3], pitch: 0, hp: 100, hurt: 9, ground: true, on: null, zip: null, gun: "pistol", guns: W.guns.slice(), mag: { pistol: 12, rifle: 30, rocket: 1 }, ammo: { pistol: 1e9, rifle: 120, rocket: 1e9 }, cool: 0, rel: 0, lock: null, lockT: 0, hc: 0, safe: 0, coy: 0, dash: 0, dc: 0, dx: 0, dz: 0, focus: 60, focusOn: false, emp: 2, empT: 0, down: 0, bump: false, fell: 0 } };
    if (G.gear.pouch) G.p.emp = 4; if (W.guns.length > 1) G.p.gun = "rifle"; buckets(W);
    G.foes = W.foes.map((f, i) => { const K = FOE[f.kind], hp = Math.round(K.hp * (f.kind === "jet" ? 1 : D.hp)); return { tag: f.tag, kind: f.kind, patrol: f.patrol || null, sleepy: !!f.sleepy, n2: f.n2 || 0, n: i, x: f.x, y: f.y, z: f.z, hp, max: hp, r: K.r, h: K.h, boss: !!K.boss, vx: 0, vy: 0, vz: 0, yaw: f.yaw || 0, hx: f.x, hy: f.y, hz: f.z, sx: f.x, sz: f.z, st: "off", alert: false, sus: 0, los: false, blind: 0, cool: 1 + (i * .37) % 1.2, burst: 0, bt: 0, mt: 0, tx: f.x, tz: f.z, stun: 0, wind: 0, ground: true, on: null, flash: 0, side: 0, bump: false, walk: 0, deadT: 0, mode: "", modeT: 0, phase: 0, open: 0, fan: 0, shield: f.kind === "shield", ang: 0, jt: -99, told: false, ax: 0, az: 0, calls: 0, pi: 0, wait: 0, dash: 0, ddx: 0, ddz: 0, anim: "", aimT: 0, fell: 0 }; });
    if (W.fall) { G.fall = { d: 0, v: 40, x: 0, z: 0, vx: 0, vz: 0, hp: 5, max: 5, safe: 0, rings: 0, chain: 0, silent: !!o.silent, said: {}, bx: 0, bz: 0, bhp: 100, bon: false, bt: 0, bcool: 2, aim: false, tick: 0, over: false }; ev(G, "say", { ids: o.silent ? ["j0"] : ["i0"] }); }
    else { if (W.ride) { G.ride = { v: 0, lean: 0, y: 0, vy: 0, cars: [], ct: 1 }; } next(G); }
    return G;
  };
  function next(G) {
    const old = G.W.steps[G.step]; if (old && old.done) old.done(G); G.step++; const s = G.W.steps[G.step]; if (!s) { G.st = "won"; ev(G, "won"); return; }
    G.stepT = 0; if (s.time) G.left = s.time; if (s.cp) G.cp = s.cp; if (s.enter) s.enter(G); if (s.wake) for (const w of s.wake) wake(G, w); if (s.kill) wake(G, s.kill); if (s.say) ev(G, "say", { ids: s.say }); ev(G, "step", { goal: s.goal }); if (s.boss) { G.p.safe = Math.max(G.p.safe, 1); ev(G, "boss", { name: s.name[0], sub: s.name[1], tag: s.boss }); } if (s.choice) { G.st = "choice"; ev(G, "choice"); }
  }
  C.choose = (G, c) => { if (G.st !== "choice") return; G.choice = c; G.st = "won"; ev(G, "say", { ids: c === "dot" ? ["f1", "f2"] : c === "pull" ? ["g1", "g2", "g3"] : ["h1", "h2", "h3", "h4"] }); ev(G, "won"); };
  function die(G, why) {
    const p = G.p, s = G.W.steps[G.step]; G.deaths++; ev(G, "die", { why }); if (G.W.reset) G.W.reset(G);
    if (s.back !== undefined && G.W.planes) { const q = G.W.planes[s.back]; G.cp = [q.x, q.y, q.z + q.L / 2 - 5, 0]; }
    const c = G.cp; p.x = c[0]; p.y = c[1] + .05; p.z = c[2]; p.vx = 0; p.vy = 0; p.vz = 0; p.hp = 100; p.hurt = 9; p.zip = null; p.on = null; p.yaw = c[3]; p.pitch = 0; p.rel = 0; p.safe = 2.4; p.dash = 0; p.down = 0; p.focus = Math.max(p.focus, 50); p.focusOn = false; p.emp = Math.max(p.emp, 1); p.mag.rifle = 30; p.ammo.rifle = Math.max(p.ammo.rifle, 90); if (s.time) G.left = s.time; G.shots = []; G.rings = []; G.beams = []; G.marks = []; G.mines = []; G.alarm = false; if (G.ride) { G.ride.v = 20; G.ride.y = 0; G.ride.vy = 0; G.ride.cars = []; }
    for (const i of G.W.items) if (i.kind === "health") i.got = false;
    for (const f of G.foes) if (f.st === "idle" && f.kind !== "jet") { f.x = f.sx; f.y = f.hy; f.z = f.sz; f.hx = f.sx; f.hz = f.sz; f.vx = 0; f.vy = 0; f.vz = 0; f.pi = 0; f.alert = f.boss; f.sus = 0; f.cool = 2; f.stun = 0; f.wind = 0; f.dash = 0; f.open = 0; f.mode = ""; f.modeT = 1.5; f.burst = 0; if (f.boss) f.hp = Math.min(f.max, f.hp + f.max * .2); else { f.hp = f.max; f.shield = f.kind === "shield"; } if (G.ride) { f.z = p.z + (f.kind === "biker" ? 16 : -70); f.mode = ""; } }
  }
  C.die = die;

  // ---------- moving and bumping ----------
  function overlaps(b, x, y, z, r, h) { const g = b.g; return x + r > b.x0 + g.x && x - r < b.x1 + g.x && z + r > b.z0 + g.z && z - r < b.z1 + g.z && y + h > b.y0 + g.y && y < b.y1 + g.y; }
  function hit(G, x, y, z, r, h) {
    const W = G.W, a = Math.floor((z - r) / 10), c = Math.floor((z + r) / 10); for (let i = a; i <= c; i++) { const l = W.near["z" + i]; if (l) for (const b of l) if (overlaps(b, x, y, z, r, h)) return b; }
    for (const b of W.loose) if (overlaps(b, x, y, z, r, h)) return b; return null;
  }
  function slide(G, e, ax, d, up) {
    if (d === 0) return; e[ax] += d; const b = hit(G, e.x, e.y + .02, e.z, e.r, e.h - .04); if (!b) return; const top = b.y1 + b.g.y - e.y;
    if (e.ground && top <= up && top > 0 && !hit(G, e.x, e.y + top + .02, e.z, e.r, e.h - .04)) { e.y += top + .001; return; } e[ax] -= d; if (ax === "x") e.vx = 0; else e.vz = 0; e.bump = true;
  }
  function move(G, e, dt) {
    const up = e.kind ? .4 : .55; slide(G, e, "x", e.vx * dt, up); slide(G, e, "z", e.vz * dt, up);
    const dy = e.vy * dt; e.y += dy; e.ground = false; const b = hit(G, e.x, e.y, e.z, e.r * .96, e.h);
    if (b) { if (dy <= 0) { const top = b.y1 + b.g.y; if (top - e.y < .9) { e.fell = e.vy; e.y = top; e.ground = true; e.on = b.g; } else e.y -= dy; } else e.y = b.y0 + b.g.y - e.h - .001; e.vy = 0; }
  }
  // how far a ray goes before a wall
  function rayBox(b, x, y, z, ix, iy, iz, best) {
    const g = b.g; let a = 0, c = best, t1 = (b.x0 + g.x - x) * ix, t2 = (b.x1 + g.x - x) * ix; if (t1 > t2) { const q = t1; t1 = t2; t2 = q; } if (t1 > a) a = t1; if (t2 < c) c = t2; if (a > c) return best;
    t1 = (b.y0 + g.y - y) * iy; t2 = (b.y1 + g.y - y) * iy; if (t1 > t2) { const q = t1; t1 = t2; t2 = q; } if (t1 > a) a = t1; if (t2 < c) c = t2; if (a > c) return best;
    t1 = (b.z0 + g.z - z) * iz; t2 = (b.z1 + g.z - z) * iz; if (t1 > t2) { const q = t1; t1 = t2; t2 = q; } if (t1 > a) a = t1; if (t2 < c) c = t2; if (a > c) return best; return a;
  }
  function inv(v) { return Math.abs(v) < 1e-7 ? (v < 0 ? -1e7 : 1e7) : 1 / v; }
  function ray(G, x, y, z, dx, dy, dz, max) {
    let best = max; const W = G.W, ix = inv(dx), iy = inv(dy), iz = inv(dz); for (const b of W.loose) best = rayBox(b, x, y, z, ix, iy, iz, best);
    let i = Math.floor(z / 10); const end = Math.floor((z + dz * max) / 10), st = end >= i ? 1 : -1; let k = 0; while (k < 40) { const l = W.near["z" + i]; if (l) for (const b of l) best = rayBox(b, x, y, z, ix, iy, iz, best); if (i === end) break; i += st; const edge = st > 0 ? i * 10 : (i + 1) * 10; if ((edge - z) * iz > best) break; k++; } return best;
  }
  function see(G, x, y, z, X, Y, Z, slack) { const dx = X - x, dy = Y - y, dz = Z - z, d = hyp(dx, dy, dz) || 1e-6; return ray(G, x, y, z, dx / d, dy / d, dz / d, d) >= d - (slack || .1); }
  C.ray = ray; C.see = see; C.hit = hit;
  const EYE = 1.52; function look(p) { const c = Math.cos(p.pitch); return [-Math.sin(p.yaw) * c, Math.sin(p.pitch), -Math.cos(p.yaw) * c]; } C.EYE = EYE; C.look = look;

  // ---------- the hook ----------
  C.target = G => {   // what the hook would grab right now
    const p = G.p, d3 = look(p), dx = d3[0], dy = d3[1], dz = d3[2], ex = p.x, ey = p.y + EYE, ez = p.z; let best = null, bs = 0;
    for (const h of G.W.hooks) { if (!h.on) continue; const x = h.x + h.g.x, y = h.y + h.g.y, z = h.z + h.g.z, d = hyp(x - ex, y - ey, z - ez); if (d > h.reach * (G.gear.line ? 1.2 : 1) || d < 2.5) continue; const k = ((x - ex) * dx + (y - ey) * dy + (z - ez) * dz) / d; if (k < .93 || k <= bs) continue; if (!see(G, ex, ey, ez, x, y, z, 1.2)) continue; bs = k; best = { h, f: null, x, y, z, d }; }
    for (const f of G.foes) { if (f.st !== "idle" || f.stun > .5) continue; if (f.boss) { if (f.open <= 0) continue; } else if (!["tin", "shield", "elite", "sniper", "drone"].includes(f.kind)) continue; const y = f.y + f.h * .55, d = hyp(f.x - ex, y - ey, f.z - ez); if (d > (f.boss ? 50 : G.gear.line ? 32 : 24) || d < 2.5) continue; const k = ((f.x - ex) * dx + (y - ey) * dy + (f.z - ez) * dz) / d; if (k < (f.boss ? .94 : .982) || k <= bs) continue; if (!f.boss && !see(G, ex, ey, ez, f.x, y, f.z, .1)) continue; bs = k; best = { h: null, f, x: f.x, y, z: f.z, d }; }
    return best;
  };
  function hookFire(G) {
    const p = G.p; if (p.zip || p.hc > 0) return; const t = C.target(G); p.hc = .45; if (!t) { ev(G, "hookmiss"); return; }
    if (t.h) { p.zip = { h: t.h, t: 0, T: clamp(t.d / 34, .38, 1.9), x: p.x, y: p.y, z: p.z, up: Math.min(3.4, t.d * .07) }; p.on = null; ev(G, "zip", { x: t.x, y: t.y, z: t.z }); return; }
    const f = t.f, d = hyp(p.x - f.x, p.z - f.z) || 1; ev(G, "yank", { n: f.n }); G.yanks++;
    if (f.boss) { f.stun = 4.4; f.open = 0; f.mode = "down"; f.modeT = 4.4; f.vy = -9; f.wind = 0; f.dash = 0; ev(G, "stun", { n: f.n }); return; }
    if (f.shield) { f.shield = false; f.stun = 1; ev(G, "shieldoff", { n: f.n, x: f.x, y: f.y + 1, z: f.z }); noise(G, f.x, f.z, 12); return; }
    f.stun = 2; f.vx = (p.x - f.x) / d * 12; f.vz = (p.z - f.z) / d * 12; f.vy = 5.4; f.alert = true; f.sus = 1; if (f.kind === "drone") hurt(G, f, 40, false, 0, 0);
  }

  // ---------- noise, sneaking and alarms ----------
  function noise(G, x, z, R) { for (const f of G.foes) if (f.st === "idle" && !f.boss && !f.alert && hyp(f.x - x, f.z - z) < R) spot(G, f); }
  function spot(G, f) { if (f.alert) return; f.alert = true; f.sus = 1; f.cool = (.55 + f.n % 3 * .3) * G.D.cool; ev(G, "spot", { n: f.n }); const s = G.W.steps[G.step]; if (s && s.stealth && !G.alarm) { G.alarm = true; G.ghost = false; ev(G, "alarm"); wake(G, "alarm"); for (const o of G.foes) if (o.tag === "alarm" && o.st === "idle") { o.alert = true; o.sus = 1; } } }
  C.sneak = G => { const p = G.p; if (p.zip || G.ride || p.down > 0) return null; const d3 = look(p); for (const f of G.foes) { if (f.st !== "idle" || f.boss || f.alert || f.kind === "drone" || f.kind === "brute") continue; const d = hyp(f.x - p.x, f.z - p.z); if (d < 2.3 && Math.abs(f.y - p.y) < 1.2 && ((f.x - p.x) * d3[0] + (f.z - p.z) * d3[2]) / (d || 1) > .4) return f; } return null; };
  function takedown(G, f) { const p = G.p; f.st = "dead"; f.deadT = 0; G.kills++; G.sneaks++; p.down = .75; p.safe = Math.max(p.safe, .9); p.focus = Math.min(100, p.focus + 30); p.yaw = Math.atan2(p.x - f.x, p.z - f.z); ev(G, "takedown", { n: f.n, x: f.x, y: f.y, z: f.z }); for (const o of G.foes) if (o.st === "idle" && !o.boss && !o.alert && hyp(o.x - f.x, o.z - f.z) < 9 && see(G, o.x, o.y + 1.5, o.z, f.x, f.y + 1, f.z, .5)) spot(G, o); }

  // ---------- shooting ----------
  function factor(f) { if (!f.boss) return 1; if (f.stun > 0) return 1.8; if (f.kind === "ace" || f.kind === "deuce") return f.open > 0 ? 1.6 : 1; if (f.kind === "vale") return f.mode === "fly" ? .3 : 1; if (f.kind === "raptor") return 1; return f.open > 0 ? 1.1 : f.kind === "walker" ? .3 : .45; }
  function hurt(G, f, d, head, fx, fz) {
    if (f.st !== "idle") return; if (f.shield && (fx !== 0 || fz !== 0)) { const a = Math.abs(wrap(Math.atan2(-fx, -fz) - f.yaw)); if (a < 1.05) { ev(G, "clang", { n: f.n, x: f.x, y: f.y + 1.1, z: f.z }); f.alert = true; f.sus = 1; return; } }
    if (!f.alert && !f.boss) d *= 3; d *= factor(f); f.hp -= d; f.flash = .05; const was = f.alert; if (f.hp > 0 && !was) spot(G, f); ev(G, "hit", { n: f.n, d: Math.round(d), head: !!head, weak: factor(f) < .5 }); G.p.focus = Math.min(100, G.p.focus + Math.min(4, d * .05));
    if (f.boss) { const ph = f.hp < f.max * .33 ? 2 : f.hp < f.max * .66 ? 1 : 0; if (ph > f.phase) { f.phase = ph; ev(G, "phase", { n: f.n, phase: ph }); if (f.kind === "vale") { wake(G, "v" + ph); f.mode = "fly"; f.modeT = 10; f.stun = 0; ev(G, "say", { ids: [ph === 2 ? "e8" : "e7"] }); } if (f.kind === "foreman" && ph === 1) wake(G, "b3b"); } }
    if (f.hp <= 0) dead(G, f);
  }
  function dead(G, f) {
    f.st = "dead"; f.deadT = 0; f.hp = 0; G.kills++; const p = G.p; ev(G, "kill", { n: f.n, kind: f.kind, x: f.x, y: f.y, z: f.z, boss: f.boss }); p.focus = Math.min(100, p.focus + 9);
    if (f.kind === "jet") { if (G.foes.filter(o => o.kind === "jet" && o.st === "idle").length === 2) ev(G, "say", { ids: ["c6"] }); }
    if (f.boss && !G.foes.some(o => o.boss && o.st === "idle" && o.tag === f.tag)) { ev(G, "bossdown", { n: f.n }); p.focusOn = false; G.shots = []; G.marks = []; G.beams = []; G.rings = []; if (f.kind === "vale" || f.kind === "foreman") for (const o of G.foes) if (o.st === "idle") { o.st = "dead"; o.deadT = 0; ev(G, "kill", { n: o.n, kind: o.kind, x: o.x, y: o.y, z: o.z, boss: false }); } }
    if (!f.boss && f.n % 2 === 0) p.ammo.rifle = Math.min(240, p.ammo.rifle + 15);
  }
  function ouch(G, d, x, z, why) { const p = G.p; if (p.safe > 0 || p.dash > 0 || G.st !== "play") return; d *= G.D.dmg * (p.zip ? .4 : 1) * (G.gear.vest ? .85 : 1); G.took += d; p.hp -= d; p.hurt = 0; ev(G, "ouch", { d, x, z }); if (p.hp <= 0) die(G, why || "shot"); }
  function boom(G, x, y, z, R, d, mine) { ev(G, "boom", { x, y, z, R }); if (mine) { noise(G, x, z, 45); for (const f of G.foes) { if (f.st !== "idle") continue; const q = hyp(f.x - x, f.y + f.h / 2 - y, f.z - z) - f.r; if (q < R) { if (f.shield) f.shield = false; hurt(G, f, d * (1 - .5 * Math.max(0, q) / R), false, 0, 0); } } return; } const p = G.p, q = hyp(p.x - x, p.y + .9 - y, p.z - z); if (q < R) { ouch(G, d * (1 - .5 * q / R), x, z, "shot"); if (!G.ride && p.dash <= 0) { p.vx += (p.x - x) / (q + .3) * 4; p.vz += (p.z - z) / (q + .3) * 4; } } }
  function zap(G, x, y, z) { ev(G, "zap", { x, y, z }); for (const f of G.foes) if (f.st === "idle" && hyp(f.x - x, f.y + f.h / 2 - y, f.z - z) < 7 + f.r) { if (f.boss) { if (f.open > 0) f.open += 1.5; hurt(G, f, 60, false, 0, 0); } else { G.emps++; f.stun = 3.6; f.shield = false; f.wind = 0; f.burst = 0; f.alert = true; f.sus = 1; if (f.kind === "drone") hurt(G, f, 60, false, 0, 0); } } G.laserT = Math.max(G.laserT, hyp(G.p.x - x, G.p.z - z) < 40 ? 5 : 0); }
  // shots are bent a little towards a robot you're nearly pointing at (more on a touch screen)
  C.aimed = (G, cone) => { const p = G.p, d3 = look(p), ex = p.x, ey = p.y + EYE, ez = p.z; let best = null, bs = Math.cos(cone); for (const f of G.foes) { if (f.st !== "idle" || f.kind === "jet") continue; const y = f.y + f.h * .6, X = f.x - ex, Y = y - ey, Z = f.z - ez, d = hyp(X, Y, Z); if (d > 75 || d < .1) continue; const k = (X * d3[0] + Y * d3[1] + Z * d3[2]) / d, lim = best ? bs : Math.min(bs, Math.cos(Math.atan2(f.r, d) + .001)); if (k < lim) continue; if (!see(G, ex, ey, ez, f.x, y, f.z, .1 + f.r)) continue; bs = Math.max(bs, k); best = f; } return best; };
  function shoot(G, I) {
    const p = G.p, g = C.GUNS[p.gun]; if (p.cool > 0 || p.rel > 0 || p.zip || p.down > 0) return; const quiet = C.sneak(G); if (quiet) { takedown(G, quiet); p.cool = .5; return; }
    if (p.mag[p.gun] <= 0) { reload(G); return; } p.cool = g.rate; p.mag[p.gun]--; const d3 = look(p); let dx = d3[0], dy = d3[1], dz = d3[2]; const ex = p.x, ey = p.y + EYE, ez = p.z;
    if (p.gun === "rocket") { const f = p.lockT >= .55 ? p.lock : null; G.shots.push({ mine: true, rocket: true, boom: 0, emp: false, x: ex + dx * .6, y: ey - .15 + dy * .6, z: ez + dz * .6, vx: dx * 40, vy: dy * 40, vz: dz * 40, l: 4, f, dmg: 0, home: 0, g: 0 }); ev(G, "fire", { gun: "rocket", who: -1, x: ex + dx * 20, y: ey + dy * 20, z: ez + dz * 20 }); if (p.mag.rocket <= 0) reload(G); return; }
    const near = G.ride ? null : G.foes.find(f => f.st === "idle" && f.kind !== "jet" && f.y - p.y < 2 && p.y - f.y < 2 && hyp(f.x - p.x, f.z - p.z) < f.r + 1.5 && (f.x - p.x) * dx + (f.z - p.z) * dz > 0);
    if (near) { p.mag[p.gun]++; p.cool = .5; ev(G, "kick", { n: near.n }); G.kicks++; if (near.shield) { near.shield = false; ev(G, "shieldoff", { n: near.n, x: near.x, y: near.y + 1, z: near.z }); } if (!near.boss) { near.stun = Math.max(near.stun, near.kind === "brute" ? .2 : .8); near.vx = dx * 6; near.vz = dz * 6; } hurt(G, near, 60, false, 0, 0); return; }
    const a = C.aimed(G, I.assist || .02); if (a) { const Y = a.y + a.h * .62, d = hyp(a.x - ex, Y - ey, a.z - ez); dx = (a.x - ex) / d; dy = (Y - ey) / d; dz = (a.z - ez) / d; } const sp = g.spread * (hyp(p.vx, p.vz) > 3 ? 1.5 : 1); dx += (rand(G) - .5) * sp; dy += (rand(G) - .5) * sp; dz += (rand(G) - .5) * sp;
    let L = ray(G, ex, ey, ez, dx, dy, dz, 95), who = null, head = false;
    for (const f of G.foes) { if (f.st !== "idle") continue; const top = f.y + f.h, X = f.x - ex, Z = f.z - ez, t = (X * dx + Z * dz) / (dx * dx + dz * dz); if (t < 0 || t > L + f.r) continue; const qx = dx * t - X, qz = dz * t - Z, y = ey + dy * t; if (qx * qx + qz * qz > f.r * f.r || y < f.y - .05 || y > top + .1) continue; L = t; who = f; head = !["drone", "jet", "raptor", "heli", "van", "walker", "biker"].includes(f.kind) && y > f.y + f.h * .78; }
    ev(G, "fire", { gun: p.gun, x: ex + dx * L, y: ey + dy * L, z: ez + dz * L, who: who ? who.n : -1 }); if (who) { if (head) G.heads++; hurt(G, who, g.dmg * (head ? G.gear.sights ? 2.4 : 1.8 : 1), head, dx, dz); } if (p.gun !== "pistol") noise(G, p.x, p.z, 42); else if (!G.gear.soles) noise(G, p.x, p.z, 6); if (p.mag[p.gun] <= 0) reload(G);
  }
  function reload(G) { const p = G.p, g = C.GUNS[p.gun]; if (p.rel > 0 || p.mag[p.gun] >= g.mag) return; if (p.ammo[p.gun] <= 0) { p.gun = "pistol"; ev(G, "swap"); return; } p.rel = g.rel * (G.gear.hands ? .67 : 1); ev(G, "reload"); }
  function shot(G, x, y, z, dx, dy, dz, sp, dmg, o) { const s = { mine: false, rocket: false, emp: false, x, y, z, vx: dx * sp, vy: dy * sp, vz: dz * sp, l: 3.4, dmg, boom: 0, home: 0, g: 0, f: null, jet: false }; if (o) { if (o.boom) s.boom = o.boom; if (o.home) s.home = o.home; if (o.g) s.g = o.g; if (o.l) s.l = o.l; } if (G.ride) s.vz += -G.ride.v; G.shots.push(s); }
  function foeShot(G, f, sp, dmg, spread, turn, o) { const p = G.p, y0 = f.y + f.h * (f.kind === "drone" ? .4 : f.kind === "heli" ? .2 : .68); let X = p.x - f.x, Y = p.y + 1.1 - y0, Z = p.z - f.z; const d = hyp(X, Y, Z) || 1; if (o && o.lead) { X += p.vx * d / sp * .5; if (!G.ride) Z += p.vz * d / sp * .5; } X = X / d + (rand(G) - .5) * spread; Y = Y / d + (rand(G) - .5) * spread * .6; Z = Z / d + (rand(G) - .5) * spread; const a = turn || 0, c = Math.cos(a), s = Math.sin(a), k = f.r + .3; shot(G, f.x + X * k, y0, f.z + Z * k, X * c - Z * s, Y, X * s + Z * c, sp, dmg, o); }
  const ring = (G, x, y, z, v, dmg) => { G.rings.push({ x, y, z, r: 1, v, dmg, done: false }); ev(G, "slam", { x, y, z }); };
  const mark = (G, x, z, r, t, dmg) => { G.marks.push({ x, y: G.ride ? 0 : G.p.on && G.p.on.n ? G.p.y : G.cp[1], z, r, t, T: t, dmg }); };

  // ---------- the robots ----------
  function ground(G, x, y, z) { return ray(G, x, y + .6, z, 0, -1, 0, 2.2) < 1.6; }
  function face(f, x, z, k) { f.yaw += clamp(wrap(Math.atan2(f.x - x, f.z - z) - f.yaw), -k, k); }
  function go(G, f, X, Z, sp, dt) {
    const tx = X - f.x, tz = Z - f.z, d = hyp(tx, tz); if (sp > 0 && d > .4) { const ax = tx / d, az = tz / d; if (f.ground && !ground(G, f.x + ax * .9, f.y, f.z + az * .9)) { f.vx = 0; f.vz = 0; f.mt = Math.min(f.mt, .1); f.tx = f.hx; f.tz = f.hz; } else { f.vx = ax * sp; f.vz = az * sp; if (f.side > 0) { const s = f.n % 2 ? 1 : -1; f.vx = -az * sp * s; f.vz = ax * sp * s; } } } else { f.vx = 0; f.vz = 0; }
    if (f.side > 0) f.side -= dt; fallDown(G, f, dt); if (f.bump) { if (f.side <= 0) f.side = .5; f.bump = false; } f.walk = hyp(f.vx, f.vz);
  }
  function fallDown(G, f, dt) { f.vy -= 20 * dt; if (f.on && f.on.n) { const dx = f.on.dx || 0, dz = f.on.dz || 0; f.x += dx; f.z += dz; f.y += Math.min(0, f.on.dy || 0); f.hx += dx; f.hz += dz; } move(G, f, dt); }
  function pick(G, f, X, Z, a, b) { for (let i = 0; i < 6; i++) { const t = rand(G) * 6.283, q = a + rand(G) * (b - a), nx = X + Math.cos(t) * q, nz = Z + Math.sin(t) * q; if (ground(G, nx, f.y, nz) && !hit(G, nx, f.y + .3, nz, .5, 1.3) && see(G, f.x, f.y + .8, f.z, nx, f.y + .8, nz, .1)) { f.tx = nx; f.tz = nz; return; } } }
  function think(G, f, dt) {
    const p = G.p, K = FOE[f.kind]; if (f.flash > 0) f.flash -= dt; if (f.st === "dead") { f.deadT += dt; return; } if (f.st !== "idle") return; const dx = p.x - f.x, dz = p.z - f.z, d = hyp(dx, dz) || .01; f.cool -= dt; f.mt -= dt; if (f.open > 0) f.open -= dt;
    if (f.kind === "jet") return jet(G, f, dt); if (f.kind === "raptor") return raptor(G, f, dt); if (K.ride) return rider(G, f, dt, dx, dz); if (f.boss) return boss(G, f, dt, d, dx, dz);
    if (Math.floor(G.t * 60 + f.n * 7) % 8 < 1) f.los = d < 50 && see(G, f.x, f.y + f.h * .8, f.z, p.x, p.y + 1.2, p.z, .1);
    if (f.stun > 0) { f.stun -= dt; if (!K.fly) f.vy -= 20 * dt; else f.vy -= 6 * dt; const k = 1 - (f.ground ? 5 : .5) * dt; f.vx *= k; f.vz *= k; f.walk = 0; move(G, f, dt); if (f.y < G.W.killY) { f.hp = 0; f.st = "dead"; f.deadT = 0; G.kills++; ev(G, "kill", { n: f.n, kind: f.kind, x: f.x, y: f.y, z: f.z, fell: true, boss: false }); } return; }
    if (!f.alert) {   // it hasn't noticed you: walk the round, and look
      const a = Math.abs(wrap(Math.atan2(-dx, -dz) - f.yaw)), sees = f.los && d < (f.sleepy ? 7 : f.kind === "sniper" ? 45 : 26) && (a < 1 || d < 2.2 || f.kind === "drone"); if (sees) f.sus += dt * (d < 6 ? 3.2 : d < 13 ? 1.5 : .8) * (p.focusOn ? .6 : 1) * (G.gear.soles ? .65 : 1); else f.sus = Math.max(0, f.sus - dt * .35); if (f.sus >= 1) spot(G, f); if (sees && f.sus > .25) { face(f, p.x, p.z, 4 * dt); f.walk = 0; return; }
      if (K.fly) { f.y = f.hy + Math.sin(G.t * 1.6 + f.n) * .3; f.yaw += dt * .5; return; } if (f.patrol) { const q = f.patrol[f.pi]; if (f.wait > 0) { f.wait -= dt; f.walk = 0; f.yaw += Math.sin(f.wait * 3) * dt * 1.2; } else if (hyp(q[0] - f.x, q[1] - f.z) < .6) { f.pi = (f.pi + 1) % f.patrol.length; f.wait = 1.4; } else { face(f, q[0], q[1], 5 * dt); go(G, f, q[0], q[1], 1.7, dt); } } else { f.walk = 0; if (f.on && f.on.n) fallDown(G, f, dt); } return;
    }
    face(f, p.x, p.z, (f.kind === "shield" ? 2.6 : 7) * dt); f.blind = f.los ? 0 : f.blind + dt;
    if (K.fly) { if (f.mt <= 0) { f.mt = 1.4 + (f.n % 3) * .5; f.ang = rand(G) * 6.28; } const X = p.x + Math.cos(f.ang) * 8, Z = p.z - 7 + Math.sin(f.ang) * 5, Y = p.y + 3 + Math.sin(G.t * 1.7 + f.n) * .8; f.vx += clamp(X - f.x, -K.sp, K.sp) * 3.2 * dt; f.vz += clamp(Z - f.z, -K.sp, K.sp) * 3.2 * dt; f.vy = clamp(Y - f.y, -3, 3); const v = hyp(f.vx, f.vz); if (v > K.sp) { f.vx *= K.sp / v; f.vz *= K.sp / v; } move(G, f, dt); if (f.los && f.cool <= 0 && d < 34) { f.cool = (1.4 + rand(G) * .7) * G.D.cool; foeShot(G, f, 19, 8, G.D.acc, 0); ev(G, "pew", { n: f.n, k: 1 }); } return; }
    if (f.kind === "sniper") { f.walk = 0; fallDown(G, f, dt); f.vx = 0; f.vz = 0; if (f.los && d < 70) { if (f.aimT <= 0 && f.cool <= 0) { f.aimT = 1.5 * (G.D.cool > 1 ? 1.2 : 1); ev(G, "snipe", { n: f.n }); } } else if (f.aimT > .3) f.aimT = 0; if (f.aimT > 0) { f.aimT -= dt; if (f.aimT <= 0) { f.cool = 2.2 * G.D.cool; foeShot(G, f, 75, 34, .006, 0); ev(G, "pew", { n: f.n, k: 2 }); } } return; }
    if (f.kind === "brute") {
      if (f.wind > 0) { f.wind -= dt; f.vx = 0; f.vz = 0; if (f.wind <= 0) { ring(G, f.x, f.y, f.z, 11, 24); f.cool = 1.6; } fallDown(G, f, dt); f.walk = 0; return; }
      if (d < 5 && f.cool <= 0 && Math.abs(p.y - f.y) < 2) { f.wind = .75; ev(G, "windup", { n: f.n }); } else if (f.cool <= 0 && d > 11 && f.los) { f.cool = 2.2 * G.D.cool; for (const a of [-.2, -.1, 0, .1, .2]) foeShot(G, f, 16, 10, .03, a); ev(G, "pew", { n: f.n, k: 2 }); } let X = p.x, Z = p.z; if (hyp(f.x - f.hx, f.z - f.hz) > 26) { X = f.hx; Z = f.hz; } go(G, f, X, Z, f.cool > 1 || d < 2.4 ? 0 : K.sp, dt); return;
    }
    // tins, shields and elites: find a spot, move, shoot in bursts. Elites roll out of the way
    if (f.dash > 0) { f.dash -= dt; f.vx = f.ddx * 9.5; f.vz = f.ddz * 9.5; if (!ground(G, f.x + f.ddx * .8, f.y, f.z + f.ddz * .8)) { f.vx = 0; f.vz = 0; } fallDown(G, f, dt); f.walk = 0; return; }
    if (f.kind === "elite" && f.mt <= .1 && rand(G) < .6 && f.los) { const s = rand(G) < .5 ? 1 : -1; f.ddx = -dz / d * s; f.ddz = dx / d * s; if (ground(G, f.x + f.ddx * 3, f.y, f.z + f.ddz * 3)) { f.dash = .42; f.mt = .9 + rand(G); ev(G, "roll", { n: f.n }); return; } }
    if (f.mt <= 0) { f.mt = 1.1 + rand(G) * 1.6; if (f.blind > 4) { if (f.blind > 9 && !(f.on && f.on.n)) { f.x = f.sx; f.hx = f.sx; f.z = f.sz; f.hz = f.sz; f.blind = 0; } f.hx += clamp(p.x - f.hx, -4, 4); f.hz += clamp(p.z - f.hz, -4, 4); if (hit(G, f.hx, f.y + .3, f.hz, .5, 1.3) || !ground(G, f.hx, f.y, f.hz)) { f.hx = f.x; f.hz = f.z; } } if (f.kind === "shield") { f.tx = p.x; f.tz = p.z; } else pick(G, f, f.hx, f.hz, 1.5, f.kind === "elite" ? 7 : 5.5); }
    let sp = f.kind === "shield" && d < 5 ? 0 : K.sp; const busy = G.foes.filter(o => o.burst > 0 && o !== f).length;
    if (f.burst > 0) { if (f.kind !== "elite") sp = 0; f.bt -= dt; if (f.bt <= 0) { f.bt = f.kind === "elite" ? .1 : .15; f.burst--; foeShot(G, f, 24, 8, G.D.acc * (d > 22 ? 1.3 : 1), 0); ev(G, "pew", { n: f.n, k: 0 }); } } else if (f.los && f.cool <= 0 && busy < G.D.busy) { f.burst = f.kind === "elite" ? 5 : f.kind === "shield" ? 2 : 3; f.bt = .3; f.cool = (1.4 + rand(G) * 1.1) * G.D.cool; ev(G, "aim", { n: f.n }); }
    go(G, f, f.tx, f.tz, sp, dt); if (f.y < G.W.killY - 6) { f.st = "dead"; f.deadT = 9; }
  }
  // three jets take turns to fly over and shoot along the wing. A lock and one rocket brings one down
  function jet(G, f, dt) {
    const p = G.p, T = 13; if (f.jt < -50) f.jt = -(f.n % 3) * 4.3 + 2; f.jt += dt; if (f.jt < 0) { f.x = 0; f.y = -80; f.z = 200; return; } const u = f.jt % T / 6.4, side = f.n % 2 ? 1 : -1;
    if (u > 1) { f.y = -80; f.told = false; return; } if (!f.told) { f.told = true; f.ax = p.x; f.az = p.z; ev(G, "jet", { side }); }
    const a = (u - .5) * 2, ox = f.x, oy = f.y, oz = f.z; f.x = f.ax * .6 + side * a * 125; f.z = f.az - 34 + a * a * 26; f.y = 13 + a * a * 20; if (oy > -70) { f.vx = (f.x - ox) / dt; f.vy = (f.y - oy) / dt; f.vz = (f.z - oz) / dt; f.yaw = Math.atan2(-f.vx, -f.vz); }
    if (Math.abs(a) < .42 && f.cool <= 0) { f.cool = .12; const X = p.x - f.x, Y = p.y + .8 - f.y, Z = p.z - f.z, d = hyp(X, Y, Z); shot(G, f.x, f.y, f.z, X / d + (rand(G) - .5) * .09, Y / d + (rand(G) - .5) * .05, Z / d + (rand(G) - .5) * .09, 62, 7, null); if (rand(G) < .4) ev(G, "pew", { n: f.n, k: 3 }); }
  }

  // jets that fly along beside the bank: they slide up to the hole in its side, fire a burst, drop back and come again
  function raptor(G, f, dt) {
    const p = G.p, i = f.n2, c = (G.t + i * 4.1) % 8.2, near = c > .8 && c < 6.6, k = Math.min(1, dt * 1.9), X = near ? -14 - i * 5.5 : -30, Y = near ? p.y - .2 + i * 2.1 + Math.sin(G.t * 1.3 + i * 2) * .8 : p.y + 8, Z = near ? -40 + Math.sin(G.t * .7 + i * 2.6) * 4 : -16; f.alert = true; f.los = true;
    f.vx = (X - f.x) * 1.9; f.vy = (Y - f.y) * 1.9; f.vz = (Z - f.z) * 1.9; f.x += (X - f.x) * k; f.y += (Y - f.y) * k; f.z += (Z - f.z) * k; if (near && c > 1.7) face(f, p.x, p.z, 2.6 * dt); else f.yaw += clamp(-wrap(f.yaw), -2 * dt, 2 * dt);
    if (near && c > 2.3 && c < 6 && f.cool <= 0) { f.cool = .14; f.fan++; if (f.fan % 11 < 6) { foeShot(G, f, 30, 6, .07, 0, null); ev(G, "pew", { n: f.n, k: 3 }); } }
  }

  // ---------- the bosses. Each one shows you what's coming, then leaves an opening ----------
  function setMode(G, f, m, t) { f.mode = m; f.modeT = t; f.told = false; f.fan = 0; ev(G, "mode", { n: f.n, mode: m }); }
  function pair(G, f) { return G.foes.find(o => o !== f && o.tag === f.tag && o.boss && o.st === "idle"); }
  function boss(G, f, dt, d, dx, dz) {
    const p = G.p; f.modeT -= dt; f.los = true; f.alert = true;
    if (f.stun > 0) { f.stun -= dt; f.vx = 0; f.vz = 0; f.walk = 0; if (G.ride) { f.y = Math.max(2.2, f.y - 8 * dt); f.z += (p.z - 16 - f.z) * Math.min(1, dt * 4); f.x += (0 - f.x) * dt; } else if (f.kind === "heli") f.y = Math.max(p.y + .6, f.y - 8 * dt); else if (f.kind !== "walker") { f.vy -= 24 * dt; move(G, f, dt); } if (f.stun <= 0) { f.modeT = 0; f.cool = .8; ev(G, "bossup", { n: f.n }); } return; }
    if (f.kind === "ace") return ace(G, f, dt, d, dx, dz); if (f.kind === "deuce") return deuce(G, f, dt, d, dx, dz); if (f.kind === "heli") return heli(G, f, dt, d, dx, dz); if (f.kind === "walker") return walker(G, f, dt, d, dx, dz); if (f.kind === "foreman") return foreman(G, f, dt, d, dx, dz); if (f.kind === "twin") return twin(G, f, dt, d, dx, dz); return vale(G, f, dt, d, dx, dz);
  }
  // Ace throws cards and chips from far away. Deuce comes at you. When one falls the other gets angry
  function ace(G, f, dt, d, dx, dz) {
    const p = G.p, mad = pair(G, f) ? 1 : .6; if (f.mode === "") setMode(G, f, "cards", 6); face(f, p.x, p.z, 8 * dt); if (f.mt <= 0) { f.mt = 1.3 + rand(G); pick(G, f, p.x, p.z, 9, 14); }
    if (f.modeT <= 0) { if (f.mode === "cards") { setMode(G, f, "chips", 2.4); } else if (f.mode === "chips") { setMode(G, f, "tired", 2.2 * mad); f.open = 2.2 * mad; } else setMode(G, f, "cards", 6); }
    if (f.mode === "cards" && f.cool <= 0) { f.fan++; f.cool = (f.fan % 3 === 0 ? 1 : .55) * mad * G.D.cool; if (f.fan % 3 === 0) { for (let i = -3; i <= 3; i++) foeShot(G, f, 17, 9, .01, i * .13); ev(G, "pew", { n: f.n, k: 5 }); } else { foeShot(G, f, 25, 9, G.D.acc, 0); ev(G, "pew", { n: f.n, k: 5 }); } }
    if (f.mode === "chips" && f.cool <= 0) { f.cool = .34 * mad; mark(G, p.x + p.vx * .5 + (rand(G) - .5) * 5, p.z + p.vz * .5 + (rand(G) - .5) * 5, 2.3, .95, 24); ev(G, "toss", { n: f.n }); } go(G, f, f.tx, f.tz, f.mode === "tired" ? 0 : 4.4 / mad, dt);
  }
  function deuce(G, f, dt, d, dx, dz) {
    const p = G.p, mad = pair(G, f) ? 1 : .62; if (f.dash > 0) { f.dash -= dt; f.vx = f.ddx * 17; f.vz = f.ddz * 17; fallDown(G, f, dt); f.walk = 9; if (d < 1.7 && Math.abs(p.y - f.y) < 1.4) { ouch(G, 26, f.x, f.z, "shot"); f.dash = 0; f.cool = .9 * mad; if (p.dash <= 0) { p.vx += f.ddx * 9; p.vz += f.ddz * 9; } } else if (f.dash <= 0 || f.bump) { f.dash = 0; f.bump = false; f.fan++; if (f.fan % (mad < 1 ? 3 : 2) === 0) { f.stun = 1.5; ev(G, "stun", { n: f.n }); } f.cool = .5 * mad; } return; }
    face(f, p.x, p.z, 9 * dt); if (f.wind > 0) { f.wind -= dt; f.vx = 0; f.vz = 0; f.walk = 0; fallDown(G, f, dt); if (f.wind <= 0) { if (f.mode === "stomp") { ring(G, f.x, f.y, f.z, 13, 20); f.cool = 1.1 * mad; f.mode = ""; } else { f.ddx = dx / d; f.ddz = dz / d; f.dash = Math.min(.75, d / 17 + .16); ev(G, "dash", { n: f.n }); } } return; }
    if (f.cool <= 0 && d < 14) { f.wind = .55; f.mode = d < 4 && rand(G) < .5 ? "stomp" : "dash"; ev(G, "windup", { n: f.n }); } go(G, f, p.x, p.z, d < 2.4 ? 0 : 4.6 / mad, dt);
  }
  // the helicopter: guns, rockets, bombs, then it drops low. That's when to hook it
  function heli(G, f, dt, d, dx, dz) {
    const p = G.p, R = G.ride, fast = f.phase * .18, order = ["guns", "rockets", "bombs", "low"]; if (f.mode === "") { setMode(G, f, "guns", 4); f.pi = 0; } if (f.modeT <= 0) { f.pi = (f.pi + 1) % 4; const m = order[f.pi]; setMode(G, f, m, m === "low" ? 4.2 : m === "guns" ? 3.8 : 3); if (m === "low") f.open = 4.2; }
    const low = f.mode === "low", s = Math.sin(G.t * (f.mode === "guns" ? 1.1 : .6)); let X, Y, Z; if (R) { X = s * 6; Y = low ? 3 : 7.5; Z = p.z - (low ? 18 : 27); f.z -= R.v * dt; } else { const a = G.W.arena, sd = f.pi % 2 ? 1 : -1; X = a[0] + sd * (low ? 10 : 18); Y = a[1] + (low ? 1.2 : 7); Z = p.z - 9 + s * 9; } const k = Math.min(1, dt * (R ? 2.4 : 1.5)); f.vx = (X - f.x) * 1.5; f.x += (X - f.x) * k; f.y += (Y - f.y) * k; f.z += (Z - f.z) * k; face(f, p.x, p.z, 4 * dt);
    if (f.mode === "guns" && f.cool <= 0 && f.modeT < 3.2) { f.cool = .1; foeShot(G, f, 34, 6, .1, 0); if (rand(G) < .5) ev(G, "pew", { n: f.n, k: 3 }); }
    if (f.mode === "rockets" && f.cool <= 0 && f.modeT < 2.6) { f.cool = .5 - fast; const q = f.fan++ % 2 ? .5 : -.5; foeShot(G, f, R ? 15 : 14, 20, .02, q, { boom: 2.4, home: 1.5, l: 4 }); ev(G, "pew", { n: f.n, k: 4 }); }
    if (f.mode === "bombs" && f.cool <= 0 && f.modeT < 2.7) { f.cool = .42 - fast * .5; if (R) mark(G, clamp(p.x + (rand(G) - .5) * 7, -6, 6), p.z - R.v * 1.15 + (rand(G) - .5) * 2, 2.4, 1.15, 26); else mark(G, p.x + p.vx * .6 + (rand(G) - .5) * 5, p.z + p.vz * .6 + (rand(G) - .5) * 6, 2.5, 1.05, 26); ev(G, "toss", { n: f.n }); }
  }
  // a walking gate: stamps, a minigun, a beam you have to jump, and then its chest opens to cool down
  function walker(G, f, dt, d, dx, dz) {
    const p = G.p, order = f.phase === 0 ? ["stomp", "gun", "open"] : f.phase === 1 ? ["stomp", "beam", "gun", "open"] : ["beam", "stomp", "gun", "beam", "open"]; if (f.mode === "") { f.pi = -1; f.modeT = 0; } if (f.modeT <= 0) { f.pi = (f.pi + 1) % order.length; const m = order[f.pi]; setMode(G, f, m, m === "stomp" ? 3.4 : m === "gun" ? 3 : m === "beam" ? 3.6 : 4); if (m === "open") f.open = 4; }
    f.walk = 0; f.y = 0; const still = f.mode === "open" || f.mode === "beam"; if (!still) { face(f, p.x, p.z, 1.6 * dt); if (d > 8) { const k = 2.8 * dt / d; f.x = clamp(f.x + dx * k, -17, 17); f.z = clamp(f.z + dz * k, -88, -34); f.walk = 2.8; } }
    if (f.mode === "stomp") { if (f.wind > 0) { f.wind -= dt; f.walk = 0; if (f.wind <= 0) { ring(G, f.x, 0, f.z, 14 + f.phase * 2, 24); f.cool = .75 - f.phase * .15; } } else if (f.cool <= 0 && f.modeT > .7) { f.wind = .7; ev(G, "windup", { n: f.n }); } }
    if (f.mode === "gun" && f.modeT < 2.5 && f.cool <= 0) { f.cool = .085; foeShot(G, f, 26, 6, .13, 0); if (rand(G) < .5) ev(G, "pew", { n: f.n, k: 0 }); }
    if (f.mode === "beam" && !f.told) { f.told = true; const a = Math.atan2(f.x - p.x, f.z - p.z), s = rand(G) < .5 ? 1 : -1; G.beams.push({ n: f.n, x: f.x, y: .75, z: f.z, a: a - s * 1.9, w: s * 1.75, len: 46, wait: .9, t: 2.6, dmg: 26, hit: 0 }); ev(G, "beam", { n: f.n }); } f.ang = f.mode === "beam" ? 1 : 0;
  }
  // the Foreman charges. Get behind something solid and he knocks himself out
  function foreman(G, f, dt, d, dx, dz) {
    const p = G.p, k = 1 - f.phase * .15; if (f.dash > 0) { f.dash -= dt; f.vx = f.ddx * 15; f.vz = f.ddz * 15; f.bump = false; const x = f.x, z = f.z; fallDown(G, f, dt); f.walk = 9; if (d < 2.1 && Math.abs(p.y - f.y) < 1.6) { ouch(G, 36, f.x, f.z, "shot"); f.dash = 0; f.cool = 1.2 * k; if (p.dash <= 0) { p.vx += f.ddx * 12; p.vz += f.ddz * 12; p.vy = 4; } } else if (f.bump || hyp(f.x - x, f.z - z) < 4 * dt) { f.dash = 0; f.bump = false; f.stun = 3.4 * k; ev(G, "crash", { n: f.n, x: f.x, y: f.y + 1, z: f.z }); ev(G, "stun", { n: f.n }); } return; }
    face(f, p.x, p.z, 5 * dt); if (f.wind > 0) { f.wind -= dt; f.vx = 0; f.vz = 0; f.walk = 0; fallDown(G, f, dt); if (f.wind <= 0) { if (f.mode === "slam") { ring(G, f.x, f.y, f.z, 13, 26); f.cool = 1.1 * k; if (f.phase > 1 && f.fan++ % 2 === 0) { f.wind = .5; } } else if (f.mode === "throw") { for (const a of f.phase ? [-.24, 0, .24] : [0]) foeShot(G, f, 17, 26, .02, a, { boom: 2.6, lead: true }); ev(G, "pew", { n: f.n, k: 4 }); f.cool = 1.2 * k; } else { f.ddx = dx / d; f.ddz = dz / d; f.dash = 2; ev(G, "dash", { n: f.n }); } } return; }
    if (f.cool <= 0) { f.pi++; f.mode = d < 5 ? "slam" : f.pi % 2 ? "charge" : "throw"; f.wind = f.mode === "charge" ? .85 : .7; ev(G, "windup", { n: f.n }); ev(G, "mode", { n: f.n, mode: f.mode }); } go(G, f, p.x, p.z, d < 3 ? 0 : 3.6, dt);
  }
  // two jetpacks working together: crossfire, then one dives. After a dive it hangs there for a moment
  function twin(G, f, dt, d, dx, dz) {
    const p = G.p, other = pair(G, f), k = other ? 1 : .6, a = G.W.planes[4], me = f.n2 ? 1 : -1; if (f.mode === "") setMode(G, f, "cross", f.n2 ? 4 : 6.5);
    if (f.mode === "dive") { if (f.wind > 0) { f.wind -= dt; face(f, p.x, p.z, 9 * dt); f.y += 2.4 * dt; if (f.wind <= 0) { const Y = p.y + .6 - f.y, q = hyp(dx, Y, dz) || 1; f.vx = dx / q * 24; f.vy = Y / q * 24; f.vz = dz / q * 24; f.dash = q / 24 + .2; ev(G, "dash", { n: f.n }); } return; }
      if (f.dash > 0) { f.dash -= dt; f.x += f.vx * dt; f.y = Math.max(p.y + .2, f.y + f.vy * dt); f.z += f.vz * dt; if (hyp(p.x - f.x, p.y + .5 - f.y, p.z - f.z) < 1.8) { ouch(G, 28, f.x, f.z, "shot"); f.dash = 0; } if (f.dash <= 0) { boom(G, f.x, f.y, f.z, 2.6, 14, false); setMode(G, f, "hang", 2.8 * k); f.open = 2.8 * k; } return; } }
    if (f.modeT <= 0) { if (f.mode === "hang") setMode(G, f, "cross", 5 * k); else { setMode(G, f, "dive", 9); f.wind = .8; ev(G, "windup", { n: f.n }); return; } }
    face(f, p.x, p.z, 9 * dt); const X = a.x + me * (7 + Math.sin(G.t * .8) * 3), Z = p.z - 9 + Math.cos(G.t * .7 + me) * 7, Y = a.y + (f.mode === "hang" ? 1.6 : 4.6) + Math.sin(G.t * 2 + me) * .5, q = Math.min(1, dt * (f.mode === "hang" ? .6 : 2)); f.vx = (X - f.x) * 2; f.x += (X - f.x) * q; f.z += (Z - f.z) * q; f.y += (Y - f.y) * Math.min(1, dt * 2.4);
    if (f.mode === "cross" && f.cool <= 0) { f.fan++; if (f.fan % 4 === 0) { f.cool = 1.1 * k; for (const t of [-.24, -.12, 0, .12, .24]) foeShot(G, f, 17, 8, .02, t); ev(G, "pew", { n: f.n, k: 2 }); } else { f.cool = .42 * k; foeShot(G, f, 25, 8, G.D.acc, 0); ev(G, "pew", { n: f.n, k: 0 }); } }
  }
  function vale(G, f, dt, d, dx, dz) {
    const p = G.p, cz = -80, k = 1 - f.phase * .15; if (f.dash > 0) { f.dash -= dt; f.vx = f.ddx * 19; f.vz = f.ddz * 19; fallDown(G, f, dt); if (d < 1.7 && Math.abs(p.y - f.y) < 1.4) { ouch(G, 30, f.x, f.z, "shot"); f.dash = 0; f.cool = .8; } return; }
    face(f, p.x, p.z, 8 * dt); if (f.wind > 0) { f.wind -= dt; f.vx = 0; f.vz = 0; f.walk = 0; fallDown(G, f, dt); if (f.wind <= 0) { f.ddx = dx / d; f.ddz = dz / d; f.dash = Math.min(.6, d / 19 + .12); f.cool = .5; ev(G, "dash", { n: f.n }); } return; }
    if (f.mode === "" || f.mode === "down" || f.modeT <= 0) { const fly = f.mode === "walk"; if (f.mode === "fly") { ring(G, f.x, 0, f.z, 14, 20); f.vy = -14; } setMode(G, f, fly ? "fly" : "walk", fly ? 9 : 8); f.mt = 0; if (fly) f.open = 9; else f.open = 0; if (f.phase > 1 && !fly) { const a = Math.atan2(f.x - p.x, f.z - p.z), s = rand(G) < .5 ? 1 : -1; G.beams.push({ n: f.n, x: 0, y: .75, z: cz, a: a - s * 2, w: s * 1.35, len: 30, wait: 1, t: 4.5, dmg: 26, hit: 0 }); ev(G, "beam", { n: f.n }); } }
    if (f.mt <= 0) { f.mt = 1.4 + rand(G); for (let i = 0; i < 8; i++) { const a = rand(G) * 6.283, q = 7 + rand(G) * 8, x = clamp(p.x + Math.cos(a) * q, -19, 19), z = clamp(p.z + Math.sin(a) * q, cz - 19, cz + 18); if (!hit(G, x, f.mode === "fly" ? 5 : .2, z, .8, 1.6)) { f.tx = x; f.tz = z; break; } } }
    const X = f.tx - f.x, Z = f.tz - f.z, q = hyp(X, Z), s = f.mode === "fly" ? 6.8 : 5; if (q > .6) { f.vx = X / q * s; f.vz = Z / q * s; } else { f.vx = 0; f.vz = 0; } if (f.mode === "fly") f.vy = clamp(5.6 + Math.sin(G.t * 2) * .4 - f.y, -5, 5); else f.vy -= 24 * dt; move(G, f, dt); f.walk = f.mode === "fly" ? 0 : hyp(f.vx, f.vz);
    if (f.cool > 0 || !see(G, f.x, f.y + 1.5, f.z, p.x, p.y + 1.2, p.z, .1)) return; f.fan++;
    if (f.mode === "fly") { f.cool = 1.15 * k * G.D.cool; foeShot(G, f, 15, 20, .04, 0, { boom: 2.6, lead: true }); ev(G, "pew", { n: f.n, k: 4 }); if (f.phase > 0) mark(G, p.x + p.vx * .6, p.z + p.vz * .6, 2.4, 1, 24); return; }
    if (f.phase > 0 && f.fan % 5 === 0) { f.wind = .5; ev(G, "windup", { n: f.n }); } else if (f.fan % 3 === 0) { f.cool = 1.1 * k * G.D.cool; for (const a of [-.26, -.13, 0, .13, .26]) foeShot(G, f, 17, 9, .02, a); ev(G, "pew", { n: f.n, k: 2 }); } else { f.cool = .42 * k * G.D.cool; foeShot(G, f, 25, 8, G.D.acc, 0); ev(G, "pew", { n: f.n, k: 0 }); }
  }

  // ---------- on the road ----------
  function rider(G, f, dt, dx, dz) {
    const p = G.p, R = G.ride, van = f.kind === "van", s = f.n2 % 2 ? 1 : -1; if (f.stun > 0) f.stun -= dt; f.y = 0; f.walk = R.v;
    if (f.mode === "") { f.mode = "in"; f.x = s * 4; f.z = p.z + (van ? -75 - f.n2 * 26 : 16 + f.n2 * 5); f.jt = f.n * 1.7; } if (f.mt <= 0) { f.mt = 1.6 + rand(G) * 1.4; f.tx = van ? s * 3 + (rand(G) - .5) * 4 : (rand(G) - .5) * 11; f.tz = van ? -24 - f.n2 * 9 : -9 - rand(G) * 13 - f.n2 * 2; }
    f.x += clamp(f.tx - f.x, -5 * dt, 5 * dt); f.z += -R.v * dt + clamp(p.z + f.tz - f.z, -13 * dt, 13 * dt); f.vx = f.tx - f.x; f.yaw = clamp(-f.vx * .05, -.25, .25); if (Math.abs(f.z - p.z) > 45) return;
    if (f.cool <= 0) { if (van) { f.fan++; f.cool = (f.fan % 3 === 0 ? 1.5 : .8) * G.D.cool; if (f.fan % 3 === 0) { G.mines.push({ x: f.x, z: f.z + 4, t: 9 }); ev(G, "toss", { n: f.n }); } else { for (const a of [-.1, 0, .1]) foeShot(G, f, 22, 7, .04, a); ev(G, "pew", { n: f.n, k: 2 }); } } else { if (f.burst <= 0) f.burst = 3; f.burst--; f.cool = f.burst > 0 ? .13 : (1.6 + rand(G)) * G.D.cool; foeShot(G, f, 24, 6, .07, 0); ev(G, "pew", { n: f.n, k: 0 }); } }
  }
  function riding(G, I, dt, w) {
    const p = G.p, R = G.ride, W = G.W, s = W.steps[G.step], mx = clamp(I.mx || 0, -1, 1), want = 33 + (I.mz || 0) * 7; R.v += (want - R.v) * Math.min(1, w * 1.6); if (I.dash && p.dc <= 0 && mx !== 0) { p.dash = .26; p.dc = .9; p.dx = mx > 0 ? 1 : -1; ev(G, "dodge"); }
    const vx = p.dash > 0 ? p.dx * 20 : mx * 10.5; p.vx += (vx - p.vx) * Math.min(1, w * (p.dash > 0 ? 30 : 9)); p.x += p.vx * w; if (Math.abs(p.x) > W.half) { p.x = clamp(p.x, -W.half, W.half); p.vx = 0; } R.lean += (-p.vx * .045 - R.lean) * Math.min(1, w * 9); p.z -= R.v * w; p.vz = -R.v;
    if (I.jump && R.y <= 0) { R.vy = 6.6; ev(G, "jump"); } if (W.ramp && p.z < W.ramp[0] && p.z > W.ramp[1] && R.y <= .1 && Math.abs(p.x) < 6.4) { R.vy = 11.5; R.v = Math.max(R.v, 36); ev(G, "ramp"); } let over = false; for (const g of W.gaps) if (p.z < g[0] && p.z > g[1]) over = true;
    const air = R.y > 0 || R.vy > 0; R.vy -= 19 * w; R.y += R.vy * w; if (R.y <= 0) { if (over) { if (R.y < -7) { p.y = R.y; die(G, "fell"); return; } } else if (R.y > -2 || !over) { if (air && R.vy < -4) ev(G, "land", { hard: false }); R.y = 0; R.vy = 0; } } p.y = R.y; p.ground = R.y <= 0;
    // cars coming the other way, and slow ones
    R.ct -= w; if (s && s.cars && R.ct <= 0) { R.ct = .9 + rand(G) * 1.1; const lane = [-5, -1.8, 1.8, 5][Math.floor(rand(G) * 4)], on = lane < 0; let ok = true; for (const g of W.gaps) if (p.z - 170 < g[0] + 60 && p.z - 170 > g[1] - 60) ok = false; if (ok) R.cars.push({ x: lane, z: p.z - 170, v: on ? 14 : -16, k: Math.floor(rand(G) * 4), hit: false }); }
    const keep = []; for (const c of R.cars) { c.z += c.v * w; if (c.z < p.z + 14) keep.push(c); if (!c.hit && Math.abs(c.x - p.x) < 1.55 && Math.abs(c.z - p.z) < 2.9 && R.y < 1.3) { c.hit = true; R.v = 16; p.vx = (p.x > c.x ? 1 : -1) * 9; ouch(G, 26, c.x, c.z, "crash"); ev(G, "crash", { x: c.x, y: 1, z: c.z, n: -1 }); if (G.stepT === 0) return; } } R.cars = keep;
    const m2 = []; for (const m of G.mines) { m.t -= w; if (hyp(m.x - p.x, m.z - p.z) < 1.7 && R.y < 1) { boom(G, m.x, .4, m.z, 2.6, 24, false); } else if (m.t > 0 && m.z < p.z + 10) m2.push(m); } G.mines = m2;
    if (s && s.loopz && p.z < s.loopz) { const L = W.P; p.z += L; for (const f of G.foes) if (f.st === "idle") f.z += L; for (const l of [G.shots, G.marks, G.mines, R.cars, G.rings]) for (const q of l) q.z += L; ev(G, "loop", { L }); }
  }

  // ---------- one tick ----------
  // I: mx (right), mz (forward), yaw, pitch, fire, jump, dash, hook, emp, focus, swap, reload, assist
  C.step = (G, I, dt) => {
    if (G.st !== "play") return; const p = G.p, W = G.W; if (G.fall) { G.t += dt; falling(G, I, dt); return; }
    // slow motion: the world slows down, you mostly don't
    if (I.focus && p.focus > 12 && !p.focusOn) { p.focusOn = true; ev(G, "focus", { on: true }); } else if (I.focus && p.focusOn) { p.focusOn = false; ev(G, "focus", { on: false }); } if (p.focusOn) { p.focus -= (G.gear.clock ? 13 : 19) * dt; if (p.focus <= 0) { p.focus = 0; p.focusOn = false; ev(G, "focus", { on: false }); } } else p.focus = Math.min(100, p.focus + 2.2 * dt); G.slow += ((p.focusOn ? .32 : 1) - G.slow) * Math.min(1, dt * 12); const w = dt * G.slow, mine = dt * (.55 + .45 * G.slow); G.t += w;
    const s = W.steps[G.step]; G.stepT += w; for (const k in W.groups) { const g = W.groups[k]; g.ox = g.x; g.oy = g.y; g.oz = g.z; } if (W.tick) W.tick(G, w); for (const k in W.groups) { const g = W.groups[k]; g.dx = g.x - g.ox; g.dy = g.y - g.oy; g.dz = g.z - g.oz; }
    if (p.down <= 0) { p.yaw = I.yaw; p.pitch = clamp(I.pitch, -1.45, 1.45); } p.cool -= mine; p.hc -= dt; p.dc -= dt; p.hurt += dt; if (p.dash > 0) p.dash -= dt; if (p.down > 0) p.down -= dt; if (p.safe > 0) p.safe -= dt; const most = G.gear.pouch ? 4 : 3; if (p.emp < most) { p.empT += dt; if (p.empT > (G.gear.pouch ? 16 : 22)) { p.empT = 0; p.emp++; ev(G, "empup"); } }
    if (p.rel > 0) { p.rel -= mine; if (p.rel <= 0) { const g = C.GUNS[p.gun], n = Math.min(g.mag - p.mag[p.gun], p.ammo[p.gun]); p.mag[p.gun] += n; p.ammo[p.gun] -= n; p.rel = 0; ev(G, "ready"); } } if (p.hurt > 4.5 && p.hp < 60) p.hp = Math.min(60, p.hp + G.D.regen * dt);
    if (I.swap) { const o = p.gun; if (typeof I.swap === "string" && p.guns.includes(I.swap)) p.gun = I.swap; else p.gun = p.guns[(p.guns.indexOf(o) + 1) % p.guns.length]; p.rel = 0; p.cool = .25; if (p.mag[p.gun] <= 0) reload(G); ev(G, "swap"); } if (I.reload) reload(G); if (I.hook) hookFire(G);
    if (I.emp && p.emp > 0 && !p.zip) { p.emp--; const d3 = look(p), v = 19; G.shots.push({ mine: true, rocket: false, emp: true, boom: 0, x: p.x + d3[0] * .5, y: p.y + 1.4, z: p.z + d3[2] * .5, vx: d3[0] * v, vy: d3[1] * v + 3.4, vz: d3[2] * v - (G.ride ? G.ride.v : 0), l: 1.5, f: null, dmg: 0, home: 0, g: 15 }); ev(G, "throw"); }
    // the wind on the roof: a warning, then a push. Standing right behind something keeps it off you
    if (W.wind && G.step > 0 && !(s && s.boss)) { G.gustT -= w; if (G.gustT <= 1.4 && !G.warned) { G.warned = true; G.gx = G.t * 7 % 2 < 1 ? 1 : -1; ev(G, "gust", { side: G.gx }); } if (G.gustT <= 0) { G.gust = 1; if (G.gustT < -2) { G.gustT = 8 + (G.t * 3) % 4; G.gust = 0; G.warned = false; } } G.cover = G.gust > 0 && (ray(G, p.x, p.y + .5, p.z, -G.gx, 0, 0, 2.6) < 2.5 || ray(G, p.x, p.y + .9, p.z, -G.gx, 0, 0, 2.6) < 2.5 || ray(G, p.x, p.y + .5, p.z, 0, 0, -1, 2.2) < 2.1); } else { G.gust = 0; G.cover = false; }
    if (G.ride) { const was = G.deaths; riding(G, I, dt, w); if (G.deaths !== was || G.st !== "play") return; }
    else if (p.zip) {
      const z = p.zip, h = z.h, g = h.g; z.t += mine; const u = Math.min(1, z.t / z.T), e = u * u * (3 - 2 * u) * .55 + u * .45, X = h.to[0] + g.x, Y = h.to[1] + g.y, Z = h.to[2] + g.z, ox = p.x, oz = p.z; p.x = z.x + (X - z.x) * e; p.z = z.z + (Z - z.z) * e; p.y = z.y + (Y - z.y) * e + Math.sin(e * PI) * z.up + .02; p.vx = (p.x - ox) / dt; p.vz = (p.z - oz) / dt; p.vy = 0; if (u >= 1) { p.zip = null; p.y = Y + .02; p.vx = clamp(p.vx, -2, 2); p.vz = clamp(p.vz, -2, 2); p.on = g; p.ground = true; ev(G, "land", { hard: true }); }
    } else {
      let mx = I.mx || 0, mz = I.mz || 0; const l = hyp(mx, mz); if (l > 1) { mx /= l; mz /= l; } if (p.down > 0) { mx = 0; mz = 0; } const c = Math.cos(p.yaw), n = Math.sin(p.yaw), sp = 6.6; let wx = mx * c - mz * n, wz = -mx * n - mz * c;
      if (I.dash && p.dc <= 0 && p.down <= 0) { const q = hyp(wx, wz); if (q > .2) { p.dx = wx / q; p.dz = wz / q; } else { p.dx = n; p.dz = c; } p.dash = .26; p.dc = G.gear.boots ? .55 : .85; ev(G, "dodge"); }
      if (p.dash > 0) { p.vx = p.dx * 17; p.vz = p.dz * 17; } else { const k = Math.min(1, mine * (p.ground ? 12 : 3.2)); p.vx += (wx * sp - p.vx) * k; p.vz += (wz * sp - p.vz) * k; }
      if (G.gust > 0 && !G.cover) p.vx += G.gx * (p.ground ? 38 : 16) * w;
      p.coy = p.ground ? .12 : p.coy - dt; if (I.jump && p.coy > 0) { p.vy = 8.4; p.coy = 0; ev(G, "jump"); }
      if (p.on && p.on.n && p.ground) { p.x += p.on.dx; p.z += p.on.dz; p.y += p.on.dy; } p.vy -= 21 * mine; const was = p.ground, vy = p.vy; move(G, p, mine); if (p.ground && !was && vy < -6) ev(G, "land", { hard: false }); if (!p.ground && p.on && p.vy < -9) p.on = null;
    }
    if (I.fire) shoot(G, I);
    if (p.gun === "rocket") { const d3 = look(p); let b = null, bs = .94; for (const f of G.foes) if (f.st === "idle" && (f.kind === "jet" ? f.y > -50 : f.kind === "drone" || f.kind === "heli" || f.kind === "twin")) { const X = f.x - p.x, Y = f.y - p.y - EYE, Z = f.z - p.z, k = (X * d3[0] + Y * d3[1] + Z * d3[2]) / hyp(X, Y, Z); if (k > bs) { bs = k; b = f; } } if (b !== p.lock) { p.lock = b; p.lockT = 0; } else if (b) { const o = p.lockT; p.lockT += mine; if (o < .55 && p.lockT >= .55) ev(G, "locked"); } } else p.lock = null;
    const lives = G.deaths; for (const f of G.foes) { think(G, f, w); if (G.deaths !== lives || G.st !== "play") return; }
    flying(G, w); if (G.deaths !== lives || G.st !== "play") return; hazards(G, w); if (G.deaths !== lives || G.st !== "play") return;
    // things to pick up
    for (const t of W.tapes) if (!t.got && hyp(p.x - t.x - t.g.x, p.z - t.z - t.g.z) < 1.5 && Math.abs(p.y + .9 - t.y - t.g.y) < 1.6) { t.got = true; G.tapes.push(t.id); ev(G, "tape", { id: t.id }); }
    for (const t of W.items) if (!t.got && hyp(p.x - t.x, p.z - t.z) < (t.kind === "plan" ? 3.2 : 1.5) && Math.abs(p.y + .8 - t.y) < 1.9) { if (t.kind === "ammo") { if (p.ammo.rifle > 230 || !p.guns.includes("rifle")) continue; p.ammo.rifle = Math.min(240, p.ammo.rifle + 60); if (p.emp < most) p.emp++; } else if (t.kind === "health") { if (p.hp > 95) continue; p.hp = 100; } else if (t.kind === "gold") G.gold++; else if (t.kind !== "plan") { if (!p.guns.includes(t.kind)) p.guns.push(t.kind); else if (t.kind === "rifle") p.ammo.rifle = Math.min(240, p.ammo.rifle + 60); p.gun = t.kind; p.rel = 0; } t.got = true; ev(G, "item", { kind: t.kind }); }
    if (W.key && W.key.on && !W.key.got && hyp(p.x - W.key.x, p.z - W.key.z) < 1.6 && Math.abs(p.y + 1 - W.key.y) < 1.8) { W.key.got = true; ev(G, "item", { kind: "key" }); }
    if (!G.ride) { if (p.y < W.killY - 30 || (p.y < W.killY && !p.zip && !(p.on && p.on.n))) { die(G, "fell"); return; } if (W.planes && !p.zip) { let q = W.planes[0]; for (const a of W.planes) if (Math.abs(a.z - p.z) < Math.abs(q.z - p.z)) q = a; if (p.y < q.y - 26) { die(G, "fell"); return; } } }
    // is this part done?
    if (s.time) { G.left -= w; if (G.left <= 0) { die(G, "late"); return; } }
    let ok = false; if (s.at) ok = hyp(p.x - s.at[0], p.z - s.at[2]) < s.r && Math.abs(p.y - s.at[1]) < 3 && !p.zip; else if (s.kill) ok = G.foes.every(f => f.tag !== s.kill || f.st === "dead") && G.stepT > (s.hold || 0); else if (s.key) ok = W.key.got; else if (s.item) ok = p.guns.includes(s.item) || W.items.some(t => t.kind === s.item && t.got); else if (s.on) ok = p.on === W.groups[s.on] && p.ground; else if (s.ride) ok = p.on === W.groups[s.ride] && p.ground; else if (s.reach) ok = p.z < s.reach; else if (s.gold) ok = G.gold >= s.gold; else if (s.wait) ok = G.stepT > s.wait;
    if (ok) next(G);
  };
  function flying(G, w) {
    const p = G.p, keep = [], lives = G.deaths, list = G.shots; for (const b of list) {
      b.l -= w; if (b.g) b.vy -= b.g * w; if (b.f && b.f.st === "idle") { const f = b.f, X = f.x + f.vx * .12 - b.x, Y = f.y + f.h / 2 - b.y, Z = f.z + f.vz * .12 - b.z, d = hyp(X, Y, Z), v = 88, k = Math.min(1, w * 9); b.vx += (X / d * v - b.vx) * k; b.vy += (Y / d * v - b.vy) * k; b.vz += (Z / d * v - b.vz) * k; if (d < f.r + 1.8) { hurt(G, f, f.boss ? 200 : 400, false, 0, 0); boom(G, b.x, b.y, b.z, 5, 0, true); continue; } }
      if (b.home > 0 && p.dash <= 0) { const o = G.ride ? G.ride.v : 0, X = p.x - b.x, Y = p.y + 1 - b.y, Z = p.z - b.z, d = hyp(X, Y, Z) || 1, v = hyp(b.vx, b.vy, b.vz + o), k = Math.min(1, b.home * w); if (d > 5) { b.vx += (X / d * v - b.vx) * k; b.vy += (Y / d * v - b.vy) * k; b.vz += (Z / d * v - o - b.vz) * k; } }
      const v = hyp(b.vx, b.vy, b.vz) || 1, L = v * w, r = ray(G, b.x, b.y, b.z, b.vx / v, b.vy / v, b.vz / v, L), px = b.x, py = b.y, pz = b.z; b.x += b.vx * w; b.y += b.vy * w; b.z += b.vz * w; let gone = b.l <= 0;
      if (b.emp) { const f = G.foes.find(o => o.st === "idle" && hyp(o.x - b.x, o.y + o.h / 2 - b.y, o.z - b.z) < o.r + .9); if (r < L || f || gone || (G.ride && b.y < .1)) { zap(G, r < L ? px : b.x, r < L ? py : b.y, r < L ? pz : b.z); gone = true; } }
      else if (b.rocket) { const f = G.foes.find(o => o.st === "idle" && hyp(o.x - b.x, o.y + o.h / 2 - b.y, o.z - b.z) < o.r + 1.1); if (r < L || f) { boom(G, b.x, b.y, b.z, 5, 170, true); gone = true; } }
      else { // the closest it came to you on its way
        const o = G.ride ? G.ride.v * w : 0, ux = b.x - px, uz = b.z - pz + o, q = clamp(((p.x - px) * ux + (p.z + o - pz) * uz) / (ux * ux + uz * uz + 1e-9), 0, 1), X = px + ux * q - p.x, Z = pz + uz * q - p.z - o, Y = py + (b.y - py) * q - p.y;
        if (Y > -.15 && Y < p.h + .1 && X * X + Z * Z < .3 + (b.boom ? .6 : 0)) { if (p.dash > 0) { if (!b.near) { b.near = true; G.dodges++; ev(G, "nearmiss"); p.focus = Math.min(100, p.focus + 6); } } else { if (b.boom) boom(G, b.x, b.y, b.z, b.boom, b.dmg, false); else ouch(G, b.dmg, b.x - b.vx, b.z - b.vz, "shot"); gone = true; } } else if (r < L || (G.ride && b.y < .05)) { if (b.boom) boom(G, px, py, pz, b.boom, b.dmg, false); else ev(G, "spark", { x: b.x, y: b.y, z: b.z }); gone = true; } }
      if (G.deaths !== lives || G.st !== "play") return; if (!gone) keep.push(b); }
    if (G.shots === list) G.shots = keep;
  }
  function hazards(G, w) {
    const p = G.p, lives = G.deaths, r2 = []; for (const r of G.rings) { r.r += r.v * w; if (!r.done) { const d = hyp(p.x - r.x, p.z - r.z); if (Math.abs(d - r.r) < .75 && p.y < r.y + .55 && p.y > r.y - 1.5) { r.done = true; ouch(G, r.dmg, r.x, r.z, "shot"); if (G.deaths !== lives) return; if (p.dash <= 0) p.vy = 4; } } if (r.r < 24) r2.push(r); } G.rings = r2;
    const m2 = []; for (const m of G.marks) { m.t -= w; if (m.t <= 0) { ev(G, "boom", { x: m.x, y: m.y + .3, z: m.z, R: m.r }); if (hyp(p.x - m.x, p.z - m.z) < m.r && p.y < m.y + 1.6) { ouch(G, m.dmg, m.x, m.z, "shot"); if (G.deaths !== lives) return; } } else m2.push(m); } G.marks = m2;
    const b2 = []; for (const b of G.beams) { if (b.wait > 0) b.wait -= w; else { b.t -= w; b.a += b.w * w; if (b.hit > 0) b.hit -= w; const dx = -Math.sin(b.a), dz = -Math.cos(b.a), X = p.x - b.x, Z = p.z - b.z, t = X * dx + Z * dz, off = Math.abs(X * dz - Z * dx), L = ray(G, b.x, b.y, b.z, dx, 0, dz, b.len); if (b.hit <= 0 && t > 1 && t < L && off < .4 && p.y < b.y) { b.hit = .7; ouch(G, b.dmg, b.x, b.z, "shot"); if (G.deaths !== lives) return; } } if (b.t > 0 && G.foes[b.n].st === "idle") b2.push(b); } G.beams = b2;
    if (G.laserT > 0) G.laserT -= w; for (const l of G.W.lasers) { const T = l.up + l.off; l.on = G.laserT <= 0 && (T === 0 || (G.t + l.t) % T < l.up); l.dz = l.move ? Math.sin(G.t * 1.5 + l.t) * l.move : 0; if (!l.on || p.zip) continue; const z = l.z0 + l.dz; if (p.x > l.x0 && p.x < l.x1 && Math.abs(p.z - z) < .3 && l.y > p.y + .05 && l.y < p.y + 1.6 && p.safe <= 0 && p.dash <= 0) { ouch(G, 34, p.x, z - 1, "laser"); ev(G, "laser"); if (G.deaths !== lives) return; p.safe = 1; p.vz = p.z > z ? 7 : -7; noise(G, p.x, p.z, 30); } }
  }
  function falling(G, I, dt) {
    const f = G.fall, W = G.W, say = (k, a) => { if (!f.said[k]) { f.said[k] = 1; if (a) ev(G, "say", { ids: [a] }); } }; f.v = Math.min(74, f.v + dt * .75); if (I.dash && G.p.dc <= 0) { const q = hyp(I.mx || 0, I.mz || 0); if (q > .2) { G.p.dc = .9; f.vx = I.mx / q * 34; f.vz = -I.mz / q * 34; f.safe = Math.max(f.safe, .35); ev(G, "dodge"); } } G.p.dc -= dt; f.d += f.v * dt; const l = hyp(I.mx || 0, I.mz || 0) || 1, k = l > 1 ? 1 / l : 1; f.vx += ((I.mx || 0) * k * 15 - f.vx) * Math.min(1, dt * 4.5); f.vz += (-(I.mz || 0) * k * 15 - f.vz) * Math.min(1, dt * 4.5); f.x += f.vx * dt; f.z += f.vz * dt; const q = hyp(f.x, f.z); if (q > W.R) { f.x *= W.R / q; f.z *= W.R / q; } if (f.safe > 0) f.safe -= dt;
    if (f.d > 200) say("a", f.silent ? "j1" : "i1"); if (f.d > 620) say("b", f.silent ? "" : "i2"); if (f.d > 1150 && !f.bon && !f.over) { f.bon = true; f.bt = 0; ev(G, "boss", { name: "Captain Vale", sub: "He wants it back. Get above him to shoot", tag: "sky" }); say("v", "i5"); }
    if (f.bon) {   // Vale falls below you. Stay right above him to hit him, and get out of the way of his flares
      f.bt += dt; const m = f.bhp < 50 ? 1.45 : 1; f.bx = Math.sin(f.bt * 1.1 * m) * 6; f.bz = Math.cos(f.bt * .83 * m) * 7; f.aim = hyp(f.x - f.bx, f.z - f.bz) < 2.5; f.tick -= dt; if (f.aim && f.tick <= 0) { f.tick = .11; f.bhp -= 1.6; ev(G, "skyhit"); if (f.bhp <= 0) { f.bon = false; f.over = true; f.aim = false; ev(G, "skydown"); say("w", f.silent ? "" : "i6"); } }
      f.bcool -= dt; if (f.bcool <= 0 && f.bon) { f.bcool = (f.bhp < 50 ? .6 : .95) * G.D.cool; W.things.push({ k: "flare", d: f.d + 105, x: clamp(f.x + f.vx * .5 + (rand(G) - .5) * 3, -11, 11), z: clamp(f.z + f.vz * .5 + (rand(G) - .5) * 3, -11, 11), r: 1.5, a: 0, v: 0, got: false, done: false }); ev(G, "skyshot"); } if (f.d > 2500) { const L = 1200; f.d -= L; const keep = []; for (const t of W.things) if (t.k === "flare") { t.d -= L; if (!t.done) keep.push(t); } else { if (t.d > f.d) { t.done = false; t.got = false; } keep.push(t); } W.things = keep; ev(G, "skyloop"); } }
    if (f.d > 2750) say("c", f.silent ? "j3" : "i3");
    for (const t of W.things) { if (t.done || t.d > f.d) continue; t.done = true; if (t.k === "chute") { G.st = "won"; ev(G, "say", { ids: [f.silent ? "j4" : "i4"] }); ev(G, "won"); return; } const d = hyp(f.x - t.x, f.z - t.z); if (t.k === "ring") { if (d < t.r) { f.rings++; f.chain++; t.got = true; if (f.chain % 4 === 0 && f.hp < f.max) f.hp++; ev(G, "ring", { chain: f.chain }); } else f.chain = 0; } else if (d < t.r + .7 && f.safe <= 0) { f.hp -= G.D === C.DIFF.hard ? 2 : 1; f.safe = 1.3; f.chain = 0; G.bumps++; ev(G, "ouch", { d: 30, x: t.x, z: t.z }); if (f.hp <= 0) { G.deaths++; const back = Math.max(0, f.d - 700); ev(G, "die", { why: "fall" }); f.d = back; f.hp = f.max; f.safe = 2.4; f.v = Math.max(40, f.v - 9); if (f.bon) f.bhp = Math.min(100, f.bhp + 25); for (const o of W.things) if (o.d > back) { o.done = false; o.got = false; } return; } } }
  }
  // stars: finish it, find its tapes (or fly through the rings), and don't go down much
  C.stars = G => 1 + (G.W.fall ? (G.fall.rings >= 12 ? 1 : 0) : G.tapes.length >= G.W.tapes.length ? 1 : 0) + (G.deaths <= (G.W.planes || G.W.ride ? 2 : 1) ? 1 : 0);
  if (typeof module !== "undefined") module.exports = C; else root.SkyCore = C;
})(typeof window !== "undefined" ? window : globalThis);

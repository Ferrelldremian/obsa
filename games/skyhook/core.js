// Skyhook: the six chapters, moving, shooting, the hook, the robots and the captain. No drawing in here, so tools/skyhook/test.js can play it without a screen.
// Forward is -z. A box is x and z in the middle, y at the bottom. Looks (k): 0 plain, 1 metal panels, 2 wood crate, 3 hazard stripes, 4 glowing, 5 tarmac, 6 grating, 7 container ribs, 8 plane skin, 9 glass
(function (root) {
  "use strict";
  const C = {}, hyp = Math.hypot, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), PI = Math.PI;
  C.DIFF = { easy: { n: "Easy", dmg: .5, hp: .8, acc: .16 }, normal: { n: "Normal", dmg: 1, hp: 1, acc: .1 }, hard: { n: "Hard", dmg: 1.7, hp: 1.25, acc: .055 } };
  C.GUNS = { pistol: { n: "Pistol", dmg: 26, rate: .26, mag: 12, rel: .9, spread: .006 }, rifle: { n: "Rifle", dmg: 17, rate: .095, mag: 30, rel: 1.3, spread: .02, auto: true }, rocket: { n: "Launcher", dmg: 170, rate: .5, mag: 1, rel: 1.7, spread: 0 } };
  const FOE = { tin: { hp: 62, r: .5, h: 1.8, sp: 2.7 }, drone: { hp: 38, r: .55, h: .7, sp: 5, fly: true }, brute: { hp: 330, r: .95, h: 2.7, sp: 3.1 }, vale: { hp: 2300, r: .55, h: 1.95, sp: 4.2 }, jet: { hp: 150, r: 3.2, h: 2, sp: 46, fly: true } };
  C.FOE = FOE;

  // ---------- building ----------
  function maker() {
    const W = { boxes: [], decor: [], hooks: [], foes: [], tapes: [], items: [], steps: [], groups: { "": { x: 0, y: 0, z: 0 } }, killY: -14, sky: 0, lamps: [] };
    W.B = (x, y, z, w, h, d, c, k = 0, o = {}) => { const b = { x0: x - w / 2, x1: x + w / 2, y0: y, y1: y + h, z0: z - d / 2, z1: z + d / 2, c, k, g: W.groups[o.g || ""] || (W.groups[o.g] = { x: 0, y: 0, z: 0, n: o.g }), gn: o.g || "", ghost: !!o.ghost, id: o.id }; W.boxes.push(b); return b; };
    W.D = (x, y, z, w, h, d, c, k = 0, rx = 0, ry = 0, rz = 0, g = "") => { W.groups[g] = W.groups[g] || { x: 0, y: 0, z: 0, n: g }; W.decor.push({ x, y, z, w, h, d, c, k, rx, ry, rz, gn: g }); };   // only for looks: y in the middle, can be turned
    W.H = (x, y, z, to, o = {}) => { const h = { x, y, z, to, g: W.groups[o.g || ""] || (W.groups[o.g] = { x: 0, y: 0, z: 0, n: o.g }), on: !o.off, id: o.id, reach: o.reach || 46 }; W.hooks.push(h); return h; };
    W.F = (kind, x, y, z, tag, o = {}) => W.foes.push({ kind, x, y, z, tag, ...o });
    W.T = (x, y, z, id, g) => W.tapes.push({ x, y, z, id, g: W.groups[g || ""] || (W.groups[g] = { x: 0, y: 0, z: 0, n: g }) });
    W.I = (x, y, z, kind) => W.items.push({ x, y, z, kind });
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

  // ---------- 1. the runway ----------
  function runway() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.sky = 0; W.spawn = [0, 0, -3, 0]; W.killY = -8;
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
    F("tin", 3, 0, -47, "yard"); F("tin", -6, 0, -60, "yard"); F("tin", 11, 0, -68, "yard"); F("tin", -2, 0, -80, "yard"); T(19, .9, -47, "t1");
    // the hangar
    B(0, 0, -112, 38, 8, 40, "#d9cdbb", 1); D(0, 3.2, -91.9, 22, 6.4, .3, "#2b2a45", 7); D(0, 7.1, -91.9, 38, .5, .4, "#ff6f4f", 3); D(-13.5, 5.2, -91.8, 7, 2.2, .1, "#ff6f4f", 0); for (const s of [-1, 1]) B(s * 18.6, 8, -112, .8, .9, 40, "#a49a8c", 1);
    H(0, 9.6, -92.4, [0, 8, -95.5]); D(0, 8.8, -92.4, .25, 1.8, .25, "#ffd23f", 3); B(-8, 8, -106, 5, 1.6, 3.4, "#8a8fa6", 1); B(7, 8, -112, 4, 1.7, 5, "#8a8fa6", 1); B(-4, 8, -121, 6, 1.5, 2, "#8a8fa6", 1); B(12, 8, -101, 2, 1.3, 2, CR[0], 2);
    F("tin", -9, 8, -112, "roof"); F("tin", 8, 8, -119, "roof"); F("drone", 0, 12, -118, "roof"); T(-15, 8.9, -127, "t2");
    // the light tower, then Goliath itself rolling away
    B(9, 0, -156, 3.4, 11, 3.4, "#8a8fa6", 6); B(9, 11, -156, 6, .5, 6, "#ffd23f", 3); H(9, 13.6, -154, [9, 11.5, -155.4], { id: "tower" }); D(9, 12.6, -153.6, .3, 2.2, .3, "#2b2a45", 0); for (const s of [-1, 1]) D(9 + s * 2.2, 14, -157, 1.6, 1, .5, "#fff1dc", 4);
    const g = "go"; hull(W, 0, 17, -196, 118, 11, "#d8d3e0", "#ff6f4f", g); tail(W, 0, 17, -198, 1.7, "#d8d3e0", "#ff6f4f", g); D(0, 11.8, -244, 128, 1, 17, "#c4bfd0", 8, 0, 0, 0, g); for (const s of [-1, 1]) for (const e of [22, 42]) { D(s * e, 9.6, -249, 4.4, 4.4, 10, "#ff6f4f", 8, 0, 0, 0, g); D(s * e, 9.6, -254.2, 3.4, 3.4, .6, "#1b1a2c", 0, 0, 0, 0, g); }
    B(0, 5.4, -186, 9, .5, 12, "#4c4d63", 6, { g }); D(0, 4.1, -179, 9, .4, 6, "#ffd23f", 3, .42, 0, 0, g); D(0, 9.5, -193, 9.6, 7.6, .3, "#1b1a2c", 0, 0, 0, 0, g); for (const s of [-1, 1]) D(s * 4.6, 8, -187, .3, 5.6, 12, "#a9a4b6", 1, 0, 0, 0, g); D(0, 11.6, -181.2, 7, .3, .3, "#ffd23f", 4, 0, 0, 0, g); for (const [x, z] of [[-6, -215], [6, -215], [0, -300]]) D(x, 4.5, z, 2.4, 9, 6, "#20222c", 0, 0, 0, 0, g);
    H(0, 8.8, -181.4, [0, 5.9, -185], { g, off: true, id: "ramp", reach: 70 });
    S({ goal: "Walk to the gate", at: [0, 0, -14.5], r: 3.4, cp: [0, 0, -3, 0], say: ["a0", "a1", "a2", "a3"], way: [[0, -14.5]] });
    S({ goal: "Take out the guard", kill: "gate", say: ["a4"], way: [[0, -17]] });
    S({ goal: "Clear the yard", kill: "yard", cp: [0, 0, -20, 0], say: ["a5"], wake: ["yard"], way: [[0, -20], [2, -33], [2, -44], [5, -49], [5, -56], [1, -58], [1, -67], [1, -74]] });
    S({ goal: "Hook up to the hangar roof", at: [0, 8, -96], r: 5, cp: [0, 0, -78, 0], say: ["a6"], way: [[2, -72], [0, -82], ["hook"]] });
    S({ goal: "Clear the roof", kill: "roof", cp: [0, 8, -96, 0], say: ["a7"], wake: ["roof"], way: [[0, -99], [0, -112], [2, -122]] });
    S({ goal: "Catch Goliath's tail ramp", ride: "go", cp: [0, 8, -122, 0], time: 75, say: ["a8", "a9", "a10"], enter: G => { G.W.hooks.find(h => h.id === "ramp").on = true; G.roll = 0; ev(G, "engine"); }, way: [[4, -129], ["hook"], ["face", 0, -190], ["hook"]] });
    S({ goal: "", wait: 3.4, say: ["a11"] });
    W.tick = (G, dt) => { const o = W.groups.go; if (G.step >= 5) { G.roll += dt; o.z -= Math.min(G.step > 5 ? 12 : 2.1, G.roll * .4) * dt; } }; W.reset = G => { if (G.step === 5) { W.groups.go.z = 0; G.roll = 0; } };
    W.intro = [[[-34, 7, -150], [0, 9, -215]], [[30, 13, -168], [0, 10, -225]], [[4, 3.2, 2], [0, 3, -20]]]; return W;
  }

  // ---------- 2. the belly ----------
  function belly() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.sky = 1; W.inside = true; W.spawn = [0, 0, -3, 0]; W.killY = -10; const X = 8, Y = 8.4, wall = "#7a7f98", rib = "#5b5f78";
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
    F("tin", -1, 0, -17, "b1"); F("tin", 4.6, 0, -19, "b1"); F("tin", -2, 0, -27, "b1");
    // bay two goes dark
    cr(-4, -40, 2); cr(3, -43, 2, 0, 1); cr(3, -43, 1.3, 2, 0); cr(-1, -50, 1.7, 0, 2); cr(5.4, -53, 2); cr(-5.6, -56, 2.4, 0, 1); cr(1.6, -60, 1.5); I(0, .9, -36.5, "rifle"); T(-7, .9, -64, "t4"); cr(-5.4, -63, 1.5, 0, 2);
    F("drone", -3, 4, -52, "b2"); F("drone", 4, 4.6, -56, "b2"); F("drone", 0, 5, -62, "b2"); F("tin", 4, 0, -62, "b2");
    // bay three, the brute
    for (const [x, z] of [[-5, -76], [5, -76], [-5, -90], [5, -90]]) B(x, 0, z, 2.2, Y, 2.2, "#8b90aa", 1); cr(0, -72, 1.3); cr(-1.4, -96, 1.6, 0, 1); cr(1.6, -95, 1.3, 0, 2); I(-6.6, .8, -70, "ammo"); I(6.6, .8, -96, "ammo");
    F("brute", 0, 0, -89, "b3"); F("tin", -5, 0, -95, "b3"); F("tin", 5.4, 0, -94, "b3");
    // bay four, the vault and the hatch
    B(0, 0, -133, 7, 5, 4, "#4c4d63", 1); D(0, 2.5, -130.9, 4, 4, .3, "#d8a63a", 1); D(0, 2.5, -130.7, 1.5, 1.5, .3, "#fff1dc", 0, 0, 0, .78); cr(-5, -108, 2); cr(5, -110, 2, 0, 1); cr(-5.5, -118, 1.6, 0, 2); cr(5.6, -120, 1.5); cr(-2, -112, 1.3, 0, 1); cr(2.6, -116, 1.3); I(-6.8, .8, -104, "ammo"); I(6.8, .8, -125, "ammo"); B(0, 0, -139.4, 17, Y, .8, "#8b90aa", 1);
    for (const [x, z] of [[-5, -104], [5, -104], [0, -105]]) F("tin", x, 0, z, "b4"); F("drone", -5, 5, -110, "b5"); F("drone", 5, 5, -110, "b5"); F("tin", 4, 0, -104, "b5"); F("tin", -4, 0, -104, "b5");
    H(0, 7.7, -127.2, [0, 9, -125.4], { id: "hatch", off: true, reach: 40 }); B(0, 8.4, -124.6, 8, .6, 2.8, "#d8d3e0", 8); D(0, 9.4, -127.2, .12, 3, .12, "#ffd23f", 0);
    const open = id => G => { const g = G.W.groups[id]; g.open = true; ev(G, "door", { x: 0, y: 2, z: g.id0 }); };
    S({ goal: "Clear the first bay", kill: "b1", cp: [0, 0, -3, 0], say: ["b0", "b1"], wake: ["b1"], way: [[0, -6], [1.4, -14.6], [2.6, -20], [1, -25]] });
    S({ goal: "Hook up and find the key card", key: true, cp: [0, 0, -6, 0], say: ["b2"], enter: G => { G.W.key.on = true; hookOn(G, "walk"); }, way: [[2, -16], [1, -6], ["hook"], [-6.6, -28.6]] });
    S({ goal: "Go into the next bay", at: [0, 0, -36.5], r: 2.6, say: ["b3"], cp: [0, 0, -28, 0], enter: open("d1"), way: [[-4.4, -28.8], [0, -28.8], [0, -36.5]] });
    S({ goal: "Shoot down the drones", kill: "b2", cp: [0, 0, -35, 0], say: ["b4", "b5"], wake: ["b2"], enter: G => { G.dark = 1; ev(G, "dark"); }, way: [[0, -40], [.5, -46], [1.4, -51], [3, -56], [1.4, -51], [.5, -46]], loop: true });
    S({ goal: "Keep going", at: [0, 0, -70], r: 2.6, cp: [0, 0, -62, 0], enter: G => { open("d2")(G); G.dark = 0; }, way: [[.4, -38], [.4, -46], [1.4, -51], [3.2, -56], [3.4, -58], [-.6, -61.2], [0, -64], [0, -70]] });
    S({ goal: "Beat the big one", kill: "b3", cp: [0, 0, -69.6, 0], say: ["b6"], wake: ["b3"], way: [[-2, -72], [-2, -80], [2, -84]] });
    S({ goal: "Get to the vault", at: [0, 0, -128], r: 3, cp: [0, 0, -92, 0], enter: open("d3"), say: ["b7"], way: [[0, -92], [0, -98], [0, -108], [.4, -114], [0, -122], [0, -128]] });
    S({ goal: "Hold them off", kill: "b4", hold: 9, cp: [0, 0, -127, PI], say: ["b8"], wake: ["b4"], enter: G => ev(G, "alarm"), way: [[0, -124]] });
    S({ goal: "Look inside box 19", at: [0, 0, -130], r: 2.6, cp: [0, 0, -127, 0], enter: G => ev(G, "vault"), way: [[0, -129.4]] });
    S({ goal: "More of them!", kill: "b5", cp: [0, 0, -127, PI], say: ["b9", "b10", "b11"], wake: ["b5"], way: [[0, -124]] });
    S({ goal: "Hook up through the roof hatch", at: [0, 9, -125], r: 4, cp: [0, 0, -117, 0], say: ["b12"], enter: G => { hookOn(G, "hatch"); ev(G, "vault"); }, way: [[0, -121], [0, -118.4], ["hook"]] });
    W.tick = (G, dt) => { for (const id of ["d1", "d2", "d3"]) { const g = W.groups[id]; if (g.open && g.y < 3.7) g.y += dt * 3.2; } };
    W.intro = [[[6, 6.5, 3], [-2, 2, -16]], [[-6, 2, -20], [0, 2, -32]], [[0, 1.6, 2], [0, 1.6, -12]]]; W.lamps = [[0, 6.6, -14, "#ffd9a0", 26], [0, 6.6, -84, "#ff9d6a", 30], [0, 6.4, -118, "#bfe6ff", 30]]; return W;
  }

  // ---------- 3. the roof ----------
  function roof() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.sky = 2; W.spawn = [0, 0, -6, 0]; W.killY = -16; W.wind = true; const c = "#d8d3e0", c2 = "#ff6f4f";
    hull(W, 0, 0, 0, 66, 11, c, c2); hull(W, 0, 0, -74, 92, 11, c, c2); nose(W, 0, 0, -166, 11, c, c2); D(0, 7, 8, 1.5, 20, 14, c, 8, -.3); D(0, 16, 12, 1.7, 5, 11, c2, 0, -.3); D(0, 1, 9, 40, .9, 8, c, 8);
    for (const z of [-66, -74]) D(0, -.1, z, 11, .3, .5, "#ffd23f", 3); D(0, -5, -70, 9, 4, 9, "#2b2a45", 1);   // the split you hook across
    B(0, -.8, -106, 104, .8, 17, c, 8); for (const s of [-1, 1]) { B(s * 51.4, -.8, -106, 1.2, 3.4, 15, c2, 0); for (const e of [20, 38]) { B(s * e, 0, -108, 4.4, 1.7, 9, c2, 8); D(s * e, .8, -112.7, 3.2, 1.6, .5, "#1b1a2c", 0); } }
    const box = (x, z, w, h, d, k = "#a9a4b6") => B(x, 0, z, w, h, d, k, 1);
    box(-2.6, -18, 3, 1.5, 1.6); box(2.8, -26, 3, 1.6, 1.6); box(-2.4, -36, 3.4, 1.6, 1.8); box(3, -44, 2.6, 1.5, 2); box(-2.8, -53, 3, 1.5, 1.6); box(2.4, -80, 3.4, 1.6, 1.8); box(-3, -90, 2.6, 1.5, 2); box(2.6, -96, 2.6, 1.5, 1.6); box(-2.6, -122, 3, 1.6, 1.8); box(2.8, -131, 3, 1.5, 1.6); box(-2.4, -140, 3.2, 1.6, 1.8); box(2.6, -149, 2.8, 1.5, 1.6);
    for (const z of [-12, -40, -86, -127]) { D(-4.9, 1.4, z, .16, 2.8, .16, "#2b2a45"); D(-4.9, 2.9, z, .4, .4, .4, "#ff6f4f", 4); }
    H(0, 1.8, -75, [0, 0, -77.4], { reach: 40 }); D(0, .9, -75, .25, 1.7, .25, "#ffd23f", 3);
    F("tin", 2, 0, -32, "r1"); F("tin", -2, 0, -46, "r1"); F("tin", 1, 0, -60, "r1"); T(3.8, .9, -47.4, "t5"); F("tin", 0, 0, -88, "r2"); F("drone", 3, 5, -96, "r2"); F("tin", -14, 0, -103, "r2");
    I(-29, .9, -106, "rocket"); T(47, .9, -106, "t6"); I(3, .8, -84, "ammo"); I(-30, .8, -102, "ammo"); I(0, .8, -118, "ammo"); for (let i = 0; i < 3; i++) F("jet", 0, 14, -106, "jets", { n: i });
    F("tin", -1, 0, -136, "r3"); F("tin", 2, 0, -145, "r3"); F("drone", 0, 6, -140, "r3"); F("tin", 0, 0, -156, "r3"); F("drone", -4, 6, -152, "r3");
    H(-13, -1.4, -182, [-13, -4, -190], { g: "sp", id: "sparrow", off: true, reach: 70 }); hull(W, -13, -4, -176, 30, 6, "#ffd9a0", "#2f8f86", "sp"); nose(W, -13, -4, -206, 6, "#ffd9a0", "#2f8f86", "sp"); D(-13, -4.4, -190, 34, .7, 7, "#ffd9a0", 8, 0, 0, 0, "sp"); for (const s of [-1, 1]) D(-13 + s * 3.2, -1.6, -177.6, .5, 5.4, 4, "#2f8f86", 0, -.3, 0, s * -.2, "sp");
    S({ goal: "Walk to the front of the plane", at: [0, 0, -24], r: 4, cp: [0, 0, -6, 0], say: ["c0", "c1"], way: [[0, -24]] });
    S({ goal: "Clear the tail", kill: "r1", cp: [0, 0, -22, 0], say: ["c2", "c3"], wake: ["r1"], way: [[0, -24], [0, -40], [.2, -50], [0, -56]] });
    S({ goal: "Hook across the gap", at: [0, 0, -78], r: 5, cp: [0, 0, -58, 0], way: [[0, -62], ["hook"]] });
    S({ goal: "Clear the way to the wings", kill: "r2", cp: [0, 0, -78, 0], wake: ["r2"], way: [[-.4, -80], [0, -92]] });
    S({ goal: "Get the rocket launcher on the left wing", item: "rocket", cp: [0, 0, -100, 0], say: ["c4"], wake: ["jets"], way: [[0, -92], [-.2, -101.4], [-14, -101.4], [-29, -101.6], [-29, -106]] });
    S({ goal: "Shoot down the 3 jets", kill: "jets", cp: [-29, 0, -106, 0], say: ["c5"], way: [[-27, -106]] });
    S({ goal: "Keep going to the front", kill: "r3", cp: [0, 0, -112, 0], say: ["c7", "c8"], wake: ["r3"], way: [[-29, -101.6], [0, -101.6], [0, -118], [0, -130], [0, -142]] });
    S({ goal: "Get to the front hatch", at: [0, 0, -162], r: 3.4, cp: [0, 0, -146, 0], way: [[0, -146], [0, -162]] });
    S({ goal: "Hook on to the little plane", at: [-13, -4, -190], r: 5, cp: [0, 0, -160, .4], say: ["c9", "c10"], enter: G => hookOn(G, "sparrow"), way: [["face", -13, -182], ["hook"]] });
    W.tick = (G, dt) => { const s = W.groups.sp; s.x = Math.sin(G.t * .5) * 1.6; s.y = Math.sin(G.t * .8) * .5; };
    W.intro = [[[40, 14, -60], [0, 0, -90]], [[-46, 6, -150], [0, 0, -120]], [[2.6, 2.8, 2], [0, 1.5, -20]]]; return W;
  }

  // ---------- 4. plane to plane ----------
  function planes() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.sky = 3; W.spawn = [0, 0, 6, 0]; W.killY = -60;
    const P = [[0, 0, 0, "#ffd9a0", "#2f8f86", { sink: 0 }], [-13, 2, -56, "#e8c9d6", "#8d4a78", {}], [10, 5, -112, "#cfe0e6", "#4a63b0", {}], [-6, 4, -168, "#ffe3b0", "#d8553a", { sway: 3 }], [0, 9, -236, "#d5d0dc", "#e0a52e", { sink: 0, len: 50, w: 11 }], [16, 12, -306, "#cfe6d8", "#2f8f86", { sink: 13 }], [-8, 15, -360, "#f0cdbb", "#d8553a", { sink: 13, sway: 4 }], [4, 19, -414, "#e8c9d6", "#4a63b0", { sink: 13 }]];
    P.forEach(([x, y, z, c, c2, o], i) => { const g = jumper(W, i, x, y, z, c, c2, o); if (i && i !== 4) { B(x - 1.5, y, z + 1, 2, 1.4, 1.6, "#a9a4b6", 1, { g }); if (i % 2) B(x + 9, y, z + 1.6, 1.6, 1.4, 1.6, CR[0], 2, { g }); } });
    F("tin", -13, 2, -60, "p1"); F("drone", 8, 10, -114, "p2"); F("tin", 13, 5, -117, "p2"); F("tin", -4, 4, -174, "p3"); F("drone", -9, 9, -172, "p3");
    const g4 = "p4"; for (const [x, z] of [[-3, -226], [3.4, -234], [-3.2, -242], [2.6, -250]]) B(x, 9, z, 2.6, 1.6, 2, "#a9a4b6", 1, { g: g4 }); F("brute", 0, 9, -250, "p4"); F("tin", -10, 9, -236, "p4"); F("tin", 11, 9, -237, "p4"); F("drone", 0, 15, -248, "p4"); I(4, 9.8, -222, "ammo"); I(-4, 9.8, -256, "ammo");
    F("tin", 17, 12, -311, "p5"); F("drone", 12, 17, -308, "p5"); F("drone", -8, 20, -362, "p6"); F("tin", -6, 15, -366, "p6"); F("drone", 4, 25, -416, "p7"); F("drone", 9, 24, -420, "p7"); T(-13 + 14, 2.9, -56, "t7", "p1"); T(-15, 9.9, -236, "t8", "p4");
    // Goliath's nose, and the captain's window
    hull(W, 0, 24, -470, 90, 11, "#d8d3e0", "#ff6f4f", "go"); D(0, 19, -469.6, 15, 9, 1, "#d8d3e0", 8, 0, 0, 0, "go"); D(0, 21.4, -469, 10.4, 3.8, .3, "#ffe8bd", 4, 0, 0, 0, "go"); for (const x of [-2.6, 0, 2.6]) D(x, 21.4, -468.8, .3, 3.8, .3, "#2b2a45", 0, 0, 0, 0, "go"); D(0, 16, -520, 130, 1, 17, "#c4bfd0", 8, 0, 0, 0, "go"); for (const s of [-1, 1]) for (const e of [22, 42]) D(s * e, 13.8, -516, 4.4, 4.4, 10, "#ff6f4f", 8, 0, 0, 0, "go");
    B(0, 19, -467, 9, .5, 3.4, "#ffd23f", 3, { g: "go" }); H(0, 22.8, -466, [0, 19.5, -467], { g: "go", id: "win", reach: 66 });
    const land = (i, o) => S({ on: "p" + i, ...o });
    S({ goal: "Hook on to the next plane", on: "p1", cp: [0, 0, 6, 0], time: 0, say: ["d0", "d1"], wake: ["p1"], way: [[0, -9], ["hook", "p1"]] });
    land(2, { goal: "Keep moving, it's sinking!", cp: [0, 0, 6, 0], back: 1, say: ["d2", "d3"], wake: ["p2"], way: [[-10.6, -58], [-12, -66], ["hook", "p2"]] });
    land(3, { goal: "Next plane", wake: ["p3"], back: 2, way: [[12, -113], [9, -122], ["hook", "p3"]] });
    land(4, { goal: "Get to the tanker", wake: ["p4"], back: 3, say: ["d4", "d5", "d6"], way: [[-4, -170], [-5, -178], ["hook", "p4"]] });
    S({ goal: "Clear the tanker", kill: "p4", cp: [0, 9, -216, 0], say: ["d7"], way: [[0, -220], [0, -230], [0, -238]] });
    land(5, { goal: "Hook on to the next plane", cp: [0, 9, -240, 0], wake: ["p5"], way: [[0, -246], [0, -258], ["hook", "p5"]] });
    land(6, { goal: "Don't stop!", wake: ["p6"], back: 5, way: [[18, -307], [15, -316], ["hook", "p6"]] });
    land(7, { goal: "Nearly there", wake: ["p7"], back: 6, way: [[-6, -361], [-7, -370], ["hook", "p7"]] });
    S({ goal: "Go in through the captain's window", on: "go", back: 7, say: ["d8"], way: [[6, -415], [3, -424], ["hook", "win"]] });
    W.tick = (G, dt) => { for (const p of W.planes) { const g = W.groups[p.n]; if (p.sway && p.t < 0) g.x = Math.sin(G.t * .45 + p.z) * p.sway; const here = G.p.on === g; if (here && p.sink && p.t < 0) p.t = p.sink; if (p.t >= 0) { p.t -= dt; if (p.t < p.sink - 1.5 && p.t > 0) g.y = -(1 - p.t / p.sink) * 1.6 + Math.sin(G.t * 21) * .03 * (1 - p.t / p.sink); if (p.t <= 0) { p.t = 0; p.v = Math.min(24, (p.v || 0) + dt * 5); g.y -= p.v * dt; g.z += p.v * .6 * dt; p.gone = g.y < -90; for (const h of W.hooks) if (h.id === p.n) h.on = false; } } } };
    W.reset = G => { for (const p of W.planes) { p.t = -1; p.v = 0; p.gone = false; Object.assign(W.groups[p.n], { x: 0, y: 0, z: 0 }); for (const h of W.hooks) if (h.id === p.n) h.on = true; } };
    W.intro = [[[44, 24, -30], [0, 4, -120]], [[-30, 30, -210], [2, 12, -330]], [[5, 4, 17], [0, 1, -8]]]; return W;
  }

  // ---------- 5. the captain ----------
  function captain() {
    const W = maker(), { B, D, H, F, T, S, I } = W; W.sky = 1; W.inside = true; W.spawn = [0, 0, -2, 0]; W.killY = -10;
    // the crew rooms
    B(0, -1, -28, 14, 1, 62, "#6d4b58", 1); B(0, 5, -28, 14, .5, 62, "#4f3b52", 1); for (const s of [-1, 1]) { B(s * 6.4, 0, -28, .8, 5, 62, "#b0697a", 1); D(s * 5.95, 1, -28, .1, .24, 60, "#ffd23f", 0); } B(0, 0, 3, 13, 5, .8, "#d8d3e0", 1); D(0, 2.8, 2.5, 8, 2.6, .1, "#ffb27a", 4);
    for (let i = 0; i < 5; i++) { D(0, 4.9, -5 - i * 11, 2.4, .14, .5, "#ffe8bd", 4); for (const s of [-1, 1]) D(s * 5.9, 2.5, -i * 11.5 - 4, .2, 5, .5, "#4f3b52"); }
    const bulk = (z, id) => { for (const s of [-1, 1]) B(s * 3.9, 0, z, 4.4, 5, .8, "#b0697a", 1); B(0, 3.6, z, 3.5, 1.4, .8, "#b0697a", 1); if (id) B(0, 0, z, 3.4, 3.6, .5, "#2b2a45", 7, { id, g: id }); }; bulk(-29); bulk(-58.6, "d9");
    B(-3.4, 0, -11, 3, 1.1, 1.4, "#7a4f2c", 2); B(3.4, 0, -16, 3, 1.1, 1.4, "#7a4f2c", 2); B(-3, 0, -22, 2.6, 1.6, 1.2, "#4f3b52", 1); B(3.6, 0, -36, 2.4, 1.6, 1.2, "#4f3b52", 1); B(-3.4, 0, -41, 3, 1.1, 1.4, "#7a4f2c", 2); B(2.8, 0, -48, 2.8, 1.3, 1.2, "#4f3b52", 1); T(5.2, .9, -26.6, "t9"); T(-5.2, .9, -56, "t10"); I(4.8, .8, -4, "rifle"); I(-4.8, .8, -33, "ammo"); I(4.8, .8, -54, "ammo");
    F("tin", 3, 0, -20, "c1"); F("tin", -2.6, 0, -26, "c1"); F("tin", 0, 0, -44, "c2"); F("tin", -4, 0, -52, "c2"); F("drone", 2, 3.4, -50, "c2");
    // the big deck: a round-ish room of windows
    const cz = -80, R = 21; B(0, -1, cz, 46, 1, 46, "#4a3a5c", 1); B(0, 12, cz, 46, .6, 46, "#3a2c4a", 1); D(0, .03, cz, 20, .05, 20, "#ff6f4f", 0, 0, .785); D(0, .05, cz, 18.6, .05, 18.6, "#5b466e", 1, 0, .785); D(0, .07, cz, 6, .05, 6, "#ffd23f", 0, 0, .785);
    for (const s of [-1, 1]) { B(s * 22.4, 0, cz, .8, 12, 46, "#6a5480", 1); D(s * 21.9, 6, cz, .1, 6.4, 36, "#ff9d6a", 4); for (let i = 0; i < 7; i++) D(s * 21.7, 6, cz - 18 + i * 6, .4, 7, .5, "#2b2a45"); B(s * 12.6, 0, -58.6, 14, 12, .8, "#6a5480", 1); } B(0, 5, -58.6, 14, 7, .8, "#6a5480", 1); B(0, 0, -102.6, 46, 12, .8, "#6a5480", 1); D(0, 6, -102.1, 36, 6.4, .1, "#ffc27a", 4); for (let i = 0; i < 7; i++) D(-18 + i * 6, 6, -101.9, .5, 7, .4, "#2b2a45");
    for (const [x, z] of [[-9, -71], [9, -71], [-9, -89], [9, -89]]) { B(x, 0, z, 2.6, 12, 2.6, "#8a6fa0", 1); D(x, 2.6, z, 2.9, .4, 2.9, "#ffd23f", 3); } B(0, 0, -96, 9, 1.5, 2.4, "#2b2a45", 1); D(0, 1.7, -95.4, 8, .5, 1.2, "#6fe0d0", 4, .4); B(-15.5, 0, -80, 2, 1.4, 5, "#2b2a45", 1); B(15.5, 0, -80, 2, 1.4, 5, "#2b2a45", 1);
    for (const [x, z] of [[-16, -66], [16, -66], [-16, -94], [16, -94]]) I(x, .8, z, "ammo"); I(12, .9, -62, "rocket");
    F("vale", 0, 0, -90, "vale"); for (const [x, z] of [[-16, -92], [16, -92]]) F("tin", x, 0, z, "v1"); F("drone", -12, 7, -92, "v2"); F("drone", 12, 7, -92, "v2"); F("tin", 0, 0, -98, "v2");
    S({ goal: "Fight to the captain's deck", kill: "c1", cp: [0, 0, -2, 0], say: ["e0", "e1"], wake: ["c1"], way: [[0, -6], [0, -14], [0, -20]] });
    S({ goal: "Keep going", kill: "c2", cp: [0, 0, -24, 0], wake: ["c2"], say: ["e2", "e3", "e4"], way: [[0, -26], [0, -32], [.4, -40]] });
    S({ goal: "Go in", at: [0, 0, -64], r: 4, cp: [0, 0, -50, 0], enter: G => { G.W.groups.d9.open = true; ev(G, "door", { x: 0, y: 2, z: -58.6 }); }, way: [[0, -44], [-.4, -50], [0, -56], [0, -64]] });
    S({ goal: "Beat Captain Vale", kill: "vale", boss: true, cp: [0, 0, -64, 0], say: ["e5", "e6"], wake: ["vale"], way: [[-4, -66], [-5, -76], [4, -70], [5, -80], [0, -66]], loop: true, enter: G => { G.W.groups.d9.open = false; } });
    S({ goal: "", choice: true, cp: [0, 0, -72, 0], say: ["e9", "e10"] });
    W.tick = (G, dt) => { const g = W.groups.d9; g.y = clamp(g.y + (g.open ? 3.4 : -6) * dt, 0, 3.4); };
    W.intro = [[[0, 3.4, 1.4], [0, 1.6, -14]], [[14, 8, -64], [0, 2, -90]], [[0, 1.6, 0], [0, 1.6, -12]]]; W.lamps = [[0, 4, -12, "#ffd9a0", 22], [0, 4, -44, "#ff8f7a", 22], [0, 9, -80, "#ffb27a", 60]]; return W;
  }

  // ---------- 6. the long fall: its own little game ----------
  function fall(seed = 5) {
    const W = { fall: true, sky: 4, steps: [{ goal: "Catch your parachute" }], boxes: [], decor: [], hooks: [], foes: [], tapes: [], items: [], groups: { "": { x: 0, y: 0, z: 0 } }, lamps: [], things: [], R: 13, len: 3300, spawn: [0, 0, 0, 0] }; let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; let px = 0, pz = 0;
    for (let d = 260; d < 3150; d += 150) { const a = r() * 6.283, k = 3 + r() * 5; px = clamp(px + Math.cos(a) * k, -9, 9); pz = clamp(pz + Math.sin(a) * k, -9, 9); W.things.push({ k: "ring", d, x: px, z: pz, r: 3.1 }); }
    for (let d = 420; d < 3120; d += 150 - d * .024) { const n = 2 + (d / 900 | 0), rg = W.things.filter(t => t.k === "ring").reduce((a, b) => Math.abs(b.d - d) < Math.abs(a.d - d) ? b : a); for (let i = 0; i < n; i++) { let x, z, m = 0; do { const a = r() * 6.283, q = Math.sqrt(r()) * 12; x = Math.cos(a) * q; z = Math.sin(a) * q; } while (hyp(x - rg.x, z - rg.z) < 5.4 && m++ < 30); W.things.push({ k: ["crate", "wing", "engine", "panel"][r() * 4 | 0], d: d + r() * 26, x, z, r: 2.1, a: r() * 6, v: (r() - .5) * 2 }); } }
    W.things.push({ k: "chute", d: 3240, x: 0, z: 0, r: 3 }); return W;
  }
  C.CHAPTERS = [runway, belly, roof, planes, captain, fall];

  // ---------- starting a chapter ----------
  const ev = (G, t, o) => G.ev.push({ t, ...o });
  const hookOn = (G, id) => { for (const h of G.W.hooks) if (h.id === id) h.on = true; };
  function wake(G, tag) { for (const f of G.foes) if (f.tag === tag && f.st === "off") { f.st = "idle"; ev(G, "wake", { n: f.n }); } }
  C.start = (n, o = {}) => {
    const W = C.CHAPTERS[n](o.seed), [x, y, z, a] = W.spawn, D = C.DIFF[o.diff] || C.DIFF.normal, G = { n, W, D, t: 0, step: -1, st: "play", ev: [], tapes: [], deaths: 0, dark: 0, gust: 0, gustT: 8, gx: 1, shots: [], choice: null, say: [], kills: 0, hooksUsed: 0,
      p: { x, y, z, vx: 0, vy: 0, vz: 0, r: .4, h: 1.7, yaw: a, pitch: 0, hp: 100, hurt: 9, ground: true, on: null, zip: null, gun: "pistol", guns: o.guns || (n >= 2 ? ["pistol", "rifle"] : ["pistol"]), mag: { pistol: 12, rifle: 30, rocket: 1 }, ammo: { pistol: Infinity, rifle: 120, rocket: Infinity }, cool: 0, rel: 0, lock: null, lockT: 0 } };
    if (n >= 2) G.p.gun = "rifle";
    G.foes = W.foes.map((f, i) => { const K = FOE[f.kind]; return { ...f, n: i, hp: Math.round(K.hp * (f.kind === "jet" ? 1 : D.hp)), max: Math.round(K.hp * (f.kind === "jet" ? 1 : D.hp)), r: K.r, h: K.h, vx: 0, vy: 0, vz: 0, yaw: f.yaw || 0, hx: f.x, hy: f.y, hz: f.z, sx: f.x, sz: f.z, st: "off", alert: false, cool: 1 + (i * .37) % 1.2, burst: 0, mt: 0, tx: f.x, tz: f.z, stun: 0, wind: 0, ground: true, on: null }; });
    if (W.fall) { G.fall = { d: 0, v: 40, x: 0, z: 0, vx: 0, vz: 0, hp: 5, max: 5, safe: 0, rings: 0, chain: 0, silent: !!o.silent, said: {} }; ev(G, "say", { ids: o.silent ? ["j0"] : ["i0"] }); }
    else next(G);
    return G;
  };
  function next(G) {
    const old = G.W.steps[G.step]; if (old && old.done) old.done(G); G.step++; const s = G.W.steps[G.step]; if (!s) { G.st = "won"; ev(G, "won"); return; }
    G.stepT = 0; if (s.time) G.left = s.time; if (s.cp) G.cp = s.cp; if (s.enter) s.enter(G); for (const w of s.wake || []) wake(G, w); if (s.kill) wake(G, s.kill); if (s.say) ev(G, "say", { ids: s.say }); ev(G, "step", { goal: s.goal }); if (s.choice) { G.st = "choice"; ev(G, "choice"); }
  }
  C.choose = (G, c) => { if (G.st !== "choice") return; G.choice = c; G.st = "won"; ev(G, "say", { ids: c === "dot" ? ["f1", "f2"] : c === "pull" ? ["g1", "g2", "g3"] : ["h1", "h2", "h3", "h4"] }); ev(G, "won"); };
  function die(G, why) {
    const p = G.p, s = G.W.steps[G.step]; G.deaths++; ev(G, "die", { why }); let b = s.back; G.W.reset && G.W.reset(G);
    if (b != null && G.W.planes) { const q = G.W.planes[b]; G.cp = [q.x, q.y, q.z + q.L / 2 - 5, 0]; }
    const [x, y, z, a] = G.cp; Object.assign(p, { x, y: y + .05, z, vx: 0, vy: 0, vz: 0, hp: 100, hurt: 9, zip: null, on: null, yaw: a, pitch: 0, rel: 0, safe: 2.2 }); p.mag.rifle = 30; p.ammo.rifle = Math.max(p.ammo.rifle, 90); if (s.time) G.left = s.time; G.shots.length = 0;
    for (const f of G.foes) if (f.st === "idle" && f.kind !== "jet") { f.x = f.hx; f.y = f.hy; f.z = f.hz; f.vy = 0; if (f.kind === "vale") f.hp = Math.min(f.max, f.hp + f.max * .12); else f.hp = f.max; f.alert = f.kind === "vale"; f.cool = 2; f.stun = 0; f.mode = null; }
  }
  C.die = die;

  // ---------- moving and bumping ----------
  function hit(G, x, y, z, r, h) { for (const b of G.W.boxes) { if (b.ghost) continue; const g = b.g; if (x + r > b.x0 + g.x && x - r < b.x1 + g.x && z + r > b.z0 + g.z && z - r < b.z1 + g.z && y + h > b.y0 + g.y && y < b.y1 + g.y) return b; } return null; }
  function move(G, e, dt) {
    const STEP = e.kind ? .4 : .55;
    for (const ax of ["x", "z"]) { const d = e["v" + ax] * dt; if (!d) continue; e[ax] += d; const b = hit(G, e.x, e.y + .02, e.z, e.r, e.h - .04); if (b) { const top = b.y1 + b.g.y - e.y; if (e.ground && top <= STEP && top > 0 && !hit(G, e.x, e.y + top + .02, e.z, e.r, e.h - .04)) e.y += top + .001; else { e[ax] -= d; e["v" + ax] = 0; e.bump = true; } } }
    const dy = e.vy * dt; e.y += dy; e.ground = false; const b = hit(G, e.x, e.y, e.z, e.r * .96, e.h);
    if (b) { if (dy <= 0) { const top = b.y1 + b.g.y; if (top - e.y < .9) { e.fell = e.vy; e.y = top; e.ground = true; e.on = b.g; } else e.y -= dy; } else e.y = b.y0 + b.g.y - e.h - .001; e.vy = 0; }
  }
  // how far a ray goes before a wall
  function ray(G, x, y, z, dx, dy, dz, max) {
    let best = max;
    for (const b of G.W.boxes) { if (b.ghost) continue; const g = b.g; let a = 0, c = best, t1, t2;
      if (Math.abs(dx) < 1e-9) { if (x < b.x0 + g.x || x > b.x1 + g.x) continue; } else { t1 = (b.x0 + g.x - x) / dx; t2 = (b.x1 + g.x - x) / dx; if (t1 > t2) [t1, t2] = [t2, t1]; if (t1 > a) a = t1; if (t2 < c) c = t2; if (a > c) continue; }
      if (Math.abs(dy) < 1e-9) { if (y < b.y0 + g.y || y > b.y1 + g.y) continue; } else { t1 = (b.y0 + g.y - y) / dy; t2 = (b.y1 + g.y - y) / dy; if (t1 > t2) [t1, t2] = [t2, t1]; if (t1 > a) a = t1; if (t2 < c) c = t2; if (a > c) continue; }
      if (Math.abs(dz) < 1e-9) { if (z < b.z0 + g.z || z > b.z1 + g.z) continue; } else { t1 = (b.z0 + g.z - z) / dz; t2 = (b.z1 + g.z - z) / dz; if (t1 > t2) [t1, t2] = [t2, t1]; if (t1 > a) a = t1; if (t2 < c) c = t2; if (a > c) continue; }
      best = a; }
    return best;
  }
  const see = (G, x, y, z, X, Y, Z, slack = .1) => { const dx = X - x, dy = Y - y, dz = Z - z, d = hyp(dx, dy, dz) || 1e-6; return ray(G, x, y, z, dx / d, dy / d, dz / d, d) >= d - slack; };
  C.ray = ray; C.see = see; C.hit = hit;
  const EYE = 1.52, look = p => { const c = Math.cos(p.pitch); return [-Math.sin(p.yaw) * c, Math.sin(p.pitch), -Math.cos(p.yaw) * c]; }; C.EYE = EYE; C.look = look;

  // ---------- the hook ----------
  C.target = G => {   // what the hook would grab right now
    const p = G.p, [dx, dy, dz] = look(p), ex = p.x, ey = p.y + EYE, ez = p.z; let best = null, bs = 0;
    for (const h of G.W.hooks) { if (!h.on) continue; const x = h.x + h.g.x, y = h.y + h.g.y, z = h.z + h.g.z, d = hyp(x - ex, y - ey, z - ez); if (d > h.reach || d < 2.5) continue; const k = ((x - ex) * dx + (y - ey) * dy + (z - ez) * dz) / d; if (k < .93 || k <= bs) continue; if (!see(G, ex, ey, ez, x, y, z, 1.2)) continue; bs = k; best = { h, x, y, z, d }; }
    if (best) return best;
    for (const f of G.foes) { if (f.st !== "idle" || f.kind === "brute" || f.kind === "jet" || f.stun > .5) continue; const boss = f.kind === "vale"; if (boss && f.mode !== "fly") continue; const y = f.y + f.h * .55, d = hyp(f.x - ex, y - ey, f.z - ez); if (d > (boss ? 40 : 24) || d < 3) continue; const k = ((f.x - ex) * dx + (y - ey) * dy + (f.z - ez) * dz) / d; if (k < (boss ? .95 : .982) || k <= bs) continue; if (!see(G, ex, ey, ez, f.x, y, f.z)) continue; bs = k; best = { f, x: f.x, y, z: f.z, d }; }
    return best;
  };
  function hookFire(G) {
    const p = G.p; if (p.zip || p.hc > 0) return; const t = C.target(G); p.hc = .45; if (!t) { ev(G, "hookmiss"); return; } G.hooksUsed++;
    if (t.h) { p.zip = { h: t.h, t: 0, T: clamp(t.d / 32, .38, 1.9), x: p.x, y: p.y, z: p.z, up: Math.min(3.4, t.d * .07) }; p.on = null; ev(G, "zip", { x: t.x, y: t.y, z: t.z }); }
    else { const f = t.f, d = hyp(p.x - f.x, p.z - f.z) || 1; if (f.kind === "vale") { f.stun = 4.2; f.mode = "down"; f.modeT = 4.2; f.vy = -9; ev(G, "yank", { n: f.n }); ev(G, "stun", { n: f.n }); } else { f.stun = 2.1; f.vx = (p.x - f.x) / d * 12; f.vz = (p.z - f.z) / d * 12; f.vy = 5.4; f.alert = true; if (f.kind === "drone") hurt(G, f, 30); ev(G, "yank", { n: f.n }); } }
  }

  // ---------- shooting ----------
  function hurt(G, f, d, head) {
    if (f.st !== "idle") return; if (f.kind === "vale") { if (f.mode === "fly") d *= .25; else if (f.stun > 0) d *= 1.8; } f.hp -= d; f.flash = .05; f.alert = true; for (const o of G.foes) if (o !== f && o.st === "idle" && hyp(o.x - f.x, o.z - f.z) < 13) o.alert = true; ev(G, "hit", { n: f.n, d: Math.round(d), head });
    if (f.kind === "vale") { for (const [i, k] of [.66, .33].entries()) if (f.hp < f.max * k && !(f.calls > i)) { f.calls = i + 1; wake(G, "v" + (i + 1)); f.mode = "fly"; f.modeT = 9; f.stun = 0; ev(G, "say", { ids: [i ? "e8" : "e7"] }); } }
    if (f.hp <= 0) { f.st = "dead"; f.deadT = 0; G.kills++; ev(G, "kill", { n: f.n, kind: f.kind, x: f.x, y: f.y, z: f.z }); if (f.kind === "jet") { const left = G.foes.filter(o => o.kind === "jet" && o.st === "idle").length; if (left === 2) ev(G, "say", { ids: ["c6"] }); } if (f.kind === "vale") for (const o of G.foes) if (o.st === "idle") { o.st = "dead"; o.deadT = 0; ev(G, "kill", { n: o.n, kind: o.kind, x: o.x, y: o.y, z: o.z }); } if (f.kind !== "jet" && f.kind !== "vale" && G.p.guns.includes("rifle") && f.n % 2 === 0) G.p.ammo.rifle = Math.min(240, G.p.ammo.rifle + 15); }
  }
  function ouch(G, d, x, z, why) { const p = G.p; if (p.safe > 0 || G.st !== "play") return; d *= G.D.dmg * (p.zip ? .4 : 1); p.hp -= d; p.hurt = 0; ev(G, "ouch", { d, x, z }); if (p.hp <= 0) die(G, why || "shot"); }
  function boom(G, x, y, z, R, d, mine) { ev(G, "boom", { x, y, z, R }); if (mine) for (const f of G.foes) { if (f.st !== "idle") continue; const q = hyp(f.x - x, f.y + f.h / 2 - y, f.z - z) - f.r; if (q < R) hurt(G, f, d * (1 - .5 * Math.max(0, q) / R)); } const p = G.p, q = hyp(p.x - x, p.y + .9 - y, p.z - z); if (!mine && q < R) { ouch(G, d * (1 - .6 * q / R), x, z); p.vx += (p.x - x) / (q + .3) * 4; p.vz += (p.z - z) / (q + .3) * 4; } }
  // shots are bent a little towards a robot you're nearly pointing at (more on a touch screen)
  C.aimed = (G, cone) => { const p = G.p, [dx, dy, dz] = look(p), ex = p.x, ey = p.y + EYE, ez = p.z; let best = null, bs = Math.cos(cone); for (const f of G.foes) { if (f.st !== "idle" || f.kind === "jet") continue; const y = f.y + f.h * .6, X = f.x - ex, Y = y - ey, Z = f.z - ez, d = hyp(X, Y, Z); if (d > 60) continue; const k = (X * dx + Y * dy + Z * dz) / d, lim = Math.min(bs, Math.cos(Math.atan2(f.r, d) + .001)); if (k < (best ? bs : lim)) continue; if (!see(G, ex, ey, ez, f.x, y, f.z)) continue; bs = Math.max(bs, k); best = f; } return best; };
  function shoot(G, I) {
    const p = G.p, g = C.GUNS[p.gun]; if (p.cool > 0 || p.rel > 0 || p.zip) return; if (p.mag[p.gun] <= 0) return reload(G); p.cool = g.rate; p.mag[p.gun]--; let [dx, dy, dz] = look(p); const ex = p.x, ey = p.y + EYE, ez = p.z;
    if (p.gun === "rocket") { const f = p.lockT >= .55 ? p.lock : null; G.shots.push({ mine: true, rocket: true, x: ex + dx * .6, y: ey - .15 + dy * .6, z: ez + dz * .6, vx: dx * 40, vy: dy * 40, vz: dz * 40, l: 4, f }); ev(G, "fire", { gun: "rocket" }); if (p.mag.rocket <= 0) reload(G); return; }
    const near = G.foes.find(f => f.st === "idle" && f.kind !== "jet" && !(f.kind === "vale" && f.mode === "fly") && hyp(f.x - p.x, f.z - p.z) < f.r + 1.5 && Math.abs(f.y - p.y) < 2 && ((f.x - p.x) * dx + (f.z - p.z) * dz) > 0);
    if (near) { p.mag[p.gun]++; p.cool = .42; ev(G, "bonk", { n: near.n }); near.stun = Math.max(near.stun, near.kind === "brute" ? .2 : .6); return hurt(G, near, 70); }
    const a = C.aimed(G, I.assist || .02); if (a) { const Y = a.y + a.h * (I.head ? .9 : .62), d = hyp(a.x - ex, Y - ey, a.z - ez); dx = (a.x - ex) / d; dy = (Y - ey) / d; dz = (a.z - ez) / d; } const sp = g.spread * (hyp(p.vx, p.vz) > 3 ? 1.5 : 1), q = () => (G.rnd = ((G.rnd || 7) * 16807) % 2147483647) / 2147483647 - .5; dx += q() * sp; dy += q() * sp; dz += q() * sp;
    let L = ray(G, ex, ey, ez, dx, dy, dz, 90), who = null, head = false;
    for (const f of G.foes) { if (f.st !== "idle") continue; const top = f.y + f.h, X = f.x - ex, Z = f.z - ez, m = X * dx + Z * dz, l2 = dx * dx + dz * dz, t = m / l2; if (t < 0 || t > L) continue; const px = dx * t - X, pz = dz * t - Z, y = ey + dy * t; if (px * px + pz * pz > f.r * f.r || y < f.y - .05 || y > top + .1) continue; L = t; who = f; head = !["drone", "jet"].includes(f.kind) && y > f.y + f.h * .78; }
    ev(G, "fire", { gun: p.gun, x: ex + dx * L, y: ey + dy * L, z: ez + dz * L, who: who ? who.n : -1 }); if (who) hurt(G, who, g.dmg * (head ? 1.7 : 1), head); if (p.mag[p.gun] <= 0) reload(G);
  }
  function reload(G) { const p = G.p, g = C.GUNS[p.gun]; if (p.rel > 0 || p.mag[p.gun] >= g.mag) return; if (p.ammo[p.gun] <= 0) { p.gun = "pistol"; ev(G, "swap"); return; } p.rel = g.rel; ev(G, "reload"); }
  function foeShot(G, f, sp, dmg, spread, o = {}) { const p = G.p, y0 = f.y + f.h * (f.kind === "drone" ? .4 : .68), q = () => Math.random() - .5, lead = o.lead ? hyp(p.x - f.x, p.z - f.z) / sp : 0; let X = p.x + p.vx * lead * .5 - f.x, Y = p.y + 1.1 - y0, Z = p.z + p.vz * lead * .5 - f.z; const d = hyp(X, Y, Z) || 1; X = X / d + q() * spread; Y = Y / d + q() * spread * .6; Z = Z / d + q() * spread; const a = o.turn || 0, c = Math.cos(a), s = Math.sin(a); G.shots.push({ x: f.x + X * .8, y: y0, z: f.z + Z * .8, vx: (X * c - Z * s) * sp, vy: Y * sp, vz: (X * s + Z * c) * sp, l: 3.2, dmg, boom: o.boom }); }

  // ---------- the robots ----------
  function ground(G, x, y, z) { return ray(G, x, y + .6, z, 0, -1, 0, 2.2) < 1.6; }
  function think(G, f, dt) {
    const p = G.p, K = FOE[f.kind]; if (f.flash > 0) f.flash -= dt; if (f.st === "dead") { f.deadT += dt; return; } if (f.st !== "idle") return;
    const dx = p.x - f.x, dz = p.z - f.z, d = hyp(dx, dz) || .01, dy = p.y + 1 - (f.y + f.h * .5);
    if (f.kind === "jet") return jet(G, f, dt); if (f.kind === "vale") return vale(G, f, dt, d, dx, dz);
    if (f.tag !== "x" && (G.t * 60 + f.n * 7 | 0) % 8 === 0) f.los = d < 48 && see(G, f.x, f.y + f.h * .8, f.z, p.x, p.y + 1.2, p.z);
    if (!f.alert && f.los && d < (f.sleepy ? 7 : 30)) { f.alert = true; f.cool = .7 + f.n % 3 * .35; ev(G, "spot", { n: f.n }); }
    if (f.stun > 0) { f.stun -= dt; if (!K.fly) f.vy -= 20 * dt; else f.vy = (f.vy || 0) - 6 * dt; f.vx *= 1 - (f.ground ? 5 : .5) * dt; f.vz *= 1 - (f.ground ? 5 : .5) * dt; move(G, f, dt); if (f.y < G.W.killY) { f.hp = 0; f.st = "dead"; f.deadT = 0; G.kills++; ev(G, "kill", { n: f.n, kind: f.kind, x: f.x, y: f.y, z: f.z, fell: true }); } return; }
    if (f.alert) { let t = Math.atan2(-dx, -dz) - f.yaw; t = Math.atan2(Math.sin(t), Math.cos(t)); f.yaw += clamp(t, -7 * dt, 7 * dt); }
    f.blind = f.los ? 0 : (f.blind || 0) + dt; f.cool -= dt; f.mt -= dt;
    if (K.fly) {   // a drone keeps its distance and bobs about
      if (f.alert) { if (f.mt <= 0) { f.mt = 1.4 + (f.n % 3) * .5; f.ang = Math.random() * 6.28; } const X = p.x + Math.cos(f.ang || 0) * 8, Z = p.z - 7 + Math.sin(f.ang || 0) * 5, Y = p.y + 3 + Math.sin(G.t * 1.7 + f.n) * .8; f.vx += clamp(X - f.x, -K.sp, K.sp) * 1.6 * dt * 2; f.vz += clamp(Z - f.z, -K.sp, K.sp) * 1.6 * dt * 2; f.vy = clamp(Y - f.y, -3, 3); const v = hyp(f.vx, f.vz); if (v > K.sp) { f.vx *= K.sp / v; f.vz *= K.sp / v; } move(G, f, dt); if (f.los && f.cool <= 0 && d < 34) { f.cool = 1.5 + Math.random() * .8; foeShot(G, f, 17, 8, G.D.acc); ev(G, "pew", { n: f.n, k: 1 }); } } else f.y = f.hy + Math.sin(G.t * 1.6 + f.n) * .3; return;
    }
    let sp = 0, X = f.tx, Z = f.tz;
    if (f.kind === "brute") {
      if (f.wind > 0) { f.wind -= dt; if (f.wind <= 0) { ev(G, "slam", { x: f.x, y: f.y, z: f.z }); if (d < 4.6 && Math.abs(p.y - f.y) < 1.2 && p.ground) { ouch(G, 38, f.x, f.z); p.vx += dx / d * 9; p.vz += dz / d * 9; p.vy = 5; } f.cool = 1.5; } }
      else if (f.alert) { if (d < 3.4 && f.cool <= 0 && Math.abs(p.y - f.y) < 2) { f.wind = .8; ev(G, "windup", { n: f.n }); } else if (f.cool <= 0 && d > 11 && f.los) { f.cool = 2.4; for (const a of [-.16, 0, .16]) foeShot(G, f, 15, 11, .03, { turn: a }); ev(G, "pew", { n: f.n, k: 2 }); } X = p.x; Z = p.z; sp = f.cool > .9 || d < 2.4 ? 0 : K.sp; if (hyp(f.x - f.hx, f.z - f.hz) > 26) { X = f.hx; Z = f.hz; } }
    } else if (f.alert) {
      if (f.mt <= 0) { f.mt = 1.2 + Math.random() * 1.8; if (f.blind > 4) { /* can't see you for a while: come looking */ if (f.blind > 9 && !f.on?.n) { f.x = f.hx = f.sx; f.z = f.hz = f.sz; f.blind = 0; } f.hx += clamp(p.x - f.hx, -4, 4); f.hz += clamp(p.z - f.hz, -4, 4); if (hit(G, f.hx, f.y + .3, f.hz, .5, 1.3) || !ground(G, f.hx, f.y, f.hz)) { f.hx = f.x; f.hz = f.z; } } for (let i = 0; i < 6; i++) { const a = Math.random() * 6.283, q = 1.5 + Math.random() * 4, nx = f.hx + Math.cos(a) * q, nz = f.hz + Math.sin(a) * q; if (ground(G, nx, f.y, nz) && !hit(G, nx, f.y + .3, nz, .5, 1.3) && see(G, f.x, f.y + .8, f.z, nx, f.y + .8, nz)) { f.tx = X = nx; f.tz = Z = nz; break; } } }
      sp = K.sp; const busy = G.foes.filter(o => o.burst > 0 && o !== f).length;
      if (f.burst > 0) { sp = 0; f.bt -= dt; if (f.bt <= 0) { f.bt = .16; f.burst--; foeShot(G, f, 21, 8, G.D.acc * (d > 22 ? 1.3 : 1)); ev(G, "pew", { n: f.n }); } } else if (f.los && f.cool <= 0 && busy < 2) { f.burst = 3; f.bt = .28; f.cool = 1.7 + Math.random() * 1.3; ev(G, "aim", { n: f.n }); }
    }
    const tx = X - f.x, tz = Z - f.z, td = hyp(tx, tz); if (sp && td > .5) { const ax = tx / td, az = tz / td; if (f.on && !ground(G, f.x + ax * .9, f.y, f.z + az * .9)) { f.vx = f.vz = 0; f.mt = Math.min(f.mt, .1); f.tx = f.hx; f.tz = f.hz; } else { f.vx = ax * sp; f.vz = az * sp; if (f.bump) { const s = f.n % 2 ? 1 : -1; f.vx = -az * sp * s; f.vz = ax * sp * s; f.side = .5; } } } else f.vx = f.vz = 0; if (f.side > 0) { f.side -= dt; f.bump = f.side > 0; } else f.bump = false;
    f.vy -= 20 * dt; if (f.on && f.on.n) { /* carried by the plane it stands on */ f.x += f.on.dx || 0; f.z += f.on.dz || 0; f.y += Math.min(0, f.on.dy || 0); f.hx += f.on.dx || 0; f.hz += f.on.dz || 0; } move(G, f, dt); f.walk = hyp(f.vx, f.vz); if (f.y < G.W.killY - 6) { f.st = "dead"; f.deadT = 9; }
  }
  // three jets take turns to fly over and shoot along the wing. A lock and one rocket brings one down
  function jet(G, f, dt) {
    const p = G.p, T = 13; if (f.jt == null) f.jt = -f.n % 3 * 4.3 + 2; f.jt += dt; if (f.jt < 0) { f.x = 0; f.y = -80; f.z = 200; return; } const u = f.jt % T / 6.4, side = f.n % 2 ? 1 : -1;
    if (u > 1) { f.y = -80; f.told = false; return; } if (!f.told) { f.told = true; f.ax = p.x; f.az = p.z; ev(G, "jet", { side }); }
    const a = (u - .5) * 2, ox = f.x, oy = f.y, oz = f.z; f.x = f.ax * .6 + side * a * 125; f.z = f.az - 34 + a * a * 26; f.y = 13 + a * a * 20; if (oy > -70) { f.vx = (f.x - ox) / dt; f.vy = (f.y - oy) / dt; f.vz = (f.z - oz) / dt; f.yaw = Math.atan2(-f.vx, -f.vz); } f.cool -= dt;
    if (Math.abs(a) < .42 && f.cool <= 0) { f.cool = .13; const X = p.x - f.x, Y = p.y + .8 - f.y, Z = p.z - f.z, d = hyp(X, Y, Z), q = () => (Math.random() - .5) * .09, s = 62; G.shots.push({ x: f.x, y: f.y, z: f.z, vx: (X / d + q()) * s, vy: (Y / d + q() * .6) * s, vz: (Z / d + q()) * s, l: 2, dmg: 7, jet: true }); if (Math.random() < .4) ev(G, "pew", { n: f.n, k: 3 }); }
  }
  function vale(G, f, dt, d, dx, dz) {
    const p = G.p; f.modeT = (f.modeT ?? 0) - dt; f.los = see(G, f.x, f.y + 1.5, f.z, p.x, p.y + 1.2, p.z); let t = Math.atan2(-dx, -dz) - f.yaw; t = Math.atan2(Math.sin(t), Math.cos(t)); if (f.stun <= 0) f.yaw += clamp(t, -8 * dt, 8 * dt); f.cool -= dt; const cz = -80;
    if (f.stun > 0) { f.stun -= dt; f.vx = f.vz = 0; f.vy -= 24 * dt; move(G, f, dt); if (f.stun <= 0) { f.mode = "walk"; f.modeT = 8; f.cool = .8; ev(G, "valeup"); } return; }
    if (!f.mode || f.modeT <= 0) { f.mode = f.mode === "walk" ? "fly" : "walk"; f.modeT = f.mode === "fly" ? 11 : 8; f.mt = 0; ev(G, f.mode === "fly" ? "valefly" : "valeland", { n: f.n }); }
    f.mt -= dt; if (f.mt <= 0) { f.mt = 1.6 + Math.random(); for (let i = 0; i < 8; i++) { const a = Math.random() * 6.283, q = 7 + Math.random() * 8, x = clamp(p.x + Math.cos(a) * q, -19, 19), z = clamp(p.z + Math.sin(a) * q, cz - 19, cz + 18); if (!hit(G, x, f.mode === "fly" ? 5 : .2, z, .8, 1.6)) { f.tx = x; f.tz = z; break; } } }
    const X = f.tx - f.x, Z = f.tz - f.z, q = hyp(X, Z), s = f.mode === "fly" ? 6.4 : 4.6; if (q > .6) { f.vx = X / q * s; f.vz = Z / q * s; } else f.vx = f.vz = 0; if (f.mode === "fly") f.vy = clamp(5.6 + Math.sin(G.t * 2) * .4 - f.y, -5, 5); else f.vy -= 24 * dt; move(G, f, dt); f.walk = f.mode === "fly" ? 0 : hyp(f.vx, f.vz);
    if (f.cool <= 0 && f.los) { if (f.mode === "fly") { f.cool = 1.35; foeShot(G, f, 14, 20, .04, { boom: 2.6, lead: true }); ev(G, "pew", { n: f.n, k: 4 }); } else { f.fan = ((f.fan || 0) + 1) % 3; if (f.fan) { f.cool = .5; foeShot(G, f, 23, 8, G.D.acc); ev(G, "pew", { n: f.n }); } else { f.cool = 1.25; for (const a of [-.26, -.13, 0, .13, .26]) foeShot(G, f, 16, 9, .02, { turn: a }); ev(G, "pew", { n: f.n, k: 2 }); } } }
  }

  // ---------- one tick ----------
  // I: mx (right), mz (forward), yaw, pitch, fire, jump, hook, swap, reload, assist
  C.step = (G, I, dt) => {
    if (G.st !== "play") return; G.t += dt; if (G.fall) return falling(G, I, dt); const p = G.p, W = G.W, s = W.steps[G.step]; G.stepT += dt;
    for (const k in W.groups) { const g = W.groups[k]; g.ox = g.x; g.oy = g.y; g.oz = g.z; } if (W.tick) W.tick(G, dt); for (const k in W.groups) { const g = W.groups[k]; g.dx = g.x - g.ox; g.dy = g.y - g.oy; g.dz = g.z - g.oz; }
    p.yaw = I.yaw; p.pitch = clamp(I.pitch, -1.45, 1.45); p.cool -= dt; p.hc = (p.hc || 0) - dt; p.hurt += dt; if (p.safe > 0) p.safe -= dt; if (p.rel > 0 && (p.rel -= dt) <= 0) { const g = C.GUNS[p.gun], n = Math.min(g.mag - p.mag[p.gun], p.ammo[p.gun]); p.mag[p.gun] += n; p.ammo[p.gun] -= n; p.rel = 0; ev(G, "ready"); }
    if (p.hurt > 3.6 && p.hp < 100) p.hp = Math.min(100, p.hp + 32 * dt);
    if (I.swap) { p.gun = typeof I.swap === "string" && p.guns.includes(I.swap) ? I.swap : p.guns[(p.guns.indexOf(p.gun) + 1) % p.guns.length]; p.rel = 0; p.cool = .25; if (p.mag[p.gun] <= 0) reload(G); ev(G, "swap"); } if (I.reload) reload(G); if (I.hook) hookFire(G);
    // the wind on the roof: a warning, then a push. Standing right behind something keeps it off you
    if (W.wind && G.step > 0) { G.gustT -= dt; if (G.gustT <= 1.4 && !G.warned) { G.warned = true; G.gx = G.t * 7 % 2 < 1 ? 1 : -1; ev(G, "gust", { side: G.gx }); } if (G.gustT <= 0) { G.gust = 1; if (G.gustT < -2) { G.gustT = 9 + (G.t * 3) % 4; G.gust = 0; G.warned = false; } } G.cover = G.gust && [0, .9].some(y => ray(G, p.x, p.y + .5 + y * .4, p.z, -G.gx, 0, 0, 2.6) < 2.5 || ray(G, p.x, p.y + .5, p.z, 0, 0, -1, 2.2) < 2.1); }
    if (p.zip) {
      const z = p.zip, h = z.h, g = h.g; z.t += dt; const u = Math.min(1, z.t / z.T), e = u * u * (3 - 2 * u) * .55 + u * .45, X = h.to[0] + g.x, Y = h.to[1] + g.y, Z = h.to[2] + g.z, ox = p.x, oz = p.z; p.x = z.x + (X - z.x) * e; p.z = z.z + (Z - z.z) * e; p.y = z.y + (Y - z.y) * e + Math.sin(e * PI) * z.up + .02; p.vx = (p.x - ox) / dt; p.vz = (p.z - oz) / dt; p.vy = 0; if (u >= 1) { p.zip = null; p.y = Y + .02; p.vx = clamp(p.vx, -2, 2); p.vz = clamp(p.vz, -2, 2); p.on = g; p.ground = true; ev(G, "land", { hard: true }); }
    } else {
      let mx = I.mx || 0, mz = I.mz || 0; const l = hyp(mx, mz); if (l > 1) { mx /= l; mz /= l; } const c = Math.cos(p.yaw), n = Math.sin(p.yaw), sp = 6.5, wx = (mx * c - mz * n) * sp, wz = (-mx * n - mz * c) * sp, k = Math.min(1, dt * (p.ground ? 12 : 3.2)); p.vx += (wx - p.vx) * k; p.vz += (wz - p.vz) * k;
      if (G.gust && !G.cover) p.vx += G.gx * (p.ground ? 38 : 16) * dt;
      p.coy = p.ground ? .12 : (p.coy || 0) - dt; if (I.jump && p.coy > 0) { p.vy = 8.2; p.coy = 0; ev(G, "jump"); }
      if (p.on && p.on.n && p.ground) { p.x += p.on.dx; p.z += p.on.dz; p.y += p.on.dy; } p.vy -= 21 * dt; const was = p.ground, vy = p.vy; move(G, p, dt); if (p.ground && !was && vy < -6) ev(G, "land", {}); if (!p.ground && p.on) { /* keep the plane we left for a moment */ if (p.vy < -9) p.on = null; }
    }
    if (I.fire) shoot(G, I);
    // the launcher's lock on a jet
    if (p.gun === "rocket") { const [dx, dy, dz] = look(p); let b = null, bs = .94; for (const f of G.foes) if (f.st === "idle" && (f.kind === "jet" ? f.y > -50 : f.kind === "drone")) { const X = f.x - p.x, Y = f.y - p.y - EYE, Z = f.z - p.z, d = hyp(X, Y, Z), k = (X * dx + Y * dy + Z * dz) / d; if (k > bs) { bs = k; b = f; } } if (b !== p.lock) { p.lock = b; p.lockT = 0; } else if (b) { const o = p.lockT; p.lockT += dt; if (o < .55 && p.lockT >= .55) ev(G, "locked"); } } else p.lock = null;
    for (const f of G.foes) think(G, f, dt); if (G.st !== "play") return;
    // everything flying through the air
    for (let i = G.shots.length - 1; i >= 0; i--) { const b = G.shots[i]; if (!b) continue; b.l -= dt; if (b.f && b.f.st === "idle") { const f = b.f, X = f.x + f.vx * .12 - b.x, Y = f.y + f.h / 2 - b.y, Z = f.z + f.vz * .12 - b.z, d = hyp(X, Y, Z), v = 88; b.vx += (X / d * v - b.vx) * Math.min(1, dt * 9); b.vy += (Y / d * v - b.vy) * Math.min(1, dt * 9); b.vz += (Z / d * v - b.vz) * Math.min(1, dt * 9); if (d < f.r + 1.8) { hurt(G, f, 400); boom(G, b.x, b.y, b.z, 5, 0, true); G.shots.splice(i, 1); continue; } }
      const v = hyp(b.vx, b.vy, b.vz), L = v * dt, r = ray(G, b.x, b.y, b.z, b.vx / v, b.vy / v, b.vz / v, L); b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; let gone = b.l <= 0;
      if (b.rocket) { const f = G.foes.find(f => f.st === "idle" && hyp(f.x - b.x, f.y + f.h / 2 - b.y, f.z - b.z) < f.r + 1.1); if (r < L || f) { boom(G, b.x, b.y, b.z, 5, 170, true); gone = true; } }
      else { const X = p.x - b.x, Z = p.z - b.z, Y = b.y - p.y; if (Y > -.15 && Y < p.h + .1 && X * X + Z * Z < .34 + (b.boom ? .5 : 0)) { b.boom ? boom(G, b.x, b.y, b.z, b.boom, b.dmg) : ouch(G, b.dmg, b.x - b.vx, b.z - b.vz); gone = true; if (G.shots.length === 0) return; } else if (r < L) { if (b.boom) boom(G, b.x - b.vx * dt, b.y - b.vy * dt, b.z - b.vz * dt, b.boom, b.dmg); else ev(G, "spark", { x: b.x, y: b.y, z: b.z }); gone = true; } }
      if (gone) { const k = G.shots.indexOf(b); if (k >= 0) G.shots.splice(k, 1); } }
    // things to pick up
    for (const t of W.tapes) if (!t.got && hyp(p.x - t.x - t.g.x, p.z - t.z - t.g.z) < 1.5 && Math.abs(p.y + .9 - t.y - t.g.y) < 1.6) { t.got = true; G.tapes.push(t.id); ev(G, "tape", { id: t.id }); }
    for (const t of W.items) if (!t.got && hyp(p.x - t.x, p.z - t.z) < 1.5 && Math.abs(p.y + .8 - t.y) < 1.7) { if (t.kind === "ammo") { if (p.ammo.rifle > 230 || !p.guns.includes("rifle")) continue; p.ammo.rifle = Math.min(240, p.ammo.rifle + 60); } else { if (!p.guns.includes(t.kind)) p.guns.push(t.kind); else if (t.kind === "rifle") p.ammo.rifle = Math.min(240, p.ammo.rifle + 60); p.gun = t.kind; p.rel = 0; } t.got = true; ev(G, "item", { kind: t.kind }); }
    if (W.key && W.key.on && !W.key.got && hyp(p.x - W.key.x, p.z - W.key.z) < 1.6 && Math.abs(p.y + 1 - W.key.y) < 1.8) { W.key.got = true; ev(G, "item", { kind: "key" }); }
    if (p.y < W.killY + (p.on && p.on.n ? p.on.y : 0) - (G.n === 3 ? 0 : 0) || p.y < W.killY - 30) return die(G, "fell"); if (G.n === 3 && !p.zip) { const q = W.planes.reduce((a, b) => Math.abs(b.z - p.z) < Math.abs(a.z - p.z) ? b : a); if (p.y < q.y - 26) return die(G, "fell"); }
    // is this part done?
    if (s.time) { G.left -= dt; if (G.left <= 0) return die(G, "late"); }
    let ok = false; if (s.at) { ok = hyp(p.x - s.at[0], p.z - s.at[2]) < s.r && Math.abs(p.y - s.at[1]) < 3 && !p.zip; if (s.id && !ok) ok = false; } else if (s.kill) ok = G.foes.every(f => f.tag !== s.kill || f.st === "dead") && G.stepT > (s.hold || 0); else if (s.key) ok = W.key.got; else if (s.item) ok = p.guns.includes(s.item); else if (s.on) ok = p.on === W.groups[s.on] && p.ground; else if (s.ride) ok = p.on === W.groups[s.ride] && p.ground; else if (s.wait) ok = G.stepT > s.wait;
    if (ok) next(G);
  };
  function falling(G, I, dt) {
    const f = G.fall, W = G.W, say = (k, a) => { if (!f.said[k]) { f.said[k] = 1; if (a) ev(G, "say", { ids: [a] }); } }; f.v = Math.min(74, f.v + dt * .75); f.d += f.v * dt; const c = Math.cos(I.yaw || 0), l = hyp(I.mx || 0, I.mz || 0) || 1, k = l > 1 ? 1 / l : 1; f.vx += ((I.mx || 0) * k * 15 - f.vx) * Math.min(1, dt * 4.5); f.vz += (-(I.mz || 0) * k * 15 - f.vz) * Math.min(1, dt * 4.5); f.x += f.vx * dt; f.z += f.vz * dt; const q = hyp(f.x, f.z); if (q > W.R) { f.x *= W.R / q; f.z *= W.R / q; } if (f.safe > 0) f.safe -= dt;
    if (f.d > 200) say("a", f.silent ? "j1" : "i1"); if (f.d > 760) say("b", f.silent ? null : "i2"); if (f.d > 2750) say("c", f.silent ? "j3" : "i3");
    for (const t of W.things) { if (t.done || t.d > f.d) continue; t.done = true; const x = t.k === "chute" ? f.x : t.x, z = t.k === "chute" ? f.z : t.z, d = hyp(f.x - x, f.z - z); if (t.k === "ring") { if (d < t.r) { f.rings++; f.chain++; t.got = true; if (f.chain % 4 === 0 && f.hp < f.max) f.hp++; ev(G, "ring", { chain: f.chain }); } else f.chain = 0; } else if (t.k === "chute") { G.st = "won"; ev(G, "say", { ids: [f.silent ? "j4" : "i4"] }); ev(G, "won"); return; } else if (d < t.r + .7 && f.safe <= 0) { f.hp -= G.D === C.DIFF.hard ? 2 : 1; f.safe = 1.3; f.chain = 0; ev(G, "ouch", { d: 30, x: t.x, z: t.z }); if (f.hp <= 0) { G.deaths++; const back = Math.max(0, f.d - 700); ev(G, "die", { why: "fall" }); f.d = back; f.hp = f.max; f.safe = 2.4; f.v = Math.max(40, f.v - 9); for (const o of W.things) if (o.d > back) o.done = o.got = false; return; } } }
  }
  // stars for a chapter: finish it, find its tapes, and don't fall down much
  C.stars = G => 1 + (G.W.fall ? G.fall.rings >= 12 : G.tapes.length >= G.W.tapes.length) + (G.deaths <= (G.n === 3 ? 2 : 1));
  if (typeof module !== "undefined") module.exports = C; else root.SkyCore = C;
})(typeof window !== "undefined" ? window : globalThis);

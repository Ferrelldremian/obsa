// Torches Out: the runaways, the hunters and everything in the dungeon, made from simple shapes. [shape, x, y, z, w, h, d, colour, rotX, rotY, rotZ]
import { build } from "../magnet/models.js";
const K = "#17131f", BONE = "#d9ccb0", IRON = "#59616f", DARK = "#2c313c", WOOD = "#7a4f2c", W2 = "#9a6a3c", GOLD = "#e0a83c";
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i)), two = f => [...f(-1), ...f(1)];
const CHEST = [["b", 0, .34, 0, 1.24, .68, .84, "#8a5a2c"], ...two(i => [["b", i * .5, .34, 0, .14, .72, .9, GOLD]]), ["b", 0, .08, 0, 1.3, .14, .9, WOOD]], LID = [["b", 0, .1, .42, 1.24, .2, .84, "#9a6632"], ["b", 0, .24, .42, 1.1, .14, .66, "#8a5a2c"], ...two(i => [["b", i * .5, .13, .42, .14, .28, .9, GOLD]]), ["b", 0, 0, .86, .26, .3, .08, GOLD], ["b", 0, 0, .91, .08, .12, .03, K]];
const eye = (y, z, g, s) => two(i => [["s", i * g, y, z, s, s * 1.15, s * .5, "#fff"], ["s", i * g + .01, y, z + s * .2, s * .52, s * .6, s * .25, K]]);
export const COATS = [["#2f8fd0", "#ffd45c"], ["#d9502f", "#ffe9c4"], ["#3da85a", "#ff9d5c"], ["#a259e0", "#8df0d2"], ["#d99a1f", "#5cc8ff"], ["#d6478c", "#fff2a8"], ["#4a5fd6", "#ffb0d0"], ["#7f8b98", "#ff7a5c"]];
const runner = (c, d) => ({
  leg: [["c", 0, -.2, 0, .2, .42, .2, "#4b3a2d"], ["b", 0, -.4, .06, .24, .16, .38, "#2b2019"]],
  body: [["c", 0, .3, 0, .6, .62, .48, c], ["k", 0, .12, 0, .86, .62, .74, c], ["b", 0, .2, .02, .62, .1, .54, WOOD], ["b", 0, .2, .29, .14, .13, .05, GOLD], ["b", 0, .38, -.34, .46, .5, .28, "#8a5a33"], ["b", 0, .5, -.49, .4, .2, .04, "#6b4526"], ["c", 0, .7, -.34, .2, .6, .2, "#c9a26b", 0, 0, 1.571], ["t", 0, .62, .02, .58, .58, .9, d, 1.571]],
  head: [["s", 0, .3, -.02, .66, .66, .64, c], ["s", 0, .27, .15, .5, .46, .42, "#efbd96"], ["k", 0, .6, -.2, .34, .44, .34, c, -.8], ...eye(.31, .335, .11, .12), ["b", 0, .17, .36, .12, .03, .03, "#8a4a35"], ["s", -.2, .23, .3, .09, .06, .05, "#f59a86"], ["s", .2, .23, .3, .09, .06, .05, "#f59a86"]],
  arm: [["c", 0, -.2, 0, .17, .42, .17, c], ["s", 0, -.42, 0, .18, .18, .18, "#efbd96"]],
  torch: [["c", 0, .1, 0, .08, .62, .08, WOOD], ["c", 0, .4, 0, .16, .12, .16, DARK], ["s", 0, .46, 0, .15, .14, .15, "#3a2a20"]],
});
export const HUNT = {
  warden: { tall: 2.75, leg: [["b", 0, -.3, 0, .36, .66, .4, DARK], ["b", 0, -.62, .08, .46, .24, .66, IRON]], gap: .32, hip: .74,
    body: [["b", 0, .56, 0, 1.15, 1.1, .74, DARK], ["b", 0, .82, .1, 1.28, .5, .78, IRON], ["b", 0, .16, 0, 1.22, .2, .82, "#6b4526"], ["b", 0, .16, .42, .26, .26, .06, GOLD], ...N(3, i => ["b", -.32 + i * .32, .82, .5, .08, .4, .04, DARK]), ...two(i => [["s", i * .72, 1.04, 0, .62, .5, .66, IRON], ["k", i * .82, 1.34, 0, .2, .36, .2, BONE], ["k", i * .62, 1.32, .16, .16, .28, .16, BONE]]), ["t", .44, .02, .4, .34, .34, .5, GOLD], ["b", .38, -.2, .42, .06, .3, .05, GOLD], ["b", .5, -.18, .42, .06, .26, .05, GOLD], ["b", 0, .5, -.42, 1, 1.3, .06, "#5a1f28", .12]],
    head: [["c", 0, .02, 0, .56, .1, .56, IRON], ["c", 0, .68, 0, .6, .1, .6, IRON], ["k", 0, .9, 0, .66, .4, .66, DARK], ["t", 0, 1.14, 0, .24, .24, .5, IRON], ...N(6, i => ["c", Math.sin(i * 1.047 + .5) * .26, .35, Math.cos(i * 1.047 + .5) * .26, .06, .62, .06, IRON])],
    glow: [["s", 0, .34, 0, .34, .46, .34, "#ffb347"], ["k", -.1, .4, .2, .12, .1, .06, "#fff6d8", 0, 0, .5], ["k", .1, .4, .2, .12, .1, .06, "#fff6d8", 0, 0, -.5]],
    arm: [["c", 0, -.34, 0, .32, .62, .32, DARK], ["b", 0, -.72, .02, .4, .4, .42, IRON], ...N(3, i => ["b", -.13 + i * .13, -.98, .1, .1, .22, .16, DARK])], reach: .74, light: ["#ffa040", 6.5] },
  hound: { tall: 1.7, four: true, gap: .3, hip: .72, leg: [["c", 0, -.2, 0, .22, .46, .24, "#4a3036"], ["c", 0, -.5, .05, .16, .4, .16, "#33232a"], ["b", 0, -.68, .1, .24, .12, .34, K], ...N(3, i => ["k", -.07 + i * .07, -.7, .3, .05, .12, .05, BONE, 1.571])],
    body: [["s", 0, .3, .2, .86, .86, 1.2, "#5c3a42"], ["s", 0, .24, -.5, .68, .66, 1, "#4a3036"], ["b", 0, .62, -.1, .24, .2, 1.3, "#33232a"], ...N(6, i => ["k", 0, .8 - Math.abs(i - 2) * .03, .5 - i * .24, .12, .34, .2, BONE, -.4]), ["c", 0, .46, -1.06, .12, .7, .12, "#33232a", -1], ["k", 0, .74, -1.4, .16, .3, .16, BONE, -1], ["t", 0, .52, .74, .74, .74, 1, "#7a1f24", .5], ...N(5, i => ["k", Math.sin(i * 1.257) * .36, .52 + Math.cos(i * 1.257) * .33, .78, .1, .22, .1, "#c9ccd4", .5, 0, -i * 1.257])],
    head: [["s", 0, .1, .06, .62, .56, .64, "#5c3a42"], ["b", 0, .06, .46, .36, .24, .56, "#6d474f"], ["b", 0, -.12, .4, .3, .1, .5, "#33232a", .18], ["s", 0, .16, .74, .18, .14, .12, K], ...N(4, i => ["k", -.12 + i * .08, -.08, .68, .05, .12, .05, BONE, 3.142]), ...N(3, i => ["k", -.08 + i * .08, -.06, .62, .05, .1, .05, BONE]), ...two(i => [["k", i * .24, .46, -.06, .2, .42, .16, "#33232a", -.3, 0, -i * .3]])],
    glow: two(i => [["s", i * .16, .2, .3, .13, .1, .1, "#ff3b2f"]]), light: ["#ff3a28", 4.2] },
  mimic: { tall: 1.9, gap: .34, hip: .62, leg: [["c", 0, -.2, 0, .2, .5, .2, "#7a2f4a"], ["b", 0, -.52, .1, .34, .16, .5, "#5a2036"], ...N(3, i => ["k", -.1 + i * .1, -.54, .38, .07, .16, .07, BONE, 1.571])],
    body: [...CHEST, ...N(7, i => ["k", -.48 + i * .16, .78, .36, .12, .26, .12, BONE]), ["b", 0, .7, 0, 1.06, .06, .66, "#3a1020"], ["b", .12, .74, .42, .34, .08, .7, "#e0506e", .35], ["b", .12, .58, .74, .3, .08, .36, "#e0506e", 1.2]],
    head: [...LID, ...N(6, i => ["k", -.4 + i * .16, -.08, .8, .12, .24, .12, BONE, 3.142]), ["b", 0, .02, .42, 1.06, .06, .66, "#3a1020"]],
    glow: two(i => [["s", i * .24, -.02, .5, .17, .15, .12, "#ffe45c"], ["s", i * .24, -.02, .56, .05, .13, .05, K]]),
    arm: [["c", 0, -.3, 0, .15, .62, .15, "#7a2f4a"], ["s", 0, -.62, 0, .28, .28, .28, "#5a2036"], ...N(3, i => ["k", -.09 + i * .09, -.82, .05, .07, .24, .07, BONE, 3.142])], reach: .72, light: ["#ffd040", 3.4] },
  moth: { tall: 2.8, float: true, gap: 0, hip: .5, leg: [["k", 0, .3, 0, 1, 1.5, .9, "#3b3350"], ["k", 0, .1, 0, 1.2, .9, 1.06, "#2a243c"]],
    body: [["k", 0, .5, 0, .84, 1.3, .7, "#4a4066"], ["s", 0, .96, 0, .94, .46, .8, "#d8cdb8"], ...N(9, i => ["k", Math.sin(i * .698) * .36, .86, Math.cos(i * .698) * .32, .22, .4, .22, i % 2 ? "#efe6d2" : "#c3b79f", 3.142]), ["s", 0, .5, .3, .2, .3, .1, "#b9a7ff"]],
    head: [["s", 0, .3, 0, .56, .6, .54, "#8f84ab"], ["b", 0, .1, .24, .14, .2, .1, "#2a243c"], ...two(i => [["c", i * .24, .78, .1, .05, .6, .05, "#d8cdb8", .3, 0, -i * .5], ...N(5, k => ["b", i * (.17 + k * .06), .66 + k * .1, .12 + k * .03, .24 - k * .02, .03, .04, "#d8cdb8", 0, 0, i * .5])])],
    glow: two(i => [["s", i * .17, .34, .2, .22, .26, .16, "#d6b4ff"], ["s", i * .4, 1.06, .2, .09, .09, .09, "#d6b4ff"]]),
    wing: [["s", .8, .3, 0, 1.5, 1.2, .06, "#7a6a94", 0, 0, .5], ["s", .62, -.5, .01, 1, .96, .06, "#5b4e78", 0, 0, -.5], ["s", .98, .42, .03, .5, .46, .05, "#e8b04a"], ["s", .98, .42, .05, .26, .24, .05, K], ["s", .68, -.52, .04, .32, .3, .05, "#e8b04a"], ["s", .68, -.52, .06, .16, .15, .05, K]],
    arm: [["c", 0, -.36, 0, .1, .74, .1, "#2a243c"], ...N(3, i => ["k", -.07 + i * .07, -.86, .04, .05, .3, .05, "#d8cdb8", 3.142])], reach: .42, light: ["#a77dff", 5] },
};
export const THINGS = {
  rune: [["b", 0, .14, 0, 1.5, .28, 1.5, "#4c4756"], ["b", 0, .36, 0, 1.2, .2, 1.2, "#5d5769"], ["b", 0, 1.16, 0, .86, 1.5, .46, "#6b6577"], ["k", 0, 2.06, 0, .9, .4, .5, "#5d5769"], ["b", -.5, 1, 0, .14, 1.1, .3, "#4c4756"], ["b", .5, 1, 0, .14, 1.1, .3, "#4c4756"]],
  cage: [["c", 0, .1, 0, 1.9, .2, 1.9, DARK], ["c", 0, 2.34, 0, 1.9, .16, 1.9, DARK], ["k", 0, 2.7, 0, 1.5, .6, 1.5, IRON], ["t", 0, 3.1, 0, .4, .4, .6, IRON], ...N(14, i => ["c", Math.sin(i * .4488) * .84, 1.2, Math.cos(i * .4488) * .84, .07, 2.2, .07, IRON]), ["t", 0, 1.2, 0, 1.75, 1.75, .5, IRON, 1.571], ...N(4, i => ["c", 0, 3.4 + i * .26, 0, .1, .2, .1, IRON])],
  gate: [...N(7, i => ["c", -.93 + i * .31, 1.45, 0, .11, 2.9, .11, IRON]), ...N(4, i => ["b", 0, .5 + i * .66, 0, 2.1, .1, .16, DARK]), ...N(7, i => ["k", -.93 + i * .31, -.06, 0, .16, .24, .16, "#8b94a5", 3.142])],
  lintel: [["b", 0, 3.62, 0, 2.2, 1.2, 2.2, "#5a5466"], ...two(i => [["b", i * .98, 1.6, 0, .24, 3.2, 2.34, "#6d6679"], ["b", i * .84, 2.94, 0, .36, .34, 2.4, "#7b7488"]])],
  hole: [["b", 0, 2.66, 0, 2.2, 3.1, 2.2, "#5a5466"], ...two(i => [["b", i * .92, .56, 0, .4, 1.14, 2.2, "#4c4756"], ["s", i * .74, .1, 1.02, .4, .24, .4, "#6d6679"], ["s", i * .8, .1, -1.02, .5, .26, .3, "#5d5769"]])],
  exit: [["b", 0, 1.55, 0, 2, 3.1, .3, WOOD], ...N(5, i => ["b", -.8 + i * .4, 1.55, .17, .34, 3, .06, i % 2 ? W2 : "#8a5c33"]), ...N(3, i => ["b", 0, .5 + i * 1.05, .22, 2.05, .2, .08, IRON]), ["t", .6, 1.5, .3, .36, .36, .6, GOLD]],
  exitFrame: [...two(i => [["b", i * 1.06, 1.7, 0, .34, 3.4, 2.5, "#7b7488"]]), ["b", 0, 3.74, 0, 2.6, .9, 2.5, "#6d6679"], ["b", 0, 3.34, 0, 2.3, .22, 2.62, GOLD]],
  p0: [["c", 0, .5, 0, .92, 1, .92, W2], ["c", 0, .24, 0, .98, .1, .98, IRON], ["c", 0, .78, 0, .98, .1, .98, IRON], ["c", 0, 1, 0, .8, .06, .8, WOOD]],
  p1: [["b", 0, .42, 0, 1.1, .84, 1.1, WOOD], ...two(i => [["b", i * .5, .42, 0, .14, .9, 1.16, W2], ["b", 0, .42, i * .56, 1.1, .14, .06, W2]]), ["b", .1, 1.08, .05, .7, .5, .7, W2, 0, .5]],
  p2: [["c", 0, .34, 0, .74, .68, .74, "#8a5444"], ["s", 0, .62, 0, .86, .5, .86, "#a0604c"], ["c", 0, .94, 0, .44, .24, .44, "#8a5444"], ["c", .56, .2, .4, .4, .4, .4, "#a0604c", 1.3]],
  p3: [["b", 0, .3, 0, 1.4, .6, .8, "#5d5769"], ["b", 0, .64, 0, 1.5, .12, .9, "#6b6577"], ["s", .1, .84, .1, .34, .32, .36, BONE], ["b", -.4, .75, 0, .5, .08, .08, BONE, 0, .5], ["b", -.3, .75, .2, .44, .08, .08, BONE, 0, -.4]],
  p4: [...CHEST, ...LID.map(q => { const c = q.slice(); c[2] += .68; c[3] -= .42; return c; })],
  smoke: [["s", 0, .32, 0, .42, .46, .42, "#7f8b98"], ["c", 0, .58, 0, .18, .14, .18, WOOD], ["t", 0, .32, 0, .46, .46, .5, "#5c6673", 1.571]],
  decoy: [["c", 0, .3, 0, .1, .7, .1, WOOD], ["c", 0, .66, 0, .2, .14, .2, DARK], ["t", 0, .4, 0, .24, .24, .5, "#ff9b3d", 1.571]],
  dash: [["s", 0, .26, 0, .4, .4, .4, "#5cff9a"], ["c", 0, .5, 0, .15, .24, .15, "#c8ffe0"], ["c", 0, .64, 0, .18, .08, .18, WOOD]],
  chain: [...N(8, i => ["t", 0, 4.1 - i * .19, 0, .16, .2, .4, IRON, 0, i % 2 * 1.571]), ["k", 0, 2.5, 0, .16, .3, .16, IRON, 3.142]],
  banner: [["c", 0, 3.3, 0, .07, 1.3, .07, WOOD, 0, 0, 1.571], ["b", 0, 2.4, .02, 1, 1.7, .04, "#6e2030"], ["s", 0, 2.32, .05, .46, .62, .05, GOLD], ["k", 0, 2.72, .05, .34, .5, .05, GOLD], ["s", 0, 2.24, .07, .24, .34, .05, "#6e2030"], ["k", -.3, 1.42, .02, .4, .3, .04, "#6e2030", 3.142], ["k", .3, 1.42, .02, .4, .3, .04, "#6e2030", 3.142]],
  bones: [["s", 0, .13, 0, .28, .26, .3, BONE], ["b", .3, .05, .2, .5, .07, .07, BONE, 0, .7], ["b", .24, .05, -.18, .44, .07, .07, BONE, 0, -.5], ["s", .08, .14, .13, .07, .08, .05, K], ["s", -.08, .14, .13, .07, .08, .05, K]],
  lamp: [["c", 0, 3.5, 0, .05, 1.5, .05, IRON], ["c", 0, 2.7, 0, 1.2, .1, 1.2, IRON], ...N(5, i => ["c", Math.sin(i * 1.257) * .52, 2.84, Math.cos(i * 1.257) * .52, .1, .24, .1, "#efe6d2"])],
};
const cache = {}; export const shape = k => cache[k] = cache[k] || build(THINGS[k]);
const made = {}; const geo = (k, l) => made[k] = made[k] || build(l);
export { build };
// a figure: { g, legs, body, head, arms, flame (where the fire goes) }
export function runnerFig(THREE, mat, c, glow) {
  const [a, b] = COATS[c % 8], P = runner(a, b), k = "r" + c % 8, g = new THREE.Group(), body = new THREE.Group(), mk = (o, n, x, y, z = 0) => { const q = new THREE.Mesh(geo(k + n, P[n]), mat); q.position.set(x, y, z); o.add(q); return q; };
  const legs = [-1, 1].map(i => mk(g, "leg", i * .16, .48)); mk(body, "body", 0, .06); const head = mk(body, "head", 0, .72), arms = [-1, 1].map(i => { const q = new THREE.Group(); q.position.set(i * .37, .62, 0); mk(q, "arm", 0, 0); body.add(q); return q; });
  const torch = mk(arms[1], "torch", 0, -.42, .05), flame = new THREE.Object3D(); flame.position.y = .58; torch.add(flame); torch.rotation.x = 1.5; body.position.y = .46; g.add(body); g.scale.setScalar(1.12);
  return { g, body, legs, head, arms, flame, torch, hip: .46, ph: c * 1.7 };
}
export function hunterFig(THREE, mat, glow, kind) {
  const P = HUNT[kind], g = new THREE.Group(), body = new THREE.Group(), mk = (o, n, x, y, z = 0, m = mat) => { const q = new THREE.Mesh(geo(kind + n, P[n]), m); q.position.set(x, y, z); o.add(q); return q; };
  const legs = P.four ? [[-1, .5], [1, .5], [-1, -.6], [1, -.6]].map(([i, z]) => mk(g, "leg", i * P.gap, P.hip, z)) : P.float ? [mk(g, "leg", 0, P.hip)] : [-1, 1].map(i => mk(g, "leg", i * P.gap, P.hip));
  mk(body, "body", 0, .02); const head = new THREE.Group(); head.position.set(0, kind === "hound" ? .62 : kind === "mimic" ? .7 : kind === "moth" ? 1.12 : 1.16, kind === "hound" ? .8 : kind === "mimic" ? -.42 : .06); mk(head, "head", 0, 0); mk(head, "glow", 0, 0, 0, glow); body.add(head);
  const arms = P.arm ? [-1, 1].map(i => { const q = new THREE.Group(); q.position.set(i * P.reach, kind === "moth" ? .82 : kind === "mimic" ? .5 : .96, .05); mk(q, "arm", 0, 0); body.add(q); return q; }) : [], wings = P.wing ? [-1, 1].map(i => { const q = new THREE.Group(); q.position.set(i * .12, .7, -.3); const w = mk(q, "wing", 0, 0); w.scale.x = i; body.add(q); return q; }) : [];
  body.position.y = P.hip; g.add(body); return { g, body, legs, head, arms, wings, hip: P.hip, kind, tall: P.tall, ph: 0 };
}
export function pose(f, t, p, dt) {   // walking, crouching in a hole, holding the torch up, grabbing
  const mv = f.mv = (f.mv || 0) + ((p.mv || 0) - (f.mv || 0)) * Math.min(1, dt * 10); f.ph += dt * (f.kind ? 7.5 : 11) * mv; const k = f.ph, s = Math.sin(k), low = f.low = (f.low || 0) + ((p.low ? 1 : 0) - (f.low || 0)) * Math.min(1, dt * 12);
  if (f.kind === "hound") { f.legs.forEach((l, i) => l.rotation.x = Math.sin(k * 1.3 + (i % 3 ? 0 : Math.PI)) * .9 * mv); f.body.position.y = f.hip + Math.abs(Math.sin(k * 1.3)) * .12 * mv + Math.sin(t * 2) * .02; f.body.rotation.x = Math.sin(k * 1.3) * .08 * mv - (p.dash ? .3 : 0); f.head.rotation.y = Math.sin(t * 1.3) * .25 * (1 - mv); f.head.rotation.x = p.grab ? -.5 : .05; }
  else if (f.kind === "moth") { f.body.position.y = f.legs[0].position.y = f.hip + .14 + Math.sin(t * 2.2) * .1; f.body.rotation.x = f.legs[0].rotation.x = mv * .16; f.wings.forEach((w, i) => w.rotation.y = (i ? 1 : -1) * (.45 + Math.sin(t * (p.flap ? 26 : 5 + mv * 6)) * .5)); f.arms.forEach((a, i) => { a.rotation.x = p.grab ? -1.7 : -.35 + Math.sin(t * 1.7 + i) * .1; a.rotation.z = (i ? 1 : -1) * .3; }); f.head.rotation.z = Math.sin(t * .9) * .14; }
  else if (f.kind === "mimic") { const h = f.hid = (f.hid || 0) + ((p.hide ? 1 : 0) - (f.hid || 0)) * Math.min(1, dt * 12), o = 1 - h; f.legs.forEach((l, i) => { l.visible = h < .9; l.rotation.x = (i ? -s : s) * .8 * mv; }); f.arms.forEach((a, i) => { a.visible = h < .6; a.rotation.x = p.grab ? -2 : (i ? s : -s) * .5 * mv - .4; a.rotation.z = (i ? 1 : -1) * .5; }); f.body.position.y = (f.hip + Math.abs(Math.cos(k)) * .1 * mv) * o + .01; f.head.rotation.x = -(p.grab ? 1.25 : .5 + Math.abs(Math.sin(k)) * .35 * mv + Math.sin(t * 2) * .06) * o; f.head.children[1].visible = h < .5; }
  else { f.legs[0].rotation.x = s * .8 * mv; f.legs[1].rotation.x = -s * .8 * mv; const bob = Math.abs(Math.cos(k)) * .05 * mv; f.body.position.y = f.hip + bob - low * .2; f.body.rotation.x = mv * .13 + low * .9 + (p.busy ? .12 : 0); f.head.rotation.x = -low * .7;
    if (f.kind) { f.arms.forEach((a, i) => { a.rotation.x = p.grab ? -1.6 : (i ? -s : s) * .5 * mv - .1; a.rotation.z = (i ? 1 : -1) * .16; }); f.head.rotation.y = Math.sin(t * .8) * .3 * (1 - mv); }
    else { f.arms[0].rotation.x = p.busy ? -1.3 + Math.sin(t * 9) * .2 : p.caged ? -2.5 + Math.sin(t * 13) * .12 : -s * .8 * mv; f.arms[1].rotation.x = p.torch ? -1.55 + Math.sin(k * 2) * .05 * mv : p.caged ? -2.5 - Math.sin(t * 13) * .12 : s * .8 * mv; f.arms[1].rotation.z = p.torch ? .12 : 0; f.torch.rotation.x = p.torch ? 1.5 : .2; f.head.rotation.y = Math.sin(t * 1.1 + f.ph * .1) * .2 * (1 - mv); } }
}

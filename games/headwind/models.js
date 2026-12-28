// All characters, guns and machines, built from parts in code.
import { THREE, V3, v3, Kit, kitMaterial, U, scene, clamp, lerp, damp } from './engine.js';

const PI = Math.PI;
const DARK = 0x14161b, STEEL = 0x596170, GUN = 0x262a31, BONE = 0xc9c4b8;

import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
// ---------- people-shaped fighters ----------
// Blocky, chunky build: big head, wide shoulders, thick arms and legs.
// style: trooper (heavy armour), raider (desert people in coats, wraps and scrap), boss (duellist)
const any = a => a[Math.floor(Math.random() * a.length)];
const SKIN = [0x8d5a3c, 0xc68e66, 0x5e3a28, 0xd9a988, 0xa8714c], COATS = [0x6b5438, 0x4c5140, 0x74624a, 0x45433f, 0x7d6a4e, 0x3e4a4c], WRAPS = [0x9a8560, 0x5d6a5c, 0x8a5b3c, 0xb5a27c, 0x4e5a66, 0x7a3f30];
// The courier's outfits. price: scrap. after: comes free with that chapter.
export const LOOKS = [
  { name: 'Courier', cape: 0x7d3524, mark: 0xe0cfa6 },
  { name: 'Dune scout', price: 150, armor: 0x9a7b52, suit: 0x3a2c1e, trim: 0xe8d9b4, accent: 0x2a8c84, glow: 0xffc15a, cape: 0x2f6f69, mark: 0xf0e0b8 },
  { name: 'Night runner', price: 300, armor: 0x1d222c, suit: 0x101217, trim: 0x5a6a88, accent: 0x7a3fc8, glow: 0xc58bff, cape: 0x2a2148, mark: 0xb79cff },
  { name: 'Snowbird', price: 500, armor: 0xd9dee0, suit: 0x39424c, trim: 0x8fb3c4, accent: 0xe0603a, glow: 0x7dd8ff, cape: 0xe4e8ea, mark: 0x3f7f9c },
  { name: "Kestrel's coat", after: 'fort', armor: 0x2c3038, suit: 0x17181c, trim: 0xb99a5a, accent: 0xe8dcc0, glow: 0xffd9a0, cape: 0x1b1c22, mark: 0xd8b45a },
  { name: 'Salt King gold', after: 'king', armor: 0xb98a2e, suit: 0x2a1d10, trim: 0xf2e2b0, accent: 0xb5382a, glow: 0xfff0b0, cape: 0x8f1f1a, mark: 0xf2c75a }
];
export const dress = i => { const { name, price, after, cape, mark, ...o } = LOOKS[i] || LOOKS[0]; return o; };
const rimMat = () => { const m = kitMaterial(); m.userData.u.uRim.value = 1; return m; };
export function makeFighter(o = {}) {
  const c = { style: 'trooper', suit: 0x23262b, armor: 0x3b4046, trim: 0xc9c0ab, accent: 0xc98a34, glow: 0x8dffe4, scale: 1, ...o }, mat = rimMat(), g = new THREE.Group(), T = c.style === 'trooper', D = c.style === 'boss', Q = !T && !D;
  if (Q) { c.armor = o.armor ?? any(COATS); c.suit = o.suit ?? any([0x3a332a, 0x2f3230, 0x4a3f30]); c.trim = o.trim ?? any(WRAPS); }
  const skin = o.skin ?? any(SKIN), LEATHER = any([0x3d2718, 0x4a2f1c, 0x2c211a]), v = o.v ?? Math.floor(Math.random() * 4), blade = !!c.light;
  const cl = { m: 0, ro: .92, panel: -9 }, pl = { m: .6, ro: .42, panel: 4.4 }, le = { m: .05, ro: .62, panel: 0 }, me = { m: .85, ro: .4 }, G = { glow: 2.2, m: 0, ro: .3 }, part = k => k.mesh(mat), X = PI / 2;
  const R = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r ?? .05, Math.min(w, h, d) * .48)), K = () => { const k = new Kit(); k.rb = (w, h, d, col, q = {}) => k.add(R(w, h, d, q.bev), col, q); return k; };

  // hips and belt
  const hips = new THREE.Group(); hips.position.y = .98; g.add(hips); const hk = K().rb(.5, .24, .32, c.suit, { ...cl, bev: .07 }).rb(.54, .08, .36, LEATHER, { ...le, p: [0, .08, 0], bev: .03 }).rb(.12, .09, .05, T ? c.trim : 0x8a7a58, { ...me, p: [0, .08, -.19], bev: .02 });
  for (const x of [-.2, .2]) hk.rb(.13, .15, .1, T ? 0x4b4a42 : LEATHER, { ...(T ? cl : le), p: [x, .03, -.19], bev: .025 }).rb(.14, .05, .11, T ? 0x3a3a35 : 0x5a3a22, { ...le, p: [x, .09, -.19], bev: .015 }); hk.rb(.09, .17, .16, 0x35332d, { ...le, p: [-.3, .01, .02], bev: .03 }).rb(.09, .13, .13, T ? 0x4b4a42 : c.trim, { ...cl, p: [.3, .02, .04], bev: .03 });
  if (T || D) hk.rb(.17, .2, .05, c.armor, { ...pl, p: [0, -.1, -.17], bev: .03 }); else hk.rb(.2, .3, .04, c.trim, { ...cl, p: [.05, -.1, -.19], r: [.06, 0, .05], bev: .015 });
  hips.add(part(hk));

  // torso
  const torso = new THREE.Group(); torso.position.y = .12; hips.add(torso); const t = K().rb(.5, .3, .3, c.suit, { ...cl, p: [0, .12, 0], bev: .08 }).rb(.62, .4, .34, Q ? c.armor : c.suit, { ...cl, p: [0, .38, 0], bev: .09 }).cyl(.12, .15, .12, Q ? c.trim : c.suit, { ...cl, p: [0, .6, 0] });
  if (T || D) {
    t.rb(.56, .3, .1, c.armor, { ...pl, p: [0, .42, -.16], r: [.08, 0, 0], bev: .045 }).rb(.2, .17, .05, c.trim, { ...pl, p: [-.15, .45, -.215], r: [.08, 0, 0], bev: .02 }).rb(.2, .17, .05, c.armor, { ...pl, p: [.15, .45, -.215], r: [.08, 0, 0], bev: .02 }).rb(.055, .29, .02, c.accent, { ...pl, p: [.035, .42, -.222], r: [.08, 0, 0], bev: .006 })
      .rb(.4, .09, .09, c.armor, { ...pl, p: [0, .22, -.15], bev: .03 }).rb(.34, .08, .08, c.armor, { ...pl, p: [0, .12, -.14], bev: .03 }).rb(.62, .1, .4, c.armor, { ...pl, p: [0, .585, .01], bev: .045 }).rb(.3, .1, .3, c.trim, { ...pl, p: [0, .63, .01], bev: .04 })
      .rb(.07, .03, .02, c.glow, { ...G, p: [.17, .49, -.243], bev: .005 });
    for (let i = 0; i < 3; i++) t.rb(.095, .15, .075, 0x4b4a42, { ...cl, p: [-.13 + i * .13, .24, -.215], bev: .02 }).rb(.1, .045, .08, 0x34342f, { ...le, p: [-.13 + i * .13, .305, -.215], bev: .012 });
    t.rb(.46, .4, .14, c.armor, { ...pl, p: [0, .38, .21], bev: .05 }).cyl(.055, .055, .34, 0x6a6c68, { ...me, p: [-.13, .34, .29] }).cyl(.055, .055, .34, 0x6a6c68, { ...me, p: [.13, .34, .29] }).rb(.1, .2, .06, 0x2a2c2e, { ...me, p: [0, .34, .3], bev: .02 }).rb(.04, .1, .02, c.glow, { ...G, p: [0, .36, .335], bev: .005 });
  } else {
    // open coat, chest rig, bandolier, bedroll and pack
    t.rb(.2, .42, .06, c.armor, { ...cl, p: [-.21, .32, -.17], r: [.04, 0, .05], bev: .025 }).rb(.2, .42, .06, c.armor, { ...cl, p: [.21, .32, -.17], r: [.04, 0, -.05], bev: .025 }).rb(.52, .1, .36, c.armor, { ...cl, p: [0, .57, .02], bev: .05 }).add(new THREE.TorusGeometry(.17, .085, 8, 18), c.trim, { ...cl, p: [0, .61, -.01], r: [X, 0, 0], s: [1, 1.05, 1.25] }).add(new THREE.TorusGeometry(.19, .07, 8, 18), c.trim, { ...cl, p: [0, .55, -.03], r: [X + .25, 0, .2], s: [1, 1.1, 1.1] });
    t.rb(.07, .66, .03, LEATHER, { ...le, p: [0, .34, -.205], r: [0, 0, .78], bev: .01 }); for (let i = 0; i < 6; i++) t.cyl(.016, .016, .075, 0xa8864a, { ...me, p: [-.19 + i * .076, .15 + i * .076, -.232], r: [0, 0, .78 - X * 0], seg: 7 });
    if (!blade) t.rb(.34, .15, .09, 0x4f4a38, { ...cl, p: [0, .17, -.2], bev: .02 }).rb(.09, .13, .05, LEATHER, { ...le, p: [-.1, .18, -.255], bev: .015 }).rb(.09, .13, .05, LEATHER, { ...le, p: [.02, .18, -.255], bev: .015 });
    if (v !== 1) t.rb(.4, .4, .18, any([0x57503c, 0x4a3b2a, 0x3f4a44]), { ...cl, p: [0, .34, .25], bev: .06 }).rb(.42, .06, .2, LEATHER, { ...le, p: [0, .42, .25], bev: .015 }).rb(.16, .15, .07, 0x4a3b2a, { ...cl, p: [-.08, .27, .36], bev: .025 }).cyl(.075, .075, .5, c.trim, { ...cl, p: [0, .6, .26], r: [0, 0, X] }).cyl(.08, .08, .04, LEATHER, { ...le, p: [.15, .6, .26], r: [0, 0, X] }).cyl(.08, .08, .04, LEATHER, { ...le, p: [-.15, .6, .26], r: [0, 0, X] }).cyl(.05, .05, .17, 0x6b7074, { ...me, p: [.25, .28, .28] });
    else t.rb(.05, .8, .05, 0x4a3a2a, { ...le, p: [.1, .5, .22], r: [0, 0, .5], bev: .01 }).rb(.3, .25, .12, 0x57503c, { ...cl, p: [0, .3, .22], bev: .05 });
  } torso.add(part(t));

  // head
  const head = new THREE.Group(); head.position.y = .68; torso.add(head); const h = K();
  if (T || D) {
    const A = c.armor; h.rb(.33, .3, .34, c.suit, { ...cl, p: [0, .13, 0], bev: .12 }).rb(.4, .26, .42, A, { ...pl, p: [0, .24, .01], bev: .13 }).rb(.42, .07, .2, A, { ...pl, p: [0, .245, -.15], r: [.14, 0, 0], bev: .03 }).rb(.33, .105, .1, 0x0a1012, { m: .95, ro: .08, p: [0, .165, -.165], bev: .035 }).rb(.27, .022, .02, c.glow, { ...G, glow: 1.3, p: [0, .17, -.215], bev: .005 })
      .rb(.27, .14, .13, A, { ...pl, p: [0, .055, -.15], bev: .05 }).cyl(.045, .05, .07, 0x55585a, { ...me, p: [-.085, .045, -.22], r: [X, 0, 0] }).cyl(.045, .05, .07, 0x55585a, { ...me, p: [.085, .045, -.22], r: [X, 0, 0] }).rb(.07, .3, .3, A, { ...pl, p: [0, .29, .02], bev: .03 }).rb(.06, .02, .24, c.accent, { ...pl, p: [0, .435, .02], bev: .008 });
    for (const x of [-1, 1]) h.cyl(.08, .08, .06, c.trim, { ...pl, p: [x * .205, .17, .02], r: [0, 0, X] }).rb(.05, .16, .16, A, { ...pl, p: [x * .18, .06, -.02], bev: .02 }); h.cyl(.01, .012, .24, 0x55585a, { ...me, p: [.22, .34, .07], seg: 6 });
    if (D) h.rb(.04, .2, .34, c.accent, { ...pl, p: [0, .46, .06], r: [-.25, 0, 0], bev: .015 });
  } else {
    h.rb(.31, .33, .31, skin, { m: 0, ro: .7, p: [0, .16, 0], bev: .1 }).rb(.055, .07, .05, skin, { m: 0, ro: .7, p: [0, .13, -.165], bev: .02 }); for (const x of [-1, 1]) h.rb(.05, .035, .02, 0xe8e2d6, { m: 0, ro: .3, p: [x * .07, .18, -.152], bev: .008 }).rb(.022, .032, .02, 0x20160f, { m: 0, ro: .2, p: [x * .07, .18, -.158], bev: .006 }).rb(.08, .02, .03, 0x2a1c12, { ...cl, p: [x * .07, .215, -.156], r: [0, 0, x * -.12], bev: .006 }).rb(.03, .08, .06, skin, { m: 0, ro: .7, p: [x * .165, .15, 0], bev: .012 });
    const gog = (y, dark) => { h.rb(.345, .05, .345, LEATHER, { ...le, p: [0, y, 0], bev: .02 }); for (const x of [-1, 1]) h.cyl(.062, .066, .06, 0x7a6a4a, { ...me, p: [x * .078, y, -.175], r: [X, 0, 0] }).cyl(.05, .05, .064, dark ? 0x141a1c : 0xb8742a, { m: .9, ro: .08, p: [x * .078, y, -.178], r: [X, 0, 0] }); };
    const mask = () => h.rb(.33, .15, .33, c.trim, { ...cl, p: [0, .06, -.01], bev: .06 }).rb(.2, .1, .08, c.trim, { ...cl, p: [0, .075, -.15], bev: .035 }), resp = () => { h.rb(.2, .13, .1, 0x33363a, { ...pl, p: [0, .07, -.16], bev: .035 }); for (const x of [-1, 1]) h.cyl(.045, .05, .08, 0x6b6a60, { ...me, p: [x * .1, .05, -.2], r: [X, 0, x * .4] }); };
    if (v === 0) { h.rb(.42, .3, .4, c.armor, { ...cl, p: [0, .24, .05], bev: .15 }).rb(.44, .12, .36, c.armor, { ...cl, p: [0, .04, .05], bev: .05 }).rb(.4, .06, .1, c.armor, { ...cl, p: [0, .335, -.14], r: [.3, 0, 0], bev: .025 }); mask(); gog(.19, 1); }
    else if (v === 1) { h.rb(.39, .16, .4, c.trim, { ...cl, p: [0, .31, .01], bev: .07 }).rb(.41, .07, .42, c.trim, { ...cl, p: [0, .26, 0], r: [.08, 0, .1], bev: .03 }).rb(.36, .1, .37, c.trim, { ...cl, p: [0, .37, .02], r: [0, .3, -.08], bev: .045 }).rb(.1, .3, .05, c.trim, { ...cl, p: [.1, .12, .2], r: [-.15, 0, .1], bev: .02 }); mask(); }
    else if (v === 2) { h.rb(.38, .2, .39, any([0x4c5044, 0x59554a, 0x5b4a38]), { ...pl, p: [0, .32, .01], bev: .1 }).rb(.42, .035, .45, 0x4c4a42, { ...pl, p: [0, .245, -.01], bev: .015 }).rb(.09, .07, .06, 0x6b6a60, { ...me, p: [.12, .35, -.2], bev: .02 }).cyl(.03, .03, .02, 0xffe0a8, { glow: 2, m: 0, p: [.12, .35, -.235], r: [X, 0, 0] }); resp(); gog(.19); }
    else { for (let i = 0; i < 6; i++) h.rb(.05, .13 - Math.abs(i - 2) * .012, .08, 0x2a1c12, { ...cl, p: [0, .36, -.12 + i * .055], r: [-.1 + i * .06, 0, 0], bev: .015 }); h.rb(.32, .04, .32, 0x2a1c12, { ...cl, p: [0, .315, .01], bev: .015 }); resp(); gog(.27, 1); }
  } head.add(part(h));

  // arms
  const arm = s => {
    const a = new THREE.Group(); a.position.set(.41 * s, .5, 0); torso.add(a); const u = K().rb(.21, .36, .22, Q ? c.armor : c.suit, { ...cl, p: [0, -.13, 0], bev: .07 });
    if (T || D) u.rb(.29, .24, .32, c.armor, { ...pl, p: [.045 * s, .03, 0], r: [0, 0, -.14 * s], bev: .09 }).rb(.3, .05, .33, c.trim, { ...pl, p: [.055 * s, -.075, 0], r: [0, 0, -.14 * s], bev: .02 }).rb(.02, .12, .12, s > 0 ? c.accent : c.trim, { ...pl, p: [.195 * s, .03, 0], r: [0, 0, -.14 * s], bev: .006 });
    else { if (s < 0 ? v % 2 : v > 1) u.rb(.27, .17, .29, any([0x6a6f70, 0x7a5a3c, 0x59605a]), { ...pl, p: [.04 * s, .04, 0], r: [0, 0, -.2 * s], bev: .06 }).rb(.29, .03, .06, LEATHER, { ...le, p: [.03 * s, -.06, 0], bev: .01 }); else u.rb(.24, .09, .25, c.trim, { ...cl, p: [0, -.12, 0], r: [0, 0, .1], bev: .03 }); } a.add(part(u));
    const f = new THREE.Group(); f.position.y = -.29; a.add(f); const l = K().rb(.19, .26, .2, blade ? skin : c.suit, { ...cl, ...(blade ? { panel: 0, ro: .7 } : {}), p: [0, -.09, 0], bev: .06 }).rb(.16, .13, .17, T || D ? 0x2a2b2c : LEATHER, { ...le, p: [0, -.29, 0], bev: .05 }).rb(.06, .08, .06, T || D ? 0x2a2b2c : LEATHER, { ...le, p: [-.07 * s, -.28, -.07], bev: .02 });
    if (T || D) l.rb(.22, .21, .23, c.armor, { ...pl, p: [.012 * s, -.12, 0], bev: .05 }).rb(.03, .12, .1, c.trim, { ...pl, p: [.115 * s, -.12, 0], bev: .01 }); else for (let i = 0; i < 3; i++) l.rb(.215, .05, .225, c.trim, { ...cl, p: [0, -.06 - i * .065, 0], r: [.06 * (i - 1), 0, .1 * (i % 2 ? 1 : -1)], bev: .02 }); f.add(part(l)); return [a, f];
  };
  // legs
  const leg = s => {
    const a = new THREE.Group(); a.position.set(.145 * s, -.06, 0); hips.add(a); const u = K().rb(.25, .47, .27, c.suit, { ...cl, p: [0, -.2, 0], bev: .08 });
    if (T || D) u.rb(.2, .27, .08, c.armor, { ...pl, p: [.02 * s, -.2, -.13], bev: .035 }).rb(.07, .25, .2, c.armor, { ...pl, p: [.125 * s, -.17, 0], bev: .03 }).rb(.27, .035, .29, LEATHER, { ...le, p: [0, -.1, 0], bev: .01 });
    else { if (!blade) u.rb(.06, .5, .33, c.armor, { ...cl, p: [.145 * s, -.2, .01], r: [0, 0, .09 * s], bev: .025 }).rb(.24, .5, .05, c.armor, { ...cl, p: [.03 * s, -.21, .165], r: [-.1, 0, 0], bev: .02 }); u.rb(.27, .035, .29, LEATHER, { ...le, p: [0, -.16, 0], bev: .01 }).rb(.08, .14, .12, LEATHER, { ...le, p: [.15 * s, -.2, -.05], bev: .02 }); } a.add(part(u));
    const f = new THREE.Group(); f.position.y = -.43; a.add(f); const boot = T || D ? 0x26282a : LEATHER, l = K().rb(.22, .42, .24, c.suit, { ...cl, p: [0, -.17, 0], bev: .07 }).rb(.25, .22, .28, boot, { ...le, p: [0, -.33, 0], bev: .06 }).rb(.265, .035, .29, 0x55483a, { ...le, p: [0, -.3, 0], bev: .01 });
    if (T || D) l.rb(.21, .17, .1, c.trim, { ...pl, p: [0, .01, -.13], bev: .045 }).rb(.22, .25, .1, c.armor, { ...pl, p: [0, -.2, -.11], bev: .04 }); else { if (s > 0) l.rb(.2, .15, .09, 0x6a6f70, { ...pl, p: [0, .01, -.13], bev: .04 }); for (let i = 0; i < 3; i++) l.rb(.245, .05, .265, c.trim, { ...cl, p: [0, -.08 - i * .06, 0], r: [.07 * (i - 1), 0, .08 * (i % 2 ? 1 : -1)], bev: .02 }); } f.add(part(l));
    const n = new THREE.Group(); n.position.y = -.39; f.add(n); const b = K().rb(.25, .15, .42, boot, { ...le, p: [0, -.03, -.07], bev: .06 }).rb(.27, .05, .45, 0x17130f, { ...le, p: [0, -.095, -.07], bev: .015 }); if (T || D) b.rb(.24, .08, .16, c.armor, { ...pl, p: [0, -.01, -.2], bev: .03 }); n.add(part(b)); return [a, f, n];
  };
  const [aR, fR] = arm(1), [aL, fL] = arm(-1), [lR, sR, nR] = leg(1), [lL, sL, nL] = leg(-1); for (const q of [hips, torso]) q.rotation.order = 'YXZ'; for (const q of [lR, lL]) q.rotation.order = 'ZXY';
  const hand = new THREE.Group(); hand.position.set(0, -.32, -.02); hand.rotation.x = -PI / 2; hand.scale.setScalar(1.2); fR.add(hand);
  const off = new THREE.Group(); off.position.y = -.32; off.rotation.x = -PI / 2; off.scale.setScalar(1.15); fL.add(off);
  g.scale.setScalar(c.scale || 1);
  return { g, mat, hips, torso, head, aR, fR, aL, fL, lR, sR, nR, lL, sL, nL, hand, off, phase: Math.random() * 6, slash: 0, aim: 0, lean: 0 };
}

// ---------- movement ----------
// Feet are placed first and the legs reach for them, so they plant instead of sliding.
// Guns are placed first too, and both hands reach for the gun.
// s: speed, fwd, side (sideways speed / 7), air, vy, aim, pitch, slash (0..1 or -1), swing, dash, kick (1 fading to 0 after a shot),
//    heavy (recoil strength), pump (0..1, shotgun slide), crouch, flinch, dead (seconds since death), bike, glide
const A1 = .43, A2 = .39, B1 = .29, B2 = .325, qH = new THREE.Quaternion(), qT = new THREE.Quaternion(), qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), qG = new THREE.Quaternion(), qR = new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2, 0, 0)), eA = new THREE.Euler(), XA = v3(1, 0, 0), mA = new THREE.Matrix4(), mB = new THREE.Matrix4();
const p1 = v3(), p2 = v3(), p3 = v3(), p4 = v3(), p5 = v3(), gp = v3(), sm = x => x * x * (3 - 2 * x);
const FORE = [-.25, -.3, -.31, -.2];
function placeFoot(o, p, duty, S, lift, run) { // one foot through one step: forward distance, height, toe angle
  if (p < duty) { const u = p / duty, h = Math.max(0, (u - .55) / .45); o.f = S * (1 - 2 * u); o.y = h * h * (.07 + run * .1); o.a = u < .22 ? (1 - u / .22) * (.32 - run * .12) : -h * (.55 + run * .35); }
  else { const u = (p - duty) / (1 - duty); o.f = -S + 2 * S * sm(u); o.y = (.07 + run * .1) * (1 - u) ** 2 + lift * Math.sin(PI * Math.pow(u, .72)); o.a = lerp(-.55 - run * .5, .32 - run * .12, Math.min(1, u * 1.25)); }
}
const fo = { f: 0, y: 0, a: 0 };
function legTo(l, shin, foot, t, toe, yaw) { // t: ankle in body space
  p1.copy(t).sub(l.parent.position).applyQuaternion(qB.copy(qH).invert()).sub(l.position); const roll = Math.atan2(p1.x, -p1.y), d = Math.hypot(p1.x, p1.y), D = clamp(Math.hypot(d, p1.z), .3, A1 + A2 - .004);
  const th = Math.atan2(-p1.z, d) + Math.acos(clamp((A1 * A1 + D * D - A2 * A2) / (2 * A1 * D), -1, 1)); l.rotation.set(th, 0, roll); shin.rotation.x = -(PI - Math.acos(clamp((A1 * A1 + A2 * A2 - D * D) / (2 * A1 * A2), -1, 1)));
  qA.copy(qH).multiply(l.quaternion).multiply(shin.quaternion).invert(); foot.quaternion.copy(qA).multiply(qB.setFromEuler(eA.set(toe, yaw, 0, 'YXZ')));
}
function armTo(arm, fore, t, pole, k) { // t: hand in chest space, pole: where the elbow points
  p1.subVectors(t, arm.position); const D = clamp(p1.length(), .14, B1 + B2 - .004); p1.normalize(); const be = PI - Math.acos(clamp((B1 * B1 + B2 * B2 - D * D) / (2 * B1 * B2), -1, 1));
  p2.copy(pole).addScaledVector(p1, -pole.dot(p1)).normalize(); p3.crossVectors(p2, p1); p4.set(0, -B1 - B2 * Math.cos(be), -B2 * Math.sin(be)).normalize(); p5.crossVectors(p4, XA);
  mA.makeBasis(p4, XA, p5).transpose(); mB.makeBasis(p1, p3, p2).multiply(mA); qA.setFromRotationMatrix(mB); arm.quaternion.slerp(qA, k); fore.rotation.set(lerp(fore.rotation.x, be, k), 0, 0);
}
export function poseFighter(r, s, dt) {
  const M = r.m || (r.m = { t: Math.random() * 9, k: 0, run: 0, lean: 0, sp: 0, hy: 0, hv: 0, yaw: 0, y0: r.g.rotation.y, air: 0, fl: 0, gx: v3(.14, 1.2, -.34), gq: new THREE.Quaternion(), dv: 0 }), sc = r.g.scale.x || 1, D = (a, b, q) => damp(a, b, q, dt), gun = r.hand.children.length > 0, side = (s.side || 0) * 7, heavy = s.heavy || 1, kick = (s.kick || 0) * heavy; M.t += dt;
  if (s.dead !== undefined) { // go limp: knees give way, arms fly up and drop
    const k = Math.min(1, dt * 7), t = s.dead, up = Math.max(0, 1 - t * 2.2); r.hips.position.y = D(r.hips.position.y, .92, 6); r.hips.rotation.set(D(r.hips.rotation.x, .12, 6), r.hips.rotation.y, D(r.hips.rotation.z, M.dv || (M.dv = Math.random() < .5 ? .22 : -.22), 6)); const F = (o, x, y, z) => { eA.set(x, y, z, 'XYZ'); o.quaternion.slerp(qA.setFromEuler(eA), k); };
    F(r.torso, .28 * up - .1, M.dv * .8, 0); F(r.head, .5, M.dv, .15); F(r.aR, .5 + up * 1.4, 0, .95); F(r.aL, .2 + up * 1.7, 0, -1.1); F(r.fR, .7, 0, 0); F(r.fL, .45, 0, 0); eA.order = 'ZXY'; r.lR.rotation.set(D(r.lR.rotation.x, .75, 6), 0, .2); r.lL.rotation.set(D(r.lL.rotation.x, .2, 6), 0, -.24); r.sR.rotation.x = D(r.sR.rotation.x, -1.15, 6); r.sL.rotation.x = D(r.sL.rotation.x, -.3, 6); F(r.nR, -.4, 0, 0); F(r.nL, -.5, 0, 0); return;
  }
  // speed, lean and the turn of the hips
  const yr = dt > 0 ? Math.atan2(Math.sin(r.g.rotation.y - M.y0), Math.cos(r.g.rotation.y - M.y0)) / dt : 0; M.y0 = r.g.rotation.y; let v = s.speed / sc; const shuffle = v < .5 && Math.abs(yr) > 1.1 && !s.air && !s.bike; if (shuffle) v = 1.1;
  const moving = v > .35 && !s.air && !s.bike ? 1 : 0; M.k = D(M.k, moving, moving ? 14 : 9); M.sp = D(M.sp, v, 9); M.lean = D(M.lean, clamp((v - M.sp) * .16, -.3, .3), 10); const run = M.run = D(M.run, clamp((v - 2.4) / 2.6, 0, 1), 8), k = M.k, mag = Math.hypot(s.fwd, side) || 1; let df = shuffle ? .2 : s.fwd / mag, ds = shuffle ? 0 : side / mag; if (v < .35) { df = 1; ds = 0; }
  const back = df < -.25 ? -1 : 1, want = -Math.atan2(ds * back, Math.max(.001, df * back)); M.yaw = D(M.yaw, clamp(want, -1.05, 1.05) * k, 9); const rest = (want - clamp(want, -1.05, 1.05));
  const L = 1.15 + Math.min(v, 7) * .33, duty = lerp(.62, .36, run), cad = v / L; if (moving) r.phase += dt * cad * PI * 2 * back; const cyc = r.phase / (PI * 2), S = Math.min(L * duty * .5, .56), pr = ((cyc % 1) + 1) % 1, pl = (pr + .5) % 1, sw = Math.sin(pr * PI * 2), two = Math.cos(pr * PI * 4 - .9);
  // a spring under the hips gives weight to landings and starts
  if (s.air) { M.air += dt; M.fall = Math.min(M.fall || 0, s.vy ?? -6); } else { if (M.air > .12) M.hv -= clamp(-(M.fall || 0) * .2, .5, 2.7); M.air = 0; M.fall = 0; } M.hv += (-M.hy * 190 - M.hv * 17) * Math.min(dt, .03); M.hy = clamp(M.hy + M.hv * Math.min(dt, .03), -.3, .1); M.fl = D(M.fl, s.flinch || 0, 22);
  const A = r.aim = D(r.aim, s.aim ? 1 : 0, s.aim ? 24 : 9), br = Math.sin(M.t * 1.7), au = Math.min(1, M.air * 7), H = r.hips, T = r.torso;
  let hy = .925 - A * .035 - run * k * .035 + M.hy - (s.crouch || 0) + br * .006 * (1 - k) - two * k * lerp(.018, .055, run); if (s.dash) hy -= .16; if (au) hy = lerp(hy, .95, au);
  H.position.set(sw * -.028 * k * (1 - run * .4), D(H.position.y, hy, 32), 0); const pitch = -(k * back * (.05 + run * .17) + M.lean + (s.dash ? .62 : 0) + (s.glide ? .35 : 0)) + M.fl * .12 + kick * .035; H.rotation.x = D(H.rotation.x, pitch, 14); H.rotation.y = M.yaw + sw * k * (.07 + run * .1) * back - A * .18 * (1 - k * .6); H.rotation.z = D(H.rotation.z, sw * k * .035 - clamp(yr * .02 + ds * .06, -.16, .16) * run * k, 14); qH.setFromEuler(H.rotation);
  // chest: turned side-on behind the gun when aiming, twisting against the hips when running
  const blade = gun ? -.42 * A - .1 * (1 - A) : 0; T.rotation.x = D(T.rotation.x, -(k * (.05 + run * .13)) * (1 - A * .5) - A * .07 + s.pitch * .55 * A + br * .012 + kick * .07 + M.fl * .28 - (s.slash >= 0 ? .12 : 0), 26); if (!(s.slash >= 0)) T.rotation.y = D(T.rotation.y, blade - H.rotation.y * (1 - (1 - A) * .25) - sw * k * (.08 + run * .1) * (1 - A * .8) + M.fl * .3 - kick * .05, 24); T.rotation.z = D(T.rotation.z, -H.rotation.z * .8 + A * .03, 14);
  // legs
  if (s.bike) { for (const [l, sh, n, x] of [[r.lR, r.sR, r.nR, 1], [r.lL, r.sL, r.nL, -1]]) { legTo(l, sh, n, p2.set(x * .34, H.position.y - .5, -.12).clone(), 0, 0); } }
  else for (const [l, sh, n, x, p] of [[r.lR, r.sR, r.nR, 1, pr], [r.lL, r.sL, r.nL, -1, pl]]) {
    placeFoot(fo, back > 0 ? p : 1 - p > .999 ? 0 : p, duty, S, lerp(.1, .36, run), run); const a = M.yaw + rest * k, wide = .15 + A * .045 * (1 - k) + .02 * (1 - k), st = x > 0 ? -.1 - A * .1 : .08 + A * .13; let f = lerp(st, fo.f, k), y = .12 + fo.y * k, toe = fo.a * k, X = x * lerp(wide, .125 - run * .03, k);
    if (au) { const up = (s.vy ?? 0) > 0; f = lerp(f, x > 0 ? (up ? .3 : .12) : (up ? -.22 : -.16), au); y = lerp(y, .12 + (x > 0 ? (up ? .38 : .2) : (up ? .16 : .06)), au); toe = lerp(toe, -.5, au); } if (s.dash) { f = x > 0 ? .3 : -.52; y = x > 0 ? .2 : .3; toe = x > 0 ? 0 : -.9; }
    const c = Math.cos(a), q = Math.sin(a), g = p2.set(c * X - q * f, y, -q * X - c * f), o = l.ft || (l.ft = g.clone()); o.lerp(g, 1 - Math.exp(-(k > .5 && !au ? 60 : 16) * dt)); legTo(l, sh, n, o, l.toe = D(l.toe || 0, toe, 26), a * (1 - A * .3) + (k < .5 ? x * -.16 : 0));
  }
  // head stays level and looks where you aim
  qT.copy(qH).multiply(T.quaternion); r.head.quaternion.slerp(qA.copy(qT).invert().multiply(qB.setFromEuler(eA.set(clamp(s.pitch, -.8, .7) * .85 - A * .1 - run * k * .06, (1 - A) * (1 - k) * Math.sin(M.t * .43) * Math.sin(M.t * .19) * .5, A * -.13, 'YXZ'))), 1 - Math.exp(-18 * dt));
  // arms
  const chest = (o, x, y, z) => o.set(x, y, z).sub(p5.copy(H.position).add(p4.set(0, .12, 0).applyQuaternion(qH))).applyQuaternion(qB.copy(qT).invert()), R = r.hand; r.aL.position.z = D(r.aL.position.z, gun ? -.07 * A : 0, 14); r.aR.position.z = kick * .05;
  if (s.slash >= 0) {
    const t = s.slash, e = t < .22 ? t / .22 : 1 - (1 - (t - .22) / .78) ** 3, go = t < .22, m = s.swing % 3;
    if (m === 0) { T.rotation.y = go ? lerp(0, -1.1, e) : lerp(-1.1, 1.05, e); r.aL.rotation.set(1.5, 0, go ? -1.3 : lerp(-1.3, 1, e)); }
    else if (m === 1) { T.rotation.y = go ? lerp(0, 1, e) : lerp(1, -1.1, e); r.aL.rotation.set(1.45, 0, go ? 1.1 : lerp(1.1, -1.4, e)); }
    else { T.rotation.y = go ? -.3 : lerp(-.3, .3, e); T.rotation.x = go ? .25 * e : lerp(.25, -.45, e); r.aL.rotation.set(go ? lerp(1.5, 3, e) : lerp(3, .35, e), 0, 0); }
    r.fL.rotation.set(.15, 0, 0); r.aR.rotation.set(D(r.aR.rotation.x, -.5, 16), 0, .35); r.fR.rotation.set(D(r.fR.rotation.x, .8, 16), 0, 0); R.quaternion.slerp(qR, .3); return;
  }
  const K = 1 - Math.exp(-30 * dt);
  if (s.glide) { eA.set(.35, 0, -1.65 + br * .05, 'XYZ'); r.aL.quaternion.slerp(qA.setFromEuler(eA), K * .5); r.fL.rotation.x = .25; if (!s.aim) { eA.set(.35, 0, 1.65 - br * .05, 'XYZ'); r.aR.quaternion.slerp(qA.setFromEuler(eA), K * .5); r.fR.rotation.x = .25; R.quaternion.slerp(qR, K); return; } }
  if (gun) {
    // where the gun is: at the shoulder, across the chest on the run, or held low and ready
    const rk = run * k, hx = lerp(.17, .13, rk) + sw * .045 * k * (.5 + rk), hyy = lerp(1.21, 1.27, rk) + two * -.03 * k + br * .008 + M.hy * .7 + au * .1, hz = lerp(-.33, -.31, rk);
    p1.set(lerp(hx, .115, A), lerp(hyy, 1.6 + M.hy * .8 + s.pitch * .1 + two * -.012 * k + br * .004 - kick * .008, A), lerp(hz, -.235 + kick * .11 + Math.max(0, s.pitch) * .06, A)); { const a = (H.rotation.x + run * k * .18) * (1 - A), y = p1.y - H.position.y, z = p1.z; p1.y = H.position.y + y * Math.cos(a) - z * Math.sin(a); p1.z = y * Math.sin(a) + z * Math.cos(a); } M.gx.lerp(p1, K); // a carried gun leans with the body
    const yaw = lerp(lerp(.55, .98, rk) + sw * .16 * k, sw * .012 * k, A), pit = lerp(lerp(-.55, .3, rk) + two * .06 * k, s.pitch + kick * .15 + two * .008 * k, A);
    M.gq.slerp(qG.setFromEuler(eA.set(pit, yaw, lerp(-.25, 0, A) - kick * .03, 'YXZ')), K); chest(gp, M.gx.x, M.gx.y, M.gx.z); qG.copy(qT).invert().multiply(M.gq);
    armTo(r.aR, r.fR, gp, p2.set(.62, -.75, .35).clone(), 1); qA.copy(r.aR.quaternion).multiply(r.fR.quaternion).invert(); R.quaternion.copy(qA.multiply(qG)); p3.set(0, -.045, .02).applyQuaternion(qG); // wrist follows the gun
    if (!s.glide) { if (s.bike) armTo(r.aL, r.fL, chest(gp, -.36, H.position.y + .22, -.62).clone(), v3(-.8, -.3, .4), K); else { const i = r.hand.children.findIndex(q => q.visible), z = (FORE[Math.max(0, i) % 4] + Math.sin(PI * clamp(s.pump || 0, 0, 1)) * .13) * 1.2; gp.add(p2.set(-.015, -.035, z).applyQuaternion(qG)); armTo(r.aL, r.fL, gp.clone(), v3(-.55, -.85, .1), A > .5 || k > .5 ? 1 : K); } }
  } else { // empty hands or a blade: big, easy arm swings, high guard up close
    const G = s.guard ? 1 : 0, am = k * (.55 + run * .55), be = .35 + run * k * .95; eA.order = 'XYZ'; const F = (o, x, y, z) => o.quaternion.slerp(qA.setFromEuler(eA.set(x, y, z, 'XYZ')), 1 - Math.exp(-20 * dt));
    F(r.aR, lerp(-sw * am + .05 + br * .02 + au * .9, 1.05, G), 0, lerp(.14 + au * .7, -.25, G)); F(r.aL, lerp(sw * am + .1 + br * .02 + au * .5, 1.25, G), 0, lerp(-.16 - au * .8, .1, G)); r.fR.rotation.x = D(r.fR.rotation.x, lerp(be, 1.5, G), 18); r.fL.rotation.x = D(r.fL.rotation.x, lerp(be * .8, .9, G), 18); R.quaternion.slerp(qR, K);
  }
}

// ---------- guns (barrel points along -z) ----------
export const GUNCOL = [0x7dffe0, 0xffb13d, 0xc58bff, 0xff5a4d];
export function makeGun(i, k = 1) {
  const K = new Kit(), c = GUNCOL[i], G = { glow: 3.5, m: 0 }, P = { panel: 9, ro: .35, m: .8 }, X = PI / 2;
  if (i === 0) K.box(.07, .13, .46, GUN, { ...P, p: [0, .03, -.12] }).box(.055, .05, .4, BONE, { ...P, p: [0, .115, -.16] }).cyl(.02, .024, .34, STEEL, { p: [0, .045, -.48], r: [X, 0, 0] }).box(.076, .02, .3, c, { ...G, p: [0, .065, -.2] }).box(.045, .17, .08, DARK, { p: [0, -.09, -.12], r: [.25, 0, 0] }).box(.05, .1, .2, GUN, { ...P, p: [0, .02, .2] }).box(.03, .05, .1, DARK, { p: [0, .165, -.08] }).cyl(.036, .03, .07, DARK, { p: [0, .045, -.63], r: [X, 0, 0] });
  if (i === 1) { K.box(.13, .15, .36, GUN, { ...P, p: [0, .03, -.06] }).box(.15, .06, .24, BONE, { ...P, p: [0, .12, -.1] }).box(.07, .12, .22, 0x5b2f1c, { m: .1, ro: .7, p: [0, -.01, .22] }); for (let a = 0; a < 6; a++) K.cyl(.02, .02, .34, STEEL, { p: [Math.cos(a * PI / 3) * .042, .04 + Math.sin(a * PI / 3) * .042, -.4], r: [X, 0, 0] }); K.ring(.07, .014, c, { ...G, p: [0, .04, -.3] }).ring(.07, .014, c, { ...G, p: [0, .04, -.5] }).cyl(.045, .045, .15, c, { ...G, glow: 1.4, p: [0, -.09, -.12], r: [0, 0, X] }); }
  if (i === 2) { K.box(.06, .11, .5, GUN, { ...P, p: [0, .02, -.05] }).box(.03, .04, 1, STEEL, { p: [.028, .055, -.7], bev: .008 }).box(.03, .04, 1, STEEL, { p: [-.028, .055, -.7], bev: .008 }).box(.018, .02, .96, c, { ...G, p: [0, .055, -.7] }).cyl(.035, .035, .26, DARK, { p: [0, .16, -.1], r: [X, 0, 0] }).cyl(.028, .028, .01, c, { ...G, p: [0, .16, -.235], r: [X, 0, 0] }).box(.045, .1, .24, BONE, { ...P, p: [0, -.01, .27] }); for (let a = 0; a < 5; a++) K.box(.1, .1, .025, BONE, { p: [0, .055, -.36 - a * .19], bev: .02 }); }
  if (i === 3) { K.box(.2, .2, .5, BONE, { ...P, p: [0, .1, -.12] }).box(.21, .06, .3, GUN, { p: [0, .1, -.05] }).box(.05, .16, .07, DARK, { p: [0, -.07, .02] }); for (const x of [-.05, .05]) for (const y of [.05, .15]) K.cyl(.036, .036, .06, DARK, { p: [x, y, -.38], r: [X, 0, 0] }).ball(.026, c, { ...G, p: [x, y, -.4] }); K.box(.02, .03, .3, c, { ...G, p: [.105, .17, -.12] }); }
  const m = K.mesh(); m.scale.setScalar(k); m.userData.muzzle = v3(0, i === 3 ? .1 : .05, [-.7, -.6, -1.2, -.44][i]); return m;
}
export function makeBlade(color = 0x7dffe0, len = 1.05) {
  return new Kit().cyl(.022, .026, .24, DARK, { p: [0, 0, .02], r: [PI / 2, 0, 0] }).box(.05, .1, .04, BONE, { p: [0, 0, -.11] })
    .box(.018, .07, len, STEEL, { m: 1, ro: .15, p: [0, .01, -.13 - len / 2], bev: .006 }).box(.01, .016, len, color, { glow: 5, m: 0, p: [0, -.034, -.13 - len / 2], bev: 0 }).mesh();
}

// ---------- heavier raider kit ----------
export function makeShield() {
  const P = { m: .7, ro: .45, panel: 3 }, K = new Kit().box(1, 1.36, .07, 0x5b5f60, { ...P, bev: .05 }).box(1.06, .1, .1, 0x7a4a2c, { ...P, p: [0, .6, -.02] }).box(1.06, .1, .1, 0x7a4a2c, { ...P, p: [0, -.6, -.02] }).box(.5, .13, .06, 0x0b1012, { m: .9, ro: .08, p: [0, .38, -.03] }).box(.7, .2, .05, 0xc9a24a, { ...P, p: [0, -.1, -.04], r: [0, 0, .5] }).box(.1, 1.1, .1, 0x44484a, { ...P, p: [-.44, 0, -.02] }).box(.1, 1.1, .1, 0x44484a, { ...P, p: [.44, 0, -.02] }).box(.44, .03, .02, 0xffb050, { glow: 3, m: 0, p: [0, .28, -.06], bev: 0 });
  for (const x of [-.4, .4]) for (const y of [-.6, .6]) K.cyl(.04, .04, .05, STEEL, { p: [x, y, -.08], r: [PI / 2, 0, 0], seg: 8 }); return K.mesh();
}
export function makeHammer() {
  const P = { m: .75, ro: .42, panel: 5 }; return new Kit().cyl(.035, .04, 1.5, 0x4a3524, { p: [0, 0, -.45], r: [PI / 2, 0, 0] }).box(.62, .36, .36, 0x4c5154, { ...P, p: [0, 0, -1.22], bev: .05 }).box(.12, .42, .42, 0x8a4a28, { ...P, p: [-.24, 0, -1.22] }).box(.12, .42, .42, 0x8a4a28, { ...P, p: [.24, 0, -1.22] }).box(.05, .3, .3, 0xff9a40, { glow: 3.4, m: 0, p: [.33, 0, -1.22], bev: 0 }).box(.05, .3, .3, 0xff9a40, { glow: 3.4, m: 0, p: [-.33, 0, -1.22], bev: 0 }).mesh();
}
export function makeTank() {
  return new Kit().cyl(.13, .13, .5, 0xc2562a, { m: .5, ro: .4, p: [-.13, .36, .42] }).cyl(.13, .13, .5, 0xc2562a, { m: .5, ro: .4, p: [.13, .36, .42] }).box(.46, .06, .1, 0x3a3d3e, { p: [0, .3, .5] }).box(.3, .05, .03, 0xffd060, { glow: 4, m: 0, p: [0, .44, .56], bev: 0 }).mesh();
}

// ---------- cape: a sheet of cloth pinned across the shoulders ----------
const CW = 7, CH = 11;
function capeTexture(color, mark) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 384; const x = c.getContext('2d'), hex = n => '#' + new THREE.Color(n).getHexString(); x.fillStyle = hex(color); x.fillRect(0, 0, 256, 384);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '255,235,200'},${Math.random() * .05})`; const v = Math.random() < .5; x.fillRect(Math.random() * 256, Math.random() * 384, v ? 1.5 : 40, v ? 60 : 1.5); }
  x.fillStyle = hex(mark); x.fillRect(12, 0, 7, 384); x.fillRect(237, 0, 7, 384); x.strokeStyle = hex(mark); x.lineWidth = 9; x.lineCap = 'round'; // three gusts of wind, the courier mark
  for (let i = 0; i < 3; i++) { const y = 150 + i * 34, w = [62, 78, 48][i]; x.beginPath(); x.moveTo(128 - w, y); x.lineTo(128 + w * .5, y); x.arc(128 + w * .5, y - 13, 13, Math.PI / 2, -Math.PI * .75, true); x.stroke(); }
  const g = x.createLinearGradient(0, 250, 0, 384); g.addColorStop(0, 'rgba(150,100,55,0)'); g.addColorStop(1, 'rgba(150,100,55,.6)'); x.fillStyle = g; x.fillRect(0, 250, 256, 134);
  x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 26; i++) { const p = i * 10.4, d = 4 + Math.random() * 17; x.beginPath(); x.moveTo(p - 6, 386); x.lineTo(p + (Math.random() - .5) * 8, 384 - d); x.lineTo(p + 7, 386); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export class Cape {
  constructor(color = 0x7a2f22, mark = 0xd9c9a4, len = 1.22) {
    const n = CW * CH; this.len = len; this.p = Array.from({ length: n }, () => v3()); this.o = this.p.map(() => v3()); this.pin = v3(); this.t = Math.random() * 9; this.acc = 0;
    const g = this.geo = new THREE.PlaneGeometry(1, 1, CW - 1, CH - 1); g.attributes.position.setUsage(THREE.DynamicDrawUsage);
    this.mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: capeTexture(color, mark), alphaTest: .5, side: THREE.DoubleSide, roughness: .92 })); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true; scene.add(this.mesh);
  }
  rest(rig, i, j, out) { const u = i / (CW - 1) * 2 - 1, k = j / (CH - 1); return rig.torso.localToWorld(out.set(u * (.37 + k * .13), .62 - Math.abs(u) * .04 - k * this.len, .2 + (1 - u * u) * .06 + k * .16 + (j ? .14 * Math.min(1, j / 2) : 0))); }
  update(rig, dt) {
    dt = Math.min(dt, .05); if (dt <= 0) return; const { p, o } = this, W = this.calm ? _z : U.wind.value, s = rig.g.scale.x;
    this.rest(rig, 3, 0, _a); _b.subVectors(_a, this.pin); const jump = _b.length(); this.pin.copy(_a);
    if (jump > 3) { for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) { const q = p[j * CW + i]; this.rest(rig, i, j, q); o[j * CW + i].copy(q); } }
    else { _b.multiplyScalar(.72); for (let i = 0; i < p.length; i++) { p[i].add(_b); o[i].add(_b); } } // most of the running is carried along, so the cloth trails gently
    _n.set(0, 0, 1).transformDirection(rig.torso.matrixWorld); this.acc += dt; let guard = 0;
    const wn = W.x * _n.x + W.z * _n.z, ax = (W.x - _n.x * wn) * .3 + _n.x * (Math.max(wn, 0) * .8 + 3), az = (W.z - _n.z * wn) * .3 + _n.z * (Math.max(wn, 0) * .8 + 3); // sideways wind only sways it, wind from the front fills it
    while (this.acc > 1 / 60 && guard++ < 4) {
      this.acc -= 1 / 60; this.t += 1 / 60; const h = 1 / 3600, T = this.t, gust = .55 + .45 * Math.sin(T * .7) * Math.sin(T * .31 + 1);
      for (let j = 1; j < CH; j++) for (let i = 0; i < CW; i++) {
        const q = p[j * CW + i], r = o[j * CW + i], k = j / (CH - 1), w = Math.sin(T * 1.9 - j * .55 + i * .5) * .5 + Math.sin(T * 1.1 + i * .8) * .5, vx = (q.x - r.x) * .972, vy = (q.y - r.y) * .972, vz = (q.z - r.z) * .972; r.copy(q);
        q.x += vx + (ax * (.45 + gust * .45) * k + _n.x * w * 3.4) * h; q.y += vy + (-8.6 + w * 1.6 * k + W.length() * .1 * gust) * h; q.z += vz + (az * (.45 + gust * .45) * k + _n.z * w * 3.4) * h;
      }
      for (let i = 0; i < CW; i++) this.rest(rig, i, 0, p[i]); const dy = this.len / (CH - 1) * s;
      for (let it = 0; it < 4; it++) {
        for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) { const n = j * CW + i; if (j) this.link(n - CW, n, dy, j === 1); if (i && j) this.link(n - 1, n, (.74 + j / (CH - 1) * .3) / (CW - 1) * s, false); }
        for (let j = 1; j < CH; j++) for (let i = 0; i < CW; i++) { const q = p[j * CW + i], d = (q.x - this.pin.x) * _n.x + (q.y - this.pin.y) * _n.y + (q.z - this.pin.z) * _n.z, m = Math.min(j, 3) * .074 * s; if (d < m) q.addScaledVector(_n, m - d); const top = this.pin.y + .04 - j * .035; if (q.y > top) q.y = top; }
      }
    }
    const P = this.geo.attributes.position; for (let i = 0; i < p.length; i++) P.setXYZ(i, p[i].x, p[i].y, p[i].z); P.needsUpdate = true; this.geo.computeVertexNormals();
  }
  link(a, b, l, pinned) { const A = this.p[a], B = this.p[b]; _a.subVectors(B, A); const d = _a.length() || 1; _a.multiplyScalar((d - l) / d); if (pinned) B.sub(_a); else { A.addScaledVector(_a, .5); B.addScaledVector(_a, -.5); } }
}
const _a = v3(), _b = v3(), _n = v3(), _z = v3();

// ---------- drone ----------
export function makeDrone(color = 0xffb060, s = 1) {
  const g = new THREE.Group(), mat = kitMaterial(), G = { glow: 1.6, m: 0 }, P = { panel: 4, ro: .5 };
  g.add(new Kit().ball(.42, 0x4e5148, { ...P, s: [1, .62, 1.15] }).box(.5, .12, .75, 0x7d7a68, { ...P, p: [0, .2, .05] }).ball(.16, color, { ...G, p: [0, -.02, -.44] }).ring(.2, .035, STEEL, { p: [0, -.02, -.42] })
    .box(1.7, .06, .16, GUN, { p: [0, .08, 0] }).box(.05, .3, .4, 0x5a5f4a, { ...P, p: [0, .38, .3], r: [-.4, 0, 0] }).box(.34, .16, .3, 0x4a4a40, { ...P, p: [0, -.24, .12] }).cyl(.05, .05, .34, 0x6b6a60, { p: [0, -.22, .4], r: [PI / 2, 0, 0] }).cyl(.008, .012, .5, STEEL, { p: [-.2, .5, .3], seg: 5 }).cyl(.04, .04, .5, DARK, { p: [.22, -.24, -.3], r: [PI / 2, 0, 0] }).cyl(.04, .04, .5, DARK, { p: [-.22, -.24, -.3], r: [PI / 2, 0, 0] })
    .ring(.34, .05, BONE, { ...P, p: [.95, .08, 0], r: [PI / 2, 0, 0] }).ring(.34, .05, BONE, { ...P, p: [-.95, .08, 0], r: [PI / 2, 0, 0] }).ring(.28, .02, color, { ...G, p: [.95, .04, 0], r: [PI / 2, 0, 0] }).ring(.28, .02, color, { ...G, p: [-.95, .04, 0], r: [PI / 2, 0, 0] }).mesh(mat));
  const rot = [1, -1].map(x => { const r = new Kit().box(.62, .015, .06, STEEL).box(.06, .015, .62, STEEL).cyl(.05, .05, .08, DARK).mesh(mat, false); r.position.set(.95 * x, .1, 0); g.add(r); return r; });
  g.scale.setScalar(s); return { g, mat, rot };
}

// ---------- gunship (nose points along -z, about 13 m long) ----------
export function makeGunship(o = {}) {
  const c = { hull: 0x343a44, plate: BONE, trim: 0xb5382a, glow: 0xff5038, ...o }, g = new THREE.Group(), mat = kitMaterial();
  const P = { panel: 1.1, ro: .38, m: .75 }, G = { glow: 3, m: 0 };
  const K = new Kit().box(2.5, 2, 8.4, c.hull, { ...P, bev: .55 }).box(1.9, 1.5, 3.4, c.hull, { ...P, p: [0, -.12, -5.2], r: [-.07, 0, 0], bev: .55 }).box(2.1, .5, 4.6, c.plate, { ...P, p: [0, .95, .6], bev: .2 })
    .box(1.45, .7, 2.1, 0x0c1418, { m: .9, ro: .06, p: [0, .62, -4.6], r: [-.24, 0, 0], bev: .3 }).box(1.5, .07, 2.15, c.plate, { p: [0, .86, -4.45], r: [-.24, 0, 0] }).box(1.3, .06, .07, c.glow, { ...G, p: [0, .06, -6.82] })
    .box(1, 1.1, 5, c.hull, { ...P, p: [0, .35, 6], r: [.1, 0, 0], bev: .3 }).box(.16, 2.5, 1.6, c.plate, { ...P, p: [.95, 1.5, 8], r: [-.45, 0, -.42] }).box(.16, 2.5, 1.6, c.plate, { ...P, p: [-.95, 1.5, 8], r: [-.45, 0, .42] })
    .box(1.7, .7, 1.8, DARK, { ...P, p: [0, -1.15, -3.7], bev: .2 }).cyl(.13, .13, 2.4, STEEL, { p: [.28, -1.35, -5.2], r: [PI / 2, 0, 0] }).cyl(.13, .13, 2.4, STEEL, { p: [-.28, -1.35, -5.2], r: [PI / 2, 0, 0] })
    .mirror(s => { })
  K.mirror(s => K.box(3.4, .3, 2.2, c.hull, { ...P, p: [2.7 * s, .35, .4], r: [0, 0, .06 * s], bev: .1 }).box(1, .06, 2.24, c.trim, { p: [2.3 * s, .53, .4], r: [0, 0, .06 * s] })
    .cyl(.42, .42, 2.2, DARK, { ...P, p: [2.4 * s, -.35, 0], r: [PI / 2, 0, 0] }).cyl(.3, .3, .06, c.glow, { ...G, glow: 1.6, p: [2.4 * s, -.35, -1.12], r: [PI / 2, 0, 0] })
    .box(.06, .5, 3.4, c.trim, { p: [1.27 * s, .2, 1.4] }).box(.05, .08, 5, c.glow, { ...G, glow: 1.5, p: [1.28 * s, -.45, .2] }).box(.12, .9, 1.8, DARK, { p: [1.22 * s, -.1, -1.1], bev: .02 }));
  g.add(K.mesh(mat));
  const pods = [1, -1].map(s => {
    const p = new THREE.Group(); p.position.set(4.9 * s, .5, .4); g.add(p);
    p.add(new Kit().ring(1.55, .3, c.plate, { ...P, r: [PI / 2, 0, 0], seg: 36 }).ring(1.3, .07, c.glow, { ...G, p: [0, -.22, 0], r: [PI / 2, 0, 0], seg: 36 }).cyl(.36, .2, 1, c.hull, { ...P }).box(2.8, .1, .22, c.hull).box(.22, .1, 2.8, c.hull).mesh(mat));
    const r = new Kit(); for (let i = 0; i < 6; i++) r.box(.95, .03, .24, STEEL, { p: [Math.cos(i * PI / 3) * .72, .2, -Math.sin(i * PI / 3) * .72], r: [.35, i * PI / 3, 0], bev: 0 }); const m = r.mesh(mat, false); p.add(m); return { p, rot: m };
  });
  return { g, mat, pods };
}

// ---------- walking siege mech ----------
export function makeMech() {
  const g = new THREE.Group(), mat = kitMaterial(), P = { panel: .42, ro: .42, m: .7 }, G = { glow: 3, m: 0 }, H = 0x3a3f48, C = 0xb3ab99, R = 0x9c3424, L = 0xff5a30;
  const body = new THREE.Group(); g.add(body);
  const K = new Kit().box(12, 4.6, 16, H, { ...P, bev: 1.3 }).box(13.4, 1.5, 11, C, { ...P, p: [0, 2.2, 1], bev: .5 }).box(9, 3, 9, H, { ...P, p: [0, 4, 2.4], bev: .8 }).box(7.6, 1, 7.6, C, { ...P, p: [0, 5.7, 2.4], bev: .3 })
    .box(6.4, 3.4, 5, C, { ...P, p: [0, .3, -9], bev: 1 }).box(5, 1.1, 1, DARK, { p: [0, .7, -11.3], bev: .2 }).box(4.4, .4, .5, L, { ...G, glow: 5, p: [0, .7, -11.7] }).box(7, 1.2, 3, H, { ...P, p: [0, -1.6, -9], bev: .4 })
    .box(12.1, .5, 6, R, { p: [0, .3, 3], bev: .1 }).box(4, .12, 14, R, { p: [0, 2.98, .9] }).cyl(1.5, 1.9, 1.4, DARK, { ...P, p: [0, 6.7, 2.4] }).cyl(.12, .2, 6, STEEL, { p: [3, 8.6, 5] }).ball(.25, L, { ...G, p: [3, 11.7, 5] }).cyl(.1, .16, 4, STEEL, { p: [-3.4, 7.8, 5.4] });
  K.mirror(s => { K.box(2.6, 2.6, 6, C, { ...P, p: [6.8 * s, 4.4, 1], bev: .4 }); for (let i = 0; i < 6; i++) K.cyl(.42, .42, .3, i % 2 ? DARK : L, { glow: i % 2 ? 0 : 1.6, m: .2, p: [(6.3 + (i % 2)) * s, 3.6 + Math.floor(i / 2) * .85, -2.05], r: [PI / 2, 0, 0] }); K.box(.5, 1, 12, L, { ...G, glow: 1.4, p: [6 * s, -.6, 0], bev: .1 }).cyl(2, 2, 2.2, DARK, { ...P, p: [6 * s, -.4, 5.6], r: [0, 0, PI / 2] }).cyl(2, 2, 2.2, DARK, { ...P, p: [6 * s, -.4, -5.6], r: [0, 0, PI / 2] }).cyl(.6, .8, 3, DARK, { p: [2.4 * s, 4, 9], r: [.7, 0, 0] }).box(1.4, .8, .8, DARK, { p: [2.2 * s, -2, -10.4] }).cyl(.2, .2, 2.6, STEEL, { p: [2.2 * s, -2, -11.8], r: [PI / 2, 0, 0] }); });
  body.add(K.mesh(mat));
  const turret = new THREE.Group(); turret.position.set(0, 7.8, 2.4); body.add(turret);
  turret.add(new Kit().box(4, 1.8, 5, H, { ...P, bev: .5 }).box(4.4, .5, 3, C, { ...P, p: [0, .9, .4] }).box(.8, .8, 9, STEEL, { ...P, p: [.7, .1, -5.6] }).box(.8, .8, 9, STEEL, { ...P, p: [-.7, .1, -5.6] }).box(.4, .3, 8.6, L, { ...G, glow: 2, p: [0, .1, -5.6] }).box(2.8, 1.2, 1, R, { p: [0, .1, -3.4] }).mesh(mat));
  const coreMat = kitMaterial(), core = new Kit().ball(1.9, 0xff7a3a, { glow: 4, m: 0, seg: 20 }).ring(2.5, .35, DARK, { r: [PI / 2, 0, 0] }).ring(2.5, .3, STEEL).mesh(coreMat); core.position.set(0, -3.2, 0); body.add(core);
  const legs = [[1, -1], [-1, -1], [1, 1], [-1, 1]].map(([x, z]) => {
    const km = kitMaterial();
    const up = new Kit().box(2, 2.6, 13, H, { ...P, p: [0, 0, 6.5], bev: .5 }).box(2.5, 1.5, 9, C, { ...P, p: [0, .9, 6], bev: .4 }).cyl(.3, .3, 10, STEEL, { p: [0, -1.5, 6.6], r: [PI / 2, 0, 0] }).mesh(mat);
    const lo = new Kit().box(1.7, 2, 14, H, { ...P, p: [0, 0, 7.5], bev: .4 }).box(2.1, 2.5, 7, C, { ...P, p: [0, -.2, 6.5], bev: .5 }).box(2.15, .3, 6, R, { p: [0, .3, 6.5] }).mesh(mat);
    const kn = new Kit().ball(1.45, L, { glow: 3, m: 0, seg: 18 }).ring(1.75, .4, STEEL, { r: [0, PI / 2, 0] }).ring(1.75, .28, DARK).mesh(km);
    const ft = new Kit().cyl(1.5, 2.6, 1.4, H, { ...P, p: [0, .6, 0], seg: 8 }).box(1.5, .7, 3, DARK, { p: [0, .35, -2.3], bev: .2 }).box(1.5, .7, 3, DARK, { p: [2, .35, 1.4], r: [0, 2.1, 0], bev: .2 }).box(1.5, .7, 3, DARK, { p: [-2, .35, 1.4], r: [0, -2.1, 0], bev: .2 }).mesh(mat);
    g.add(up, lo, kn, ft); return { x, z, up, lo, kn, ft, km, foot: v3(), from: v3(), to: v3(), t: 1, knee: v3(), broken: false };
  });
  return { g, mat, body, turret, core, coreMat, legs };
}

// ---------- sky carrier (nose along -z, about 130 m long) ----------
export function makeCarrier() {
  const g = new THREE.Group(), mat = kitMaterial(), P = { panel: .22, ro: .45, m: .65 }, G = { glow: 2.5, m: 0 }, H = 0x3b424d, C = 0xaaa596, R = 0x9c3424, L = 0xffa050;
  const K = new Kit().box(30, 12, 90, H, { ...P, bev: 3 }).box(20, 9, 34, H, { ...P, p: [0, -.5, -56], bev: 3.4 }).box(34, 2.4, 78, C, { ...P, p: [0, 6.4, 2], bev: .8 }).box(9, .3, 70, 0x23272e, { ro: .8, m: .1, panel: .3, p: [-7, 7.7, -2] }).box(.5, .35, 66, L, { ...G, p: [-11, 7.75, -2] }).box(.5, .35, 66, L, { ...G, p: [-3, 7.75, -2] })
    .box(9, 12, 16, H, { ...P, p: [10, 13, 18], bev: 1.2 }).box(11, 4, 10, C, { ...P, p: [10, 19.5, 16], bev: 1 }).box(10, .9, .4, L, { ...G, p: [10, 19.8, 10.9] }).cyl(.3, .5, 14, STEEL, { p: [12, 27, 20] }).cyl(.2, .3, 9, STEEL, { p: [8, 25, 21] }).ball(.6, 0xff4030, { ...G, glow: 5, p: [12, 34, 20] })
    .box(24, 5, 60, DARK, { ...P, p: [0, -7.5, 4], bev: 1.5 }).box(30.4, 1.2, 60, R, { p: [0, 2, 0], bev: .2 });
  for (let i = 0; i < 9; i++) K.mirror(s => K.box(.4, .5, 3, L, { ...G, glow: 1.6, p: [15.1 * s, -1.5, -34 + i * 8] }).box(1.2, 5, 1.4, H, { p: [15.6 * s, 0, -30 + i * 8], bev: .2 }));
  K.mirror(s => [-26, 28].forEach(z => K.box(14, 2.4, 7, H, { ...P, p: [20 * s, 0, z], bev: .6 }).ring(8, 1.5, C, { ...P, p: [32 * s, 0, z], r: [PI / 2, 0, 0], seg: 40 }).box(15, .6, 1, H, { p: [32 * s, 0, z] }).box(1, .6, 15, H, { p: [32 * s, 0, z] })));
  g.add(K.mesh(mat));
  const engines = [];
  for (const s of [1, -1]) for (const z of [-26, 28]) {
    const m = kitMaterial(), p = new THREE.Group(); p.position.set(32 * s, 0, z); g.add(p);
    p.add(new Kit().ball(2.7, 0xff7a3a, { glow: 3, m: 0, seg: 20, s: [1, 1.3, 1] }).ring(3.3, .4, STEEL, { r: [PI / 2, 0, 0] }).ring(6.6, .2, 0xff7a3a, { glow: 3, m: 0, r: [PI / 2, 0, 0], seg: 40 }).mesh(m));
    const r = new Kit(); for (let i = 0; i < 7; i++) r.box(4, .15, 1.3, STEEL, { p: [Math.cos(i * .8976) * 4.4, 1, -Math.sin(i * .8976) * 4.4], r: [.3, i * .8976, 0], bev: 0 }); const rot = r.mesh(mat, false); p.add(rot);
    engines.push({ p, mat: m, rot });
  }
  const turrets = [[8, 8.4, -28], [-14, 8.4, 10], [12, 8.4, -8], [-14, 8.4, -28], [0, -10.4, -10], [0, -10.4, 22]].map(q => {
    const m = kitMaterial(), t = new THREE.Group(); t.position.set(...q); g.add(t); const u = q[1] > 0 ? 1 : -1;
    t.add(new Kit().cyl(1.5, 1.8, .8, DARK).box(2.2, 1.6, 2.6, C, { panel: .8, p: [0, 1 * u, 0], bev: .4 }).cyl(.2, .2, 4, STEEL, { p: [.5, 1.1 * u, -2.6], r: [PI / 2, 0, 0] }).cyl(.2, .2, 4, STEEL, { p: [-.5, 1.1 * u, -2.6], r: [PI / 2, 0, 0] }).box(.8, .4, .2, 0xff4030, { glow: 5, m: 0, p: [0, 1.4 * u, -1.35] }).mesh(m)); return { p: t, mat: m };
  });
  const coreMat = kitMaterial(), core = new Kit().ball(3, 0xff7a3a, { glow: 4, m: 0, seg: 22 }).ring(4, .5, STEEL, { r: [PI / 2, 0, 0], seg: 36 }).ring(4, .5, DARK, { seg: 36 }).mesh(coreMat); core.position.set(-7, 12, 34); g.add(core);
  g.add(new Kit().cyl(2.4, 3.2, 3, H, { ...P, p: [-7, 8.6, 34] }).mesh(mat));
  const shield = new THREE.Mesh(new THREE.IcosahedronGeometry(6, 3), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: U.time, uHit: { value: 0 } }, vertexShader: 'varying vec3 vN,vV,vP;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec3 vN,vV,vP;uniform float uT,uHit;void main(){float f=pow(max(1.-abs(dot(vN,vV)),0.),2.);float b=smoothstep(.9,1.,sin(vP.y*5.-uT*4.));gl_FragColor=vec4(vec3(.4,.9,1.)*(f*1.4+b*.25+uHit),1.);}' }));
  shield.position.copy(core.position); g.add(shield);
  return { g, mat, engines, turrets, core, coreMat, shield };
}

// ---------- train car ----------
export function makeCar(engine) {
  const P = { panel: .55, ro: .45, m: .7 }, K = new Kit(), H = 0x3a424d, C = 0xa79f8e, L = 0x7dffe0;
  K.box(8, 4.4, 26, H, { ...P, p: [0, -2.4, 0], bev: .5 }).box(7.4, .5, 25, C, { ...P, p: [0, -.25, 0], bev: .12 }).box(1.1, .1, 24, 0x9c3424, { p: [0, .02, 0], bev: 0, panel: .5, ro: .7 }).box(6.6, 1.6, 22, DARK, { p: [0, -5.1, 0] });
  K.mirror(s => { K.box(.16, .5, 24.6, STEEL, { p: [3.62 * s, .1, 0], bev: .04 }).box(.08, .1, 24, L, { glow: 2, m: 0, p: [4.02 * s, -.9, 0], bev: 0 }); for (let i = 0; i < 5; i++) K.box(.12, 1.3, 2.8, i % 2 ? 0xffd9a0 : 0x10181c, { glow: i % 2 ? .9 : 0, m: .8, ro: .1, p: [4 * s, -2.2, -9.4 + i * 4.7], bev: .03 }).cyl(.95, .95, .5, DARK, { p: [3.2 * s, -6, -10 + i * 5], r: [0, 0, PI / 2] }); });
  for (let i = -1; i < 2; i++) K.box(2.2, .22, 2.4, GUN, { ...P, p: [i % 2 ? 1.8 : -1.8, .06, i * 7] });
  if (engine) K.box(7.4, 3, 7, C, { ...P, p: [0, -1, -15], r: [.32, 0, 0], bev: 1 }).box(6, .5, .4, 0xfff0d0, { glow: 6, m: 0, p: [0, -2.9, -18.2] });
  return K.mesh();
}
// ---------- crawler: a walking base you can stand on, drive and raid ----------
// Local space: nose along -z, y = 0 is the deck floor.
export const KINDS = {
  jackal: { name: 'Jackal', w: 8, l: 13, hp: 1200, max: 13, turn: .62, hold: 8, H: 8, A: 7, B: 8.6, legs: 4, sp: 5.4 },
  drover: { name: 'Drover', w: 10, l: 18, hp: 1900, max: 10.5, turn: .46, hold: 14, H: 9, A: 7.8, B: 9.6, legs: 4, sp: 6.4 },
  monolith: { name: 'Monolith', w: 12.5, l: 25, hp: 3000, max: 8.2, turn: .34, hold: 24, H: 10, A: 8.6, B: 10.8, legs: 6, sp: 7.2 }
};
export function makeCrawler(kind, paint = 0xb5382a, gun = 'coil', glow = 0x7dffe0, scrap = false) {
  const k = KINDS[kind], { w, l } = k, g = new THREE.Group(), mat = kitMaterial(), P = { panel: .62, ro: .42, m: .7 }, H = 0x343a44, C = 0xb3ab99, L = { glow: 2.4, m: 0 }, K = new Kit(), X = PI / 2, boxes = [];
  const solid = (x, y, z, a, h, d, c, o = {}) => { K.box(a, h, d, c, { ...P, p: [x, y + h / 2, z], ...o }); boxes.push({ min: v3(x - a / 2, y, z - d / 2), max: v3(x + a / 2, y + h, z + d / 2) }); };
  boxes.push({ min: v3(-w / 2, -3, -l / 2), max: v3(w / 2, 0, l / 2) });
  K.box(w, 1, l, 0x454b55, { ...P, panel: .9, p: [0, -.5, 0], bev: .15 }).box(w * .82, 2, l * .86, H, { ...P, p: [0, -1.9, 0], bev: .5 }).box(w * .5, 1.2, l * .5, DARK, { ...P, p: [0, -3.2, 0], bev: .35 })
    .box(w * .6, 1.5, 2.4, C, { ...P, p: [0, -1.6, -l / 2 - .7], r: [.35, 0, 0], bev: .4 }).box(w * .46, .2, .2, 0xfff0d0, { glow: 5, m: 0, p: [0, -1.5, -l / 2 - 1.95] });
  K.mirror(s => {
    K.box(.12, .16, l - .4, glow, { ...L, p: [s * (w / 2 + .03), -.55, 0], bev: 0 }).box(.22, 1.1, l * .5, paint, { ...P, p: [s * (w * .41 + .1), -1.9, 0], bev: .06 });
    for (let i = 0; i < 5; i++) K.cyl(.05, .05, 1, STEEL, { p: [s * (w / 2 - .15), .5, (i / 4 - .5) * (l - .6)], seg: 6 });
    for (const y of [.55, 1]) K.cyl(.04, .04, l - .6, STEEL, { p: [s * (w / 2 - .15), y, 0], r: [X, 0, 0], seg: 6 });
    boxes.push({ min: v3(s * (w / 2 - .15) - .12, 0, -l / 2), max: v3(s * (w / 2 - .15) + .12, 1, l * (s > 0 ? .5 : .1)) });
    for (let i = 0; i < 3; i++) K.box(.5, .8, 1.5, i % 2 ? paint : C, { ...P, p: [s * (w / 2 + .25), -1.7, (i - 1) * l * .27], bev: .1 });
  });
  // hab block with the helm in front, reactor at the stern, stacked containers
  const cz = l * .16, cw = w * .52, cd = l * .24; solid(0, 0, cz, cw, 2.7, cd, C, { bev: .3 }); K.box(cw + .5, .3, cd + .6, paint, { ...P, p: [0, 2.8, cz], bev: .1 }).box(cw * .8, .8, .12, 0x0d1a1e, { m: .9, ro: .06, p: [0, 1.8, cz - cd / 2 - .05] }).box(cw * .8, .08, .14, glow, { ...L, p: [0, 1.32, cz - cd / 2 - .06], bev: 0 });
  for (let i = 0; i < 3; i++) K.mirror(s => { // cabin windows: frame, glass with the lamp light low down, blinds, a cross bar
    const x = s * (cw / 2 + .02), z = cz + (i - 1) * cd * .28, G1 = { m: .2, ro: .1, bev: 0 }; K.box(.12, .92, 1.02, DARK, { m: .6, ro: .5, p: [x - s * .02, 1.7, z], bev: .03 }).box(.1, .3, .8, 0xffb060, { ...G1, glow: .5, p: [x + s * .02, 1.5, z], bev: 0 }).box(.1, .2, .8, 0xe08a48, { ...G1, glow: .24, p: [x + s * .02, 1.75, z] }).box(.1, .2, .8, 0x6a4630, { ...G1, glow: .12, p: [x + s * .02, 1.95, z] });
    K.box(.14, .72, .05, DARK, { m: .6, ro: .5, p: [x + s * .02, 1.7, z], bev: 0 }).box(.14, .04, .8, DARK, { m: .6, ro: .5, p: [x + s * .02, 1.66, z], bev: 0 }).box(.22, .07, 1.12, paint, { ...P, panel: 0, p: [x + s * .06, 2.2, z], bev: .02 }); });
  solid(0, 0, cz - cd / 2 - 1.5, 1.1, .95, .5, DARK); K.box(1, .06, .42, glow, { ...L, p: [0, 1, cz - cd / 2 - 1.5], r: [.3, 0, 0], bev: 0 }); // helm
  solid(-w * .32, 0, -l * .175, w * .2, 1.5, l * .15, 0x7a4a34); if (kind !== 'jackal') { solid(w * .31, 0, l * .36, w * .22, 2.3, l * .15, 0x50606a); solid(w * .3, 0, -l * .22, w * .18, 1.1, l * .1, 0x8d8675); }
  const rz = l * .39; K.cyl(1, 1.25, .5, DARK, { p: [0, .25, rz] }).cyl(.95, .95, .3, STEEL, { p: [0, 2.5, rz] }); boxes.push({ min: v3(-1, 0, rz - 1), max: v3(1, 2.4, rz + 1) }); for (let i = 0; i < 4; i++) K.cyl(.08, .08, 2.1, STEEL, { p: [Math.cos(i * X + .8) * .95, 1.45, rz + Math.sin(i * X + .8) * .95], seg: 6 });
  K.cyl(.06, .1, 7, STEEL, { p: [cw * .36, 6, cz + cd * .3], seg: 6 }).ball(.16, 0xff4030, { glow: 6, m: 0, p: [cw * .36, 9.6, cz + cd * .3] }).cyl(.05, .07, 4.4, STEEL, { p: [-cw * .3, 5, cz + cd * .3], seg: 6 }).ring(.7, .07, C, { p: [-cw * .3, 7, cz + cd * .2], r: [.5, 0, 0] });
  K.cyl(1.2, 1.5, .9, DARK, { ...P, p: [0, .45, -l * .36] }); boxes.push({ min: v3(-1.2, 0, -l * .36 - 1.2), max: v3(1.2, 1, -l * .36 + 1.2) });
  if (scrap) {
    const rs = [0x6b4a34, 0x5a5f58, 0x7a6a4e, 0x4a4f55, 0x7d5a3a];
    for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, z = (Math.random() - .5) * l * .84; K.box(.12, .7 + Math.random() * .9, 1 + Math.random() * 1.8, any(rs), { ...P, panel: 1.4, ro: .7, p: [s * (w * .41 + .2 + Math.random() * .08), -1.4 - Math.random() * 1, z], r: [0, 0, s * (Math.random() - .3) * .16 ], bev: .03 }); }
    for (let i = 0; i < 6; i++) K.box(.1, .9 + Math.random() * .5, 1.1 + Math.random(), any(rs), { ...P, panel: 1.6, ro: .7, p: [(i % 2 ? 1 : -1) * (w / 2 - .05), .55, (i / 5 - .5) * l * .8], r: [(Math.random() - .5) * .12, 0, 0], bev: .02 });
    for (let i = 0; i < 5; i++) K.cyl(.32, .32, .95, any([0x5b4632, 0x4a5a5c, 0x6e5a34]), { ...P, panel: 1, ro: .6, p: [-w * .34 + (i % 3) * .68, .48, l * .32 + Math.floor(i / 3) * .7] }).cyl(.34, .34, .05, STEEL, { p: [-w * .34 + (i % 3) * .68, .7, l * .32 + Math.floor(i / 3) * .7] });
    const tarp = { m: 0, ro: .95, panel: -1.6 }, tc = any([0x8a7450, 0x6f6a4e, 0x7a5a42]); K.box(w * .62, .06, l * .26, tc, { ...tarp, p: [0, 2.75, -l * .1], r: [.16, 0, .04], bev: .02 }).box(w * .3, .05, l * .2, any([0x5d6a5c, 0x8a5b3c]), { ...tarp, p: [w * .22, 2.45, -l * .13], r: [.2, .1, -.22], bev: .02 }); for (const a of [-1, 1]) K.cyl(.05, .06, 2.5, 0x4a3a2a, { m: 0, ro: .9, p: [a * w * .29, 1.25, -l * .215], seg: 6 });
    for (let i = 0; i < 7; i++) K.box(.5 + Math.random() * .5, .35 + Math.random() * .25, .5, any([0x7a6848, 0x5a5240, 0x4a4438]), { ...tarp, p: [(Math.random() - .5) * cw, 3.15, cz + (Math.random() - .5) * cd], r: [0, Math.random() * 3, 0], bev: .14 });
    for (let i = 0; i < 9; i++) K.ball(.07, 0xffd9a0, { glow: 2.4, m: 0, p: [-w * .29 + i * w * .0725, 2.45 - Math.sin(i / 8 * PI) * .3, -l * .22], seg: 8 });
    for (const a of [-1, 1]) { K.cyl(.5, .5, .3, 0x1c1a18, { m: 0, ro: .95, p: [a * (w / 2 + .3), -.7, l * .3], r: [0, 0, X] }); for (let i = 0; i < 4; i++) K.cyl(.035, .035, 1.6 + Math.random(), 0x1c1a18, { m: 0, ro: .8, p: [a * (w * .36), -3.2, (i - 1.5) * l * .2], r: [Math.random() * .3, 0, Math.random() * .3], seg: 5 }); }
  }
  g.add(K.mesh(mat));
  const rm = kitMaterial(), core = new Kit().cyl(.7, .7, 1.9, glow === 0x7dffe0 ? glow : 0xffa85a, { glow: .4, m: 0 }).ring(.72, .07, DARK, { r: [PI / 2, 0, 0], p: [0, .45, 0] }).ring(.72, .07, DARK, { r: [PI / 2, 0, 0], p: [0, -.45, 0] }).ring(.72, .07, DARK, { r: [PI / 2, 0, 0] }).mesh(rm, false); core.position.set(0, 1.45, rz); g.add(core);
  const turret = new THREE.Group(); turret.position.set(0, 1.7, -l * .36); g.add(turret); const barrel = new THREE.Group(); turret.add(barrel); const tk = new Kit().box(2.2, 1.2, 2.4, C, { ...P, bev: .3 }).box(2.3, .22, 1.4, paint, { p: [0, .62, .2] }); turret.add(tk.mesh(mat));
  const bk = new Kit(); if (gun === 'coil') { bk.mirror(s => bk.box(.2, .42, 4.6, STEEL, { p: [s * .22, 0, -3], bev: .05 })).box(.16, .14, 4.4, glow, { ...L, p: [0, 0, -3], bev: 0 }); for (let i = 0; i < 5; i++) bk.box(.8, .7, .22, DARK, { p: [0, 0, -1.6 - i * .85] }); }
  else if (gun === 'rack') { bk.box(2.1, 1.3, 1.9, C, { ...P, p: [0, .2, -1.9], bev: .15 }); for (let i = 0; i < 6; i++) bk.cyl(.24, .24, .1, DARK, { p: [(i % 3 - 1) * .62, .5 - Math.floor(i / 3) * .6, -2.86], r: [X, 0, 0] }).ball(.15, 0xff5a4d, { ...L, p: [(i % 3 - 1) * .62, .5 - Math.floor(i / 3) * .6, -2.88] }); }
  else { bk.cyl(.35, .55, 2.6, DARK, { p: [0, 0, -2.2], r: [X, 0, 0] }); for (let i = 0; i < 4; i++) bk.ring(.75 - i * .1, .08, 0xc58bff, { ...L, p: [0, 0, -1.7 - i * .6] }); bk.ball(.26, 0xe0c0ff, { glow: 5, m: 0, p: [0, 0, -3.7] }); }
  barrel.add(bk.mesh(mat));
  const side = new THREE.Group(); side.position.set(w * .5 - .9, 1.35, -l * .02); g.add(side); side.add(new Kit().box(.5, .5, 1, C, { ...P }).cyl(.07, .07, 1.7, STEEL, { p: [.12, 0, -1.1], r: [X, 0, 0] }).cyl(.07, .07, 1.7, STEEL, { p: [-.12, 0, -1.1], r: [X, 0, 0] }).box(.52, .1, .5, glow, { ...L, p: [0, .2, 0] }).mesh(mat)); g.add(new Kit().cyl(.1, .22, 1.3, DARK, { p: [w * .5 - .9, .6, -l * .02] }).mesh(mat));
  const n = k.legs / 2, legs = []; for (let i = 0; i < n; i++) for (const x of [1, -1]) {
    const z = n === 2 ? (i ? 1 : -1) : i - 1;
    const up = new Kit().box(1, 1.3, k.A, H, { ...P, p: [0, 0, k.A / 2], bev: .25 }).box(1.25, .7, k.A * .7, C, { ...P, p: [0, .45, k.A * .45], bev: .2 }).ball(.8, DARK, { p: [0, 0, 0] }).mesh(mat);
    const lo = new Kit().box(.8, 1, k.B * .98, H, { ...P, p: [0, 0, k.B * .5], bev: .2 }).ball(.62, STEEL, { p: [0, 0, k.B * .99] }).box(1.05, 1.2, k.B * .45, paint, { ...P, p: [0, -.08, k.B * .4], bev: .25 }).ball(.85, STEEL).ring(.75, .12, glow, { ...L, r: [0, X, 0] }).mesh(mat);
    const ft = new Kit().cyl(.7, 1.35, .8, H, { ...P, p: [0, .4, 0], seg: 8 }).box(.8, .4, 1.6, DARK, { p: [0, .2, -1.2] }).box(.8, .4, 1.6, DARK, { p: [1, .2, .7], r: [0, 2.1, 0] }).box(.8, .4, 1.6, DARK, { p: [-1, .2, .7], r: [0, -2.1, 0] }).mesh(mat);
    legs.push({ x, z, i: legs.length, up, lo, ft, foot: v3(), from: v3(), to: v3(), t: 1 });
  }
  const st = { helm: v3(0, 0, cz - cd / 2 - .75), gun: v3(w * .5 - 1.9, 0, l * .03), core: v3(0, 0, rz - 1.7), land: v3(-w / 2 + 1.3, 0, l * .06) };
  return { g, mat, k, boxes, core, rm, turret, barrel, side, legs, st, mast: v3(-cw * .3, 7, cz + cd * .3) };
}
// ---------- hover bike and loot ----------
export function makeBike(paint = 0xb5382a) {
  const X = PI / 2, P = { panel: 2.2, ro: .35, m: .75 }, G = { glow: 3, m: 0 };
  return new Kit().box(.5, .4, 2.3, GUN, { ...P, p: [0, .55, 0], bev: .14 }).box(.42, .3, 1.1, paint, { ...P, p: [0, .8, -.55], r: [.18, 0, 0], bev: .12 }).box(.36, .14, .8, 0x2a1c14, { ro: .9, m: 0, p: [0, .84, .45] }).box(1, .06, .08, STEEL, { p: [0, 1.12, -.55] })
    .ring(.42, .13, BONE, { ...P, p: [0, .42, -1.35], r: [X, 0, 0] }).ring(.34, .05, 0x7dffe0, { ...G, p: [0, .36, -1.35], r: [X, 0, 0] }).ring(.48, .15, BONE, { ...P, p: [0, .42, 1.25], r: [X, 0, 0] }).ring(.38, .05, 0x7dffe0, { ...G, p: [0, .36, 1.25], r: [X, 0, 0] }).box(.3, .1, .06, 0xfff0d0, { glow: 6, m: 0, p: [0, .78, -1.13] }).mesh();
}
export function makeCrate(rare) {
  const c = rare ? 0xffb84a : 0x7dffe0; return new Kit().box(1.05, .7, .75, rare ? 0x6a4a28 : 0x3d4650, { panel: 2.4, p: [0, .38, 0], bev: .08 }).box(1.09, .07, .79, c, { glow: 3, m: 0, p: [0, .5, 0], bev: 0 }).box(.2, .24, .8, c, { glow: 1.6, m: 0, p: [0, .34, 0], bev: 0 }).mesh();
}
export { DARK, STEEL, GUN, BONE };

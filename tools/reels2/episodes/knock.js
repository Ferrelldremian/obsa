// Something knocks. It has Sam's voice.
export default S => {
  const { put, cam, fx, lerp, ease, out, clamp, burst, track, group } = S; let me, sam, real, dr; const Z = -13;
  const kn = d => [1.0, 1.35, 1.7].some(q => d > q && d < q + .1) ? 1 : 0;
  return { build() {
    S.seed(44); S.hall({ w: 13, l: 60, h: 12, pillars: 5, power: 40, wall: 0x50586a }); dr = S.door(Z, 7, 9); S.box(20, 14, .6, S.stone(0x50586a, 5, 8, 2, 1.6), -13.6, 6, Z); S.box(20, 14, .6, S.stone(0x50586a, 5, 8, 2, 1.6), 13.6, 6, Z); S.box(8, 4, .6, S.stone(0x50586a, 5, 4, 1, .6), 0, 11.6, Z); me = S.actor("fighter", { cape: 0 }); sam = S.actor("rogue", { hat: "hair", hair: 0xd8a83a, skin: 0xf0c49a }); real = S.actor("rogue", { hat: "hair", hair: 0xd8a83a, skin: 0xf0c49a });
    S.box(6, .5, .5, S.stone(0x5e3a1e, 1, 2, 2, 1), 0, 4.6, Z + .6);
  }, shots: [
    { at: "rule", mood: "night", go(k, d) { fx.torch = .55; const h = [.55, .85].some(q => d > q && d < q + .1); dr.g.position.x = h ? .06 : 0; cam(0, 4.6, lerp(3, -1.5, ease(k)), 0, 4.8, Z, { fov: 46, pull: 1, shake: h ? .07 : 0 }); burst(d - .55, 0, 8.6, Z + .7, 0x8a8a90, 16, 2, .8, { k: .5, g: 9 }); } },
    { at: "rule", dt: 1.25, mood: "fire", go(k, d) { fx.torch = .5; put(me, -1.7, -8, Math.PI - .5, "sneak", "fear"); put(sam, 1.8, -7.4, Math.PI + .4, "idle", "calm", { noTool: 1 }); cam(-.6, 5, -1, 0, 4.2, -10, { fov: 44, pull: 1.15 }); } },
    { at: "three", mood: "night", go(k, d) { fx.torch = .4; const h = kn(d); dr.g.position.x = h ? .1 : 0; cam(lerp(.6, 0, k), 4.4, lerp(-3.6, -6.4, ease(k)), 0, 4.6, Z, { fov: 42, pull: 1, shake: h ? .13 : 0 }); [1, 1.35, 1.7].forEach(q => burst(d - q, 0, 5, Z + .8, 0x9a9aa2, 14, 3, .7, { k: .6, g: 10 })); if (h) fx.ca = 1.6; } },
    { at: "letme", mood: "cold", go(k, d) { fx.torch = .25; put(me, 0, Z + 4.6, 0, "idle", "shock", { look: .35 }); cam(-.9, 4.9, Z + 11, 0, 4.7, Z + 4, { fov: 36, focus: 9 }); } },
    { at: "sam", mood: "fire", go(k, d) { fx.torch = .4; put(me, 0, 0, .3, "talk", "happy2", { talk: "sam", noTool: 1 }); cam(1.2, 5, 6.4 - k * .4, 0, 4.7, 0, { fov: 36 }); } },
    { at: "but", mood: "night", go(k, d) { fx.torch = .3; const q = ease((d - .4) * 1.1); put(me, -1.6, 0, .1, "idle", d > 1.1 ? "shock" : "calm", { noTool: 1, look: lerp(0, .75, clamp((d - .9) * 3)) }); put(sam, 1.9, -.5, -.05, "idle", "calm", { noTool: 1, look: 0, nod: .06 }); cam(lerp(-1.7, .2, q), 4.9, lerp(5.6, 8.4, q), lerp(-1.6, .2, q), 4.7, 0, { fov: 38 }); if (d > 1.2) fx.ca = 1.2; } },
    { at: "quiet", mood: "cold", go(k, d) { fx.torch = .2; put(me, -1.5, Z + 6, Math.PI, "cower"); put(sam, 1.7, Z + 6, Math.PI, "idle", "", { noTool: 1 }); cam(.2, 5.6, Z + 16, 0, 4, Z + 3, { fov: 44, pull: 1.15 }); } },
    { at: "why", mood: "night", go(k, d) { fx.torch = .15; fx.key = .8; put(sam, 0, 0, lerp(.9, 0, ease(d * 1.1)), "idle", "calm", { noTool: 1, talk: d > .85 ? "open" : "" }); cam(0, 4.9, lerp(6.4, 5.2, k), 0, 4.8, 0, { fov: 36, side: -1 }); } },
    { at: "smile", mood: "red", go(k, d) { fx.torch = .02; fx.key = lerp(.9, .45, k); put(sam, 0, 0, 0, "idle", "smirk", { noTool: 1, nod: .16 + k * .06, look: 0, rz: .0 }); sam.head.rotation.z = lerp(0, .32, ease(d * 1.3)); fx.ca = 1 + k * 1.5; cam(0, 4.8, lerp(5, 3.9, ease(k)), 0, 4.8, 0, { fov: 36 }); } },
    { at: "real", mood: "cold", go(k, d) { fx.torch = 0; put(real, .3, Z - 2, Math.PI, "sit", "sad", { noTool: 1, y: -.6, nod: .22, armL: -.75 + (Math.sin(d * 9) > .7 ? .2 : 0) }); for (const s of [-1, 1]) burst((d * .9 + (s + 1) * .3) % 1, .3 + s * .38, 3.5, Z - 2.9, 0x9fd8ff, 2, .5, 1, { k: 1.6, g: 7, size: .15 }); fx.fill = 24; cam(-.8, 3.2, Z - 9.4 + k * .8, .2, 2.7, Z - 2, { fov: 40, pull: 1 }); } },
    { at: "locked", mood: "red", go(k, d) { const b = d > 1.35; fx.torch = .02; fx.key = b ? .9 : .6; put(me, lerp(0, -.6, k), 1.5, 0, "cower", "shock", { noTool: 1 }); put(sam, 2, lerp(-6, -.9, ease(d / 1.9)), 0, "idle", b ? "laugh" : "smirk", { noTool: 1, y: 0 }); sam.head.rotation.z = .32; cam(.1, 4.6, lerp(9.4, 7, ease(k)), 0, 4.6, .6, { fov: 38, shake: b ? .05 : 0, focus: 11 }); fx.ca = 1 + k * 2; if (b) fx.dark = clamp((d - 2.05) * 3) * .75; } },
  ] };
};

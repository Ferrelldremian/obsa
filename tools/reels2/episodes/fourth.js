// "We went in with three. So why are there four of us?"
export default S => {
  const { put, cam, fx, lerp, ease, out, clamp, burst, words } = S; let me, rg, wz, hu, po, lamps;
  return { build() {
    S.seed(31); S.hall({ w: 13, l: 76, h: 12, pillars: 8, power: 46 }); me = S.actor("fighter"); rg = S.actor("ranger"); wz = S.actor("wizard", { beard: undefined, hat: "hair", hair: 0x6a2c1a, skin: 0xf0c49a }); hu = S.actor("hunter"); po = S.track(S.portal(0, 5, -33, 0x38d6ff, 4));
  }, shots: [
    { at: "three", mood: "fire", go(k, d, t) { [rg, me, wz].forEach((c, i) => put(c, -2.9 + i * 2.9, 6 - d * 2.2, Math.PI, "walk", "calm")); cam(0, 4.6 - k * .4, 14.5 - d * 2.2, 0, 3.4, 0, { fov: 46 }); } },
    { at: "four", go(k, d, t) { const m = 1.3 * ease(d * 1.2); [rg, me, wz].forEach((c, i) => put(c, -2.9 + i * 2.9 - m, 3 - d * 2, Math.PI, "walk")); if (d > .3) put(hu, 4.5, 4.6 - d * 2, Math.PI, "walk", "", { noTool: 1 }); cam(.3, 5.4, 14.5 - d, .2, 3.6, -1, { fov: lerp(46, 50, out(k)), shake: d > .5 && d < .8 ? .07 : 0 }); if (d > .5) fx.ca = 1.6; } },
    { at: "light", mood: "night", whip: 1, go(k, d) { fx.torch = d < .6 ? 1 : d < 1.2 ? .55 : d < 1.8 ? .2 : .02; put(rg, -2.4, -6, .3, "sneak", "fear", { look: .5 }); put(me, 0, -8, 0, "guard", "shock"); put(wz, 2.6, -6.6, -.3, "cast", "fear"); cam(lerp(-1.5, 1, k), 3.4, 3.5 - k * 2.2, .2, 4.4, -8, { fov: 42, side: -1 }); } },
    { at: "count", mood: "fire", go(k, d) { fx.torch = .35; put(me, 0, 0, .15, "talk", "angry", { talk: "count" }); cam(1.6, 5.1, 6.4 - k * .6, 0, 4.7, 0, { fov: 36 }); } },
    { at: "one", mood: "night", go(k, d) { put(rg, 0, 0, -.25, "guard", "fear", { talk: "one" }); cam(-1.8, 5, 5.4 - k * .4, 0, 4.8, 0, { fov: 36, side: -1 }); } },
    { at: "two", mood: "night", go(k, d) { put(wz, 0, 0, .2, "cast", "fear", { talk: "two" }); cam(1.7, 5, 5.3 - k * .4, 0, 4.8, 0, { fov: 36 }); } },
    { at: "me3", mood: "fire", go(k, d) { fx.torch = .3; put(me, 0, 0, 0, "idle", d > 1 ? "side" : "calm", { talk: "me3" }); cam(0, 5, lerp(5.6, 4.3, ease(k)), 0, 4.9, 0, { fov: 36 }); } },
    { at: "voice4", dt: -.4, mood: "red", go(k, d) { fx.torch = 0; fx.key = .55; fx.exp = .95; put(me, -.9, 1.4, 0, "idle", "shock", { nod: 0 }); put(hu, 1.7, -2.6, -.12, "idle", "", { noTool: 1 }); fx.dust = 1; cam(-.3, 5, lerp(8.4, 6.9, ease(k)), .6, 5.6, 0, { fov: 40, focus: lerp(6, 10, ease(k * 2)) }); fx.ca = 1.2; } },
    { at: "nobody", mood: "red", go(k, d) { fx.torch = .04; fx.key = .6; [rg, me, wz].forEach((c, i) => put(c, -2.9 + i * 2.9, 1 + (i === 1 ? .6 : 0), 0, "idle", ["fear", "shock", "fear"][i], { look: 0 })); put(hu, .1, -4.4, 0, "idle", "", { noTool: 1 }); cam(0, 4.3, lerp(13.5, 11.4, k), 0, 4.8, 0, { fov: 42 }); } },
    { at: "run", mood: "night", go(k, d) { put(rg, .4, 0, .2, "cower", d > 1.5 ? "shock" : "fear", { talk: "run" }); cam(1.2, 4.7, lerp(5, 4, k), .4, 4.4, 0, { fov: 36, side: -1 }); } },
    { at: "run", dt: 1.62, mood: "red", hit: 1, go(k, d) { fx.torch = 0; put(hu, 0, -1, 0, "raise", "", {}); burst(d, 0, 5, 1, 0xff3010, 40, 12, .7); cam(0, 2.6, 9 - d, 0, 6.2, 0, { fov: 48, shake: .18 * (1 - k) }); fx.ca = 2.4; } },
    { at: "portal", mood: "cyan", whip: 1, go(k, d, t) { const z = lerp(-9, 6, k); [rg, me, wz].forEach((c, i) => put(c, -2.7 + i * 2.7, z + (i === 1 ? 1.4 : 0), 0, "run", i === 1 ? "shock" : "fear")); put(hu, 0, z - 6.5, 0, "run", ""); cam(1.4, 3.4, z + 11, 0, 4.6, z - 2, { fov: 46, shake: .05, roll: -.04, pull: 1.25 }); } },
    { at: "jump", mood: "cyan", go(k, d, t) { po.tick(t); po.g.position.z = -14; const q = clamp(d / 1.05); [rg, me].forEach((c, i) => put(c, -1.6 + i * 3.2, lerp(-4, -13.6, ease(q)), Math.PI, "run", "shock", { y: Math.sin(q * 3.14) * 2.2 + q * 1.4 })); if (q >= 1) { rg.g.visible = me.g.visible = false; } burst(d - 1, 0, 5, -13, 0x7fe6ff, 60, 11, 1, { g: 4 }); fx.flash = clamp(1 - Math.abs(d - 1.05) * 4) * .7; fx.flashc = 0xbff2ff; cam(2.6, 3.6, 4 - d * 2, 0, 5, -14, { fov: 46 }); } },
    { at: "jump", dt: 1.5, mood: "warm", go(k, d) { put(me, -1.5, 0, .12, "idle", "laugh", { armR: -.5, noTool: 1 }); put(hu, 2.5, -.6, 0, "idle", "", { noTool: 1, armL: -.35 }); cam(-.9, 3.9, 6.3 - k * .4, -.75, 3.7, .2, { fov: 36, pull: 1.1 }); } },
    { at: "safe", mood: "warm", go(k, d) { put(me, -1.6, 0, .25, "talk", d > 1.1 ? "happy2" : "laugh", { talk: "safe" }); cam(-.6, 4.8, 7 - k, -1.4, 4.6, 0, { fov: 38 }); } },
    { at: "safe", dt: 1.15, mood: "warm", go(k, d) { put(rg, -.2, -2, .1, "cheer", "laugh"); put(wz, 2.4, -2.6, -.2, "cheer", "happy2"); cam(.8, 4.6, 6.6 - k * .6, 1, 4.6, -2, { fov: 42, side: -1 }); } },
    { at: "wait", mood: "night", go(k, d) { fx.torch = .4; put(me, 0, 0, 0, "idle", d > .25 ? "side" : "calm", { talk: "wait" }); cam(0, 4.9, lerp(5, 4.2, k), 0, 4.8, 0, { fov: 36 }); } },
    { at: "whose", mood: "red", go(k, d) { fx.torch = .03; fx.key = .5 + .35 * k; const q = ease((d - .45) * 1.5); put(me, -1.6, 0, .1, "idle", "shock", { look: lerp(0, .55, ease(d * 2)), nod: -.12 * q }); put(hu, 1.5, -1.2, -.1, "idle", "", { noTool: 1, armR: -.3 }); cam(lerp(-1.4, .3, q), 4.9, lerp(5.6, 8.6, q), lerp(-1.5, .1, q), lerp(4.8, 5.3, q), 0, { fov: 40 }); fx.ca = 1 + k; } },
  ] };
};

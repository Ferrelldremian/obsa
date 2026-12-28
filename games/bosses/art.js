// 100 Bosses: who they are and how they are drawn. Every boss is drawn by code from one line: name | trick | body | colour | extras
// extras: h horns, a antennas, c crown, s spikes, m moustache, t top hat, b bow, 3 third eye, 1 one eye, g glasses, f fangs, w wings, k cheeks, r scarf, u bushy hair, z sleepy, p party hat
export const WORLDS = [
  { n: "Muddy Meadow", a: "#7ed0f0", b: "#d9f2b4", g: "#5aa845", d: "hill", m: 0 },
  { n: "Messy Kitchen", a: "#ffd9a0", b: "#ffefd0", g: "#c97b3c", d: "tile", m: 3 },
  { n: "Deep Sea", a: "#0a4f86", b: "#1c93b8", g: "#0b3557", d: "bubble", m: -2 },
  { n: "Hot Desert", a: "#ffb45e", b: "#ffe3a3", g: "#d98b3a", d: "dune", m: 5 },
  { n: "Frozen Peak", a: "#8fb8f2", b: "#e4f3ff", g: "#b9d9f5", d: "snow", m: 2 },
  { n: "Spooky Woods", a: "#241540", b: "#6a3a7c", g: "#160d28", d: "tree", m: -4 },
  { n: "Robot City", a: "#10202e", b: "#1f5a66", g: "#0a151d", d: "city", m: 0 },
  { n: "Lava Pit", a: "#3a0d0d", b: "#c23a17", g: "#1f0707", d: "spark", m: -5 },
  { n: "Outer Space", a: "#070720", b: "#2a1c5e", g: "#4a3f7a", d: "star", m: 4 },
  { n: "The Boss Castle", a: "#2a1020", b: "#8a2350", g: "#1a0a14", d: "brick", m: -3 },
];
const L = `Glump|mash|blob|110|k
Snorty Pig|weak|blob|345|k
Mole Mole|bubbles|egg|28|g
Sir Hops|swipe|egg|85|t
Bashful Bush|wait|cloud|125|k
Wormy|mash|worm|330|b
Peekaboo Owl|eye|egg|32|w
Two-Step Goat|alt|box|45|h
Puddle Pete|scrub|blob|200|z
KING TURNIP|mash+swipe+weak|egg|310|cu
Burnt Toast|hold|box|30|z
Angry Onion|scrub|egg|285|u
Chef Splat|feed|blob|15|m
Spoon Goblin|swipe|tri|140|h
Hungry Fridge|feed|box|195|f
Fork Fiend|dodge|tri|210|s
Three Cups Tom|cups|egg|350|t
Jelly Wobble|wait|blob|300|k
Crumb Gang|bubbles|cloud|38|p
THE GREAT BURGER|feed+bubbles+hold|burger|32|cf
Clammy|eye|fish|320|1
Captain Crab|alt|crab|8|t
Puffer Pam|hold|star|48|k
Squid Kid|slice|ghost|280|k
Dizzy Dolphin|spin|fish|205|k
Mister Barnacle|pull|egg|170|m
Eel Neil|weak|worm|150|f
Copy Fish|find|fish|25|k
Sleepy Shark|freeze|fish|215|fz
KRAKEN'S NEPHEW|slice+shield+spin|ghost|265|c1
Sandy Sam|scrub|cloud|40|g
Prickly Rick|weak|cactus|120|t
Lady Mirage|find|ghost|35|b
Scorpio Joe|shield|crab|25|f
Backwards Bandit|opposite|box|20|r
Count Camel|order|egg|36|g
Tumble Weed|spin|cloud|42|u
Old Mummy|pull|box|48|z
Quick Draw Kate|eye|egg|12|t
PHARAOH PHIL|order+cups+opposite|tri|46|cm
Brrr Bear|mash|egg|205|r
Snow Bro|bubbles|snow|210|t
Icicle Ivan|dodge|tri|190|s
Yeti Betty|swipe|blob|195|hb
Penguin Paul|alt|egg|220|b
Slippy Seal|weak|fish|225|m
Frosty Echo|repeat|snow|180|r
Cold Shoulder|wait|box|200|z
Avalanche Al|slice|cloud|215|f
QUEEN ICEBERG|repeat+dodge+mash|tri|188|c3
Boo Hoo|eye|ghost|250|k
Grin Pumpkin|pull|pumpkin|25|f
Batty Pat|weak|ghost|290|wf
Haunted Clock|hold|robot|30|m
Witch's Broom|swipe|tri|275|t
Shy Skeleton|freeze|egg|55|z
Mirror Me|opposite|ghost|190|g
Creepy Doll|find|egg|335|bk
Number Ghoul|biggest|ghost|140|g
BARON BONES|freeze+shield+biggest|egg|60|cm
Bolt Bucket|alt|robot|45|a
Beep Boop|repeat|robot|160|a
Laser Lou|shield|robot|0|1
Copy Bot 9|find|robot|220|a
Wrecking Wally|dodge|star|20|1
Password Pete|order|robot|280|g
Drill Sergeant|mash|tri|60|m
Calculator Carl|biggest|robot|125|g
Magnet Max|slice|robot|350|h
MEGA TOASTER|hold+repeat+slice|robot|195|cf
Hot Head|scrub|flame|18|f
Magma Mia|feed|blob|10|b
Ash Tray Ray|wait|cloud|0|z
Lava Larry|dodge|worm|15|h
Ember Imp|bubbles|flame|38|h
Cinder Ella|cups|flame|330|b
Salamander Sal|spin|worm|28|s
Burpy Volcano|hold|tri|5|u
Fire Ant Ann|order|crab|0|a
DRAGON'S GRANDMA|dodge+pull+feed|blob|355|whg
Zorp|repeat|blob|100|a3
Moon Moon|freeze|planet|50|z
Comet Colin|slice|star|190|k
Ringo Saturn|spin|planet|35|g
Alien Twins|opposite|egg|130|a
Black Hole Bob|feed|planet|270|1
Astro Nut|cups|egg|30|a
Star Lord Steve|biggest|star|50|t
UFO Hugo|weak|planet|165|a
EMPEROR NEBULA|opposite+order+weak|planet|300|c3
Butler Bang|shield|box|230|tm
Knight Shift|swipe|robot|215|s
Jester Fester|cups|tri|320|pk
Royal Guard Dog|eye|egg|25|hf
Tax Collector|biggest|box|145|tg
Painting That Stares|freeze|box|38|1
Chandelier Claire|dodge|star|48|b
The Twin Queens|find|ghost|325|c
Your Own Shadow|repeat|blob|255|f
THE FINAL BOSS|mash+opposite+dodge+slice|blob|350|chfw`;
export const BOSSES = L.split("\n").map((l, i) => { const [name, tricks, body, hue, ex] = l.split("|"); return { i, no: i + 1, name, tricks: tricks.split("+"), body, hue: +hue, ex: ex || "", big: (i + 1) % 10 === 0, w: i / 10 | 0 }; });

const TAU = Math.PI * 2, hs = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
const el = (c, x, y, a, b, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(.1, a), Math.max(.1, b), 0, 0, TAU); c.fill(); };
const poly = (c, p, f) => { c.fillStyle = f; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill(); };
const rr = (c, x, y, w, h, q, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, q); c.fill(); };
const ol = (c, w) => { c.lineWidth = w; c.strokeStyle = "rgba(20,8,26,.9)"; c.lineJoin = "round"; c.stroke(); };

// the outline of a body, in a circle of size 100. fy: where the face sits, fw: how wide apart the eyes are, top: where hats and horns go
const BODY = {
  blob: { fy: -8, fw: 34, top: -84, p(c, t) { c.moveTo(-96, 74); c.bezierCurveTo(-112, -10, -70, -88, 0, -88); c.bezierCurveTo(70, -88, 112, -10, 96, 74); for (let i = 0; i < 4; i++) { const x = 96 - i * 48; c.quadraticCurveTo(x - 12, 92 + Math.sin(t * 4 + i) * 7, x - 24, 78); c.quadraticCurveTo(x - 36, 66, x - 48, 74); } } },
  egg: { fy: -14, fw: 30, top: -92, p(c) { c.moveTo(0, -96); c.bezierCurveTo(58, -96, 88, -20, 84, 28); c.bezierCurveTo(80, 72, 44, 90, 0, 90); c.bezierCurveTo(-44, 90, -80, 72, -84, 28); c.bezierCurveTo(-88, -20, -58, -96, 0, -96); } },
  box: { fy: -16, fw: 38, top: -84, p(c) { c.roundRect(-86, -86, 172, 172, 20); } },
  tri: { fy: 8, fw: 28, top: -92, p(c) { c.moveTo(-14, -90); c.quadraticCurveTo(0, -108, 14, -90); c.lineTo(100, 64); c.quadraticCurveTo(106, 86, 82, 86); c.lineTo(-82, 86); c.quadraticCurveTo(-106, 86, -100, 64); c.closePath(); } },
  ghost: { fy: -22, fw: 32, top: -92, p(c, t) { c.moveTo(-80, 92); c.lineTo(-80, -16); c.bezierCurveTo(-80, -116, 80, -116, 80, -16); c.lineTo(80, 92); for (let i = 0; i < 4; i++) { const x = 80 - i * 40; c.quadraticCurveTo(x - 10, 62 + Math.sin(t * 5 + i * 1.500) * 9, x - 20, 70); c.quadraticCurveTo(x - 30, 78, x - 40, 92); } } },
  cloud: { fy: 0, fw: 34, top: -78, p(c) { [[-56, 34, 44], [-62, -14, 40], [-22, -46, 44], [34, -44, 42], [66, -6, 40], [54, 38, 44], [0, 46, 46]].forEach(([x, y, r]) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); }); c.moveTo(60, 0); c.arc(0, 0, 60, 0, TAU); }, soft: 1 },
  worm: { fy: -44, fw: 24, top: -98, pre(c, t, col, dark) { for (let i = 4; i > 0; i--) { const x = Math.sin(t * 3 + i * .9) * 14 + (i % 2 ? 24 : -24) * (i / 4), y = -20 + i * 26, r = 52 - i * 2; c.beginPath(); c.ellipse(x, y, r + 8, r * .72, 0, 0, TAU); c.fillStyle = i % 2 ? dark : col; c.fill(); ol(c, 5); } }, p(c) { c.ellipse(0, -44, 58, 54, 0, 0, TAU); } },
  crab: { fy: -4, fw: 30, top: -56, pre(c, t, col, dark) { for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(s * 60, 30 + i * 12); c.quadraticCurveTo(s * 104, 24 + i * 16, s * (98 + i * 4), 74 + Math.sin(t * 9 + i * 2 + s) * 6); c.lineWidth = 11; c.lineCap = "round"; c.strokeStyle = dark; c.stroke(); } const a = Math.sin(t * 3 + s) * 8; c.beginPath(); c.moveTo(s * 70, -10); c.quadraticCurveTo(s * 112, -20, s * 100, -62 + a); c.lineWidth = 15; c.strokeStyle = dark; c.stroke(); c.beginPath(); c.arc(s * 98, -76 + a, 28, s < 0 ? .5 : -.9, s < 0 ? TAU - 2.200 + 1.300 : TAU - 2.300); c.lineTo(s * 98, -76 + a); c.closePath(); c.fillStyle = col; c.fill(); ol(c, 5); } }, p(c) { c.ellipse(0, 14, 86, 62, 0, 0, TAU); } },
  fish: { fy: -8, fw: 30, top: -74, pre(c, t, col, dark) { const a = Math.sin(t * 6) * 14; c.beginPath(); c.moveTo(70, 0); c.lineTo(118, -44 + a); c.quadraticCurveTo(100, 4, 118, 50 + a); c.closePath(); c.fillStyle = dark; c.fill(); ol(c, 5); c.beginPath(); c.moveTo(-24, -66); c.quadraticCurveTo(14, -122, 44, -60); c.closePath(); c.fillStyle = dark; c.fill(); ol(c, 5); }, p(c) { c.ellipse(-4, 2, 92, 74, 0, 0, TAU); } },
  cactus: { fy: -20, fw: 24, top: -94, pre(c, t, col) { for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 40, 24 - s * 12); c.lineTo(s * 88, 24 - s * 12); c.lineTo(s * 88, -34 - s * 12); c.lineWidth = 38; c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = "rgba(20,8,26,.9)"; c.stroke(); c.lineWidth = 28; c.strokeStyle = col; c.stroke(); } }, p(c) { c.roundRect(-52, -96, 104, 186, 50); } },
  star: { fy: 0, fw: 26, top: -92, p(c, t) { const n = 9; for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI - Math.PI / 2 + Math.sin(t) * .1, r = i % 2 ? 70 : 104; i ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); } },
  snow: { fy: -34, fw: 22, top: -88, pre(c, t, col) { c.beginPath(); c.ellipse(0, 46, 80, 52, 0, 0, TAU); c.fillStyle = col; c.fill(); ol(c, 6); el(c, 0, 40, 7, 7, "#223"); el(c, 0, 66, 7, 7, "#223"); }, p(c) { c.ellipse(0, -34, 60, 54, 0, 0, TAU); } },
  pumpkin: { fy: -6, fw: 36, top: -70, pre(c) { c.beginPath(); c.moveTo(-8, -60); c.quadraticCurveTo(-6, -96, 18, -98); c.lineTo(24, -84); c.quadraticCurveTo(12, -80, 14, -60); c.closePath(); c.fillStyle = "#3c7a2c"; c.fill(); ol(c, 5); }, p(c) { c.ellipse(0, 8, 100, 76, 0, 0, TAU); }, post(c, dark) { for (const q of [26, 64]) { c.beginPath(); c.ellipse(0, 8, q, 75, 0, 0, TAU); c.lineWidth = 5; c.strokeStyle = dark; c.stroke(); } } },
  robot: { fy: -26, fw: 34, top: -86, pre(c, t, col, dark) { for (const s of [-1, 1]) { c.save(); c.translate(s * 88, 6); c.rotate(s * (.3 + Math.sin(t * 4 + s) * .2)); rr(c, -11, 0, 22, 62, 10, dark); el(c, 0, 66, 17, 17, col); c.restore(); } rr(c, -54, 78, 36, 20, 6, dark); rr(c, 18, 78, 36, 20, 6, dark); }, p(c) { c.roundRect(-80, -84, 160, 168, 26); }, post(c, dark) { rr(c, -62, -60, 124, 62, 16, "rgba(6,12,24,.75)"); for (const [x, y] of [[-66, -70], [66, -70], [-66, 70], [66, 70]]) el(c, x, y, 5, 5, dark); }, screen: 1 },
  flame: { fy: 16, fw: 28, top: -70, p(c, t) { const w = Math.sin(t * 7) * 8; c.moveTo(0, 90); c.bezierCurveTo(-90, 90, -104, 10, -62, -30); c.quadraticCurveTo(-58, -4, -42, -2); c.bezierCurveTo(-52, -60, -8 + w, -70, -2 + w, -116); c.bezierCurveTo(44, -80, 34, -44, 46, -22); c.quadraticCurveTo(58, -30, 56 + w * .5, -52); c.bezierCurveTo(106, 0, 92, 90, 0, 90); }, post(c, dark, hue) { c.beginPath(); c.moveTo(0, 82); c.bezierCurveTo(-58, 82, -54, 20, -20, 0); c.bezierCurveTo(-6, 14, 4, 0, 6, -22); c.bezierCurveTo(56, 14, 58, 82, 0, 82); c.fillStyle = hs(hue + 22, 95, 66, .75); c.fill(); } },
  planet: { fy: -4, fw: 30, top: -80, p(c) { c.arc(0, 0, 82, 0, TAU); }, post(c, dark) { el(c, -36, -44, 16, 12, dark); el(c, 44, 40, 20, 14, dark); el(c, -50, 36, 10, 8, dark); }, ring: 1 },
  burger: { fy: -36, fw: 32, top: -88, pre(c, t) { rr(c, -92, 44, 184, 44, 20, "#d9913f"); ol(c, 5); rr(c, -98, 14, 196, 34, 16, "#6b3518"); ol(c, 5); poly(c, [[-98, 8], [98, 8], [70, 30], [44, 14], [16, 34], [-14, 14], [-44, 34], [-70, 14]], "#ffcf3a"); c.beginPath(); c.moveTo(-104, 6); for (let i = 0; i < 9; i++) c.quadraticCurveTo(-92 + i * 23, 22 + Math.sin(t * 5 + i) * 4, -80 + i * 23, 4); c.lineTo(100, -8); c.lineTo(-104, -8); c.closePath(); c.fillStyle = "#69b83a"; c.fill(); }, p(c) { c.moveTo(-98, 2); c.bezierCurveTo(-104, -112, 104, -112, 98, 2); c.closePath(); }, post(c) { for (const [x, y] of [[-60, -62], [-14, -82], [34, -78], [66, -54]]) el(c, x, y, 6, 4, "#fff0c9"); } },
};

// a few that aren't brightly coloured: [strength of the colour, how light]
const TONE = { "Your Own Shadow": [25, 24], "Ash Tray Ray": [4, 52], "Old Mummy": [32, 76], "Shy Skeleton": [22, 86], "BARON BONES": [24, 88], "Burnt Toast": [45, 34], "Black Hole Bob": [45, 26], "Creepy Doll": [40, 74], "Boo Hoo": [35, 84], "Hungry Fridge": [22, 80] };
// draw a boss. s: { t clock, look [x,y] -1..1, open 0..1 (eyes), hurt 0..1, mouth: grin | flat | sad | open | ko, sx, sy squash, flash }
export function drawBoss(c, b, x, y, r, s = {}) {
  const B = BODY[b.body], t = s.t || 0, h = b.hue, tone = TONE[b.name] || (b.body === "snow" ? [40, 90] : [68, 56]), sat = tone[0], li = tone[1], col = hs(h, sat, li), dark = hs(h, sat, li - 18), lite = hs(h, sat + 10, Math.min(94, li + 18)), has = k => b.ex.includes(k), look = s.look || [0, 0], open = s.open == null ? 1 : s.open, hurt = s.hurt || 0;
  c.save(); c.translate(x, y); c.scale(r / 100 * (s.sx || 1), r / 100 * (s.sy || 1)); if (s.rot) c.rotate(s.rot);
  if (has("w")) for (const q of [-1, 1]) { const f = Math.sin(t * 6) * 18; c.beginPath(); c.moveTo(q * 60, 0); c.quadraticCurveTo(q * 120, -80 + f, q * 158, -48 + f); c.quadraticCurveTo(q * 140, -24 + f, q * 146, 6 + f); c.quadraticCurveTo(q * 118, 2, q * 112, 30); c.quadraticCurveTo(q * 90, 20, q * 60, 40); c.closePath(); c.fillStyle = dark; c.fill(); ol(c, 5); }
  if (B.ring) { c.save(); c.rotate(-.3); c.beginPath(); c.ellipse(0, 0, 128, 30, 0, Math.PI, TAU); c.lineWidth = 16; c.strokeStyle = lite; c.stroke(); c.restore(); }
  if (has("s")) for (let i = 0; i < 9; i++) { const a = -Math.PI + i / 8 * Math.PI, k = b.body === "tri" ? .72 : .92; c.save(); c.translate(Math.cos(a) * 88 * k, Math.sin(a) * 88 * k + 4); c.rotate(a + Math.PI / 2); c.beginPath(); c.moveTo(-13, 10); c.lineTo(0, -28); c.lineTo(13, 10); c.closePath(); c.fillStyle = lite; c.fill(); ol(c, 5); c.restore(); }
  if (has("h")) for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * 26, B.top + 26); c.quadraticCurveTo(q * 40, B.top - 40, q * 82, B.top - 34); c.quadraticCurveTo(q * 66, B.top - 4, q * 62, B.top + 40); c.closePath(); c.fillStyle = "#fff3d6"; c.fill(); ol(c, 5); }
  if (has("a")) for (const q of [-1, 1]) { const w = Math.sin(t * 5 + q) * 6; c.beginPath(); c.moveTo(q * 20, B.top + 12); c.quadraticCurveTo(q * 24, B.top - 20, q * 42 + w, B.top - 34); c.lineWidth = 7; c.lineCap = "round"; c.strokeStyle = "#2a1a30"; c.stroke(); el(c, q * 42 + w, B.top - 38, 12, 12, hs(h + 150, 90, 62)); }
  if (has("u")) for (let i = -3; i < 4; i++) { c.beginPath(); c.moveTo(i * 15 - 10, B.top + 18); c.quadraticCurveTo(i * 24 + Math.sin(t * 4 + i) * 5, B.top - 46, i * 15 + 12, B.top + 18); c.closePath(); c.fillStyle = b.name === "KING TURNIP" ? "#4fa83a" : hs(h + 30, 60, 38); c.fill(); ol(c, 4); }
  if (B.pre) B.pre(c, t, col, dark);
  c.beginPath(); B.p(c, t); const g = c.createRadialGradient(-34, -44, 8, 0, 0, 130); g.addColorStop(0, lite); g.addColorStop(.5, col); g.addColorStop(1, dark);
  if (B.soft) { c.lineWidth = 13; c.strokeStyle = "rgba(20,8,26,.9)"; c.stroke(); c.fillStyle = g; c.fill(); } else { c.fillStyle = g; c.fill(); ol(c, 6.500); }
  if (B.post) B.post(c, dark, h);
  if (s.under) s.under(c);
  if (B.ring) { c.save(); c.rotate(-.3); c.beginPath(); c.ellipse(0, 0, 128, 30, 0, .12, Math.PI - .12); c.lineWidth = 16; c.strokeStyle = lite; c.stroke(); c.restore(); }
  // face
  const ey = B.fy, ko = s.mouth === "ko", scr = B.screen, one = has("1");
  const eye = (ex, eyy, q, side) => {
    if (ko) { c.beginPath(); c.moveTo(ex - q * .6, eyy - q * .6); c.lineTo(ex + q * .6, eyy + q * .6); c.moveTo(ex + q * .6, eyy - q * .6); c.lineTo(ex - q * .6, eyy + q * .6); c.lineWidth = 8; c.lineCap = "round"; c.strokeStyle = scr ? "#7dfcd0" : "#1c0f22"; c.stroke(); return; }
    if (hurt > .3) { c.beginPath(); c.moveTo(ex - side * q * .8, eyy - q * .6); c.lineTo(ex + side * q * .5, eyy); c.lineTo(ex - side * q * .8, eyy + q * .6); c.lineWidth = 7; c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = scr ? "#7dfcd0" : "#1c0f22"; c.stroke(); return; }
    const o = Math.max(.08, open);
    if (scr && !one) { rr(c, ex - q * .55, eyy - q * .8 * o, q * 1.100, q * 1.600 * o, 6, "#7dfcd0"); return; }
    if (o < .15) { c.beginPath(); c.moveTo(ex - q * .8, eyy); c.quadraticCurveTo(ex, eyy + q * .5, ex + q * .8, eyy); c.lineWidth = 6; c.lineCap = "round"; c.strokeStyle = "#1c0f22"; c.stroke(); return; }
    c.beginPath(); c.ellipse(ex, eyy, q * .88, q * o, 0, 0, TAU); c.fillStyle = "#fff"; c.fill(); ol(c, 4.500); c.save(); c.clip(); el(c, ex + look[0] * q * .36, eyy + look[1] * q * .4, q * .46, q * .5, s.angry ? "#c4142c" : "#1c0f22"); el(c, ex + look[0] * q * .36 - q * .14, eyy + look[1] * q * .4 - q * .18, q * .15, q * .15, "#fff"); if (has("z")) { c.fillStyle = dark; c.fillRect(ex - q, eyy - q * 1.100, q * 2, q * .95); } c.restore();
  };
  if (one) eye(0, ey - 2, 32, 1); else { eye(-B.fw, ey, 20, -1); eye(B.fw, ey, 20, 1); if (has("3")) eye(0, ey - 34, 15, 1); }
  if (!one && !ko && hurt < .3 && !scr && open > .3) for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * (B.fw + 20), ey - 34); c.lineTo(q * (B.fw - 16), ey - 22); c.lineWidth = 8; c.lineCap = "round"; c.strokeStyle = "#1c0f22"; c.stroke(); }
  if (has("g")) { c.lineWidth = 6; c.strokeStyle = "#20242e"; c.beginPath(); c.arc(-B.fw, ey, 26, 0, TAU); c.moveTo(B.fw + 26, ey); c.arc(B.fw, ey, 26, 0, TAU); c.moveTo(-B.fw + 26, ey - 2); c.lineTo(B.fw - 26, ey - 2); c.stroke(); }
  if (has("k")) { el(c, -B.fw - 20, ey + 26, 12, 8, "rgba(255,90,120,.55)"); el(c, B.fw + 20, ey + 26, 12, 8, "rgba(255,90,120,.55)"); }
  const my = ey + (one ? 48 : 40), m = ko ? "open" : hurt > .3 ? "open" : s.mouth || "grin";
  c.beginPath();
  if (m === "open") { c.ellipse(0, my + 4, 18, 15, 0, 0, TAU); c.fillStyle = "#4a0d20"; c.fill(); ol(c, 5); el(c, 0, my + 12, 10, 6, "#f06a80"); }
  else if (m === "wide") { c.ellipse(0, my + 8, 34, 26, 0, 0, TAU); c.fillStyle = "#4a0d20"; c.fill(); ol(c, 5); el(c, 0, my + 22, 20, 9, "#f06a80"); }
  else if (m === "sad") { c.moveTo(-24, my + 12); c.quadraticCurveTo(0, my - 14, 24, my + 12); c.lineWidth = 7; c.lineCap = "round"; c.strokeStyle = scr ? "#7dfcd0" : "#1c0f22"; c.stroke(); }
  else if (m === "flat") { c.moveTo(-20, my); c.lineTo(20, my); c.lineWidth = 7; c.lineCap = "round"; c.strokeStyle = "#1c0f22"; c.stroke(); }
  else { c.moveTo(-36, my - 6); c.quadraticCurveTo(0, my + 34, 36, my - 6); c.quadraticCurveTo(0, my + 6, -36, my - 6); c.fillStyle = "#4a0d20"; c.fill(); ol(c, 5); }
  if (has("f") && m !== "sad" && m !== "none") for (const q of [-1, 1]) poly(c, [[q * 22, my], [q * 10, my + 3], [q * 15, my + 20]], "#fff");
  if (has("m")) { c.beginPath(); c.moveTo(0, my - 10); c.bezierCurveTo(20, -24 + my, 40, my - 14, 56, my - 26); c.bezierCurveTo(52, my + 6, 18, my + 8, 0, my - 2); c.bezierCurveTo(-18, my + 8, -52, my + 6, -56, my - 26); c.bezierCurveTo(-40, my - 14, -20, my - 24, 0, my - 10); c.fillStyle = "#3a2416"; c.fill(); }
  // things on top
  if (has("r")) { rr(c, -64, my + 22, 128, 20, 10, "#e03a4a"); ol(c, 4); c.save(); c.translate(34, my + 36); c.rotate(-.2); rr(c, 0, 0, 22, 42, 6, "#c22738"); c.restore(); }
  if (has("t")) { rr(c, -52, B.top + 2, 104, 15, 7, "#241a33"); rr(c, -34, B.top - 54, 68, 62, 6, "#33254a"); rr(c, -34, B.top - 12, 68, 13, 0, hs(h + 160, 80, 60)); }
  if (has("p")) { poly(c, [[-26, B.top + 14], [0, B.top - 56], [26, B.top + 14]], hs(h + 120, 80, 60)); ol(c, 4); el(c, 0, B.top - 58, 10, 10, "#ffd93b"); }
  if (has("c")) { const y0 = B.top + 12; c.beginPath(); c.moveTo(-42, y0); c.lineTo(-50, y0 - 48); c.lineTo(-22, y0 - 24); c.lineTo(0, y0 - 60); c.lineTo(22, y0 - 24); c.lineTo(50, y0 - 48); c.lineTo(42, y0); c.closePath(); c.fillStyle = "#ffc928"; c.fill(); ol(c, 5); el(c, 0, y0 - 14, 7, 7, "#e0304f"); el(c, -26, y0 - 12, 5, 5, "#2f8fe0"); el(c, 26, y0 - 12, 5, 5, "#2f8fe0"); }
  if (has("b")) { const y0 = B.top + 16; c.save(); c.translate(38, y0); c.rotate(.3); poly(c, [[0, 0], [-28, -18], [-28, 18]], "#ff4d7e"); poly(c, [[0, 0], [28, -18], [28, 18]], "#ff4d7e"); el(c, 0, 0, 9, 9, "#c9254f"); c.restore(); }
  if (s.over) s.over(c);
  if (s.flash > 0) { c.globalCompositeOperation = "source-atop"; }
  c.restore();
}

export function drawWorld(c, w, W, H, t, seed = 1) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, w.a); g.addColorStop(.78, w.b); g.addColorStop(.781, w.g); g.addColorStop(1, w.g); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const rnd = i => { const v = Math.sin(i * 91.700 + seed * 13.100) * 43758.500; return v - Math.floor(v); }, gy = H * .78;
  c.save();
  if (w.d === "hill" || w.d === "dune") for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(0, gy); const n = 3; for (let k = 0; k <= n; k++) c.quadraticCurveTo((k + .5) / n * W, gy - 60 - i * -14 - rnd(i * 5 + k) * 70, (k + 1) / n * W, gy - 6); c.lineTo(W, gy + 40 + i * 24); c.lineTo(0, gy + 40 + i * 24); c.closePath(); c.fillStyle = w.g; c.globalAlpha = .3 + i * .2; c.fill(); }
  if (w.d === "tile") { c.globalAlpha = .22; c.strokeStyle = "#fff"; c.lineWidth = 4; for (let x = 0; x < W; x += 58) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, gy); c.stroke(); } for (let y = gy; y > 0; y -= 58) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }
  if (w.d === "brick") { c.globalAlpha = .16; c.fillStyle = "#000"; for (let y = 0, k = 0; y < gy; y += 34, k++) for (let x = (k % 2) * -36; x < W; x += 74) c.fillRect(x, y, 70, 30); }
  if (w.d === "bubble" || w.d === "snow" || w.d === "spark") for (let i = 0; i < 26; i++) { const up = w.d === "snow" ? 1 : -1, y = ((rnd(i) * H + up * t * (20 + rnd(i + 50) * 40)) % H + H) % H, x = rnd(i + 99) * W + Math.sin(t + i) * 12, r = 2 + rnd(i + 7) * 7; c.globalAlpha = .4; if (w.d === "bubble") { c.strokeStyle = "#fff"; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); } else el(c, x, y, r * .7, r * .7, w.d === "snow" ? "#fff" : "#ffb02e"); }
  if (w.d === "star") for (let i = 0; i < 60; i++) { c.globalAlpha = .4 + .5 * Math.abs(Math.sin(t + i)); el(c, rnd(i) * W, rnd(i + 200) * gy, 1 + rnd(i + 5) * 2, 1 + rnd(i + 5) * 2, "#fff"); }
  if (w.d === "city") for (let i = 0; i < 9; i++) { const x = i / 9 * W, ww = W / 9 + 6, hh = 90 + rnd(i) * 170; c.globalAlpha = .55; c.fillStyle = w.g; c.fillRect(x, gy - hh, ww - 10, hh); c.fillStyle = "#ffe08a"; c.globalAlpha = .45; for (let y = gy - hh + 12; y < gy - 14; y += 22) for (let k = 0; k < 3; k++) if (rnd(i * 31 + y + k) > .5) c.fillRect(x + 6 + k * ww * .28, y, 6, 9); }
  if (w.d === "tree") for (let i = 0; i < 7; i++) { const x = (i + .5) / 7 * W, hh = 130 + rnd(i) * 120; c.globalAlpha = .6; poly(c, [[x - 9, gy], [x - 4, gy - hh], [x + 4, gy - hh], [x + 9, gy]], w.g); c.strokeStyle = w.g; c.lineWidth = 5; for (let k = 0; k < 4; k++) { const y = gy - hh * (.4 + k * .16), q = k % 2 ? 1 : -1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + q * 34, y - 28); c.stroke(); } }
  c.restore();
}

"use strict";
// Barcode Beasts, the rules: no screen, no sound, so tools/barcode/test.js can play it without a phone.
// THE PROMISE: the same barcode gives the same beast to everybody, for ever. So never change the order of the R() calls in make(), the lists
// they pick from (adding at the end of a list also changes it) or hash(). New things for a beast need their own rng(hash("new thing" + id)).
const BB = (() => {
  // ---------- numbers ----------
  function hash(s) { let a = 0x9e3779b9, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); a ^= b >>> 13; b ^= a >>> 15; } a = Math.imul(a ^ (a >>> 16), 2246822507); b = Math.imul(b ^ (b >>> 13), 3266489909); return (a ^ (b >>> 16)) >>> 0; }
  function rng(n) { let s = n >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  // ---------- barcodes: EAN-13, EAN-8, UPC-A (an EAN-13 that starts with 0) and UPC-E (a squeezed UPC-A) ----------
  const check = d => { let s = 0; for (let i = d.length - 1, w = 3; i >= 0; i--, w = 4 - w) s += +d[i] * w; return (10 - s % 10) % 10; };
  const good = d => /^\d+$/.test(d) && (d.length === 8 || d.length === 13) && check(d.slice(0, -1)) === +d.slice(-1) && !/^(\d)\1+$/.test(d);
  function upce(d) { // 8 digits: number system, six digits, check digit
    const n = d[0], c = d[7], [a, b, e, f, g, h] = d.slice(1, 7); if (n > "1") return null;
    const m = h <= "2" ? a + b + h + "0000" + e + f + g : h === "3" ? a + b + e + "00000" + f + g : h === "4" ? a + b + e + f + "00000" + g : a + b + e + f + g + "0000" + h;
    return "0" + n + m + c;
  }
  // any way of writing it -> the one we keep, or null when it isn't a real product barcode
  function clean(raw, kind = "") {
    let d = String(raw || "").replace(/[\s-]/g, "");
    if (kind === "upc_e" && d.length === 8) d = upce(d) || "";
    if (d.length === 12) d = "0" + d;
    if (good(d)) return d;
    if (!kind && d.length === 8 && upce(d) && good(upce(d))) return upce(d);
    return null;
  }
  const L = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
  const R_ = L.map(s => s.replace(/./g, c => 1 - c)), G = R_.map(s => [...s].reverse().join(""));
  const PAR = ["LLLLLL", "LLGLGG", "LLGGLG", "LLGGGL", "LGLLGG", "LGGLLG", "LGGGLL", "LGLGLG", "LGLGGL", "LGGLGL"];
  // the real stripes of a number, as 1 (dark) and 0 (light)
  function bars(d) {
    if (d.length === 8) return "101" + [...d.slice(0, 4)].map(c => L[c]).join("") + "01010" + [...d.slice(4)].map(c => R_[c]).join("") + "101";
    return "101" + [...d.slice(1, 7)].map((c, i) => (PAR[d[0]][i] === "L" ? L : G)[c]).join("") + "01010" + [...d.slice(7)].map(c => R_[c]).join("") + "101";
  }
  // where the number was given out (GS1's list). It says where the company got its number, not where the thing was made
  const FROM = [[0, 19, "USA or Canada"], [20, 29, "a shop's own label"], [30, 39, "USA or Canada"], [40, 49, "a shop's own label"], [50, 139, "USA or Canada"], [200, 299, "a shop's own label"], [300, 379, "France"], [380, 380, "Bulgaria"], [383, 383, "Slovenia"], [385, 385, "Croatia"], [387, 387, "Bosnia"], [400, 440, "Germany"], [450, 459, "Japan"], [460, 469, "Russia"], [471, 471, "Taiwan"], [474, 474, "Estonia"], [475, 475, "Latvia"], [477, 477, "Lithuania"], [479, 479, "Sri Lanka"], [480, 480, "the Philippines"], [482, 482, "Ukraine"], [489, 489, "Hong Kong"], [490, 499, "Japan"], [500, 509, "the UK"], [520, 521, "Greece"], [528, 528, "Lebanon"], [529, 529, "Cyprus"], [535, 535, "Malta"], [539, 539, "Ireland"], [540, 549, "Belgium"], [560, 560, "Portugal"], [569, 569, "Iceland"], [570, 579, "Denmark"], [590, 590, "Poland"], [594, 594, "Romania"], [599, 599, "Hungary"], [600, 601, "South Africa"], [609, 609, "Mauritius"], [611, 611, "Morocco"], [613, 613, "Algeria"], [616, 616, "Kenya"], [619, 619, "Tunisia"], [622, 622, "Egypt"], [625, 625, "Jordan"], [626, 626, "Iran"], [627, 627, "Kuwait"], [628, 628, "Saudi Arabia"], [629, 629, "the Emirates"], [640, 649, "Finland"], [690, 699, "China"], [700, 709, "Norway"], [729, 729, "Israel"], [730, 739, "Sweden"], [750, 750, "Mexico"], [754, 755, "Canada"], [760, 769, "Switzerland"], [770, 771, "Colombia"], [775, 775, "Peru"], [778, 779, "Argentina"], [780, 780, "Chile"], [786, 786, "Ecuador"], [789, 790, "Brazil"], [800, 839, "Italy"], [840, 849, "Spain"], [858, 858, "Slovakia"], [859, 859, "Czechia"], [860, 860, "Serbia"], [868, 869, "Turkey"], [870, 879, "the Netherlands"], [880, 880, "South Korea"], [884, 884, "Cambodia"], [885, 885, "Thailand"], [888, 888, "Singapore"], [890, 890, "India"], [893, 893, "Vietnam"], [896, 896, "Pakistan"], [899, 899, "Indonesia"], [900, 919, "Austria"], [930, 939, "Australia"], [940, 949, "New Zealand"], [955, 955, "Malaysia"], [958, 958, "Macau"], [977, 977, "a magazine"], [978, 979, "a book"]];
  const from = d => { const p = +d.slice(0, 3), f = FROM.find(x => p >= x[0] && p <= x[1]); return f ? f[2] : "somewhere unknown"; };

  // ---------- kinds. Each one beats the next: spice melts frost, frost wilts fresh, fresh beats fizz, fizz makes crunch soggy, crunch scratches suds, suds wash off spice ----------
  const TYPES = [
    { n: "Spice", c: "#e8391d", hue: 8, q: ["Pepper Jab", "Hot Lick", "Chilli Flick"], b: ["Curry Volcano", "Sauce Cannon", "Burn the Pan"], why: "melts" },
    { n: "Frost", c: "#1f8fd6", hue: 200, q: ["Ice Poke", "Cold Snap", "Brain Freeze"], b: ["Freezer Door Slam", "Snowed Under", "Ice Lolly Hammer"], why: "wilts" },
    { n: "Fresh", c: "#2f9a3c", hue: 118, q: ["Leaf Slap", "Bean Shot", "Carrot Poke"], b: ["Five a Day", "Salad Tornado", "Melon Drop"], why: "is healthier than" },
    { n: "Fizz", c: "#9a3bd0", hue: 285, q: ["Bubble Pop", "Straw Spit", "Can Clonk"], b: ["Shaken Bottle", "Burp of Doom", "Sugar Rush"], why: "makes soggy" },
    { n: "Crunch", c: "#d9820b", hue: 36, q: ["Crumb Toss", "Quick Nibble", "Crisp Cut"], b: ["Family Size Smash", "Biscuit Avalanche", "Crunch Time"], why: "scratches" },
    { n: "Suds", c: "#e0559a", hue: 328, q: ["Soap Slip", "Sponge Bop", "Lemon Squirt"], b: ["Spin Cycle", "Bleach Blast", "Foam Party"], why: "washes off" },
  ];
  const edge = (a, d) => (a + 1) % 6 === d ? 1.5 : (d + 1) % 6 === a ? .67 : 1;
  const RAR = [{ n: "Common", c: "#6c7a80", v: 10, t: 200 }, { n: "Uncommon", c: "#2f9a3c", v: 25, t: 232 }, { n: "Rare", c: "#1f74d6", v: 60, t: 268 }, { n: "Legendary", c: "#e09a00", v: 200, t: 312 }, { n: "Mythic", c: "#e3002b", v: 600, t: 365 }];
  const ODDS = [.56, .84, .965, .996, 1];

  const A = ["Grum", "Snor", "Blib", "Krag", "Wob", "Zim", "Plon", "Mug", "Squi", "Dro", "Bam", "Tof", "Glo", "Nib", "Rum", "Chom", "Fli", "Gor", "Hub", "Jel", "Kiv", "Lum", "Mop", "Noz", "Ock", "Pud", "Quib", "Rok", "Slo", "Tig", "Umb", "Vor", "Wim", "Yab", "Zog", "Bru", "Crum", "Dib", "Fro", "Gub"];
  const Z = ["bo", "zilla", "nok", "bert", "ling", "gus", "mo", "rax", "tooth", "wump", "lo", "dax", "pop", "zo", "nard", "fang", "bun", "ster", "gle", "ru", "bean", "nix", "ton", "bash", "izzle", "dor", "kin", "munch", "roo", "zap", "snout", "bop", "vek", "lump", "chop", "zee", "tron", "whisk", "boom", "ka"];
  const BODIES = ["blob", "quad", "biped", "snake", "bird", "crab", "ghost", "carton"];
  const TOPS = ["none", "horns", "ears", "antenna", "mohawk", "crown", "sprout", "hat"], BACKS = ["none", "spikes", "wings", "shell", "bubbles"], TAILS = ["none", "stub", "curl", "club", "arrow"], PATS = ["plain", "spots", "bands", "barcode", "dip", "freckles"], MOUTHS = ["smile", "fangs", "open", "zigzag", "tongue", "tusks"], EYES = ["round", "sleepy", "angry", "wide", "star"];

  // ---------- QR codes: beasts made of blocks. Their number is "Q" and 16 signs worked out from what the code says, so the text itself is never kept ----------
  const qrId = t => { const h = s => hash(s).toString(16).toUpperCase().padStart(8, "0"); return "Q" + h("qr1:" + t) + h("qr2:" + t.length + ":" + t); }, isQr = d => /^Q[0-9A-F]{16}$/.test(d), known = d => isQr(d) || good(d);
  const QA = ["Bit", "Glit", "Pix", "Nul", "Ram", "Blip", "Kilo", "Vex", "Dat", "Log", "Cub", "Zer", "Mod", "Lag", "Tek", "Vol", "Hex", "Byt", "Pox", "Dro", "Syn", "Wid", "Jol", "Kwa", "Nod", "Rix", "Spam", "Tab", "Uplo", "Wex", "Yot", "Zib", "Boxi", "Chi", "Dop", "Echo", "Fuz", "Grid", "Hak", "Inka"], QZ = ["bit", "tron", "ix", "oid", "node", "zor", "gram", "beep", "lag", "cube", "pix", "ware", "mox", "dot", "hash", "link", "box", "crash", "loop", "byte", "chip", "dex", "wire", "null", "spark", "ping", "bug", "core", "volt", "jam", "ty", "zap", "saur", "kong", "mite", "pede", "noid", "tile", "bolt", "ster"];
  const QBODIES = ["bot", "cube", "worm", "spider", "golem", "jelly"], QPATS = ["plain", "pixels", "grid", "corner", "dip", "pixels"];
  // ---------- the few that have a name: every Legendary and Mythic code holds one of these. c: body and trim colour, orb: what flies round them ----------
  const STAR = [
    { k: "frostmaw", n: "Frostmaw", say: "It sleeps at the back of every freezer, and it dreams of winter.", type: 1, body: "quad", top: "horns", back: "spikes", tail: "club", mouth: "fangs", eye: "angry", eyes: 2, pat: "dip", c: ["#2b7fc4", "#d9f4ff"], orb: "ice" },
    { k: "pepperlord", n: "Pepperlord", say: "One look and your eyes water.", type: 0, body: "biped", top: "mohawk", back: "wings", tail: "arrow", mouth: "open", eye: "angry", eyes: 2, pat: "bands", c: ["#c21807", "#ff9a1f"], orb: "flame" },
    { k: "grandmelon", n: "Grandmelon", say: "Older than the shop. Please don't tap it to see if it's ripe.", type: 2, body: "blob", top: "sprout", back: "shell", tail: "stub", mouth: "tusks", eye: "sleepy", eyes: 2, pat: "bands", c: ["#1f7a34", "#a6e05a"], orb: "leaf" },
    { k: "colossoda", n: "Colossoda", say: "Never, ever shake it.", type: 3, body: "ghost", top: "crown", back: "bubbles", tail: "none", mouth: "open", eye: "wide", eyes: 3, pat: "spots", c: ["#7a2bd0", "#ff8ae2"], orb: "bubble" },
    { k: "crunchadon", n: "Crunchadon", say: "It ate the box, too.", type: 4, body: "quad", top: "horns", back: "shell", tail: "club", mouth: "zigzag", eye: "wide", eyes: 2, pat: "freckles", c: ["#b8650a", "#ffd977"], orb: "crumb" },
    { k: "foamtail", n: "Foamtail", say: "Everything it touches is clean for ever.", type: 5, body: "snake", top: "ears", back: "wings", tail: "curl", mouth: "tongue", eye: "star", eyes: 2, pat: "spots", c: ["#d63d8c", "#ffe3f3"], orb: "bubble" },
    { k: "firstbeep", n: "First Beep", say: "The beast of the very first barcode ever scanned: a pack of chewing gum, in 1974.", type: 4, body: "bird", top: "crown", back: "wings", tail: "arrow", mouth: "smile", eye: "star", eyes: 2, pat: "barcode", c: ["#f7b500", "#fff6d0"], orb: "note", myth: 1 },
    { k: "blackout", n: "Blackout", say: "When every light in the shop goes out, count the eyes.", type: 1, body: "crab", top: "horns", back: "spikes", tail: "club", mouth: "fangs", eye: "angry", eyes: 4, pat: "plain", c: ["#1a1624", "#ff1f46"], orb: "flame", myth: 1 },
    { k: "cornerstone", n: "Cornerstone", say: "Three towers hold up every code. It built them.", type: 4, body: "golem", top: "none", back: "shell", tail: "none", mouth: "zigzag", eye: "angry", eyes: 1, pat: "corner", c: ["#6d5a45", "#ffcf4a"], orb: "corner", qr: 1 },
    { k: "firewall", n: "Firewall", say: "Nothing gets past. Not even you.", type: 0, body: "bot", top: "mohawk", back: "spikes", tail: "none", mouth: "open", eye: "angry", eyes: 2, pat: "grid", c: ["#a51717", "#ffb12e"], orb: "flame", qr: 1 },
    { k: "overcloud", n: "Overcloud", say: "It remembers every photo you ever deleted.", type: 1, body: "jelly", top: "antenna", back: "bubbles", tail: "none", mouth: "smile", eye: "sleepy", eyes: 3, pat: "dip", c: ["#dfefff", "#4c9dff"], orb: "ice", qr: 1 },
    { k: "rootmother", n: "Rootmother", say: "Every link in the world leads back to her.", type: 2, body: "spider", top: "sprout", back: "shell", tail: "none", mouth: "fangs", eye: "round", eyes: 4, pat: "pixels", c: ["#2c6b3a", "#c6ff6b"], orb: "leaf", qr: 1 },
    { k: "popupkin", n: "Popupkin", say: "Close it, and two more appear.", type: 5, body: "cube", top: "hat", back: "bubbles", tail: "none", mouth: "tongue", eye: "wide", eyes: 2, pat: "grid", c: ["#ff5fae", "#fff36b"], orb: "pixel", qr: 1 },
    { k: "buffer", n: "Bufferoo", say: "Please wait. Please wait. Please wait.", type: 3, body: "worm", top: "ears", back: "spikes", tail: "none", mouth: "open", eye: "sleepy", eyes: 2, pat: "pixels", c: ["#6a35d9", "#53f0ff"], orb: "pixel", qr: 1 },
    { k: "nullwyrm", n: "Nullwyrm", say: "It lives in the white squares, where nothing is written.", type: 3, body: "worm", top: "horns", back: "wings", tail: "none", mouth: "fangs", eye: "angry", eyes: 4, pat: "pixels", c: ["#101018", "#7cff5a"], orb: "corner", myth: 1, qr: 1 },
    { k: "allcode", n: "Allcode", say: "It has read every code there is. It liked yours.", type: 5, body: "golem", top: "crown", back: "wings", tail: "none", mouth: "smile", eye: "star", eyes: 3, pat: "corner", c: ["#f4f4ff", "#ff4fd8"], orb: "note", myth: 1, qr: 1 },
  ];
  function crown(b, d) { const l = STAR.filter(s => !!s.qr === isQr(d) && !!s.myth === (b.rar === 4)), s = l[hash("star:" + d) % l.length]; return Object.assign(b, { star: s.k, say: s.say, name: s.n, type: s.type, body: s.body, top: s.top, back: s.back, tail: s.tail, mouth: s.mouth, eye: s.eye, eyes: s.eyes, pat: s.pat, col: s.c, orb: s.orb, hue: TYPES[s.type].hue, hue2: TYPES[s.type].hue + 150, dark: .5, w: 1.05, h: 1.05, head: 1.1, eyeS: 1.1, q: TYPES[s.type].q[0], b: TYPES[s.type].b[0] }); }
  // little things a beast may wear, on top of everything else
  const WEAR = ["none", "none", "cheeks", "whiskers", "bow", "gem", "glasses", "moustache", "patch", "none"];

  const memo = new Map();
  function make(id) {
    if (memo.has(id)) return memo.get(id);
    const [d, e] = id.split("+"); let b;
    if (e) b = mix(make(d), make(e), id);
    else {
      const qr = isQr(d), R = rng(hash((qr ? "qbeast:" : "beast:") + d)), pick = l => l[Math.floor(R() * l.length)], r = R(), rar = ODDS.findIndex(x => r < x), type = Math.floor(R() * 6), T = TYPES[type];
      b = { id, code: d, rar, type, body: pick(qr ? QBODIES : BODIES), top: pick(TOPS), back: pick(BACKS), tail: pick(TAILS), pat: pick(qr ? QPATS : PATS), mouth: pick(MOUTHS), eye: pick(EYES), eyes: [1, 2, 2, 2, 2, 3, 3, 4][Math.floor(R() * 8)] };
      b.hue = (T.hue + (R() - .5) * 56 + 360) % 360; b.hue2 = (b.hue + pick([32, 150, 180, 210, -34]) + 360) % 360; b.dark = R(); b.w = .86 + R() * .32; b.h = .84 + R() * .36; b.head = .85 + R() * .4; b.eyeS = .8 + R() * .5;
      b.name = pick(qr ? QA : A) + pick(qr ? QZ : Z); b.q = pick(T.q); b.b = pick(T.b);
      const w = [0, 0, 0, 0].map(() => .7 + R() * .6), sum = w[0] + w[1] + w[2] + w[3]; b.st = w.map(x => Math.round(x / sum * RAR[rar].t)); if (qr) b.qr = true; if (rar > 2) crown(b, d);
    }
    b.bars = isQr(b.code) ? stripesOf(b.code) : bars(b.code); b.from = isQr(b.code) ? "a QR code" : from(b.code); b.mixed = !!e; memo.set(id, b); return b;
  }
  // a QR beast's own stripes for the laser, and its little square: 11 by 11, with three corners
  const stripesOf = d => { const R = rng(hash("bars:" + d)); let s = "101"; while (s.length < 92) s += (R() < .5 ? "0" : "1").repeat(1 + Math.floor(R() * 3)); return s.slice(0, 92) + "101"; };
  const grid = d => { const R = rng(hash("grid:" + d)), g = []; for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) { const c = [[1, 1], [9, 1], [1, 9]].find(p => Math.abs(p[0] - x) < 3 && Math.abs(p[1] - y) < 3), r = c ? Math.max(Math.abs(c[0] - x), Math.abs(c[1] - y)) : 9; g.push(c ? r === 1 || r === 0 ? (r ? 1 : 1) : 0 : R() < .5 ? 1 : 0); } return g; };
  const wear = id => { const b = make(id); return b.star ? "none" : WEAR[hash("wear:" + id) % WEAR.length]; };
  // grown beasts get a grown name
  const UP = [["or", "us", "ix", "oth", "ar", "en"], ["orax", "ustus", "ixor", "othar", "arion", "enzor"]];
  const title = (id, lv) => { const b = make(id), s = stage(lv); if (!s || b.star) return (s ? ["", "Great ", "Elder "][s] : "") + b.name; const k = hash("up:" + id) % 6; return b.name.replace(/[aeiou]+$/, "") + UP[s - 1][k]; };
  // ---------- catching: c is how well the basket was aimed (2 in the middle, 1 good, 0 on the edge, -1 missed), snack: it ate something, left: baskets still to come ----------
  const CATCH = [.62, .5, .36, .17, .09], THROWS = 5;
  const chance = (rar, c, snack) => c < 0 ? 0 : Math.min(.97, CATCH[rar] * [.75, 1.2, 1.7][c] * (snack ? 1.5 : 1));
  // Blender: the first beast gives the body and the stripes, the second the colours, its kind and what's on its head and back. A bit stronger than both
  function mix(a, z, id) {
    const R = rng(hash("mix:" + id)), rar = Math.min(4, Math.max(a.rar, z.rar) + (R() < .3 ? 1 : 0));
    const b = { ...a, star: undefined, col: undefined, orb: undefined, say: undefined, id, rar, type: z.type, hue: z.hue, hue2: a.hue, dark: z.dark, top: z.top !== "none" ? z.top : a.top, back: z.back !== "none" ? z.back : a.back, tail: R() < .5 ? a.tail : z.tail, eye: z.eye, eyes: Math.max(a.eyes, z.eyes), mouth: R() < .5 ? a.mouth : z.mouth, pat: z.pat !== "plain" ? z.pat : a.pat, q: a.q, b: z.b };
    const cut = Math.max(3, a.name.length - 3); b.name = a.name.slice(0, Math.min(cut, 5)) + z.name.slice(-Math.min(5, z.name.length - 2)).toLowerCase();
    const s = a.st.map((v, i) => v * .5 + z.st[i] * .5), sum = s[0] + s[1] + s[2] + s[3], t = Math.max(RAR[rar].t, sum) * 1.08; b.st = s.map(v => Math.round(v / sum * t));
    b.code2 = z.code; return b;
  }

  // ---------- growing ----------
  const MAXL = 40, need = l => 8 + l * 5, grow = l => 1 + (l - 1) * .07;
  function feed(o, xp) { let up = 0; o.xp = (o.xp || 0) + xp; while (o.lv < MAXL && o.xp >= need(o.lv)) { o.xp -= need(o.lv); o.lv++; up++; } if (o.lv >= MAXL) o.xp = 0; return up; }
  function stats(id, lv) { const b = make(id), g = grow(lv); return { hp: Math.round(b.st[0] * 3.2 * g), pow: Math.round(b.st[1] * g), grd: Math.round(b.st[2] * g), spd: Math.round(b.st[3] * g) }; }
  const stage = lv => lv >= 25 ? 2 : lv >= 10 ? 1 : 0;

  // ---------- fighting ----------
  const fighter = (id, lv) => { const s = stats(id, lv), b = make(id); return { id, lv, b, ...s, max: s.hp }; };
  // aim: 2 perfect, 1 good, 0 missed. block: the same, for the one being hit
  const AIM = [.4, 1, 1.45], BLOCK = [1, .55, .25];
  function hit(a, d, big, aim, block = 0, luck = 1) { const e = edge(a.b.type, d.b.type); return { dmg: Math.max(1, Math.round(a.pow * (big ? 1.75 : 1.05) * AIM[aim] * BLOCK[block] * e * 78 / (50 + d.grd) * luck)), e }; }
  // the laser: how wide the good part is (0..1 of the strip) and how fast it moves (strips a second)
  const laser = (big, spd, foeSpd, block) => { const k = Math.max(.75, Math.min(1.35, Math.sqrt(spd / Math.max(1, foeSpd)))); return { zone: (block ? .24 : big ? .15 : .28) * k, speed: (big ? 1.25 : .95) + (block ? .15 : 0) }; };

  // ---------- the shoppers you fight, one in every aisle ----------
  const FOES = [["Trolley Tim", "My wheel is stuck, but my beast isn't."], ["Coupon Carol", "I have a voucher for beating you."], ["Mr Expired", "Best before yesterday."], ["Basket Bea", "Ten items or fewer. I brought one."], ["Big Sam from Security", "Open the bag, please."],
    ["Sample Sally", "Try a free bite."], ["Price Check Pete", "Your beast is overpriced."], ["The Twins from Bakery", "We rise early."], ["Fishy Frank", "Don't mind the smell."], ["Queen of the Freezers", "You'll want a jumper."],
    ["Self-Checkout", "Unexpected beast in bagging area."], ["Late Night Lina", "I only wanted milk."], ["Bulk Buy Bob", "I'll take two hundred."], ["Spilled Juice Joe", "Mind the floor."], ["The Store Manager", "I'd like to speak to YOU."],
    ["Recipe Rita", "First, chop everything."], ["Forklift Phil", "Beep. Beep. Beep."], ["Label Lucy", "I'll stick you on the shelf."], ["Cold Storage Carl", "Shut the door."], ["The Night Shift", "Nobody shops here at night."],
    ["Loyalty Card Lee", "I have nine million points."], ["Gran with a Trolley", "Out of the way, dear."], ["The Auditor", "Your numbers don't add up."], ["Robot Shelf Stacker", "Restocking your defeat."], ["The Owner", "Everything here is mine."]];
  function shopper(n) { // n counts from 1 and never ends
    const R = rng(hash("aisle:" + n)), f = FOES[(n - 1) % FOES.length], boss = n % 5 === 0, round = Math.floor((n - 1) / FOES.length), size = boss ? (n < 10 ? 2 : 3) : n < 3 ? 1 : n < 9 ? 2 : 3, lv = Math.max(1, Math.round(n * .85 + (boss ? 1 : 0))), team = [];
    const lo = boss ? Math.min(3, 1 + Math.floor(n / 10)) : 0, hi = Math.min(4, n < 3 ? 0 : 1 + Math.floor(n / 7) + (boss ? 1 : 0));
    for (let g = 0; team.length < size && g < 4000; g++) { let d = "955" + String(Math.floor(R() * 1e9)).padStart(9, "0"); d += check(d); if (n > 5 && n % 3 === 0 && !team.length && !boss) d = "Q" + (hash("a" + d).toString(16) + hash("b" + d).toString(16)).toUpperCase().padStart(16, "0").slice(0, 16); const b2 = make(d); if (b2.rar >= (team.length ? 0 : lo) && b2.rar <= hi && !team.some(t => make(t.id).type === b2.type)) team.push({ id: d, lv: Math.max(1, lv - (team.length ? 1 : 0)) }); }
    return { n, name: f[0] + (round ? " " + "★".repeat(Math.min(5, round)) : ""), say: f[1], boss, team, stamps: boss ? 5 : 2, xp: 10 + n * 4 };
  }

  // ---------- the shopping list: three jobs a day, the same for everybody ----------
  const day = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  function list(dy) {
    const R = rng(hash("list:" + dy)), end = Math.floor(R() * 10), t = Math.floor(R() * 6), k = Math.floor(R() * 5);
    return [{ id: "end", t: `Scan a barcode that ends in ${end}`, ok: (ev, b) => ev === "scan" && !b.qr && b.code.endsWith(String(end)) },
      [{ id: "type", t: `Hatch a ${TYPES[t].n} beast`, ok: (ev, b) => ev === "new" && b.type === t }, { id: "rare", t: "Hatch an Uncommon or better", ok: (ev, b) => ev === "new" && b.rar > 0 }, { id: "three", t: "Hatch 3 new beasts", n: 3, ok: ev => ev === "new" }, { id: "qr", t: "Catch a beast from a QR code", ok: (ev, b) => ev === "new" && !!b.qr }, { id: "snack", t: "Scan 2 things you scanned before, to feed them", n: 2, ok: ev => ev === "fed" }][k],
      [{ id: "win", t: "Win a battle", ok: ev => ev === "win" }, { id: "perfect", t: "Hit the middle 5 times in battles", n: 5, ok: ev => ev === "perfect" }, { id: "block", t: "Block 5 hits", n: 5, ok: ev => ev === "block" }][Math.floor(R() * 3)]];
  }
  const worth = (id, lv) => RAR[make(id).rar].v * (id.includes("+") ? 1.5 : 1) + (lv - 1) * 3;
  const score = s => Math.round(Object.entries(s.b).reduce((n, [id, o]) => n + worth(id, o.lv), 0) + (s.aisle - 1) * 20);

  return { qrId, isQr, known, grid, wear, title, chance, THROWS, STAR, QBODIES, stage, hash, rng, check, good, clean, upce, bars, from, TYPES, RAR, ODDS, BODIES, TOPS, BACKS, TAILS, PATS, MOUTHS, EYES, A, Z, make, edge, need, feed, stats, stage, MAXL, fighter, hit, laser, AIM, BLOCK, shopper, day, list, worth, score, L, G, R_, PAR };
})();
if (typeof module !== "undefined") module.exports = BB;

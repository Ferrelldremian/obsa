// Beats: the twelve styles, their loops, the ready songs and the part that thinks up new ones. All melodies are our own.
// How a loop is written: one text per bar, 16 steps. A letter or number starts a note, "-" holds it, "." is silence.
//   drums: five rows with / between them: kick, snare, hat, open hat, extra. x normal, X loud, o soft, r a fast roll
//   bass: 0 2 4 6 7 are steps above the note of the chord. tune: 0 to b are steps of the scale. extra: 0 to 5 are the notes of the chord
//   chords: x plays the chord of the bar
(() => {
  const MOODS = { minor: { n: "Sad", s: [0, 2, 3, 5, 7, 8, 10] }, major: { n: "Happy", s: [0, 2, 4, 5, 7, 9, 11] }, dorian: { n: "Cool", s: [0, 2, 3, 5, 7, 9, 10] }, harm: { n: "Mystery", s: [0, 2, 3, 5, 7, 8, 11] }, phryg: { n: "Dark", s: [0, 1, 3, 5, 7, 8, 10] }, lydian: { n: "Dreamy", s: [0, 2, 4, 6, 7, 9, 11] } };
  const TR = ["Drums", "Bass", "Chords", "Tune", "Extra"], EMPTY = "................", VO = "kshop", ROWS = [5, 5, 1, 12, 6], BASS = "02467", DIG = "0123456789ab";
  const d = (k, s, h = EMPTY, o = EMPTY, p = EMPTY) => [k, s, h, o, p].join("/"), E8 = "x.o.x.o.x.o.x.o.", H16 = "xoooxoooxoooxooo", OFF = "..x...x...x...x.", BACK = "....X.......X...", FOUR = "X...X...X...X...";
  // g: how loud each of the five is, in dB. rv, dl: room and echo per track. du: how much everything dips when the kick hits
  const S = {
    phonk: { n: "Phonk", c: "#ff5340", d: "Dark, loud, for driving", bpm: [124, 145], kit: "phonk", i: ["hard808", "pad", "cowbell", "vox"], m: "minor", key: 6, oc: 0, sw: 0, du: .55, ch: 3, g: [-1, -3, -11, -3, -6], rv: [.03, 0, .3, .12, .35], dl: [0, 0, 0, .16, .25], room: [1.6, .5], grit: 1,
      pr: [[0, 0, 5, 6], [0, 5, 3, 6], [0, 0, 3, 4]],
      dr: [[d(FOUR, BACK, "x.x.x.x.x.x.x.x.", OFF), d("X...X...X...X.x.", BACK, "x.x.x.x.x.x.x.xr", OFF, "..............x.")], [d("X.....x...X.....", "....X.......X...", "x.x.x.x.x.x.x.x.")], [d("X..x..X...X..x..", BACK, H16, "..............x.", ".......x........")]],
      ba: [["0--.0-..0--.0-4-"], ["0-----------0---"], ["0-.00-.00-.04-6-"]], co: [["x---------------"], ["x-------x-------"], ["x---..x---..x---"]],
      tu: [["7..7..7.5..5..4.", "7..7..7.9..9..a.", "9..9..9.7..7..5.", "8..8..8.7..6..4."], ["4.......4..5....", "4.......2..4....", "5.......5..7....", "6.......8..6...."], ["7.7.7.9.7.5.4.5.", "7.7.7.9.b.9.7.9.", "9.9.9.a.9.7.5.7.", "8.8.8.a.8.6.4.6."]],
      ex: [["0...........2..."], ["....2.......1..."], ["0..1..2...1..2.."]] },
    lofi: { n: "Lo-fi", c: "#f0b56a", d: "Soft and sleepy, for homework", bpm: [70, 86], kit: "dusty", i: ["finger", "keys", "guitar", "bell"], m: "major", key: 3, oc: 0, sw: .3, du: .22, ch: 7, g: [-2, -4, -6, -3, -12], rv: [.08, 0, .2, .25, .5], dl: [0, 0, .05, .22, .35], room: [1.5, .55], dust: 1, lp: 7200,
      pr: [[3, 2, 1, 0], [1, 4, 0, 5], [3, 4, 2, 5]],
      dr: [[d("X......x..X.....", BACK, E8), d("X......x..X..x..", "....X.......X..o", E8, "..............x.")], [d("X.........x.....", "............X...", "x...x...x...x...")], [d("X..x...x..X.....", "....X..o....X.o.", "x.oox.x.x.oox.x.", "......x.........")]],
      ba: [["0---..0-..4-..2-"], ["0-------....4---"], ["0--0..4-7-..4-2-"]], co: [["x-----..x-------", "x-------..x-----"], ["x---------------"], ["x--.x-....x-----"]],
      tu: [["..9-7-5---7-5---", "..8-6-4---6-4---", "..7-5-3-5---4-3-", "4-------....2-4-"], ["5-------........", "4-------..2-4---", "3-------........", "2-----4---------"], ["9--7--5-7--9--b-", "8--6--4-6--8----", "7--5--3-5--7--5-", "4--6--7---------"]],
      ex: [["....4.......3..."], ["........5......."], ["3...4...5...4..."]] },
    house: { n: "House", c: "#ffd21f", d: "Hands up, straight beat", bpm: [118, 128], kit: "club", i: ["donk", "piano", "vox", "pluck"], m: "minor", key: 9, oc: 0, sw: .08, du: .62, ch: 7, g: [0, -3, -6, -5, -11], rv: [.04, 0, .16, .3, .3], dl: [0, 0, .05, .24, .3], room: [1.7, .5],
      pr: [[0, 5, 2, 6], [5, 6, 0, 2], [0, 3, 5, 6]],
      dr: [[d(FOUR, BACK, "o.o.o.o.o.o.o.o.", OFF), d(FOUR, BACK, "o.o.o.o.o.o.o.oo", OFF, ".......x..x.....")], [d(FOUR, EMPTY, "..o...o...o...o.", EMPTY)], [d(FOUR, "....X..o....X.o.", H16, OFF, "..x..x....x..x..")]],
      ba: [["..0-..0-..0-..7-"], ["0-....0-..0-...."], ["0-.0-.0-.7-.0-4-"]], co: [["x--x--x-..x--x--"], ["x-------........"], ["..x-..x-..x-..x-"]],
      tu: [["4-.4-.4-2-.2-...", "5-.5-.5-4-.2-...", "4-.4-.4-6-.4-...", "3-.3-.1-3-.1-..."], ["....4---........", "....5---....4---", "....4---........", "....3---....1---"], ["7-.7-.4-7-.9-...", "9-.9-.7-5-.7-...", "9-.9-.6-9-.b-...", "a-.a-.8-6-.8-..."]],
      ex: [["3..4..5..4..3..4"], ["....3......4...."], ["0.3.1.4.2.5.1.4."]] },
    trap: { n: "Trap", c: "#a98bff", d: "Big bass, fast hats", bpm: [132, 152], kit: "trap", i: ["sub", "strings", "bell", "choir"], m: "harm", key: 1, oc: 0, sw: 0, du: .3, ch: 3, g: [-1, -2, -12, -7, -14], rv: [.05, 0, .35, .35, .4], dl: [0, 0, 0, .22, .1], room: [2.1, .45],
      pr: [[0, 0, 5, 4], [0, 3, 5, 4], [0, 5, 0, 4]],
      dr: [[d("X.....x...x.....", "........X.......", "x.x.x.x.x.x.x.r."), d("X..x......x..x..", "........X.......", "x.x.r.x.x.xxx.r.", EMPTY, "..............x.")], [d("X.........x.....", "........X.......", "x...x...x...x...")], [d("X.x...x..x..x...", "........X......o", "x.r.x.xxx.r.xrxr", "......x.........")]],
      ba: [["0-----0---4-----", "0--0------7-0---"], ["0---------------"], ["0---0-7-0---4-2-", "0--0--0-7---4---"]], co: [["x---------------"], ["x-------x-------"], ["x-----x---x-----"]],
      tu: [["7---4---5-4-2---", "4---2---1-2-4---", "7---5---9-7-5---", "8---6---4---6-8-"], ["4-------........", "2-------4-------", "5-------........", "6-------8-------"], ["7.4.2.4.7.4.2.4.", "7.4.2.4.9.7.4.2.", "9.7.5.7.9.7.5.7.", "8.6.4.6.b.8.6.4."]],
      ex: [["0-------1-------"], ["0---------------"], ["0---1---2---1---"]] },
    afro: { n: "Afro", c: "#ff9a2e", d: "Warm drums that make you move", bpm: [106, 116], kit: "afro", i: ["log", "keys", "marimba", "flute"], m: "minor", key: 2, oc: 0, sw: .12, du: .25, ch: 7, g: [-1, -3, -7, -4, -13], rv: [.1, .02, .2, .25, .45], dl: [0, 0, .05, .2, .35], room: [1.6, .5],
      pr: [[0, 6, 5, 6], [0, 3, 6, 5], [5, 6, 0, 0]],
      dr: [[d("X...x...X...x...", "...x..x....x..x.", "xoxoxoxoxoxoxoxo", EMPTY, "x.....x..x....x."), d("X...x...X...x..x", "...x..x....x..x.", "xoxoxoxoxoxoxoxo", "......x.......x.", "x..x..x..x..x.xx")], [d("X.......X.......", "...x..x....x....", "xoxoxoxoxoxoxoxo")], [d("X..x..x.X..x..x.", "...x..x....x..x.", "xoxoxoxoxoxoxoxo", "..x...x...x...x.", "xx.x..xx.x..x.xx")]],
      ba: [["0-.0..0-...0-.4-", "0-.0..7-..4-0-.."], ["0-----....0-...."], ["0-.0-.0-0-.4-.7-"]], co: [["x--.x--.....x-..", "x--.x--...x-...."], ["x---------------"], ["x-.x-.x-..x-.x-."]],
      tu: [["4..2..4...5..4..", "3..1..3...4..3..", "2..0..2...4..2..", "1..3..4...3..1.."], ["4.....2.........", "3.....1.........", "2.....4.........", "3.....4........."], ["7..4..5.7..9..7.", "6..3..4.6..8..6.", "5..2..4.5..7..5.", "6..8..a.8..6..8."]],
      ex: [["....2---....1---"], ["........2-----1-"], ["2---1---0---1-2-"]] },
    pop: { n: "Pop", c: "#ff8fc4", d: "Bright and easy to sing to", bpm: [100, 124], kit: "pop", i: ["synthb", "saws", "pluck", "bell"], m: "major", key: 7, oc: 12, sw: 0, du: .5, ch: 9, g: [0, -4, -8, -4, -14], rv: [.05, 0, .18, .25, .4], dl: [0, 0, 0, .22, .3], room: [1.8, .5],
      pr: [[0, 4, 5, 3], [5, 3, 0, 4], [3, 4, 5, 0]],
      dr: [[d("X..x..x.X.x.....", BACK, E8, EMPTY, "....x.......x..."), d("X..x..x.X.x...x.", BACK, E8, "..............x.", "....x.......x...")], [d("X.......X.x.....", "....o.......o...", "x...x...x...x...")], [d(FOUR, BACK, H16, OFF, "....x.......x..x")]],
      ba: [["0-0-0-0-0-0-0-0-"], ["0-------........"], ["0-.0-.0-0-7-4-2-"]], co: [["x--.x--.x-x---..", "x--.x--.x---x---"], ["x---------------"], ["x-.x-.x-x-.x-.x-"]],
      tu: [["4.4.5.4...2.0...", "4.4.5.4...1.1...", "2.2.4.5...4.2...", "3---2-0-....0.2."], ["0.......2.4.....", "1.......4.......", "0.......2.4.....", "3.......2......."], ["4-7-.9-7-.4-5---", "4-6-.8-6-.4-1---", "5-7-.9-7-.5-4---", "3-5-.7-5-.3-2---"]],
      ex: [["3.4.5.4.3.4.5.4."], ["3.......4......."], ["0.1.2.3.4.5.4.3."]] },
    wave: { n: "Night drive", c: "#ff6fae", d: "Neon lights, like the eighties", bpm: [88, 108], kit: "retro", i: ["synthb", "pad", "lead", "pluck"], m: "minor", key: 4, oc: 0, sw: 0, du: .4, ch: 3, g: [0, -4, -8, -7, -12], rv: [.14, 0, .2, .3, .3], dl: [0, 0, 0, .28, .25], room: [2.2, .4],
      pr: [[5, 6, 0, 0], [0, 5, 2, 6], [0, 3, 5, 4]],
      dr: [[d("X.......X.......", BACK, E8), d("X.......X.x.....", "....X.......X.xx", E8, "..............x.")], [d("X.......X.......", EMPTY, "x...x...x...x...")], [d(FOUR, BACK, H16, OFF, "..............xx")]],
      ba: [["0.0.0.0.0.0.0.0."], ["0-------0-------"], ["0.0.7.0.0.7.0.4."]], co: [["x---------------"], ["x-------x-------"], ["x--x--x---x--x--"]],
      tu: [["9-----7-9---a---", "8-----6-8---9---", "7-------4-----6-", "7-----8-9---8---"], ["5-------........", "6-------........", "4-----------2---", "4---------------"], ["9-9-7-9-..a-9-7-", "8-8-6-8-..9-8-6-", "7-7-4-7-..9-7-4-", "b---a---9---8---"]],
      ex: [["0.1.2.3.2.1.2.3."], ["0...2...3...2..."], ["3.2.1.0.3.2.1.2."]] },
    latin: { n: "Reggaeton", c: "#2fd191", d: "The beat from every beach party", bpm: [88, 100], kit: "latin", i: ["sub", "strings", "guitar", "marimba"], m: "minor", key: 11, oc: 0, sw: 0, du: .3, ch: 3, g: [0, -3, -11, -1, -10], rv: [.05, 0, .2, .22, .35], dl: [0, 0, 0, .16, .25], room: [1.5, .5],
      pr: [[5, 2, 6, 0], [0, 5, 2, 6], [0, 6, 5, 4]],
      dr: [[d(FOUR, "...X..X....X..X.", "o.o.o.o.o.o.o.o."), d("X...X...X...X.x.", "...X..X....X..XX", "o.o.o.o.o.o.o.o.", EMPTY, "............x.x.")], [d("X.......X.......", "...x..x....x..x.")], [d(FOUR, "...X..X....X..X.", H16, "..x...x...x...x.", "x..x..x...x.x...")]],
      ba: [["0--0--0-0--0--0-"], ["0-------0-------"], ["0--0--7-0--4--0-"]], co: [["x---------------"], ["x--.....x--....."], ["x--x--x-x--x--x-"]],
      tu: [["7..7..5.7..9....", "6..6..4.6..4....", "8..8..6.8..6....", "7..4..2.4......."], ["5.....7.........", "4.....6.........", "6.....8.........", "4.....2........."], ["9..7..5.9..7..9.", "9..6..4.9..6..8.", "8..6..3.8..6..8.", "7..4..2.7..8..9."]],
      ex: [["..2...2...3...2."], ["......3........."], ["0..2..3.0..2..3."]] },
    dnb: { n: "Drum and bass", c: "#c3ef38", d: "Very fast drums, slow dreams", bpm: [168, 176], kit: "jungle", i: ["reese", "pad", "harp", "choir"], m: "minor", key: 5, oc: 0, sw: 0, du: .35, ch: 9, g: [0, -5, -8, 1, -14], rv: [.06, 0, .3, .35, .45], dl: [0, 0, 0, .3, .1], room: [2.3, .4],
      pr: [[0, 5, 6, 4], [5, 6, 0, 2], [0, 2, 6, 3]],
      dr: [[d("X.........X.....", BACK, "x.x.x.x.x.x.x.x.", EMPTY, ".......x.x......"), d("X.........X..x..", "....X..o....X...", "x.x.x.x.x.x.x.x.", "..............x.", ".......x.x.....x")], [d("X.........X.....", "....X.......X...", "x...x...x...x...")], [d("X.x.......X.....", "....X..o.o..X..o", H16, "......x.........", ".......x.x....x.")]],
      ba: [["0-------..0-----", "0-----7---4-----"], ["0---------------"], ["0--0--0--.4--7--"]], co: [["x---------------"], ["x-------x-------"], ["x---..x---..x---"]],
      tu: [["4-------7-------", "9-------7-------", "8-------6-----7-", "8-------4-------"], ["4---------------", "5---------------", "6---------------", "4---------------"], ["4-7-9-7-4-7-9-b-", "5-7-9-7-5-7-9-b-", "6-8-a-8-6-8-a-8-", "4-6-8-6-4-6-8-b-"]],
      ex: [["0---------------"], ["2---------------"], ["0-------2-------"]] },
    calm: { n: "Calm piano", c: "#9ccfff", d: "Slow and beautiful", bpm: [60, 78], kit: "soft", i: ["finger", "strings", "piano", "harp"], m: "major", key: 0, oc: 0, sw: 0, du: 0, ch: 9, g: [-9, -9, -11, -1, -9], rv: [.3, .05, .4, .3, .45], dl: [0, 0, 0, .1, .22], room: [2.6, .4],
      pr: [[0, 5, 3, 4], [5, 3, 0, 4], [0, 4, 5, 3]],
      dr: [[d("x.........x.....", "........x.......", "o.o.o.o.o.o.o.o.")], [d("x...............", EMPTY, EMPTY)], [d("x.....x...x.....", "....x.......x...", E8)]],
      ba: [["0-------0---4---"], ["0---------------"], ["0---4---7---4---"]], co: [["x---------------"], ["x-------x-------"], ["x-----x---x-----"]],
      tu: [["4-----5-4---2---", "5-----4-2---0---", "3-----4-5---7---", "6-------4-------"], ["2-------4-------", "0-------2-------", "3-------5-------", "4---------------"], ["4-7-9-7-4-7-b-9-", "5-7-9-7-5-7-9-7-", "3-5-7-5-3-5-7-9-", "8-6-4-6-8---4---"]],
      ex: [["0.1.2.3.4.3.2.1."], ["0...2...3...2..."], ["0.2.1.3.2.4.3.5."]] },
    funk: { n: "Funk", c: "#ffb000", d: "Happy bass and trumpets", bpm: [102, 118], kit: "funk", i: ["finger", "guitar", "brass", "organ"], m: "dorian", key: 4, oc: 0, sw: .12, du: .15, ch: 7, g: [0, -1, -5, -7, -11], rv: [.05, 0, .12, .18, .2], dl: [0, 0, .03, .08, .1], room: [1.2, .6],
      pr: [[0, 3, 0, 3], [0, 6, 3, 0], [1, 4, 0, 0]],
      dr: [[d("X..x......X..x..", "....X..o.o..X...", "x.xox.xox.xox.xo"), d("X..x......X.....", "....X..o.o..X..X", "x.xox.xox.xox...", "..............x.")], [d("X.........X.....", BACK, E8)], [d(FOUR, "....X..o.o..X..o", H16, OFF, "....x.......x...")]],
      ba: [["0-.0..7-..6-7-..", "0-.0..4-6-7-..6-"], ["0-....0-........"], ["0-7-0-7-0-7-6-7-"]], co: [["..x.x..x..x.x...", "..x.x..x....x.x."], ["..x.......x....."], ["x.x.xx.x..x.xx.x"]],
      tu: [["7-4-7-..9-7-....", "7-5-7-..8-7-5---", "7-4-7-..9-7-....", "a-9-7-..5-4-2---"], ["7-........4-....", "........5-7-....", "7-........4-....", "........7-5-...."], ["7.7.4.7.9.9.7.4.", "8.8.5.8.a.a.8.5.", "9.9.7.9.b.b.9.7.", "a.9.8.7.5.4.2.4."]],
      ex: [["..3-..3-..4-..3-"], ["3-------........"], ["3-.3-.4-.4-.5-4-"]] },
    arcade: { n: "Arcade", c: "#57dfe0", d: "Like an old video game", bpm: [136, 164], kit: "arcade", i: ["synthb", "chip", "chip", "chip"], m: "major", key: 0, oc: 12, sw: 0, du: .1, ch: 3, g: [-2, -5, -14, -8, -15], rv: [0, 0, .05, .08, .1], dl: [0, 0, 0, .15, .2], room: [.9, .5],
      pr: [[0, 5, 3, 4], [0, 3, 0, 4], [5, 3, 0, 4]],
      dr: [[d("X...x...X...x...", BACK, "x.x.x.x.x.x.x.x."), d("X...x...X.x.x...", "....X.......X.xx", "x.x.x.x.x.x.x.x.", EMPTY, "..............x.")], [d("X.......X.......", EMPTY, "x...x...x...x...")], [d("X.x.x...X.x.x...", BACK, H16, OFF)]],
      ba: [["0.7.0.7.0.7.0.7."], ["0-------0-------"], ["0.0.7.0.0.7.0.4."]], co: [["..x...x...x...x."], ["x---------------"], ["x.x...x.x.x...x."]],
      tu: [["0.2.4.7.4.2.4...", "5.7.9.7.5.4.5...", "3.5.7.a.9.7.5...", "6.4.6.8.b.8.6..."], ["4---2---0---2---", "2---0---5-------", "3---5---7---5---", "4---6---8-------"], ["7.7.4.7.9.7.4.2.", "9.9.7.9.b.9.7.5.", "a.a.7.a.9.7.5.3.", "8.8.6.8.9.8.6.4."]],
      ex: [["0.1.2.1.3.1.2.1."], ["0...1...2...1..."], ["3.2.1.2.3.2.1.0."]] },
  };
  const ids = Object.keys(S);

  // ---------- a whole song out of the loops: [name, how many times four bars, which loop each track plays] ----------
  const FORMS = [
    [["Intro", 1, "--A-B"], ["Verse", 2, "BAABB"], ["Build up", 1, "B-BAA"], ["Chorus", 2, "AAAAA"], ["Verse", 2, "BAAB-"], ["Chorus", 2, "AACAA"], ["Break", 1, "--A-C"], ["Big end", 2, "CCACA"], ["Outro", 1, "B-A-B"]],
    [["Intro", 1, "--B-A"], ["Chorus", 1, "AAAA-"], ["Verse", 2, "ABABB"], ["Build up", 1, "--CBA"], ["Chorus", 2, "AAAAA"], ["Break", 2, "-BBBC"], ["Chorus", 2, "CAAAA"], ["Big end", 1, "CCCCA"], ["Outro", 1, "-BB-A"]],
    [["Intro", 2, "--A-A"], ["Verse", 2, "BBABA"], ["Chorus", 2, "AAAAA"], ["Break", 1, "--BAB"], ["Verse", 2, "AAABC"], ["Chorus", 2, "AACAA"], ["Big end", 2, "CACCC"], ["Outro", 1, "--A-A"]],
  ];
  const clone = x => JSON.parse(JSON.stringify(x));
  const form = k => FORMS[k % FORMS.length].map(([n, r, m]) => ({ n, r, m }));
  // a fresh song in a style
  const make = (st, o = {}) => { const s = S[st]; return { v: 1, id: "", n: o.n || "My " + s.n.toLowerCase() + " song", st, bpm: o.bpm || Math.round((s.bpm[0] + s.bpm[1]) / 2), key: o.key == null ? s.key : o.key, m: o.m || s.m, pr: (o.pr || s.pr[0]).slice(), kit: o.kit || s.kit, i: (o.i || s.i).slice(), vol: [1, 1, 1, 1, 1],
    L: [clone(o.dr || s.dr), clone(o.ba || s.ba), clone(o.co || s.co), clone(o.tu || s.tu), clone(o.ex || s.ex)], now: o.now || "AAAAA", parts: form(o.f || 0) }; };

  // ---------- thinking up something new ----------
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const RH = ["x..x..x.x..x....", "x.x...x.x...x...", "x...x.x...x.....", "x-..x-x-..x-....", "x---..x---x-x---", "x-x-x---x-x-x---", "x.....x...x.x...", "x--x--x-x---....", "..x-x-x-..x-x---", "x-------x---x---", "x-x---x-x---x-x-", "x..x..x...x.x..."], RL = ["x-------........", "x---x-----------", "x-----x---......", "x---....x---....", "x-----------x---"];
  const inChord = (row, deg) => [0, 2, 4].includes((((row - deg) % 7) + 7) % 7);
  const near = (row, deg, lo = 0, hi = 11) => { for (let k = 0; k < 7; k++) for (const q of [row + k, row - k]) if (q >= lo && q <= hi && inChord(q, deg)) return q; return row; };
  // four bars: question, answer, question again, ending. Strong beats land on a note of the chord, so it always fits
  function tune(pr, r = Math.random, calm) {
    const a = pick(r, calm ? RL : RH), b = r() < .5 ? a : pick(r, calm ? RL : RH), end = pick(r, RL), mid = 3 + Math.floor(r() * 4); let shape = null;
    const bar = (rh, deg, keep) => { let p = mid, out = "", k = 0; const path = []; for (let i = 0; i < 16; i++) { const c = rh[i]; if (c !== "x") { out += c; continue; } if (keep && shape) p = shape[k % shape.length]; else if (k) p += pick(r, [-2, -1, -1, 1, 1, 2, 0, r() < .3 ? 4 : 1]) * (p > 9 ? -1 : 1); else p = mid + pick(r, [-1, 0, 2]); p = Math.max(1, Math.min(11, p)); if (i % 4 === 0 || !k || calm) p = near(p, deg, 1); path.push(p); out += DIG[p]; k++; } if (!shape) shape = path; return out; };
    return [bar(a, pr[0]), bar(b, pr[1]), bar(a, pr[2], true), bar(r() < .5 ? end : b, pr[3])];
  }
  const swapIn = (r, all, bars) => bars.map(b => { const v = b.split("/"), o = pick(r, pick(r, all)).split("/"); const k = pick(r, [0, 0, 2, 4]); v[k] = o[k]; return v.join("/"); });
  function idea(song, t, r = Math.random) {   // a new loop for one track that fits the song
    const s = S[song.st], any = k => pick(r, pick(r, ids.map(i => S[i][k])));
    if (t === 0) return swapIn(r, s.dr, clone(pick(r, s.dr)));
    if (t === 1) return clone(pick(r, r() < .6 ? s.ba : S[pick(r, ids)].ba));
    if (t === 2) return clone(pick(r, r() < .6 ? s.co : S[pick(r, ids)].co));
    if (t === 3) return tune(song.pr, r, r() < .25);
    return clone([pick(r, [any("ex"), Array.from({ length: 16 }, (_, i) => i % 2 ? "." : DIG[Math.floor(r() * 6)]).join("")])]);
  }
  const W1 = ["Midnight", "Golden", "Rainy", "Neon", "Paper", "Lost", "Silver", "Sunday", "Electric", "Hidden", "Tiny", "Broken", "Frozen", "Burning", "Secret", "Lazy", "Flying", "Crystal"], W2 = ["Mamak", "Highway", "Rooftop", "Satellite", "Lantern", "Umbrella", "Monsoon", "Tiger", "Window", "Engine", "Ocean", "Balcony", "Firefly", "Station", "Parachute", "Garden", "Kingdom", "Elevator"];
  function surprise(seed = Math.random() * 1e9 | 0, st) {
    const r = (typeof BS !== "undefined" ? BS : require("./synth.js")).rng(seed); st = st || pick(r, ids); const s = S[st], pr = pick(r, s.pr), o = make(st, { n: pick(r, W1) + " " + pick(r, W2), bpm: Math.round(s.bpm[0] + r() * (s.bpm[1] - s.bpm[0])), key: Math.floor(r() * 12), pr, f: Math.floor(r() * 3) });
    o.L[3] = [tune(pr, r), tune(pr, r, true), tune(pr, r)]; for (const t of [0, 1, 2, 4]) o.L[t] = o.L[t].map((l, k) => r() < .45 ? idea(o, t, r) : l); return o;
  }

  // ---------- the ready songs ----------
  const READY = [
    ["phonk", "Karak Highway 3AM", { bpm: 130, f: 0 }],
    ["lofi", "Rain on the Balcony", { bpm: 76, f: 2 }],
    ["house", "Rooftop Until Six", { bpm: 124, f: 0 }],
    ["trap", "Crown of Ice", { bpm: 140, f: 1 }],
    ["pop", "Say It Louder", { bpm: 116, f: 1 }],
    ["afro", "Mango Season", { bpm: 112, f: 0 }],
    ["wave", "Last Exit to the City", { bpm: 98, f: 2 }],
    ["latin", "Langkawi After Dark", { bpm: 94, f: 1 }],
    ["dnb", "Falling Upwards", { bpm: 174, f: 2 }],
    ["calm", "A Letter to Mum", { bpm: 68, f: 2 }],
    ["funk", "New Shoes", { bpm: 110, f: 0 }],
    ["arcade", "One More Coin", { bpm: 150, f: 1 }],
    ["phonk", "Boss Fight", { bpm: 145, f: 1, m: "phryg", key: 4, pr: [0, 0, 1, 0], i: ["hard808", "strings", "cowbell", "choir"], tu: [["7.7.4.7.8.7.4...", "7.7.4.7.9.8.7...", "8.8.5.8.a.8.5...", "7.7.4.7.8.7.4.2."], ["7.......7.......", "7.......4.......", "8.......8.......", "7.......4......."], ["7.b.7.b.9.8.7.4.", "7.b.7.b.9.8.7.9.", "8.a.8.a.b.a.8.5.", "9.8.7.4.2.4.7..."]] }],
    ["lofi", "Last Bus Home", { bpm: 82, f: 0, m: "minor", key: 9, pr: [0, 3, 6, 2], i: ["finger", "guitar", "piano", "flute"], tu: [["4---2-4-..7---4-", "5---3-5-..7---5-", "6---3-6-..8---6-", "9-----8-6---4---"], ["2-------....4---", "3-------........", "3-------....1---", "2---------------"], ["4-7-4-2-4-7-9-7-", "5-7-5-3-5-7-a-7-", "6-8-6-3-6-8-a-8-", "b---9---8---6---"]] }],
    ["house", "Golden Hour", { bpm: 120, f: 2, m: "major", key: 5, pr: [3, 4, 2, 5], i: ["donk", "keys", "pluck", "strings"], tu: [["7-.7-.5-7-.9-...", "8-.8-.6-8-.6-...", "6-.6-.4-6-.8-...", "9-.9-.7-5-......"], ["5-......7-......", "6-......4-......", "4-......6-......", "5-......7-......"], ["3.5.7.9.7.5.7.9.", "4.6.8.b.8.6.8.b.", "2.4.6.9.6.4.6.9.", "5.7.9.b.9.7.5.4."]] }],
    ["pop", "Paper Stars", { bpm: 102, f: 0, key: 2, pr: [5, 3, 0, 4], i: ["synthb", "piano", "lead", "harp"], tu: [["9---7-5---7-9---", "a---9-7---5-7---", "9---7-4---7-9---", "8-------6---8---"], ["5---....4---5---", "3---....5-------", "4---....2---4---", "4---....6-------"], ["5-7-9-9---9-7-5-", "3-5-7-a---a-9-7-", "4-7-9-b---b-9-7-", "8-9-8-6---6-8-9-"]] }],
  ].map(([st, n, o], k) => { const s = { ...make(st, { ...o, n }), id: "r" + k, ready: 1 }; if (st === "dnb") s.parts.forEach(p => { if (p.n !== "Outro") p.r *= 2; }); return s; });

  // a song from a link or from the phone's memory: take only what we know, so nobody can send something broken or harmful
  const BAR = [/^([xXor.]{16}\/){4}[xXor.]{16}$/, /^[02467.\-]{16}$/, /^[x.\-]{16}$/, /^[0-9ab.\-]{16}$/, /^[0-5.\-]{16}$/];
  function clean(o, insts, kits) {
    if (!o || typeof o !== "object" || !S[o.st]) return null; const b = make(o.st), num = (v, a, z, d) => typeof v === "number" && isFinite(v) ? Math.max(a, Math.min(z, v)) : d;
    b.n = String(o.n || "A song").replace(/\s+/g, " ").trim().slice(0, 40) || "A song"; b.id = /^[a-z0-9]{1,16}$/.test(o.id) ? o.id : ""; b.at = num(o.at, 0, 1e14, 0); b.bpm = Math.round(num(o.bpm, 50, 190, b.bpm)); b.key = Math.round(num(o.key, 0, 11, b.key)); if (Object.keys(MOODS).includes(o.m)) b.m = o.m; if (kits.includes(o.kit)) b.kit = o.kit;
    if (Array.isArray(o.pr) && o.pr.length === 4) b.pr = o.pr.map(v => Math.round(num(v, 0, 6, 0))); if (Array.isArray(o.i)) b.i = b.i.map((v, k) => insts.includes(o.i[k]) ? o.i[k] : v); if (Array.isArray(o.vol)) b.vol = b.vol.map((v, k) => num(o.vol[k], 0, 1.5, 1));
    if (Array.isArray(o.L)) b.L = b.L.map((tr, t) => tr.map((l, k) => { const q = o.L[t] && o.L[t][k]; return Array.isArray(q) && [1, 2, 4].includes(q.length) && q.every(x => typeof x === "string" && BAR[t].test(x)) ? q.slice() : l; }));
    const mask = m => typeof m === "string" && /^[-ABC]{5}$/.test(m); if (mask(o.now)) b.now = o.now; if (Array.isArray(o.parts)) b.parts = o.parts.filter(p => p && mask(p.m)).slice(0, 40).map(p => ({ n: String(p.n || "Part").slice(0, 16), r: Math.round(num(p.r, 1, 8, 1)), m: p.m })); return b;
  }

  const api = { clean, MOODS, TR, S, ids, VO, ROWS, BASS, DIG, EMPTY, READY, make, form, FORMS, tune, idea, surprise, inChord, clone };
  if (typeof module !== "undefined") module.exports = api; else window.SG = api;
})();

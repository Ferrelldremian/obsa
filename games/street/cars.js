// My Street GP: the cars, and which ones belong to which part of the world. Own designs and names, no real brands. The bodies are built by ../touge/carmodel.js
import { CARS as T } from "../touge/physics.js";
// new bodies, in the same way as SHAPE in carmodel.js: height of the car from the tail (0) to the nose (1), then where the glass and roof start and end
export const BODY = {
  rimba: { deck: [[0, .8], [.03, .95], [.2, .97], [.66, .93], [.93, .78], [1, .55]], cab: [.01, .07, .58, .76], H: 1.47, box: .4, lights: "square", doors: 4 },
  bayu: { deck: [[0, .76], [.04, 1], [.18, 1.02], [.66, .93], [.94, .78], [1, .55]], cab: [.13, .28, .56, .72], H: 1.45, box: .45, lights: "wide", doors: 4 },
  dune: { deck: [[0, .95], [.03, 1.12], [.15, 1.15], [.68, 1.1], [.95, 1.02], [1, .72]], cab: [.01, .05, .58, .7], H: 1.86, box: .2, lights: "square", doors: 4, rack: 1 },
  route: { deck: [[0, .74], [.04, 1], [.18, 1.02], [.58, .97], [.93, .87], [1, .6]], cab: [.1, .27, .46, .6], H: 1.34, box: .3, wing: "lip", lights: "wide", vents: 3, bonnet: "#17181b" },
  lido: { deck: [[0, .7], [.04, .96], [.3, 1], [.6, .78], [.88, .57], [1, .35]], cab: [.2, .42, .5, .78], H: 1.13, box: .6, wing: "low", lights: "slim", vents: 5, mid: 1, flare: .1 },
  brolly: { deck: [[0, .72], [.03, .86], [.2, .88], [.68, .86], [.94, .76], [1, .5]], cab: [.02, .1, .62, .76], H: 1.36, box: .5, lights: "round", two: 1 },
  cabbie: { deck: [[0, .8], [.04, 1], [.2, 1.02], [.68, 1], [.94, .92], [1, .6]], cab: [.03, .1, .55, .66], H: 1.8, box: .8, lights: "round", doors: 4, chrome: 1 },
  elba: { deck: [[0, .82], [.03, .98], [.2, 1], [.66, .92], [.93, .76], [1, .5]], cab: [.02, .09, .56, .74], H: 1.44, box: .5, wing: "lip", lights: "slim", doors: 4 },
  alpen: { deck: [[0, .78], [.03, .98], [.2, 1], [.64, .93], [.94, .8], [1, .54]], cab: [.02, .07, .56, .7], H: 1.43, box: .5, lights: "slim", doors: 4, vents: 3 },
  beira: { deck: [[0, .5], [.06, .8], [.24, 1], [.64, .94], [.88, .82], [1, .46]], cab: [.16, .36, .56, .68], H: 1.47, box: 1.9, lights: "round", chrome: 1, mid: 1 },
  outback: { deck: [[0, .74], [.04, 1.02], [.18, 1.04], [.64, .93], [.94, .8], [1, .55]], cab: [.14, .29, .55, .71], H: 1.42, box: .5, wing: "big", lights: "wide", doors: 4, vents: 3 },
};
const S = (len, wid, L, R, wf = .55) => ({ len, wid, L, R, wf });
// top (m/s), acc, grip, nitro, m: the arcade driving. pw: how strong it is in Real driving (1 = an ordinary fast car)
const own = [
  { id: "hatch", n: "Kerb Hopper", d: "Turns quickest", body: "elba", s: S(4.150, 1.780, 2.560, .315), top: 50, acc: 12.500, grip: 1.120, nitro: 1, pw: .95, c: ["#e0202c", "#f2f2ee", "#1b5fb0"], snd: 1.150 },
  { id: "you", n: "Night Coupe", d: "Good at everything", body: "tsubame", s: T.tsubame, top: 55, acc: 13.500, grip: 1.030, nitro: 1.100, pw: 1.150, c: ["#1f5fae", "#e0202c", "#d9dadc"], snd: 1 },
  { id: "car", n: "Boulevard GT", d: "Fastest on long roads", body: "oni", s: T.oni, top: 62, acc: 14, grip: .96, nitro: 1, pw: 1.450, c: ["#33363c", "#c9ccd1", "#0f3d2e"], snd: .86 },
  { id: "jeep", n: "Big Bumper", d: "Heavy. Shoves the others", body: "dune", s: S(4.700, 1.950, 2.780, .39), top: 53, acc: 12.500, grip: .97, nitro: 1.300, m: 1.900, pw: .95, c: ["#c97a2b", "#2f4a3a", "#e8e6de"], snd: .74 },
  { id: "rimba", n: "Rimba 1.3", d: "Tiny, light, squeezes through", at: "sea", s: S(3.650, 1.560, 2.420, .28, .6), top: 49, acc: 12.300, grip: 1.140, nitro: 1.100, m: .75, pw: .72, c: ["#e9e7e0", "#c1121f", "#f0b429"], snd: 1.250 },
  { id: "bayu", n: "Bayu GTi", d: "The family car with a secret", at: "sea", s: S(4.420, 1.710, 2.600, .31), top: 55, acc: 13.200, grip: 1.050, nitro: 1.050, pw: .98, c: ["#1d3f8f", "#e9e7e0", "#6d1220"], snd: 1.100 },
  { id: "dune", n: "Dune 4x4", d: "Big wheels, big shove", at: "me", s: S(4.850, 1.980, 2.850, .41), top: 55, acc: 13, grip: .96, nitro: 1.200, m: 2.100, pw: 1.150, c: ["#e6dcc4", "#15161a", "#7a1f1f"], snd: .72 },
  { id: "route", n: "Route V8", d: "All engine", at: "us", s: S(4.860, 1.920, 2.740, .35, .54), top: 61, acc: 14.500, grip: .94, nitro: 1, m: 1.250, pw: 1.450, c: ["#d3202a", "#1b3f8b", "#f2b705"], snd: .7 },
  { id: "lido", n: "Lido V12", d: "Fast and very low", at: "it", s: S(4.560, 2, 2.650, .345, .42), top: 64, acc: 14.500, grip: 1.060, nitro: .9, pw: 1.700, c: ["#c8102e", "#f4c20d", "#f2f2ee"], snd: 1.220 },
  { id: "brolly", n: "Brolly 1000", d: "The smallest thing on the grid", at: "uk", s: S(3.080, 1.440, 2.050, .255, .62), top: 48, acc: 12.300, grip: 1.180, nitro: 1.150, m: .65, pw: .7, c: ["#0f4d2f", "#c8102e", "#f0e9d8"], snd: 1.300 },
  { id: "cabbie", n: "Hackney", d: "A taxi that isn't stopping", at: "uk", s: S(4.580, 1.800, 2.880, .33), top: 51, acc: 12.300, grip: 1, nitro: 1.250, m: 1.700, pw: .85, c: ["#101114", "#3b0f17", "#1c2b4a"], snd: .8 },
  { id: "elba", n: "Elba RS", d: "Pointy. Loves corners", at: "eu", s: S(4.240, 1.810, 2.600, .32), top: 53, acc: 13.200, grip: 1.110, nitro: 1, pw: 1.100, c: ["#1746a2", "#f4c20d", "#e9e7e0"], snd: 1.120 },
  { id: "alpen", n: "Alpen Kombi", d: "An estate that keeps up with sports cars", at: "de", s: S(4.900, 1.870, 2.880, .34), top: 60, acc: 13.700, grip: 1.030, nitro: 1, m: 1.300, pw: 1.350, c: ["#7f8790", "#0e2a4a", "#4a5d3a"], snd: .88 },
  { id: "beira", n: "Beira 1300", d: "Round, slow off the line, hard to stop", at: "la", s: S(4.030, 1.550, 2.400, .32, .44), top: 51, acc: 12.300, grip: 1.090, nitro: 1.300, m: .8, pw: .74, c: ["#7ec8c4", "#f0e1b8", "#d9502e"], snd: 1.050 },
  { id: "outback", n: "Outback Six", d: "Long, loud, sideways", at: "au", s: S(4.880, 1.860, 2.830, .34), top: 59, acc: 14, grip: .97, nitro: 1.100, m: 1.200, pw: 1.300, c: ["#f28c1c", "#0b5d3b", "#23262b"], snd: .8 },
];
const jp = { kitsune: 1.080, tsubame: 1.040, hayate: 1.060, oni: .97, umi: 1.120, suzume: 1.150, daiku: 1.080, okami: 1, taka: .98, hibana: 1.080, kuma: .93, ryujin: 1.100 };
export const CARS = own.concat(Object.keys(jp).map(id => { const c = T[id], p = c.hp / c.m; return { id, n: c.name, d: c.about.split(". ")[0].replace(/\.$/, ""), at: "jp", body: id, s: c, top: Math.round(Math.min(63, 47 + p * 42)), acc: +(11.900 + Math.min(2.800, p * 7)).toFixed(1), grip: jp[id], nitro: 1, m: +(c.m / 1240).toFixed(2), pw: Math.min(1.600, .55 + p * 2.600), c: c.colors, snd: { rotary: 1.350, kei: 1.300, v8: .72, six: .92 }[c.snd] || 1.080 }; }));
for (const c of CARS) { c.body = c.body || c.id; c.m = c.m || 1; }
// where in the world. cars = the local ones first, taxi = colours of the taxis, van = the colour of delivery vans
export const PLACE = {
  sea: { n: "South-East Asia", cars: ["rimba", "bayu", "suzume", "daiku", "jeep", "you"], taxi: ["#c8102e", "#1f7fd0", "#f4c20d"], van: "#f2f2ee" },
  jp: { n: "Japan and East Asia", cars: ["kitsune", "tsubame", "hayate", "okami", "suzume", "ryujin", "daiku"], taxi: ["#14161c", "#1d7a4a", "#f2a51f"], van: "#f2f2ee" },
  uk: { n: "Britain", cars: ["brolly", "cabbie", "elba", "alpen", "hatch", "you"], taxi: ["#101114"], van: "#c8202a" },
  it: { n: "the Riviera and Italy", cars: ["lido", "elba", "brolly", "alpen", "umi", "hibana"], taxi: ["#f4f4f0"], van: "#e8e4da" },
  de: { n: "Middle Europe", cars: ["alpen", "elba", "lido", "bayu", "hatch", "kuma"], taxi: ["#efe6c8"], van: "#f4c20d" },
  eu: { n: "Europe", cars: ["elba", "alpen", "brolly", "hatch", "lido", "umi"], taxi: ["#17181c", "#f4f4f0"], van: "#f2f2ee" },
  me: { n: "the Middle East", cars: ["dune", "lido", "route", "jeep", "kuma", "car"], taxi: ["#e9dcc0"], van: "#f2f2ee" },
  us: { n: "North America", cars: ["route", "jeep", "dune", "car", "outback", "you"], taxi: ["#f6b800"], van: "#7a4a24" },
  la: { n: "Latin America", cars: ["beira", "hatch", "rimba", "elba", "route", "jeep"], taxi: ["#f6c800", "#f4f4f0"], van: "#f2f2ee" },
  au: { n: "Australia and New Zealand", cars: ["outback", "jeep", "route", "hatch", "bayu", "you"], taxi: ["#f4f4f0", "#f6b800"], van: "#e02a35" },
};
export function placeOf(lat, lon) { const i = (a, b, c, d) => lat >= a && lat <= b && lon >= c && lon <= d; return i(-11, 21.500, 92, 127) ? "sea" : i(21.500, 54, 100, 150) ? "jp" : i(5, 37, 63, 92) ? "sea" : i(49.850, 61, -11, 1.780) ? "uk" : i(36, 46.600, 7, 18.600) || i(43.300, 44, 6.500, 8) ? "it" : i(46.600, 55.200, 5.900, 17.500) ? "de" : i(12, 38, 34, 63) ? "me" : i(24, 72, -170, -52) ? "us" : i(-57, 24, -118, -34) ? "la" : i(-48, -10, 112, 180) ? "au" : "eu"; }
export const byId = id => CARS.find(c => c.id === id) || CARS[1];

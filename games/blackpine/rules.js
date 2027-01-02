// Blackpine for the phone: the rules. Nothing here draws or makes a sound, so tools/blackpine/test.mjs can play with it in node
import { BASE, MODS, UNIQ, RARE, STUFF, RECIPES, TREES, ABIL, STYLES, TEACH, CARS, TUNE, HOUSE, STORY, NAMES, RANKS, ODD, PLACES } from "./data.js";
export const MAXLV = 30, rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), pickOf = l => l[Math.floor(Math.random() * l.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const grow = l => 1 + .13 * (l - 1), need = l => Math.round(60 * Math.pow(l, 1.35) / 5) * 5, rankOf = l => RANKS[Math.min(RANKS.length - 1, Math.floor((l - 1) / 3))];
export const foeHp = (b, l) => b * 1.35 * (1 + .165 * (l - 1)), foeDmg = (b, l) => b * grow(l);
export const SKILL = {}; for (const k in TREES) for (const s of TREES[k].skills) SKILL[s.id] = { ...s, tree: k };
let uid = 0; const id = () => Date.now().toString(36) + (uid++).toString(36) + Math.floor(Math.random() * 1296).toString(36);

export function fresh() {
  const S = { v: 1, lv: 1, xp: 0, pts: 0, cash: 60, hp: 1, gear: {}, bag: [], stuff: { light: 90, band: 3, pick: 1, coffee: 1 }, sk: {}, ab: [], use: [null, null, null], st: ["street"], style: "street", stx: {}, les: {}, cars: [], car: null, tune: {}, house: { bed: 0, bench: 0, garden: 0, safe: 0 }, garden: 0, rest: 0,
    story: 0, step: 0, on: 0, job: null, board: null, pines: [], box: [], till: {}, camp: {}, shop: null, quick: "band", heat: 0, n: { kills: 0, jobs: 0, robs: 0, found: 0, made: 0, km: 0, down: 0 }, opt: { ease: 1, shake: 1, left: 0, sound: 1, music: 1, auto: 1, big: 0, gfx: 1 }, seen: {}, look: {}, paint: {}, past: "", grow: 0, soft: 0, pos: null, hour: 16.2, play: 0, at: 0 };
  S.gear.gun = make("pistol", 1, 0); S.gear.melee = make("crowbar", 1, 0); S.gear.coat = make("denim", 1, 0); S.gear.boots = make("sneakers", 1, 0); return S;
}
// an old or broken save never stops the game: what's missing is filled in
export function mend(o) {
  const S = fresh(); if (!o || typeof o !== "object" || !(o.lv >= 1)) return S;
  for (const k in S) if (o[k] !== undefined && (S[k] === null || typeof o[k] === typeof S[k] || o[k] === null)) S[k] = S[k] && typeof S[k] === "object" && !Array.isArray(S[k]) && o[k] ? (k === "gear" || k === "stuff" ? { ...o[k] } : { ...S[k], ...o[k] }) : o[k] === null && S[k] !== null && k !== "car" ? S[k] : o[k];
  const ok = i => i && BASE[i.b]; S.bag = (S.bag || []).filter(ok); for (const k in S.gear) if (!ok(S.gear[k])) delete S.gear[k];
  for (const k in S.stuff) if (!STUFF[k] || !(S.stuff[k] > 0)) delete S.stuff[k]; for (const k in S.sk) if (!SKILL[k]) delete S.sk[k]; S.ab = S.ab.filter(a => ABIL[a]); S.use = [0, 1, 2].map(i => S.ab.includes(S.use[i]) ? S.use[i] : null); S.st = S.st.filter(a => STYLES[a]); if (!S.st.includes(S.style)) S.style = "street"; S.cars = S.cars.filter(c => CARS[c]); if (!S.cars.includes(S.car)) S.car = S.cars[0] || null;
  return S;
}
// ---------- items ----------
export function make(b, lv, r, u) {
  const B = BASE[b], it = { id: id(), b, l: Math.max(1, Math.round(lv)), r, m: {} };
  if (u) { it.u = u; it.r = 4; it.m = { ...UNIQ[u].m }; }
  const can = Object.keys(MODS).filter(k => !(k in it.m) && MODS[k].on.split(" ").includes(B.s)); let n = u ? 1 : RARE[r].mods;
  while (n-- > 0 && can.length) { const k = can.splice(Math.floor(rnd(can.length)), 1)[0]; it.m[k] = roll(k, it.l, it.r); } return it;
}
export function roll(k, l, r) { const M = MODS[k], q = clamp(rnd() * .7 + r * .09, 0, 1), v = (M.a + (M.b - M.a) * q) * (M.grow ? 1 + M.grow * (l - 1) : 1); return M.dec ? Math.round(v * 10) / 10 : Math.round(v); }
export const nameOf = i => i.u ? UNIQ[i.u].n : BASE[i.b].n, textOf = i => i.u ? UNIQ[i.u].d : BASE[i.b].d, modText = (k, v) => MODS[k].t.replace("#", v);
export function drop(lv, luck = 0, slot) { // a random find. luck in percent
  const x = rnd() * 100 / (1 + luck / 100), r = x < 1.3 ? 4 : x < 7 ? 3 : x < 24 ? 2 : x < 62 ? 1 : 0;
  const list = Object.keys(BASE).filter(k => BASE[k].lv <= lv + 1 && (!slot || BASE[k].s === slot)); const w = list.map(k => 1 / (1 + Math.max(0, lv - BASE[k].lv) * .12) * (BASE[k].s === "gun" ? 1.5 : 1)); let t = rnd(w.reduce((a, b) => a + b, 0)), i = 0; while ((t -= w[i]) > 0 && i < list.length - 1) i++;
  if (r === 4) { const us = Object.keys(UNIQ).filter(u => !UNIQ[u].only && (!slot || BASE[UNIQ[u].b].s === slot) && BASE[UNIQ[u].b].lv <= lv + 3 && !["ledger", "harden", "ray", "voss", "crane"].includes(u)); if (us.length) { const u = pickOf(us); return make(UNIQ[u].b, lv, 4, u); } }
  return make(list[i], clamp(lv + Math.round(rnd(-1, 1)), 1, MAXLV + 2), Math.min(r, 3));
}
const up = i => 1 + .07 * (i.up || 0);
export const armOf = i => Math.round((BASE[i.b].arm || 0) * RARE[i.r].k * grow(i.l) * up(i)), dmgOf = i => BASE[i.b].dmg * RARE[i.r].k * grow(i.l) * up(i);
export const BASEC = i => RARE[i.r].c;
export const worth = i => Math.max(5, Math.round(BASE[i.b].price * [.5, 1, 1.7, 3, 6][i.r] * (1 + .12 * (i.l - 1)) * (1 + .15 * (i.up || 0))));
// ---------- everything a person can do, added up ----------
export function calc(S) {
  const T = { dmg: 0, melee: 0, crit: 5, critd: 60, rate: 0, reload: 0, mag: 0, range: 0, hp: 0, arm: 0, regen: 0, speed: 0, stam: 0, cdr: 0, kill: 0, xp: 0, cash: 0, luck: 0, gather: 0, quiet: 0, room: 20, x: {} }, k = (n, m = 1) => (S.sk[n] || 0) * SKILL[n].v * m;
  for (const s in S.gear) { const i = S.gear[s]; if (!i) continue; if (i.u) T.x[UNIQ[i.u].x] = s; T.room += BASE[i.b].room || 0; T.arm += BASE[i.b].arm ? armOf(i) : 0; if (s === "gun" || s === "side" || s === "melee") { for (const m of ["hp", "regen", "kill", "gather"]) T[m] += i.m[m] || 0; continue; } for (const m in i.m) T[m] += i.m[m]; }   // a weapon's own lines only count for that weapon
  T.dmg += k("steady"); T.reload += k("fastload"); T.range += k("longeye"); T.crit += k("sharp"); T.melee += k("knuckle"); T.stam += k("lungs"); T.quiet += k("soft"); T.gather += k("forage"); T.regen += k("mend"); T.luck += k("eye"); T.xp += k("learn"); T.room += k("room"); T.guard = k("guard");
  T.max = Math.round((100 * (1 + .11 * (S.lv - 1)) + T.hp) * (1 + k("tough") / 100)); T.soak = T.arm / (T.arm + 60 + 13 * S.lv); T.stamina = 100 * (1 + T.stam / 100); T.cdr = Math.min(50, T.cdr); T.quiet = Math.min(75, T.quiet); T.reload = Math.min(65, T.reload); return T;
}
export function gunOf(i, T) { // a gun in this person's hands
  if (!i) return null; const B = BASE[i.b], m = i.m, x = i.u && UNIQ[i.u].x;
  return { id: i.b, n: nameOf(i), dmg: dmgOf(i) * (1 + (T.dmg + (m.dmg || 0)) / 100), rate: B.rate * (1 + ((m.rate || 0) + T.rate) / 100), mag: Math.round(B.mag * (1 + (m.mag || 0) / 100)), reload: B.reload * (1 - Math.min(70, T.reload + (m.reload || 0)) / 100), range: B.range * (1 + (T.range + (m.range || 0)) / 100), wide: B.wide, many: B.many || 1, boom: B.boom, ammo: B.ammo, crit: T.crit + (m.crit || 0), critd: T.critd + (m.critd || 0), x };
}
export function handOf(i, T, S) { const B = i ? BASE[i.b] : { dmg: 12, rate: 2.2, range: 6.5 }, m = i ? i.m : {}; return { id: i ? i.b : "fist", dmg: (i ? dmgOf(i) : 12 * grow(S.lv)) * (1 + (T.melee + (m.melee || 0)) / 100), rate: B.rate, range: B.range, crit: T.crit + (m.crit || 0), critd: T.critd + (m.critd || 0), x: i && i.u && UNIQ[i.u].x }; }
export const power = (i, S) => { const B = BASE[i.b]; if (B.s === "gun") return Math.round(dmgOf(i) * (B.many || 1) * (B.rate * B.mag / (B.mag + B.rate * B.reload)) * (B.many ? .8 : 1) * (1 + Object.keys(i.m).length * .05)); if (B.s === "melee") return Math.round(dmgOf(i) * B.rate * (1 + Object.keys(i.m).length * .05)); return Math.round(armOf(i) + (B.room || 0) * 3 + Object.keys(i.m).length * 8 * grow(i.l) + i.r * 4); };
export const styleLv = (S, k = S.style) => Math.min(5, Math.floor(Math.sqrt((S.stx[k] || 0) / 40)));
// ---------- getting things ----------
export const have = (S, k) => S.stuff[k] || 0;
export function give(S, k, n = 1) { S.stuff[k] = clamp(have(S, k) + n, 0, STUFF[k].k === "ammo" ? 999 : 250); if (!S.stuff[k]) delete S.stuff[k]; }
export const canPay = (S, c, m = 1) => Object.keys(c).every(k => have(S, k) >= Math.ceil(c[k] * m)), pay = (S, c, m = 1) => { for (const k in c) give(S, k, -Math.ceil(c[k] * m)); };
export const full = S => S.bag.length >= calc(S).room;
export function take(S, it) { if (full(S)) return false; it.new = 1; S.bag.push(it); return true; }
export function xp(S, n) { // returns how many levels you went up
  n = Math.round(n * (1 + calc(S).xp / 100) * (S.rest > S.play ? 1 + S.house.bed * .05 : 1)); let up = 0; S.xp += n; while (S.lv < MAXLV && S.xp >= need(S.lv)) { S.xp -= need(S.lv); S.lv++; S.pts += 1; up++; } if (S.lv >= MAXLV) S.xp = Math.min(S.xp, need(MAXLV)); return up;
}
export function equip(S, it, to) {
  const s = BASE[it.b].s; if (it.l > S.lv + 3) return { ok: 0, why: "You need level " + (it.l - 3) }; to = s === "gun" ? to || (S.gear.gun && !S.gear.side ? "side" : "gun") : s;
  const old = S.gear[to]; S.bag = S.bag.filter(x => x !== it); S.gear[to] = it; delete it.new; if (old) S.bag.push(old); return { ok: 1, to };
}
export function strip(S, slot) { const it = S.gear[slot]; if (!it) return { ok: 0 }; delete S.gear[slot]; if (S.bag.length >= calc(S).room) { S.gear[slot] = it; return { ok: 0, why: "Your bag is full" }; } S.bag.push(it); return { ok: 1 }; }
const PARTS = { gun: ["scrap", "powder", "wire"], melee: ["scrap", "wood", "ore"], hat: ["cloth", "leather", "cloth"], coat: ["cloth", "leather", "ore"], gloves: ["cloth", "leather", "cloth"], boots: ["leather", "cloth", "scrap"], charm: ["ore", "wire", "ore"], pack: ["cloth", "leather", "cloth"] };
export function parts(S, it) { const p = PARTS[BASE[it.b].s], q = (1 + it.r * .8 + it.l * .08 + (it.up || 0) * .5) * (1 + (S.sk.strip || 0) * .15), o = {}; [1.8, 1, .6].forEach((w, i) => { const n = Math.round(q * w); if (n) o[p[i]] = (o[p[i]] || 0) + n; }); if (it.r >= 3) o.gem = it.r - 2; return o; }
export function scrapIt(S, it) { if (it.k) return { ok: 0, why: "It's locked" }; const o = parts(S, it); S.bag = S.bag.filter(x => x !== it); for (const k in o) give(S, k, o[k]); return { ok: 1, got: o }; }
// ---------- making ----------
const thrift = S => 1 - (S.sk.smith || 0) * .06;
export const costOf = (S, c) => { const o = {}; for (const k in c) o[k] = Math.max(1, Math.ceil(c[k] * (k === "gem" ? 1 : thrift(S)))); return o; };
export function craft(S, r) {
  const c = costOf(S, r.c); if ((r.lv || 1) > S.lv) return { ok: 0, why: "You need level " + r.lv }; if (!canPay(S, c)) return { ok: 0, why: "You don't have everything yet" }; if (r.g && full(S)) return { ok: 0, why: "Your bag is full" };
  pay(S, c); S.n.made++; if (r.o) { give(S, r.o, r.n); return { ok: 1, n: r.n }; } const it = make(r.g, S.lv, rnd() < .12 + S.house.bench * .08 ? 3 : 2); S.bag.push(it); return { ok: 1, it };
}
export const upCost = it => { const n = (it.up || 0) + 1, q = 1 + it.l * .12, s = BASE[it.b].s; return s === "gun" || s === "melee" ? { scrap: Math.round(3 * n * q), ore: Math.round(2 * n * q), ...(n > 3 ? { wire: n } : {}) } : { cloth: Math.round(3 * n * q), leather: Math.round(1.6 * n * q), ...(n > 3 ? { ore: n * 2 } : {}) }; };
export const upMax = S => 2 + S.house.bench;
export function improve(S, it) { if ((it.up || 0) >= upMax(S)) return { ok: 0, why: S.house.bench < 3 ? "Build a better bench at home first" : "It can't get any better" }; const c = costOf(S, upCost(it)); if (!canPay(S, c)) return { ok: 0, why: "You don't have everything yet" }; pay(S, c); it.up = (it.up || 0) + 1; return { ok: 1 }; }
export function change(S, it, k) { const n = it.r; if (have(S, "gem") < n) return { ok: 0, why: "You need " + n + (n > 1 ? " blue stones" : " blue stone") }; const can = Object.keys(MODS).filter(q => !(q in it.m) && MODS[q].on.split(" ").includes(BASE[it.b].s)); if (!can.length || !(k in it.m)) return { ok: 0 }; give(S, "gem", -n); const q = pickOf(can), m = {}; for (const o in it.m) if (o === k) m[q] = roll(q, it.l, it.r); else m[o] = it.m[o]; it.m = m; return { ok: 1, k: q }; }
// ---------- skills and lessons ----------
export const inTree = (S, t) => TREES[t].skills.reduce((a, s) => a + (S.sk[s.id] || 0), 0);
export function learn(S, k) { const s = SKILL[k], n = S.sk[k] || 0; if (S.pts < 1) return { ok: 0, why: "You have no skill points" }; if (n >= s.max) return { ok: 0, why: "You know everything about it" }; if (inTree(S, s.tree) < (s.need || 0)) return { ok: 0, why: "Put " + s.need + " points into " + TREES[s.tree].n + " first" }; S.sk[k] = n + 1; S.pts--; return { ok: 1 }; }
export const resetCost = S => 100 * S.lv; export function unlearn(S) { const c = resetCost(S); if (S.cash < c) return { ok: 0, why: "It costs $" + c }; S.cash -= c; for (const k in S.sk) S.pts += S.sk[k]; S.sk = {}; return { ok: 1 }; }
export const lesson = (S, who, i) => { const L = TEACH[who].l[i], done = (S.les[who] || 0) > i, next = (S.les[who] || 0) === i; return { ...L, done, next, can: next && S.lv >= L.lv && S.cash >= L.cost, why: done ? "" : !next ? "Learn the one before first" : S.lv < L.lv ? "From level " + L.lv : S.cash < L.cost ? "You need $" + L.cost : "" }; };
export function passed(S, who, i) { const L = TEACH[who].l[i]; if ((S.les[who] || 0) !== i) return; S.les[who] = i + 1; if (L.ab && !S.ab.includes(L.ab)) { S.ab.push(L.ab); const f = S.use.indexOf(null); if (f >= 0) S.use[f] = L.ab; } if (L.st && !S.st.includes(L.st)) { S.st.push(L.st); S.style = L.st; } return xp(S, 60 + 30 * L.lv); }
// ---------- shops ----------
export const buyK = S => 1 - (S.sk.haggle || 0) * .03, sellK = S => .32 * (1 + (S.sk.haggle || 0) * .06) * (calc(S).x.rich ? 1.15 : 1);
export const SHOPS = { guns: { stock: ["light", "heavy", "shell", "nade"], slots: ["gun", "gun", "gun", "melee", "coat"] }, store: { stock: ["band", "coffee", "pick", "cloth", "oil", "smoke", "powder"], slots: ["hat", "gloves", "boots", "pack", "coat"] }, clinic: { stock: ["band", "kit", "tonic"], slots: [] }, diner: { stock: ["coffee", "stew", "trout"], slots: [] }, garage: { stock: ["repair", "scrap", "oil"], slots: [] }, jewel: { stock: ["gem"], slots: ["charm", "charm"] } };
export function shop(S, k, now) { // the shelves change every 15 minutes you play, or when you go up a level
  const g = Math.floor(now / 900); if (!S.shop || S.shop.g !== g || S.shop.lv !== S.lv) { S.shop = { g, lv: S.lv }; } if (!S.shop[k]) S.shop[k] = SHOPS[k].slots.map(s => { const it = drop(S.lv, 25, s); return it; }); return S.shop[k];
}
export const priceOf = (S, it) => Math.round(worth(it) * 1.5 * buyK(S)), sellOf = (S, it) => Math.max(1, Math.round(worth(it) * sellK(S)));
export const stuffPrice = (S, k) => Math.max(1, Math.round(STUFF[k].v * (STUFF[k].k === "ammo" ? 1 : 1.3) * buyK(S) * (1 + .05 * (S.lv - 1) * (STUFF[k].k === "res" ? 0 : 1)))), stuffSell = (S, k) => Math.max(1, Math.round(STUFF[k].v * .55 * (1 + (S.sk.haggle || 0) * .06)));
export function buyItem(S, k, it) { const p = priceOf(S, it); if (S.cash < p) return { ok: 0, why: "You need $" + p }; if (full(S)) return { ok: 0, why: "Your bag is full" }; S.cash -= p; S.shop[k] = S.shop[k].filter(x => x !== it); it.new = 1; S.bag.push(it); return { ok: 1 }; }
export function buyStuff(S, k, n = 1) { const p = stuffPrice(S, k) * n; if (S.cash < p) return { ok: 0, why: "You need $" + p }; S.cash -= p; give(S, k, n); return { ok: 1 }; }
export function sellItem(S, it) { if (it.k) return { ok: 0, why: "It's locked" }; const p = sellOf(S, it); S.cash += p; S.bag = S.bag.filter(x => x !== it); return { ok: 1, n: p }; }
export const tuneCost = (S, k) => Math.round(TUNE[k].cost * Math.pow(1.85, S.tune[k] || 0) * buyK(S) / 10) * 10;
// ---------- the board ----------
export function board(S) {
  if (S.board && S.board.length) return S.board; const l = S.lv, out = [], spots = Object.keys(PLACES).filter(k => PLACES[k].lv && PLACES[k].lv <= l + 2), kinds = ["contract", "gather", "rush", ...(l > 3 ? ["getaway", "wreck"] : [])]; let a = pickOf(kinds), b; do b = pickOf(kinds); while (b === a); let c; do c = pickOf(kinds); while (c === a || c === b);
  for (const k of [a, b, c]) { const q = { k, lv: l, pay: Math.round(90 * grow(l) * rnd(1, 1.5) * (k === "contract" ? 1.5 : k === "wreck" ? 1.5 : 1) / 10) * 10, xp: Math.round(40 + need(l) * .2) };
    if (k === "contract") { q.at = pickOf(spots.length ? spots : ["park"]); q.who = pickOf(NAMES); q.t = ODD[k].t.replace("@", q.who); } else if (k === "wreck") { q.at = pickOf(spots.length ? spots : ["park"]); q.t = ODD[k].t.replace("@", PLACES[q.at].n); } else if (k === "rush") { q.to = pickOf(["look", "casino", "mill", "farm", "gas", "park"]); q.t = ODD[k].t.replace("@", PLACES[q.to].n); } else if (k === "gather") { const r = ["wood", "herb", "shroom", "scrap", "ore", "leather", "fish"]; q.r = pickOf(l < 4 ? r.slice(0, 4) : r); q.n = Math.round(({ leather: 4, fish: 3, ore: 7 }[q.r] || 9) + l * .4); q.t = ODD[k].t.replace("@", q.n + " " + STUFF[q.r].n.toLowerCase()); } else { q.n = clamp(1 + Math.floor(l / 5), 1, 5); q.t = ODD[k].t; }
    out.push(q); } return S.board = out;
}
export const storyNow = S => STORY[S.story] || null;
export const score = S => Math.round(S.lv * 100 + S.story * 250 + S.n.jobs * 20 + S.pines.length * 50 + S.n.robs * 10);

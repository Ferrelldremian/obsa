// Spellfists on one phone: two people next to each other in front of one camera, one hand each. The left half of the picture is one player, the right half is the other.
// The rules are the same as in every duel (core.js, with duel set). "me" is the player on the left, "foe" the one on the right.
import * as T from "../../vendor/three.module.min.js";
import { EL, SPELLS, COMBO } from "./core.js";
import { byId, sign, steady } from "../hands/signs.js";
const { sin, min, max, abs, PI } = Math, V = T.Vector3, WHO = ["me", "foe"], NAME = ["Left", "Right"], ix = w => w === "me" ? 0 : 1;
const PADS = ["one", "two", "three", "horns", "fist", "shaka", "ring", "thumb"];
const TAGS = [["stun", "Stuck", "#ffd43a"], ["slow", "Slow", "#6fd3ff"], ["burn", "Hurting", "#ff6b2c"], ["armor", "Ice wall", "#6fd3ff"], ["skin", "Stone skin", "#c08c5a"], ["mirror", "Mirror", "#ff8fb4"], ["feather", "Feather", "#a9ead0"], ["echo", "Echo", "#ff8fb4"], ["regen", "Healing", "#ff8fb4"], ["blind", "Blindfold", "#a19bb0"], ["doom", "Doom", "#ff5a5a"]];

export function pairs(X) {
  // X: what main.js lends (see the bottom of that file)
  const { A, scene, chip, cast, tone, hiss, drum, NOTE, burst, flash, titan, $, pic, HS } = X, B = [null, null], look = ["", ""], sh = [A.shield("#7fe0ff"), A.shield("#ffd98a")], duo = document.createElement("div"); sh.forEach(s => scene.add(s.g)); duo.id = "duo"; duo.hidden = true; $("hud").append(duo);
  const P = { on: false, pal: [0, 0], oy: 0, wide: 1 }, st = [0, 1].map(() => ({ k: null, palm: -9, down: false, until: 0, tap: 0, seen: 0, say: 0, wipe: 0, cur: "" })); let C = [];   // C: the parts of the screen of each player
  const body = w => B[ix(w)], other = w => w === "me" ? "foe" : "me", front = w => body(w).chest().add(new V(w === "me" ? .75 : -.75, 0, .35)), size = () => X.H < 560 ? .95 : .82;

  // ---------- the two wizards, turned to each other ----------
  P.show = (a, b, where) => { [a, b].forEach((o, i) => { const key = o.look + o.gl.join(); if (B[i] && look[i] === key) return void B[i].stand(); if (B[i]) { B[i].g.removeFromParent(); B[i].free(); } look[i] = key; B[i] = A.foe(o.look, o.gl); scene.add(B[i].g); }); P.on = true; document.body.classList.add("pair"); X.stage(where, [a.gl, b.gl]); P.layout(); };
  P.stop = () => { if (!P.on) return; P.on = false; document.body.classList.remove("pair"); duo.hidden = true; B.forEach((b, i) => { b.g.removeFromParent(); b.free(); B[i] = null; look[i] = ""; sh[i].g.visible = false; }); X.unstage(); };
  // the wizards stand in the free part of the screen, between the bars and the books
  P.layout = () => { if (!P.on) return; const { W, H } = X, a = W / H, fighting = X.mode === "fight", bt = fighting ? duo.querySelector(".db") : null, top = fighting ? (H < 560 ? 90 : 118) : H * .1, low = bt && bt.offsetHeight ? H - bt.offsetHeight - 8 : fighting ? H * .7 : H * .42, f = W < H ? 56 : 42, half = Math.tan(f * PI / 360), room = max(120, low - top); P.d = max(2.1 / (half * a), 3.5 * H / (2 * half * room), 5.2); P.oy = (H / 2 - (top + low) / 2) + 6; P.wide = min(2.6, max(1.12, half * P.d * a * .56)); B.forEach((b, i) => { b.g.position.set(i ? P.wide : -P.wide, 0, -2); b.g.rotation.y = i ? -.62 : .62; b.g.scale.setScalar(size()); }); X.cam.setViewOffset(W, H, 0, P.oy, W, H); };
  P.camera = (rig, cam, k, r, t) => { rig.position.set((r() - .5) * k + sin(t * .4) * .06, 1.75 + (r() - .5) * k, -2 + P.d); cam.lookAt(0, 1.32, -2); };
  P.aim = q => { q.a = body(q.from).palm(); q.b = body(other(q.from)).chest(); q.b.x += q.from === "me" ? -.2 : .2; };

  // ---------- what each player sees on their half ----------
  P.fight = () => {
    const G = X.G, D = X.D; duo.hidden = false; st.forEach(s => Object.assign(s, { palm: -9, down: false, until: 0, tap: 0, seen: performance.now() / 1000, say: 0, wipe: 0, cur: "" }));
    duo.innerHTML = `<div class="dt">${[0, 1].map(i => `<div class="p${i}"><b class="ink">${NAME[i]}<span class="pips">${[0, 1].map(n => `<u class="${n < D.sc[i] ? "on" : ""}"></u>`).join("")}</span></b><div class="bar" style="--c:#e0263b"><u></u><i></i></div><div class="bar s" style="--c:#7fe0ff"><i></i></div><div class="bar s" style="--c:#b48cff"><i></i></div><div class="tags"></div></div>`).join(`<div class="dc"><button aria-label="Pause" data-b="pz"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button><button aria-label="Change the camera view" data-b="vw"><svg viewBox="0 0 24 24" stroke-linejoin="round"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.500"/></svg></button></div>`)}</div>
      <div class="ds">${[0, 1].map(i => `<div class="p${i}"><div class="sq"></div><p class="ink"></p></div>`).join("")}</div><div class="db">${[0, 1].map(i => `<div class="p${i}"><div class="bk2"></div><div class="pd"></div></div>`).join("")}</div>`;
    duo.querySelectorAll("[data-b]").forEach(b => b.onclick = () => $(b.dataset.b).click());
    C = [0, 1].map(i => { const q = s => duo.querySelector(s.replace("@", ".p" + i)), h = duo.querySelectorAll(`.dt .p${i} .bar`); return { hp: h[0], gd: h[1], pw: h[2], tags: q(".dt @ .tags"), sq: q(".ds @ .sq"), say: q(".ds @ p"), bk: q(".db @ .bk2"), pd: q(".db @ .pd"), k: "" }; });
    [0, 1].forEach(pad); P.hud();
  };
  // buttons: nine for each player, so one thumb each
  function pad(i) {
    const p = C[i].pd, w = WHO[i], s = st[i]; p.innerHTML = PADS.map(id => `<button data-k="${id}" aria-label="${NAME[i]}: ${byId[id].n}">${pic(id)}</button>`).join("") + `<button class="pm" aria-label="${NAME[i]}: Shield">${pic("palm")}</button>`;
    p.querySelectorAll("[data-k]").forEach(b => b.onpointerdown = () => tap(i, b.dataset.k)); const m = p.querySelector(".pm"); m.onpointerdown = e => { try { m.setPointerCapture(e.pointerId); } catch (x) {} s.down = true; s.until = performance.now() + 1100; m.classList.add("dn"); }; m.onpointerup = m.onpointercancel = () => { s.down = false; m.classList.remove("dn"); };
  }
  function tap(i, id) { const s = st[i], w = WHO[i], n = performance.now(), gap = X.G && X.G[w].slow > 0 ? 700 : 400; if (n - s.tap < gap) { const d = gap - (n - s.tap); if (d < 330) setTimeout(() => tap(i, id), d + 5); return; } s.tap = n; made(i, id); }
  P.tap = tap; const live = () => X.G && X.mode === "fight" && !X.paused && !X.ending && !X.counting();
  function made(i, id) { if (!live()) return ""; return X.G.sign(id, WHO[i]); }
  const say = (w, t, ms = 900) => { const i = ix(w); if (!C[i]) return; C[i].say.textContent = t; st[i].say = performance.now() + ms; };

  // ---------- two hands in one picture: each belongs to the half it is in ----------
  P.seen = (t, r) => {
    const G = X.G, now = [null, null]; for (const k of HS.live) { if (k.t !== t || !k.lm) continue; const x = (k.lm[0].x + k.lm[9].x) / 2; k.sd = k.sd == null ? (x < .5 ? 0 : 1) : k.sd === 0 && x > .57 ? 1 : k.sd === 1 && x < .43 ? 0 : k.sd; if (!now[k.sd] || k.size > now[k.sd].size) now[k.sd] = k; }
    now.forEach((k, i) => { const s = st[i], w = WHO[i]; s.k = k; if (k) { s.seen = t; const g = sign(k.lm, r).id; k.rd ||= steady(); if (k.was !== i) { k.was = i; k.rd.reset(); } k.sg = s.cur = g; k.pn = g === "palm" ? (k.pn || 0) + 1 : 0;
      if (g === "palm") { k.rd.reset(); if (k.pn >= 2 || X.slowCam) s.palm = t; } else { const a = G && G[w], next = live() ? new Set(G.fits(a.seq, w).map(x => SPELLS[x].seq[a.seq.length])) : null, got = k.rd.feed(g === "down" ? "" : g, t, (!next || next.has(g) ? .14 : .3) * (a && a.slow > 0 ? 2.4 : 1)); if (got && made(i, got) === "cast") k.rd.rearm(); } } else s.cur = "";
      if (live()) G.shield(t - s.palm < .75, w); });
  };
  // both have to show a palm to start
  P.palms = dt => { const t = performance.now() / 1000; st.forEach((s, i) => { P.pal[i] = t - s.palm < .3 ? min(1, P.pal[i] + dt / .7) : max(0, P.pal[i] - dt * 2); }); if (P.pal[0] >= 1 && P.pal[1] >= 1) { P.pal = [0, 0]; return true; } return false; };
  P.hold = () => { if (live()) st.forEach((s, i) => X.G.shield(s.down || performance.now() < s.until, WHO[i])); };

  // ---------- every picture ----------
  P.tick = (t, dt, real) => { const G = X.G, f = X.mode === "fight"; B.forEach((b, i) => { const a = f && G ? G[WHO[i]] : null; b.tick(t + i * 1.7, dt || .0001, { up: !!(a && a.up), look: 0, rest: f ? "fist" : ["horns", "two"][i] }); const c = front(WHO[i]); sh[i].g.position.copy(c); sh[i].tick(i ? -t : t, real, !!(a && (a.up || a.mirror > 0)), .95); sh[i].g.rotation.y = i ? -1 : 1; }); };
  P.hud = () => {
    const G = X.G, D = X.D; if (!G || !D || !C.length) return; const n = performance.now(), t = n / 1000, bar = (e, v) => { const x = `scaleX(${max(0, min(1, v))})`; e.querySelectorAll("i,u").forEach(q => { if (q.style.transform !== x) q.style.transform = x; }); };
    WHO.forEach((w, i) => {
      const a = G[w], b = G[other(w)], c = C[i], s = st[i]; bar(c.hp, a.hp / a.max); bar(c.gd, a.guard / 100); bar(c.pw, a.power / 100); c.gd.style.opacity = a.broke > 0 ? .4 : 1;
      const m = a.markT > 0 && COMBO[a.mark], h = (m ? `<span class="mk" style="--c:${EL[a.mark].c}">${m[2]}</span>` : "") + TAGS.filter(([k]) => a[k] > 0).map(([k, x, col]) => `<span style="--c:${col}">${x}${k === "armor" || k === "doom" ? " " + Math.ceil(a[k]) : ""}</span>`).join(""); if (c.th !== h) { c.th = h; c.tags.innerHTML = h; }
      const set = b.markT > 0 && COMBO[b.mark] ? COMBO[b.mark][0] : "", fit = new Set(G.fits(a.seq, w)), dark = a.blind > 0, L = D.books[i], k = [...fit].join() + a.seq.join() + set + dark; if (c.k !== k) { c.k = k; c.bk.innerHTML = L.map(id => { const q = SPELLS[id]; return dark ? `<div class="off" style="--c:#a19bb0"><b>?</b></div>` : `<div class="${q.big && fit.has(id) ? "hot" : fit.has(id) ? "" : "off"}${q.el === set && q.d ? " cmb" : ""}" style="--c:${EL[q.el].c}"><span>${q.seq.map((x, j) => j < a.seq.length && fit.has(id) ? pic(x).replace('class="hs"', 'class="hs got"') : pic(x)).join("")}</span><b>${q.n}</b></div>`; }).join(""); }
      if (s.wipe && n > s.wipe) { s.wipe = 0; if (!a.seq.length) { c.sq.innerHTML = ""; body(w).sign(""); } } if (s.say && n > s.say) { s.say = 0; c.say.textContent = ""; }
      // the sign that is being held, filling up
      const kk = s.k, part = X.track && kk && kk.rd && s.cur && !X.ending ? kk.rd.part(t) : 0; let g = c.sq.querySelector(".w"); if (part > .05 && part < 1) { if (!g) { g = document.createElement("span"); g.className = "w"; c.sq.append(g); } if (g.dataset.i !== s.cur) { g.dataset.i = s.cur; g.innerHTML = "<i></i>" + pic(s.cur); } g.firstChild.style.height = part * 100 + "%"; } else if (g) g.remove();
      if (X.track && !X.touch && !s.say && !X.ending && t - s.seen > 2.5) say(w, "Where's your hand?", 1200);
    });
  };

  // ---------- what the rules say happened ----------
  P.event = (w, d) => {
    const G = X.G, who = d.who, b = who && body(who), puff = (c, n = 22) => chip.add(b.chest(), c, n, 1.6, .12, .9, -2);
    if (w === "sign" || w === "foesign") { const p = w === "sign" ? "me" : "foe", i = ix(p), c = C[i]; if (!c) return; const hit = d.out === "cast", col = hit ? EL[SPELLS[d.spell].el].c : "#fff"; if (hit) { st[i].wipe = performance.now() + 700; say(p, SPELLS[d.spell].n); } else if (d.seq.length) st[i].wipe = 0; if (d.seq.length || !st[i].wipe) c.sq.innerHTML = d.seq.map((x, j) => `<span style="--c:${col};${j < d.seq.length - 1 ? "animation:none" : ""}">${pic(x)}</span>`).join(""); body(p).sign(d.seq[d.seq.length - 1] || ""); if (d.seq.length) { tone((NOTE[d.id || d.seq[d.seq.length - 1]] || 300) * (i ? 1.5 : 1), .2, .2, 0, "triangle"); hiss(2400, .04, .16); } if (d.out === "none" || d.out === "miss") tone(180, .12, .1, 120, "square"); return; }
    if (w === "cast") { const s = SPELLS[d.id]; if (d.late) return void setTimeout(() => cast[s.el](), 350); cast[s.el](); b.cast(); if (s.big) { flash(s.n + "!", 1000); X.fx({ shake: .5, slow: .3 }); titan.say(s.n + "!"); } }
    if (w === "perfect" || w === "bounce") { const s = X.shots.get(d.q.id); d.q.a = null; if (s) s.flip = true; say(who, w === "perfect" ? "Sent back!" : "Mirror!"); sh[ix(who)].bump(); [660, 990, 1320].forEach((f, i) => tone(f, .25, .16, 0, "triangle", i * .04)); X.fx({ slow: .4 }); }
    if (w === "clash") { const p = X.at(d.a.a ? d.a : d.b); burst(p, d.a.el, 22, 5); burst(p, d.b.el, 22, 5); X.fx({ shake: .2 }); drum(120, .7); hiss(1500, .3, .5, 400); if (d.won) flash(`${EL[(d.won === "me" ? d.a : d.b).el].n} beats ${EL[(d.won === "me" ? d.b : d.a).el].n.toLowerCase()}`, 900); }
    if (w === "hurt") { drum(80, .95); hiss(700, .22, .6, 200); b.hurt(d.n); burst(b.chest(), d.q ? d.q.el : "sky", 16 + d.n * 2, 4 + d.n / 8); X.fx({ shake: .1 + d.n / 100 }); try { navigator.vibrate && navigator.vibrate(25); } catch (e) {} }
    if (w === "block") { drum(160, .6); tone(420, .2, .2, 300, "triangle"); sh[ix(who)].bump(); burst(front(who), d.q.el, 14, 3); if (d.q.spell === "doom" && !d.q.id) say(who, "Doom blocked"); }
    if (w === "guard" && d.up) tone(who === "me" ? 330 : 440, .16, .1, 550, "triangle"); if (w === "shatter") { hiss(3000, .4, .7, 800); tone(900, .3, .2, 200, "square"); burst(front(who), "wind", 30, 5); say(who, "Shield broken"); }
    if (w === "broken") { tone(200, .2, .2, 80, "square"); C[ix(who)].sq.innerHTML = ""; b.sign(""); say(who, "Spell broken"); } if (w === "dodge") { b.dodge(); hiss(1200, .25, .4, 3000, 2); say(who, "Missed!"); }
    if (w === "slow") say(who, "Slow hands"); if (w === "stun") { say(who, "Can't move!"); tone(900, .4, .15, 300, "square"); } if (w === "heal") puff(EL.life.c, 24); if (w === "burning") burst(b.chest(), d.el, 10, 2); if (w === "tick") chip.add(b.chest().add(new V((Math.random() - .5) * .6, (Math.random() - .5) * .7, .2)), EL[d.el || "life"].c, 4, .8, .1, .7, -2);
    if (w === "soak") { tone(640, .12, .16, 420, "triangle"); burst(front(who), "ice", 8, 3); } if (w === "clear") { d.shots.forEach(q => { if (q.a && q.p > 0) burst(X.at(q), "wind", 14, 3); }); hiss(1400, .4, .5, 300, 2); say(who, "Blown away"); }
    if (["armor", "skin", "feather", "echo", "regen", "undo", "cure", "mirror"].includes(w)) { puff({ armor: EL.ice.c, skin: EL.stone.c, feather: EL.wind.c }[w] || "#ffd9e4"); [440, 587, 740].forEach((f, i) => tone(f, .25, .1, 0, "sine", i * .06)); }
    if (w === "combo") { flash(d.n + "!", 800); [0, .07, .14].forEach((x, i) => tone([440, 660, 880][i], .22, .16, 0, "square", x)); burst(b.chest(), d.el, 34, 6); X.fx({ shake: .3, slow: .5 }); }
    if (w === "blind") say(who, "Can't see your book!", 1500); if (w === "sap") say(who, "Power stolen"); if (w === "doom") { say(who, "Doom. Shield at zero!", 2200); tone(80, 1, .35, 50, "sawtooth"); } if (w === "boom") { drum(45, 1); hiss(300, .8, .7, 60, 1); burst(b.chest(), "shadow", 46, 7); X.fx({ shake: .6 }); say(who, "Doom!"); }
    if (w === "over") { const lost = d.won ? "foe" : "me"; body(lost).fall(); body(other(lost)).cast(); C.forEach(c => { c.sq.innerHTML = c.say.textContent = ""; }); st.forEach(s => { s.say = s.wipe = 0; }); flash(`${NAME[d.won ? 0 : 1]} wins`, 2200); drum(50, 1); [392, 523, 659, 784].forEach((f, i) => tone(f, .5, .16, 0, "triangle", .25 + i * .11)); X.fx({ shake: .5, slow: .22, end: 1 }); }
  };
  return P;
}

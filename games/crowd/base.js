// The shared part of DREX's party games: one phone each, 2 to 11 people, no account needed.
// One phone (the host) keeps the whole game in S, plain data, and shows it to everybody as room.s.x. The others only send what they do.
// A game gives: { id, name, min, max, open, lead, how: [..], start(S, A), act(S, who, a, A), time(S, A), tick(S, A), view(S, me, A) -> [html, html..], tap(a, el, S, A), frame(S, A, dt), title(S) }
import { lobby, snd, hiss, buzz, chord, mute, audio } from "../duo.js";
export { snd, hiss, buzz, chord, mute, audio };
export const $ = q => document.querySelector(q), esc = s => String(s ?? "").replace(/[<>&"']/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#39;" }[c])), now = () => performance.now();
export const COL = ["#ff4d6d", "#2f9bff", "#ffc21a", "#28c76f", "#a55bff", "#ff8a1f", "#12c2c2", "#ff6fd0", "#9a6b3f", "#7f8fa6", "#b6e02b"], rnd = n => Math.floor(Math.random() * n), shuffle = l => { const a = [...l]; for (let i = a.length; i-- > 1;) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const dot = (S, i) => { const k = S.p.findIndex(p => p.i === i); return `<i class="dot" style="--d:${COL[(k < 0 ? 0 : k) % 11]}"></i>`; }, nameOf = (S, i, me) => { const p = S.p.find(p => p.i === i); return p ? (i === me ? "You" : esc(p.n)) : "Somebody"; };
export function crowd(o) {
  const menu = $("#menu"), cardE = $("#card"), stage = $("#stage"), top = $("#top");
  let room = null, S = null, me = "", id = 0, hosting = false, end = 0, span = 1, raw = null, got = 0, shown = [], dirty = 0, sent = 0, lost = 0, last = 0, mineQ = null, counted = 0, wake = null;
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }; mute.on = ls("crowd-mute") === "1";
  const show = (h, f) => { menu.hidden = false; stage.hidden = top.hidden = true; menu.firstElementChild.innerHTML = h; f && f(); }, card = (h, f) => { cardE.hidden = !h; if (h) { cardE.firstElementChild.innerHTML = h; f && f(); } }, on = (q, f) => { const e = $(q); if (e) e.onclick = () => { audio(); f(e); }; };
  const A = {
    get me() { return me; }, get host() { return hosting; }, get room() { return room; }, get S() { return S; },
    left: () => Math.max(0, end - now()), clock: () => hosting ? now() : (raw ? raw._w : 0) + now() - got,   // the host's clock, on every phone
    here: () => S.p.filter(p => !p.g), player: i => S && S.p.find(p => p.i === i),
    phase(ph, secs, more) { S.ph = ph; Object.assign(S, more); S.d = secs * 1000; end = now() + S.d; A.push(); draw(); },
    more(secs) { end = now() + secs * 1000; S.d = secs * 1000; A.push(); },
    push() { dirty = 3; if (now() - sent > 45) flush(); },
    act(...a) { if (!S) return; if (hosting) { o.act(S, me, a, A); draw(); } else room.did(id, ...a); },
    // something too big for an action (a drawing): it stands beside my name until I change it, everybody can see it
    mine(q) { mineQ = q; if (hosting) { S.q = q; A.push(); } else room.send({ n: id, q }); }, seen(i) { if (i === me) return mineQ; const p = room.pals.get(i); return p && p.x && p.x.n === id ? p.x.q : null; },
    join() { for (const [i, n] of room.all()) if (!A.player(i) && S.p.length < o.max) S.p.push({ i, n: uniq(n), s: 0, g: 0 }); },   // somebody who came later plays from the next round
    over() { A.phase("over", 9999); }, draw: () => draw(), card, on,
  };
  const uniq = n => { let k = 2, v = n; while (S.p.some(p => p.n === v)) v = n.slice(0, 11) + " " + k++; return v; };
  const flush = () => { if (!room || !S || !hosting) return; sent = now(); dirty--; room.send(S); };
  const people = o.min === o.max ? `Exactly ${o.min} people` : `${o.min} to ${o.max} people`;
  const L = lobby({ pre: "c-" + o.id, max: o.max, min: o.min, name: o.name, show, home, title: `${people}. Everybody plays on their own phone.`, jobs: n => Array(Math.max(1, n)).fill(""), seat: i => i, config: () => "", bind() {}, go: () => ({}), start: begin });
  function home() { stop(); show(`<div class="art">${o.art || ""}</div><h1>${o.name}</h1><p class="lead">${o.lead}</p><button class="go" id="a1">Start a room</button><button class="alt" id="a2">Join with a code</button>${o.solo ? `<button class="alt" id="a3">${o.solo()}</button>` : ""}<ol class="how">${o.how.map(h => `<li>${h}</li>`).join("")}</ol><p class="cnt">${people}, one phone each. No account needed.</p>`, () => { on("#a1", () => L.host()); on("#a2", () => L.join("")); on("#a3", alone); }); o.home && o.home(); }
  // practice: the same game without a room, robots take the other seats (o.start adds them to S.p with b: how good they are)
  const NOBODY = { me: "me", host: true, solo: true, s: {}, pals: new Map(), all: () => [["me", LIVE.name() || "You", 0]], list: () => [], take() {}, send() {}, leave() {} }; function alone() { begin(NOBODY, { n: Date.now() }); }
  function stop() { room = S = raw = null; id = 0; hosting = false; card(""); shown = []; if (wake) { try { wake.release(); } catch (e) {} wake = null; } o.stop && o.stop(); }
  const awake = async () => { try { if (navigator.wakeLock && room && !document.hidden) wake = await navigator.wakeLock.request("screen"); } catch (e) {} }; document.addEventListener("visibilitychange", awake);
  function begin(r, go) { o.stop && o.stop(); room = r; me = r.me; id = go.n; hosting = r.host; S = raw = mineQ = null; shown = []; stage.innerHTML = ""; lost = 0; menu.hidden = true; stage.hidden = top.hidden = false; card(""); room.changed = net; awake(); o.begin && o.begin(A);
    if (hosting) { S = { n: id, ph: "", r: 0, p: [], d: 1, get _l() { return Math.round(A.left()); }, get _w() { return Math.round(now()); } }; A.join(); o.start(S, A); draw(); } else { room.send({ n: id, q: null }); net(); draw(); } }
  const back = why => { const l = L, s = room && room.solo; stop(); if (s) return home(); l.back(); if (why) card(`<h2>${why}</h2><p>You're still in the room.</p><button class="go" id="x1">OK</button>`, () => on("#x1", () => card(""))); };
  function net() {
    if (!room) return;
    if (hosting) { let ch = 0; for (const p of S.p) { const g = p.i !== me && !p.b && !room.pals.has(p.i) ? 1 : 0; if (g !== p.g) { p.g = g; ch = 1; } } take(); if (ch) { if (S.ph !== "over" && A.here().filter(p => !p.b).length < (o.keep || o.min)) A.over(); A.push(); draw(); } return; }
    if (room.host) return back("The host left");
    const b = room.boss; if (!b) { lost = lost || now(); if (now() - lost > 14000) back("The host left"); return; } lost = 0;
    if (!b.go) { if (S || now() - got > 4000) back(S && S.ph !== "over" ? "The host stopped the game" : ""); return; } if (b.go.n !== id) return begin(room, b.go);
    if (b.x && b.x.n === id && b.x !== raw && Array.isArray(b.x.p) && !(raw && raw._w > b.x._w)) { raw = b.x; got = now(); S = raw; end = got + (+raw._l || 0); draw(); }
  }
  const take = () => room && hosting && room.take((p, a) => { if (a[0] === id && S && A.player(p.id)) try { o.act(S, p.id, a.slice(1), A); } catch (e) { console.error(e); } });
  const rank = () => [...S.p].sort((a, b) => b.s - a.s);
  function overView() { const l = rank(), t = o.title ? o.title(S, me, A) : null, best = l[0] ? l[0].s : 0, w = l.filter(p => p.s === best);
    return [`<div class="mid"><h2 class="big">${t || (w.length > 1 ? (w.length > 4 ? "A draw between " + w.length : w.map(p => p.i === me ? "You" : esc(p.n)).join(", ").replace(/, ([^,]*)$/, " and $1") + " win") : w[0].i === me ? "You win!" : esc(w[0].n) + " wins")}</h2>${o.sub ? `<p class="kick">${o.sub(S)}</p>` : ""}${o.noRank ? "" : `<ul class="rank">${l.map((p, i) => `<li>${dot(S, p.i)}<b>${p.i === me ? "You" : esc(p.n)}</b><span>${o.mark ? o.mark(p, S) : p.s}</span></li>`).join("")}</ul>`}</div>`, hosting ? `<button class="go" data-a="_again">Play again</button><button class="alt" data-a="_room">${room.solo ? "Back" : "Back to the room"}</button>` : `<p class="wait">Waiting for the host</p>`]; }
  function draw() { if (!room) return; let v; if (!S) v = [`<p class="wait mid">Joining…</p>`]; else if (S.ph === "over") { v = overView(); if (counted !== id) { counted = id; if (A.player(me)) { const m = A.player(me).s; if (o.score) o.score(S, me); else if (m > 0 && m === rank()[0].s) window.DrexScore && DrexScore(o.id, 1 + (+ls("drex-arcade-" + o.id) || 0)); } chord([523, 659, 784, 1047], .1, .3, .1); } } else v = o.view(S, me, A);
    if (stage.dataset.ph !== (S ? S.ph : "")) stage.dataset.ph = S ? S.ph : "";
    while (stage.children.length > v.length) stage.lastElementChild.remove(); v.forEach((h, i) => { let e = stage.children[i]; if (!e) { e = document.createElement("div"); stage.append(e); shown[i] = null; } e.className = "p" + i; if (shown[i] !== h) { shown[i] = h; e.innerHTML = h; } }); shown.length = v.length; o.after && S && o.after(S, me, A); }
  const hit = e => { const b = e.target.closest("[data-a]"); if (!b || b.disabled || !S) return; audio(); const a = b.dataset.a; if (a === "_again") return room.solo ? alone() : L.again(); if (a === "_room") return back(); o.tap && o.tap(a, b, S, A); };
  stage.addEventListener(o.fast ? "pointerdown" : "click", hit); if (o.fast) stage.addEventListener("click", e => { if (e.detail === 0) hit(e); });   // detail 0: a keyboard
  stage.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("input")) { const b = stage.querySelector("[data-enter]"); b && b.click(); } }); stage.addEventListener("contextmenu", e => e.preventDefault());
  $("#lv").onclick = () => card(`<h2>${o.name}</h2><button class="go" id="k1">Keep playing</button><button class="alt" id="k2">Sound: ${mute.on ? "off" : "on"}</button><button class="alt" id="k3">${room && room.solo ? "Stop" : hosting ? "Stop for everybody" : "Leave the room"}</button>`, () => { on("#k1", () => card("")); on("#k2", e => { mute.on = !mute.on; ls("crowd-mute", mute.on ? "1" : "0"); e.textContent = "Sound: " + (mute.on ? "off" : "on"); }); on("#k3", () => { card(""); if (hosting) back(); else { stop(); L.leave(); } }); });
  setInterval(() => { if (!room) return; if (hosting && S) { take(); if (S.ph !== "over") { o.tick && o.tick(S, A); if (S && S.ph !== "over" && A.left() <= 0) o.time(S, A); } if (dirty > 0) flush(); else if (now() - sent > (o.beat || 700)) { sent = now(); room.send(S); } draw(); } else net(); }, 100);
  const bar = $("#tb"); (function loop(t) { requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (room && S) { const f = S.ph === "over" || S.d > 5e5 ? 0 : Math.min(1, A.left() / (S.d || 1)); bar.style.transform = `scaleX(${f})`; bar.classList.toggle("hot", f > 0 && A.left() < 6000); } o.frame && o.frame(room ? S : null, A, dt); })(0);
  home(); if (LIVE.room) L.join(LIVE.room); window.__crowd = { A, L };
  return A;
}
// "3 of 5 are ready", with a dot for everybody who isn't
export const waiting = (S, f, word) => { const l = S.p.filter(p => !p.g), d = l.filter(f); return `<p class="wait">${d.length} of ${l.length} ${word}</p><div class="dots">${l.map(p => `<i class="dot${f(p) ? "" : " no"}" style="--d:${COL[S.p.indexOf(p) % 11]}" title="${esc(p.n)}"></i>`).join("")}</div>`; };

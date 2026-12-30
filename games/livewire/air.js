// Live Wire: pressing buttons in the air. The fingertip is the pointer. Hold it still on a button, or pinch, and it's pressed.
const HOLD = .85, OPEN = .7, { hypot, exp, min, max, abs } = Math;
// h: hands() the live hands, page() the open page or null, at(hand, page) where its fingertip is on the screen, ring() the place in the picture that opens the panel, open(), press(button)
export function air(h) {
  const box = document.createElement("div"); box.id = "cur"; box.hidden = true; box.setAttribute("aria-hidden", "true"); document.body.append(box); const lit = { el: null, t: 0, armed: false, x0: 0, y0: 0, page: null, id: "", x: 0, y: 0, seen: -9, was: null, wasAt: -9 }; let ringT = 0, rest = 0;
  const mark = e => { if (lit.el === e) return; if (lit.el) lit.el.classList.remove("hov"); lit.el = e; lit.t = 0; if (e) e.classList.add("hov"); }, hide = () => { box.hidden = true; mark(null); lit.id = ""; };
  // the button under the finger, or the closest one within a finger's width
  const under = (p, x, y) => { let best = null, d0 = 24; for (const b of p.querySelectorAll("button")) { if (b.disabled || !b.offsetParent) continue; const r = b.getBoundingClientRect(), d = hypot(max(r.left - x, 0, x - r.right), max(r.top - y, 0, y - r.bottom)); if (d < d0) { d0 = d; best = b; if (!d) break; } } return best; };
  const push = (b, now) => { if (!b || now < rest) return; rest = now + .45; lit.armed = false; lit.x0 = lit.x; lit.y0 = lit.y; lit.t = 0; h.press(b); };
  return { get hot() { return ringT / OPEN; }, get over() { return lit.el; }, hide,
    // a pinch presses what the finger was on just before, because the finger moves a little when it closes
    pinch(id, now) { const p = h.page(); if (!p) return false; if (id === lit.id && now - lit.seen < .3) { const b = lit.el || (now - lit.wasAt < .3 ? lit.was : null); if (b && document.contains(b)) push(b, now); } return true; },
    tick(now, dt) { const p = h.page(), live = h.hands();
      if (!p) { hide(); lit.page = null; const r = h.ring(); let on = false; if (r) for (const k of live) { if (k.grab) continue; const q = h.at(k, null); if (hypot(q.x - r.x, q.y - r.y) < r.r) on = true; } ringT = on ? ringT + dt : max(0, ringT - dt * 3); if (ringT >= OPEN) { ringT = 0; h.open(); } return; } ringT = 0;
      if (!live.length) return hide(); let k = live.find(q => q.id === lit.id); const up = live.reduce((a, b) => h.at(a, p).y < h.at(b, p).y ? a : b); if (!k || h.at(k, p).y > h.at(up, p).y + 130) k = up; const q = h.at(k, p), fresh = k.id !== lit.id || p !== lit.page || box.hidden;
      if (fresh) { lit.x = q.x; lit.y = q.y; if (p !== lit.page || !lit.id) { lit.armed = false; lit.x0 = q.x; lit.y0 = q.y; } lit.id = k.id; lit.page = p; } else { const v = hypot(q.x - lit.x, q.y - lit.y), a = 1 - exp(-dt * min(26, 5 + v * .16)); lit.x += (q.x - lit.x) * a; lit.y += (q.y - lit.y) * a; } lit.seen = now;
      if (!lit.armed && hypot(lit.x - lit.x0, lit.y - lit.y0) > 46) lit.armed = true;   // a new page never presses itself under a hand that was already there
      // near the top or bottom edge a long page moves
      const sc = p.scrollHeight - p.clientHeight, R = p.getBoundingClientRect(), y = (lit.y - R.top) / R.height; let roll = 0; if (sc > 4) { if (y > .86 && p.scrollTop < sc - 1) roll = (y - .86) / .14; if (y < .12 && p.scrollTop > 1) roll = (y - .12) / .12; } if (roll) p.scrollTop += max(-1, min(1, roll)) * 620 * dt;
      const b = roll ? null : under(p, lit.x, lit.y); if (b !== lit.el && lit.el) { lit.was = lit.el; lit.wasAt = now; } mark(b); if (b && lit.armed && !k.grab && now > rest) { lit.t += dt; if (lit.t >= HOLD) push(b, now); } else lit.t = max(0, lit.t - dt * 2);
      box.hidden = false; box.style.transform = `translate(${lit.x}px,${lit.y}px)`; box.style.setProperty("--p", min(1, lit.t / HOLD)); box.classList.toggle("pin", !!k.grab); } };
}

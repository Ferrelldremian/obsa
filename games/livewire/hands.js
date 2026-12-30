// Live Wire: from the 21 points of each hand to "pinched here", "let go" and "the finger went from here to there".
import { read } from "../hands/track.js";
const TIP = 8, THUMB = 4;
// map: camera point (0..1) -> stage units. cb: found, lost, grab, move, drop (id, x, y), swipe (id, from, to, speed), all with the hand as the last thing
export function follower(map, cb) {
  const live = []; let next = 1, every = .04, before = 0;
  const lose = k => { live.splice(live.indexOf(k), 1); if (k.grab) cb.drop(k.id, k.x, k.y, k); cb.lost(k); };
  // always: in songs nothing can be held, so every quick move of the finger counts, also a flick off the thumb
  const me = { live, always: false, clear() { for (const k of [...live]) lose(k); },
    feed(list, r, t) {
      every += (Math.min(.8, t - before) - every) * .2; before = t;
      const all = list.map(p => { const h = read(p, r); h.pinch = Math.hypot((p[THUMB].x - p[TIP].x) * r, p[THUMB].y - p[TIP].y, ((p[THUMB].z || 0) - (p[TIP].z || 0)) * r * .5) / h.size; return { p, h }; }), pairs = []; for (const a of all) for (const k of live) pairs.push([Math.hypot((k.palm.x - a.h.palm.x) * r, k.palm.y - a.h.palm.y), a, k]); pairs.sort((a, b) => a[0] - b[0]); const seen = new Set(), got = new Map(); for (const [d, a, k] of pairs) if (d < .4 && !got.has(a) && !seen.has(k)) { got.set(a, k); seen.add(k); }
      for (const a of all) { let k = got.get(a); const { p, h } = a, dt = k ? Math.max(.008, t - k.t) : .03, pts = p.map(map), mid = { x: (pts[THUMB].x + pts[TIP].x) / 2, y: (pts[THUMB].y + pts[TIP].y) / 2 }, f = pts[TIP];
        if (!k) { k = { id: "h" + next++, n: 0, grab: false, x: mid.x, y: mid.y, f, from: f, quiet: t + .2, speed: 0, born: t }; k.no = live.some(q => q.no === 1) ? 2 : 1; live.push(k); cb.found(k); }
        k.palm = h.palm; k.t = t; k.pts = pts; k.raw = p; k.gap = h.pinch; k.size = h.size; k.open = h.open;
        // (depth counts half in the gap, it is the shakiest number)
        // steady when still, quick when moving
        const v = Math.hypot(mid.x - k.x, mid.y - k.y) / dt, s = 1 - Math.exp(-dt * (9 + v * 40)); k.x += (mid.x - k.x) * s; k.y += (mid.y - k.y) * s;
        const slow = dt > .06; if (!k.grab) { k.n = h.pinch < .33 ? k.n + 1 : 0; if (k.n >= (slow || h.pinch < .2 ? 1 : 2)) { k.grab = true; k.n = 0; k.x = mid.x; k.y = mid.y; cb.grab(k.id, k.x, k.y, k); } }
        else { k.n = h.pinch > .5 ? k.n + 1 : 0; if (k.n >= (slow || h.pinch > .65 ? 1 : 2)) { k.grab = false; k.n = 0; k.quiet = t + .22; cb.drop(k.id, k.x, k.y, k); } else cb.move(k.id, k.x, k.y, k); }
        const a0 = k.from, len = Math.hypot(f.x - a0.x, f.y - a0.y), sp = len / dt; k.speed = sp; k.from = f; k.f = f;
        // a little further than the finger went, so a wire right at the end of a flick still counts
        if (sp > .55 && (me.always || !k.grab && t > k.quiet && h.pinch > .36)) cb.swipe(k.id, a0, { x: f.x + (f.x - a0.x) * .15, y: f.y + (f.y - a0.y) * .15 }, sp, k); }
      for (const k of [...live]) if (t - k.t > Math.max(.32, Math.min(1.4, every * 2.6))) lose(k);   // a slow phone sees fewer pictures, so it waits longer before a hand is gone

    } }; return me;
}

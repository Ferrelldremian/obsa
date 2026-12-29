// My Street GP with friends: who is in the room, what the host chose, and where the other cars are. The phones talk through ../live.js
// everything that comes from another phone is checked before it is used
import { byId } from "./cars.js";
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), NUM = v => Number.isFinite(+v) ? +v : 0, NAME = v => String(v || "Player").replace(/[^\p{L}\p{N} ._-]/gu, "").slice(0, 14) || "Player";
const ST = 10;   // t, x, z, heading, speed, turn, slip, lamps, distance, run
export class Friends {
  constructor(link, code, host, mine, changed) { this.link = link; this.code = code; this.pals = new Map(); this.changed = changed; this.s = { ...mine, h: host ? Date.now() : 0, at: "lobby", fin: 0, run: 0, st: null }; this.plan = null; link.on(() => this.sync()); this.beat = setInterval(() => { this.say({}); this.sync(); }, 800); this.say({}); this.sync(); }
  get host() { return !!this.s.h; }
  say(o) { Object.assign(this.s, o); this.link.send(this.s.at === "race" ? { ...this.s, plan: undefined } : { ...this.s, plan: this.host ? this.plan : undefined }); }
  setPlan(p) { this.plan = p; this.say({}); }
  // sent many times a second while racing, without the long track text
  move(st) { this.s.st = st.map(v => +v.toFixed(3)); this.link.send({ ...this.s, plan: undefined }); }
  sync() { const now = performance.now() / 1000, here = new Set(); let boss = null; for (const { id, s } of this.link.others()) { here.add(id); let p = this.pals.get(id); if (!p) this.pals.set(id, p = { id, buf: [], off: 1e9, name: "", fresh: true }); if (!s || !s.car) continue; p.fresh = false; p.name = NAME(s.n); p.spec = byId(String(s.car)); p.col = clamp(NUM(s.col) | 0, 0, 3); p.at = ["lobby", "load", "ready", "race", "done"].includes(s.at) ? s.at : "lobby"; p.fin = clamp(NUM(s.fin), 0, 9999); p.run = NUM(s.run); p.h = NUM(s.h); if (p.h && (!boss || p.h < boss.h)) boss = p; const q = s.plan; if (q && typeof q === "object" && /^[\w-]{12,3000}$/.test(q.track)) p.plan = { track: q.track, name: String(q.name || "").replace(/[<>]/g, "").slice(0, 40), time: ["day", "sunset", "night"].includes(q.time) ? q.time : "day", laps: clamp(NUM(q.laps) | 0, 1, 5), real: !!q.real, run: NUM(q.run), go: NUM(q.go) };
      if (Array.isArray(s.st) && s.st.length === ST) { const v = s.st.map(NUM), b = p.buf, l = b[b.length - 1]; if (!l || v[9] !== l[9] || v[0] > l[0]) { if (l && v[9] !== l[9]) { b.length = 0; p.off = 1e9; } b.push(v); if (b.length > 14) b.shift(); p.off = Math.min(now - v[0], p.off + .002); } } }
    for (const id of [...this.pals.keys()]) if (!here.has(id)) this.pals.delete(id); if (this.host && boss && boss.h < this.s.h) { this.s.h = 0; }   // two hosts after a dropped line: the older one stays
    if (!this.host && !boss && ![...this.pals.values()].some(p => p.fresh)) { if (!this.lost) this.lost = now; else if (now - this.lost > 3 && this.link.order()[0] === this.link.me) { this.s.h = Date.now(); this.say({}); } } else this.lost = 0; if (!this.host && boss && boss.plan) this.plan = boss.plan; this.changed(); }
  list() { return [...this.pals.values()].filter(p => !p.fresh); }
  slot() { return Math.max(0, this.link.order().indexOf(this.link.me)); }
  // where a friend's car is, a tenth of a second ago, smoothed between messages
  where(p, run) { const b = p.buf; if (!b.length || b[b.length - 1][9] !== run) return null; const t = performance.now() / 1000 - p.off - .13; let i = b.length - 1; while (i > 0 && b[i][0] > t) i--; const a = b[i], q = b[i + 1], o = {}; let v; if (q) { const f = clamp((t - a[0]) / Math.max(.001, q[0] - a[0]), 0, 1); v = a.map((x, j) => x + (q[j] - x) * f); v[3] = a[3] + Math.atan2(Math.sin(q[3] - a[3]), Math.cos(q[3] - a[3])) * f; v[7] = q[7]; } else { v = a.slice(); const e = clamp(t - a[0], 0, .35); v[1] += Math.cos(a[3]) * a[4] * e; v[2] += Math.sin(a[3]) * a[4] * e; v[8] += a[4] * e; } o.x = v[1]; o.z = v[2]; o.a = v[3]; o.v = clamp(v[4], -10, 110); o.w = clamp(v[5], -4, 4); o.slip = clamp(v[6], 0, 40); o.brk = !!(v[7] & 1); o.boost = !!(v[7] & 2); o.dist = v[8]; return o; }
  leave() { clearInterval(this.beat); this.changed = () => {}; this.link.leave(); }
}

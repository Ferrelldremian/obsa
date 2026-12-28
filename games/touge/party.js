// A race with friends, seen from this phone: who is in the room, what the host has chosen, and where the other cars are.
import { clamp, lerp } from './track.js';
const NAME = v => String(v || 'Player').replace(/[^\p{L}\p{N} ._-]/gu, '').slice(0, 14) || 'Player', HEX = v => /^#[0-9a-f]{6}$/i.test(v) ? v : '#d9dadc', NUM = v => Number.isFinite(+v) ? +v : 0;
export const ST = ['t', 'x', 'z', 'yaw', 'steer', 'vx', 'vy', 'w', 'smoke', 'markR', 'brake', 'i'];

export class Party {
  constructor(link, code, host, mine, courses, times, cars) { this.link = link; this.code = code; this.known = { courses, times, cars }; this.s = { ...mine, h: host ? Date.now() : 0, at: 'lobby', ok: '', fin: 0, st: null, plan: null }; this.cars = new Map(); this.run = null; this.changed = () => {}; link.on(() => this.sync()); this.say({}); this.beat = setInterval(() => { this.say({}); this.sync(); }, 700); this.sync(); }
  get me() { return this.link.me; }
  get host() { return !!this.s.h; }
  say(o) { Object.assign(this.s, o); this.link.send(this.s); }
  sync() { // everything from other phones is checked before it is used
    const now = performance.now() / 1000, here = new Set(); let boss = null;
    for (const { id, s } of this.link.others()) { here.add(id); let c = this.cars.get(id); if (!c) this.cars.set(id, c = { id, buf: [], off: 1e9, fin: 0, at: 'lobby', name: '', new: true }); if (!s || !s.car) continue; c.new = false; c.name = NAME(s.n); c.car = this.known.cars[s.car] ? s.car : 'tsubame'; c.hex = HEX(s.hex); c.rims = HEX(s.rims); c.at = s.at === 'race' || s.at === 'done' ? s.at : 'lobby'; c.ok = String(s.ok || '').slice(0, 40); c.fin = clamp(NUM(s.fin), 0, 9999); c.h = NUM(s.h);
      if (c.h && (!boss || c.h < boss.h)) { boss = c; const p = s.plan; if (p && this.known.courses[p.course] && this.known.times[p.time]) c.plan = { course: p.course, time: p.time, run: Math.floor(NUM(p.run)) }; }
      if (Array.isArray(s.st) && s.st.length === ST.length) { const v = s.st.map(NUM), b = c.buf, l = b[b.length - 1]; if (!l || v[0] > l[0] || v[0] < l[0] - 3) { if (l && v[0] < l[0] - 3) { b.length = 0; c.off = 1e9; } b.push(v); if (b.length > 14) b.shift(); c.off = Math.min(now - v[0], c.off + 0.002); } } }
    for (const id of this.cars.keys()) if (!here.has(id)) { const c = this.cars.get(id); c.gone = true; this.cars.delete(id); }
    if (this.host && boss && boss.h < this.s.h) this.s.h = 0; // two hosts after a dropped line: the older one stays
    if (!this.host && !boss && ![...this.cars.values()].some(c => c.new)) { if (this.lost ? now - this.lost > 3 : (this.lost = now, false)) { const ids = this.link.order(); if (ids[0] === this.me) { this.s.h = Date.now(); this.s.plan = this.plan || null; this.say({}); } } } else this.lost = 0;
    const p = this.host ? this.s.plan : boss?.plan; if (p) this.plan = p; this.changed();
  }
  list() { return [...this.cars.values()].filter(c => !c.new); }
  grid() { return this.link.order(); }
  place(c, out, now = performance.now() / 1000) { // where another car is, a tenth of a second ago, smoothed between messages
    const b = c.buf; if (!b.length) return false; const t = now - c.off - 0.13; let i = b.length - 1; while (i > 0 && b[i][0] > t) i--; const p = b[i], q = b[i + 1]; if (q) { const f = clamp((t - p[0]) / Math.max(0.001, q[0] - p[0]), 0, 1); ST.forEach((k, j) => out[k] = lerp(p[j], q[j], f)); if (Math.abs(q[3] - p[3]) > 3) out.yaw = q[3]; }
    else { ST.forEach((k, j) => out[k] = p[j]); const e = clamp(t - p[0], 0, 0.35), n = Math.sin(out.yaw), k = Math.cos(out.yaw); out.x += (out.vx * n + out.vy * k) * e; out.z += (out.vx * k - out.vy * n) * e; } return true;
  }
  leave() { clearInterval(this.beat); this.link.leave(); this.changed = () => {}; }
}

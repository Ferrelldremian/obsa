// Compass Survival with friends: who is in the room and who runs the game. The host's phone moves the bots; if it leaves, the next phone carries on from the last copy it got
const NUM = v => Number.isFinite(+v) ? +v : 0, NAME = v => String(v || "Player").replace(/[^\p{L}\p{N} ._-]/gu, "").slice(0, 14) || "Player", clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export class Crew {
  constructor(link, code, host, name, changed) { this.link = link; this.code = code; this.pals = new Map(); this.changed = changed; this.s = { n: name, h: host ? Date.now() : 0, at: "lobby", w: null, p: null, q: [] }; this.no = 0; link.on(() => this.sync()); this.iv = setInterval(() => { if (this.s.at === "lobby") this.send(); this.sync(); }, 700); this.send(); this.sync(); }
  get host() { return !!this.s.h; } get me() { return this.link.me; }
  send(g) { this.link.send(g ? { ...this.s, g } : this.s); }
  say(o) { Object.assign(this.s, o); this.send(); }
  // things I did, for the host. Messages can get lost, so the last ones are always sent along again
  did(a) { this.s.q.push([++this.no, ...a]); if (this.s.q.length > 16) this.s.q.shift(); }
  sync() { const now = performance.now() / 1000, here = new Set(); let boss = null; for (const { id, s } of this.link.others()) { here.add(id); let p = this.pals.get(id); if (!p) this.pals.set(id, p = { id, fresh: true, name: "", q: [] }); if (!s || !s.n) continue; p.fresh = false; p.name = NAME(s.n); p.h = NUM(s.h); p.aw = !!s.aw; p.at = s.at === "play" ? "play" : "lobby"; if (p.h && (!boss || p.h < boss.h)) boss = p; p.w = s.w; if (s.g && s.g !== p.g) { p.g = s.g; p.gn = (p.gn || 0) + 1; } if (Array.isArray(s.p) && s.p.length >= 7) { const v = s.p.map(NUM); if (!p.pos || p.at !== "play") p.pos = { x: v[0], z: v[1], a: v[2], v: 0 }; p.to = v; p.arm = clamp(v[4] | 0, 0, 4); p.f = v[5]; p.sp = clamp(v[3], 0, 6); } else p.to = p.pos = null; p.q = Array.isArray(s.q) ? s.q.slice(-16) : []; }
    for (const id of [...this.pals.keys()]) if (!here.has(id)) this.pals.delete(id); if (this.host && boss && boss.h < this.s.h) this.s.h = 0;
    if (!this.host && !boss && ![...this.pals.values()].some(p => p.fresh)) { if (!this.lost) this.lost = now; else if (now - this.lost > (this.s.at === "play" ? 1.5 : 3) && !this.s.aw && this.link.order().find(id => id === this.me || this.pals.get(id) && !this.pals.get(id).aw && !this.pals.get(id).fresh && (this.s.at !== "play" || this.pals.get(id).at === "play")) === this.me && (this.s.at === "play" || this.pals.size)) { this.s.h = Date.now(); this.took = 1; this.send(); } } else this.lost = 0; this.boss = boss; this.changed(); }
  // the screen went dark or another app is open: a phone does nothing then, so somebody else has to move the bots
  away(b) { this.s.aw = b ? 1 : 0; if (b && this.host && this.s.at === "play" && this.list().some(p => p.at === "play" && !p.aw)) this.s.h = 0; this.send(); }
  list() { return [...this.pals.values()].filter(p => !p.fresh); }
  colour(id) { return Math.max(0, this.link.order().indexOf(id)) % 6; }
  glide(dt) { for (const p of this.pals.values()) if (p.to && p.pos) { const k = 1 - Math.exp(-dt * 12), q = p.pos, v = p.to; q.x += (v[0] - q.x) * k; q.z += (v[1] - q.z) * k; q.a += Math.atan2(Math.sin((v[2] - q.a) * Math.PI / 180), Math.cos((v[2] - q.a) * Math.PI / 180)) * 180 / Math.PI * k; if (Math.hypot(v[0] - q.x, v[1] - q.z) > 9) { q.x = v[0]; q.z = v[1]; } } }
  leave() { clearInterval(this.iv); this.changed = () => {}; this.link.leave(); }
}

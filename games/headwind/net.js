// Online play. Everyone in a room shares one small state object, about 12 times a second.
// The page works alone when no room is available.
const clean = (s, n = 14) => String(s ?? '').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, n) || 'Raider';
export const net = {
  api: null, status: 'checking', room: null, on: false, me: '', host: '', name: 'Raider', team: 0, peers: new Map(), seq: 1, ev: [], out: {}, seen: new Map(), t: 0, handlers: {},
  async init() {
    try { this.api = await window.claude?.use?.('room') || null; } catch (e) { this.api = null; }
    this.status = this.api ? 'ready' : 'off'; this.changed?.();
  },
  async join(code) {
    if (!this.api) throw new Error('off'); await this.leave(); this.code = code; this.lobby = false; try { this.room = await this.api.join(code); } catch (e) { if (['not_granted', 'revoked', 'capability_disabled', 'capability_removed'].includes(e?.code)) throw e; this.room = this.api; this.lobby = true; } // no private rooms here: share the lobby and filter by code
     this.on = true; this.ev = []; this.seen.clear(); this.out = {}; this.born = Date.now();
    this.off = this.room.onPeers(() => this.sync(), e => { this.on = false; this.lost?.(e.code); }); this.sync(); this.push({ n: clean(this.name), b: this.born, ...(this.lobby ? { g: code } : {}) });
    // wait for others to answer, then adopt the game that is already running, if any
    for (let i = 0; i < 9; i++) { await new Promise(r => setTimeout(r, 250)); this.sync(); if (this.hostState()) break; }
    return this.hostState();
  },
  async leave() { this.on = false; try { this.off?.(); if (this.lobby) this.room?.presence({ n: null, b: null, g: null, s: null, c: null, h: null, e: null, t: null })?.catch(() => { }); else await this.room?.leave(); } catch (e) { } this.room = null; this.peers.clear(); },
  push(o) { Object.assign(this.out, o); for (const k in this.out) if (k !== 'h' && k !== 'c' && this.out[k] == null) delete this.out[k]; this.room?.presence(this.out).catch(() => { }); },
  // the host runs the computer players: the one already hosting, else whoever came first
  sync() {
    if (!this.room) return; const list = this.room.peers().filter(p => p.kind === 'viewer' && (!this.lobby || p.sameTab || p.presence?.g === this.code)); this.peers = new Map(list.map(p => [p.peer, p])); this.me = list.find(p => p.sameTab)?.peer || this.me;
    const rank = p => [p.presence?.h ? 0 : 1, +p.presence?.b || 9e15, p.peer], first = [...list].sort((a, b) => { const x = rank(a), y = rank(b); return x[0] - y[0] || x[1] - y[1] || (x[2] < y[2] ? -1 : 1); })[0]; this.host = first?.peer || this.me;
    for (const p of list) if (!p.sameTab) for (const e of Array.isArray(p.presence?.e) ? p.presence.e : []) { const s = +e?.[0], k = this.seen.get(p.peer); if (!(s > (k ?? 0))) continue; this.seen.set(p.peer, s); if (k !== undefined || s === 1 || Date.now() - this.born > 1500) try { this.handlers[e[1]]?.(p.peer, ...e.slice(2)); } catch (_) { } }
    for (const p of list) if (!this.seen.has(p.peer)) this.seen.set(p.peer, 0);
  },
  hostState() { for (const p of this.peers.values()) if (!p.sameTab && p.presence?.h) return p.presence.h; return null; },
  isHost() { return !this.on || this.host === this.me; },
  send(type, ...a) { if (!this.on) return; this.ev.push([this.seq++, type, ...a]); if (this.ev.length > 18) this.ev.shift(); this.dirty = true; },
  tick(dt, make) { if (!this.on) return; this.t -= dt; if (this.t > 0) return; this.t = .08; this.push({ ...make(), e: this.ev }); },
  others() { return [...this.peers.values()].filter(p => !p.sameTab); },
  nameOf(peer) { return clean(this.peers.get(peer)?.presence?.n); }, clean
};

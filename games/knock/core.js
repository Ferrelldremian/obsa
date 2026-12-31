// Knock Knock: hearing knocks through the wood, and the ghost's questions. No screen in here
// ---------- knocks: the motion sensor gives about 60 readings a second. A knock is a sudden small jump, quiet before it ----------
export function feeler() { let g = null, base = .02, lastT = -9, lift = 0, peak = 0; const lim = v => Math.max(-.4, Math.min(.4, v)); return { moved: 0, hear(x, y, z, t) { if (!g) { g = [x, y, z]; return 0; } const d = Math.hypot(x - g[0], y - g[1], z - g[2]); [x, y, z].forEach((v, i) => { g[i] += lim(v - g[i]) * .2; }); lift += ((d > 2.2 ? 1 : 0) - lift) * .06; this.moved = lift > .35 ? 1 : 0; const since = t - lastT, hit = d > Math.max(.13, base * 5.5, peak * Math.exp(-since * 24)) && since > .13 && !this.moved; if (hit) { lastT = t; peak = d; } else { if (since < .06) peak = Math.max(peak, d); if (since > .16) base += (Math.min(d, .3) - base) * .03; } return hit ? Math.min(1, .25 + d / 4) : 0; } }; }
// ---------- is that the rhythm? a and b are lists of times. Only the pattern counts, not the speed ----------
export function same(a, b, loose = .13) { if (a.length !== b.length) return 0; if (a.length < 3) return 1; const n = l => { const s = l.at(-1) - l[0]; return l.map(v => (v - l[0]) / s); }, x = n(a), y = n(b); return x.every((v, i) => Math.abs(v - y[i]) < loose / Math.sqrt(a.length / 3)) ? 1 : 0; }
export const beats = s => { let t = 0; const o = [0]; for (const c of s) { t += c === "s" ? .28 : c === "l" ? .56 : .84; o.push(t); } return o; };
export function rhythm(n, r = Math.random) { let s = ""; for (let i = 0; i < n - 1; i++) s += r() < .5 ? "s" : r() < .75 ? "l" : "x"; if (n > 3 && !/[lx]/.test(s)) s = s.slice(0, -1) + "l"; if (n > 3 && !/s/.test(s)) s = "s" + s.slice(1); return s; }
// ---------- the story. q: what he says. a: yes | no | any | n (that many) | "copy:sls" | quiet:seconds | dark. ok / bad: his answer ----------
export const STORY = [
  { q: "Is somebody there? Knock once on the table.", a: 1, ok: "Oh. Somebody at last.", bad: "One knock. Slowly." },
  { q: "One knock means yes. Two knocks mean no. Do you understand?", a: "yes", ok: "Good. You learn faster than the last one.", bad: "That was a no. Then listen: once is yes, twice is no." },
  { q: "Are you alone in this room?", a: "any", yes: "No. You aren't. I'm here too.", no: "Tell the others to keep their hands off the table." },
  { q: "I made this table. How many legs does a good table have?", a: 4, ok: "Four. My brother always said three.", bad: "Count them. Knock once for every leg." },
  { q: "This is how I knocked when I came home. Answer me the same way.", a: "copy:ssl", ok: "Yes. That's how she knew it was me.", bad: "No. Listen again." },
  { q: "Now don't touch the table. Somebody is walking past. Ten seconds.", a: "quiet:10", ok: "He's gone. Thank you.", bad: "Shh! He heard that. Again." },
  { q: "Do you know why I'm in the wood?", a: "any", yes: "You can't know. Nobody knows. Listen.", no: "Then I'll tell you. Keep your hand on the table." },
  { q: "I hid something in this table. My brother wanted it. Seven letters. How many, did I say?", a: 7, ok: "Seven. I wrote one every year.", bad: "Listen better. How many letters?" },
  { q: "He knocks too, sometimes. If you hear him, never answer. Was that me just now?", fake: 3, a: "no", ok: "No. It wasn't. You're careful.", bad: "It wasn't me! Two knocks. Say no." },
  { q: "Watch the candle. Knock once, the moment it goes out.", a: "dark", ok: "There. Now he can't see us.", bad: "Too early, or too late. I'll light it again." },
  { q: "This is the lock on the drawer. Four knocks. Do it like me.", a: "copy:lss", ok: "I heard the wood move.", bad: "Not like that. Again." },
  { q: "Is the drawer open?", a: "any", yes: "Then you see them. Seven letters.", no: "It is. It's just not a drawer that you can see." },
  { q: "He's back. Not a sound now. Fifteen seconds, whatever you hear.", a: "quiet:15", trick: 1, ok: "That was him, not me. You didn't answer. Good.", bad: "You answered him! Again, and be still." },
  { q: "The letters are for my brother. I was angry for thirty years. Should I forgive him?", a: "any", yes: "Yes. That's what I wrote in the last one.", no: "That's what I said, for thirty years. Look where it got me." },
  { q: "Then knock for both of us. The way I came home. You remember it.", a: "copy:ssl", silent: 1, ok: "He answered. Did you hear it? He answered.", bad: "Short, short, long. Try again." },
  { q: "Goodbye. It's a good table. Knock on it sometimes. Will you?", a: "any", yes: "Then I'm never really gone.", no: "You will." }];
export const check = (a, k, copy) => a === "any" ? k.length === 1 ? "yes" : k.length === 2 ? "no" : "bad" : a === "yes" ? k.length === 1 ? "ok" : "bad" : a === "no" ? k.length === 2 ? "ok" : "bad" : typeof a === "number" ? k.length === a ? "ok" : "bad" : same(k, copy) ? "ok" : "bad";

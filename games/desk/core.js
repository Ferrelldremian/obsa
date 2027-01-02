// Night Desk: the thinking part, without any screen, so node can test it (tools/desk/test-core.mjs).
export const AGENTS = ["App", "Games", "Roblox", "Story", "Videos", "Helper"];
export const LETTERS = { a: "Alfa", b: "Bravo", c: "Charlie", d: "Delta", e: "Echo", f: "Foxtrot", g: "Golf", h: "Hotel", i: "India", j: "Juliett", k: "Kilo", l: "Lima", m: "Mike", n: "November", o: "Oscar", p: "Papa", q: "Quebec", r: "Romeo", s: "Sierra", t: "Tango", u: "Uniform", v: "Victor", w: "Whiskey", x: "X-ray", y: "Yankee", z: "Zulu", 0: "Zero", 1: "One", 2: "Two", 3: "Three", 4: "Four", 5: "Five", 6: "Six", 7: "Seven", 8: "Eight", 9: "Niner" };
export const spell = t => [...String(t).toLowerCase()].filter(c => LETTERS[c]).map(c => [c.toUpperCase(), LETTERS[c]]);
// The common American ten-codes. Every police force has its own list, so these are for fun and for stories
export const CODES = [["10-1", "I can't hear you well"], ["10-4", "Okay, understood"], ["10-6", "Busy"], ["10-7", "Off duty"], ["10-8", "On duty, ready"], ["10-9", "Say that again"], ["10-15", "Prisoner in custody"], ["10-20", "Where are you?"], ["10-22", "Forget that, cancel"], ["10-23", "I have arrived"], ["10-33", "Emergency, keep the radio clear"], ["10-76", "On my way"], ["10-97", "I am at the scene"], ["10-98", "Job finished"]];
const TENS = { one: 1, two: 2, three: 3, four: 4, six: 6, seven: 7, eight: 8, nine: 9, fifteen: 15, twenty: 20 };
export const code = t => { const m = /\b(?:10|ten)[\s-]+(\d{1,2}|[a-z]+)\b/i.exec(t); if (!m) return null; const n = +m[1] || TENS[m[1].toLowerCase()]; return CODES.find(c => c[0] === "10-" + n) || null; };
export const STATES = ["Johor", "Kedah", "Kelantan", "Melaka", "Negeri Sembilan", "Pahang", "Perak", "Perlis", "Pulau Pinang", "Sabah", "Sarawak", "Selangor", "Terengganu", "W.P. Kuala Lumpur"];
export function state(name) { const n = String(name || "").toLowerCase(); if (/penang|pinang/.test(n)) return "Pulau Pinang"; if (/malacca|melaka/.test(n)) return "Melaka"; if (/kuala lumpur|putrajaya|^kl$/.test(n)) return "W.P. Kuala Lumpur"; if (/labuan/.test(n)) return "Sabah"; return STATES.find(s => n.includes(s.toLowerCase())) || ""; }
// what he said or typed -> what to do. Anything that isn't for the desk goes to Titan
export function parse(text) {
  const t = String(text || "").trim().replace(/\s+/g, " ").replace(/[.!?]+$/, ""), l = t.toLowerCase(); let m;
  if (!t) return null;
  if (/^(?:please )?(?:lock(?: it| up| down| the desk| now| the screen)?|good ?night)$/.test(l)) return { do: "lock" };
  if (m = /^titan\b[ ,:]*(.+)$/i.exec(t)) return { do: "titan", text: m[1] };
  const names = AGENTS.join("|");
  if (m = new RegExp(`^(?:tell|ask|send|command)(?: the| my)? (${names})(?: agent)?\\b[ ,:]*(?:to )?(.+)$`, "i").exec(t) || new RegExp(`^(${names})(?: agent)? ?[,:] ?(.+)$`, "i").exec(t)) return { do: "agent", agent: AGENTS.find(a => a.toLowerCase() === m[1].toLowerCase()), text: m[2] };
  if (/^(?:tell|ask|command|talk to|message)(?: the| my)? (?:agents?|claude)\b/.test(l)) return { do: "agent", agent: "", text: t.replace(/^\S+(?: the| my| to)*\s+(?:agents?|claude)\b[ ,:]*(?:to )?/i, "") };
  if (m = /^(?:new|open a|start a|make a) case\b[ ,:]*(?:called |about |named )?(.*)$/i.exec(t)) return { do: "newcase", text: m[1] };
  if (/^(?:open |show |my |the )*(?:cases?|case files?|files)$/.test(l)) return { do: "cases" };
  if (m = /^(?:add (?:a )?)?(?:note|clue)\b[ ,:]+(.+)$/i.exec(t)) return { do: "note", text: m[1] };
  if (m = /\b(?:crimes?|police (?:data|stuff|numbers|reports?)|burglar(?:y|ies)|robber(?:y|ies))\b.*?\b(?:in|near|around|at|for)\s+(.+)$/i.exec(t)) return { do: "crime", place: m[1].replace(/^the /i, "") };
  if (/^(?:show |open |the )*(?:crimes?|crime map|police (?:data|stuff))$/.test(l)) return { do: "crime", place: "" };
  if (/\b(?:check|scam|mule|who called)\b/.test(l) && ((m = /(\+?\d[\d\s-]{5,}\d)/.exec(t)) || /\b(?:number|account|scam|mule)\b/.test(l))) return { do: "check", number: m ? m[1].replace(/[^\d+]/g, "") : "" };
  if (/\b(?:summons(?:es)?|saman|traffic fines?)\b/.test(l)) return { do: "fines" };
  if (/^(?:emergency|help numbers?|who (?:do|should) i call|police number)$/.test(l)) return { do: "call" };
  if (code(t)) return { do: "code", code: code(t) };
  if (m = /^(?:spell|plate|number plate|radio)\b[ ,:]*(.+)$/i.exec(t)) return { do: "spell", text: m[1] };
  return { do: "titan", text: t };
}
// rows from Malaysia's open crime file -> the newest year in one state: total, kinds and districts
export function malaysia(rows, st) {
  const all = s => /^all$/i.test(s); let r = rows.filter(x => x && x.state === st && Number.isFinite(+x.crimes)); if (!r.length) return null; const year = r.map(x => String(x.date).slice(0, 4)).sort().pop(); r = r.filter(x => String(x.date).startsWith(year));
  const plain = r.filter(x => !all(x.type) && !all(x.category)), one = plain.some(x => !all(x.district)) ? plain.filter(x => !all(x.district)) : plain, sum = k => { const o = {}; for (const x of one) o[x[k]] = (o[x[k]] || 0) + +x.crimes; return Object.entries(o).sort((a, b) => b[1] - a[1]); };
  return one.length ? { year, total: one.reduce((a, x) => a + +x.crimes, 0), kinds: sum("type"), places: sum("district").filter(x => !all(x[0])) } : null;
}
// the street list of data.police.uk -> total, kinds, streets and the dots for the picture (miles from the middle)
export function britain(list, lat, lon) {
  const k = {}, s = {}, d = {}; for (const x of list) { const L = x.location; k[x.category] = (k[x.category] || 0) + 1; if (!L || !L.street) continue; s[L.street.name] = (s[L.street.name] || 0) + 1; const id = L.latitude + "," + L.longitude; (d[id] = d[id] || { x: (L.longitude - lon) * 69.17 * Math.cos(lat * Math.PI / 180), y: (L.latitude - lat) * 69.05, n: 0 }).n++; }
  const sort = o => Object.entries(o).sort((a, b) => b[1] - a[1]); return { month: list[0] && list[0].month || "", total: list.length, kinds: sort(k), places: sort(s), dots: Object.values(d) };
}
export const nice = s => { const t = String(s).replace(/[-_]/g, " ").trim(); return t.charAt(0).toUpperCase() + t.slice(1); };
export function csv(t) { const l = t.trim().split(/\r?\n/).map(x => x.split(",").map(c => c.replace(/^"|"$/g, ""))), h = l.shift(); return l.map(r => Object.fromEntries(h.map((k, i) => [k, r[i]]))); }

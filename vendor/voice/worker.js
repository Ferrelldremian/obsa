// Titan's voice, made on the phone itself. The human voices are in human.js; the classic ones are here: turns words into sounds (eSpeak) and sounds into speech (a Piper voice, run by ONNX Runtime).
// people.onnx holds many real speakers (VCTK corpus, University of Edinburgh, CC BY 4.0); each one has a number (sid). See README.md here.
// It is downloaded once and kept in its own store (drex-voice-1), so app updates don't download it again.
import * as ort from "./ort.wasm.bundle.min.mjs";
import { phonemize } from "./phonemizer.js";
import * as H from "./human.js";
const STORE = "drex-voice-1", at = f => new URL(f, import.meta.url).href;
let ses = null, cfg = null, cur = "", busy = Promise.resolve(), live = 0;
async function get(f, size, tell) {   // from the store, or download it and report progress
  let c = null; try { c = await caches.open(STORE); const hit = await c.match(at(f)); if (hit) return new Uint8Array(await hit.arrayBuffer()); } catch (e) {}
  const r = await fetch(at(f)); if (!r.ok) throw new Error("download " + r.status);
  const parts = [], rd = r.body.getReader(); let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; tell && tell(n / size); }
  const b = new Uint8Array(n); let o = 0; for (const p of parts) { b.set(p, o); o += p.length; }
  if (n < size * .98) throw new Error("download stopped early");
  try { if (c) await c.put(at(f), new Response(b.slice(), { headers: { "content-type": "application/octet-stream" } })); } catch (e) {}
  return b;
}
const ENGINE = 14848852, MODEL = 22147535;
async function engine(tell) { if (!ort.env.wasm.wasmBinary) { ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = (await get("ort-wasm-simd-threaded.wasm", ENGINE, tell)).buffer; } }
async function human() {   // the human voices: a bigger download, made in human.js
  if (H.ready()) return; const all = Object.values(H.FILES).reduce((a, b) => a + b, ENGINE); let done = 0; const step = size => p => postMessage({ t: "load", v: "human", p: Math.min(1, (done + p * size) / all) });
  if (ses) { try { await ses.release(); } catch (e) {} ses = null; cur = ""; }   // one set of voices in memory at a time
  await engine(step(ENGINE)); done += ENGINE; const files = {}; for (const [f, size] of Object.entries(H.FILES)) { files[f] = await get(f, size, step(size)); done += size; }
  await H.load(async f => { const b = files[f]; delete files[f]; return b; });
}
let steps = 6;   // more steps sound better; a slow phone gets fewer, so speech doesn't stall
async function speak(d, i) {
  if (d.v !== "human") return { a: await make(d.parts[i], d.slow, d.sid), rate: cfg.rate };
  const t = performance.now(), a = level(await H.make(d.parts[i], d.sid, 1.05 / d.slow, steps)), k = (performance.now() - t) / 1000 / (a.length / H.rate); if (k > .85) steps = Math.max(4, steps - 1); else if (k < .5) steps = Math.min(8, steps + 1);
  return { a, rate: H.rate };
}
async function use(v) {
  if (v === "human") return human();
  if (cur === v) return; H.drop(); const tell = (a, b) => postMessage({ t: "load", v, p: Math.min(1, a + b) }), W = ENGINE / (ENGINE + MODEL);
  await engine(p => tell(p * W, 0));
  const j = await (async () => { try { const c = await caches.open(STORE), h = await c.match(at(v + ".json")); if (h) return await h.json(); const r = await fetch(at(v + ".json")); await c.put(at(v + ".json"), r.clone()); return await r.json(); } catch (e) { return (await fetch(at(v + ".json"))).json(); } })();
  const m = await get(v + ".onnx", MODEL, p => tell(W, p * (1 - W)));
  if (ses) { try { await ses.release(); } catch (e) {} ses = null; cur = ""; }
  ses = await ort.InferenceSession.create(m, { executionProviders: ["wasm"] }); cfg = j; cur = v;
}
async function make(text, slow, sid) {
  text = text.replace(/(\d),(?=\d{3})/g, "$1").replace(/\b([ap])\.?m\b\.?/gi, (_, x) => x + " m").replace(/[“”"()]/g, "").replace(/…/g, ".").replace(/&/g, " and ").replace(/\p{Extended_Pictographic}/gu, "");
  let s = ""; for (const m of text.matchAll(/(.+?)([.,!?;:]+(?=\s|$)|$)/gs)) { if (!m[1].trim()) continue; s += (s ? " " : "") + (await phonemize(m[1].trim(), cfg.lang)).join(" ") + (m[2][0] || ""); }
  if (!/[.!?]$/.test(s)) s += "."; const M = cfg.ids, id = [...M["^"], ...M["_"]]; for (const c of s.normalize("NFD")) if (M[c]) id.push(...M[c], ...M["_"]); id.push(...M["$"]);
  const T = (k, d, n) => new ort.Tensor(k, d, n), o = await ses.run({ input: T("int64", BigInt64Array.from(id, BigInt), [1, id.length]), input_lengths: T("int64", BigInt64Array.from([BigInt(id.length)]), [1]), scales: T("float32", Float32Array.from([cfg.scales[0], cfg.scales[1] * slow, cfg.scales[2]]), [3]), sid: T("int64", BigInt64Array.from([BigInt(sid)]), [1]) });
  return level(Float32Array.from(Object.values(o)[0].data));
}
function level(a) {
  let k = 0; for (const x of a) { const y = Math.abs(x); if (y > k) k = y; } if (k > .01) { const g = .85 / k; for (let i = 0; i < a.length; i++) a[i] *= g; }   // every voice equally loud
  return a;
}
onmessage = ({ data: d }) => {
  if (d.t === "stop") { live = d.id; return; }
  if (d.t === "say") live = d.id;
  busy = busy.then(async () => {
    try {
      await use(d.v); if (d.t === "use") return postMessage({ t: "ready", v: d.v });
      for (let i = 0; i < d.parts.length; i++) { if (live !== d.id) return; const { a, rate } = await speak(d, i); if (live !== d.id) return; postMessage({ t: "part", id: d.id, a, rate, last: i === d.parts.length - 1 }, [a.buffer]); }
    } catch (e) { postMessage({ t: "fail", id: d.id, v: d.v, e: String(e && e.message || e) }); }
  });
};
postMessage({ t: "up" });

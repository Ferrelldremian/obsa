// Titan's human voices, made on the phone itself with Supertonic 2 (Supertone Inc., Open RAIL-M; see README.md here).
// Four small networks: how long to speak, what the words mean, the sound (built up in a few steps), and the final 44.1 kHz audio.
import * as ort from "./ort.wasm.bundle.min.mjs";
export const FILES = { "h-duration_predictor.onnx": 1521526, "h-text_encoder.onnx": 27431318, "h-vector_estimator.onnx": 40686657, "h-vocoder.onnx": 25977132, "h-voice.bin": 517168, "h-letters.bin": 262144 };
const RATE = 44100, CHUNK = 3072, DIM = 144;
let S = null, ttl = null, dp = null, letters = null;
export async function load(get) {   // get(name) -> bytes
  const mk = async f => ort.InferenceSession.create(await get(f), { executionProviders: ["wasm"] }), a = [];
  for (const f of Object.keys(FILES).slice(0, 4)) a.push(await mk(f));
  const v = (await get("h-voice.bin")).slice(48).buffer, n = 10 * 50 * 256; ttl = new Float32Array(v, 0, n); dp = new Float32Array(v, n * 4, 10 * 128);
  letters = new Int32Array((await get("h-letters.bin")).slice().buffer); S = a;
}
export const ready = () => !!S;
export const drop = () => { if (S) S.forEach(s => { try { s.release(); } catch (e) {} }); S = null; };
const clean = t => { t = t.normalize("NFKD").replace(/\p{Extended_Pictographic}|\uFE0F/gu, "").replace(/[–—‑]/g, "-").replace(/[‘’´`]/g, "'").replace(/[“”"]/g, "").replace(/…/g, ".").replace(/&/g, " and ").replace(/[_[\]|/#()]/g, " ").replace(/@/g, " at ").replace(/ +([,.!?;:])/g, "$1").replace(/\s+/g, " ").trim(); return /[.!?;:,]$/.test(t) ? t : t + "."; };
const gauss = n => { const a = new Float32Array(n); for (let i = 0; i < n; i += 2) { const r = Math.sqrt(-2 * Math.log(1 - Math.random())), k = 2 * Math.PI * Math.random(); a[i] = r * Math.cos(k); if (i + 1 < n) a[i + 1] = r * Math.sin(k); } return a; };
export async function make(text, who, speed, steps = 8) {
  const id = [...`<en>${clean(text)}</en>`].map(c => letters[c.charCodeAt(0)]).filter(x => x >= 0), L = id.length, T = (d, s) => new ort.Tensor("float32", d, s), one = (o, r) => r[o.outputNames[0]];
  const ids = new ort.Tensor("int64", BigInt64Array.from(id, BigInt), [1, L]), mask = T(new Float32Array(L).fill(1), [1, 1, L]), style = T(ttl.slice(who * 12800, (who + 1) * 12800), [1, 50, 256]);
  const secs = one(S[0], await S[0].run({ text_ids: ids, style_dp: T(dp.slice(who * 128, (who + 1) * 128), [1, 8, 16]), text_mask: mask })).data[0] / speed;
  const emb = one(S[1], await S[1].run({ text_ids: ids, style_ttl: style, text_mask: mask })), n = Math.ceil(secs * RATE / CHUNK), lm = T(new Float32Array(n).fill(1), [1, 1, n]);
  let x = T(gauss(DIM * n), [1, DIM, n]);
  for (let i = 0; i < steps; i++) x = one(S[2], await S[2].run({ noisy_latent: x, text_emb: emb, style_ttl: style, latent_mask: lm, text_mask: mask, current_step: T(Float32Array.of(i), [1]), total_step: T(Float32Array.of(steps), [1]) }));
  return Float32Array.from(one(S[3], await S[3].run({ latent: x })).data.subarray(0, Math.round(secs * RATE)));
}
export const rate = RATE;

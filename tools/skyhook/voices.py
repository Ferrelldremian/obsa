"""Records every line in games/skyhook/story.js (needs sherpa_onnx, soundfile, ffmpeg). MODEL and ASR are the folders from the sherpa-onnx releases.
Voices: Supertonic 3 by Supertone (Open RAIL-M). They are computer-made, not real people. python3 tools/skyhook/voices.py [id id ...]"""
import json, os, re, subprocess, sys, numpy as np, soundfile as sf
H = os.path.dirname(os.path.abspath(__file__)); D = H + "/../../games/skyhook/"
os.environ.setdefault("SUPERTONIC", os.environ.get("MODEL", "")); os.environ.setdefault("WHISPER", os.environ.get("ASR", ""))
import types; mk = types.ModuleType("mk"); mk.__file__ = H + "/../reels2/make.py"; exec(re.sub(r"\nmain\(\)\s*$", "\n", open(mk.__file__).read()), mk.__dict__)   # its voice tools, without making a Reel
L = json.loads(subprocess.check_output(["node", "-e", "console.log(JSON.stringify(require(process.argv[1]).L))", D + "story.js"]))
# voice, speed, pitch, sound treatment. Dot and Vale are on the radio, the tapes are old, the tin crew are machines
R = "highpass=f=260,lowpass=f=4200,acompressor=threshold=-18dB:ratio=4:makeup=2,"
W = dict(dot=("lily", 1.12, 1.03, R), wren=("emily", 1.08, 1, ""), vale=("robert", 1.0, .94, R), mar=("olivia", .98, .97, "highpass=f=320,lowpass=f=3000,vibrato=f=5:d=0.12,"), tin=("sam", 1.1, .8, "highpass=f=200,afftfilt=real='hypot(re,im)*sin(0)':imag='hypot(re,im)*cos(0)':win_size=512:overlap=0.75,"))
fix = lambda t: re.sub(r"\b(wren|ren|renn|ren's)\b", "ren", t.lower().replace("okay", "ok").replace("all right", "alright").replace("nineteen", "19").replace("stowaway", "stow away"))
s, tts, asr = mk.tools(); tot = 0
for i, (who, text) in L.items():
    if len(sys.argv) > 1 and i not in sys.argv[1:]: continue
    v, spd, pit, fx = W[who]; best = None
    for n in range(6):
        g = s.GenerationConfig(); g.sid = mk.VOICE[v]; g.num_steps = 12; g.speed = spd; g.extra = {"lang": "en"}; o = tts.generate(text, g); a = np.array(o.samples, np.float32)
        q = asr.create_stream(); q.set_option("max_tokens_per_second", "14"); q.accept_waveform(o.sample_rate, np.concatenate([np.zeros(12000, np.float32), a, np.zeros(26000, np.float32)])); asr.decode_stream(q); e = mk.wer(mk.norm(fix(text)), mk.norm(fix(q.result.text)))
        if best is None or e < best[0]: best = (e, a, q.result.text)
        if e == 0: break
    a = best[1]; k = np.where(np.abs(a) > .012)[0]; a = a[max(0, k[0] - 400):k[-1] + 1500]; a = mk.shift(a, pit); sf.write("/tmp/_s.wav", a, mk.SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "/tmp/_s.wav", "-af", fx + "loudnorm=I=-17:TP=-2,aresample=24000", "-ac", "1", "-b:a", "40k", D + f"v/{i}.mp3"], check=True); tot += os.path.getsize(D + f"v/{i}.mp3")
    if best[0]: print("check", i, "|", text, "| heard:", best[2], flush=True)
print("made", tot // 1024, "KB")

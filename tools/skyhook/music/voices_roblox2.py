"""The lines of the extra job (q0 to q16) in one file for Roblox, and where each one starts and ends.  python3 tools/skyhook/music/voices_roblox2.py
Upload roblox-games/skyhook/art/voices2.ogg to the owner's account and put its id in src/shared/Ids.lua (VOICES2)."""
import os, re, subprocess, numpy as np, soundfile as sf
H = os.path.dirname(os.path.abspath(__file__)) + "/../../../"; R = H + "roblox-games/skyhook/"; SR = 24000; at = .5; out = [np.zeros(SR // 2, np.float32)]; cut = []
for i in range(17):
    a = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", H + f"games/skyhook/v/q{i}.mp3", "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
    cut.append(f"\tq{i} = {{ {at:.3f}, {at + len(a) / SR:.3f} }},"); out += [a, np.zeros(int(SR * .12), np.float32)]; at += len(a) / SR + .12
sf.write(R + "art/voices2.ogg", np.concatenate(out + [np.zeros(SR // 2, np.float32)]), SR, format="OGG", subtype="VORBIS")
p = R + "src/shared/Sound.lua"; s = re.sub(r"VOICE2 = \{.*?\n\}, ", "", open(p).read(), flags=re.S); open(p, "w").write(s.replace("return { VOICE = {", "return { VOICE2 = {\n" + "\n".join(cut) + "\n}, VOICE = {")); print(round(at, 1), "seconds")

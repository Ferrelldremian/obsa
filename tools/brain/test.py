# asks each model things people say to Titan, and prints the answers, how many commands were right, and the speed
import re, sys, time, urllib.request as u, os, litert_lm as L
HF = "https://huggingface.co/"
MODELS = [l.split() for l in """qwen-int4 litert-community/Qwen3-0.6B/resolve/main/Qwen3-0.6B_dynamic_wi4b32_afp32.litertlm
qwen-int8 litert-community/Qwen3-0.6B/resolve/main/Qwen3-0.6B.litertlm""".splitlines()]
P = open(os.path.dirname(__file__) + "/prompt.txt").read().strip()
SHOTS = [("i wanna snap a pic", "DO: open Camera"), ("why is the sky blue?", "Sunlight bounces off the air, and blue light scatters the most, so the sky looks blue."), ("let sam know im gonna be late", "DO: message Sam I'm going to be late"), ("im bored", "Want a quick game? Trio and Stack are both good for a few minutes.")]
CMD = [("take me to where i can see where everyone is", r"^DO: open Maps"), ("i feel like stacking some blocks", r"^DO: (play|open) (Stack|Blocks)"), ("can you ring ferrell for me", r"^DO: call Ferrell"), ("tell aisha the game starts at 8", r"^DO: message Aisha .*8"),
  ("dont let me forget to feed the cat in an hour", r"^DO: remind me to feed the cat in (an|1|one) hour"), ("is it going to rain in kuala lumpur", r"^DO: weather in Kuala Lumpur"), ("write down that the code is DREX100", r"^DO: note .*DREX100"), ("i want to change how my phone looks", r"^DO: open Settings"),
  ("give me ten minutes on the clock", r"^DO: set a timer for (10|ten) minutes"), ("lets do that dungeon thing with friends", r"^DO: (play|open) Dungeon")]
CHAT = ["why do cats purr?", "what should i name my new roblox game about digging?", "explain black holes simply", "how do i get better at drifting in assetto corsa?", "who are you?", "what is my mum's name?", "is minecraft better than roblox?", "write a short caption for my car video", "im nervous about my exam tomorrow", "what's 15% of 80?"]
for name, path in MODELS:
    f = f"/tmp/{name}.litertlm"
    try: u.urlretrieve(HF + path, f)
    except Exception as e: print(name, "download failed", e); continue
    print("=====", name, os.path.getsize(f) // 1000000, "MB", flush=True)
    try:
        t = time.time(); e = L.Engine(f, backend=L.Backend.CPU(), max_num_tokens=1536); print("load", round(time.time() - t, 1), "s")
        msgs = [m for q, a in SHOTS for m in ({"role": "user", "content": q}, {"role": "assistant", "content": a})]
        def ask(q):
            kw = dict(messages=[{"role": "system", "content": P}] + msgs, sampler_config=L.SamplerConfig(top_k=1, temperature=0.0))
            try: kw["thinking_config"] = L.ThinkingConfig(enable_thinking=False); c = e.create_conversation(**kw)
            except TypeError: kw.pop("thinking_config"); kw["extra_context"] = {"enable_thinking": False}; c = e.create_conversation(**kw)
            with c: r = c.send_message(q)
            return " ".join(x.get("text", "") for x in r["content"]).strip()
        ok = 0; t = time.time()
        for q, want in CMD: a = ask(q); good = bool(re.search(want, a, re.I)); ok += good; print("OK " if good else "BAD", q, "->", a, flush=True)
        for q in CHAT: print("   ", q, "->", ask(q), flush=True)
        print(name, "commands", ok, "/", len(CMD), "time", round(time.time() - t, 1), "s")
    except Exception as ex: import traceback; traceback.print_exc()

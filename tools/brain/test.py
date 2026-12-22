# asks each model things people say to Titan, and prints the answers, how many commands were right, and the speed
import re, sys, time, urllib.request as u, os, litert_lm as L
NAME = sys.argv[1]
URL = "https://huggingface.co/litert-community/" + NAME.replace("/", "/resolve/main/", 1)
P = open(os.path.dirname(__file__) + "/prompt.txt").read().strip()
S = open(os.path.dirname(__file__) + "/shots.txt").read().strip().split("\n")
SHOTS = list(zip(S[::2], S[1::2]))
CMD = [("take me to where i can see where everyone is", r"^DO: open Maps"), ("i feel like stacking some blocks", r"^DO: (play|open) (Stack|Blocks)"), ("can you ring ferrell for me", r"^DO: call Ferrell"), ("tell aisha the game starts at 8", r"^DO: message Aisha .*8"),
  ("dont let me forget to feed the cat in an hour", r"^DO: remind me to feed the cat in (an|1|one) hour"), ("is it going to rain in kuala lumpur", r"^DO: weather in Kuala Lumpur"), ("write down that the code is DREX100", r"^DO: note .*DREX100"), ("i want to change how my phone looks", r"^DO: open Settings"),
  ("give me ten minutes on the clock", r"^DO: set a timer for (10|ten) minutes"), ("message mia happy birthday", r"^DO: message Mia Happy birthday"), ("whats the weather like in penang", r"^DO: weather in Penang"), ("open my chats", r"^DO: open Messages"), ("put checkers on", r"^DO: (play|open) Checkers"), ("remind me about homework at 7", r"^DO: remind me (to|about).*homework.* 7"), ("lets do that dungeon thing with friends", r"^DO: (play|open) Dungeon")]
CHAT = ["why do cats purr?", "what should i name my new roblox game about digging?", "explain black holes simply", "how do i get better at drifting in assetto corsa?", "who are you?", "what is my mum's name?", "is minecraft better than roblox?", "write a short caption for my car video", "im nervous about my exam tomorrow", "i feel really lonely today", "tell me a fun fact", "how do i make a sword in roblox studio?", "what do you think of my singing", "what's 15% of 80?"]
f = "/tmp/model.litertlm"; u.urlretrieve(URL, f)
print("=====", NAME, os.path.getsize(f) // 1000000, "MB", flush=True)
t = time.time(); e = L.Engine(f, backend=L.Backend.CPU(thread_count=2), max_num_tokens=1024); print("load", round(time.time() - t, 1), "s")
msgs = [{"role": "system", "content": P}] + [m for q, a in SHOTS for m in ({"role": "user", "content": q}, {"role": "assistant", "content": a})]
first = []; rate = []
def ask(q):
    with e.create_conversation(messages=msgs, sampler_config=L.SamplerConfig(top_k=1, temperature=0.0), thinking_config=L.ThinkingConfig(enable_thinking=False), max_output_tokens=90) as c:
        t0 = time.time(); t1 = None; n = 0; out = ""
        for m in c.send_message_async(q):
            t1 = t1 or time.time(); n += 1; out += "".join(x.get("text", "") for x in m.get("content", []))
        if t1 and n > 3: rate.append((n - 1) / (time.time() - t1))
        first.append((t1 or t0) - t0)
    return re.sub(r"\s+", " ", out).strip()
ok = 0
for q, want in CMD: a = ask(q); good = bool(re.search(want, a, re.I)); ok += good; print("OK " if good else "BAD", q, "->", a, flush=True)
talk = 0
for q in CHAT: a = ask(q); talk += not a.startswith("DO:"); print("   ", q, "->", a, flush=True)
import resource
print("RESULT", NAME, "commands", ok, "/", len(CMD), "talked", talk, "/", len(CHAT), "| first word", round(sum(first) / len(first), 2), "s | speed", round(sum(rate) / max(1, len(rate)), 1), "tok/s | memory", resource.getrusage(resource.RUSAGE_SELF).ru_maxrss // 1024, "MB")

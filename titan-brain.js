"use strict";
// =====================================================================
// Titan's AI brain, the page's side. The AI itself runs inside the DREX
// Android app (Brain.kt): Qwen3.5 0.8B, free, on the phone. Nothing you say
// to it is sent anywhere. It either talks, or answers "DO: something" for
// Titan to carry out with his normal commands, which still ask before
// calling or messaging anyone.
// =====================================================================
const TitanBrain = (() => {
  const APP = +(/ DrexApp\/(\d+)/.exec(navigator.userAgent) || [])[1] >= 3 && !(typeof PANE !== "undefined" && PANE), send = q => { try { return prompt("drex-brain:" + q) || ""; } catch (e) { return ""; } };
  const SYSTEM = "You are Titan, a friendly assistant inside the DREX phone app. Most of the time, just talk: answer the question yourself in one or two short, plain sentences. If you are not sure, say so.\nOnly when the user clearly asks the app to do something, reply with one line: DO: and a command. The commands are open, play, call, message, remind me to, set a timer for, weather in, note.\nApps to open: Messages, Contacts, Camera, Maps, Missions, Settings, Games. Games to play: Trio, Skull, Blocks, Stack, Dungeon Party, Checkers.";
  // examples it copies: when to talk and when to do something
  const SHOTS = [
    "hey how are you?",
    "Doing great, thanks for asking! What are you up to?",
    "i wanna take a selfie",
    "DO: open Camera",
    "why is the sky blue?",
    "Sunlight bounces off the air, and blue light scatters the most, so the sky looks blue.",
    "let sam know im gonna be late",
    "DO: message Sam I'm going to be late",
    "what should i call my cat?",
    "How about Turbo, Pixel or Mochi? Pick the one that fits its personality.",
    "can you phone mia",
    "DO: call Mia",
    "i had a bad day",
    "I'm sorry to hear that. Do you want to tell me what happened?",
    "make sure i remember to drink water in 20 minutes",
    "DO: remind me to drink water in 20 minutes",
    "how do i get faster at typing?",
    "Practise ten minutes a day without looking at the keys, and care about accuracy before speed.",
    "how hot is it in tokyo",
    "DO: weather in Tokyo",
    "write a birthday message for my friend",
    "Happy birthday! Hope your day is full of cake, laughs and zero homework.",
    "i want a card game",
    "DO: play Trio",
    "is football better than basketball?",
    "It depends what you like. Football is great for big moments, and basketball never slows down.",
    "jot down buy milk and eggs",
    "DO: note buy milk and eggs",
    "where do i live?",
    "You haven't told me that, so I don't know.",
    "start a 5 minute countdown",
    "DO: set a timer for 5 minutes",
    "turn the sound down",
    "DO: open Settings",
    "how do i add a door in roblox studio?",
    "Insert a Part, shape it like a door, then add a script that makes it see-through when a player touches it."
  ];
  let n = 0, job = null, onget = null, ready = false;
  const status = () => { try { return Object.assign({ app: true }, JSON.parse(send("status"))); } catch (e) { return { app: APP, have: false, why: "app" }; } };
  if (APP) window.DrexBrain_on = (ev, text) => {
    if (ev === "got" || ev === "have" || ev === "deleted" || (ev === "fail" && /^(net|bad)$/.test(text))) { onget && onget(ev, text); return; }
    if (ev === "ready" || ev === "asleep") { ready = ev === "ready"; return; }
    if (!job) return; const k = text.indexOf(":"), id = text.slice(0, k), t = text.slice(k + 1);
    if (ev === "part" && id === job.id) job.part && job.part(t); else if (ev === "done" && id === job.id) end(t); else if (ev === "fail") end(null);
  };
  function end(t) { const j = job; if (!j) return; job = null; clearTimeout(j.t); j.r(t); }
  const words = s => String(s).toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, " ").split(/\s+/).filter(Boolean);
  const ASKING = /^(?:what|why|how|who|which|when|should|is|are|am|do|does|did|can i|could i|explain|write|tell me (?:about|a|why|how)|give me (?:a|some) (?:name|idea|caption)|i feel|i m|im|i am)\b/;
  // a question gets a nudge to talk instead of doing something
  const hint = t => ASKING.test(words(t).join(" ")) && !/\b(call|message|text|remind|timer|weather|rain\w*|umbrella|temperature|play|open|bored)\b/i.test(t) ? t + " (Just answer me in words.)" : t;
  // it's small and sometimes picks the wrong action, so an action only counts if it fits what was said
  function fits(cmd, t) {
    const m = /^(open|play|call|message|remind me|set a timer for|weather in|note)\s*(.*)$/i.exec(cmd); if (!m) return false;
    const k = m[1].toLowerCase(), rest = words(m[2]), said = words(t); if (!rest.length) return false;
    if (hint(t) !== t) return false;
    if (k === "call" || k === "message" || k === "weather in") return said.includes(rest[0]);
    if (k === "set a timer for") return /\b(timer|minutes?|mins?|seconds?|secs?|hours?|clock|countdown|count down)\b/i.test(t);
    if (k === "remind me") return /\b(remind|remember|forget|wake|alarm|at \d|in (an?|\w+) (min|hour|sec)\w*)\b/i.test(t);
    if (k === "note") return rest.filter(w => said.includes(w)).length >= rest.length / 2;
    return true;
  }
  return {
    fits, hint, ready: () => ready, app: APP, status: () => APP ? status() : { app: false, have: false, why: "app" }, have: () => APP && status().have,
    warm: () => send("warm:" + JSON.stringify({ system: SYSTEM, shots: SHOTS })),
    get: f => { onget = f; send("get"); }, watch: f => { onget = f; }, pause: () => send("pause"), remove: () => send("delete"),
    // resolves with the answer, or null if it couldn't
    ask(text, part) { this.stop(); this.warm(); return new Promise(r => { const id = "q" + ++n; job = { id, r, part, t: setTimeout(() => { send("stop"); end(null); }, ready ? 60000 : 150000) }; send(`say:${id}:${hint(text)}`); }); },
    stop() { if (job) { send("stop"); end(null); } },
    _rules: { system: SYSTEM, shots: SHOTS },
  };
})();

# Beats (games/beats.html, games/beats/): make songs out of loops
Drex, 2 January 2027: "Make a beats or songs section in my app and a good simple app to make songs easily and loop beats simple and make different high good songs".
- `synth.js`: every sound is worked out with maths (18 instruments, 7 basses marked `b`, 12 drum kits). No sound files. `songs.js`: 12 styles with three loops (A, B, C) for each of five tracks, 16 ready songs (`READY`), song forms, `tune`/`idea`/`surprise` for new ideas, `clean` for anything that comes from a link or the phone's memory. The top of the file explains how a loop is written. `engine.js`: the mixing desk, playing live and the sound file (same code). `main.js`: the screens.
- All melodies are our own. Don't add tunes from real songs.
- Kept on the phone only: `drex-beats`. "Send" puts the whole song inside the link (`#s=`), nothing goes to a server. Everything in such a link goes through `clean`.
- In a song, fills, risers, crashes and the filter at the start come by themselves (`plan` in engine.js), from how full each part is.
- The sound file is mixed one bar at a time (`suspend`). With all notes waiting at once it took two minutes instead of ten seconds.
- New song: one line in `READY`. New style: one entry in `S`; then `node tools/beats/mix.js`, and change `g` until the song is about -8 to -13 loud, with less than about 30% under 60 Hz.
- Tests: `node tools/beats/test.js [folder for pictures]` (phone size, 60 checks), `node tools/beats/mix.js [numbers] [--full] [--wav folder]` (measures the mix, writes the songs as files).

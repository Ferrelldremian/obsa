# Story Reels, second version

Cinematic blocky 3D stories for @vaultbreakersroblox. Everything is made by code: no paid tools, no samples, nothing to license except the voices.

- `stage.js`: the film set. Stone halls, torches, characters with faces and poses, lights, camera, captions, film look.
- `score.py`: music and sound effects, made from scratch.
- `make.py`: records the voices, checks every line with a speech recogniser, draws the film and saves the mp4.
- `episodes/<name>.json`: the script (lines, who says them, sounds, mood). `episodes/<name>.js`: the shots.

`python3 make.py knock stills "1,4,9"` draws a few pictures to check. `python3 make.py knock` makes the whole video (about 2 minutes for 20 seconds; `JOBS=1` draws with one browser instead of three).

Voices: Supertonic 3 by Supertone (Open RAIL-M, https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE). They are computer-made, not real people.
Finished videos go on the `promo-media` branch as `promo/story-<name>.mp4`; their captions and "posted" marks are in `queue.json` on the `titan-insta` branch, which Titan counts.

What works: a hook in the first second, a cut every 1 to 2 seconds, a twist at the end, then a short title. Views by post are in `insta.json` on `titan-insta`.

Setting up on a new machine (all free): `pip install sherpa-onnx soundfile pillow playwright`; `npm i three` in `/tmp/vid`; the Supertonic 3 and whisper-base.en models from the sherpa-onnx GitHub releases in `/tmp/k` and `/tmp/v`; Montserrat Black in `/usr/local/share/fonts` (without it the captions come out in a serif font). If Playwright can't find its own browser, set `CHROME` to one that is installed.

`crown` is part two of `onecoin` ("Rule number two…"). It ends the same way, with the roles swapped. `staff` is part three ("Rule number three…"): the staff makes things tiny, and the kid ends up hiding on top of the king's own crown. Keep the "Rule number…" start and the "Give. It. Back!" / "Never." end for part four.

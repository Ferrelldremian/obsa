# Bounty Below: the fast trailer (30 December 2026)

25 seconds, 1080 x 1920, 144 beats a minute, 24 frames a second, so every beat is exactly 10 frames. Drawn 3D animation in the blocky style, no gameplay. Everything is made by code, music and sound too.

- `film.js`: the film set. Every frame is the average of 8 pictures with a slightly different time, lens, sun and sky: that gives motion blur, soft focus and soft shadows without a graphics card.
- `cast.js`: Ten in his six outfits, the others, mechs, train, buggy, beast, the golden door. `shots1.js`, `shots2.js`: the shots. `edit.js`: the cut list `CUT` (shot, beats, words), logo and words.
- `sound.py`: music and effects, timed in beats. If `CUT` changes, change the beats there too.
- Setup: `npm i three @fontsource/bevan @fontsource/alfa-slab-one` here, then `python3 -m http.server 8767`. `python3 st.py '[["cage",0,0.4]]' 5` draws test pictures to a.jpg. `python3 render.py 8` draws everything (about 40 minutes on 2 cores); delete one file in `out/` to draw that shot again. Join with the ffmpeg concat list, then add mix.wav.

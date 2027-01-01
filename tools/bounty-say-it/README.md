# Bounty Below, Part 2: "Say It So I Can Hear" (1 January 2027)

The goodbye in the bar, after the full script in the Project (bounty-below-film-scripts-parts-2-to-8.md). 3:46 with the title, calm pace. An animated draft made without the PC, in the look of `tools/bounty-new-rubbish`.

- `lines.py`: every shot, who says what, the pause before each line. Change the pace here only.
- `say.py`: the voices (Ten Kokoro `am_liam`, Moth `bf_emma`, a little lower) and their sounds for the mouths. `guests.py`: talk at the other tables. `hear.py`: a speech checker reads the lines back.
- `people.py`: **Ten without a helmet** and **Moth** (a Veyl, you see the room through her, two fingers nearly gone), with faces that talk: `Face.set(lid, gaze, bh, bt, smile, op, wide, sq)`.
- `bar.py`: the Last Glass, the whole room: counter, bottles, lamps, the shelf with two bowls, the post with the pencil marks, kitchen door, window with rain, six guests. Can be used for Part 3, Rent Night.
- `act.py`: what they do (`FT` and `FM` are the faces over time), cameras, drawing. `scene.py` and `comp.py` come from New Rubbish.
- `fin.py`: makes 24 pictures a second, sound, music, words, title.

```
pip install bpy==5.3.1 kokoro-onnx soundfile opencv-python-headless scipy scikit-image fonttools brotli
# kokoro-v1.0.onnx and voices-v1.0.bin: github.com/thewh1teagle/kokoro-onnx, release model-files-v1.0
# bebas.ttf, barlow500.ttf, hand.ttf: npm pack @fontsource/bebas-neue, barlow-semi-condensed, patrick-hand; woff2 to ttf with fontTools
python3 say.py; python3 guests.py
python3 act.py test 768x432x3 TEN1:1.8,POST:5     # one picture: shot name and the second inside that shot
python3 act.py film 768x432x3                     # all 2200 pictures, about 2.5 hours on 2 cores; start it again to go on after a stop
python3 fin.py say-it-so-i-can-hear.mp4           # fin.py x sound: only the sound
```

To draw a shot again, delete its files in `pic/` (S and P with its number).

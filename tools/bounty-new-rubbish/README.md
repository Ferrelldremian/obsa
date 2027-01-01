# Bounty Below: "New Rubbish" (1 January 2027)

The missing scene between "Ten Slow Seconds" and "One Bowl of Soup" (Book 1, chapter 9): Ten finds Fuse in a scrap skip. 2:12, calm pace. An animated draft made without the PC: Blender draws it on the processor, Kokoro speaks.

- `lines.py`: every shot, who says what, and the pause before each line. Change the timing here only.
- `say.py`: records the voices into `voice/` (Ten `am_liam`, Fuse `bm_fable` made higher, in tin).
- `scene.py`: the night market, the skip, Fuse, Ten. `act.py`: acting and cameras.
- `comp.py`, `fin.py`: lays the moving piece into the still set, makes 24 pictures a second, sound, music, words, title.

```
pip install bpy==5.3.1 kokoro-onnx soundfile opencv-python-headless scipy fonttools brotli
# kokoro-v1.0.onnx and voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx (release model-files-v1.0)
# bebas.ttf and barlow500.ttf: npm pack @fontsource/bebas-neue @fontsource/barlow-semi-condensed, woff2 to ttf with fontTools
python3 say.py
python3 act.py test 768x432x5 41.6,60      # test pictures at these seconds, in test/
python3 act.py film 768x432x4              # all pictures, about 1.5 hours on 2 cores; start it again to go on after a stop
python3 fin.py new-rubbish.mp4             # fin.py x sound: only the sound
```

The camera stands still in every shot, so only the part with people in it is drawn for each picture; the slow push is added in the cut. Delete a shot's files in `pic/` (S and P with its number) to draw it again.

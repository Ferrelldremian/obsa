# Bounty Below: "The Pink Shoe" (1 January 2027)

An animated scene of Book 1, chapter 11, made without the PC: Blender (`pip install bpy`), voices from Kokoro, all sounds and music by code. 2:26, 1280x720. Rook comes in, the three share bread, Fuse draws the dark pipe.

- `kit.py`: small Blender tools. `cast.py`: Ten (red and black helmet), Rook (cap, goggles, scarf, bag, roller boots), Fuse (brass robot with shutters over his eyes). `world.py`: a night market with a scrap skip, made for the scene before, not used in this film.
- `redo.py`: other readings of lines that came out unclear, run after `voice.py`.
- `voice.py`: every line, voice and speed. `shots.py`: the order of the shots, the pause before every line, when the shoe is lit. **Change the pace here.**
- `film.py`: the set, the acting, the cameras. `sound.py`: music and sounds. `fin.py`: fills in the movement between the pictures, light, words, sound.

How: put `kokoro-v1.0.onnx` and `voices-v1.0.bin` (github thewh1teagle/kokoro-onnx, release model-files-v1.0) in `../dl`, and anton, barlow and patrick-hand as .ttf in `fonts/` (npm @fontsource). Then `python3 voice.py`, test pictures with `python3 film.py 768x432x4 paper,tenA .3,.6` (folder `tt`), all pictures with `python3 film.py 768x432x4 all` (about an hour and a half on 2 cores, carries on where it stopped), `python3 sound.py`, `python3 fin.py out.mp4`.

Why it is quick: the camera stands still in every shot and the slow push is made afterwards, so only the part of the picture where somebody moves is drawn again. Lamps and tubes are only seen (`emission_sampling='NONE'`), real lights do the lighting.

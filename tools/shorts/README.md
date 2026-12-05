# Shorts maker

Cuts the best moments of long videos into vertical Shorts (1080×1920, under 60 s)
for YouTube Shorts, TikTok and Reels.

It finds highlights by listening for the loudest moments (goals, cheers,
whistles), starts each clip a bit before the moment so the build-up is
included, and adds a short fade in/out. A `clips.csv` file lists every cut.

## One-time setup (Windows, in the VS Code terminal)

```
winget install Gyan.FFmpeg
pip install numpy
```

Close and reopen VS Code after installing FFmpeg.

## Use

```
cd tools\shorts
python make_shorts.py "D:\Videos\match.mp4"
python make_shorts.py "Z:\Videos" --count 5 --out "D:\Shorts"
python make_shorts.py match.mp4 --title "DREX Highlights"
python make_shorts.py match.mp4 --dry-run
```

| Option | What it does | Default |
|---|---|---|
| `--count` | Shorts per video | 3 |
| `--before` / `--after` | seconds kept before / after the highlight | 12 / 6 |
| `--gap` | minimum seconds between highlights | 30 |
| `--mode blur` | whole shot over a blurred background (good for wide match footage) | ✓ |
| `--mode crop` | zoom into the middle of the frame | |
| `--title` | text at the top of every Short | none |
| `--out` | output folder | `Shorts` next to the videos |
| `--dry-run` | list the picks without cutting | |

Finished Shorts go in the output folder for you to review before posting.
Don't commit video files to this repository: GitHub rejects files over 100 MB.

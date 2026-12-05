#!/usr/bin/env python3
"""
make_shorts.py - cut the best moments of long videos into vertical Shorts.

How it picks "the best parts":
  It measures how loud the audio is through the whole video. Goals, cheers,
  whistles and commentary spikes are loud, so the loudest moments (spread
  out across the video) become the highlights. Each Short starts a little
  before the peak so you see the build-up, and ends a few seconds after.

Output: 1080x1920 (9:16) MP4 clips under 60 seconds, ready for YouTube
Shorts / TikTok / Reels, plus a clips.csv listing what was cut.

Needs: Python 3.9+, ffmpeg on PATH, numpy (pip install numpy)

Examples (run in the VS Code terminal):
  python make_shorts.py "D:\\Videos\\match1.mp4"
  python make_shorts.py "Z:\\Videos" --count 5 --out "D:\\Shorts"
  python make_shorts.py match.mp4 --mode crop --before 10 --after 5
  python make_shorts.py match.mp4 --title "DREX Highlights"
  python make_shorts.py match.mp4 --dry-run      (only list the picks)
"""

import argparse
import csv
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

try:
    import numpy as np
except ImportError:
    sys.exit("numpy is missing. Install it with:  pip install numpy")

VIDEO_EXTS = {".mp4", ".mov", ".mkv", ".avi", ".m4v", ".mts", ".m2ts", ".webm"}
SAMPLE_RATE = 8000   # audio rate used for analysis only (fast, enough for loudness)
WINDOW = 0.5         # seconds per loudness measurement
MAX_SHORT = 59.0     # YouTube Shorts limit is 60 s


def run(cmd, **kw):
    return subprocess.run(cmd, check=True, **kw)


def probe(path):
    out = run(
        ["ffprobe", "-v", "error", "-print_format", "json",
         "-show_format", "-show_streams", str(path)],
        capture_output=True, text=True,
    ).stdout
    info = json.loads(out)
    duration = float(info["format"].get("duration", 0))
    has_audio = any(s.get("codec_type") == "audio" for s in info["streams"])
    v = next((s for s in info["streams"] if s.get("codec_type") == "video"), None)
    if v is None:
        raise ValueError("no video stream")
    w, h = int(v["width"]), int(v["height"])
    # phones store portrait video as landscape + a rotation tag
    rot = 0
    for sd in v.get("side_data_list", []) or []:
        if "rotation" in sd:
            rot = abs(int(float(sd["rotation"])))
    rot = rot or abs(int(v.get("tags", {}).get("rotate", 0) or 0))
    if rot in (90, 270):
        w, h = h, w
    return duration, has_audio, w, h


def loudness_curve(path):
    """Return loudness (dB) for every WINDOW seconds of the video."""
    proc = subprocess.Popen(
        ["ffmpeg", "-v", "error", "-i", str(path), "-vn", "-ac", "1",
         "-ar", str(SAMPLE_RATE), "-f", "s16le", "-"],
        stdout=subprocess.PIPE,
    )
    raw = proc.stdout.read()
    proc.wait()
    audio = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    hop = int(SAMPLE_RATE * WINDOW)
    n = len(audio) // hop
    if n == 0:
        return np.zeros(0)
    frames = audio[: n * hop].reshape(n, hop)
    rms = np.sqrt((frames ** 2).mean(axis=1) + 1e-12)
    db = 20 * np.log10(rms)
    # smooth over ~2 s so one clap doesn't beat a whole celebration
    k = max(1, int(2 / WINDOW))
    return np.convolve(db, np.ones(k) / k, mode="same")


def pick_highlights(curve, duration, count, before, after, gap, min_db=4.0):
    """Choose the loudest moments, at least `gap` seconds apart.

    A moment only counts if it is at least `min_db` louder than the video's
    typical level, so quiet videos give fewer (not boring) Shorts."""
    if curve.size == 0:
        # no audio: spread clips evenly instead, without overlapping
        count = max(1, min(count, int(duration // (before + after + 1))))
        step = duration / (count + 1)
        peaks = [step * (i + 1) for i in range(count)]
    else:
        # compare against the video's typical level, not absolute volume
        score = curve - np.median(curve)
        order = np.argsort(score)[::-1]
        peaks = []
        for idx in order:
            t = idx * WINDOW
            if score[idx] < min_db and peaks:
                break
            if t < 3 or t > duration - 2:
                continue
            if all(abs(t - p) >= gap for p in peaks):
                peaks.append(t)
            if len(peaks) == count:
                break
    clips = []
    for p in peaks:
        start = max(0.0, p - before)
        end = min(duration, p + after)
        if end - start > MAX_SHORT:
            start = end - MAX_SHORT
        clips.append((start, end, p))
    return sorted(clips)


def escape_text(s):
    return s.replace("\\", "\\\\").replace(":", "\\:").replace("'", "\u2019")


def font_path():
    for f in ("C:/Windows/Fonts/arialbd.ttf", "C:/Windows/Fonts/arial.ttf",
              "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        if os.path.exists(f):
            return f.replace(":", "\\:")
    return None


def vertical_filter(w, h, mode, title):
    """Build the ffmpeg filter that turns any video into 1080x1920."""
    if w / h <= 9 / 16 + 0.01:
        # already portrait: just fit and pad
        f = ("[0:v]scale=1080:1920:force_original_aspect_ratio=decrease,"
             "pad=1080:1920:(ow-iw)/2:(oh-ih)/2,setsar=1[v]")
    elif mode == "crop":
        # cut the middle of the frame (closer, but may miss action at the sides)
        f = ("[0:v]crop=ih*9/16:ih,scale=1080:1920,setsar=1[v]")
    else:
        # "blur": full wide shot in the middle, blurred copy filling the background
        f = ("[0:v]split[a][b];"
             "[a]scale=1080:1920:force_original_aspect_ratio=increase,"
             "crop=1080:1920,boxblur=20:2[bg];"
             "[b]scale=1080:-2[fg];"
             "[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1[v]")
    if title:
        font = font_path()
        font_opt = f"fontfile='{font}':" if font else ""
        f = f[:-3] + (
            "[t];[t]drawtext=expansion=none:" + font_opt +
            f"text='{escape_text(title)}':fontsize=72:fontcolor=white:"
            "borderw=5:bordercolor=black:x=(w-text_w)/2:y=180[v]"
        )
    return f


def cut_clip(src, dst, start, end, w, h, mode, title, has_audio):
    length = end - start
    fade_out = max(0.0, length - 0.5)
    vf = vertical_filter(w, h, mode, title)
    vf = vf[:-3] + f"[f];[f]fade=t=in:st=0:d=0.3,fade=t=out:st={fade_out:.2f}:d=0.5[v]"
    cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{start:.2f}", "-t", f"{length:.2f}",
           "-i", str(src), "-filter_complex", vf, "-map", "[v]"]
    if has_audio:
        cmd += ["-map", "0:a:0", "-af",
                f"afade=t=in:st=0:d=0.3,afade=t=out:st={fade_out:.2f}:d=0.5",
                "-c:a", "aac", "-b:a", "160k"]
    cmd += ["-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
            "-pix_fmt", "yuv420p", "-r", "30", "-movflags", "+faststart", str(dst)]
    run(cmd)


def fmt(t):
    return f"{int(t // 60):02d}:{t % 60:04.1f}"


def process(src, out_dir, args, writer):
    print(f"\n== {src.name}")
    try:
        duration, has_audio, w, h = probe(src)
    except Exception as e:
        print(f"   skipped ({e})")
        return
    print(f"   {fmt(duration)} long, {w}x{h}, audio: {'yes' if has_audio else 'no'}")
    curve = loudness_curve(src) if has_audio else np.zeros(0)
    clips = pick_highlights(curve, duration, args.count, args.before, args.after, args.gap)
    for i, (start, end, peak) in enumerate(clips, 1):
        name = f"{src.stem}_short{i:02d}.mp4"
        print(f"   #{i}: {fmt(start)} -> {fmt(end)}  (peak at {fmt(peak)})  {name}")
        writer.writerow([src.name, i, round(start, 1), round(end, 1), round(peak, 1), name])
        if not args.dry_run:
            cut_clip(src, out_dir / name, start, end, w, h, args.mode, args.title, has_audio)


def main():
    ap = argparse.ArgumentParser(description="Cut the best moments of videos into vertical Shorts.")
    ap.add_argument("inputs", nargs="+", help="video files or folders")
    ap.add_argument("--out", help="output folder (default: a 'Shorts' folder next to the videos)")
    ap.add_argument("--count", type=int, default=3, help="Shorts per video (default 3)")
    ap.add_argument("--before", type=float, default=12, help="seconds before the peak (default 12)")
    ap.add_argument("--after", type=float, default=6, help="seconds after the peak (default 6)")
    ap.add_argument("--gap", type=float, default=30, help="min seconds between highlights (default 30)")
    ap.add_argument("--mode", choices=["blur", "crop"], default="blur",
                    help="blur = whole shot on blurred background (default); crop = zoom into the middle")
    ap.add_argument("--title", help="text shown at the top of every Short")
    ap.add_argument("--dry-run", action="store_true", help="only list the picks, don't cut")
    args = ap.parse_args()

    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        sys.exit("ffmpeg is missing. On Windows run:  winget install Gyan.FFmpeg  then reopen VS Code.")

    files = []
    for item in args.inputs:
        p = Path(item)
        if p.is_dir():
            files += sorted(f for f in p.iterdir() if f.suffix.lower() in VIDEO_EXTS)
        elif p.is_file():
            files.append(p)
        else:
            print(f"Not found: {item}")
    if not files:
        sys.exit("No videos found.")

    out_dir = Path(args.out) if args.out else files[0].parent / "Shorts"
    out_dir.mkdir(parents=True, exist_ok=True)
    with open(out_dir / "clips.csv", "a", newline="", encoding="utf-8") as fh:
        writer = csv.writer(fh)
        if fh.tell() == 0:
            writer.writerow(["video", "short", "start_s", "end_s", "peak_s", "file"])
        for f in files:
            process(f, out_dir, args, writer)
    print(f"\nDone. Shorts are in: {out_dir}")


if __name__ == "__main__":
    main()

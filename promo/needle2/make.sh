set -e
R="$(cd "$(dirname "$0")/../.." && pwd)"; S=$R/videos/shorts; F=$R/tools/art/Lilita.ttf
seg(){ echo "[$1:v]trim=start=$2,setpts=PTS-STARTPTS,trim=end_frame=$3,crop=1080:1216:0:352,setsar=1[s$1];"; }
G="$(seg 0 0.0 28)$(seg 1 1.55 37)$(seg 2 3.2 36)$(seg 3 3.0 38)$(seg 4 4.9 36)$(seg 5 4.25 35)"
G="$G[s0][s1][s2][s3][s4][s5]concat=n=6:v=1,split[g][b];[b]scale=-2:1920,crop=1080:1920,scale=270:480,gblur=sigma=9,scale=1080:1920,eq=brightness=-0.06[bg];[bg][g]overlay=0:352,"
D="drawtext=fontfile=$F:borderw=9:bordercolor=black:x=(w-tw)/2"
G="$G$D:text='THREADING THE NEEDLE':fontsize=98:fontcolor=white:y=134,$D:text='PART 2':fontsize=92:fontcolor=0xFFD23F:y=244,$D:text='@MK2-D.R.E.X':fontsize=46:borderw=3:fontcolor=white@0.9:y=1588,format=yuv420p[v]"
ffmpeg -v error -y -i $S/evo3_21.mp4 -i $S/evo3_16.mp4 -i $S/evo3_24.mp4 -i $S/evo3_23.mp4 -i $S/evo3_21.mp4 -i $S/evo3_16.mp4 -i $S/evo3_19.mp4 -filter_complex "$G" -map "[v]" -map 6:a -t 7 -r 30 -c:v libx264 -preset medium -b:v 6500k -maxrate 9M -bufsize 12M -c:a copy -movflags +faststart "$1"

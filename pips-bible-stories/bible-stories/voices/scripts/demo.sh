#!/bin/bash
# Usage: scripts/demo.sh <direction> <narrator_slug_file_part> <pip_file>   (run from voices/)
set -e
d=$1; n=$2; p=$3
ffmpeg -v error -y -f lavfi -t 0.4 -i anullsrc=r=44100:cl=mono \
 -i candidates/narrator-$d-$n.mp3 -i $p -i candidates/tag-$d-$n.mp3 \
 -filter_complex "[1:a]aresample=44100,aformat=channel_layouts=mono[a];[0:a]asplit=2[g1][g2];[2:a]aresample=44100,aformat=channel_layouts=mono[b];[3:a]aresample=44100,aformat=channel_layouts=mono[c];[a][g1][b][g2][c]concat=n=5:v=0:a=1[o]" \
 -map "[o]" -c:a libmp3lame -b:a 128k demo-$d.mp3

#!/bin/bash
# usage: a-people-render.sh [zoom "x y w h"]
S=${SCRATCH:-/tmp/pips-design-scratch}; mkdir -p "$S"
H=/Users/chinoyoung/Code/creator/pips-bible-stories/design/style-frames/a-paper-diorama-people.html
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
if [ -z "$1" ]; then
  "$C" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --screenshot=/Users/chinoyoung/Code/creator/docs/screenshots/ep01-a-paper-diorama-people.png file://$H 2>&1 | tail -1
else
  sed "s/viewBox=\"0 0 1920 1080\"/viewBox=\"$1\"/" $H > $S/a-people-zoom.html
  "$C" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --screenshot=$S/a-people-zoom.png file://$S/a-people-zoom.html 2>&1 | tail -1
fi

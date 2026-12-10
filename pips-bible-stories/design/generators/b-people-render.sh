C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
S=${SCRATCH:-/tmp/pips-design-scratch}; mkdir -p "$S"; export SCRATCH="$S"
python3 /Users/chinoyoung/Code/creator/pips-bible-stories/design/generators/b-people-gen.py || exit 1
"$C" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --screenshot=/Users/chinoyoung/Code/creator/docs/screenshots/ep01-b-luminous-storybook-people.png file:///Users/chinoyoung/Code/creator/pips-bible-stories/design/style-frames/b-luminous-storybook-people.html 2>&1 | tail -1
"$C" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --screenshot=$S/b-people-zoom.png file://$S/b-people-zoom.html 2>&1 | tail -1

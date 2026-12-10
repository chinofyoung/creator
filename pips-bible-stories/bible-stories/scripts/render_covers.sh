#!/bin/bash
# Covers for Ep01 Shorts 2 and 3 (Short 1's cover is drawn by D/channel-art/render.sh): frame 0 of Ep01Short2 / Ep01Short3 with {"cover": true} (hook lettering on;
# Short 3's verse fully lit), so each cover matches its Short's first frame. The hook lettering comes from
# D/channel-art (render.sh -> public/short/ep01-short{2,3}-hook.png), the same generator as the Short 1 cover.
# Usage: scripts/render_covers.sh    (Node 22: export PATH=$HOME/.nvm/versions/node/v22.22.0/bin:$PATH)
set -e
HERE="$(cd "$(dirname "$0")/.." && pwd)"
REPO="$(cd "$HERE/../.." && pwd)"   # <repo>; this script lives in <repo>/pips-bible-stories/bible-stories/scripts
EP01="$REPO/output/Pip's Bible Stories/Bible Stories/Season 1/Ep01 - In the Beginning"
TMP="$(mktemp -d)"
cd "$HERE"
node scripts/render_frames.mjs Ep01Short2 0 --out "$TMP" --prefix short2 --props '{"cover":true}'
node scripts/render_frames.mjs Ep01Short3 0 --out "$TMP" --prefix short3 --props '{"cover":true}'
mkdir -p "$EP01"
cp "$TMP/short2-0.png" "$EP01/Short 2 cover.png"
cp "$TMP/short3-0.png" "$EP01/Short 3 cover.png"
rm -rf "$TMP"
echo "wrote Short 2 cover.png and Short 3 cover.png to $EP01"

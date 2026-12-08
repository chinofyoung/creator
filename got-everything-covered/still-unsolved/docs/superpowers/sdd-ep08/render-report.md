# Ep08 render report

Commands:
- package.json: added "render:ep08" (single additive edit, re-read first).
- First render attempt failed (asset download error on localhost:3002, port clash with a concurrent render). Re-ran with a distinct port, sandbox off: npx remotion render src/index.ts Ep08 out/ep08-max-headroom.mp4 --codec=h264 --port=3188 -> exit 0, 2001 frames, 66.4 MB. Raw: 1080x1920, 30 fps, 66.700 s.
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): input_i -21.65, TP -3.54, LRA 1.90, thresh -31.97, offset 0.83. Dynamic mode (-14.83 out), so retargeted to I=-13.0.
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.65:measured_TP=-3.54:measured_LRA=1.90:measured_thresh=-31.97:offset=0.83,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=50" -c:a aac -b:a 192k -ar 48000 -t 66.700 out/ep08-max-headroom-final.mp4
- preview: libx264 crf 30, scale 720:-2, aac 96k -> out/ep08-preview-small.mp4 (3.4 MB).

ffprobe (final): h264 1080x1920 30 fps, AAC 48 kHz, 66.700 s (both streams), 65.4 MB.
Loudness (ebur128 peak=true, encoded file): -13.6 LUFS integrated, true peak -1.6 dBTP, LRA 1.8 LU. Both inside accepted band.

Frames viewed (docs/screenshots/): ep08-final-3s (hook/title), 12s (WGN tag mid-typing), 26s (control room, BUZZ keyword), 45s (microwave link, marker note starting), 62.5s (folder closing, exhibits strung). Clean, inside safe area, no character likeness. Stale ep08-beat06-f198.png deleted.

Deliverables: Got Everything Covered/Still Unsolved/Season 1/Ep08 - The Max Headroom Broadcast Intrusion/ (mp4, Script.md, Post copy.txt)
Note: brief named the folder "Ep08 - The Max Headroom Hijacking"; used the folder name given by the controller instead.

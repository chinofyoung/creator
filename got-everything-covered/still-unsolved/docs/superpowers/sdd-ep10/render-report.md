# Ep10 render report

Commands:
- package.json: added "render:ep10" (single additive edit, re-read first).
- render: npx remotion render src/index.ts Ep10 out/ep10-oak-island.mp4 --codec=h264 --port=3194, sandbox off -> exit 0, 1951 frames, 72.7 MB. Raw 1080x1920, 30 fps, 65.033 s. (Slow: several renders ran concurrently.)
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): input_i -21.54, TP -2.77, LRA 3.00, thresh -31.94, offset 0.67. Dynamic mode (-14.67 out), so retargeted to I=-13.0.
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.54:measured_TP=-2.77:measured_LRA=3.00:measured_thresh=-31.94:offset=0.67,aresample=48000,alimiter=limit=0.7:level=disabled:attack=2:release=50" -c:a aac -b:a 192k -ar 48000 -t 65.033 out/ep10-oak-island-final.mp4
- Note: limiter limit=0.8 (the Ep08 value) gave -13.x LUFS but -0.8 dBTP on the encoded file (fail), so limit was lowered to 0.7.
- preview: libx264 crf 30, scale 720:-2, aac 96k -> out/ep10-preview-small.mp4 (3.5 MB).

ffprobe (final): h264 1080x1920 30 fps, 1951 frames, AAC 48 kHz, 65.033 s, 71.7 MB.
Loudness (ebur128 peak=true, encoded file): -13.8 LUFS integrated, -1.9 dBTP, LRA about 1.9 LU. Inside accepted band.

Frames viewed (docs/screenshots/): ep10-final-3s (hook/title), 15s (beat 3, story tag), 30s (beat 6 headframe, RECORD keyword), 54.5s (beat 10, 1995 study slip, caption "of man-made tunnels", stamp not yet visible at this instant), 61.5s (CASE OPEN landed), 63.5s (folder closing). Clean, inside safe area, no portraits. Frame 46s from an earlier pass (beat 9, UNPROVEN stamp visible) was replaced by the beat 10 frame.

Deliverables: Got Everything Covered/Still Unsolved/Season 1/Ep10 - Oak Island/ (Ep10 - Oak Island.mp4, Script.md, Post copy.txt)
Note: the brief named the folder "Ep10 - The Oak Island Money Pit"; used the folder/file names given by the controller instead.

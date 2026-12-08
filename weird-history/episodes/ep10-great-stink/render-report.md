# Ep10 render report

Commands:
- Render: `npm run render:ep10` (= `remotion render src/index.ts Ep10 out/ep10-great-stink.mp4 --codec=h264`, sandbox off): exit 0, 1710 frames, 105.4 MB. No guides prop passed.
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): measured I -21.67, TP -2.20, LRA 6.20, thresh -32.21, offset 0.84. Predicted dynamic mode (-14.84).
- Retargets (linear=true, encoded output measured): I=-13 -> -13.7 LUFS, TP -1.3 (used); I=-12 -> -13.2; I=-11.5 -> -12.9.
- Final: `ffmpeg -i out/ep10-great-stink.mp4 -c:v copy -af "loudnorm=I=-13:TP=-1.8:LRA=11:measured_I=-21.67:measured_TP=-2.20:measured_LRA=6.20:measured_thresh=-32.21:offset=0.84:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 57 out/ep10-great-stink-final.mp4` (104.4 MB)
- Small copy: `ffmpeg -i final -c:v libx264 -crf 30 -vf scale=720:-2 -c:a aac -b:a 96k out/ep10-preview-small.mp4` = 6,566,318 B (6.6 MB).

ffprobe (final): h264 1080x1920 30/1, 1710 frames, 57.000 s; AAC 48 kHz, 57.000 s.
ebur128 (encoded final): integrated -13.7 LUFS, true peak -1.3 dBTP, LRA 3.4 LU. Passes.

Frames viewed: docs/screenshots/ep10-final-{1,8,46,52,56}s.png (hook, beat 2 sewer pipes, beat 10 sewer cross-section, beat 11 skyline + stink pop, end card). Captions and tags inside the safe area; no guide overlay.

Deliverables: Got Everything Covered/Weird History/Season 1/Ep10 - The Great Stink/ (mp4, Script.md, Post copy.txt).

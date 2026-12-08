# Ep08 render report

Commands:
- Render: `npm run render:ep08` (= `remotion render src/index.ts Ep08 out/ep08-pig-war.mp4 --codec=h264`, sandbox off): exit 0, 1779 frames, 108.5 MB. No guides: SafeAreaGuide only draws when `--props guides=true`, which was not passed (same as Ep07).
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): measured I -18.56, TP -0.72, LRA 10.60, thresh -29.39, offset 1.24. Falls to dynamic mode (predicted -15.24).
- Retargets (linear=true, encoded output measured): I=-12.5 -> -14.0 LUFS, TP -1.5 (used); I=-11.5 -> -13.6 LUFS.
- Final: `ffmpeg -i out/ep08-pig-war.mp4 -c:v copy -af "loudnorm=I=-12.5:TP=-1.8:LRA=11:measured_I=-18.56:measured_TP=-0.72:measured_LRA=10.60:measured_thresh=-29.39:offset=1.24:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 59.3 out/ep08-pig-war-final.mp4` (107.5 MB)
- Small copy: `ffmpeg -i final -c:v libx264 -crf 30 -vf scale=720:-2 -c:a aac -b:a 96k out/ep08-preview-small.mp4` = 5,546,709 B (5.5 MB).

ffprobe (final): h264 1080x1920 30/1, 1779 frames, 59.300 s; AAC 48 kHz, 59.300 s.
ebur128 (encoded final): integrated -14.0 LUFS, true peak -1.5 dBTP, LRA 6.4 LU. Passes.

Frames viewed: docs/screenshots/ep08-final-{1,8,20,32,57}s.png (hook, map, $10 offer, escalation montage, end card). No guide overlay; captions and tags inside the safe area.

Deliverables: Got Everything Covered/Weird History/Season 1/Ep08 - The Pig War/ (mp4, Script.md, Post copy.txt).

# Ep09 render report

Commands:
- Render: `npm run render:ep09` (sandbox off): exit 0, 1857/1857 frames, 100.8 MB. No guide overlay (guides=true not passed).
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11) on encoded output: measured I -20.62, TP -3.05, LRA 9.00, thresh -31.16, offset 1.16. Falls to dynamic mode (predicted -15.16).
- Retargets (linear=true, encoded output measured): I=-14 -> -14.3 LUFS; I=-13.5 -> -13.9 LUFS, TP -1.5 (used); I=-13 -> -13.6; I=-12.5 -> -13.3.
- Final: `ffmpeg -i out/ep09-hiroo-onoda.mp4 -c:v copy -af "loudnorm=I=-13.5:TP=-1.8:LRA=11:measured_I=-20.62:measured_TP=-3.05:measured_LRA=9.00:measured_thresh=-31.16:offset=1.16:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 61.9 out/ep09-hiroo-onoda-final.mp4` (99.7 MB)
- Small copy: libx264 CRF 30, scale 720:-2, AAC 96k -> out/ep09-preview-small.mp4 = 5,984,450 B (6.0 MB).

ffprobe (final): h264 1080x1920 30/1, 1857 frames, 61.900 s; AAC 48 kHz, 61.900 s.
ebur128 (encoded final): integrated -13.9 LUFS, true peak -1.5 dBTP. Passes.

Frames viewed: docs/screenshots/ep09-final-{3,29,34,51,56}s.png (hook, beat 6 calendar, beat 7 memorial, beat 10, beat 11). No guide overlay; captions inside safe area; beat 7 shows only island, candles, flowers.

Deliverables: Got Everything Covered/Weird History/Season 1/Ep09 - The Soldier Who Kept Fighting/ (mp4, Script.md, Post copy.txt).

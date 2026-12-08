# Ep04 render report

Commands:
- Added package.json script render:ep04 (remotion render src/index.ts Ep04 out/ep04-flannan-isles.mp4 --codec=h264).
- npm run render:ep04 (sandbox off): exit 0, 1852 frames, 69.7 MB (out/ep04-flannan-isles.mp4). Raw ffprobe: 1080x1920, 30 fps, 61.733 s.
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): input_i -21.64, TP -3.47, LRA 4.20, thresh -32.17, offset 0.95. Dynamic mode gave -14.95 (out of range). Retargeted to I=-13.0. Plain loudnorm at -13.0 / -13.3 gave -13.7 / -13.9 LUFS but AAC true peak overshot to +0.4 / +0.8 dBTP, so I added alimiter after loudnorm.
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.64:measured_TP=-3.47:measured_LRA=4.20:measured_thresh=-32.17:offset=0.95,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=50" -c:a aac -b:a 192k -ar 48000 -t 61.7333 out/ep04-flannan-isles-final.mp4
- preview: libx264 crf 30, scale 720:-2, aac 96k -> out/ep04-preview-small.mp4 (3.4 MB)

ffprobe (final): h264 1080x1920 30 fps, AAC 48 kHz, 61.733 s, 68.8 MB.
Loudness (ebur128 peak=true, encoded file): -13.7 LUFS integrated, true peak -1.2 dBTP, LRA 2.3 LU.
Frames viewed: docs/screenshots/ep04-final-{2,33.5,50.5,58.3,60.5}s.png (hook/title, beat 7 oilskins, beat 10 theories, CASE OPEN, end card). All clean, inside safe area.

Weak spots: the 2 s hook frame catches the folder before the lighthouse print slides in (animation timing, same as Ep03). Headroom to the -1.0 dBTP limit is 0.2 dB.
Deliverables: Got Everything Covered/Still Unsolved/Season 1/Ep04 - The Flannan Isles Lighthouse/ (mp4, Script.md, Post copy.txt)

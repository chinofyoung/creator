# Ep02 render report

Commands:
- npm run render:ep02 (sandbox off): exit 0, 1974 frames, 72.8 MB (out/ep02-roanoke.mp4)
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): input_i -21.39, TP -2.59, LRA 3.50, thresh -31.95, offset 0.70. Dynamic mode gave -14.70 (just outside range) and linear is impossible (TP headroom allows only +0.8 dB), so I was retargeted to -13.3.
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-13.3:TP=-1.8:LRA=11:measured_I=-21.39:measured_TP=-2.59:measured_LRA=3.50:measured_thresh=-31.95:offset=0.70,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 65.8 out/ep02-roanoke-final.mp4
- preview: libx264 crf 30, scale 720:-2, aac 96k -> out/ep02-preview-small.mp4 (3.6 MB)

ffprobe: h264 1080x1920 30 fps, AAC 48 kHz, 65.8 s.
Loudness (ebur128, encoded file): -13.8 LUFS, true peak -1.1 dBTP, LRA 2.1 LU.
Frames: docs/screenshots/ep02-final-{3,34,54,62,65}s.png (hook, CROATOAN post, theories, CASE OPEN, end card) viewed, match scenes.

Weak spots: true peak -1.1 dBTP is close to the -1.0 limit. Duration 65.8 s is over the 62 s target but within the 66 s cap.
Deliverables: Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/ (mp4, Script.md, Post copy.txt)

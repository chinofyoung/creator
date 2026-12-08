# Ep05 render report

Commands:
- package.json NOT edited (owned by another agent); the render:ep05 script is deferred. Rendered directly: npx remotion render src/index.ts Ep05 out/ep05-db-cooper.mp4 --codec=h264 (sandbox off): exit 0, 1936 frames, 70 MB. Raw ffprobe: 1080x1920, 30 fps, 64.533 s.
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): input_i -21.78, TP -2.38, LRA 4.40, thresh -32.17, offset 0.81. Dynamic mode (-14.81 out), so retargeted to I=-13.0.
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.78:measured_TP=-2.38:measured_LRA=4.40:measured_thresh=-32.17:offset=0.81,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=50" -c:a aac -b:a 192k -ar 48000 -t 64.5333 out/ep05-db-cooper-final.mp4
- preview: libx264 crf 30, scale 720:-2, aac 96k -> out/ep05-preview-small.mp4 (3.4 MB)

ffprobe (final): h264 1080x1920 30 fps, AAC 48 kHz, 64.533 s, 69.1 MB.
Loudness (ebur128 peak=true, encoded file): -13.6 LUFS integrated, true peak -1.3 dBTP, LRA 1.9 LU.
Frames viewed: docs/screenshots/ep05-final-{3,31,41,51,60.5}s.png (hook/title, beat 6 airstair, beat 8 riverbank, beat 10 theories, CASE OPEN). All clean, inside safe area. Also ep05-final-62.5s.png (end card region).

Weak spots: none seen; true-peak margin 0.3 dB. Render was slow (~15 min) due to concurrent load.
Deliverables: Got Everything Covered/Still Unsolved/Season 1/Ep05 - D.B. Cooper/ (mp4, Script.md, Post copy.txt)

# Ep03 render report

Commands:
- npm run render:ep03 (sandbox off): exit 0, 1745 frames, 67.1 MB (out/ep03-voynich.mp4)
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): input_i -21.83, TP -1.02, LRA 4.00, thresh -32.31, offset 0.98. Dynamic mode gave -14.98 (out of range); linear impossible (input TP already above target), so I retargeted to -13.0 (-12.6 gave -13.6 as a spare).
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.83:measured_TP=-1.02:measured_LRA=4.00:measured_thresh=-32.31:offset=0.98,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 58.1667 out/ep03-voynich-final.mp4
- preview: libx264 crf 30, scale 720:-2, aac 96k -> out/ep03-preview-small.mp4 (3.5 MB)

ffprobe: h264 1080x1920 30 fps, AAC 48 kHz, 58.17 s, 66.2 MB.
Loudness (ebur128, encoded file): -13.8 LUFS, true peak -1.2 dBTP, LRA 1.9 LU.
Frames: docs/screenshots/ep03-final-{2,14,40,55,57.5}s.png (hook, glyphs, theories, CASE OPEN, end card) viewed.

Weak spots: true peak -1.2 dBTP is close to the -1.0 limit. The 2 s hook frame catches the folder before the manuscript spread print has slid in (animation timing, not a defect).
Deliverables: Got Everything Covered/Still Unsolved/Season 1/Ep03 - The Voynich Manuscript/ (mp4, Script.md, Post copy.txt)

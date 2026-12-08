# Ep07 render report

Commands:
- package.json: added "render:ep07" (one additive edit; confirmed present).
- Render (sandbox off): npx remotion render src/index.ts Ep07 out/ep07-amelia-earhart.mp4 --codec=h264, exit 0, 1906 frames, 70.9 MB (machine under load avg ~260, so slow). Raw ffprobe: 1080x1920, 30 fps, 63.552 s.
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): input_i -21.40, TP -3.24, LRA 4.50, thresh -31.87, offset 1.00. Dynamic mode (-15.0 out), so retargeted to I=-13.0.
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.40:measured_TP=-3.24:measured_LRA=4.50:measured_thresh=-31.87:offset=1.00,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=50" -c:a aac -b:a 192k -ar 48000 -t 63.533 out/ep07-amelia-earhart-final.mp4
- preview: libx264 crf 30, scale 720:-2, aac 96k -> out/ep07-preview-small.mp4 (3.5 MB)

ffprobe (final): h264 1080x1920 30 fps, AAC 48 kHz, 63.533 s, 69.9 MB.
Loudness (ebur128 peak=true, encoded final): -13.6 LUFS integrated, true peak -1.2 dBTP, LRA 2.4 LU. Within -14.6..-13.5 and <= -1.0.

Frames viewed (docs/screenshots/): ep07-final-3s (hook/title, plane silhouette, no faces), 28s (radio, 7:42 slip with red CANNOT SEE YOU underline), 44s (theory 1 with UNPROVEN stamp), 52s (sonar strip, 2024 SONAR TARGET), 62s (end card, typing). Also saved 12s, 38s, 58s (not viewed). All clean, inside safe area. Stamp-landing timing not re-verified here (done in Task 2/3 reviews).

Deliverables: Got Everything Covered/Still Unsolved/Season 1/Ep07 - Amelia Earhart/ (Ep07 - Amelia Earhart.mp4, Script.md, Post copy.txt)

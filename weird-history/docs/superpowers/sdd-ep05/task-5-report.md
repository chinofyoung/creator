# Ep05 render report

Commands:
- Render (package.json not edited, another agent owns it; render:ep05 line still to be added): `npx remotion render src/index.ts Ep05 out/ep05-war-of-the-bucket.mp4 --codec=h264` (sandbox off, no input props, guides off): exit 0, 1708 frames, 120 MB. Bundle succeeded first try.
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): measured I -20.55, TP -2.94, LRA 7.10, thresh -31.21, offset 0.81. Pass 2 at -14 would run dynamic and land ~ -14.8.
- Retargets on the encoded output (linear=true, same measured values): I=-12 -> -13.4 LUFS (too loud for range edge); I=-11 -> -13.1 (out); I=-12.3 -> -13.6 / TP -1.7; I=-12.5 -> -13.7 / TP -1.3 (used).
- Final: `ffmpeg -i raw -c:v copy -af "loudnorm=I=-12.5:TP=-1.8:LRA=11:measured_I=-20.55:measured_TP=-2.94:measured_LRA=7.10:measured_thresh=-31.21:offset=0.81:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 56.9333 out/ep05-war-of-the-bucket-final.mp4`
- Small copy: `ffmpeg -i final -c:v libx264 -crf 30 -vf scale=720:-2 -c:a aac -b:a 96k out/ep05-preview-small.mp4` (6,973,277 B, 6.7 MB)

ffprobe (final): h264 1080x1920 30/1, 1708 frames, 56.933 s; AAC 48 kHz, 56.933 s. 118,996,416 B.
ebur128 (encoded final): integrated -13.7 LUFS, true peak -1.3 dBTP, LRA 4.4 LU. Passes (-14.6 to -13.5, TP <= -1.0).

Frames: docs/screenshots/ep05-final-{2,12,28,44,56}s.png viewed (hook title, night well, Bologna army with ~30,000? tag, poet scene, end card). No guide overlay. Observation: in the 44s frame the quill tip overlaps the end of "THE STOLEN BUCKET" scroll title slightly.

Deliverables: Got Everything Covered/Weird History/Season 1/Ep05 - The War of the Bucket/ (Ep05 - The War of the Bucket.mp4, Script.md, Post copy.txt).
Post copy: title and hashtags verbatim; description 2 hedged sentences ("The story goes", "Historians say") then Follow line; Facebook caption.

Concerns: package.json render:ep05 not added; no typecheck/regression stills run in this task; raw and final are ~120 MB each; quill/title overlap minor.

# Ep06 render report

Commands:
- Render (package.json not edited, another agent owns it; render:ep06 script line still pending): `npx remotion render src/index.ts Ep06 out/ep06-napoleon-rabbits.mp4 --codec=h264` (sandbox off, no guides): exit 0, 1654 frames, 110.4 MB, 4m12s wall. Bundle succeeded first try.
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): measured I -19.79, TP -1.76, LRA 9.50, thresh -30.64, offset 0.87. Pass 2 at -14 would run dynamic (~ -14.87).
- Retargets (linear=true, same measured values, encoded output measured): I=-12.5 -> -13.5 LUFS (edge); I=-12.8 -> -13.7 LUFS (used).
- Final: `ffmpeg -i raw -c:v copy -af "loudnorm=I=-12.8:TP=-1.8:LRA=11:measured_I=-19.79:measured_TP=-1.76:measured_LRA=9.50:measured_thresh=-30.64:offset=0.87:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 55.1333 out/ep06-napoleon-rabbits-final.mp4`
- Small copy: `ffmpeg -i final -c:v libx264 -crf 30 -vf scale=720:-2 -c:a aac -b:a 96k out/ep06-preview-small.mp4` = 7,399,838 B (7.4 MB).

ffprobe (final): h264 1080x1920 30/1, 1654 frames, 55.133 s; AAC 48 kHz, 55.133 s. 109,479,956 B.
ebur128 (encoded final): integrated -13.7 LUFS, true peak -1.5 dBTP, LRA 5.6 LU. Passes (-14.6 to -13.5, TP <= -1.0).

Frames viewed: docs/screenshots/ep06-final-{2,12,28,42,54}s.png (hook title with Napoleon silhouette and rabbit; Berthier with crates and "BERTHIER," caption; Napoleon swarmed with rabbit on bicorne; flashback card with carrot thought bubble; end card). No guide overlay, no unsafe-area type seen.

Deliverables: Got Everything Covered/Weird History/Season 1/Ep06 - Napoleon's Rabbit Attack/ (Ep06 - Napoleon's Rabbit Attack.mp4, Script.md, Post copy.txt). Post copy: title and hashtags verbatim; description 2 hedged sentences ("According to General Thiébault's memoirs", "The story goes") then Follow line; Facebook caption.

Concerns: package.json render:ep06 not added; no typecheck/regression stills run in this task; raw and final are ~110 MB each; loudness only at -13.7 via I=-12.8 retarget (loudnorm dynamic fallback); 12s frame has a large empty sky area above Berthier (design, not a defect); render-report.md from the brief is this file (task-5-report.md).

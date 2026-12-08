# Ep07 render report

Commands:
- Render (package.json not edited, another agent owns it; render:ep07 script line still pending): `npx remotion render src/index.ts Ep07 out/ep07-london-beer-flood.mp4 --codec=h264` (sandbox off, no guides): exit 0, 1708 frames, 155.6 MB. Bundle succeeded first try.
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): measured I -18.16, TP -0.72, LRA 13.90, thresh -28.92, offset 1.59. Falls to dynamic mode (LRA > 11), predicted -15.59.
- Retargets (linear=true, same measured values, encoded output measured): I=-13.2 -> -14.7; I=-12.8 -> -14.5; I=-12 -> -14.1 (TP -1.1); I=-11.5 -> -14.0 LUFS, TP -1.2 (used).
- Final: `ffmpeg -i raw -c:v copy -af "loudnorm=I=-11.5:TP=-1.8:LRA=11:measured_I=-18.16:measured_TP=-0.72:measured_LRA=13.90:measured_thresh=-28.92:offset=1.59:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 56.9333 out/ep07-london-beer-flood-final.mp4`
- Small copy: `ffmpeg -i final -c:v libx264 -crf 30 -vf scale=720:-2 -c:a aac -b:a 96k out/ep07-preview-small.mp4` = 6,607,916 B (6.6 MB).

ffprobe (final): h264 1080x1920 30/1, 1708 frames, 56.933 s; AAC 48 kHz, 56.933 s. 154,632,377 B.
ebur128 (encoded final): integrated -14.0 LUFS, true peak -1.2 dBTP, LRA 5.4 LU. Passes (-14.6 to -13.5, TP <= -1.0).

Frames viewed: docs/screenshots/ep07-final-{1,8,20,32,55}s.png.
- 1s: hook, sunburst, ribbon and giant BEER, dark foamy wave with paper-colour crest over Georgian rooftops.
- 8s: brewery vats cutaway, tag "OCT 17, 1814 - ST GILES", tiny workers.
- 20s: beat 4 vat burst, foam and staves, no people.
- 32s: beat 7: still lane, ankle-deep dark beer, plain "8 LIVES LOST" card, no stamp, no figures, caption "LOST THEIR LIVES."
- 55s: end card.
No guide overlay; no type in unsafe areas seen.

Deliverables: Got Everything Covered/Weird History/Season 1/Ep07 - The London Beer Flood/ (Ep07 - The London Beer Flood.mp4, Script.md, Post copy.txt). Post copy: title and hashtags verbatim; description 2 sober sentences stating eight deaths, act of God, duty recovered, then Follow line; sober Facebook caption.

Concerns: package.json render:ep07 not added; typecheck and Ep1-6 regression stills not run in this task; loudness required I=-11.5 retarget (dynamic fallback, LRA 13.9); raw and final are ~155 MB each.

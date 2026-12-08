# Task 5 report: Ep03 final render and delivery

Status: DONE


Commands:
- npm run typecheck: clean
- added "render:ep03" to package.json
- npm run render:ep03 (sandbox off, no input props, guides off): exit 0, ~395 s, 1942 frames, 114.6 MB (out/ep03-dancing-plague.mp4)
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): measured I -19.97, TP -0.65, LRA 7.00, thresh -30.71, offset 1.16
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-14:TP=-1.8:LRA=11:measured_I=-19.97:measured_TP=-0.65:measured_LRA=7.00:measured_thresh=-30.71:offset=1.16:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 64.7333 out/ep03-dancing-plague-final.mp4
- small copy: ffmpeg -i final -c:v libx264 -crf 30 -vf scale=720:-2 -c:a aac -b:a 96k out/ep03-preview-small.mp4 (6.5 MB)

Final file (ffprobe): h264 1080x1920 30fps, AAC 48 kHz stereo, duration 64.733 s (video and audio), 113.5 MB.
Loudness (ebur128, encoded file): integrated -14.6 LUFS, true peak -1.4 dBTP, LRA 5.4 LU.
Frames checked: docs/screenshots/ep03-final-{2,15,30,45,63}s.png - match scenes, no safe-area guide overlay (63 s is the end card).

Weak spots: duration 64.73 s is over the original 62 s cap (accepted, 55-66 s check passes). Source true peak -0.65 dBTP and -20 LUFS, so loudnorm ran dynamic and landed at the low edge of the accepted range (-14.6).
Deliverables: Got Everything Covered/Weird History/Season 1/Ep03 - The Dancing Plague of 1518/ (mp4, Script.md, Post copy.txt)

Deliverable sizes: mp4 113,545,354 B; Script.md 3,642 B; Post copy.txt (written).
Small copy: out/ep03-preview-small.mp4, 6,502,982 B (6.5 MB).
Screenshots: docs/screenshots/ep03-final-{2,15,30,45,63}s.png (540 wide).
Concerns: Loudness -14.6 is at the edge of the accepted band; Script.md was copied from episodes/ep03-dancing-plague/SCRIPT.md. Post copy description hedged (no toll, no cause). Scene code, audio, timeline and public/ untouched.

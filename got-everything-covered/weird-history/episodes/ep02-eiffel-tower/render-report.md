# Ep02 render report

Commands:
- npm run typecheck (after deleting unused src/episodes/ep02/scenes/parts/Placeholder.tsx; grep showed no importers): clean
- npm run render:ep02 (sandbox off, no input props, guides off): exit 0, ~160 s, 1936 frames, 126.8 MB (out/ep02-eiffel-tower-con.mp4)
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): measured I -18.88, TP -1.79, LRA 12.50, thresh -29.74
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-14:TP=-1.8:LRA=11:measured_*:offset=0.55:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 64.5333 out/ep02-eiffel-tower-final.mp4
- small copy: ffmpeg -i final -c:v libx264 -crf 30 -vf scale=720:-2 -c:a aac -b:a 96k out/ep02-preview-small.mp4 (5.9 MB)

Final file (ffprobe): h264 1080x1920 30fps, AAC 48 kHz stereo, duration 64.533 s (video and audio), 125.7 MB.
Loudness (ebur128, encoded file): integrated -14.4 LUFS, true peak -1.4 dBTP, LRA 5.9 LU.
Frames checked: docs/screenshots/ep02-final-{2,15,30,45,62}s.png - match scenes, no safe-area guide overlay (62 s is the end card).

Weak spots: duration 64.53 s is over the original 62 s cap; the controller accepted a 66 s cap for Ep 2. Source audio -18.9 LUFS, so loudnorm ran in dynamic mode.
Deliverables: Got Everything Covered/Weird History/Season 1/Ep02 - The Man Who Sold the Eiffel Tower/ (mp4, Script.md, Post copy.txt)

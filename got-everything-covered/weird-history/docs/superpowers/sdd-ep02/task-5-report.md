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

## Extra details
- package.json: added "render:ep02".
- ffprobe: stream0 h264 1080x1920 r_frame_rate 30/1 duration 64.533333; stream1 aac 48000 Hz 2ch duration 64.533292; format duration 64.533333, size 125686750 B.
- ebur128 raw output: I -14.4 LUFS, LRA 5.9 LU, true peak -1.4 dBFS.
- Deliverable sizes: mp4 125,686,750 B; Script.md 3,919 B (copy of episodes/ep02-eiffel-tower/SCRIPT.md); Post copy.txt (Ep 1 layout, 2-sentence description with no sum or dealer count).
- Small copy: out/ep02-preview-small.mp4, 5.9 MB (720 wide).
- Concerns: none beyond the accepted 64.53 s duration. Script.md is the SCRIPT.md table, as Ep 1.

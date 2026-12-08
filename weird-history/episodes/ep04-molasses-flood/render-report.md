# Ep04 render report

Commands:
- npm run typecheck: clean
- render:ep04 script line NOT yet added to package.json (another agent was editing it for Ep05). Render was run directly: npx remotion render src/index.ts Ep04 out/ep04-molasses-flood.mp4 --codec=h264 (sandbox off, no input props, guides off): exit 0, ~297 s, 1873 frames, 161.6 MB
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): measured I -18.79, TP -1.11, LRA 13.10, thresh -29.61, offset 1.98
- pass 2 at I=-14 landed at -14.9 LUFS (outside range; linear gain impossible without clipping, so loudnorm ran dynamic). Re-ran with target I=-12 (same measured values), which landed at -14.0:
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-12:TP=-1.8:LRA=11:measured_I=-18.79:measured_TP=-1.11:measured_LRA=13.10:measured_thresh=-29.61:offset=1.98:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 62.4333 out/ep04-molasses-flood-final.mp4
- small copy: ffmpeg -i final -c:v libx264 -crf 30 -vf scale=720:-2 -c:a aac -b:a 96k out/ep04-preview-small.mp4 (6.9 MB)

Final file (ffprobe): h264 1080x1920 30fps, AAC 48 kHz stereo, duration 62.433 s (video and audio), 160.5 MB.
Loudness (ebur128, encoded file): integrated -14.0 LUFS, true peak -1.2 dBTP, LRA 4.6 LU.
Frames checked: docs/screenshots/ep04-final-{2,14,30,45,61}s.png - match scenes (title, tank leaks, elevated railway, court, end card), no safe-area guide overlay.

Weak spots: duration 62.43 s (accepted, 55-66 s check passes). Source is quiet and peaky (-18.8 LUFS, TP -1.1), so the loudnorm target had to be set to -12 to land at -14.0 measured. Raw render and final are both ~160 MB.
Deliverables: Got Everything Covered/Weird History/Season 1/Ep04 - The Boston Molasses Flood/ (mp4, Script.md, Post copy.txt)

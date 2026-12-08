# Ep01 render report

Commands:
- npm run render:ep01 (sandbox off, no input props, guides off): exit 0, ~188 s, 1819 frames, 168 MB (out/ep01-great-emu-war.mp4)
- loudnorm pass 1 (I=-14 TP=-1 LRA=11): measured I -21.12, TP -1.54, LRA 7.30, thresh -31.92
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-14:TP=-1.8:LRA=11:measured_*:offset=0.98:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -t 60.6333 out/ep01-great-emu-war-final.mp4

Final file (ffprobe): h264 1080x1920 30fps, AAC 48 kHz stereo, duration 60.633 s (video and audio).
Loudness (ebur128): integrated -14.6 LUFS, true peak -1.0 dBTP, LRA ~4 LU.
Frames checked: docs/screenshots/ep01-final-{2,15,30,45,58.6}s.png - match beat stills, no safe-area guide overlay.

Weak spots: target was -14 LUFS; -14.6 achieved. A first attempt with TP target -1.0 gave -14.3 LUFS but -0.4 dBTP after AAC encode, so the TP target was lowered to -1.8 to keep the encoded file at or below -1.0 dBTP. Source audio is quiet (-21 LUFS), so loudnorm applies a limiter/dynamic mode.
Deliverables: Got Everything Covered/Weird History/Season 1/Ep01 - The Great Emu War/ (mp4, Script.md, Post copy.txt)

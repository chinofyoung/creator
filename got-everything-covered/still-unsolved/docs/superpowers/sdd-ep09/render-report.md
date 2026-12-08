# Ep09 render report

- Fixes applied: ClueBoard.tsx MarkerNote "WHAT DO THEY MEAN?" y 1284 -> 1304 (only change); 8 stale ep09 stills deleted.
- package.json: added "render:ep09" (single additive edit, re-read first).
- Render: npx remotion render src/index.ts Ep09 out/ep09-kryptos.mp4 --codec=h264 --port=3191, sandbox off -> exit 0, 2063/2063 frames, 85.6 MB (about 30 min, concurrent renders). Raw 1080x1920, 30 fps, 68.767 s.
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): input_i -21.85, TP -1.72, LRA 2.60, thresh -32.25, offset 0.92. Dynamic (-14.92 out), so retargeted I=-13.0.
- Final: -c:v copy, loudnorm I=-13.0 with pass-1 measurements, aresample=48000, alimiter=limit=0.72:level=disabled:attack=2:release=50, aac 192k, -t 68.767 -> out/ep09-kryptos-final.mp4. First try with limit=0.8 gave -0.9 dBTP (fail), so limit lowered to 0.72.
- Measured on encoded file (ebur128 peak=true): -13.9 LUFS integrated, -1.8 dBTP, LRA 2.6 LU. In band.
- ffprobe: h264 1080x1920 30 fps 68.767 s (2063 frames), AAC 48 kHz 68.767 s, 84.6 MB.
- Preview: out/ep09-preview-small.mp4, 720 wide, CRF 30, aac 96k, 4.1 MB.
- Frames viewed (docs/screenshots/): ep09-final-3s (hook/title), 12s (exhibit A + card), 38s (clue board start, Berlin clock), 48s (beat 9 clue board, UNPROVEN stamp, marker note clear of caption), 65.2s (CASE OPEN landed). Safe area holds, no ciphertext reproduced.
- Deliverables: Got Everything Covered/Still Unsolved/Season 1/Ep09 - Kryptos/ (Ep09 - Kryptos.mp4, Script.md, Post copy.txt).
- Post copy hedged: K4 never publicly cracked; 2025 answer reportedly found in archived papers and sold to a private buyer (about $963,000 in description only), never made public. No solver/buyer names.

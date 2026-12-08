# Ep06 render report

Commands:
- package.json NOT edited (owned by another agent); render:ep06 script deferred. Rendered directly: npx remotion render src/index.ts Ep06 out/ep06-wow-signal.mp4 --codec=h264 (sandbox off): exit 0, 1972 frames, 73.5 MB. Raw ffprobe: 1080x1920, 30 fps, 65.733 s.
- loudnorm pass 1 (I=-14 TP=-1.8 LRA=11): input_i -21.66, TP -3.70, LRA 2.80, thresh -32.00, offset 0.80. Dynamic mode (-14.80 out), so retargeted to I=-13.0.
- final: ffmpeg -i raw -c:v copy -af "loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.66:measured_TP=-3.70:measured_LRA=2.80:measured_thresh=-32.00:offset=0.80,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=50" -c:a aac -b:a 192k -ar 48000 -t 65.7333 out/ep06-wow-signal-final.mp4
- preview: libx264 crf 30, scale 720:-2, aac 96k -> out/ep06-preview-small.mp4 (3.7 MB)

ffprobe (final): h264 1080x1920 30 fps, AAC 48 kHz, 65.733 s, 72.5 MB.
Loudness (ebur128 peak=true, encoded file): -13.5 LUFS integrated, true peak -1.6 dBTP, LRA 2.0 LU. Integrated sits at the top edge of the accepted band.

Gap check: silencedetect (-35 dB, 0.15 s) on the final mix finds no silence at all (also none at -30/-24 dB) because the static bed runs under the gaps, so it cannot be used on the mix. Gaps were instead computed from timeline.json voStartFrame plus ffprobe VO clip lengths:
1->2 0.45 s, 2->3 0.26, 3->4 0.25, 4->5 0.51, 5->6 0.25, 6->7 0.26, 7->8 0.28, 8->9 0.82, 9->10 0.42, 10->11 0.42. Beats 2-7 are about 0.25 s except 4->5 (0.51, after "Wow!"). Last VO ends 61.84 s; end card starts 62.73 s.

Frames viewed (docs/screenshots/): ep06-final-3s (hook/title), 21.5s (printout circle, "and wrote one word"), 23.5s (circle plus red "Wow!" and WOW! keyword), 43s (slips before stamps), 44.8s (three NO SIGNAL stamps), 49.5s (theory cards, third mid-typing), 62.3s (CASE OPEN), 64.5s (end card, not viewed). All clean and inside the safe area.

Deliverables: Got Everything Covered/Still Unsolved/Season 1/Ep06 - The Wow! Signal/ (mp4, Script.md, Post copy.txt)

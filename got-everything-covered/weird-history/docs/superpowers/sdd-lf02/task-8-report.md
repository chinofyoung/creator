# Task 8 report: render, check, deliver (LF02)

Status: DONE_WITH_CONCERNS (disk space only).

## Render
- Node 22.22.0, sandbox off, `--timeout=120000`.
- Audio WAV: `remotion render ... LF02 audio.wav --codec=wav` (481.233 s, 48 kHz stereo).
- Video: `--codec=h264 --muted --concurrency=4`, 14437/14437 frames, one pass, no crashes, 916 MB.
- Mux: `out/lf02-moon-hoax.mp4` (raw: video copy + AAC 320k of the raw mix). Final: `out/lf02-moon-hoax-final.mp4` (video copy + normalized AAC 192k).
- Final ffprobe: h264 1920x1080 30 fps, 14437 frames, 481.233 s (8:01.2); AAC 48 kHz 481.24 s.

## Loudness
- Pass 1 on audio.wav: I -17.08 LUFS, TP +0.06, LRA 2.70, thresh -27.47, offset 0.59.
- Pass 2: `loudnorm=I=-13.5:TP=-2.0:LRA=11:measured_*:linear=true,aresample=48000`, AAC 192k.
- ebur128 on the FINAL mp4: I -14.0 LUFS, true peak -1.2 dBTP, LRA 2.9 LU. Passes (-14, TP <= -1.0).

## Detect (final mp4)
- blackdetect (d=0.5, pix_th=0.10): no hits.
- freezedetect (n=-60dB, d=4): no hits.
- silencedetect (n=-50dB, d=3): no hits.
- Nothing to explain against the timeline; no defects found.

## Frame grabs (docs/screenshots/, all viewed except 3300/7200/11300/13000)
Chapter/title midpoints:
- lf02-final-f514.png: cold open, Moon bison and red flowers, Earth in the sky.
- lf02-final-f1103.png: title card.
- lf02-final-f2496.png: Ch1, copies-sold chart (steady climb, "SIX-CENT PAPERS" line).
- lf02-final-f6046.png: Ch2, biped beavers with baby, forest.
- lf02-final-f9530.png: Ch3, dated Sun front page with callouts (Herschel, Brewster, microscope).
- lf02-final-f12520.png: Ch4, Poe with balloon-to-Moon and Sun page, tag "POE LATER CLAIMED".
Spread points:
- lf02-final-f1900.png: masthead dropping in (mid-entrance, otherwise clean).
- lf02-final-f3300.png, f4700.png (the telescope lens), f7200.png, f8900.png ("THE SUN CLAIMED" flat circulation chart), f11300.png, f13000.png, f13800.png (press under masthead).
End card:
- lf02-final-f14347.png: "WEIRD HISTORY / Subscribe to Got Everything Covered".
All viewed frames are clean: legible dated headline, no clipping or overlap, no placeholders.

## Deliverables
`/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Longform/02 - Moon Hoax/`
| File | Bytes |
|---|---|
| The Newspaper That Found Life on the Moon.mp4 | 928,171,335 (byte-identical to out/lf02-moon-hoax-final.mp4) |
| Thumbnail.png (1280x720, re-rendered from LF02Thumb via remotion still) | 1,275,254 |
| Script.md (clean lines + chapter headings) | 6,650 |
| YouTube copy.txt | 2,728 |

Also in out/: lf02-moon-hoax.mp4 (raw) 934,265,860; lf02-moon-hoax-final.mp4 928,171,335; lf02-thumbnail.png 1,275,254; lf02-preview-phone.mp4 21,578,819 (854x480, crf30 maxrate 380k, AAC 64k, 481.24 s); lf02-audio-check.wav (pre-existing, untouched).

## YouTube copy
- Title: "New York Believed There Were Bat-People on the Moon (The Great Moon Hoax)" + 2 alternates.
- Chapters (startFrame/30): 0:00 Cold open, 0:39 Ch1 The Penny Paper (1178), 2:03 Ch2 Six Articles (3694), 4:35 Ch3 Everyone Believed It (8278), 5:55 Ch4 The Man Behind It (10663).
- Description claims kept to FACTS.md hedges (circulation and Yale stories called "mostly legend"; "never retracted, never really apologised"; Locke admitted publicly in 1840).

## Concerns
- Free disk was 21 GB at preflight (brief wants 25 GB); it worked, and 16 GB remain. Nothing outside out/lf02* and scratch was deleted.
- Raw mix peaked at +0.06 dBTP, so the -13.5/-2.0 linear loudnorm is applying about +3.5 dB with some limiting; LRA is 2.9, so no audible pumping.
- Other sessions' renders loaded the machine, so everything ran slowly but finished without errors.
- Scratch: /private/tmp/claude-501/s/656028644977/scratchpad/lf02/ (audio.wav 92 MB, a.m4a, logs, Script.md, yt.txt).
- Not re-run in this task: tsc and the two regression md5s (no source was touched).

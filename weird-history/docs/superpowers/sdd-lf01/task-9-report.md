# Task 9 report: render, thumbnail, delivery

**Status: DONE_WITH_CONCERNS.** The concerns are minor and listed at the end.

## Render history
1. **First attempt** (`npx remotion render src/longform/index.ts LF01 out/lf01-poyais.mp4 --codec=h264`): all frames rendered in 29 min, then audio mixing failed with "No space left on device". The coordinator then freed about 39 GB.
2. **Second attempt:**
   - It first failed straight away with `Cannot find module 'node:fs'`, because this session's PATH now resolved to Node 10.
   - I re-ran it with `/Users/chinoyoung/.nvm/versions/node/v22.22.0/bin` first on PATH.
   - With the machine heavily loaded by other sessions' renders (load average 50–185), Chrome crashed: `Timeout (30000ms) exceeded rendering the component at frame 8387` after 45 min.
3. **What worked:** picture and sound rendered separately, then muxed. All runs used Node 22 and the sandbox off.
   - **Audio:** `npx remotion render src/longform/index.ts LF01 <scratch>/audio.wav --codec=wav --timeout=120000`
     - About 6 min (07:17–07:23).
     - 529.033 s, 48 kHz stereo.
   - **Video:** `npx remotion render ... LF01 <scratch>/v00.mp4 --codec=h264 --muted --timeout=120000 --concurrency=4`
     - About 50 min (07:23–08:13).
     - 15871 frames, 529.033 s, 1.2 GB.
     - I meant to render it in chunks, but I used the wrong flag: `--frame-range` instead of Remotion's `--frames`. So it rendered the whole film in one pass. It completed cleanly, and I stopped the loop before it started any further full renders.
   - **Mux:**
     - The raw file is `out/lf01-poyais.mp4`: video copied, AAC 320k.
     - Every frame is the normal Remotion output; only how the render was split up differs.

## Loudness (two-pass loudnorm)
- **Pass 1** (on audio.wav, with `I=-14:TP=-1.8:LRA=11`) measured:

  | Measure | Value |
  |---|---|
  | I | -22.36 LUFS |
  | TP | -0.75 dBTP |
  | LRA | 3.40 LU |
  | thresh | -32.75 |
  | offset | 0.90 |

  Getting to -14 needs +8.4 dB of gain, which would break the TP limit. So loudnorm falls back to dynamic mode, and its predicted output is -14.9.
- **Retargets** (`linear=true` with the measured values, then AAC 192k / 48 kHz, then ebur128 on the encoded file):

  | Settings | Integrated | True peak | Result |
  |---|---|---|---|
  | I=-13.1, TP=-1.8 | -13.8 | -0.4 | TP too hot |
  | I=-13.3, TP=-2.5 | -14.3 | -1.8 | |
  | I=-13.3, TP=-3.0 | -14.6 | -2.0 | |
  | **I=-13.0, TP=-2.3** | **-14.0** | **-1.6** | **used** |

- **Final:** `ffmpeg -i out/lf01-poyais.mp4 -i a.m4a -map 0:v -map 1:a -c copy -movflags +faststart -t 529.0333 out/lf01-poyais-final.mp4`
  - The a.m4a filter was `loudnorm=I=-13.0:TP=-2.3:LRA=11:measured_I=-22.36:measured_TP=-0.75:measured_LRA=3.40:measured_thresh=-32.75:offset=0.90:linear=true,aresample=48000`.
- **ebur128 on the final mp4:** integrated **-14.0 LUFS**, true peak **-1.6 dBTP**, LRA 3.0 LU. This passes the target of -14 ±0.5 with TP ≤ -1.0.

## Final file
- ffprobe:
  - h264, 1920×1080, 30 fps, 15871 frames, **529.033 s (8:49.03)**
  - AAC 48 kHz, 529.048 s
  - 1,221,762,680 B
- `out/lf01-poyais-final.mp4` and the deliverable copy are byte-identical (checked with `cmp`).

## Detect results (final mp4)
- **blackdetect** (d=0.5, pix_th=0.10): **no hits.**
- **freezedetect** (n=-60dB, d=4): **one hit**, 371.567–378.567 s (7.0 s). That is frames 11147–11357, which falls entirely inside beat 3.10 (frames 11107–11384). This is the plain still card the brief calls for, so it is intended.
- **silencedetect** (n=-50dB, d=3): **no hits.** Even the 3.10 card, where the music is out, does not drop below -50 dB for 3 s.

## Frames viewed (docs/screenshots/)
- **At chapter midpoints:**
  - `lf01-final-15.7s.png`: cold open, the family with trunks at the dock
  - `lf01-final-33.8s.png`: title card "THE PRINCE OF A COUNTRY THAT DIDN'T EXIST"
  - `lf01-final-73.0s.png`: Ch1, the wedding oval. The nameplate reads "G. M" because it is still typing on.
  - `lf01-final-190.3s.png`: Ch2, the foreign-loans bond board
  - `lf01-final-335.5s.png`: Ch3, the rain over the shelters, sober navy
  - `lf01-final-461.5s.png`: Ch4, Caracas citizenship
- **At spread points:**
  - `lf01-final-58.8s.png`: the Atlantic map with the ship, 1812 tag
  - `lf01-final-117.6s.png`: the Mosquito Coast map
  - `lf01-final-176.3s.png`: the triple-harvest cornfield
  - `lf01-final-235.1s.png`: the commission and plumed-hat mirror
  - `lf01-final-293.9s.png`: loading at Leith
  - `lf01-final-352.7s.png`: rescue, a ship off the coast
  - `lf01-final-411.5s.png`: the Nouvelle Neustrie office in Paris
  - `lf01-final-470.3s.png`: the 1837 back-street Poyais office
  - `lf01-final-525.0s.png`: end card
- All frames are clean, with no placeholders and no broken layouts.
- Minor: in the 58.8 s frame the ship sits over the "BRITAIN" map label. In the 117.6 s frame, "CARIBBEAN SEA" is cut at the right edge while the camera pans.

## Preview
`out/lf01-preview-small.mp4`: 1280×720, 529.03 s, **41,413,891 B (41.4 MB)**. Encoded with crf 30, maxrate 560k and AAC 96k. A first pass without the maxrate cap came out at 57 MB.

## Thumbnail
- New `src/longform/lf01/Thumb.tsx` (`LF01Thumb`), registered in `src/longform/LongformRoot.tsx` as a 1280×720 Still.
- Design:
  - a navy sunburst with a mustard halftone disc
  - MacGregor in the cazique outfit, gesturing
  - the Poyais Banknote with a large brick "FAKE" stamp
  - the headline in extruded Anton: "HE INVENTED" / "A COUNTRY"
  - a ribbon reading "THE POYAIS SCAM"
- Rendered to `out/lf01-thumbnail.png`. I viewed it at full size and at 320 px wide; everything reads at 320 px.

## YouTube copy
- Title "He Invented a Country and Sold It (The Poyais Scam)", plus 2 alternates.
- Description: 3 short paragraphs. Every claim is from SCRIPT.md.
- Chapters, from the timeline startFrames: 0:00 Cold open, 0:36 The Soldier (1089), 1:49 Inventing a Country (3294), 4:30 The Voyage (8126), 6:40 Again (12002).
- Sources line: Wikipedia, Britannica, History.com and Historic UK. Sinclair is listed as further reading.
- Also included: tags and a Facebook caption.

## Regression
- `CastSheetEp07` md5 `eabab0e2ea7bec53eb5cae466968ff42` matches `cast07.md5`.
- `npx tsc --noEmit` passes.
- I did not touch `src/kit/**`, `src/Root.tsx` or `package.json`.

## Delivered
`/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Longform/01 - Poyais/`:

| File | Size |
|---|---|
| `The Prince of a Country That Didn't Exist.mp4` | 1,221,762,680 B |
| `Thumbnail.png` | 1,237,816 B |
| `Script.md` | 17,724 B |
| `YouTube copy.txt` | 2,139 B |

Also in `out/`:

| File | Size |
|---|---|
| `lf01-poyais-final.mp4` | 1,221,762,680 B |
| `lf01-poyais.mp4` (raw) | 1,227,954,184 B |
| `lf01-preview-small.mp4` | 41,413,891 B |
| `lf01-thumbnail.png` | 1,237,816 B |

I kept the raw file, since 30 GB is still free.

## Concerns
- The raw mix sits low, at -22.4 LUFS, so loudnorm worked in dynamic (limiter) mode. The LRA is only 3.0, so this is not audible as pumping, but a future longform mix could be lifted about 6 dB at the source.
- The final and raw files are about 1.2 GB each, because the paper grain is costly for h264.
- Other sessions' renders were loading the machine heavily, and that is what crashed the second attempt. Use `--timeout=120000` for future longform renders.
- My temp files are in `/private/tmp/claude-501/s/656028644977/scratchpad/chunks/` (about 1.4 GB: v00.mp4, audio.wav, test m4a files). They can be cleared.

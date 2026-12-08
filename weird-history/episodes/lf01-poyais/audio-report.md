# LF01 Poyais audio report (v2, with the 11 extension lines)

Voice: George `JBFqnCBsd6RMkjVDRZzb`, eleven_v4, stability 0.4 / similarity 0.75 / style 0.5 / boost on / speed 1.05.
- 67 VO lines from SCRIPT.md: the 56 originals plus 11 extension lines (2.10a, 2.10b, 3.2a, 3.6a, 3.6b, 3.8a, 3.9a, 4.5a, 4.6a, 4.7a, 4.9a). All were generated with `/with-timestamps`.
- TTS chars: 5,874 (v1) + 43 (4.2 regeneration) + 1,187 (extension) = 7,104.
- TTS respellings (captions unchanged): years spelled out (1786, 1812, 1817, 1820, 1821, 1822, 1825, 1826, 1837, 1838, 1845); "St Joseph" -> "Saint Joseph"; "Cazique" -> "Cacique". The controller accepted both respellings.

Timeline:
- Gap 0.5 s, lead-in 0.3 s (C.1), tail 0.4 s (4.11).
- Extra gaps: C.4 0.8, C.5 0.6, C.6 0.4, 3.10 1.5, 3.11 1.0, 4.9 0.8.
- Title 150 frames after C.6; chapter cards 120 frames before 1.1/2.1/3.1/4.1; end card 180 frames.
- Beat order comes from `beat_key`: C first, then chapter.number, with a letter suffix after its base (2.10 < 2.10a < 2.10b < 2.11).

**totalFrames 15871 = 529.03 s = 8:49.** That is 11 s under the 9:00 floor of the target. No lines were cut or padded.

Chapter starts: Cold open 0:00, Ch1 0:36 (frame 1089), Ch2 1:49 (3294), Ch3 4:30 (8126), Ch4 6:40 (12002), end card 8:43 (15691).

## Alignment
`alignment/<ID>.json` exists for all 67 beats. `words[]` ({word, start, end}, in seconds) is relative to the trimmed `public/lf01/vo/<ID>.wav`; the file also has `trimOffsetSec` and raw/normalized character alignment.
3.4 word starts (s): There 0.00, no 0.55, Saint 0.87, Joseph 1.11, **No 2.15** cathedral 2.31, **No 3.35** opera 3.67, **No 4.71** harbour 4.95.
ElevenLabs word ends can run about 0.1–0.2 s past the real audio; starts are reliable.

## VO sanity check (`scripts/check_vo.py`, words/s against the median of 2.65)
- All 67 lines are within 0.82–1.25× except 4.2 ("Same country. Same promises. New customers.", 0.59×).
- 4.2 has two deliberate ~0.4 s pauses between its sentences. It was regenerated once and came back the same (3.83 s against 3.84 s), so the new take is kept; the old one is in `scripts/raw/rejected/`.
- The extension lines range from 0.87× (3.2a) to 1.12× (3.8a). None were regenerated.

## SFX (public/lf01/sfx)
Generated (ElevenLabs sound generation): seawaves 15 s, rain 15 s, jungle 15 s, ship 10 s, crowd 10 s (banquet murmur), press 4 s, splash 2 s.
Reused (copied): slam, stamp, whoosh, ding (ep01); wind, gavel (ep04); quill (ep05); coins (ep08); pages (ep09); carriage (ep06). `wind` is copied but not placed.

Placement (word-synced from alignment; absolute frames are in timeline.json `sfx[]`):
- **Cold open and cards:** C.1 whoosh at +3 frames (note slides in); C.5 stamp on "exist"; T slam at +4 frames; each chapter card gets a whoosh at +2 frames (vol 0.6).
- **Ch 1:**
  - 1.3 ship ambience (0.4)
  - 1.5 quill on "married" (0.5)
  - 1.6 stamp on "republic"
  - 1.7 splash on "jumping"
  - 1.8 seawaves (0.3)
- **Ch 2:**
  - 2.2 quill on "grant"; 2.3 coins on "jewellery"; 2.4 jungle (0.35); 2.5 carriage on "London"; 2.6 crowd (0.4)
  - **2.10a** quill on "commissions" (0.5); **2.10b** stamp on "coat" (coat of arms)
  - 2.11 pages on "guidebook"; 2.12 stamp on "existed"; 2.13 coins on "shillings"; 2.14 stamp on "loan"; 2.16 press on "printer"; 2.17 coins on "savings"
- **Ch 3:**
  - 3.1 ship (0.45). The 10 s file plays out inside 3.2; 3.2a has nothing new.
  - 3.3 seawaves (0.35)
  - 3.4 four soft whooshes (0.5), one on each "No"
  - 3.5 jungle (0.35). The 15 s file ends inside 3.6a.
  - **3.6b** ship (0.3) as the second ship arrives
- **Sober stretch:**
  - 3.7 rain (0.45). The 15 s file runs into 3.8a.
  - **3.8a** gets no hits
  - 3.9 seawaves (0.2). It ends inside 3.9a, before 3.10.
  - **3.9a** gets no hits
  - **3.10 nothing**
  - 3.11 seawaves (0.15)
  - These are ambience only, with nothing comic.
- **Late Ch 3:** 3.12 pages on "newspapers" (0.6); 3.13 carriage on "slipped" (0.6).
- **Ch 4:**
  - 4.1 quill on "company"; 4.3 stamp on "passports" (0.7); 4.4 gavel on "trial"; 4.5 gavel on "acquitted" plus a stamp 12 frames later
  - **4.5a** pages on "crash" (0.6)
  - **4.6a, 4.7a (Josefa, quiet), 4.9a** get no SFX
  - 4.11 seawaves (0.35) and jungle (0.2)
- **End card:** E ding at +6 frames.
- **Caps:** `durationFrames` on an ambience is a hard cap, at the end of the beat or of the named later beat, and never past the file length. The composition should fade the last ~15 frames. The "overrun" warnings for 3.1, 3.5, 3.7 and 3.9 are intentional, because those ambiences span the following beat(s).

## Music (public/lf01/music): ElevenLabs `/v1/music` (music_v1)
- `bed-wry.mp3` 150 s: wry 1820s chamber music (string quartet, harpsichord, pizzicato).
- `bed-sombre.mp3` 60 s: slow cello and strings.
- `sting-short.mp3` 2.9 s: a new generation. Its sound decays naturally by about 1.6 s and the rest is near silence. It was trimmed from 3.06 s to 2.9 s with a 0.5 s fade-out; the original is in `scripts/raw/music/`. **This is the sting in use.**
- `sting.mp3` 6.1 s: the original sting, kept but not placed.

Placement is in `music.json` (absolute frames, `{file, startFrame, endFrame, loop, volume, fadeInFrames, fadeOutFrames, note}`):
- bed-wry 0 → 9964 (start of 3.7, after 3.6b), vol 0.12, loop.
- bed-sombre 9964 → 11107 (3.7 through 3.9a, out at the start of 3.10), vol 0.12. **Music is out for 3.10 and 3.11.**
- bed-wry 11507 (3.12) → 15871 (end), vol 0.10, 90-frame fade in and out.
- sting-short (vol 0.5, 87 frames, played whole) at T 939, ch1 1089, ch2 3294, ch3 8126, ch4 12002.

Nothing has been listened to. The beds and sting are assumed instrumental from the prompts.

## Files
- lines.json (built by scripts/make_lines.py from SCRIPT.md), timeline.json, music.json, alignment/*.json (67).
- lf01-narration-preview.mp3: VO placed on the timeline with silent cards, 8:49.
- Scripts: make_lines.py, gen_audio.py (`[vo|sfx|music] [--redo ID]`, idempotent), build_timeline.py, test_build_timeline.py, check_vo.py.

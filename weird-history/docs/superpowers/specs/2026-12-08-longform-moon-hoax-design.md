# Weird History Longform 02: "The Newspaper That Found Life on the Moon" (Great Moon Hoax)

Status: approved by the user on 2026-12-08 ("go ahead"). Build straight through to delivery with no mid-build gates; this is the user's standing preference.

## Intent
This is the second widescreen longform Weird History video on Got Everything Covered, after LF01 Poyais. It tells the true story of the Great Moon Hoax. In August 1835 the New York penny paper *The Sun* ran six articles. They claimed that Sir John Herschel had used a giant new telescope at the Cape of Good Hope to see forests, unicorns, walking beavers and winged "man-bats" on the Moon. The city believed it and *The Sun*'s sales soared. Richard Adams Locke wrote it. Herschel knew nothing about it, and Poe was furious. The user picked it from the earlier shortlist.

## Goals
- An 8-minute story that people watch to the end. A natural length of 7:30 to 9:30 is acceptable.
- The arc builds up and then winds down: each article is stranger than the last, belief peaks, the hoax unravels, and it still matters today.
- The same identity as LF01 and the Shorts: vintage poster and risograph art, George narrating, a wry deadpan tone.
- Accuracy. Every claim is checked against sources. The famous embellishments are hedged or dropped, for example claims about circulation records, the Yale professors' visit, or how and when Locke confessed.

## Non-goals and anti-goals
- Don't pad the story to reach 10 minutes. If it runs short, extend it with real context, never filler.
- No sober turn is needed because nobody died. It stays family-friendly throughout.
- No host, mascot or recurring cast. No GoAbroad references.
- No mocking the people who believed it. The joke is on the hoax and the newspaper business, not on the readers.
- The longform must not change the output of the Shorts or of LF01. The md5 checks of the CastSheetEp07 still and the LF01 thumbnail must still pass.

## Approaches considered
1. **Add LF02 to the existing weird-history project.** It reuses the src/longform kit, the LF01 pipeline (scripts, timeline builder, chapter structure) and the voice. **Chosen**, because everything carries over.
2. Generalise LF01's code into a shared longform framework first. That is premature with only two episodes; reuse the kit and copy the patterns instead.
3. A separate project. That would rebuild everything for nothing.

## Decided
- **Format:** 16:9, 1920×1080, 30 fps, about 8 minutes, H.264 mp4, audio normalised to −14 LUFS with true peak at or below −1 dBTP.
- **Narrator:** the same George settings as LF01: `JBFqnCBsd6RMkjVDRZzb`, eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost on, speed 1.05.
- **Structure:** cold open, then title, then 4 chapters, each opened by a poster-style chapter card, then the end card.
  - **Cold open:** the man-bats. "In 1835, a newspaper told New York there were people on the Moon. With wings."
  - **Ch 1, "The Penny Paper":** the 1830s New York newspaper wars, Benjamin Day's *Sun*, and newsboys selling on the street. Also Herschel, who was real, famous and genuinely in South Africa with a big telescope.
  - **Ch 2, "Six Articles":** the series day by day, escalating from the telescope and lens to forests and seas, bison, the blue unicorn and biped beavers, then the man-bats and the temple, and finally the telescope being "destroyed".
  - **Ch 3, "Everyone Believed It":** reprints, crowds, sales and the reaction of other papers. Use only claims that hold up after fact-checking.
  - **Ch 4, "The Man Behind It":** Locke; the rival paper exposing him; Poe's grievance over his own moon story; Herschel's reaction; *The Sun* never really apologising; and closing on why it still matters.
  - **End card:** the LongformEndCard from the kit.
- **Visuals:** the newspaper itself is the recurring prop. Each article appears as a page or headline in period type and pushes into its illustrated vision. The central contrast is the dazzling invented Moon in ink-on-newsprint colours against the real, plain life in New York's print shops and streets. Use large poster tableaux with slow camera moves, as in LF01.
- **Captions:** none burned in.
- **Music:** a wry period bed with ElevenLabs music, ducked under the voice, plus a short sting for the reveals.
- **Lessons carried over from LF01:**
  - Fact-check the script before any visuals.
  - Mix the raw audio about 6 dB hotter at the source, aiming for roughly −16 to −18 LUFS before loudnorm.
  - Put Node 22 first on PATH.
  - Render the WAV audio-only and the muted h264 video separately with `--timeout=120000`, then mux them.
  - Check disk space before rendering.
  - Watch for map labels and text that get clipped or overlapped during pans.
- **Location:** episode folder `episodes/lf02-moon-hoax/`, code in `src/longform/lf02/` with new figures under `src/longform/figures/`, assets in `public/lf02/`, and the ledger in `docs/superpowers/sdd-lf02/`. The LongformRoot registers `LF02` and `LF02Thumb` alongside LF01.
- **Deliverables:** in `~/Desktop/Creator/Got Everything Covered/Weird History/Longform/02 - Moon Hoax/`. They are the mp4 named after the title, a 1280×720 thumbnail PNG, `Script.md`, and `YouTube copy.txt` containing the title, description, chapter timestamps, tags and a Facebook caption.

## Left to the builder
- The exact beat breakdown and timings, from the fact-checked script and the voice track.
- Designs for the figures and props: Locke, Herschel, Benjamin Day, newsboys, the 1835 print shop and street, the telescope, the Moon creatures and temple, and the newspaper pages.
- SFX choices.

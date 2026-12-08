# Weird History Longform 01 — "The Prince of a Country That Didn't Exist" (Poyais)

Status: approved by the user 2026-12-07 ("go ahead"). Build straight through to delivery, no mid-build gates (standing user preference).

## Intent
The first full-length, widescreen Weird History video on Got Everything Covered (YouTube main feed, not Shorts/Reels). It tells the true story of Gregor MacGregor, who invented the Central American country of Poyais in the 1820s, sold its land, bonds and banknotes in Britain, sent ~250 settlers to a jungle, and then ran the scheme again in France. Longform lets the stories carry more weight than a 60-second Short can: real characters, escalation, a twist ending.

## Goals
- A ~10 minute (9–12 min accepted) story people watch to the end: clear acts, a cold-open hook, a "he did it again?" twist.
- Same identity as the Shorts: vintage poster / risograph art, George narrating, wry-deadpan tone.
- Accurate: every claim checked; uncertain details hedged ("the story goes", "historians think", "around").

## Non-goals / anti-goals
- No host, mascot or recurring cast (playlist rule).
- No gore. The settler deaths (~180 of ~250) are stated plainly and soberly, like Ep04/Ep07: no comedy, no comic SFX, no bodies shown.
- Not a stretched Short: it must not feel like 10 one-minute clips glued together. Chapters, recurring props and slower pacing hold it together.
- No "Why Does That Happen?" branding, no GoAbroad references.

## Approaches considered
1. **Add a widescreen longform episode to the existing weird-history Remotion project, reusing style, voice, kit and pipeline.** Chosen: everything carries over; only the frame and pacing are new.
2. Separate new project: rebuilds the kit, voice and pipeline for nothing.
3. Assemble the longform from Shorts-style vertical beats: wrong format and pacing for YouTube's main feed.

## Decided
- **Format:** 16:9, 1920×1080, 30 fps, ~10 min. H.264 mp4, audio loudnorm −14 LUFS.
- **Narrator:** ElevenLabs George (`JBFqnCBsd6RMkjVDRZzb`), eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost, speed 1.05 (same as the Shorts).
- **Structure:** cold open → title → 4 chapters, each opened by a poster-style chapter card:
  - Cold open: the Poyais banknote. "This money is real. The country isn't."
  - Ch 1 "The Soldier": MacGregor's real military career and failed adventures.
  - Ch 2 "Inventing a Country": the land grant, London society, the guidebook, the bonds and banknotes.
  - Ch 3 "The Voyage": the settlers' ships, the empty jungle, disease, the toll (sober).
  - Ch 4 "Again": the French scheme, passports, trial, acquittal, comfortable death in Caracas; closing.
  - End card (widescreen version of the kit end card) with a subscribe prompt.
- **Visuals:** large illustrated poster tableaux with slow camera pans/zooms; recurring props (Poyais banknote, the guidebook, the map, the bond) tie the chapters together. Fantasy St Joseph (what was promised) vs. the real jungle (what they found) is the central visual contrast.
- **Captions:** none burned in (YouTube subtitles cover it). Type on screen is limited to titles, chapter cards, tags and documents.
- **Music:** a quiet period-feel bed under the narration if ElevenLabs music generation is available, ducked well under the voice; silence under the toll beat. If unavailable, SFX/ambience only.
- **Deliverables** in `~/Desktop/Creator/Got Everything Covered/Weird History/Longform/01 - Poyais/`: the mp4, a 1280×720 thumbnail PNG, `Script.md`, and `YouTube copy.txt` (title, description, chapter timestamps, tags) plus a Facebook caption.

## Left to the builder
- Exact beat breakdown and timings from the script and voice track.
- How widescreen kit pieces (title, chapter card, end card, camera move) are built; they must not change the vertical Shorts' output.
- Figure and prop designs for the period (1810s–1840s Britain, the Mosquito Coast, Paris, Caracas).
- SFX choices (none comic in Ch 3).

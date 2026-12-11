# Kids Bible: voice auditions (model: eleven_v4, mp3_44100_128)

> **CAST (picked 2026-12-10):** Narrator = **Maria Moody** (`wGcFBfKz5yUQqhqr0mVy`). Pip = **Teddy Twinkle** (`XjGYkUkzth8BPs29fmcV`). Both are shared-library voices used by ID. Final Ep01 settings are recorded in the section below.


I haven't listened to any of these, so please audition them yourself. Every file came back from the API with HTTP 200 and has a sensible length (checked with ffprobe): narrator lines run 15.8 to 18.2s, Pip lines 8.9 to 9.8s, tag lines 2.3 to 3.0s.

- Candidates: `candidates/narrator-<direction>-<n>-<name>.mp3`, `candidates/pip-<n>-<name>.mp3`
- Tag line ("Good question, Pip. Let's find out.") for each narrator: `candidates/tag-<direction>-<n>-<name>.mp3`
- Demo scenes (narrator line, 0.4s gap, Pip, 0.4s gap, narrator tag): `demo-grandmother.mp3`, `demo-grandfather.mp3`, `demo-young-parent.mp3`. Each one pairs that direction's recommended narrator with Pip #1 (Teddy Twinkle).
- Regenerate: `python3 scripts/gen.py [file-substring]`. Rebuild a demo: `scripts/demo.sh <direction> <n-slug> <pip-file>`. The full candidate data is in `scripts/cands.json`.

None of the account's premade voices is an older woman, and very few are child or cartoon voices, so every candidate comes from the ElevenLabs shared library. Their voice IDs work directly in the TTS API without adding them to the account's library. The only premade storyteller that fits is **George** (`JBFqnCBsd6RMkjVDRZzb`, "Warm, Captivating Storyteller", British, middle-aged). He would be a strong grandfather pick, but I left him out because another channel already uses him. **Bill** (`pqHfZKP75CvOlQylNhV4`, old American, "Friendly and comforting voice ready to narrate your stories") is a premade backup, but the Fern channel already auditioned him.

| Role | Direction | # | Voice | voice_id | ElevenLabs description | Settings | Pick |
|---|---|---|---|---|---|---|---|
| Narrator | grandmother | 1 | Maria Moody | `wGcFBfKz5yUQqhqr0mVy` | Grandmotherly Storykeeper. Old American female, calm, narrative_story. "patience in the pauses" | N | **Recommended**: described outright as a grandmotherly storyteller, calm pace |
| Narrator | grandmother | 2 | Grandma Rachel | `0rEo3eAjssGDUCXHYENf` | Wise Southern Senior. Friendly grandma who tells tall tales, US Southern | N | |
| Narrator | grandmother | 3 | Beatrice | `kkPJzQOWz2Oz9cUaEaQd` | Mature, Gentle and Engaging. Old British female, warm rich tone, calm steady pace | N | |
| Narrator | grandfather | 1 | Michael Moody | `PerZoH0r6nxBZXCoIPpv` | Grandfatherly, warm. Old American male, "like coming home to grandpa's house" | N | **Recommended**: grandfatherly and warm, and not overused |
| Narrator | grandfather | 2 | Spuds Oxley | `NOpBlnGInO9m6vDvFkFC` | Grandpa. Friendly Southern grandpa, tall tales, warm, gentle. Very widely used (about 3.1M clones), so it may sound familiar | N | |
| Narrator | grandfather | 3 | Oliver | `L1aJrPa7pLJEyYlh3Ilq` | Clean, British and Steady. Mature, warm and kind, with a hint of whimsical humor | N | |
| Narrator | young-parent | 1 | Clara | `2OEeJcYw2f3bWMzzjVMU` | Children's Storyteller. American female, warm, enchanting, pleasant | N | **Recommended**: built for children's stories, warm and friendly |
| Narrator | young-parent | 2 | Jon | `JYUzXNeyCPmymMkfcicu` | Children's Storyteller. Warm American male for kids' and bedtime stories, calm | N | |
| Narrator | young-parent | 3 | Anna | `Cx2PEJFdr8frSuUVB6yZ` | Children's Book Narrator. Young Midwestern American female, upbeat, elementary-teacher feel | N | |
| Pip | - | 1 | Teddy Twinkle | `XjGYkUkzth8BPs29fmcV` | Cute Cartoon. Sweet, playful, adorable little cartoon boy who is kind and cheerful | P | **Recommended**: cute little-kid cartoon character that should not be shrill |
| Pip | - | 2 | Lily (cute) | `Pt5YrLNyu6d2s3s4CVMg` | Soft, Cute and Sweet. Young American female with a soft, cute tone, for animated characters | P | |
| Pip | - | 3 | Sarah (neutral) | `emSmWzY0c0xtx5IFMCVv` | Fun, Open-minded and Youthful. Young, gender-neutral, believable, characters and animation | P | Alternate if you want Pip to be gender-neutral |
| Pip | - | 4 | Riley | `Cq8gMra8w0trADKyB4Hi` | Soft-Spoken and Curious. Energetic, expressive animated voice for children's content | P | |
| Pip | - | 5 | Cherry Twinkle | `XJ2fW4ybq7HouelYYGcL` | Bubbly and Sweet. Bright, bubbly animated voice for kids. May skew high or squeaky | P | |

Settings:
- **N** (narrator): stability 0.55, similarity 0.8, style 0.25, speed 0.92, speaker boost on.
- **P** (Pip): stability 0.3, similarity 0.75, style 0.6, speed 1.05, speaker boost on.

No settings were tuned per voice, because I can't judge by ear.


## Final Ep01 settings (Task 3, 2026-12-10)

Used by `scripts/gen_audio.py` (settings from `scripts/channel.json`, per-line overrides in the episode's `episode.json`), model `eleven_v4`, `/with-timestamps`, mp3_44100_128, then trimmed and normalised to -16 LUFS / -1.5 dBTP. I could not listen, so nothing was tuned by ear; the audition defaults were kept.
- Narrator, Maria Moody: stability 0.55, similarity 0.8, style 0.25, speed 0.92, speaker boost on. Measured pace about 2.5 words/s.
- Pip, Teddy Twinkle: stability 0.3, similarity 0.75, style 0.6, speed 1.05, speaker boost on.
- Pip line 1.4 only ("It's so dark... What's going to happen?", must sound hushed and curious): stability 0.5, style 0.35, speed 0.95, seed 7. Needs a listen; redo with `python3 gen_audio.py vo --redo 1.4` after editing `LINE_SETTINGS`/`LINE_SEED`.


## Ep02 settings (Task 3, 2026-12-10)

Channel voices and settings unchanged (narrator Maria Moody, Pip Teddy Twinkle; see channel.json). Nothing tuned by ear; I could not listen.
- Lines 3.1, 4.2, 7.2 (narrator) came out fast (3.5-4 words/s vs about 2.5-3 typical; short words). Re-voiced twice (second time with seed 11 recorded in `episode.json` `lineSeed`); pace stayed about the same, so kept. Worth a listen.
- S3.3 keeps the Ep01 override (speed 0.7, stability 0.7) with pauses before "and", "Where", "Genesis" (word indices 6, 10, 13; confirmed against the real alignment).
- Alignment caveat: ElevenLabs `/with-timestamps` returns the input text's characters, so the alignment cannot reveal a mispronounced word. Pronunciation of "Yahweh" (4.1, 8.3, 12.3/S3.1, S3.3), "Eden", "serpent" needs a human listen.

## Special sp01 settings (Task 3, 2026-12-10)

Channel voices and settings unchanged (narrator Maria Moody, Pip Teddy Twinkle; see channel.json). Nothing tuned by ear; I could not listen.
- Lines 3.1, 3.3 (narrator) and 11.1 (Pip) came out fast (3.4-3.6 words/s, short words). Re-voiced three times in all (the third with seed 11, recorded in `episode.json` `lineSeed`); pace stayed about the same, so kept. Worth a listen.
- S3.3 keeps the Ep01 override (speed 0.7, stability 0.7) with pauses before "in", "a", "who", "Luke" (word indices 7, 10, 12, 17; confirmed against the real alignment, resulting pauses about 0.48 / 0.48 / 0.48 / 0.82 s).
- Alignment caveat: the alignment returns the input text's characters, so it cannot reveal a mispronounced word. A human listen is needed for "Caesar Augustus" (2.1), "Nazareth" (2.2), "Bethlehem" (1.3, 2.2, 2.4, 7.1) and "Christ" (5.4, 11.5/S3.1, S3.3).

## Ep03 settings (Task 3, 2026-12-10)

Channel voices and settings unchanged (narrator Maria Moody, Pip Teddy Twinkle; see channel.json). Nothing tuned by ear; no line needed a redo (no pace outlier: narrator 1.9-3.2 words/s, Pip 1.1-3.1).
- New check: every Ep03 VO file was run through ElevenLabs speech-to-text (scribe_v1); all transcripts match the script (Yahweh, Shem, Ham, Japheth, gopher, cubit/cubits recognised as written). STT can't judge stress, so "Japheth" (2.5, 2.6; wanted JAY-feth) and "Yahweh" (1.2, 2.1, 9.1, 10.1) still deserve a listen: `out/listen-check-ep03.wav`.
- S3.3 keeps the Ep01 override (speed 0.7, stability 0.7) with pauses before "He" and "Genesis" (word indices 3, 10; confirmed against the real alignment; 0.4 / 0.5 s).

## Ep04 settings (Task 3, 2026-12-11)

Channel voices and settings unchanged (narrator Maria Moody, Pip Teddy Twinkle; see channel.json). Every Ep04 VO file was run through ElevenLabs speech-to-text (scribe_v1); all match the script except numerals and 9.4 (below).
- 9.4 "So Noah knew that the water was going away.": three takes all transcribed as "So no one knew…". Kept take 3 (lineSettings speed 0.85, stability 0.7) with a 0.15 s pause before "knew" (pauseBefore word 2). Needs a human listen: `out/listen-check-ep04.wav` 1:46.
- 8.1, 8.3, 8.5 (dove beat, 3.3-3.4 words/s) redone with speed 0.85 (little effect on eleven_v4); 8.3 gets a 0.2 s pause before "to", 8.5 before each "and".
- S3.3 keeps the speed 0.7 / stability 0.7 override with pauses before "all", "that", "Genesis" (word indices 3, 10, 17; confirmed against the alignment; 0.4 / 0.3 / 0.5 s).
- Addendum: 9.4 reworded to "Then Noah knew that the water was going away." (controller ruling); regenerated with channel settings, no overrides; STT matches exactly. The 9.4 lineSettings / pauseBefore entries above were removed.

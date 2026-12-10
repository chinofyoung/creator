# Pip's Bible Stories: content rules

These rules are binding for every episode, Short, cover and piece of copy. When a rule and a convenience conflict, the rule wins.

## Story and picture

- **God is shown only as light.** That means `light/*` pieces: washes, glow, and rays from above. God is never a figure, face, hands or silhouette. The sun (`sun/*`) is a created thing, made on Day 4, and never represents God.
- **Nothing in the sky before Day 4.** Before beat 4 there is no sun, moon or stars. The Day 1 light is a diffuse light from above with no hot spot or sun disc. The "before" void is plain deep blue over the waters.
- **Adam and Eve appear only through `ShouldersUpPerson`.**
  - They are always shown shoulders up. Everything below the collarbone is clipped in the component, and foliage stays in front.
  - Camera zoom on them is at most 1.6.
  - There is no torso piece, and no clothing or coverings are invented (God makes clothing in Genesis 3:21).
  - They have warm brown skin and dark hair.
  - Modesty must hold in every frame of every camera move.
- **Pip:**
  - He reacts and asks questions. He never speaks for God and never jokes with Scripture.
  - He is never a symbol of God or the Holy Spirit. He must never read as haloed: don't centre him over a ray hub or sun, or in a glow ring. Put him beside it (e.g. x≈300 on the 1080-wide Shorts).
  - His beak opens only on his own lines (`mouthAt`). On narrator lines it stays closed.
  - He matches `D/characters/pip-sheet.html` / `D/generators/pip-gen.py`.
- **Nothing scary.** The tone is calm, warm and unhurried. Dark scenes are quiet, not ominous. Creatures are round, soft and smiling. There are no frantic cuts.
- **Text.** Use the World English Bible. Every quoted line is WEB verbatim, checked by the quote tests. Every story claim follows the passage; if a line simplifies a quote, it is a retelling (quote `null`), not a quote.
- **Camera:**
  - Zoom is ≥ 1.0. Keep land and water at zoom ≤ 1.4 where possible, and Adam and Eve at ≤ 1.6.
  - Keep vertical pans small, about 20 px.
  - Title-safe is x 96–1824, y 54–1026 on 1920×1080. On Shorts, it is x 60–1020 for text and, on covers, y 250–1500.
- **Motion.** No static frame lasts more than 5 s; a slow drift counts as motion.
- **On-screen text.** Allowed: paper day numbers, the title card, the memory-verse card, the end card and thumbnail/cover lettering. There are no burned-in captions.

## Sound

- **Dialog-first mix.** VO loudness is −16 LUFS integrated, with true peak ≤ −1.5 dBTP.
- **Bed.** There is no constant ambient bed. Music is at most 0.12 and ducked under VO. Paper SFX stay clearly under the voice. Music-only stretches in Shorts may rise; they must duck back before VO.
- **Check.** Run `check_mix.py` on every delivered file. Mastering for the manifest is linear, −16, TP −1.5.

## YouTube copy

- **Episode title.** Use the plain story title, e.g. `In the Beginning`. The channel name already shows under the video.
- **Shorts title.** Use exactly the Short's title followed by `#BibleStories #Shorts`, with those two hashtags only, e.g. `Who Made Everything? #BibleStories #Shorts`. Keep it under about 60 characters.
- **No angle brackets** (the `<` and `>` characters) anywhere in titles, descriptions or tags. YouTube rejects them.
- **No Bible-version lines.** Don't write "(WEB)" after verses, and don't add a "World English Bible (public domain)" line.
- **Made for Kids.** Don't ask viewers to comment, and don't include links in descriptions.
- **Hashtags.** Descriptions end with about 5 relevant hashtags.
- **Playlists.** Only full episodes go in the story-arc playlists, never Shorts.

## Shorts and schedule

- **3 Shorts per episode:**
  1. **Teaser**, a hook question plus a montage, ending on the brand card.
  2. **Pip Asks**, Pip's question about the story and its answer.
  3. **Memory Verse**, one WEB verse, said slowly so kids can say it along.
- Each Short's cover matches its first frame.
- **Schedule (PHT, Asia/Manila):**
  - The episode goes out **Saturday 9 PM**.
  - The Shorts follow on **Monday, Wednesday and Friday at 7 AM** (Teaser, Pip Asks, Memory Verse).

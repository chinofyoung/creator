### Task 3: Composition and scenes 1–6

Create `src/episodes/ep02/`: `Ep02.tsx`, `timeline.ts`, `scenes/Beat01Hook.tsx` … `Beat06Croatoan.tsx` and `scenes/parts/`. Register it in Root and add `stills:ep02`.

- [ ] Build scenes 1–6, with placeholders for 7–11.
- [ ] Use the same rules as Ep 1: absolute SFX, the roomtone bed looped at about 0.18, wind looped within its beats, overruns capped and faded, files over ~350 lines split, and no scene importing another scene.
- [ ] Add a camera drift and push-in on every beat.
- [ ] Verify.



## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees. Never run npm install; `node_modules` is a symlink.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted. Don't cut lines.
- **Palette:** the noir inks only: INK `#121417`, SLATE `#1c2530`, SLATE_MID `#3d4b5a`, FOG `#8e9ba6`, MANILA `#e6d8b8`, MANILA_SHADE `#c8b48a`, PHOTO `#efe9dc`, RED `#b0261c`.
  - RED is the only accent, used only for string, pins, stamps, marker notes and the caption keyword.
- **Type:**
  - Big Shoulders Stencil 800 for titles and stamps.
  - Special Elite for typewriter labels.
  - Oswald 700 for caption pills, with one red keyword.
  - Permanent Marker for handwritten notes.
  - Exhibit labels are at least 32 px.
- **Safe area:** no type at top y<154, bottom y>1498 or right x>950. The caption pill must end at x≤950.
- **Evidence prints:** duotone slate halftone illustrations with strong silhouettes. Never photoreal, never real photos, never portraits of real people. People appear only as distant silhouettes.
- **Indigenous people:** depict the Croatoan people respectfully and without stereotype.
  - At most, show distant silhouettes or a village on the island at dusk, or simply the island and its name.
  - No caricature, no "savage" framing, and no headdress clichés.
  - Present the "joined the Croatoan" theory as a peaceful, plausible possibility.
- **Voice:** Brian (`nPczCjzI2devNBz1zQrb`), eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0.
- **API key:** read it from `ELEVENLABS_API_KEY` only and never print it. Turn the sandbox off for network calls and renders.
- **Never include:** "Unsolved Mysteries" as a title, GoAbroad references, "Why Does That Happen?", Weird History branding, a host, horror, gore or sensationalism.
- **Accuracy:** stick to the record.
  - The Dare Stones are widely considered forgeries, so don't use them.
  - Hedge the colonist count as "about".
  - Present theories as theories.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/` containing `Ep02 - The Lost Colony of Roanoke.mp4`, `Script.md` and `Post copy.txt`. Also `out/ep02-preview-small.mp4`.
- **Screenshots:** PNGs go only in `docs/screenshots/`.
- **Facts:**
  - In 1587, John White led about 115 English colonists to Roanoke Island, in what is now North Carolina.
  - His granddaughter Virginia Dare, born August 1587, was the first English child born in the Americas.
  - White sailed back to England for supplies. War with Spain (the Armada, 1588) delayed his return until August 1590.
  - On his return, the settlement was deserted. The houses had been taken down and a palisade stood. There were no bodies and no signs of a fight.
  - "CROATOAN" was carved on a palisade post, and "CRO" on a tree.
  - They had agreed to carve a Maltese cross if they left in distress. There was none.
  - Croatoan was an island to the south, now Hatteras, home to the Croatoan people, friendly to the English (Manteo was Croatoan).
  - Storms and a damaged ship stopped White from reaching Croatoan, and he never returned.
  - Theories:
    - The colonists joined or merged with the Croatoan or other local peoples.
    - They moved inland (for example, the "Site X" digs).
    - They died from disease, conflict, drought or a Spanish attack.
  - Archaeology is ongoing and inconclusive.

## Review focus

1. **Respectful portrayal** of Native people, with no stereotypes.
2. **Accuracy:** no forgeries or legends stated as fact, and theories hedged.
3. **The look and motion match Ep 1,** with the kit reused rather than forked.
4. **Caption sync** and the safe area.
5. **The CROATOAN carving reveal lands,** and the close is quiet.

---

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1590, a man returned to his colony in America. Everyone was gone. | In fifteen ninety, a man returned to his colony in America. Everyone was gone. | Hook. A typed line "STILL UNSOLVED · CASE 02". The stencil title "THE COLONY THAT VANISHED" thuds in. A print of an empty palisade in fog slides in, and the UNSOLVED stamp lands. |
| 2 | Three years earlier, John White had brought about 115 English settlers to Roanoke Island. | Three years earlier, John White had brought about a hundred and fifteen English settlers to Roanoke Island. | The tab types "CASE NO. 1587-08 · ROANOKE". A duotone map print of the Outer Banks with Roanoke Island circled. A typed note "~115 SETTLERS". |
| 3 | His granddaughter, Virginia Dare, was the first English child born in the Americas. | (same) | An old record card typed "VIRGINIA DARE · B. AUG 1587". A tiny cradle-and-quill icon print. No portrait. |
| 4 | White sailed home for supplies. But war with Spain kept him away for three years. | (same) | Print: a ship sailing away. Then a second print of the Armada silhouettes on the horizon. A typed tag "1588 · SPANISH ARMADA" and a calendar slip "3 YEARS". |
| 5 | When he finally returned, the houses had been taken down. No bodies. No sign of a fight. | (same) | Print: the empty clearing inside a palisade, with house frames dismantled. Typed checklist "BODIES: NONE · STRUGGLE: NONE". |
| 6 | Carved into a post was a single word: Croatoan. | (same) | Close-up print of a weathered post with "CROATOAN" carved into it, revealed letter by letter. The caption keyword is "CROATOAN". |
| 7 | They had agreed: if they left in danger, they'd carve a cross. There was no cross. | (same) | An index card with a typed agreement "IF IN DISTRESS: CARVE A CROSS" and a cross drawn in marker, then a red "NONE" stamp. Red string links it to the post print. |
| 8 | Croatoan was a nearby island, home to friendly Native people. | (same) | A map print with a red dotted line from Roanoke south to Croatoan Island (Hatteras). A distant print of the island shore at dusk with village smoke. Respectful. |
| 9 | A storm stopped White from searching there. He never came back. | (same) | Print: a storm at sea, a ship heeling. A typed tag "WHITE NEVER RETURNED". |
| 10 | Some think the colonists joined the Croatoan people. Others think they moved inland, or died of disease or attack. | (same) | Three theory cards: "THEORY 1 · JOINED THE CROATOAN", "THEORY 2 · MOVED INLAND", "THEORY 3 · DISEASE OR ATTACK". Each is stamped "UNPROVEN". |
| 11 | Archaeologists are still digging. To this day, no one knows what happened to the lost colony. | (same) | A print of a dig trench with a trowel and a small pot shard. Pull back to the folder with all exhibits strung together. The folder closes and CASE OPEN thuds on the last word. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Where |
|---|---|---|
| shared foley | Reuse `public/shared/sfx/` (roomtone, typewriter, stamp, paper, pin, folder, endsting) | Throughout, as in Ep 1 |
| `ep02/wind` | "coastal wind through pine trees, distant waves" (5.0 s, loopable) | Beats 1, 5, 6, 8 (low, about 0.25) |
| `ep02/carve` | "knife scraping letters into wood, short" (1.5 s) | Beat 6 |
| `ep02/storm` | "storm at sea, wind and waves, wooden ship creaking" (3.0 s) | Beat 9 (about 0.4) |
| `ep02/dig` | "trowel scraping soil, gentle" (1.5 s) | Beat 11 |

---

## Controller notes from Tasks 1–2
- Kit and Ep02 scene props: read docs/superpowers/sdd-ep01/task-1-report.md, docs/superpowers/sdd-ep01/task-3-report.md (composition pattern, caption-chunk helper, desk stage, audio tracks, EndCard requires durationInFrames, AmbientTrack uses loopVolumeCurveBehavior "extend") and docs/superpowers/sdd-ep02/task-1-report.md.
- Copy the pattern from src/episodes/ep01/ (don't import from it; put shared helpers in src/kit if not already there).
- OuterBanksMap: give the print image area at least 600 px width (beats 2, 8) so map tags stay at or above 32 px. In beat 8, pass routeColor={RED}.
- CradleQuill can read as a chair at small size. Use a large print in beat 3, next to the "VIRGINIA DARE · B. AUG 1587" record card.
- Audio: timeline.json in episodes/ep02-roanoke/ has a top-level `ambient` array (roomtone 0.18, wind on beats 1/5/6/8 at 0.25, storm on beat 9 at 0.4). It is 1974 frames. dig.wav is quiet; it's fine to keep its timeline volume.
- CarvedPost reveal: whole letters land on the carve SFX in beat 6; the last ~7.5% of the reveal range is idle.

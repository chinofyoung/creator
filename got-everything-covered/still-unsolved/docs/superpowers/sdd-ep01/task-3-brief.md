### Task 3: Composition, end card, and scenes 1–6

- Create `src/episodes/ep01/`, containing:
  - `Ep01.tsx`
  - `timeline.ts`
  - `scenes/Beat01Hook.tsx` … `Beat06Lifeboat.tsx`
  - `scenes/parts/`
- Create `src/kit/EndCard.tsx`: a dark desk with a closed folder stencilled "STILL UNSOLVED", the typed line "NEW CASE EVERY WEEK" and "FOLLOW GOT EVERYTHING COVERED", plus the endsting SFX. Use it in Ep01 after beat 11.
- Copy `../weird-history/scripts/render_beat_stills.mjs` to `scripts/`. Register Ep01 in Root and add `"stills:ep01": "node scripts/render_beat_stills.mjs ep01"`.

Rules:
- Build scenes 1–6 with placeholders for 7–11.
- Use absolute SFX frames.
- Loop the roomtone bed across the whole episode at about 0.18. Loop sea within its beats at about 0.25, faded at the beat edges.
- Cap overruns and fade them.
- Split any file over ~350 lines into `parts/`, and don't let a scene import another scene.
- Add a gentle camera drift and push-in on every beat. Slow it in beats 1 and 10.

Verify: typecheck. Run the stills, view beats 1–6 at several frames, and confirm the type stays in the safe area.



## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted. Don't cut lines.
- **Palette:** the noir inks only:
  - INK `#121417`
  - SLATE `#1c2530`
  - SLATE_MID `#3d4b5a`
  - FOG `#8e9ba6`
  - MANILA `#e6d8b8`
  - MANILA_SHADE `#c8b48a`
  - PHOTO `#efe9dc`
  - RED `#b0261c`

  RED is the only accent. Use it only for string, pins, stamps, marker notes and the caption keyword.
- **Type:**
  - Big Shoulders Stencil 800 for titles and stamps.
  - Special Elite for typewriter labels.
  - Oswald 700 for caption pills, with one red keyword.
  - Permanent Marker for handwritten notes.
  - Exhibit labels are at least 32 px.
- **Safe area:** no type at top y<154, bottom y>1498, or right x>950. The caption pill too must end at x≤950.
- **Evidence prints:** duotone slate halftone illustrations with strong silhouettes. Never photoreal, never real photos, never portraits of real people. Show people as distant silhouettes at most.
- **Voice:** Brian (`nPczCjzI2devNBz1zQrb`), eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0. Delivery is hushed and intrigued.
- **API key:** read it from `ELEVENLABS_API_KEY` only and never print it. Turn the sandbox off for network calls and renders. Fonts load from Google, so renders need network access.
- **Never include:** "Unsolved Mysteries" as a title, GoAbroad references, "Why Does That Happen?", Weird History branding, a host, horror, gore, or sensationalism.
- **Accuracy:** stick to the record.
  - Omit the "half-eaten meals" and "warm tea" legends, which come from Conan Doyle's 1884 story.
  - Present theories as theories, and never claim the case is solved.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/`, containing `Ep01 - The Mary Celeste.mp4`, `Script.md` and `Post copy.txt`. Also `out/ep01-preview-small.mp4`.
- **Screenshots:** PNGs go only in `docs/screenshots/`, never in the project root.
- **Facts:**
  - The brigantine Mary Celeste left New York on 7 November 1872 for Genoa, carrying 1,701 barrels of alcohol.
  - Aboard were Captain Benjamin Briggs, his wife Sarah, their two-year-old daughter Sophia, and seven crew: ten people.
  - The Dei Gratia found her on 4 December 1872, drifting between the Azores and Portugal under partial sail.
  - She was seaworthy, with about six months of food and water, and personal belongings were left behind.
  - The lifeboat was missing. The ship's papers, chronometer and sextant were gone. One pump was dismantled, and about 3.5 ft of water was in the hold.
  - The last log slate entry was on 25 November, about six miles off Santa Maria in the Azores. That is nine days before she was found.
  - Theories:
    - Alcohol fumes or leaking barrels made the captain fear an explosion, so everyone took to the lifeboat.
    - A faulty pump or a false reading led them to believe she was sinking.
    - A waterspout or a seaquake.
    - Foul play, for which there was no evidence; the Gibraltar inquiry found none.
  - The lifeboat and the ten people were never found.

## Review focus

1. **The look matches the approved style test,** and every frame now moves with slow, deliberate desk motion.
2. **Accuracy:** no legend is stated as fact, and the theories are hedged.
3. **Caption sync** and the safe area, including the caption pill's right edge.
4. **The kit is reusable,** with clean props, for Ep 2 and Ep 3.
5. **The close lands quietly:** "no one knows", the folder closing, and the CASE OPEN stamp.

---

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | December 1872. A ship is found sailing across the Atlantic. With no one on board. | December, eighteen seventy-two. A ship is found sailing across the Atlantic. With no one on board. | Hook. Desk under the lamp. A small typed line "STILL UNSOLVED · CASE 01". A stencil title "THE SHIP THAT SAILED ITSELF" thuds onto the folder. The ghost-ship print slides in (paper clip), then the UNSOLVED stamp lands. |
| 2 | She was the Mary Celeste, bound from New York to Genoa with a cargo of alcohol. | (same) | The folder tab types "CASE NO. 1872-12 · MARY CELESTE". A route card: a dotted line from NEW YORK to GENOA across a duotone Atlantic map, and a barrel icon stamped "1,701 BARRELS". |
| 3 | On board: Captain Benjamin Briggs, his wife, their two-year-old daughter, and seven crew. | (same) | A typed crew manifest card: "CAPT. B. BRIGGS", "MRS. S. BRIGGS", "SOPHIA, AGE 2", "+ 7 CREW". A red "10" is circled in marker. No portraits. |
| 4 | A passing ship, the Dei Gratia, found her drifting near the Azores. | (same) | Print: two ships in fog, the Dei Gratia in the foreground and the Mary Celeste distant under ragged sail. Label "EXHIBIT A · 4 DEC 1872". |
| 5 | The ship was seaworthy. Six months of food and water. Belongings left behind. | (same) | Three small prints pinned and typed in one by one: a stocked hold ("FOOD & WATER · 6 MONTHS"), a sea chest and clothes ("BELONGINGS · LEFT"), a sound hull ("SEAWORTHY"). |
| 6 | But the lifeboat was gone. And so were all ten people. | (same) | Print of the deck with empty davits and the rail gap. The red marker circles the gap. Caption keyword "LIFEBOAT". |
| 7 | The last log entry was nine days earlier. Nothing unusual. | (same) | The ship's log index card: "25 NOV 1872 · 8 A.M. · 6 MILES OFF SANTA MARIA". A "LAST ENTRY" stamp. Red string draws from the card to the empty-deck print. Marker note "9 DAYS". |
| 8 | Some think fumes from the alcohol made the captain fear an explosion, so everyone fled into the lifeboat. | (same) | Theory card 1, typed "THEORY 1 · FUMES". A small duotone barrel print with faint vapour lines, and a red dotted arrow to a tiny lifeboat. Stamp "UNPROVEN". |
| 9 | Others point to a broken pump and fear of sinking. Or a sudden waterspout. | (same) | Theory cards 2 and 3 slide in: "THEORY 2 · BROKEN PUMP" (a pump with parts laid out) and "THEORY 3 · WATERSPOUT" (a funnel at sea). Both are stamped "UNPROVEN". |
| 10 | The lifeboat was never found. | (same) | Quiet. An empty-sea print at dusk, with a tiny "?" in red marker on the horizon. Held pause. |
| 11 | To this day, no one knows what happened on the Mary Celeste. | (same) | Pull back to the whole folder. Red string links all the exhibits. The folder closes, a "CASE OPEN" stamp thuds on the cover, and the lamp flickers once. |
| — | (end card) | — | Still Unsolved end card (built in Task 3). |

**SFX** (generate the shared foley once into `public/shared/sfx/` for reuse by later episodes; episode-only sounds go in `public/ep01/sfx/`):

| Name | Prompt | Duration | Where |
|---|---|---|---|
| `shared/roomtone` | "quiet rain on a window at night, distant, soft room tone" | 8.0 s, loopable | Under every beat, looped, about 0.18 volume |
| `shared/typewriter` | "old manual typewriter, a short burst of key strikes" | 1.5 s | Typed labels (beats 1, 2, 3, 7) |
| `shared/stamp` | "rubber stamp thud on paper on a wooden desk" | 0.6 s | UNSOLVED, LAST ENTRY, UNPROVEN, CASE OPEN |
| `shared/paper` | "photograph slid across a desk, paper whoosh" | 0.8 s | Print slide-ins |
| `shared/pin` | "push pin pressed into cork, small click" | 0.4 s | Pins and string |
| `shared/folder` | "cardboard folder closing on a desk, soft slap" | 0.8 s | Beat 11 |
| `shared/endsting` | "single low soft piano note with a long reverb tail, mysterious" | 2.5 s | End card |
| `ep01/sea` | "gentle open sea, waves and creaking wooden ship, distant" | 5.0 s | Beats 1, 4, 6, 10 (low, about 0.25) |

Beat 10 has no SFX apart from roomtone and sea.

---

## Controller notes from Task 2
- episodes/ep01-mary-celeste/timeline.json has a top-level `ambient` array (not in the Weird History schema): roomtone loop across the whole episode (~0.18), sea loop in beats 1, 4, 6, 10 (~0.25). Read it in timeline.ts and loop each bed within its range, with ~10-frame fades at every start/end (the sea beds would otherwise hard-cut at beat boundaries).
- SFX entries: paths relative to public/, absolute frames, optional per-entry `volume` — honour it. End card is 90 frames with the endsting at f1740.

## Controller notes from Task 1 (kit)
- Kit interfaces: read docs/superpowers/sdd-ep01/task-1-report.md first (exported components and props).
- CaptionPill: omit `y` (it's bottom-anchored at 1490). Split long captions (beats 3 and 8 especially) into timed chunks so no pill wraps past 2 lines. Also clamp `maxRight` to ≤950 inside CaptionPill (small kit fix, allowed).
- Clamp Print `labelSize` to a minimum of 32 in the kit (small kit fix, allowed).
- AtlanticRoute assumes a landscape print of about 1.29:1, at least 580 px wide. Use it that way.
- Folder: the cover swing overdraws to the left (to about x−w) when open is between 0.5 and 1, and it's edge-on at 0.5. Leave room, never hold near 0.5, and when you build the close later, render a short motion check (a few stills across the swing).
- Use EmptyDeck, not RailScene, for the empty-deck beat. EMPTY_DECK_GAP and EMPTY_SEA_HORIZON give marker positions.

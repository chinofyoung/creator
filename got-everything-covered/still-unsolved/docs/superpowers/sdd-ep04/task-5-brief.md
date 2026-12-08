### Task 5: Final render and delivery

- **Render:** add `"render:ep04": "remotion render src/index.ts Ep04 out/ep04-flannan-isles.mp4 --codec=h264"`.
- **Loudness:** run a two-pass loudnorm at −14. If it goes dynamic, retarget I to about −13.0 to −13.3 using the pass-1 measurements. Accept −14.6 to −13.5 LUFS and ≤ −1.0 dBTP, measured on the encoded file. Cut with `-t`.
- **Checks:** run ffprobe. Save 5 final frames as `docs/screenshots/ep04-final-*.png` and view them.
- **Post copy:**
  - Title: "Three Lighthouse Keepers Vanished Without a Trace #shorts"
  - Description: 2 true, hedged sentences, then "Follow Got Everything Covered for more unsolved mysteries."
  - Hashtags: `#shorts #mystery #unsolved #StillUnsolved #flannanisles #history #didyouknow`
  - A Facebook caption.
- **Deliverables:** the MP4, `Script.md`, Post copy, `render-report.md`, and a preview under 30 MB.


## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees. Never run npm install; `node_modules` is a symlink.
- **Node:** run `export PATH=~/.nvm/versions/node/v22.22.0/bin:$PATH` before any node, tsc or remotion command. The default Node 10 breaks them.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted. Don't cut lines.
- **Palette:** the noir inks only: INK `#121417`, SLATE `#1c2530`, SLATE_MID `#3d4b5a`, FOG `#8e9ba6`, MANILA `#e6d8b8`, MANILA_SHADE `#c8b48a`, PHOTO `#efe9dc`, RED `#b0261c`. RED is the only accent: string, pins, stamps, marker notes and the caption keyword.
- **Type:**
  - Big Shoulders Stencil 800 for titles and stamps.
  - Special Elite for typewriter labels.
  - Oswald 700 for caption pills, with one red keyword.
  - Permanent Marker for notes.
  - Exhibit labels are at least 32 px.
- **Safe area:** no type at y<154, y>1498 or x>950. The caption pill must end at x≤950. Stamps stay at least 20 px clear of x 950.
- **Evidence prints:** duotone slate halftone illustrations, each with one clear silhouette. Never photoreal, never real photos, never portraits of real people. The keepers appear only as typed names on a roster card, with no figures.
- **Tone:** these are real deaths, long in the past. Keep it sober: no horror, no ghosts, no sea monsters.
- **Voice:** Brian (`nPczCjzI2devNBz1zQrb`), eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0.
- **API key:** read it from `ELEVENLABS_API_KEY` only and never print it. Turn the sandbox off for network calls and renders.
- **Never include:** "Unsolved Mysteries" as a title, GoAbroad references, "Why Does That Happen?", Weird History branding, or a host.
- **Accuracy:** stick to the record.
  - The dramatic "log entries" about crying and praying are later fabrications. Never use them.
  - Never use "untouched meals" or an overturned chair.
  - Present theories as theories.
- **Facts:**
  - The lighthouse is on Eilean Mòr, Flannan Isles, Outer Hebrides, west of Lewis, Scotland. It was first lit in December 1899.
  - The keepers were James Ducat (principal), Thomas Marshall and Donald MacArthur (occasional keeper).
  - On 15 December 1900 the steamer Archtor reported the light was not lit.
  - Bad weather delayed the relief vessel Hesperus until 26 December 1900. Relief keeper Joseph Moore found the station empty. The kitchen clock had stopped and the fire had not been lit for some days. Two sets of oilskins were gone and one set was left behind.
  - The last slate entries were on 15 December.
  - At the west landing there was storm damage: railings were bent, and a box of equipment kept in a crevice about 33 m (110 ft) above sea level had been torn away. Turf was ripped up higher still.
  - Superintendent Robert Muirhead concluded the men were probably swept away by an unusually large wave while securing equipment at the west landing.
  - No bodies were ever found. The light was automated in 1971 and still operates.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/Ep04 - The Flannan Isles Lighthouse/` containing `Ep04 - The Flannan Isles Lighthouse.mp4`, `Script.md` and `Post copy.txt`. Also `out/ep04-preview-small.mp4`.
- **Screenshots:** PNGs go only in `docs/screenshots/`.


## Review focus

1. **Sober, respectful tone:** no legends, no fake log entries.
2. **Accuracy:** dates, names, and the official conclusion hedged as a conclusion, not as proof.
3. **The oilskin detail lands** as the "doesn't add up" clue.
4. **Look and motion match Ep 1–3,** and the kit is reused.
5. **Caption sync,** the safe area, and CASE OPEN landing just after the last word.


## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In December 1900, three lighthouse keepers vanished from a tiny Scottish island. | In December nineteen hundred, three lighthouse keepers vanished from a tiny Scottish island. | Hook. Typed "STILL UNSOLVED · CASE 04". Stencil title "THE KEEPERS WHO VANISHED" thuds in. A print of a lighthouse on a cliff in a storm slides in. The UNSOLVED stamp lands. |
| 2 | The Flannan Isles lighthouse stood on a lonely rock off the west coast of Scotland. | (same) | The tab types "CASE NO. 1900-12 · FLANNAN ISLES". A map print of the Outer Hebrides with Eilean Mòr circled. A typed note: "EILEAN MÒR · OUTER HEBRIDES". |
| 3 | Three men kept the light: James Ducat, Thomas Marshall, and Donald MacArthur. | (same) | A roster card typed "KEEPERS ON DUTY", followed by the three names, typed one by one. No portraits. |
| 4 | On December 15th, a passing ship noticed the light was out. | On December fifteenth, a passing ship noticed the light was out. | A print of a steamer at night passing a dark lighthouse. Typed tag "15 DEC 1900 · LIGHT NOT LIT". |
| 5 | Storms kept the relief boat away until December 26th. | Storms kept the relief boat away until December twenty-sixth. | A print of the relief ship in heavy seas. A calendar slip: "11 DAYS". |
| 6 | The station was empty. The clock had stopped. The fire hadn't been lit for days. | (same) | A print of the keepers' kitchen: a table and a wall clock. Typed checklist "KEEPERS: NONE · CLOCK: STOPPED". Keyword "EMPTY". |
| 7 | Two sets of oilskins were gone. One was still hanging on its hook. | (same) | A print of three coat hooks: two empty, one with an oilskin coat. Red marker circles the remaining coat with "?". Keyword "HANGING". |
| 8 | At the west landing, railings were bent, and a heavy box had been torn from high on the cliff. | (same) | A print of the west landing: steps, bent railings, a high crevice. A typed tag "WEST LANDING · 110 FT UP". Red string from the coat print to this print. |
| 9 | No bodies were ever found. | (same) | A print of empty sea below the cliffs. Typed "BODIES: NEVER FOUND". |
| 10 | The official report said a huge wave swept them away. Others think one man fell, and the others were lost trying to save him. | (same) | Two theory cards slide in: "THEORY 1 · FREAK WAVE" and "THEORY 2 · A RESCUE GONE WRONG". Each is stamped "UNPROVEN". |
| 11 | The light still shines today. But no one knows what happened to the keepers of Flannan Isles. | (same) | A print of the lighthouse beam at dusk. Pull back to the folder with all exhibits strung together. The folder closes and CASE OPEN lands just after the last word. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Where |
|---|---|---|
| shared foley | Reuse `public/shared/sfx/` | Throughout |
| `ep04/storm` | "North Atlantic gale over rocky island, wind and distant surf, steady, continuous, loopable" (5.0 s) | Bed on beats 1, 5, 8 and 9 (about 0.25) |
| `ep04/wave` | "single huge ocean wave crashing on rocks" (2.0 s) | Beat 10, on "huge wave" (about 0.5) |
| `ep04/clock` | "old wall clock ticking then stopping" (2.0 s) | Beat 6, on "the clock had stopped" |

---


### Task 5: Final render and delivery

- Add `"render:ep05": "remotion render src/index.ts Ep05 out/ep05-war-of-the-bucket.mp4 --codec=h264"`.
- Render with no guides.
- Loudness: two-pass loudnorm to −14 LUFS with a TP target of −1.8, then verify ≤ −1.0 dBTP on the encoded file. Cut with `-t` at the exact length.
- Run the ffprobe check, and save 5 frames as `docs/screenshots/ep05-final-*.png` and view them.
- Deliverables:
  - **Files:** the MP4 and `Script.md`.
  - **`Post copy.txt`:**
    - Title: "Two Cities Went to War Over a Bucket 🪣 #shorts"
    - Description: 2 true, hedged sentences, then "Follow Got Everything Covered for more weird history."
    - Hashtags: `#shorts #history #WeirdHistory #warofthebucket #italy #medieval #funfacts #didyouknow`
    - A Facebook caption.
  - **Reports:** `render-report.md`.
  - **Phone copy:** `out/ep05-preview-small.mp4`, under 30 MB.

## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees.
- **Format:** 1080x1920 at 30 fps. Target 55–62 s. Up to 66 s is accepted, and no script line is cut to fit.
- **Palette:** `ink` only: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`.
  - Modena's colours are mustard and navy (the city's yellow and blue).
  - Bologna's colours are brick and paper (the city's red and white).
- **Type:** Anton for titles, Oswald for captions and tags.
- **Safe area:** no type at top y<154, bottom y>1498, or right x>950.
- **Voice:** George (`JBFqnCBsd6RMkjVDRZzb`), eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost on, speed 1.05.
- **Secrets:** read the API key from `ELEVENLABS_API_KEY` only, and never print it. The sandbox is off for network calls and renders.
- **Exclusions:** no "Why Does That Happen?" text, no GoAbroad references, no host.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep05 - The War of the Bucket/`, containing `Ep05 - The War of the Bucket.mp4`, `Script.md` and `Post copy.txt`.
- **Content:**
  - Tone: comic absurdity about the bucket and the rivalry.
  - The battle at Zappolino was real and people died, so draw it as stylized poster banners and spears clashing, with no blood, no fallen bodies and no death toll.
  - Hedge the shaky parts: "the story goes" for the bucket demand, and "some say thirty thousand" for army size. Line 8 states that historians see politics behind it.
  - The real bucket is in Modena today. The original is in the Palazzo Comunale and a copy hangs in the Ghirlandina tower. The script only says "still there", so keep it at that.
  - Landmarks:
    - Modena's Ghirlandina is a tall, slender Romanesque bell tower with a spire.
    - Bologna's Two Towers are tall, plain brick towers, one leaning.
- **Keep Ep 1–4 working:** run `npm run typecheck` plus the regression stills. If any kit file is touched, check the outputs with md5.

## Review focus

1. **The bucket reads instantly as a wooden bucket** (staves, iron bands, rope handle). The two cities must be told apart by colour and towers.
2. **The battle stays stylized**, with no gore.
3. **Regressions** to Ep 1–4.
4. **Captions in sync**, and the total runtime at or under 66 s.
5. **The "still waiting" punchline** in beat 11 lands.

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1325, two Italian cities went to war. Over a bucket. | In thirteen twenty-five, two Italian cities went to war. Over a bucket. | Hook. Title slams in: ribbon "TWO CITIES WENT TO WAR OVER..." and giant "A BUCKET", over a sunburst. A wooden bucket swings on its rope below. |
| 2 | Modena and Bologna were neighbors. And they could not stand each other. | (same) | Split screen. Left: Modena's skyline and Ghirlandina tower in mustard/navy. Right: Bologna's Two Towers in brick/paper. Each side has a banner, and the two glare across a dividing line. Tag "1325 · NORTHERN ITALY". |
| 3 | One night, soldiers from Modena snuck into Bologna… and stole a wooden bucket from the town well. | One night, soldiers from Modena snuck into Bologna... and stole a wooden bucket from the town well. | Night, with a moon. Two Modenese soldiers tiptoe past the city wall to a stone well, unhook the bucket, and sneak off with it held high. |
| 4 | The story goes, Bologna demanded it back. Modena said no. | (same) | A Bologna herald unrolls a scroll: "RETURN OUR BUCKET". A "NO." stamp slams across it in mustard. |
| 5 | So Bologna marched out with a huge army. Some say thirty thousand men. | (same) | Rows of Bologna soldiers with brick banners march across, as far as the eye can see. Tag "~30,000?". |
| 6 | Modena had only a few thousand. | (same) | A much smaller Modena line, some soldiers nervously holding the bucket aloft like a standard. |
| 7 | They met at Zappolino. And somehow… Modena won. | They met at Zappolino. And somehow... Modena won. | A stylized clash of poster banners and spears at the "ZAPPOLINO" tag, then a mustard "VICTORY" banner unfurls with the bucket hoisted high. Bloodless. |
| 8 | Historians say the war was really about popes, emperors and power. | (same) | Two big chess-like figures face off: a pope (tiara) behind Bologna and an emperor (crown) behind Modena, with the small cities on a board. |
| 9 | But the bucket got all the fame. A poet even wrote an epic about it. | (same) | A 1600s poet with a quill writes on a scroll titled "THE STOLEN BUCKET", while the bucket poses heroically in a spotlight. |
| 10 | And Modena kept it. The bucket is still there today, seven hundred years later. | (same) | The bucket in a museum glass case with a small plaque, and the Ghirlandina tower behind it. Tag "1325 → TODAY". |
| 11 | Bologna is still waiting. | (same) | Dusk. A lone Bologna soldier sits on the empty well's edge, chin in hand, waiting. A tumbleweed leaf blows past. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Duration | Where |
|---|---|---|---|
| `slam`, `stamp`, `ding`, `whoosh` | Reuse `public/ep01/sfx/` | — | Title, tags, beat 4 stamp, end card |
| `creak` | "old well rope creaking and wooden bucket clunk" | 1.5 s | Beats 1 and 3 |
| `tiptoe` | "comedic sneaky tiptoe footsteps" | 2.0 s | Beat 3 |
| `army` | "large medieval army marching, drums and horns" | 4.0 s | Beat 5 |
| `clash` | "distant medieval battle, swords and shouts, stylized" | 3.0 s | Beat 7, quieter |
| `cheer` | "crowd cheering victory" | 2.5 s | Beat 7 |
| `quill` | "quill pen scratching on parchment" | 1.5 s | Beat 9 |

---

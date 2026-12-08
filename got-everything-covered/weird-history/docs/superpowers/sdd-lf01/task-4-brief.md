# Weird History Longform 01 "The Prince of a Country That Didn't Exist" (Poyais): implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** A ~10 minute, 16:9 (1920×1080) Weird History video about Gregor MacGregor and Poyais, in the established poster style with George narrating, delivered with thumbnail, script and YouTube copy.

**Architecture:** Same Remotion project (`~/Desktop/Creator/weird-history`), but a **separate entry point** `src/longform/index.ts` → `src/longform/LongformRoot.tsx`, so nothing touches `src/Root.tsx` or `package.json` (another session may be finishing Ep08 there). Run with `npx remotion ... src/longform/index.ts <Id>`. Reuse `src/kit/` (palette, fonts, Paper, Halftone, Sunburst, Stamp, figures/shared, human, napoleonic, Gentleman, Lady, Londoner, Courtroom, Ledger, JungleProps, Settler, Warship) by import; never modify kit files used by Shorts. New widescreen kit goes in `src/longform/kit/`, new figures in `src/longform/figures/`, scenes in `src/longform/lf01/`. Audio pipeline copied from `episodes/ep07-london-beer-flood/scripts/` into `episodes/lf01-poyais/scripts/`.

**Tech stack:** Remotion 4.0.548, React 19, TypeScript, Python 3 (audio scripts), ElevenLabs API, ffmpeg.

**Spec:** `docs/superpowers/specs/2026-12-07-longform-poyais-design.md`. Style reference: `docs/design.md`. Tone model for the toll: `docs/superpowers/plans/2026-12-07-ep07-london-beer-flood.md`.

## Global constraints

- **No git** (not a repo). No worktrees. Do not edit `src/Root.tsx`, `package.json`, or any existing `src/kit/**` file. Do not touch `src/episodes/ep08..10` or `episodes/ep08..10`.
- **Frame:** 1920×1080, 30 fps. Total 9–12 min; don't cut script lines to hit a length.
- **Palette:** `ink` from `src/kit/palette` only: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`. Jungle greens = khaki + navy halftone, not new colours.
- **Type:** Anton (titles), Oswald (tags, documents). No burned-in captions. Widescreen title-safe: keep type inside x 96–1824, y 54–1026.
- **Voice:** George `JBFqnCBsd6RMkjVDRZzb`, eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost on, speed 1.05.
- **API key:** `ELEVENLABS_API_KEY` env only; never print it. Sandbox off for network calls and renders.
- **Tone:** wry/deadpan throughout, except Ch 3 beats 3.7–3.12 (illness and toll): sober, no comic SFX, no bodies, no one shown dying; beat 3.10 is a still plain card. Never mock the settlers.
- **Excluded:** no host, no "Why Does That Happen?", no GoAbroad.
- **Deliverables dir:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Longform/01 - Poyais/` with `The Prince of a Country That Didn't Exist.mp4`, `Thumbnail.png` (1280×720), `Script.md`, `YouTube copy.txt`.
- **Screenshots** only in `docs/screenshots/` (prefix `lf01-`).
- **Shorts must not regress:** after any task, `npx tsc --noEmit` passes, and `npm run still:cast07` md5 matches the copy taken before Task 2 (controller snapshots it).


## Script (exact copy; Task 1 may only change lines it flags as inaccurate, and must report every change)

TTS text = caption text with numbers/years spelled out ("1822" → "eighteen twenty-two", "£200,000" → "two hundred thousand pounds"). Beat IDs are `<chapter>.<n>`; C = cold open.

### Cold open
| ID | Line | Visual |
|---|---|---|
| C.1 | This is a banknote from the country of Poyais. | Black, then a Poyais dollar note slides in centre, slow push-in, engraving detail, halftone. |
| C.2 | It's beautifully printed. It was really issued, in Britain, about two hundred years ago. | Camera glides over the note's engraving: crest, "ONE DOLLAR", "BANK OF POYAIS". Tag "EDINBURGH, 1822". |
| C.3 | People traded their savings for notes like this. Some sold everything they owned to go and live there. | Hands exchange coins for a fan of Poyais notes; a family with trunks at a dock. |
| C.4 | There was just one problem. | Hold on the note. Silence beat. |
| C.5 | Poyais did not exist. | Stamp "DOES NOT EXIST" slams across the note (brick). |
| C.6 | This is the story of the man who invented a country, sold it to thousands of people, and then did it all over again. | Silhouette of MacGregor in regalia, back to camera, over a sunburst; map of an invented coast unrolls. |
| T | (title, no VO; music sting) | `LongformTitle`: "THE PRINCE OF A COUNTRY THAT DIDN'T EXIST", ribbon "WEIRD HISTORY". ~5 s. |

### Chapter 1 — THE SOLDIER (chapter card "CHAPTER ONE · THE SOLDIER")
| ID | Line | Visual |
|---|---|---|
| 1.1 | His name was Gregor MacGregor. He was born in Scotland in 1786, and joined the British Army as a teenager. | Scottish glen → young MacGregor in redcoat. Tag "SCOTLAND, 1786". |
| 1.2 | He fought against Napoleon's armies in Portugal, and he loved the uniform, the medals and the titles even more than the fighting. | Peninsular battlefield in poster style (distant ranks, smoke); MacGregor admiring his own epaulettes in a mirror. |
| 1.3 | In 1812 he sailed to South America, where Spain's colonies were fighting for their independence. | Sailing ship crossing the Atlantic map, dotted route Britain → Venezuela. |
| 1.4 | And to be fair to him, he really did fight. He served with Simón Bolívar's forces, and rose to the rank of general. | MacGregor in a general's uniform on horseback, Bolívar-era flags (generic, not a real flag copy), cheering troops. |
| 1.5 | He even married a cousin of Bolívar himself. | Wedding portrait vignette: MacGregor and Josefa, framed oval. |
| 1.6 | But his later adventures went badly. In 1817 he seized an island off Florida from Spain, and declared a new republic. It lasted a few months. | Amelia Island: MacGregor plants a flag; a "REPUBLIC" banner; calendar pages flip; the flag droops. Tag "AMELIA ISLAND, 1817". |
| 1.7 | Then he led raids on Spanish ports in Panama and Colombia. They ended in disaster. At Porto Bello, the story goes, he escaped by jumping out of a window and swimming to his ship. | Fort at Porto Bello, night; a window, a splash, a tiny swimmer heading to a ship; "THE STORY GOES" tag. |
| 1.8 | By 1820, his reputation in South America was in ruins. So he went looking for somewhere new. | MacGregor alone on a beach, looking at a map; camera pulls back to the Caribbean coastline. |

### Chapter 2 — INVENTING A COUNTRY
| ID | Line | Visual |
|---|---|---|
| 2.1 | On the Mosquito Coast of Central America, in what is now Honduras and Nicaragua, lived a ruler the British called the Mosquito King. | Map zoom to the Mosquito Coast; the Mosquito King (respectful portrait: crown, British-style red coat, as he was actually depicted). |
| 2.2 | In 1820, MacGregor met him and came away with a land grant of around eight million acres, near the Black River. | Two men at a table, a document signed; a land grant scroll with a seal; "8,000,000 ACRES" tag. |
| 2.3 | The price, it's said, was mostly rum and jewellery. | Crate of rum bottles and a jewellery box slide across the table. |
| 2.4 | The land was real. But it was swamp and jungle, with a few huts and the ruins of an abandoned settlement. | Pan across real Black River jungle: mangroves, a ruined hut, mosquitoes. |
| 2.5 | In 1821, MacGregor arrived in London with a very different story. He was now Gregor the First, Cazique of Poyais. A prince. | London skyline; MacGregor in invented regalia (sash, star, plumed hat) steps from a carriage. Tag "LONDON, 1821". |
| 2.6 | London loved him. He was invited to grand dinners, and the Lord Mayor of London held an official reception in his honour. | Guildhall banquet: chandeliers, gentlemen and ladies (kit Gentleman/Lady), toasts; MacGregor at head of table. |
| 2.7 | And everywhere he went, he described his country. | Slow zoom on MacGregor gesturing; a thought-cloud poster frame opens. |
| 2.8 | Poyais, he said, had a capital, St Joseph, with broad streets, a cathedral, a bank and an opera house. | FANTASY ST JOSEPH (mustard-lit, idealised): boulevards, cathedral, colonnaded bank, opera house. Label "ST JOSEPH (AS PROMISED)". |
| 2.9 | The soil was so rich it gave three harvests of corn a year. The rivers were full of gold, he said, lying on the riverbed for anyone to pick up. | Golden fields with triple harvest; a river with glinting nuggets; a hand lifting one. |
| 2.10 | It had a government, an army, its own flag and its own money. | Poyais flag, a toy-like Poyais army parade, ministers in a row. |
| 2.11 | To back it up, a guidebook appeared: more than three hundred pages on the wonders of Poyais, by a Captain Thomas Strangeways. | The guidebook (title page "SKETCH OF THE MOSQUITO SHORE, INCLUDING THE TERRITORY OF POYAIS") opens, pages flip. |
| 2.12 | Historians think MacGregor wrote much of it himself. Captain Strangeways, it seems, did not exist either. | Author portrait frame "CAPT. T. STRANGEWAYS" — the portrait is an empty silhouette with "?"; stamp "NOT FOUND". |
| 2.13 | Then came the selling. Poyais offices opened in London and Edinburgh, offering land for just a few shillings an acre. | Shopfront "POYAIS LAND OFFICE", queue outside; price card "2s 3d PER ACRE". |
| 2.14 | In 1822, a London bank issued a Poyais government loan worth two hundred thousand pounds, a fortune at the time. | Bond certificate "POYAIS LOAN £200,000" with seal, City of London bank facade. Tag "1822". |
| 2.15 | Loans to the new Latin American nations were the hottest investment in London. To many investors, Poyais looked just like the rest. | A board of bonds: COLOMBIA, CHILE, PERU, POYAIS; investors queue; the Poyais bond slots in among them. |
| 2.16 | For the settlers, there was money too. A respected Edinburgh printer produced Poyais banknotes that looked as good as any real ones. | Printing press stamping out the banknote from the cold open (recurring prop). |
| 2.17 | Hundreds of people, farmers, clerks and craftsmen, swapped their savings for Poyais dollars. One shoemaker was even appointed official shoemaker to the Princess of Poyais. | Counter exchange; a shoemaker proudly holding a certificate and a tiny royal shoe. |
| 2.18 | They were promised land, houses and work. A whole new life, waiting for them across the sea. | Settler family looking at the fantasy St Joseph poster on a wall; the poster glows. |

### Chapter 3 — THE VOYAGE
| ID | Line | Visual |
|---|---|---|
| 3.1 | In September 1822, the first ship, the Honduras Packet, left London with about seventy settlers. | Sailing ship "HONDURAS PACKET" departs Thames; tag "LONDON, SEPT 1822". |
| 3.2 | A few months later, a second ship, the Kennersley Castle, sailed from Leith in Scotland with around two hundred more. | Second ship "KENNERSLEY CASTLE" at Leith; families waving. Tag "LEITH, JAN 1823". |
| 3.3 | When the first settlers reached the coast of Poyais, they looked for the capital. | Ship anchors; settlers at the rail with telescope, looking ashore. |
| 3.4 | There was no St Joseph. No cathedral. No opera house. No harbour. | Split-wipe: fantasy St Joseph (left) wipes away building by building to the real jungle; each "No ..." removes one building. |
| 3.5 | Just jungle, a few ruined huts, and the Black River. | Wide pan of the real coast; the Poyais notes in a settler's hand look small. |
| 3.6 | At first, many refused to believe they'd been tricked. Surely there had been a mistake. Surely the Cazique would put it right. | Settlers making camp on the beach, tents, one reading the guidebook, puzzled. |
| 3.7 | Then the rainy season came, and with it, malaria and yellow fever. | SOBER: rain sheets over the camp, dark navy palette, no figures in close-up. |
| 3.8 | Their Poyais dollars were worthless. There was nothing to buy, and no one to buy it from. | Rain-soaked notes in the mud, still. |
| 3.9 | Help finally came from Belize, the British settlement up the coast. Ships carried the survivors there, but many were already too sick to recover. | Small rescue boats in grey dawn; distant figures helped aboard, seen from far away. |
| 3.10 | Of roughly two hundred and fifty people who sailed for Poyais, around one hundred and eighty died. | Plain paper card: "ABOUT 180 OF 250 DID NOT SURVIVE". No stamp, no SFX, music out, slow fade. Hold ≥ 1.2 s after the line. |
| 3.11 | Fewer than fifty ever made it home. | Quiet: a single ship on a grey sea heading home. |
| 3.12 | When the survivors reached London, the newspapers finally took notice. Remarkably, some of them still defended MacGregor, and blamed the men around him. | Newspaper front pages "THE POYAIS EMIGRANTS"; a survivor speaking to a reporter. Tone lifts slightly here. |
| 3.13 | But MacGregor wasn't there to answer questions. He had already left, for Paris. | Empty Poyais office, "CLOSED" sign; a carriage heading off; tag "→ PARIS". |

### Chapter 4 — AGAIN
| ID | Line | Visual |
|---|---|---|
| 4.1 | In France, he started over. With new partners, he set up a company to sell Poyais land and bonds to French investors. | Paris (generic rooftops, no Eiffel Tower — it's 1824); office sign "NOUVELLE NEUSTRIE"; tag "PARIS, 1824". |
| 4.2 | Same country. Same promises. New customers. | Triptych: same banknote, same guidebook (now in French), French investors. |
| 4.3 | But this time, something gave the game away. Dozens of people applied for passports to travel to Poyais, a country French officials had never heard of. | Passport office: a clerk with a stack of applications "POYAIS?"; he looks at a globe, then at the camera. |
| 4.4 | In 1825, MacGregor was arrested, and in 1826 he stood trial in Paris. | Gendarmes (kit Gendarme) escort him; Paris courtroom (kit Courtroom). Tag "PARIS, 1826". |
| 4.5 | And he was acquitted. His French partner was convicted instead, and MacGregor walked free. | Gavel; "ACQUITTED" stamp; MacGregor tips his hat on the courthouse steps. |
| 4.6 | Back in Britain, believe it or not, he kept trying to sell Poyais, in smaller and smaller schemes, for more than ten years. | Smaller and smaller Poyais pamphlets and offices; calendar 1827 → 1837. |
| 4.7 | In 1838, he moved to Venezuela, where his old war service was remembered. He was given citizenship, his general's rank, and a pension. | Caracas, warm light; MacGregor (old) receives a medal/document. Tag "CARACAS, 1838". |
| 4.8 | Gregor MacGregor died in Caracas in 1845, and was buried with full military honours, as a hero of independence. | Cathedral, honour guard, flag-draped procession at a distance. |
| 4.9 | He was never punished for Poyais. | Hold on the banknote again (recurring), slow. |
| 4.10 | He didn't just sell people a fake product. He sold them a whole country: its money, its maps, its government, and its future. | Montage of the recurring props arranged like a poster: note, guidebook, bond, flag, map. |
| 4.11 | And the land itself? It's still there, on the coast of Honduras. Jungle, river and sea, exactly as it always was. | Final wide: the Black River coast at sunset, unchanged; camera rises. |
| E | (end card, no VO) | `LongformEndCard`: "WEIRD HISTORY" + "Subscribe to Got Everything Covered", ~6 s. |

Chapter cards (no VO, ~3 s each, music sting): "CHAPTER ONE · THE SOLDIER", "CHAPTER TWO · INVENTING A COUNTRY", "CHAPTER THREE · THE VOYAGE", "CHAPTER FOUR · AGAIN".

---


### Task 4: Longform figures and props + cast sheet (parallel with Task 2/3)

**Files:** `src/longform/figures/{MacGregor.tsx, MosquitoKing.tsx, Poyais.tsx (Banknote, Guidebook, Bond, PoyaisFlag, GrantScroll, Passport), Places.tsx (StJosephFantasy, BlackRiverJungle, RuinedHut, LandOffice, PrintingPress, BondBoard), Ships.tsx (SailingShip with name prop), Regency.tsx (Settler1820 man/woman/child, Investor, Shoemaker, Clerk, Reporter)}`, `src/longform/CastSheetLF01.tsx` (register in LongformRoot).

**Interfaces produced** (convention as kit figures: `x y scale facing` + pose props, outlines via `strokeFor/useScreenScale` from `src/kit/figures/shared`):
- `<MacGregor x y scale facing outfit("redcoat"|"general"|"cazique"|"civilian"|"old") pose("stand"|"gesture"|"salute"|"tiphat"|"ride"|"swim") phase />`
- `<MosquitoKing x y scale pose("stand"|"sign") />` — dignified, crown + red coat (historically accurate depiction).
- `<Banknote x y scale stamp? />` "BANK OF POYAIS · ONE DOLLAR"; `<Guidebook x y scale open={0..1} lang("en"|"fr") />`; `<Bond x y scale />` "POYAIS LOAN £200,000"; `<PoyaisFlag x y scale wave />` (invented design: green-free — mustard cross on navy with red canton is fine); `<GrantScroll />`, `<Passport />`.
- `<StJosephFantasy x y scale buildings={0..4} />` (buildings removable one at a time for beat 3.4); `<BlackRiverJungle width height sunset? rain? />` (wide, parallax layers); `<SailingShip x y scale name pitch />` (1820s brig, not the 1850s steam Warship).
- Regency people: `<Settler1820 variant("man"|"woman"|"child") pose />`, `<Investor />`, `<Shoemaker />`, `<Clerk />`, `<Reporter />`. Reuse kit `Gentleman`, `Lady`, `Londoner`, `Gendarme`, `Courtroom` where they fit the 1820s.
- [ ] Build; cast sheet at 1920×1080 (two sheets if needed: `CastSheetLF01a/b`).
- [ ] Verify: tsc; render sheets to `docs/screenshots/lf01-cast-*.png`; view and iterate until MacGregor's outfits read clearly, the brig reads as 1820s sail, fantasy vs real are obviously different; Shorts md5 check.


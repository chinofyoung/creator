# SDD ledger — plan: /Users/chinoyoung/Desktop/Creator/weird-history/docs/superpowers/plans/2026-12-07-longform01-poyais.md
Spec: docs/superpowers/specs/2026-12-07-longform-poyais-design.md. User: build straight through, no mid-build gates.
Not a git repo: workspace = docs/superpowers/sdd-lf01/ (same as sdd-ep07 precedent); reviews read files directly instead of git diffs.
Shorts regression baseline: cast07.md5 (docs/screenshots/cast-sheet-ep07.png as of start).
Ruling: Task 1 (docs only, episodes/lf01-poyais/) and Task 2 (src/longform/kit) run in parallel — disjoint files — cost if wrong: none.
Ruling: Tasks 2 and 4 both edit LongformRoot.tsx -> sequential. Task 3 (audio) after Task 1 ruling, may run parallel with Task 4 (disjoint).
Task 1: dispatched (sonnet). Task 2: dispatched (opus). Parallel, disjoint.
Task 1: DONE_WITH_CONCERNS — 0 wrong, 9 hedges. Ruling: all 9 accepted — sourced and minimal — cost if wrong: a slightly softer line.
Ruling: 1.7 reworded by controller to "paddling out to his ship on a log" (avoids "out...out", matches Wikipedia) — cost: none.
Ruling: Task 1 review = controller read of SCRIPT.md change table (research task, no code); no separate reviewer — cost if wrong: an unverified source slip; mitigated by 2-source rule.
Ruling: shoemaker's later suicide stays out of script and visuals.
Task 1: complete. SCRIPT.md is the source of truth for Task 3+ (not the plan's script table).
Task 3: dispatched (opus), parallel with Task 2 (disjoint: episodes/lf01-poyais, public/lf01).
Task 2: DONE_WITH_CONCERNS (5 minor). Controller viewed lf01-kit-sheet.png: title, chapter cards, end card, plain card, tag/stamp, camera all clean and on-style. cast07 md5 match.
Ruling: Task 2 review = controller visual pass (pure visual kit, typecheck + md5 evidence in report) — cost if wrong: a kit defect surfaces in scene tasks, fixable there.
Ruling: extra files PaperWide/Extruded/frame.ts accepted. ChapterCard usage: number="Chapter One" word="I" title="The Soldier".
Ruling (carry to Tasks 5–8): keep PaperWide border/grain OUTSIDE <Camera> so halftone/grain don't scale on zoom.
Task 2: complete.
Task 4: dispatched (opus), owns LongformRoot.tsx; parallel with Task 3 (disjoint).
Task 3: DONE_WITH_CONCERNS — 13058 frames = 7:15, under 9–12 min target. Tests 12/12. Music API works (beds + sting).
Ruling: extend script with 11 sourced lines (docs/superpowers/sdd-lf01/extension-lines.md, ~100 s) + gap 0.35→0.45 s rather than slowing George — spec says ~10 min; padding with silence would drag — cost if wrong: ~10 min more audio gen.
Ruling: "Cacique" pronunciation / "Saint Joseph" voice read accepted. Ask Task 3 for a ≤3 s sting.
Task 1 follow-up: fact-check extension lines (resume). Then Task 3 follow-up: generate + rebuild timeline (resume).
Task 1 extension: DONE_WITH_CONCERNS — 11 lines kept, 9 reworded for accuracy (shorter). Ruling: accepted as reworded.
Ruling: gap 0.35→0.5 s, chapter cards 90→120 f; George speed unchanged (keeps Shorts voice) — if total lands ~8:45–9:00 accept; padding beyond that would drag — cost if wrong: video slightly under 9 min.
Task 3 follow-up: sent (resume).
Task 3 extension: DONE_WITH_CONCERNS — 15871 f = 8:49. Tests 17/17. Controller check: 73 segments, 0 overlaps, all audio files exist.
Ruling: accept 8:49 (per earlier ruling; ≈9 min, padding would drag) — cost if wrong: user asks for a longer cut; gap knob noted (0.1 s ≈ 6.7 s).
Ruling: Task 3 review = controller timeline sanity + tests evidence; audio unheard — final review notes it — cost if wrong: a bad TTS take found in final render, regenerate one line.
Task 3: complete. Chapter starts: Ch1 0:36, Ch2 1:49, Ch3 4:30, Ch4 6:40, end 8:43.
Task 4: DONE. Controller viewed cast-a and cast-d: MacGregor 5 outfits distinct + consistent, Mosquito King dignified, St Joseph fantasy vs Black River clearly different, props legible. md5 OK.
Ruling: Task 4 review = controller visual pass (visual deliverable; tsc + md5 evidence) — cost if wrong: fix in scene tasks.
Ruling (carry to Task 8): "old" MacGregor's white hair reads like a helmet/bandage — fix in Task 8 (only user is Ch4) — cost: minor.
Ruling (carry to Tasks 5–8): BlackRiverJungle flat khaki beach — scenes should crop/frame it or add foreground props so it doesn't read as an empty slab.
Task 4: complete.
Task 5: dispatched (opus), owns LongformRoot.tsx.
Task 5: DONE_WITH_CONCERNS (6 minor). Controller viewed contact sheets of C, T, ch1, 1.1–1.8 + C.3 f45: on-style, full-width, clean. C.3 mid-frame is a wipe transition (fine). md5 OK.
Ruling: minors accepted (Josefa reads British — kit Londoner; musket angles; swim sea-strip box faint; hand-drawn coast; joke title plates) — none factual or tonal — cost: cosmetic.
Ruling: Task 5 review = controller visual pass — cost if wrong: caught at final render review.
Task 5: complete. Registry pattern: chapters/chN.ts exports CHN_BEATS; one import + spread line in beats.ts.
Task 6: dispatched (opus).
Task 6: DONE. Controller contact-sheet review: strong overall. Fix round 1 sent: [I] bowler hats/1920s Lady in 2.6 (anachronism, same ruling as Ep07), [I] 2.9 mid-frame empty river, [M] 2.14 spire reads modern, [M] 2.16 note stack scale.
Ruling: invented on-screen text in Task 6 concern 2 (minister portfolios, BARON/COUNT/SIR certificates, kit bond-board amounts, poster copy) accepted as clearly illustrative — but bond board amounts are fictional figures presented as data; ruling: acceptable since VO makes no numeric claim — cost if wrong: a pedant comment.
Task 6 fix round 1: DONE, controller verified 2.6 (Regency top hats/bonnet), 2.9 (full gold river + fields), 2.14 (church steeple). Task 6: complete.
Task 7: dispatched (opus).
Task 7: DONE_WITH_CONCERNS. Controller contact-sheet + 3.4 frame review: tone correct (sober 3.7–3.11, plain card 3.10, dignified King). Fix round 1 sent: 3.9a text → "5 MORE SHIPS STOPPED"; 3.4 building vanish synced with strike-through; sun/rays fade.
Ruling: invented newspaper names accepted (avoids misquoting real papers); kit carriage "N" emblem accepted (tiny, src/kit off-limits); settler round hat accepted (reads 1820s at video scale).
Task 7 fix round 1: DONE (tsc clean, md5 OK). Task 7: complete.
Task 8: dispatched (opus); includes old-MacGregor hair fix (Task 4 carry).
Task 8: DONE. Controller contact-sheet review: Paris without Eiffel, Regency dress, quiet 4.7a, respectful 4.8, hero note in 4.9, finale + end card good. No placeholders left (73 segs: 67 beats + T/ch1–4/E as cards).
Ruling: accept concerns (dressed beach, rough map coasts, TONIC bottle as "fake product" visual, 4.9 no sheen) — cosmetic — cost: none factual.
Task 8: complete.
Task 9: dispatched (sonnet) — full render, loudnorm, thumbnail, copy, delivery.
Task 9: BLOCKED — disk full (1.0 GB free). All 15870 frames rendered in 29 min, then audio step hit ENOSPC; no mp4. Thumbnail, YouTube copy, Script.md delivered.
Controller check: 142 remotion-* temp dirs in $TMPDIR = 37 GB. A case-files render (another session) is running right now. Deleting temp dirs = destructive → asked the user. On approval: delete remotion-* dirs older than 60 min (not the live render's), then re-dispatch Task 9 render-only remainder (steps in task-9-report.md).
Task 9: user approved temp cleanup; folders already gone on check (39 GB free) — nothing deleted by controller. Task 9 resumed for render remainder.
Task 9: 2nd full render failed after 45 min (30 s frame timeout at f8387). Implementer switched to chunked render (2000-frame chunks, 120 s timeout, retries) at 07:17 — in progress.

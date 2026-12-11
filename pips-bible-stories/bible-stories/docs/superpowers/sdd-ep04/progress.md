# SDD ledger: Ep04 "Safe in the Ark"

Plan and task reports (ledger of record): `.superpowers/sdd/2026-12-11-ep04-safe-in-the-ark/` at the repo root (`plan.md`, `task-N-report.md`).
Spec: `docs/superpowers/specs/2026-12-11-ep04-safe-in-the-ark-design.md`.
This file is the short summary the manifest points at.

## Rulings

- No git state changes and no worktrees (user CLAUDE.md). The user renders the MP4s from the Creator Dashboard; agents do not.
- Build straight to delivery: no mid-build approval gates. The user reviews the finished video.
- Ep01, Ep02, sp01 and Ep03 are delivered or in flight: their outputs must not change. Every task that touches shared files proves their pieces, JSON, stills or channel art byte-identical.
- Content (spec "Content rulings"): not scary; nobody and no animal in the water, ever; gentle rain only (no dark clouds, thunder or lightning); 7:21–23 not told; the door shuts by itself in warm light (God only as light); flat soft glows, never star-like, never around Pip; nothing from 8:20 on; the family are full clothed `Person` figures.

## Tasks

| Task | What | Status |
|---|---|---|
| 1 | Script: WEB Gen 7:6–8:19 text, `lines.json` (63 lines), `shorts-lines.json`, quote tests | done |
| 2 | Pieces: `D/pieces/episodes/ep04.py` (sea, weather, ark afloat, interior, Ararat, raven and dove, dry ground, ui) | done |
| 3 | Audio + timelines: episode 10511 frames (5:50) | done |
| 4 | Scenes beats 0–6, `src/ep04/` bindings, `Ep04Compositions.tsx` | done |
| 5 | Scenes beats 7–E | done |
| 6 | Shorts S1–S3 compositions and covers | done |
| 7 | Delivery prep: thumbnail, `Script.md`, `YouTube copy.txt`, community post, manifest entry | done |
| 8 | Final independent review (one fix: the rope coil in `interior/hold` read as a halo over Noah) | done |

## Notes

- Release: Saturday 2027-01-02, 9 PM PHT. Shorts: Monday 01-04, Wednesday 01-06, Friday 01-08, 7 AM PHT.
- Short 1 is "What Did the Dove Bring?" (file `Short 1 - What Did the Dove Bring.mp4`); its cover hook should match. Short 2 is titled "Was Noah Scared?" on YouTube (file `Short 2 - Pip Asks.mp4`).
- E.1 teases Ep05: "Next time: a rainbow promise!".
- Next step (user): render the episode and the 3 Shorts from the Creator Dashboard, then run `check_mix.py` on each delivered file.

# SDD ledger: Ep03 "Noah Builds a Boat"

Plan and task reports (ledger of record): `.superpowers/sdd/2026-12-10-ep03-noah-builds-a-boat/` at the repo root (`plan.md`, `task-N-report.md`).
Spec: `docs/superpowers/specs/2026-12-10-ep03-noah-builds-a-boat-design.md`.
This file is the short summary the manifest points at.

## Rulings

- No git state changes and no worktrees (user CLAUDE.md). The user renders the MP4s from the Creator Dashboard; agents do not.
- Build straight to delivery: no mid-build approval gates. The user reviews the finished video.
- Ep01 and Ep02 are delivered, and sp01 may be in flight: their outputs must not change. Every task that touches shared files proves their pieces, JSON, stills or channel art byte-identical.
- Content (spec "Content rulings"): God only as light; no wrongdoing, perishing, rain, rising water or storm clouds shown; sky stays clear; no neighbours; nobody boards the ark (that is Ep04); the family are full clothed `Person` figures.

## Tasks

| Task | What | Status |
|---|---|---|
| 1 | Script: WEB Gen 6:5–7:5 text, `lines.json` (57 lines), `shorts-lines.json`, quote tests | done |
| 2 | Pieces: `D/pieces/episodes/ep03.py` (dry land, ark build stages, measuring, food, pairs, ui), the family of eight via the Person kit, hammer | done |
| 3 | Audio + timelines: episode 9512 frames (5:17) | done |
| 4 | Scenes beats 0–6, `src/ep03/` bindings, `Ep03Compositions.tsx` | done |
| 5 | Scenes beats 7–E | done |
| 6 | Shorts S1–S3 compositions and covers | done |
| 7 | Delivery prep: thumbnail, `Script.md`, `YouTube copy.txt`, community post, manifest entry | done |
| 8 | Final independent review: ready to render (2 small fixes; `task-8-report.md`) | done |

## Notes

- Release: Saturday 2026-12-26, 9 PM PHT. Shorts: Monday 12-28, Wednesday 12-30, Friday 2027-01-01, 7 AM PHT.
- Short 1 is "Why Build a Boat on Dry Land?" (file `Short 1 - Why Build a Boat on Dry Land.mp4`); its cover hook should match.
- E.1 teases Ep04: "Next time: safe inside the ark!".
- Next step (user): render the episode and the 3 Shorts from the Creator Dashboard, then run `check_mix.py` on each delivered file.
EPISODE DELIVERED (dashboard) — -15.6 LUFS, -1.3 dBTP

# SDD ledger: Ep02 "The Very First Garden"

Plan and task reports (ledger of record): `.superpowers/sdd/2026-12-10-ep02-the-very-first-garden/` at the repo root (`plan.md`, `task-N-report.md`).
Spec: `docs/superpowers/specs/2026-12-10-ep02-the-very-first-garden-design.md`.
This file is the short summary the manifest points at.

## Rulings

- No git state changes and no worktrees (user CLAUDE.md). The user renders the MP4s from the Creator Dashboard; agents do not.
- Build straight to delivery: no mid-build approval gates. The user reviews the finished video.
- Ep01 is published: its outputs must not change. Every task that touched shared files proved Ep01's pieces, JSON, stills or channel art byte-identical.

## Tasks

| Task | What | Status |
|---|---|---|
| 1 | Script: WEB Gen 2:4–3:24 text, `lines.json` (58 lines), `shorts-lines.json`, quote tests (20 OK) | done |
| 2 | Pieces: `D/pieces/episodes/ep02.py` (garden, serpent, ui), people additions (tunics, fig leaves, new expressions); 508 existing PNGs unchanged | done |
| 3 | Audio + timelines: 66 VO files, channel SFX/music only; episode 10146 frames (5:38.2) | done |
| 4 | Scenes beats 0–6, `src/ep02/` bindings, `Ep02Compositions.tsx` | done |
| 5 | Scenes beats 7–E | done |
| 6 | Shorts S1–S3 compositions and covers | done |
| 7 | Delivery prep: thumbnail, covers, `Script.md`, `YouTube copy.txt`, manifest entry | done |
| 8 | Final independent review (fixes: Short 2 two-shot framing, probe covers fig-leaf frames, description order) | done: ready to render |

## Notes

- E.1 teases Ep03 (Noah): "Next time: a really big boat!".
- Short 1's montage clips were finalised in Task 6 and `Script.md` regenerated.
- Next step (user): render the episode and the 3 Shorts from the Creator Dashboard, then run `check_mix.py` on each delivered file.
EPISODE DELIVERED (dashboard) — -15.6 LUFS, -1.4 dBTP

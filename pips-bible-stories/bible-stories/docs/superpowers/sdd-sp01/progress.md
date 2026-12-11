# SDD ledger: Christmas special sp01 "The Very First Christmas"

Plan and task reports (ledger of record): `.superpowers/sdd/2026-12-10-sp01-the-very-first-christmas/` at the repo root (`plan.md`, `task-N-report.md`).
Spec: `docs/superpowers/specs/2026-12-10-sp01-the-very-first-christmas-design.md`.
This file is the short summary the manifest points at.

## Rulings

- No git state changes and no worktrees (user CLAUDE.md). The user renders the MP4s from the Creator Dashboard; agents do not.
- Build straight to delivery: no mid-build approval gates. The user reviews the finished video.
- Ep01, Ep02 and Ep03 outputs must not change. Every task that touches shared files proves their pieces, JSON, stills or channel art byte-identical.
- Content (spec "Picture rules"): Luke 2:1–20 only (no wise men, no star of Bethlehem); God only as light; angels are faceless glowing paper shapes; no halos on anyone; baby Jesus does not glow; Mary, Joseph and the shepherds are full clothed `Person` figures; Pip never in the glory light or a glow.
- Manifest: season 0 (specials), number 1, id `bible-stories/s0/01`, no playlist. Delivered folder `output/Pip's Bible Stories/Bible Stories/Specials/The Very First Christmas`.

## Tasks

| Task | What | Status |
|---|---|---|
| 1 | Script: WEB Luke 2:1–20, `lines.json` (51 lines), `shorts-lines.json`, quote tests | done |
| 2 | Pieces: `D/pieces/episodes/sp01.py`, `D/figures.py`, the cast via the Person kit | done |
| 3 | Audio + timelines: episode 9940 frames (5:31) | done |
| 4 | Scenes beats 0–6, `src/sp01/` bindings, `Sp01Compositions.tsx` | done |
| 5 | Scenes beats 7–E | done |
| 6 | Shorts S1–S3 compositions and covers | done |
| 7 | Delivery prep: thumbnail, `Script.md`, `YouTube copy.txt`, community post, manifest entry, dashboard Specials folder support | done |
| 8 | Final independent review (3 small fixes; ready to render) | done |

## Notes

- Release: Saturday 2026-12-19, 9 PM PHT. Shorts: Monday 12-21, Wednesday 12-23, Friday 12-25 (the memory verse on Christmas Day), 7 AM PHT. Set these by hand in the dashboard (a special has no suggested slot). Ep03 Noah moves to Saturday 12-26.
- Short 1 is "What Was the Best Present Ever?" (file `Short 1 - What Was the Best Present Ever.mp4`); its cover hook should match.
- E.1 teases Ep03: "Merry Christmas! Next time: a really big boat!".
- Next step (user): render the special and the 3 Shorts from the Creator Dashboard, then run `check_mix.py` on each delivered file.
EPISODE DELIVERED (dashboard) — -15.6 LUFS, -1.3 dBTP

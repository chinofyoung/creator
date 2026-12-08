# SDD ledger — plan: /Users/chinoyoung/Desktop/Creator/case-files/docs/superpowers/plans/2026-12-08-ep01-mary-celeste.md
Spec: docs/design.md (approved 2026-12-08). User: build Ep01–03 through with no approval stops.
Task 1: base1 snapshot; dispatched (opus); owns Root/package.
Task 2: dispatched (sonnet) in parallel (episodes/, public/ only).
Task 2: implementer DONE — 1824 f (60.8 s), no overruns. Reviewer dispatched.
Task 2: review PASS / fixes (0C/1I/4M). Fix round 1 sent (I1 roomtone inaudible → normalise ~-20 LUFS; M1 trim folder leading silence). M2/M3 → Task 3 notes (fade sea at beat edges; read top-level ambient array). M4 accepted.
Task 2: fix round 1 verified by controller (roomtone -19.9 LUFS, folder/paper lead trimmed; paper +12 dB accepted). Task 2: complete.
Task 1: implementer DONE_WITH_CONCERNS (folder 3D unverified in motion; caption auto-shrink/wrap — split long captions in Task 3; stamps 800). Controller viewed kit-sheet.png: reads well. Reviewer dispatched (sonnet).
Task 1: review ✅ / approved w/ minor (0C/2I/7M).
Ruling: park I1 (AtlanticRoute hard-coded labels) — each later episode's plan builds its own map scene (OuterBanksMap etc.), so no reuse need — cost if wrong: one prop refactor later.
Ruling: I2 (folder cover swing overdraw) → Task 3 constraint (place folder with swing room, skip frames near open 0.5, motion-check the close) — cost if wrong: visible overdraw in beat 11, caught at Task 4/5 stills.
Minors M(maxRight clamp, labelSize ≥32 clamp) folded into Task 3 notes; rest accepted. Task 1: complete (1 parked).
Task 3: base3 snapshot; dispatched (opus); owns Root/package.
Task 3: implementer DONE_WITH_CONCERNS. Controller viewed beats 1–6 + endcard: good. Beat 1 title scale-in overflows x950 at f30–48 → Ruling: fix in Task 4 (StencilTitle origin/scale kit fix allowed) — cost if wrong: 0.6 s of title past safe edge. Reviewer dispatched.
Task 3: review ❌ (0C/2I/6M): I1 ambient loops 'repeat' volume curve → extend; I2 EndCard duration default. Fix round 1 sent (I1, I2, + beat 1 title overflow kit fix, comma gap). Other minors → Task 4 notes (beat 10 slow camera, placeholders replaced) / accepted.
Task 3: fix round 1 verified in code (extend, required duration) — but title scale-in now crops left (x<0 at f40). Fix round 2 sent (drop scale ≤1.08, edges 40–950).
Task 3: fix round 2 verified by controller (f40 title within 75–900, blur drop). Task 3: complete (review fixes applied; remaining minors accepted).
Task 4: implementer DONE_WITH_CONCERNS. Controller viewed beats 7–11 + folder swing: good. CASE OPEN lands mid 'Mary Ce-' (cue 90 vs word end ~105) → Ruling: move stamp cue later (~99) in fix round — cost if wrong: stamp feels late. Reviewer dispatched.
Task 4: review ✅ / approved (0C/0I/5M). Fix round 1 sent: CASE OPEN cue → ~99–100 local, Stamp dropScale prop (default unchanged) for CASE OPEN overflow, beat 10 '?' draw-on, delete Placeholder. Beat 9 stamp 15 px margin + card jump accepted.
Task 4: fix round 1 verified by controller (CASE OPEN cue 1680 = local 99, drop within ~x905, f93 viewed). Task 4: complete. Ruling: Task 5 renders via npx directly; render:ep01 package script added by next package.json owner (Ep03 T3) — Ep02 T3 owns package now — cost if wrong: missing convenience script only.
Task 5: dispatched (sonnet) — render via npx, no package.json edit.
Task 5: render agent's session ended after delivering. Controller verified: 1080x1920 h264/aac 30fps, 60.8 s, −14.0 LUFS, −1.3 dBTP; post copy hedged and on the record; 6 final frames viewed; preview 3.2 MB sent. EPISODE DELIVERED.
EPISODE DELIVERED (dashboard) — -13.6 LUFS, -1.1 dBTP

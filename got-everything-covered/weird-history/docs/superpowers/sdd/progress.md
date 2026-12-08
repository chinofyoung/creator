# SDD ledger — plan: /Users/chinoyoung/Desktop/Creator/weird-history/docs/superpowers/plans/2026-12-07-ep01-great-emu-war.md
Spec: /Users/chinoyoung/Desktop/Creator/weird-history/docs/design.md
Ruling: no git repo and user forbids git init/commits/worktrees — workspace kept at docs/superpowers/sdd/; per-task "diff" = diff -ruN against a snapshot taken before each task — costs: no history, but snapshots allow review.
Ruling: briefs = plan header (context, constraints, script, SFX) + task text, so script copy is verbatim for each task.
Preflight: plan is self-consistent with spec; spec's "captions left to builder" settled by plan (burned-in captions); music: none in Ep1 (plan) — fine, spec leaves it open.
Task 1: complete (snapshot base1 → base2, review clean; 8 Minor noted)
Ruling: palette uses StylePoster hexes (paper #f2e6c8, brick #b73a2b, navy #1d2c4d, mustard #e5a52e, khaki #9a8f56, outline #19151a) — plan says so — none.
Ruling: add ink.skin #efc59a and ink.navy2 #2b4073 (both in the approved frame; faces need skin) in Task 2 — "no other hues" read as no hues outside the approved frame — minor palette drift if wrong.
Ruling: ribbon tip x≈976 / BIRDS shadow ≈960 accepted — decoration, not type; matches approved frame — slight crop by Shorts UI.
Parked Minor (T1): HalftoneDefs/paper-grain ids must render once per frame; Paper draws grain+frame over children; Stamp width heuristic ignores letterSpacing.
User approved cast sheet at Task 2 gate (2026-12-07). Task 2 review pending at Task 3 dispatch.
Task 2: review — spec ✅, quality approved; 2 Important (PECK label collision on CastSheet; chewing stalk reads like a spear) → fix round 1.
Ruling: brim pinned on soldier's own left (mirrors with facing) accepted — historically correct — none.
Ruling: Truck wheelPhase prop pulled into fix round 1 — beats 6/8 need rolling wheels independent of bounce — small extra scope.
Task 2: minor (deferred): Soldier boot double flip; Emu legJoint NaN guard; figure boilerplate duplication; no doc note that <HalftoneDefs/> is required; CastSheet magic 0.9*0.25*2; KitSheet swatches overflow with 8 inks.
Task 2: fix round 1/5 (4 addressed, 0 open). Task 2: complete (review clean after fix round 1)
Task 3: review — spec ✅, quality approved; 1 Important (gen_audio writes/truncates output before request → empty file skipped on rerun; same for wav) → fix round 1.
Task 3: minor (deferred): missing-key KeyError message; urlopen no timeout; build_timeline assert skips endCard ding / -O.
Ruling: Task 3 fix round runs in parallel with Task 4 — disjoint files (episodes/ep01-emu-war/scripts vs src/), timeline.json unchanged — merge conflict risk nil.
Note for Task 4+: SFX atFrame are absolute composition frames; endCard has its own sfx (ding).
Task 3: fix round 1/5 (4 addressed, 0 open). Task 3: complete (review clean after fix round 1)
Task 3: minor (deferred): read timeout raises TimeoutError traceback (no partial file); failure paths not exercised; unclosed open() in post().
Task 4: review — spec ✅, quality approved; 2 Important (undeclared @remotion/bundler+renderer; Beat04 crate overlaps 2nd gun / touches x950) → fix round 1, plus controller-requested Beat01 silhouette pose improvement (minor 6).
Task 4: minor (deferred): VO_SEGMENTS only beats 1-5 → Task 5 must add 6-10 via silencedetect; Beat03 second svg re-declares defs; crowd sfx lags marchers; Captions overflow guard; final render must not pass guides:true (Task 6).
Task 4: fix round 1/5 (3 addressed, 0 open). Task 4: complete (review clean after fix round 1)
Task 4: minor (deferred): possibly unused url(#silhouette) filter in Beat01; gun1 muzzle / gun2 stock meet at x515 (different heights).
Ruling: Task 5 must add VO_SEGMENTS for beats 6-10 (silencedetect) — caption sync is Review Focus #2 — small extra scope.
Task 5: review — spec ✅, quality approved, 0 Critical/Important; 5 Minor.
Ruling: apply visible minors before the final render (avoid a second render): caption chunker splitting "FIFTY KILOMETRES AN / HOUR"; DENIED stamps covering telegram text; delete unused Placeholder.tsx; comment that telegram wording is dramatised — via resumed Task 5 implementer + scoped re-review — small scope creep.
Task 5: minor (deferred): duplicate defs across sibling svgs (harmless); beat 7 "LIKE TANKS" timing estimated.
Ruling: Task 6 render dispatched in parallel with Task 5 polish re-review — re-render is cheap if the re-review finds anything.
Task 5: polish round re-review (4 addressed, 0 open). Task 5: complete (review clean)
Task 5: minor (deferred): DENIED stamps 1-2 slightly clip bottom of last "STOP" glyphs (legible); lone "bullets." chunk in beat 4.
Task 6: complete (render 60.633 s, 1080x1920@30, -14.6 LUFS / -1.0 dBTP; deliverables in Creator/Got Everything Covered/Weird History/Season 1/Ep01 - The Great Emu War/)
Ruling: final whole-branch review done by controller as a visual pass over the rendered file (frame every 3 s) + ffprobe + post copy, instead of a separate agent — every task already had spec+quality review; the deliverable is a video — risk: code-level cross-task issues unreviewed (all deferred minors are cosmetic).

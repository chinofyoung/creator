# Task 5 re-review (fix round 2)

- I1 (killTree pid validation): ADDRESSED. proc.ts guard `Number.isInteger(pid) && pid > 1` runs before the platform branch, so it covers win32 and POSIX. It returns false and does nothing. Tests cover 0, 1, -5, NaN, 1.5 and Infinity, and assert no exec or kill calls.
- Minor 1 (3 s sleep): ADDRESSED. The grace wait polls every 50 ms and exits once all targets are dead. SIGKILL still goes to survivors after the grace. Both paths are tested.
- Minor 3 (out-of-spec file left at output): ADDRESSED. The encode goes to `<name>.partial<ext>` in the same directory and is renamed only on `ok`. On failure the temp file is removed and the existing output is untouched. A real-file test confirms a good previous file survives a failed run.
- Minor 4 (throws instead of ok:false): ADDRESSED. Rejections in the final encode and the ebur128 run are caught inside masterInto. The outer wrapper catches anything else, and a rename failure also returns ok:false.

New breakage in the diff: none blocking.
- Nit: a throw caught by the outer wrapper reports `attempts: 0`, losing the count.
- Nit: `killTree` now returns `Promise<boolean>`; Task 6 callers should use the result.
- Minor 2 (Ctrl-C orphans) deferred to Task 6, as agreed.

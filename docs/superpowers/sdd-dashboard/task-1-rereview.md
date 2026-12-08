# Task 1 fix round 1 re-review

1. Important 1 (isInside non-existent child under symlinked parent): ADDRESSED. `real()` resolves the nearest existing ancestor and re-appends the tail. The tail order is correct, and the new tests cover symlinked parents and escaping symlinks.
2. Important 2 (tests pin the constraints): ADDRESSED. Added `..`, sibling prefix, `..hid`, symlink and non-existent child cases, plus `toAbs`, `contentRoots` and `getCtx`. Windows inputs are not exercisable on POSIX; this is documented, and config-level drive-letter and backslash rejection is covered.
3. Minor 1 (`..hid`): ADDRESSED.
4. Minor 2 (`.` or empty folder): ADDRESSED, for `contentFolder` and `project`, with tests.
5. Minor 5 (AGENTS.md): ADDRESSED. The file is deleted and `agentUpgrade: false` is set.
6. Minor 6 (vitest `__dirname`): ADDRESSED.

New breakage in the fix diff: none. I re-ran the suite and it passes.

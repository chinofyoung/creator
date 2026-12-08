# SDD ledger — plan: /Users/chinoyoung/Code/creator/docs/superpowers/plans/2026-12-08-creator-dashboard.md
Spec: docs/superpowers/specs/2026-12-08-creator-dashboard-design.md (approved by user 2026-12-08), mockup docs/mockups/dashboard.html (approved).
No git: review packages = diff -ruN vs snap/baseN of dashboard/ (excl node_modules, .next) plus listed out-of-dashboard files.
Ruling: accept planner rulings (CLI render, pipeline in dashboard/, unified Shorts mastering, longform overrides) — spec defers render method to builder; plan evidence (custom browser in remotion.config) — cost if wrong: switch to renderer later.
Ruling: repo moved to ~/Code/creator before Task 1 (user cancelled the competing render); dashboard becomes an npm workspace member of a root workspace (set up by a separate pre-task), not a standalone node_modules — plan's "own node_modules" was only a stopgap for the move — cost if wrong: dashboard installs locally instead.

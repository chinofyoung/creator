# Task 2 report: parsers

## Built
- `lib/parse/postCopy.ts`: `parsePostCopy`, `ParsedCopy` (BOM and CRLF normalised, YouTube and Facebook sections, alternate titles, tags, FB cut after last hashtag line).
- `lib/parse/names.ts`: `parseSeasonFolder`, `parseEpisodeFolder`, `SeasonKey`, `seasonKey`, `episodeId`, `parseEpisodeId`.
- `lib/parse/ledger.ts`: `isLedgerDelivered`, `latestLedgerNote`.
- Fixtures in `dashboard/fixtures/copy/` (synthetic, per the brief): shorts-standard, shorts-multiline-desc, shorts-headerless, shorts-trailing-junk, longform, crlf-bom (real BOM + CRLF, generated from standard), inline-title, garbage, ledger-sample.md.
- Tests: `test/postCopy.test.ts`, `test/names.test.ts`, `test/ledger.test.ts`.

## Test output
`npx vitest run`: 5 files, 32 tests passed. `npx tsc --noEmit` clean.

## Deviations
- Fixtures are synthetic rather than copied from real content, because the brief says synthetic; the new delivered/project paths were therefore not needed.
- Extra ledger tests (bullet strip, truncation, fallback, empty) beyond the brief.
- Episode id regex requires `\d{2,}` for the number and lowercase `[a-z0-9-]` niche; `a/s1/1/2`, `../x/s1/01`, `A/s1/01`, `a/s1` all rejected.

## Self-review
- No git commands, no subagents, no files outside dashboard/ besides this report.
- Alternate-titles parsing stops at the next label or blank line after the list.
- Description ends at exact `Tags:`/`Title:`/`Alternate titles:` lines only, so `Chapters:` stays.

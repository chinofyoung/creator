# Task 2 review: parsers

Spec: PASS. Quality: Approved (0 Critical, 0 Important, 5 Minor).
Suite: 32 tests pass.

## Real-data check
Throwaway script in the scratchpad, read-only, against the real files.

- **Copy files.** 27 files: 10 Still Unsolved, 10 Weird History, 5 Fern, 2 Longform.
  - All returned `ok: true`. None had an empty title or description.
  - Shorts: the Facebook text ends on its hashtag line. The Fern "All 10 episodes' copy ... claude.ai URL" trailer is cut.
  - Longform (Poyais, Moon Hoax): 2 alternate titles each. The description keeps Chapters, Sources, Subscribe and the hashtags. Tags are split out. The Facebook text is correct.
  - Fern titles keep their emoji. No BOM or CRLF was present in any real file.
- **Folder names.** Every real season folder gives 1 or `'longform'`. Every `EpNN - Title` folder and both `NN - Title` Longform folders give the right number and title. `Channel Art`, `Cast and Voices`, `Voice auditions` and the niche names give null.
- **Ledgers.** 24 `progress.md` files parse without errors. The notes are sensible, truncated to 160 characters.
  - Examples: still-unsolved ep03 gives "Task 5: DONE. Controller verified: ...". weird-history lf02 gives "Task 8: complete. The delivered file is 481.24 s.".
  - `isLedgerDelivered` is false for these ledgers, as designed (see M1):
    - weird-history ep02, ep03, ep04, ep05, ep06, ep07, lf01, lf02, and the `sdd` ledger;
    - still-unsolved lf01 (legitimately undelivered).

## Findings

### Minor

- **M1. Delivered marker missing from real ledgers.** `lib/parse/ledger.ts:1-3`.
  - `isLedgerDelivered` returns false for ledgers that are in fact delivered. The LF02 ledger ends `## LF02 DELIVERED 2026-12-08`. Weird History ep02 to ep07 end with "Delivered; preview sent. Episode complete." or "User approved Ep03".
  - This matches the brief (`/EPISODE DELIVERED/`) and isn't a parser bug.
  - Downstream tasks (3 and 5) must not use the ledger flag as the only "delivered" signal. The delivered folder and the file should win. If the ledger flag drives the UI, 7 or so delivered Weird History episodes would show as in progress.
- **M2. Non-canonical ids parse.** `lib/parse/names.ts:36`.
  - `parseEpisodeId('a/s01/01')` and `a/s1/007` parse. They don't round-trip (`episodeId` gives `a/s1/07`). That means two ids for one episode as keys in `status.json`.
  - Fix: `s[1-9]\d*` and `\d{2}` (or no leading zero beyond 2 digits).
- **M3. Title on the line after a blank line.** `lib/parse/postCopy.ts:62-66`.
  - `Title:\n\nFoo` gives `ok:false`. This follows the spec ("up to a blank line"), but it is brittle. Skipping leading blank lines would be harmless. No real file is affected.
- **M4. A missing `Description:` returns `ok:true` with an empty description.** `lib/parse/postCopy.ts:81-90`.
  - This follows the brief. The UI must handle `''`. No real file is affected.
- **M5. Test gaps.** `test/postCopy.test.ts`.
  - There is no test for an inline `Description:` value, for a Facebook body whose hashtag line comes before the last text line, for a header-only YouTube section, or for a CRLF ledger.
  - `latestLedgerNote` handles CRLF and BOM, but no test pins it.
  - The `crlf-bom` test is good (it asserts a real BOM and CRLF).

## Spec compliance
- Every interface in the brief exists with the specified signature.
- All parsing rules are implemented:
  - BOM and CRLF normalisation;
  - section headers;
  - inline or next-line Title;
  - numbered alternates;
  - Description stops only at an exact `Tags:`, `Title:` or `Alternate titles:` line;
  - Facebook text is cut after the last hashtag line;
  - `ok:false` when the YouTube section or the title is missing;
  - `latestLedgerNote` skips agent and reviewer id lines, strips `- `, and truncates to 159 characters plus `…`.
- All 9 fixtures are synthetic. All the brief's tests are present, plus extras.

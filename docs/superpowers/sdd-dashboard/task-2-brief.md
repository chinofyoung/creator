### Task 2: Parsers (post copy, folder names, ledger)

**Files:**
- Create: `dashboard/lib/parse/postCopy.ts`, `lib/parse/names.ts`, `lib/parse/ledger.ts`
- Create fixtures `dashboard/fixtures/copy/`. These are synthetic text that mirrors the real variants; do not copy real copy text.
  - `shorts-standard.txt`: header `EP07 - TITLE`, `=== YOUTUBE SHORTS ===`, `Title:` with one line, `Description:` with a paragraph, a blank line and a hashtag line, then `=== FACEBOOK REELS ===`, `Post text:` with a paragraph, a blank line and a hashtag line.
  - `shorts-multiline-desc.txt`: the description has two lines before the hashtags.
  - `shorts-headerless.txt`: no `EPNN` header, `Title:` directly under the section header, and no `Post text:` label in the FB section.
  - `shorts-trailing-junk.txt`: as standard, but after the FB hashtags come two blank lines, `All 10 episodes' copy (with Copy buttons and Posted checkboxes):` and a URL line.
  - `longform.txt`: `LF01 - X (Weird History, longform)`, `=== YOUTUBE ===`, `Title:`, `Alternate titles:` (1., 2.), `Description:` (3 paragraphs, then `Chapters:` lines, then a sources line, a subscribe line and a hashtags line), `Tags:` with one comma line, then `=== FACEBOOK ===` and `Post text:`.
  - `crlf-bom.txt`: `shorts-standard.txt` saved with `\uFEFF` and `\r\n`.
  - `inline-title.txt`: `Title: Inline Title Here` on one line.
  - `garbage.txt`: free prose with no section headers.
  - `ledger-sample.md`: lines ending with `Task 4: complete (1 fix round). Task 5: sonnet dispatched.`, then `Task 5 agent aa6f8d91458a6d203.`
- Test: `dashboard/test/postCopy.test.ts`, `test/names.test.ts`, `test/ledger.test.ts`

**Interfaces:**
- Produces:
  - `type ParsedCopy = { ok: true; youtubeTitle: string; youtubeDescription: string; facebookText: string | null; alternateTitles: string[]; tags: string | null; raw: string } | { ok: false; raw: string }`
  - `parsePostCopy(text: string): ParsedCopy`
  - `parseSeasonFolder(name: string): number | 'longform' | null`
  - `parseEpisodeFolder(name: string, inLongform: boolean): { number: number; title: string } | null`
  - `type SeasonKey = \`s${number}\` | 'longform'`
  - `episodeId(niche: string, season: number | 'longform', n: number): string`. Format: `<niche>/s<N>/<NN>` or `<niche>/longform/<NN>`, with the number zero-padded to 2 digits.
  - `parseEpisodeId(id: string): { niche: string; season: number | 'longform'; number: number } | null`
  - `seasonKey(season: number | 'longform'): SeasonKey`
  - `isLedgerDelivered(text: string): boolean`. Tests `/EPISODE DELIVERED/`.
  - `latestLedgerNote(text: string): string | null`

**Parsing rules (the algorithm the tests don't fully determine):**
- Normalize: strip a leading BOM, and turn `\r\n` into `\n`.
- Section headers match `/^=+\s*(YOUTUBE|FACEBOOK)\b[^=]*=+\s*$/im`.
- YouTube section:
  - `Title:` is the rest of the label line if it isn't blank, else the following lines up to a blank line, joined with a space.
  - `Alternate titles:` gives numbered lines with the `1. ` prefix stripped.
  - `Description:` runs to the next line that is exactly `Tags:`, `Title:` or `Alternate titles:`, or to the end of the section. It keeps `Chapters:` and the hashtags, and is trimmed.
  - `Tags:` gives the following non-blank lines.
- Facebook section: the body after a `Post text:` label if present, else the whole section body. It is cut after the last line whose tokens all start with `#`, when such a line exists, then trimmed.
- The result is `ok:false` when there is no YouTube section or no title.
- `latestLedgerNote`:
  - Take the last non-blank line that matches `/\bTask\s+\d+[a-z]?\b/i` and doesn't match `/\b(agent|reviewer)\s+[0-9a-f]{8,}\b/i`. Fall back to the last non-blank line.
  - Strip a leading `- `, and if the line is over 160 chars, truncate it to 159 chars plus `…`.

- [ ] **Step 1: Write the failing tests**

```ts
test('standard shorts copy', () => {
  const c = parsePostCopy(read('shorts-standard.txt')); expect(c.ok).toBe(true);
  // title single line; description ends with the hashtag line; facebookText ends with its hashtag line
});
test('multi-line description keeps both lines', ...);
test('headerless + no Post text label → facebookText is the whole FB body', ...);
test('trailing junk after FB hashtags is cut', () => {
  const c = parsePostCopy(read('shorts-trailing-junk.txt')) as Extract<ParsedCopy,{ok:true}>;
  expect(c.facebookText).not.toMatch(/All 10 episodes|https?:/); expect(c.facebookText!.split('\n').at(-1)!.startsWith('#')).toBe(true);
});
test('longform: alternates, description keeps Chapters and hashtags, excludes Tags', () => {
  // alternateTitles.length === 2; youtubeDescription contains 'Chapters:\n0:00'; not contains 'Tags:'; tags !== null
});
test('crlf-bom.txt parses identically to shorts-standard.txt (minus raw)', ...);
test('inline Title: value', () => { expect((parsePostCopy(read('inline-title.txt')) as any).youtubeTitle).toBe('Inline Title Here'); });
test('garbage → ok:false with raw preserved', () => { const c = parsePostCopy(read('garbage.txt')); expect(c).toEqual({ ok:false, raw: read('garbage.txt') }); });

test('season folders', () => {
  expect(parseSeasonFolder('Season 1')).toBe(1); expect(parseSeasonFolder('season 12')).toBe(12);
  expect(parseSeasonFolder('Longform')).toBe('longform');
  for (const n of ['Channel Art','Cast and Voices','.DS_Store']) expect(parseSeasonFolder(n)).toBeNull();
});
test('episode folders', () => {
  expect(parseEpisodeFolder('Ep06 - The Wow! Signal', false)).toEqual({ number:6, title:'The Wow! Signal' });
  expect(parseEpisodeFolder("Ep06 - Napoleon's Rabbit Attack", false)?.title).toBe("Napoleon's Rabbit Attack");
  expect(parseEpisodeFolder('Ep7 – En Dash', false)?.number).toBe(7);
  expect(parseEpisodeFolder('01 - Poyais', true)).toEqual({ number:1, title:'Poyais' });
  expect(parseEpisodeFolder('Archive.zip', false)).toBeNull();
  expect(parseEpisodeFolder('01 - Poyais', false)).toBeNull();
});
test('ids round-trip', () => {
  expect(episodeId('still-unsolved', 1, 7)).toBe('still-unsolved/s1/07');
  expect(episodeId('weird-history', 'longform', 2)).toBe('got-everything-covered/weird-history/longform/02');
  expect(parseEpisodeId('still-unsolved/s1/07')).toEqual({ niche:'still-unsolved', season:1, number:7 });
  for (const bad of ['../x/s1/01', 'a/s1', 'a/s1/1/2', 'A/s1/01']) expect(parseEpisodeId(bad)).toBeNull();
});
test('ledger note skips agent-id lines', () => {
  expect(latestLedgerNote(read('ledger-sample.md'))).toBe('Task 4: complete (1 fix round). Task 5: sonnet dispatched.');
});
test('ledger delivered marker', () => { expect(isLedgerDelivered('x\nTask 5: DONE. EPISODE DELIVERED.')).toBe(true); });
```

- [ ] **Step 2:** Run `npx vitest run test/postCopy.test.ts test/names.test.ts test/ledger.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement the three modules to the rules above.
- [ ] **Step 4:** Run the same command. Expected: PASS.
- [ ] **Step 5: Run the full suite.**

---

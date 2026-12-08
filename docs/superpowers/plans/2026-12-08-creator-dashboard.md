# Creator Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A local Next.js dashboard in `dashboard/` that lists every niche, season and episode with its copy, video and status. It tracks YouTube and Facebook uploads in `status.json`, trashes episodes safely, and runs a queued render, master, preview and deliver pipeline per episode, with live progress.

**Architecture:** Server-side library code in `dashboard/lib/` reads the content folders and the per-project `episodes.manifest.json` files, relative to the repo root (the dashboard's parent folder). Next.js route handlers wrap that library code. A detached Node worker (`dashboard/scripts/worker.ts`) takes jobs from the file-backed queue `.render-status/queue.json`, one at a time. For each job it spawns the project's own Remotion CLI, then ffmpeg, and writes `.render-status/<id>.json`, which the UI polls. There is no database: the data is files only.

**Tech Stack:** Next.js 16 (App Router, TypeScript), React 19.2.0, Vitest, tsx, `trash`, ffmpeg/ffprobe on PATH, and each project's own `@remotion/cli` 4.0.548.

**Spec:** `docs/superpowers/specs/2026-12-08-creator-dashboard-design.md`. The approved mockup is `docs/mockups/dashboard.html`; its Season 2 episodes are made-up examples.

## Global Constraints

- The repo root is `dashboard/..`, resolved at runtime and overridable with the `CREATOR_ROOT` env var. Code and config contain **no absolute paths**.
- The dashboard has its own `dashboard/package.json` and `dashboard/node_modules`. **Never** install into, modify, or delete anything in `got-everything-covered/still-unsolved/`, `got-everything-covered/weird-history/` or `got-everything-covered/fern/` `node_modules`. `got-everything-covered/still-unsolved/node_modules` is a symlink, and another session is rendering from these right now.
- Node is at `~/.nvm/versions/node/v22.22.0/bin`. Start every shell with `export PATH="$HOME/.nvm/versions/node/v22.22.0/bin:$PATH"`.
- Dev server: `npm run dev` in `dashboard/` serves on port **3333**, bound to **127.0.0.1**.
- No database. The only state files are:
  - `status.json` at the repo root (committed);
  - `.render-status/` at the repo root (git-ignored);
  - `<project>/episodes.manifest.json`.
- Never permanently delete. Deletion goes through the `trash` package, called only with paths inside the configured content folders.
- **Writes are limited to these.** Nothing writes outside the content folders except:
  - `status.json`;
  - `.render-status/`;
  - a project's `out/` (pipeline);
  - one appended ledger line (pipeline);
  - the manifests (Task 4 only);
  - files under `dashboard/`.
- Tests use fixture folders under `dashboard/fixtures/` (copied to a temp dir when mutated). Tests never read the real content folders, and never call the real `trash` or render real episodes.
- No PNGs or screenshots in the project root. They go in `docs/screenshots/`; create it if it's missing.
- Never print, log or write `ELEVENLABS_API_KEY`. Spawned processes inherit env, but nothing echoes env.
- Anything that renders (Task 9's fixture render, and any real render) needs the **sandbox disabled**, because Remotion loads network fonts.
- **No git commands.** This folder is not a git repo, and the user forbids state-changing git. The skill's "Commit" step is replaced by "Run the full suite".
- Remotion is pinned at **4.0.548**. Pin React at **19.2.0** exactly.

## Rulings (interpretations of the spec)

1. **Location and packaging.** The app lives in `/Users/chinoyoung/Code/creator/dashboard/` with its own package.json, because the repo move and the shared workspace come later. All paths resolve from `resolveRoot()`, so the move needs no code change.
2. **Pipeline placement.** The pipeline and worker live in `dashboard/lib/render/` and `dashboard/scripts/`, not `tools/`, so that their dependencies (`tsx`, `trash`) resolve. The terminal entry is `npm run deliver -- <id>` run in `dashboard/`.
3. **Rendering: spawn each project's own Remotion CLI. Do not use `@remotion/renderer`.** Reasons:
   - (a) Both `got-everything-covered/still-unsolved` and `got-everything-covered/weird-history` set `Config.setBrowserExecutable(...)` in `remotion.config.ts`, because the bundled chrome-headless-shell crashes on this Mac. Only the CLI reads that file; `renderMedia` would need the workaround duplicated.
   - (b) `got-everything-covered/fern` has no `@remotion/renderer` or `@remotion/bundler` installed, and we may not touch the projects' `node_modules`.
   - (c) The CLI run with `cwd = project` behaves exactly like today's `render:*` scripts, using the project's own React and Remotion copy.

   Progress comes from the CLI's non-TTY output. When stdout is not a TTY, Remotion 4.0.548 prints each progress update as new lines, for example `Rendering frames ━━━ 1262/2004 1m 48s remaining` and `Encoding video ━━━ 500/2004`. The CLI is resolved with `createRequire(<project>/package.json).resolve('@remotion/cli/package.json')`, which also follows the `got-everything-covered/still-unsolved` symlink.
4. **Manifest fields beyond spec call 1.**
   - New fields: `entry` (Remotion entry file; longform uses `src/longform/index.ts`), `deliveredFile`, `previewOutput`, `timeline` and `renderOptions`.
   - **Path bases:** `deliveredFolder` is relative to the repo root. `entry`, `rawOutput`, `previewOutput`, `timeline` and `ledger` are relative to the project folder.
5. **Shorts mastering recipe (spec call 6), the same for all three Shorts series.**
   - Analysis pass 1: `loudnorm=I=-14:TP=-1.8:LRA=11`.
   - A pass-2 dry run at I=−14 decides the target. If its `normalization_type` is `dynamic`, the final pass retargets to I=−13.0.
   - The final pass is non-linear loudnorm, then `aresample=48000`, then `alimiter=limit=L:level=disabled:attack=2:release=50`, with AAC 192k at 48 kHz, `-c:v copy` and `-t frames/fps`.
   - L starts at 0.8 (or `mastering.limiterStart`) and steps through **0.8, 0.76, 0.72, 0.68, 0.64, 0.60**. It steps down while TP > −1.0 dBTP or I > −13.5. If I < −14.6, or the steps run out, the pipeline fails before delivery.
   - This is exactly the got-everything-covered/still-unsolved Ep04–Ep10 recipe.
   - Weird History S1 used linear retargets, and Fern S1 was never loudnorm-mastered (delivered at about −16.8 LUFS). Re-renders of those now get the unified recipe.
6. **Longform mastering**, from the reports in `got-everything-covered/weird-history/docs/superpowers/sdd-lf01/task-9-report.md` and `sdd-lf02/task-8-report.md`, recorded as manifest overrides:
   - `mode: "linear"`, meaning loudnorm with `linear=true` at the manifest's `targetI`/`tp` and no limiter;
   - acceptance −14.5 to −13.5 LUFS, TP ≤ −1.0;
   - `-movflags +faststart`;
   - preview `phone480`: `scale=-2:480`, crf 30, `-maxrate 380k -bufsize 760k`, AAC 64k. A warning is raised if it's over 28 MB.
   - LF01: targetI −13.0, tp −2.3. LF02: targetI −13.5, tp −2.0.
   - Render options: `--concurrency=4 --timeout=120000`.
7. The existing `render:*` npm scripts stay **unchanged**. The spec's "same arguments" idea is superseded by call 1: the pipeline takes the manifest id.
8. **Render status files.** The status file path is the id itself, nested: `.render-status/still-unsolved/s1/07.json`. `queue.json`, `queue.lock/` and `worker.lock` sit at the top level of `.render-status/`.
   - States extend the spec's list to: `queued`, `rendering`, `encoding`, `mastering`, `previewing`, `delivering`, `done`, `failed` and `cancelled`.
   - The UI derives `stale` from them.
9. **Loudness on cards.** The LUFS and dBTP figures shown on episode cards come from the episode's last `done` status file. That file is per machine and git-ignored, so backfilled episodes show no loudness figures.
10. **Delivered folder.** The pipeline fails early, before rendering, if the delivered folder is missing; it never creates it (call 7: Claude creates it).
11. **Starting the queue.** Clicking Render or Resume (UI), or running `npm run deliver` (terminal), starts the worker. The worker runs any paused items first, in queue order. Nothing starts on server boot.
12. **Not built in v1:** detecting raw `remotion render` processes, which the spec left optional. YAGNI.
13. **Request guard.** Mutating API routes require an `Origin` of `http://127.0.0.1:3333` or `http://localhost:3333`. Every route requires a matching `Host`, which guards against DNS rebinding and cross-site POSTs to localhost.
14. **Still Unsolved LF01 (`DBC`) is backfilled.** Its delivered folder doesn't exist yet, because another session is delivering it now. It will show as Ready to render until then. Nobody may click Render on it during this build.

## Review Focus

1. **Files synced from Windows or Git.** Post copy may arrive with CRLF line endings or a UTF-8 BOM. Folders may contain `._*.mp4` AppleDouble files, `.DS_Store` or `Thumbs.db`.
   - Expected: copy parses the same as LF text, and junk files are never chosen as the video or listed for delete.
   - Pinned in Task 2 (`crlf-bom.txt`) and Task 3 (`ignores AppleDouble and junk files`).
2. **A merge-conflicted or hand-broken `status.json`**, for example containing `<<<<<<<` markers.
   - Expected: the dashboard still loads, with a visible warning, and toggles refuse to write instead of silently wiping everyone's flags.
   - Pinned in Task 3 (`corrupt status.json is never overwritten`).
3. **Crafted ids or file names in API calls**, such as `../status.json`, absolute paths, or a symlink inside an episode folder that points outside.
   - Expected: 400, and nothing is read, streamed or trashed outside the content folders.
   - Pinned in Task 7 (`resolveEpisodeFile rejects traversal and symlink escape`).
4. **A render interrupted by a dev-server restart, worker crash, sleep or reboot.**
   - Expected: the panel shows failed or stale, never stuck at 63%. Leftover queue items show as paused until Resume, and the delivered file is untouched.
   - Pinned in Task 6 (`dead pid → stale`, `paused when no live worker`, `worker resets leftover running item`).
5. **Seeking a 900 MB longform MP4.**
   - Expected: open-ended (`bytes=N-`) and suffix (`bytes=-N`) Range requests return 206 with the right slice, and out-of-range requests return 416. The whole file is never buffered.
   - Pinned in Task 7 (`parseRange` cases).

## File Structure

```
.gitignore                          (repo root; add `.render-status/`)
status.json                         (created on first toggle)
<project>/episodes.manifest.json    (Task 4, ×3)
dashboard/
  package.json  tsconfig.json  next.config.ts  vitest.config.ts  .gitignore
  creator.config.ts                 three niches
  lib/types.ts                      every shared type below
  lib/root.ts  lib/config.ts  lib/ctx.ts  lib/paths.ts
  lib/parse/postCopy.ts  lib/parse/names.ts  lib/parse/ledger.ts
  lib/manifest.ts  lib/scan.ts  lib/probe.ts  lib/statusStore.ts  lib/library.ts
  lib/view.ts                       client-safe pure helpers (filters, stats)
  lib/render/proc.ts  progress.ts  ffmpeg.ts  master.ts  status.ts  queue.ts  pipeline.ts  worker.ts
  lib/api/guard.ts  range.ts  files.ts  actions.ts
  app/layout.tsx  app/page.tsx  app/globals.css  app/api/**/route.ts
  components/*.tsx
  scripts/deliver.ts  worker.ts  check-manifests.ts  e2e-reset.ts
  fixtures/repo/  fixtures/copy/  fixtures/ffmpeg/  fixtures/e2e/
  test/*.test.ts
```

---

### Task 1: Scaffold, config, root and path safety

**Files:**
- Create: `dashboard/package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `.gitignore`, `creator.config.ts`, `app/layout.tsx`, `app/page.tsx` (placeholder), `lib/types.ts`, `lib/root.ts`, `lib/config.ts`, `lib/ctx.ts`, `lib/paths.ts`
- Modify or create: `/Users/chinoyoung/Code/creator/.gitignore`. Add the line `.render-status/`.
- Test: `dashboard/test/config.test.ts`, `dashboard/test/paths.test.ts`

**Interfaces:**
- Produces:
  - `resolveRoot(): string`. Returns `process.env.CREATOR_ROOT ?? path.resolve(dashboardDir(), '..')`.
  - `dashboardDir(): string`. Returns the folder that holds `dashboard/package.json`, found by walking up from `process.cwd()`.
  - `interface NicheConfig { slug: string; name: string; tagline: string; glyph: string; contentFolder: string; project?: string }`
  - `interface CreatorConfig { niches: NicheConfig[] }`
  - `loadConfig(): CreatorConfig`. If set, it reads the JSON file named by `CREATOR_CONFIG` (resolved against the root); otherwise it uses the default export of `creator.config.ts`. It always validates.
  - `validateConfig(c: unknown): CreatorConfig`. Throws `ConfigError`.
  - `interface Ctx { root: string; config: CreatorConfig }`
  - `getCtx(): Ctx`. Memoized per process.
  - `toAbs(ctx: Ctx, rel: string): string`
  - `toRel(ctx: Ctx, abs: string): string`. Uses forward slashes.
  - `isInside(parent: string, child: string): boolean`. Works on `fs.realpath` results when the paths exist; `child === parent` returns false.
  - `contentRoots(ctx: Ctx): string[]`

**Package details:**
- Scripts:
  - `"dev": "next dev --port 3333 --hostname 127.0.0.1"`
  - `"build": "next build"`
  - `"test": "vitest run"`
  - `"deliver": "tsx scripts/deliver.ts"`
  - `"worker": "tsx scripts/worker.ts"`
  - `"check:manifests": "tsx scripts/check-manifests.ts"`
  - `"e2e:reset": "tsx scripts/e2e-reset.ts"`
- deps: `next@16`, `react@19.2.0`, `react-dom@19.2.0`, `trash`. If npm can't satisfy `next@16` with React 19.2.0, use the newest Next major that declares support for it, and say so in the task report.
- devDeps: `typescript`, `@types/node`, `@types/react`, `vitest`, `tsx`, `@remotion/cli@4.0.548`, `remotion@4.0.548`. The two Remotion packages are only for Task 9's fixture project, which resolves them from `dashboard/node_modules`.
- `next.config.ts`: `serverExternalPackages: ['trash']`.
- `dashboard/.gitignore`: `node_modules/`, `.next/`, `fixtures/e2e/Content/`, `next-env.d.ts`.
- Path alias `@/*` points to `dashboard/*`.

**`creator.config.ts` values:**

| slug | name | tagline | glyph | contentFolder | project |
|---|---|---|---|---|---|
| `still-unsolved` | Still Unsolved | Got Everything Covered · noir case-file Shorts | 🗂 | `output/Got Everything Covered/Still Unsolved` | `got-everything-covered/still-unsolved` |
| `got-everything-covered/weird-history` | Weird History | Got Everything Covered · vintage poster Shorts | 📜 | `output/Got Everything Covered/Weird History` | `got-everything-covered/weird-history` |
| `got-everything-covered/fern` | Fern | Everyday science explainers | 🧪 | `Fern` | `got-everything-covered/fern` |

- [ ] **Step 1: Install.** Run `cd dashboard && npm install` (needs network). Expected: `dashboard/node_modules` exists, and `ls -la ../case-files/node_modules` still shows the same symlink.
- [ ] **Step 2: Write the failing tests**

```ts
// test/config.test.ts
test('default config has exactly the three niches in order', () => {
  expect(loadConfig().niches.map(n => n.slug)).toEqual(['still-unsolved','weird-history','why-does-that-happen']);
});
test('rejects absolute, drive-letter and parent-escaping contentFolder', () => {
  for (const bad of ['/Users/x', 'C:\\x', '../x', 'a/../../x'])
    expect(() => validateConfig({ niches: [{ slug:'a', name:'A', tagline:'', glyph:'', contentFolder: bad }] })).toThrow(ConfigError);
});
test('rejects duplicate or non-kebab slugs', () => { /* 'A B', duplicate 'a' → ConfigError */ });
test('CREATOR_CONFIG overrides the default', () => { /* point at fixtures/e2e/e2e.config.json (Task 9 creates; here use a temp json) → niches from file */ });
test('resolveRoot honours CREATOR_ROOT, else parent of dashboard', () => {
  delete process.env.CREATOR_ROOT; expect(resolveRoot()).toBe(path.resolve(dashboardDir(), '..'));
  process.env.CREATOR_ROOT = '/tmp/x'; expect(resolveRoot()).toBe('/tmp/x'); delete process.env.CREATOR_ROOT;
});
// test/paths.test.ts
test('isInside is true for nested, false for sibling-prefix and for the parent itself', () => {
  expect(isInside('/a/b', '/a/b/c')).toBe(true);
  expect(isInside('/a/b', '/a/bc')).toBe(false);
  expect(isInside('/a/b', '/a/b')).toBe(false);
});
test('toRel uses forward slashes', () => { expect(toRel(ctx, path.join(ctx.root,'x','y'))).toBe('x/y'); });
```

- [ ] **Step 3:** Run `npx vitest run test/config.test.ts test/paths.test.ts`. Expected: FAIL (modules missing).
- [ ] **Step 4:** Implement the files above. `app/page.tsx` renders "Creator Dashboard" only.
- [ ] **Step 5:** Run `npm test`. Expected: PASS. Then run `npm run dev`; `curl -s http://127.0.0.1:3333 | grep -c "Creator Dashboard"` gives `1`, and `curl -s http://localhost:3333` also works. Stop the server.
- [ ] **Step 6: Run the full suite.** `npm test`, all green.

---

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

### Task 3: Library: scan, manifests, status derivation, status.json

**Files:**
- Create: `dashboard/lib/manifest.ts`, `lib/scan.ts`, `lib/probe.ts`, `lib/statusStore.ts`, `lib/library.ts`. Add to `lib/types.ts`.
- Create fixture tree `dashboard/fixtures/repo/`. MP4s are small dummy byte files.
  - `output/Got Everything Covered/Still Unsolved/Season 1/Ep01 - The Mary Celeste/`: `Ep01 - The Mary Celeste.mp4`, `._Ep01 - The Mary Celeste.mp4`, `.DS_Store`, `Script.md`, `Post copy.txt` (a copy of `fixtures/copy/shorts-standard.txt`).
  - `output/Got Everything Covered/Still Unsolved/Season 1/Ep02 - The Lost Colony of Roanoke/`: `old.mp4`, `Ep02 - The Lost Colony of Roanoke.mp4`, `Post copy.txt`.
  - `output/Got Everything Covered/Still Unsolved/Season 1/Ep03 - Folder Only/`: `Script.md`.
  - `output/Got Everything Covered/Still Unsolved/Season 2/` (empty).
  - `output/Got Everything Covered/Weird History/Longform/01 - Poyais/`: `The Prince.mp4`, `Thumbnail.png`, `YouTube copy.txt` (the longform fixture).
  - `output/Got Everything Covered/Channel Art/x.png`.
  - `output/Got Everything Covered/Fern/Season 1/Ep01 - Why Do Onions Make You Cry/`: mp4 and a headerless copy.
  - `output/Got Everything Covered/Fern/Cast and Voices/a.mp3`.
  - `got-everything-covered/still-unsolved/src/index.ts`; `got-everything-covered/still-unsolved/src/Root.tsx` containing `id="Ep01"`, `id="Ep02"`, `id="Ep04"`.
  - `got-everything-covered/still-unsolved/episodes/ep04/timeline.json`.
  - `got-everything-covered/still-unsolved/docs/superpowers/sdd-ep05/progress.md` (no DELIVERED).
  - `got-everything-covered/still-unsolved/episodes.manifest.json`, with entries:
    - s1/01, s1/02 and s1/04, which are renderable;
    - s1/05 with composition `Ep05` (not in Root) and ledger `docs/superpowers/sdd-ep05/progress.md`;
    - one invalid entry (missing `composition`).
  - `fixtures/repo/creator.config.json` lists `still-unsolved`, `got-everything-covered/weird-history` (no project) and `got-everything-covered/fern` (no project), pointing at the folders above.
- Test: `dashboard/test/library.test.ts`, `test/statusStore.test.ts`

**Interfaces:**
- Consumes: Task 1 `Ctx`, `toAbs`, `toRel`; Task 2 parsers and ids.
- Produces (in `lib/types.ts` unless noted):
  - `interface MasteringOverrides { mode?: 'auto' | 'linear'; targetI?: number; tp?: number; limiterStart?: number | null; accept?: [number, number]; preview?: 'small720' | 'phone480'; faststart?: boolean }`
  - `interface ManifestEntry { id: string; niche: string; season: number | 'longform'; number: number; title: string; composition: string; entry: string; rawOutput: string; deliveredFolder: string; deliveredFile?: string; previewOutput?: string; timeline?: string; ledger?: string; mastering?: MasteringOverrides; renderOptions?: { concurrency?: number; timeoutMs?: number } }`
  - `interface ManifestFile { version: 1; project: string; episodes: ManifestEntry[] }`
  - `loadManifest(ctx: Ctx, niche: NicheConfig): Promise<{ entries: ManifestEntry[]; warnings: string[] }>`. A missing file gives empty entries. Invalid entries become warnings and the rest are kept.
  - `compositionExists(projectAbs: string, entry: string, composition: string): Promise<boolean>`. Scans the `.ts`/`.tsx` files directly in `dirname(entry)` with `new RegExp('\\bid=\\{?\\s*["\'\`]' + escapeRegExp(composition) + '["\'\`]')`.
  - `isRenderable(ctx: Ctx, niche: NicheConfig, e: ManifestEntry): Promise<boolean>`. True when the entry file exists, the composition exists, and the `timeline` file exists if `timeline` is set.
  - `type EpisodeStatus = 'in-production' | 'ready' | 'queued' | 'rendering' | 'delivered'`
  - `interface VideoInfo { name: string; sizeBytes: number; mtimeMs: number; durationSec: number | null }`
  - `interface Episode { id: string; niche: string; season: SeasonKey; number: number; title: string; folder: string | null; files: string[]; video: VideoInfo | null; otherVideos: string[]; copy: ParsedCopy | null; copyFile: string | null; scriptFile: string | null; thumbnail: string | null; status: EpisodeStatus; uploaded: { youtube: boolean; facebook: boolean }; manifest: ManifestEntry | null; renderable: boolean; ledgerNote: string | null; loudness: { lufs: number; dbtp: number } | null }`
  - `interface SeasonView { key: SeasonKey; label: string; episodes: Episode[] }`. Labels are `Season N` or `Longform`.
  - `interface NicheView { slug: string; name: string; tagline: string; glyph: string; seasons: SeasonView[]; defaultSeason: SeasonKey | null }`
  - `interface Library { niches: NicheView[]; warnings: string[]; generatedAt: string }`
  - `buildLibrary(ctx: Ctx, deps?: { probe?: (abs: string) => Promise<number | null>; renders?: RenderOverlay }): Promise<Library>`. `probe` defaults to `probeDuration`.
  - `type RenderOverlay = Record<string, { state: 'queued' | 'running'; done?: { lufs: number; dbtp: number } }>`. Task 6 supplies the real one; the default is `{}`.
  - `deriveStatus(i: { hasVideo: boolean; manifest: boolean; renderable: boolean; overlay?: 'queued' | 'running' }): EpisodeStatus`
  - `probeDuration(abs: string): Promise<number | null>` (in `lib/probe.ts`). Runs `ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1`, cached in memory by `path:mtimeMs:size`. It returns null on any error, including ffprobe missing.
  - `type StatusEntry = { youtube: boolean; facebook: boolean; updatedAt: string }`
  - `type StatusFile = Record<string, StatusEntry>`
  - `class StatusFileCorruptError extends Error`
  - `readStatus(root: string): Promise<StatusFile>`. A missing file gives `{}`; invalid JSON throws `StatusFileCorruptError`.
  - `setUploaded(root: string, id: string, platform: 'youtube' | 'facebook', value: boolean): Promise<StatusEntry>`
  - `removeStatus(root: string, id: string): Promise<void>`. A no-op that never creates the file when the file or the id is absent.

**Rules:**
- **Scanning.**
  - Only `Season N` and `Longform` folders under a niche's content folder are scanned, and only episode-named folders inside them.
  - Names starting with `.` and `Thumbs.db` are always ignored.
  - The video is the newest `.mp4` by mtime; the others go in `otherVideos`.
  - The copy file is `Post copy.txt`, then `YouTube copy.txt`, then the first `.txt` matching `/copy/i`. The script file is a case-insensitive match for `script.md`.
- **Merge.** Folder episodes and manifest entries are merged by id. Title is `manifest?.title ?? folderTitle`. Manifest-only episodes get `folder: null`.
- **Season order.**
  - Seasons are numeric ascending, then Longform.
  - `defaultSeason` is the highest-numbered season that has at least one episode, else Longform, else null.
  - Empty season folders are listed with no episodes.
- **Status.** `deriveStatus` precedence:
  1. the overlay gives `queued` or `rendering`;
  2. `hasVideo` gives `delivered`;
  3. `manifest && renderable` gives `ready`;
  4. everything else gives `in-production`: manifest entries without a composition, and folders without an MP4.

  `ledgerNote` is filled only when a manifest entry has a `ledger`.
- **status.json format.**
  - Keys are sorted. JSON is indented 2 spaces with a trailing newline.
  - Writes are atomic: write `status.json.tmp-<pid>`, then rename.
  - Writes are serialized through a module-level promise chain.
  - Unknown keys are preserved.
- **Corrupt status.json.** If `status.json` is corrupt, `buildLibrary` adds a warning and treats every flag as false.

- [ ] **Step 1: Write the failing tests.** Each test copies `fixtures/repo` to a fresh `fs.mkdtemp` dir and builds `ctx = { root: tmp, config: validateConfig(json) }`. Inject `probe: async () => 59`.

```ts
test('lists niches in config order, ignores Channel Art and Cast and Voices', async () => {
  const lib = await buildLibrary(ctx, { probe });
  expect(lib.niches.map(n => n.slug)).toEqual(['still-unsolved','weird-history','why-does-that-happen']);
  expect(JSON.stringify(lib)).not.toMatch(/Channel Art|Cast and Voices/);
});
test('defaultSeason is the highest season with episodes; empty Season 2 listed', ...); // still-unsolved: seasons ['s1','s2'], defaultSeason 's1'
test('longform id and copy', ...); // 'got-everything-covered/weird-history/longform/01', copy.ok, thumbnail 'Thumbnail.png'
test('ignores AppleDouble and junk files', ...); // Ep01 video.name === 'Ep01 - The Mary Celeste.mp4'; files excludes '._…' and '.DS_Store'
test('several MP4s: newest wins, others listed', ...); // utimes old.mp4 older → video 'Ep02 - …mp4', otherVideos ['old.mp4']
test('statuses', async () => {
  // s1/01 delivered (mp4); s1/04 ready (manifest+Root id+timeline, no folder, folder null, title from manifest);
  // s1/05 in-production with ledgerNote; s1/03 in-production (folder only, no manifest)
});
test('overlay wins over delivered', ...); // renders {'still-unsolved/s1/01': {state:'running'}} → 'rendering'
test('invalid manifest entry becomes a warning, others survive', ...);
test('uploaded flags come from status.json', ...);
test('deriveStatus table', () => {
  expect(deriveStatus({ hasVideo:true, manifest:true, renderable:true })).toBe('delivered');
  expect(deriveStatus({ hasVideo:false, manifest:true, renderable:true })).toBe('ready');
  expect(deriveStatus({ hasVideo:false, manifest:true, renderable:false })).toBe('in-production');
  expect(deriveStatus({ hasVideo:true, manifest:true, renderable:true, overlay:'queued' })).toBe('queued');
});
// statusStore.test.ts
test('setUploaded creates status.json with sorted keys and trailing newline', ...);
test('parallel setUploaded on two ids keeps both', async () => {
  await Promise.all([setUploaded(tmp,'a/s1/01','youtube',true), setUploaded(tmp,'b/s1/01','facebook',true)]);
  expect(Object.keys(await readStatus(tmp))).toEqual(['a/s1/01','b/s1/01']);
});
test('corrupt status.json is never overwritten', async () => {
  await fs.writeFile(p, '<<<<<<< HEAD\n{}\n=======\n{}\n>>>>>>> x\n');
  await expect(setUploaded(tmp,'a/s1/01','youtube',true)).rejects.toBeInstanceOf(StatusFileCorruptError);
  expect(await fs.readFile(p,'utf8')).toContain('<<<<<<<');
  expect((await buildLibrary(ctx,{probe})).warnings.join()).toMatch(/status\.json/);
});
test('removeStatus deletes only that id', ...);
test('removeStatus on a missing status.json does not create it', async () => { await removeStatus(tmp,'a/s1/01'); await expect(fs.stat(p)).rejects.toThrow(); });
```

- [ ] **Step 2:** Run `npx vitest run test/library.test.ts test/statusStore.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement the modules.
- [ ] **Step 4:** Run the same command. Expected: PASS.
- [ ] **Step 5: Run the full suite.**

---

### Task 4: Backfill `episodes.manifest.json` for the three projects

**Files:**
- Create: `got-everything-covered/still-unsolved/episodes.manifest.json`, `got-everything-covered/weird-history/episodes.manifest.json`, `got-everything-covered/fern/episodes.manifest.json`. These are new files at each project root. Touch nothing else in the projects.
- Create: `dashboard/scripts/check-manifests.ts`. It is read-only: it validates the real manifests and prints a table.

**Interfaces:**
- Consumes: `ManifestFile`/`ManifestEntry` (Task 3), `loadManifest`, `isRenderable`, `loadConfig`, `resolveRoot`.
- Produces: three manifests that Task 6, Task 8 and Task 9 rely on.

**Entry values.** Each file has the shape `{ "version": 1, "project": "<folder>", "episodes": [...] }`.

- **Shorts defaults:**
  - `entry: "src/index.ts"`.
  - `deliveredFile` is `<folder name>.mp4`.
  - `timeline: "episodes/<episode dir>/timeline.json"`.
  - `previewOutput: "out/epNN-preview-small.mp4"`.
  - No `mastering` field, so the defaults apply.
- **Still Unsolved** (`got-everything-covered/still-unsolved`), s1/01–10:
  - `composition` is `Ep01`…`Ep10`.
  - `rawOutput` is taken from each `render:epNN` script in `got-everything-covered/still-unsolved/package.json` (for example `out/ep07-amelia-earhart.mp4`).
  - `deliveredFolder` is `output/Got Everything Covered/Still Unsolved/Season 1/EpNN - <exact folder title>`.
  - `ledger` is `docs/superpowers/sdd-epNN/progress.md`.
  - The episode dirs are `episodes/ep01-mary-celeste` … `episodes/ep10-oak-island`.
- **Still Unsolved LF01** (`still-unsolved/longform/01`):
  - `title: "D.B. Cooper - The Man Who Jumped"`, `composition: "DBC"`, `entry: "src/longform/index.ts"`.
  - `rawOutput: "out/lf01-db-cooper.mp4"`.
  - `deliveredFolder: "output/Got Everything Covered/Still Unsolved/Longform/01 - D.B. Cooper"`, `deliveredFile: "D.B. Cooper - The Man Who Jumped.mp4"`.
  - `previewOutput: "out/lf01-preview-phone.mp4"`, `timeline: "episodes/lf01-db-cooper/timeline.json"`, `ledger: "docs/superpowers/sdd-lf01/progress.md"`.
  - `mastering: { "accept": [-14.5, -13.5], "preview": "phone480", "faststart": true }`. Its own brief says auto mode, with the limiter 0.8 "if AAC overshoots".
  - `renderOptions: { "concurrency": 4, "timeoutMs": 120000 }`.
- **Weird History** (`got-everything-covered/weird-history`), s1/01–10:
  - `rawOutput` is taken from the `render:epNN` scripts.
  - `ledger`: Ep01 is `docs/superpowers/sdd/progress.md`; the others are `docs/superpowers/sdd-epNN/progress.md`.
  - The episode dirs are `episodes/ep01-emu-war` … `episodes/ep10-great-stink`.
- **Weird History LF01:**
  - `title: "The Prince of a Country That Didn't Exist"`, `composition: "LF01"`, `entry: "src/longform/index.ts"`.
  - `rawOutput: "out/lf01-poyais.mp4"`.
  - `deliveredFolder: "output/Got Everything Covered/Weird History/Longform/01 - Poyais"`, `deliveredFile: "The Prince of a Country That Didn't Exist.mp4"`.
  - `previewOutput: "out/lf01-preview-phone.mp4"`, `timeline: "episodes/lf01-poyais/timeline.json"`, `ledger: "docs/superpowers/sdd-lf01/progress.md"`.
  - `mastering: { "mode": "linear", "targetI": -13.0, "tp": -2.3, "limiterStart": null, "accept": [-14.5, -13.5], "preview": "phone480", "faststart": true }`.
  - `renderOptions` as for Still Unsolved LF01.
- **Weird History LF02:** as LF01, with these differences:
  - `title: "The Newspaper That Found Life on the Moon"`, `composition: "LF02"`;
  - `rawOutput: "out/lf02-moon-hoax.mp4"`;
  - folder `.../Longform/02 - Moon Hoax`, file `The Newspaper That Found Life on the Moon.mp4`;
  - `previewOutput: "out/lf02-preview-phone.mp4"`, `timeline: "episodes/lf02-moon-hoax/timeline.json"`, `ledger: "docs/superpowers/sdd-lf02/progress.md"`;
  - `targetI: -13.5`, `tp: -2.0`.
- **Fern** (`got-everything-covered/fern`), s1/01–05:
  - `composition` is `Ep01Onions`, `Ep02RecordedVoice`, `Ep03BrainFreeze`, `Ep04WrinklyFingers`, `Ep05Cats`.
  - `rawOutput` is `out/ep01-onions.mp4`, `out/ep02-recorded-voice.mp4`, `out/ep03-brain-freeze.mp4`, `out/ep04-wrinkly-fingers.mp4`, `out/ep05-cats.mp4`.
  - `deliveredFolder` is `output/Got Everything Covered/Fern/Season 1/EpNN - <exact folder title>`.
  - No `ledger`.
  - The episode dirs are `episodes/ep01-onions` … `episodes/ep05-cats`.

- [ ] **Step 1:** Write `scripts/check-manifests.ts`.
  - For every configured niche with a project, it loads the manifest and prints `id | composition | renderable | deliveredFolder exists | rawOutput`.
  - It exits 1 if there are any warnings, if any entry is not renderable, or if the `id` doesn't equal `episodeId(niche, season, number)`.
  - It exits 1 if any delivered folder is missing, except `still-unsolved/longform/01`, which is printed as `pending (being delivered by another session)`.
- [ ] **Step 2:** Run `npm run check:manifests`. Expected: FAIL (no manifests).
- [ ] **Step 3:** Write the three JSON files. Copy exact folder titles from `ls`, including `The Wow! Signal`, `Napoleon's Rabbit Attack` and `The Soldier Who Kept Fighting`.
- [ ] **Step 4:** Run `npm run check:manifests`. Expected: exit 0 with 28 rows: 10 + 1 + 10 + 2 + 5.
- [ ] **Step 5: Run the full suite.**

---

### Task 5: Render primitives: process control, CLI progress, ffmpeg recipe, mastering

**Files:**
- Create: `dashboard/lib/render/proc.ts`, `lib/render/progress.ts`, `lib/render/ffmpeg.ts`, `lib/render/master.ts`
- Create fixtures `dashboard/fixtures/ffmpeg/`: `loudnorm-pass1.txt`, `loudnorm-pass2-dynamic.txt`, `loudnorm-pass2-linear.txt`, `ebur128-ok.txt` (I −13.6, Peak −1.2), `ebur128-hot.txt` (I −13.6, Peak −0.9), `ebur128-quiet.txt` (I −14.9, Peak −2.0). Use exactly these shapes:

```
[Parsed_loudnorm_0 @ 0x600001] 
{
	"input_i" : "-21.40",
	"input_tp" : "-3.24",
	"input_lra" : "4.50",
	"input_thresh" : "-31.87",
	"output_i" : "-14.98",
	"output_tp" : "-1.80",
	"output_lra" : "3.80",
	"output_thresh" : "-25.40",
	"normalization_type" : "dynamic",
	"target_offset" : "1.00"
}
```
```
[Parsed_ebur128_0 @ 0x600002] Summary:

  Integrated loudness:
    I:         -13.6 LUFS
    Threshold: -23.9 LUFS

  Loudness range:
    LRA:         2.4 LU
    Threshold:  -33.9 LUFS
    LRA low:    -15.1 LUFS
    LRA high:   -12.7 LUFS

  True peak:
    Peak:       -1.2 dBFS
```
- Test: `dashboard/test/proc.test.ts`, `test/progress.test.ts`, `test/ffmpeg.test.ts`, `test/master.test.ts`

**Interfaces:**
- Consumes: `ManifestEntry` and `MasteringOverrides` (Task 3 `lib/types.ts`).
- Produces:
  - `type RunResult = { code: number | null; signal: string | null; stdout: string; stderr: string }`
  - `type Runner = (cmd: string, args: string[], opts?: { cwd?: string; env?: NodeJS.ProcessEnv; onLine?: (line: string, stream: 'stdout' | 'stderr') => void; onSpawn?: (pid: number) => void }) => Promise<RunResult>`
  - `runProcess: Runner`. Uses `child_process.spawn` with an argument array and no shell; lines are split on `\r` or `\n`.
  - `isAlive(pid: number): boolean`. `process.kill(pid, 0)`; EPERM counts as alive.
  - `killTree(pid: number): Promise<void>`.
    - On win32 it runs `taskkill /PID <pid> /T /F`.
    - Elsewhere it collects descendants from `ps -A -o pid=,ppid=`, recursively, and sends SIGTERM to them and the root. After 3 s it sends SIGKILL to survivors. This catches Chrome, which puppeteer launches in its own process group.
  - `type ProgressEvent = { phase: 'rendering' | 'encoding'; done: number; total: number } | { phase: 'rendered' } | { phase: 'encoded' }`
  - `parseRemotionProgress(line: string): ProgressEvent | null`.
    - It strips ANSI first.
    - It matches `/(Rendering|Rendered) frames\b/` and `/(Encoding|Encoded|Muxing|Muxed) (video|audio)\b/`.
    - Frames come from the first `(\d+)\/(\d+)` after the label. A done label with no fraction gives `rendered`/`encoded`.
  - `resolveRemotionCli(projectAbs: string): string`. Returns the absolute `remotion-cli.js`.
  - `remotionRenderCommand(projectAbs: string, e: ManifestEntry): { cmd: string; args: string[]; cwd: string; env: NodeJS.ProcessEnv }`.
    - `cmd` is `process.execPath`.
    - `args` is `[cli, 'render', e.entry, e.composition, e.rawOutput, '--codec=h264', ...('--concurrency=N' if set), ...('--timeout=MS' if set)]`.
    - `cwd` is `projectAbs`.
    - `env` is `{...process.env, FORCE_COLOR: '0', NO_COLOR: '1'}`.
  - `type LoudnormMeasure = { input_i: string; input_tp: string; input_lra: string; input_thresh: string; target_offset: string; normalization_type: 'dynamic' | 'linear' }`
  - `parseLoudnormJson(stderr: string): LoudnormMeasure`. Parses the last `{…}` block; throws if it's missing.
  - `parseEbur128(stderr: string): { lufs: number; dbtp: number; lra: number | null }`. Reads from the `Summary:` block.
  - `probeFrames(file: string, run: Runner): Promise<{ frames: number; fps: number }>`. Runs `ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames,r_frame_rate -of json`; `r_frame_rate` like `30/1` is evaluated.
  - `trimSeconds(frames: number, fps: number): string`. Returns `(frames / fps).toFixed(4)`, so `1906, 30` gives `'63.5333'`.
  - `analyzeArgs(input: string, trim: string, filter: string): string[]`. Returns `['-hide_banner','-nostats','-i',input,'-t',trim,'-vn','-af',filter,'-f','null','-']`.
  - `loudnormFilter(o: { I: string; TP: string; m?: LoudnormMeasure; linear?: boolean; json?: boolean }): string`
  - `finalArgs(o: { input: string; output: string; trim: string; audioFilter: string; faststart: boolean }): string[]`. Returns `['-y','-hide_banner','-nostats','-i',input,'-c:v','copy','-af',audioFilter,'-c:a','aac','-b:a','192k','-ar','48000', ...(faststart ? ['-movflags','+faststart'] : []), '-t', trim, output]`.
  - `ebur128Args(file: string): string[]`. Returns `['-hide_banner','-nostats','-i',file,'-af','ebur128=peak=true','-f','null','-']`.
  - `previewArgs(input: string, output: string, kind: 'small720' | 'phone480'): string[]`
    - small720: `['-y','-i',input,'-c:v','libx264','-crf','30','-vf','scale=720:-2','-c:a','aac','-b:a','96k',output]`.
    - phone480: `['-y','-i',input,'-c:v','libx264','-crf','30','-maxrate','380k','-bufsize','760k','-vf','scale=-2:480','-c:a','aac','-b:a','64k','-movflags','+faststart',output]`.
  - `LIMITER_STEPS = [0.8, 0.76, 0.72, 0.68, 0.64, 0.6]`
  - `type MasterResult = { ok: true; lufs: number; dbtp: number; lra: number | null; targetI: number; limiter: number | null; attempts: number } | { ok: false; reason: string; attempts: number; last?: { lufs: number; dbtp: number } }`
  - `masterEpisode(o: { input: string; output: string; frames: number; fps: number; overrides?: MasteringOverrides; run: Runner; ffmpeg?: string }): Promise<MasterResult>`. `ffmpeg` defaults to `'ffmpeg'`.

**Mastering algorithm:**

```
accept = overrides.accept ?? [-14.6, -13.5]; TP = overrides.tp ?? -1.8
m = parseLoudnorm(run(analyze, loudnorm I=-14 TP=-1.8 LRA=11 json))
if mode === 'linear': targetI = overrides.targetI (required) ; filter = loudnorm(I=targetI, TP, m, linear) + ',aresample=48000' (+ alimiter if limiterStart != null)
else: p2 = parseLoudnorm(run(analyze, loudnorm I=-14 TP=-1.8 m json)); targetI = overrides.targetI ?? (p2.normalization_type==='dynamic' ? -13.0 : -14.0)
limiters = mode==='linear' && limiterStart==null ? [null] : stepsFrom(limiterStart ?? 0.8)   // start value, then every LIMITER_STEPS value below it
for L of limiters: encode(final with alimiter=limit=L:level=disabled:attack=2:release=50 when L!=null); r = parseEbur128(run(ebur128))
  if r.lufs < accept[0] → return fail('integrated too low')
  if r.dbtp <= -1.0 && r.lufs <= accept[1] → return ok
return fail('true peak above -1.0 dBTP after limiter steps' or 'integrated too high')
```

Number formatting: `I` is `targetI.toFixed(1)` (`-13.0`); TP is `tp.toFixed(1)` (`-1.8`); `limit=` uses `String(L)` (`0.8`, `0.76`). Measured values are copied verbatim as strings.

- [ ] **Step 1: Write the failing tests**

```ts
// progress.test.ts
expect(parseRemotionProgress('Rendering frames     ━━━━━━━━━━━──────── 1262/2004 1m 48s remaining')).toEqual({ phase:'rendering', done:1262, total:2004 });
expect(parseRemotionProgress('\u001b[90mEncoding video       ━━━━━ 500/2004\u001b[39m')).toEqual({ phase:'encoding', done:500, total:2004 });
expect(parseRemotionProgress('Rendered frames      ━━━━━━━━━━━━━━━━━━━ 81234ms')).toEqual({ phase:'rendered' });
expect(parseRemotionProgress('Bundling 45%')).toBeNull();
// ffmpeg.test.ts
expect(parseLoudnormJson(fx('loudnorm-pass1.txt'))).toMatchObject({ input_i:'-21.40', target_offset:'1.00' });
expect(parseEbur128(fx('ebur128-ok.txt'))).toEqual({ lufs:-13.6, dbtp:-1.2, lra:2.4 });
expect(trimSeconds(1906, 30)).toBe('63.5333');
expect(remotionRenderCommand('/p', entryLF).args.slice(1)).toEqual(['render','src/longform/index.ts','LF01','out/lf01-poyais.mp4','--codec=h264','--concurrency=4','--timeout=120000']);
expect(previewArgs('a','b','phone480')).toContain('scale=-2:480');
// master.test.ts: fake Runner returns canned stderr by inspecting args (json+measured → pass2 fixture; ebur128 → queue of ebur fixtures); records final-encode args
test('retargets to -13.0 when pass 2 is dynamic', async () => {
  const r = await masterEpisode({ input:'raw.mp4', output:'final.mp4', frames:1906, fps:30, run });
  expect(r).toMatchObject({ ok:true, targetI:-13, limiter:0.8, lufs:-13.6, dbtp:-1.2, attempts:1 });
  expect(finals[0]).toContain('loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.40:measured_TP=-3.24:measured_LRA=4.50:measured_thresh=-31.87:offset=1.00,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=50');
  expect(finals[0].slice(-3)).toEqual(['-t','63.5333','final.mp4']);
});
test('keeps I=-14.0 when pass 2 is linear', ...);                // pass2-linear fixture → finals[0] contains 'loudnorm=I=-14.0:TP=-1.8:'; targetI -14
test('steps limiter 0.8 → 0.76 when TP is -0.9', ...);          // ebur queue [hot, ok] → limiter 0.76, attempts 2
test('starts at manifest limiterStart 0.72', ...);               // first final has limit=0.72, next would be 0.68
test('fails, never ok, when limiter steps run out', ...);       // ebur always hot → ok:false, attempts 6, reason /true peak/
test('fails immediately when integrated is below -14.6', ...);  // ebur quiet → ok:false, attempts 1
test('longform linear override', ...);                          // contains 'loudnorm=I=-13.0:TP=-2.3:LRA=11:…:linear=true,aresample=48000', no 'alimiter', has '-movflags','+faststart'; accept -14.5
// proc.test.ts (skip on win32)
test('killTree kills a child and its detached grandchild', async () => {
  // spawn node -e that spawns a detached `node -e "setInterval(()=>{},1e3)"`, prints grandchild pid, then idles
  // await killTree(child.pid); expect(isAlive(child.pid)).toBe(false); expect(isAlive(grandPid)).toBe(false)
});
```

- [ ] **Step 2:** Run `npx vitest run test/progress.test.ts test/ffmpeg.test.ts test/master.test.ts test/proc.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement the four modules.
- [ ] **Step 4:** Run the same command. Expected: PASS.
- [ ] **Step 5: Run the full suite.**

---

### Task 6: Status files, queue, pipeline, worker, `npm run deliver`

**Files:**
- Create: `dashboard/lib/render/status.ts`, `lib/render/queue.ts`, `lib/render/pipeline.ts`, `lib/render/worker.ts`, `dashboard/scripts/worker.ts`, `dashboard/scripts/deliver.ts`
- Modify: `lib/library.ts`. When `deps.renders` isn't given, `buildLibrary` defaults it to `await renderOverlay(ctx.root)`.
- Test: `dashboard/test/renderStatus.test.ts`, `test/queue.test.ts`, `test/pipeline.test.ts`, `test/worker.test.ts`

**Interfaces:**
- Consumes:
  - Task 5: `Runner`, `runProcess`, `killTree`, `isAlive`, `parseRemotionProgress`, `remotionRenderCommand`, `probeFrames`, `masterEpisode`, `previewArgs`.
  - Task 3: `loadManifest`, `isRenderable`, `readStatus`.
  - Task 1: `Ctx`, `toAbs`.
- Produces:
  - `type RenderState = 'queued' | 'rendering' | 'encoding' | 'mastering' | 'previewing' | 'delivering' | 'done' | 'failed' | 'cancelled'`
  - `type RenderStep = 'render' | 'master' | 'preview' | 'deliver'`
  - `interface RenderStatusFile { id: string; status: RenderState; step: RenderStep | null; framesRendered: number; totalFrames: number; encodedFrames: number; startedAt: string; updatedAt: string; finishedAt: string | null; outputPath: string; pid: number; childPid: number | null; replacing: boolean; loudness: { lufs: number; dbtp: number; lra: number | null; targetI: number; limiter: number | null } | null; warnings: string[]; error: string | null }`
  - `statusPath(root: string, id: string): string`. Returns `<root>/.render-status/<id>.json`.
  - `createStatusWriter(root: string, id: string, init: Partial<RenderStatusFile>, o?: { minIntervalMs?: number; heartbeatMs?: number }): { update(p: Partial<RenderStatusFile>): void; flush(): Promise<void>; stop(): Promise<void> }`.
    - The defaults are 500 ms and 5000 ms, giving at most 2 writes per second.
    - A heartbeat rewrites `updatedAt` while the writer is running.
    - Writes are atomic.
  - `readAllStatuses(root: string): Promise<RenderStatusFile[]>`. Walks the folder recursively, skipping `queue.json`, `worker.lock` and `queue.lock`.
  - `effectiveState(s: RenderStatusFile, now: number, alive?: (pid: number) => boolean): RenderState | 'stale'`. An active state with a dead `pid`, or with `now - updatedAt > 60_000`, gives `'stale'`.
  - `estimateRemainingMs(s: RenderStatusFile, now: number): number | null`. Returns `elapsed * (total - done) / done`; null when `done === 0`.
  - `interface QueueItem { id: string; enqueuedAt: string; overwrite: boolean; state: 'queued' | 'running'; cancelRequested?: boolean }`
  - `interface QueueFile { items: QueueItem[] }`
  - `withQueueLock<T>(root: string, fn: () => Promise<T>): Promise<T>`. Uses `mkdir` on `.render-status/queue.lock`, retrying every 50 ms for up to 5 s; a lock older than 10 s counts as stale.
  - `readQueue(root: string): Promise<QueueFile>`
  - `enqueue(root: string, id: string, o: { overwrite: boolean }): Promise<{ position: number; already: boolean }>`
  - `removeQueued(root: string, id: string): Promise<boolean>`. Returns false if the item is running.
  - `requestCancel(root: string, id: string): Promise<void>`. Sets `cancelRequested` and runs `killTree(status.childPid)`.
  - `claimNext(root: string): Promise<QueueItem | null>`
  - `finishItem(root: string, id: string): Promise<void>`
  - `resetRunning(root: string): Promise<void>`
  - `workerAlive(root: string): boolean`. Reads `.render-status/worker.lock` `{pid, updatedAt}`; it is alive if `isAlive(pid)` and `updatedAt` is under 60 s old.
  - `interface RendersView { workerAlive: boolean; paused: boolean; queue: QueueItem[]; statuses: (RenderStatusFile & { effective: RenderState | 'stale'; etaMs: number | null })[] }`
  - `rendersView(root: string, now?: number): Promise<RendersView>`. `paused` means `queue.items.length > 0 && !workerAlive`.
  - `renderOverlay(root: string): Promise<RenderOverlay>`. Queue items map to their state; the last `done` status per id supplies `done`.
  - `type TrashFn = (paths: string[]) => Promise<void>`
  - `interface PipelineDeps { run: Runner; trash: TrashFn; isCancelled: () => Promise<boolean> }`
  - `type PipelineResult = { ok: true; delivered: string; loudness: NonNullable<RenderStatusFile['loudness']> } | { ok: false; error: string; cancelled?: boolean }`
  - `runPipeline(ctx: Ctx, id: string, o: { overwrite: boolean }, deps: PipelineDeps): Promise<PipelineResult>`
  - `runWorker(ctx: Ctx, o: { deps?: Partial<PipelineDeps>; log?: (s: string) => void; pipeline?: typeof runPipeline }): Promise<void>`
    - It takes `worker.lock` with `{flag:'wx'}`, or takes over a dead one, and heartbeats it every 5 s.
    - On start it runs `resetRunning`.
    - It loops `claimNext` → pipeline → `finishItem` until the queue is empty, then removes the lock.
  - `ensureWorker(ctx: Ctx): { started: boolean }`.
    - If `!workerAlive`, it spawns `process.execPath ['--import','tsx', <dashboardDir>/scripts/worker.ts]` with `cwd: dashboardDir()`, `detached: true`, stdout and stderr appended to `.render-status/worker.log`, and the env passed through. Then it calls `unref()`.

**Pipeline order** (each phase updates `step`/`status`; `isCancelled()` is checked between phases, and the render child is killed on cancel):
1. **Pre-checks, before anything runs.**
   - The entry is in the manifest and `isRenderable`.
   - `deliveredFolder` exists; otherwise fail with `Delivered folder missing: <rel>`.
   - If the delivered MP4 exists and `!overwrite`, fail with `Delivered file exists; confirm overwrite`.
   - Set `replacing` accordingly.
2. **render:** `remotionRenderCommand`. `onLine` → `parseRemotionProgress` → writer updates (`rendering`, then `encoding`). `onSpawn` sets `childPid`. A non-zero exit fails with the last 20 stderr lines.
3. **master:** `probeFrames(raw)`, then `masterEpisode` writing `rawOutput` with `.mp4` replaced by `-final.mp4`. On `ok:false`, fail with the reason; delivery never happens.
4. **preview:** `previewArgs(final, previewOutput ?? <raw base>-preview.mp4, overrides.preview ?? 'small720')`. For `phone480`, a file over 28 MB adds a warning.
5. **deliver:**
   - Copy final to `<deliveredFolder>/<deliveredFile>.partial`.
   - If replacing, `trash([old mp4])` (spec call 10).
   - Rename `.partial` to the final name.
   - If `ledger` is set, append `EPISODE DELIVERED (dashboard) — ${lufs.toFixed(1)} LUFS, ${dbtp.toFixed(1)} dBTP` on its own line, adding a leading `\n` if the file lacks a trailing newline.
   - Set status `done` with `loudness`.

**`scripts/deliver.ts`:** `npm run deliver -- <id> [--overwrite]`.
- It validates the id against the manifests and exits 2 with a message if the id is unknown or not renderable.
- If the delivered file exists without `--overwrite`, it exits 2 and says whether the episode is marked uploaded.
- Otherwise it enqueues the id.
  - If no worker is alive, it runs `runWorker` in the foreground, printing `[render] 1262/2004 63% · 1:48 left`-style lines; Ctrl-C triggers `requestCancel`.
  - If a worker is alive, it prints the queue position and follows the status file until a terminal state.
- Exit codes: 0 done, 1 failed or cancelled.

**`scripts/worker.ts`:** `runWorker(getCtx(), {})`.

- [ ] **Step 1: Write the failing tests.** Use temp roots copied from `fixtures/repo`, with a fake `Runner`. Fake render: emit `Rendering frames ━ 10/20` lines through `onLine` and write the raw file. Fake ffmpeg: write output files and return the fixture stderr. Fake trash: record the paths it receives.

```ts
// renderStatus.test.ts
test('writer throttles to ≤2 writes/s', ...);          // 20 updates in 100 ms → ≤ 2 file writes (spy fs.rename)
test('active state with dead pid → stale', () => { expect(effectiveState({ ...s, status:'rendering', pid: 999999 }, Date.now(), () => false)).toBe('stale'); });
test('updatedAt 61 s old → stale; done stays done', ...);
test('eta from frames', () => { expect(estimateRemainingMs({ ...s, framesRendered:500, totalFrames:2000, startedAt: iso(now-60_000) }, now)).toBe(180_000); });
// queue.test.ts
test('enqueue twice → one item, already:true', ...);
test('10 parallel enqueues of distinct ids → 10 items (lock works)', ...);
test('claimNext marks first queued running; removeQueued refuses running', ...);
test('paused when items exist and no live worker', async () => { await enqueue(tmp,'x/s1/01',{overwrite:false}); expect((await rendersView(tmp)).paused).toBe(true); });
// pipeline.test.ts
test('runs render → master → preview → deliver and ends done with loudness', ...); // delivered file exists; status.step sequence observed
test('refuses before rendering when delivered exists and overwrite=false', ...);    // run never called with remotion
test('overwrite: copies, trashes the old MP4, then renames', ...);                // trash called with old abs path; final file present; no .partial left
test('appends the ledger line', ...);                                              // ends with 'EPISODE DELIVERED (dashboard) — -13.6 LUFS, -1.2 dBTP\n'
test('fails early when deliveredFolder is missing', ...);
test('mastering failure leaves the delivered folder byte-identical', ...);        // ebur always hot
test('cancel during render → cancelled, delivered untouched', ...);
// worker.test.ts
test('processes items one at a time, in order', ...);  // fake pipeline tracks max concurrency === 1, order [a,b,c]
test('worker resets leftover running item to queued and runs it', ...);
test('second runWorker exits while lock is alive', ...);
```

- [ ] **Step 2:** Run `npx vitest run test/renderStatus.test.ts test/queue.test.ts test/pipeline.test.ts test/worker.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement the modules and scripts.
- [ ] **Step 4:** Run the same command. Expected: PASS.
- [ ] **Step 5:** Run `npm run deliver -- still-unsolved/s1/99`. Expected: exit 2 with "unknown id". **Do not deliver a real id.**
- [ ] **Step 6: Run the full suite.**

---

### Task 7: API routes

**Files:**
- Create: `dashboard/lib/api/guard.ts`, `lib/api/range.ts`, `lib/api/files.ts`, `lib/api/actions.ts`
- Create route handlers, each with `export const runtime = 'nodejs'` and `export const dynamic = 'force-dynamic'`:

| Route | File |
|---|---|
| `GET /api/library` | `app/api/library/route.ts` |
| `POST /api/upload` | `app/api/upload/route.ts` |
| `GET /api/text` | `app/api/text/route.ts` |
| `GET /api/media` | `app/api/media/route.ts` |
| `POST /api/open` | `app/api/open/route.ts` |
| `POST /api/trash` | `app/api/trash/route.ts` |
| `GET` and `POST /api/renders` | `app/api/renders/route.ts` |
| `POST /api/renders/cancel` | `app/api/renders/cancel/route.ts` |
| `POST /api/renders/resume` | `app/api/renders/resume/route.ts` |

- Test: `dashboard/test/api.test.ts`

**Interfaces:**
- Consumes: `buildLibrary`, `setUploaded`, `removeStatus`, `readStatus` (Task 3); `enqueue`, `removeQueued`, `requestCancel`, `rendersView`, `ensureWorker`, `TrashFn` (Task 6); `getCtx`, `isInside`, `contentRoots` (Task 1); `parseEpisodeId` (Task 2).
- Produces (request and response bodies are JSON):
  - `checkRequest(req: { method: string; headers: Headers }, allowed?: string[]): { ok: true } | { ok: false; status: 403; error: string }`.
    - `allowed` defaults to `['127.0.0.1:3333','localhost:3333']`.
    - Host must be in `allowed`.
    - For anything but GET or HEAD, `Origin` must be `http://` plus an allowed host.
  - `parseRange(header: string | null, size: number): { start: number; end: number } | 'unsatisfiable' | null`
  - `resolveEpisode(ctx: Ctx, id: string): Promise<{ folderAbs: string; nicheRootAbs: string }>`. Throws `BadRequest` if the id is invalid, its folder is missing, or the path resolves outside a content root.
  - `resolveEpisodeFile(ctx: Ctx, id: string, name: string, allowExt: string[]): Promise<string>`.
    - `name` must equal `path.basename(name)`, and must not start with `.`.
    - The realpath must be inside the episode folder.
  - `trashEpisode(ctx: Ctx, id: string, name: string | null, trash: TrashFn): Promise<{ trashed: string[] }>`.
    - With no `name`, it trashes the whole episode folder and calls `removeStatus`.
    - With a `name`, it trashes that one file.
    - It refuses while the id has a running render.
  - `openFolderCommand(platform: NodeJS.Platform, abs: string): [string, string[]]`. darwin gives `['open',[abs]]`, win32 gives `['explorer',[abs]]`, and others give `['xdg-open',[abs]]`.
  - `enqueueRender(ctx: Ctx, id: string, overwrite: boolean): Promise<{ queued: true; position: number } | { needsConfirm: true; deliveredFile: string; uploaded: { youtube: boolean; facebook: boolean } } | { error: string }>`

**Route contract:**

| Route | Body/query | Success | Errors |
|---|---|---|---|
| `GET /api/library` | – | `Library` | 500 `{error}` |
| `POST /api/upload` | `{id, platform, value}` | `StatusEntry` | 400; 409 `{error:'status.json is corrupt…'}` |
| `GET /api/text` | `?id&name` (`.md`, `.txt`, ≤1 MB) | `text/plain; charset=utf-8` | 400, 413 |
| `GET /api/media` | `?id&name` (`.mp4`, `.png`) | 200, or 206 with `Accept-Ranges: bytes`, `Content-Range`, streamed via `fs.createReadStream({start,end})` converted with `Readable.toWeb` | 400, 416 with `Content-Range: bytes */size` |
| `POST /api/open` | `{id}` | `{ok:true}`. Spawned detached, exit code ignored (explorer returns 1) | 400 |
| `POST /api/trash` | `{id, name?, confirm:true}` | `{trashed:[rel paths]}` | 400 without `confirm:true`; 409 while rendering |
| `GET /api/renders` | – | `RendersView` | – |
| `POST /api/renders` | `{id, overwrite?}` | `{queued, position}`, after `ensureWorker` | 409 `{needsConfirm…}`; 400 not renderable |
| `POST /api/renders/cancel` | `{id}` | `{ok}`. Removes the item if queued, else `requestCancel` | 404 |
| `POST /api/renders/resume` | – | `{started}` | – |

Every handler calls `checkRequest` first. The real `trash` (`import trash from 'trash'`) is imported only in `app/api/trash/route.ts` and passed in as `TrashFn`.

- [ ] **Step 1: Write the failing tests.** They run against a temp copy of `fixtures/repo` with a fake trash.

```ts
test('parseRange', () => {
  expect(parseRange('bytes=0-99', 1000)).toEqual({ start:0, end:99 });
  expect(parseRange('bytes=500-', 1000)).toEqual({ start:500, end:999 });
  expect(parseRange('bytes=-100', 1000)).toEqual({ start:900, end:999 });
  expect(parseRange('bytes=0-5000', 1000)).toEqual({ start:0, end:999 });
  expect(parseRange('bytes=2000-', 1000)).toBe('unsatisfiable');
  expect(parseRange(null, 1000)).toBeNull();
});
test('resolveEpisodeFile rejects traversal and symlink escape', async () => {
  for (const n of ['../Script.md', '/etc/passwd', 'a/b.txt', '.DS_Store']) await expect(resolveEpisodeFile(ctx, id, n, ['.md','.txt'])).rejects.toThrow();
  await fs.symlink(path.join(tmp,'status.json'), path.join(epDir,'evil.txt'));
  await expect(resolveEpisodeFile(ctx, id, 'evil.txt', ['.txt'])).rejects.toThrow();
});
test('resolveEpisode rejects ids that do not parse or point outside', ...); // '../../x/s1/01', 'still-unsolved/s1/../../01'
test('trashEpisode folder: trashes exactly the folder and removes status entry', ...);
test('trashEpisode file: trashes only that file, status kept', ...);
test('trashEpisode refuses while rendering', ...);
test('checkRequest', () => {
  expect(checkRequest(req('POST', { host:'127.0.0.1:3333' })).ok).toBe(false);                             // no Origin
  expect(checkRequest(req('POST', { host:'127.0.0.1:3333', origin:'http://evil.com' })).ok).toBe(false);
  expect(checkRequest(req('GET',  { host:'evil.com:3333' })).ok).toBe(false);                              // rebinding
  expect(checkRequest(req('POST', { host:'localhost:3333', origin:'http://localhost:3333' })).ok).toBe(true);
  expect(checkRequest(req('GET',  { host:'127.0.0.1:3333' })).ok).toBe(true);
});
test('openFolderCommand per platform', ...);
test('enqueueRender asks to confirm when delivered exists, reporting uploaded flags', ...);
test('enqueueRender rejects non-renderable ids', ...);
```

- [ ] **Step 2:** Run `npx vitest run test/api.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement the `lib/api/*` modules, then the thin route files.
- [ ] **Step 4:** Run `npx vitest run test/api.test.ts`. Expected: PASS.
- [ ] **Step 5: Smoke test.** Start `npm run dev`, then check:
  - `curl -s -H 'Host: 127.0.0.1:3333' http://127.0.0.1:3333/api/library | head -c 300` shows `"niches"`.
  - `curl -s -o /dev/null -w '%{http_code}' -X POST http://127.0.0.1:3333/api/upload -d '{}'` gives `403`.
  - `curl -s -o /dev/null -w '%{http_code}' -r 0-99 'http://127.0.0.1:3333/api/media?id=still-unsolved/s1/01&name=Ep01%20-%20The%20Mary%20Celeste.mp4'` gives `206`.

  Stop the server.
- [ ] **Step 6: Run the full suite.**

---

### Task 8: UI

**REQUIRED:** Invoke the `frontend-design` skill before writing UI code. Open `docs/mockups/dashboard.html` in the browser and match its layout, content and dark theme.
- Port its CSS variables (`--bg:#0f1114`, `--panel:#171a1f`, `--accent:#e2b04a`, `--yt:#ff4e45`, `--fb:#4f8cff`, …) and its class structure into `app/globals.css`. Use plain CSS, not Tailwind.
- The mockup's Season 2 episodes and per-episode emoji are made up. Use real data, and use the niche `glyph` in the thumbnail.

**Files:**
- Create: `dashboard/lib/view.ts` (pure and client-safe), `app/page.tsx`, `app/globals.css`
- Create components: `components/Sidebar.tsx`, `NicheHeader.tsx`, `SeasonTabs.tsx`, `StatsRow.tsx`, `RenderQueuePanel.tsx`, `FilterChips.tsx`, `EpisodeCard.tsx`, `CopyButtons.tsx`, `UploadToggle.tsx`, `TextViewer.tsx`, `ConfirmDialog.tsx`, `VideoPreview.tsx`, `hooks.ts`
- Test: `dashboard/test/view.test.ts`

**Interfaces:**
- Consumes: the Task 7 routes and the `Library`, `Episode` and `RendersView` types (type-only imports).
- Produces:
  - `type Filter = 'all' | 'not-youtube' | 'not-facebook' | 'ready'`
  - `filterEpisodes(eps: Episode[], f: Filter): Episode[]`. `not-youtube` and `not-facebook` include only delivered episodes that aren't flagged.
  - `seasonStats(eps: Episode[], renders: RendersView): { episodes: number; delivered: number; active: number; youtube: number; facebook: number }`
  - `sidebarSummary(n: NicheView): string`. Example: `'S1 · 10 · LF 2'`; `'S1 · 5'` when there's no longform.
  - `formatDuration(sec: number | null): string`. `59.4` gives `'0:59'`, `529.03` gives `'8:49'`, and null gives `'—'`.
  - `formatEta(ms: number | null): string`. `108_000` gives `'1:48'`.
  - `useLibrary()` and `useRenders()` in `hooks.ts`.
    - `useRenders` polls every 1000 ms while any status is active or queued, else every 5000 ms.
    - When a status turns `done`, `useLibrary` refetches.

**Required content (from the mockup):**
- **Sidebar:**
  - one niche link per entry with `sidebarSummary`;
  - a "Renders" block reading `Queue · N running · M queued`, or `paused` with a Resume button.
- **Header:** the niche name and tagline; season tabs (`Season N` …, `Longform`), with `defaultSeason` preselected.
- **Stats row:** Episodes; Delivered; Rendering / queued; `x / y` On YouTube; `x / y` On Facebook (y = delivered).
- **Render queue panel,** with per job:
  - the step trail `Prepare › Render NN% › Master › Preview › Deliver`;
  - frames as `1 262 / 2 004`, with a space as the thousands separator;
  - `M:SS left · M:SS elapsed`;
  - Cancel for the running job and Remove for queued jobs;
  - `stale` and `failed` shown in red with the error;
  - the loudness result line `−13.6 LUFS · −1.2 dBTP` when done.

  Done and failed entries fade out of the panel 10 minutes after `finishedAt`.
- **Filter chips:** All / Not on YouTube / Not on Facebook / Ready to render.
- **Delivered episode card:**
  - a thumbnail with duration;
  - `EpNN` and title;
  - a status pill;
  - the YT title and a clamped description;
  - a meta line: file name · MB · LUFS · dBTP when known;
  - a warning chip listing `otherVideos` when there are any;
  - copy buttons `⧉ YT title`, `⧉ YT description`, `⧉ FB text`, which use `navigator.clipboard.writeText` and show a "Copied" flash;
  - Script (TextViewer), YouTube and Facebook toggles (POST `/api/upload`, optimistic update with rollback on error), Preview (an inline `<video controls preload="metadata">` from `/api/media`, with `poster` from Thumbnail.png on longform), Folder, Re-render (only when `renderable`) and Delete.

  When `copy.ok` is false, show the raw text in a `<pre>` with a "Couldn't parse — raw copy" label.
- **Rendering card:** the pill `Rendering NN%`. When `replacing`, add the note `Replacing the delivered file — the old MP4 goes to the Trash when this finishes.`
- **Ready card:** a primary `▶ Render` button and `Prepared by Claude: script, voice-over, art and timeline are done. Press Render to make the video, master the loudness, and drop it into its folder.`, plus `ledger › <ledgerNote>` when present.
- **In-production card:** `Claude is still preparing this one.`, plus `ledger › <ledgerNote>` and a disabled `Not ready yet`.
- **Delete dialog,** in the mockup's wording:
  - `Move “EpNN · Title” to the Trash?`;
  - the folder's relative path;
  - `N files:` and the list;
  - when flagged, `Marked as uploaded on YouTube/Facebook. Deleting it here doesn't remove the online video.`;
  - `You can restore it from the Trash.`;
  - Cancel / Move to Trash.

  A per-file delete (a trash icon in the TextViewer file list) uses the same dialog for a single file.
- **Overwrite dialog,** shown on `needsConfirm`: `Replace the delivered MP4? The old file goes to the Trash.` When it's flagged uploaded, add a red warning: `This episode is marked uploaded on YouTube/Facebook. Replacing the file won't update the online video.` The confirm button resends with `overwrite:true`.
- **Warnings:** `library.warnings` show as a dismissible banner above the stats.

- [ ] **Step 1: Write the failing tests**

```ts
test('filterEpisodes not-youtube excludes undelivered and flagged', ...);
test('seasonStats counts', ...);
test('sidebarSummary', () => { expect(sidebarSummary(nicheWith({ s1:10, longform:2 }))).toBe('S1 · 10 · LF 2'); expect(sidebarSummary(nicheWith({ s1:5 }))).toBe('S1 · 5'); });
test('formatDuration / formatEta', () => { expect(formatDuration(59.4)).toBe('0:59'); expect(formatDuration(529.03)).toBe('8:49'); expect(formatDuration(null)).toBe('—'); expect(formatEta(108_000)).toBe('1:48'); });
```

- [ ] **Step 2:** Run `npx vitest run test/view.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement `lib/view.ts`, then the components and page.
- [ ] **Step 4:** Run `npx vitest run test/view.test.ts` (PASS), then `npm run build` (no type errors).
- [ ] **Step 5: Visual check.**
  - Run `npm run dev`. Open `http://127.0.0.1:3333` in the browser pane next to `docs/mockups/dashboard.html`.
  - Save `docs/screenshots/dashboard-overview.png` and `docs/screenshots/dashboard-delete-dialog.png`. **Open the dialog and press Cancel; never confirm against real content.**
  - Compare the screenshots with the mockup, and fix any layout drift.
  - Stop the server.
- [ ] **Step 6: Run the full suite.**

---

### Task 9: End-to-end check, with a fixture niche for Render and Delete

**Files:**
- Create `dashboard/fixtures/e2e/fixture-project/`:
  - `package.json`: `{"name":"fixture-project","private":true}`, with no deps. It resolves `remotion` and `@remotion/cli` from `dashboard/node_modules`.
  - `remotion.config.ts`: a verbatim copy of `got-everything-covered/weird-history/remotion.config.ts`, which carries the browser-executable workaround.
  - `src/index.ts` and `src/Root.tsx`, registering `<Composition id="TestTone" durationInFrames={90} fps={30} width={1080} height={1920}>`. It shows a dark card with the text "FIXTURE" and `<Audio src={staticFile('noise.wav')} />`.
  - `public/noise.wav`, generated once with `ffmpeg -f lavfi -i anoisesrc=color=pink:amplitude=0.08:duration=3 -ar 48000 -ac 2 public/noise.wav`.
  - `episodes/ep01/timeline.json`: `{"fps":30,"width":1080,"height":1920,"totalFrames":90}`.
  - `episodes.manifest.json`, with one entry `fixture-niche/s1/01`:
    - `title "Test Tone"`, `composition "TestTone"`, `entry "src/index.ts"`;
    - `rawOutput "out/ep01-test-tone.mp4"`, `previewOutput "out/ep01-preview-small.mp4"`;
    - `deliveredFolder "dashboard/fixtures/e2e/Content/Fixture Niche/Season 1/Ep01 - Test Tone"`;
    - `timeline "episodes/ep01/timeline.json"`.
- Create `dashboard/fixtures/e2e/template/Season 1/`:
  - `Ep01 - Test Tone/` with `Script.md` and `Post copy.txt` (standard shape);
  - `Ep02 - Throwaway/` with `Script.md`, `Post copy.txt` and `throwaway.mp4` (a copy of `fixture-project/public/noise.wav` renamed is fine; it is never played).
- Create: `dashboard/fixtures/e2e/e2e.config.json`. It lists the three real niches, identical to `creator.config.ts`, plus `{ "slug":"fixture-niche", "name":"Fixture Niche", "tagline":"E2E fixture", "glyph":"🧪", "contentFolder":"dashboard/fixtures/e2e/Content/Fixture Niche", "project":"dashboard/fixtures/e2e/fixture-project" }`.
- Create: `dashboard/scripts/e2e-reset.ts`. It deletes and recreates `fixtures/e2e/Content/Fixture Niche/` from `template/`, using `fs.rm` only inside `dashboard/fixtures/e2e/Content`, which it asserts with `isInside`. It also removes `.render-status/fixture-niche/`, and removes `fixture-niche/*` keys from `status.json` through `removeStatus`.

**Interfaces:**
- Consumes: everything above. `loadConfig` reads `CREATOR_CONFIG`; `ensureWorker` passes env through to the worker.

- [ ] **Step 1:** Run `npm run e2e:reset && npm test`. Expected: the fixture content exists and the suite is green.
- [ ] **Step 2: Start the server** with the sandbox disabled, because the render loads network fonts: `CREATOR_CONFIG=dashboard/fixtures/e2e/e2e.config.json npm run dev`. Open `http://127.0.0.1:3333` in the browser pane.
- [ ] **Step 3: Real data.**
  - Confirm that Still Unsolved (S1 · 10, plus LF 1 ready), Weird History (S1 · 10 · LF 2) and Fern (S1 · 5) all show their episodes with the correct titles.
  - For every niche, spot-check that a card's YT title, description and FB text match its `Post copy.txt` or `YouTube copy.txt`.
  - Confirm that durations show, and that a preview plays and seeks.
  - Save `docs/screenshots/e2e-overview.png`.
- [ ] **Step 4: Upload toggle round trip.**
  - Record `cat ../status.json` (or note that it's absent).
  - Toggle YouTube on `got-everything-covered/weird-history/s1/01` in the UI. Confirm `status.json` now has `"got-everything-covered/weird-history/s1/01": { "facebook": false, "updatedAt": …, "youtube": true }`.
  - Toggle it off again. Restore `status.json` to its recorded state: delete it if it was absent, and confirm with `cat`.
- [ ] **Step 5: Render the fixture**, in the Fixture Niche tab.
  - Ep01 shows Ready to render. Click Render.
  - Watch the panel go `Render NN%` → Master → Preview → Deliver, with frames `n / 90`, an ETA, and finally the loudness line within −14.6…−13.5 LUFS and ≤ −1.0 dBTP.
  - Confirm that `Content/Fixture Niche/Season 1/Ep01 - Test Tone/Ep01 - Test Tone.mp4` exists and the card is now Delivered with its LUFS meta.
  - Then click Re-render and confirm the overwrite dialog appears; press Cancel.
  - Click Re-render → confirm → Cancel mid-render. The panel shows cancelled, and the delivered MP4's mtime is unchanged.
  - Save `docs/screenshots/e2e-render-panel.png`.
  - If the fixture misses loudness acceptance, change only the `amplitude` used to make `noise.wav` and regenerate it. Never change the mastering recipe to fit the fixture.
- [ ] **Step 6: Stale detection.**
  - Render Ep01 again with overwrite confirmed.
  - During Render, kill the worker with `kill -9 $(node -p "JSON.parse(require('fs').readFileSync('../.render-status/worker.lock','utf8')).pid")`.
  - Check the panel: it shows `stale` immediately (dead PID) or within about 60 s, never a frozen percentage.
  - Kill the orphaned fixture render with `pkill -f 'fixtures/e2e/fixture-project'`. This pattern matches only the fixture.
  - After a reload the queue shows paused. Remove the item.
- [ ] **Step 7: Delete the fixture episode.**
  - On Fixture Niche Ep02 · Throwaway, click Delete. The dialog lists 3 files. Confirm.
  - Check that the folder is gone from `Content/` and present in the macOS Trash (`ls ~/.Trash | grep Throwaway`).
  - Then delete only `Script.md` from Ep01 through the TextViewer file list, and confirm only that file went.
- [ ] **Step 8: Clean up.**
  - Stop the server and run `npm run e2e:reset`.
  - Confirm `status.json` has no `fixture-niche` keys and is otherwise as recorded in Step 4.
  - **No real episode was rendered, re-rendered, trashed or overwritten.** Confirm with `ls -la` mtimes on two real delivered MP4s, compared with their values before the task.
- [ ] **Step 9: Run the full suite.** Run `npm test && npm run build`. Report the screenshots saved in `docs/screenshots/`.

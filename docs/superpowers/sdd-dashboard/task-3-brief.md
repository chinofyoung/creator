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

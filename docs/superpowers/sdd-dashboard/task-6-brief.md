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

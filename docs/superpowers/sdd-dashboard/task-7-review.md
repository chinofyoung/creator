# Task 7 review: API routes

Reviewer read the brief, global.md, the report and the diff, plus the current sources in `dashboard/lib/api/`, `dashboard/app/api/**`, `lib/paths.ts`, `lib/render/{queue,status,pipeline,worker}.ts` and `test/api.test.ts`. I ran the full suite: 17 files and 218 tests passed.

## Spec compliance: ✅

All nine routes exist. Each exports `runtime = 'nodejs'` and `dynamic = 'force-dynamic'`, and each goes through `guarded()`, so `checkRequest` runs before any work. The produced signatures match the brief: `checkRequest`, `parseRange`, `resolveEpisode`, `resolveEpisodeFile`, `trashEpisode`, `openFolderCommand` and `enqueueRender`. The route contract matches too: 400, 409, 413 and 416 are mapped, and a 416 carries `Content-Range: bytes */size`. Media is streamed with `createReadStream({start,end})` and `Readable.toWeb`. The real `trash` is imported, dynamically, only in `app/api/trash/route.ts`. Every test the brief listed is present, and the smoke test was run against the real repo with read-only routes only.

How the five earlier decisions were honored:
1. **status.json.** `StatusFileCorruptError` maps to 409 (`guard.ts:41`). The code uses `Object.prototype.hasOwnProperty.call` (`actions.ts:92`). The folder trash preflights `readStatus` (`actions.ts:48`), so a corrupt file blocks the trash and is never written.
2. **Ids.** `validateId` checks the parse and then the canonical round-trip (`files.ts:11-16`). `statusPath` also re-validates, so the unvalidated id that `renderIsRunning` reads is still safe.
3. **Trash and open.** Both resolve the target by id, from the scan or the manifest. `isInside` uses realpath on both sides (`paths.ts:30`), so an episode folder that is a symlink out of the root is rejected. The real trash is called with `glob:false`, spawn gets an argument array, and a failed `removeStatus` surfaces as `TrashFollowUpError`, which the route returns as 500 `{error, trashed}`.
4. **Hot poll.** `GET /api/renders` calls `rendersView` only. The sync `ps` probe runs only when the pid is alive and the heartbeat is more than 60 s stale, and its result is cached for 30 s (`queue.ts:312-338`). That satisfies "not on every hot poll". Concern (c) is accepted and raises no finding.
5. **Cancel during delivering** returns 409 with "Finishing delivery, can't cancel" and does not call `requestCancel` (`actions.ts:118-120`). This is tested.

## Task quality: Approved

## Security assessment (no Critical or Important issues found)

- **Host and Origin.** Host is checked on every method, lowercased, and matched exactly against `127.0.0.1:3333` or `localhost:3333`. A rebinding attacker's `Host: evil.com:3333` gets 403, and the smoke test confirmed this against the real server. Any method other than GET or HEAD needs an exact `http://<allowed>` Origin. Browsers always send Origin on cross-origin POSTs, so cross-site form, text/plain and fetch POSTs are blocked. No CORS headers are emitted anywhere.
- **Cross-site GET embedding.** `/api/text` sends `text/plain` with `nosniff`, `/api/library` returns JSON, and `/api/media` sends `nosniff`. Cross-origin pages cannot read any of them, and none of the GETs has a side effect.
- **Traversal.** `name` must equal its basename. It is also checked for `\`, NUL, a leading dot, junk names and the extension allowlist. After that, realpath containment is checked against the realpath of the episode folder, and the result must be a regular file. Symlinks are refused outright for single-file trash.
- **Method handling.** Next returns 405 for methods that aren't exported. See ⚠️ below for the auto-implemented HEAD and OPTIONS.

## Findings

### Minor

**M1. Malformed and multi-range headers return 416 (concern e). `lib/api/range.ts:10-11`**
- **Scenario:** a download manager or a non-browser player sends `Range: bytes=0-1,5-6`, or a slightly off-syntax header, and gets 416 instead of the file. RFC 9110 lets a server ignore a Range header it can't or won't satisfy as written, and serving 200 is the more interoperable choice. Browsers' `<video>` requests send single ranges, so the dashboard UI itself is not affected.
- **Fix:** return `null` (serve the whole file with 200) when the syntax is invalid or there are several ranges. Keep `'unsatisfiable'` for a well-formed range that starts past EOF, for `bytes=-0`, and for an empty file. Update the two test expectations.

**M2. A folder trash leaves a waiting queue item behind (concern d). `lib/api/actions.ts:38,45-59`**
- **Scenario:** an episode is queued behind another render, and the user trashes its folder. The refusal applies only to `running`, so the trash goes ahead, which is spec-compliant. When the worker later claims the item, the delivered folder is missing (rule 10), and the panel shows a **failed** render for an episode the user deliberately deleted.
- **Fix:** on the folder path, after a successful trash, best-effort call `removeQueued(ctx.root, id)` and ignore a false result. Alternatively, refuse while the item is queued and tell the user to remove it from the queue first.

**M3. A cancel that races into `delivering` returns `{ok:true}` (concern a). `lib/api/actions.ts:118-125`**
- **Scenario:** the status reads `previewing` at the check. The worker then enters `deliver`, and `requestCancel` sets the flag. `childPid` is null during delivery, so nothing is killed. The pipeline adds the warning "Cancel arrived while finishing delivery…" (`pipeline.ts:253-255`), so nothing is corrupted or lost. The only harm is that the HTTP reply says ok while the episode is still delivered.
- **Fix (optional):** after `requestCancel`, re-read the status file. If it is now `delivering`, return the same 409 message. Otherwise accept the behavior as it is.

**M4. A folder trash has no depth or shape guard. `lib/api/files.ts:38,53` and `lib/api/actions.ts:45-49`**
- **Scenario:** a manifest entry's `deliveredFolder` is hand-edited or mistyped to a season folder, for example `output/Got Everything Covered/Still Unsolved/Season 1`, and the scan doesn't find the episode. The manifest fallback resolves to that folder. It is strictly inside the niche root, so `trashEpisode` moves the **whole season** to the Trash. It is recoverable from the Trash, but the user won't expect it. The real manifests are clean today (25 entries, all unique episode folders).
- **Fix:** before a folder trash, require the folder to be at least two levels below the niche root, or require that it contains no sub-folder that scans as an episode. For the manifest fallback, you could also require that `path.basename` matches the episode-folder naming pattern.

**M5. `resolveEpisodeFile` returns the link path, not the checked realpath. `lib/api/files.ts:68-78`**
- **Scenario:** a symlink inside the folder is swapped between the realpath check and `createReadStream` or `readFile`. That is a TOCTOU window. It is negligible for a single-user local tool, and the implementer noted it.
- **Fix:** return `real`, the path that was verified. Keep the `lstat` check in the trash path, which needs the link path to refuse symlinks.

**M6. The route test can start a real worker if the fixture changes. `test/api.test.ts:353-366`**
- **Scenario:** `POST /api/renders {id: ID}` returns 409 only because the fixture's delivered MP4 exists. If the fixture loses that file, the call enqueues, and the route calls the real `ensureWorker`, which spawns a detached `tsx scripts/worker.ts` against the temp root. Nothing would catch it, and it outlives the test run. Separately, `getCtx()` memoizes on first use, so any earlier `getCtx()` call in that file, before `CREATOR_ROOT` is set, would point the route tests at the real repo.
- **Fix:** assert that the delivered file exists before the POST, or stub `@/lib/render/worker` with `vi.mock`. Also assert that `getCtx().root === rroot` in `beforeAll`, after setting the env.

**M7. `readJson` buffers the whole body before checking its size. `lib/api/guard.ts:60-62`**
- **Scenario:** a large POST from a local process is read fully into memory before it is rejected. The Host and Origin gate means a browser can't do this cross-site. The check also measures characters, not bytes.
- **Fix:** check the `content-length` header first, or read the body stream with a byte cap. This is low priority.

**M8. `next dev` regenerates `dashboard/AGENTS.md` (concern b).**
- **Scenario:** a stray generated file appears on each dev start. Writes under `dashboard/` are allowed by the global constraints, so this is housekeeping, not a defect. `next.config.ts` already sets `experimental.agentUpgrade: false`, which evidently doesn't suppress it.
- **Fix:** find the right Next 16 option and set it, or add `AGENTS.md` to `dashboard/.gitignore` and leave it alone.

## ⚠️ Cannot verify from diff

- **HEAD and OPTIONS.** No route exports `HEAD` or `OPTIONS`, and Next normally auto-implements them: HEAD by running GET, OPTIONS with an `Allow` header. A `HEAD /api/media` would therefore open a read stream whose body Next discards. The guard still runs, because HEAD goes through GET. I couldn't confirm Next 16.5's exact behavior, because `next` isn't under `dashboard/node_modules` and appears to be hoisted elsewhere.
- **Browser seeking on a 900 MB longform MP4.** Correctness is covered by unit tests and curl, but real `<video>` seeking is Task 8.
- **Windows and Linux open behavior** (`explorer` exiting with code 1, `xdg-open`) is tested only through the injected spawn.
- **Real `trash` package behavior** on folders with `glob:false` was not exercised, by design.

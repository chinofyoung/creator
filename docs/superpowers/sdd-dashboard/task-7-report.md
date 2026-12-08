# Task 7 report: API routes

## Files
- `dashboard/lib/api/guard.ts` (checkRequest, BadRequest/Conflict/TooLarge, json, errorResponse, `guarded`, readJson)
- `dashboard/lib/api/range.ts` (parseRange)
- `dashboard/lib/api/files.ts` (validateId, locateEpisode, resolveEpisode, resolveEpisodeFile)
- `dashboard/lib/api/actions.ts` (trashEpisode, openFolderCommand, openEpisodeFolder, enqueueRender, cancelRender)
- `dashboard/app/api/**/route.ts` (all `runtime='nodejs'`, `dynamic='force-dynamic'`)
- `dashboard/test/api.test.ts` (27 tests)

## Routes
| Route | Behaviour |
|---|---|
| GET /api/library | `buildLibrary(getCtx())`; errors 500 |
| POST /api/upload | `{id,platform,value}`; id canonical + must exist (scan or manifest); `setUploaded`; corrupt status.json gives 409, file untouched |
| GET /api/text | `.md/.txt` only, 1 MB cap (413), text/plain utf-8, nosniff |
| GET /api/media | `.mp4/.png`; 200 / 206 / 416 with `Content-Range: bytes */size`; `createReadStream({start,end})` through `Readable.toWeb` |
| POST /api/open | id resolved from library/manifest; detached spawn with argv array (open / explorer / xdg-open) |
| POST /api/trash | `confirm:true` required (400); real `trash` loaded lazily in the route only; 409 while rendering |
| GET /api/renders | `rendersView` |
| POST /api/renders | 400 unknown or not renderable; 409 `{needsConfirm,deliveredFile,uploaded}`; else enqueue, `ensureWorker`, `{queued,position}` |
| POST /api/renders/cancel | queued: removed; running: `requestCancel`; delivering: 409 "Finishing delivery, can't cancel"; nothing: 404 |
| POST /api/renders/resume | `{started}` from `ensureWorker` |

Every handler goes through `guarded()`, which runs `checkRequest` (Host always; Origin on non-GET/HEAD) before any work.

## Review decisions applied
1. status.json reads: no `.hasOwnProperty` on read results (used `Object.prototype.hasOwnProperty.call`). `StatusFileCorruptError` maps to 409 "status.json is corrupt: ...", other errors 500. Never written on corrupt.
2. `validateId` = `parseEpisodeId` plus round-trip through `episodeId` (rejects `s01`, `001`, traversal).
3. Trash/open resolve the folder by id (library scan, falling back to manifest `deliveredFolder`), then require `stat` dir plus `isInside(contentRoot)`. A single file must be a plain basename, not dotted/junk, and its realpath must stay inside the episode folder; symlinks are refused for trash. Folder trash preflights `readStatus` so a corrupt status.json blocks the trash. After trashing, `removeStatus` failure throws `TrashFollowUpError`; the route returns 500 with `{error, trashed}` so the trash result is never silently lost.
4. Liveness probes: `GET /api/renders` calls only `rendersView` (isAlive plus the 30 s identity cache inside `lockHolderAlive`); the route adds nothing. The stale-heartbeat `processIdentity` path (sync `ps`) can run at most once per 30 s there. `/api/library` uses `renderOverlay`, which makes no liveness call. `cancel`/`trash` use plain `isAlive` only. `ensureWorker` (which does the full probe) runs only on POST renders and resume.
5. Cancel while `delivering` returns 409 and does not call `requestCancel`, so no flag is set and no kill is sent (tested).
6. Paths and slugs come from config (`got-everything-covered/*`, `output/Got Everything Covered/...`).

## Tests
`npx vitest run` (full suite): Test Files 17 passed, Tests 218 passed (27 new in api.test.ts). `tsc --noEmit` clean.
New tests cover: parseRange (open-ended, suffix, clamp, 416 forms, multi-range, empty file); checkRequest; validateId; resolveEpisode (traversal, unknown, symlinked folder out of the root); resolveEpisodeFile (traversal, absolute, dot-files, symlink escape, extension); trashEpisode folder/file/symlink/refuse-while-running/corrupt status/failed status write; openFolderCommand and spawn injection; enqueueRender (needsConfirm with uploaded flags, not renderable, corrupt status); cancelRender (queued, running, delivering, 404, stale); route handlers against a temp repo (media 200/206/open-ended/suffix/416 with real byte slices, 403 on bad Host or Origin for all routes, trash without confirm gives 400 and folder intact, upload 400/409, library, renders). All use `CREATOR_ROOT` temp copies of `fixtures/repo`, with injected trash/spawn; the real trash, open and worker were never invoked.

## Curl smoke (real repo, `npm run dev`, then stopped)
- `GET /api/library` (Host 127.0.0.1:3333): `{"niches":[{"slug":"still-unsolved",...` OK
- `POST /api/upload -d '{}'`: 403
- `-r 0-99` media Ep01 (62,261,424 bytes): 206
- suffix `-r -100`: 206, `content-range: bytes 62261324-62261423/62261424`
- `-r 99999999999-`: 416; `Range: bytes=zz`: 416
- Host `evil.com`: 403
- `GET /api/text` Script.md: 200; `name=../status.json`: 400
- `GET /api/renders`: 200 in 0.056 s, `{"workerAlive":false,"paused":false,"queue":[],"statuses":[]}`
- Trash, open and render routes were not hit against the real repo. No `.render-status/` was created.

## Deviations / notes
- 404 for a missing media file is 400 (as the brief: "400" for invalid/missing).
- `parseRange` returns `'unsatisfiable'` for malformed and multi-range headers (the brief asked for 416 on invalid); non-`bytes` units return null (ignored).
- `upload` requires the id to exist in the scan or manifest, to keep junk keys out of status.json.
- Trash is refused only for a running render (queue state running, or a live active status), not for a merely waiting item.
- A cancel that races into `delivering` between the check and `requestCancel` is handled by the worker (no cancel point once delivery begins), but the HTTP response would be `{ok:true}`. Narrow window, noted.
- `next dev` auto-generated `dashboard/AGENTS.md`; I deleted it. It will reappear on the next dev start unless `agentRules:false` is set in next.config (not changed).
- A `Content-Length: 0` 200 is returned for an empty media file.

## Self-review
- Every route is guarded first; mutating routes need Origin. No client path reaches fs: only id plus basename.
- Ranges stream from disk; whole file is never buffered; client abort destroys the read stream via `Readable.toWeb`.
- Residual: TOCTOU between realpath check and open for media (local single-user tool); trash of a folder that is itself a symlink inside the root trashes the link, not the target.
- Not browser-tested (Task 8 is the UI).

## Fix round 1
1. Media abort: replaced `Readable.toWeb(createReadStream(...))` with `streamFile(abs,start,end,open?)` in `lib/api/actions.ts`, a hand-built pull-based `ReadableStream`. Close is guarded (`done` flag, try/catch around close/enqueue), `cancel()` destroys the node stream, and node `error`/`end`/`close` finish the body quietly. `app/api/media/route.ts` now calls it. New test `streamFile` reads one chunk, cancels, asserts the node stream is `destroyed`, a missing file closes the body without throwing, a complete ranged read yields 100 bytes, and no `uncaughtException`/`unhandledRejection` fired (listeners hooked).
2. Turbopack warning: the dynamic `spawn(cmd, ...)` in `openEpisodeFolder` now has a `/* turbopackIgnore: true */` comment on the command argument. `npm run build` compiles with no "Dynamic filesystem access" warning; behavior is unchanged.
Results: `tsc --noEmit` clean; full suite 18 files / 230 tests pass; `npm run build` succeeds. The auto-generated `dashboard/AGENTS.md` was removed again.

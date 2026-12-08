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

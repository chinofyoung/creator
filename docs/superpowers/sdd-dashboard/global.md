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


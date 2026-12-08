# Creator Dashboard — Design

Date: 2026-12-08 · Status: draft for approval

## Intent

The user makes Shorts and longform videos for several series (called "niches") from one repo, `~/Code/creator`. The repo is moving there from `~/Desktop/Creator`. It is a public GitHub repo that syncs between a Mac and a Windows PC.

They want a local dashboard they can start with one dev-server command while they work. It should show every niche, its seasons and episodes, and each episode's title and description, so they can see where each video stands.

They also want to manage episodes from it:
- mark an episode as uploaded to YouTube and to Facebook;
- delete episodes and their files.

## Goals

- One command, `npm run dev` in `dashboard/`, opens the dashboard on localhost.
- **Overview:** each niche, with the current season (the highest-numbered one) selected by default and other seasons and Longform selectable.
- **Episode list:** for each episode, show:
  - number and title;
  - the video's duration;
  - its status;
  - the YouTube title and description;
  - the Facebook post text;
  - an inline video preview.
- **Upload tracking:** per episode, separate YouTube and Facebook "uploaded" toggles, saved to a file in the repo so they sync between machines through Git.
- **Management:**
  - Open the episode folder in Finder or Explorer.
  - View Script.md and the post copy.
  - Copy the YouTube title, YouTube description or Facebook text to the clipboard with one click. This helps when uploading.
  - Delete an episode folder, or a single file in it, by moving it to the OS Trash after a confirmation.
- **In-production view:** episodes that are being built but not yet delivered, shown with their latest progress note from the production ledger.
- Works the same on macOS and Windows.
- **Render button:** the workflow is that Claude prepares each episode (script, voice-over, art, composition, timeline), and the user clicks Render on that episode in the dashboard.
  - One click runs the whole delivery pipeline for that episode:
    1. render the video;
    2. master loudness (two-pass loudnorm to −14 LUFS, then the limiter, checking true peak ≤ −1.0 dBTP);
    3. make the 720 px phone preview;
    4. copy the MP4 into its delivered episode folder.
  - Each step shows in the progress panel, and the loudness numbers are shown at the end.
  - **Ready to render:** an episode is renderable when its composition is registered in the project and its timeline exists. The builder decides how to detect that, for example a per-project render manifest that Claude updates when an episode is prepared.
  - **One render at a time:** renders go into a queue and run one at a time, so the machine isn't overloaded. Queued items can be removed, and a running render can be cancelled. Cancelling kills the process tree and leaves the delivered file untouched.
  - **Overwrite guard:** if a delivered MP4 already exists, the dashboard asks before replacing it. If that episode is marked uploaded on YouTube or Facebook, it warns more strongly, because replacing it won't update what's already online.
  - The same pipeline can also be run from the terminal, such as `npm run deliver -- <episode-id>`, so Claude or the user can use it without the UI.
- **Rendering progress:** a live panel and a per-episode badge for renders in progress. It shows the percentage of frames rendered, the frames done out of the total, the elapsed time and an estimate of time left. A render that crashes or is killed shows as failed or stale, not stuck at 63%.

## Rendering progress: how

- The dashboard can only report on renders that tell it something. Renders today are run from the terminal by people or agents through each project's `render:*` npm scripts, using the Remotion CLI.
- **Pipeline script:** add one shared Node script, such as `tools/deliver.mjs`, that runs the render-to-delivery pipeline above. The dashboard's Render button spawns it, and the `render:*` npm scripts can call it as well.
  - Each project's existing mastering commands are recorded in `<project>/docs/superpowers/sdd-epNN/render-report.md`. The script must reproduce that mastering exactly:
    - loudnorm pass 2 going dynamic triggers a retarget to I=−13.0;
    - the limiter defaults to 0.8 and steps down until true peak is ≤ −1.0 dBTP;
    - acceptance is −14.6 to −13.5 LUFS.
  - It needs ffmpeg and ffprobe on PATH, on both macOS and Windows.
  - It runs the render through `@remotion/renderer` (`renderMedia` with `onProgress`), or wraps the CLI and parses its progress output. The builder's choice: prefer `renderMedia`.
  - The wrapper writes `.render-status/<episode-id>.json` at the repo root. This folder is git-ignored. Each file holds: status (`rendering`/`encoding`/`done`/`failed`), frames rendered, total frames, start time, last update, output path and PID.
  - The wrapper updates the file at most twice a second.
- **Dashboard polling:** the dashboard reads `.render-status/` about every second while any render is active.
  - A status file whose PID is no longer alive, or whose last update is more than about 60 s old, is shown as stale or failed.
  - Finished entries remain visible for a while, then fade from the panel.
- **Same arguments:** the wrapper takes the same arguments the current scripts pass, such as composition id and output path. Existing render commands keep working unchanged, so the two-pass loudness mastering after rendering stays a separate step.
- **Not covered:** renders started some other way, without the wrapper, such as a raw `npx remotion render`. Those don't show progress. Optionally, as the builder's choice, the dashboard can also spot running `remotion render` processes. It would show them as "rendering, progress unknown", which at least makes CPU competition visible, like today's competing renders.

## Non-goals (v1)

- Uploading to YouTube or Facebook, or reading their APIs. Upload status is manual.
- Editing scripts or post copy in the dashboard. It is view and copy only.
- Creating episodes, writing scripts or generating voice-over from the dashboard. Claude prepares episodes in the projects, and the dashboard only renders what is ready.
- Accounts or auth, and any access beyond localhost.
- n8n. The user sets that up separately.

## Anti-goals

- Never permanently delete anything. Deletion always goes to the OS Trash or Recycle Bin.
- Never write outside the configured content folders, apart from `status.json`.
- No absolute paths in code or config. Everything resolves from the repo root, so it works on both machines.
- Don't make the user maintain metadata by hand. Everything except the upload flags comes from files that already exist.

## What exists today: the data sources

Paths below are relative to the repo root after the move.

**Delivered episodes**, one folder per episode:
- `output/<Series>/Season N/EpNN - <Title>/`. Series currently present:
  - `Still Unsolved`: S1, Ep01–10.
  - `Weird History`: S1, Ep01–10.
- `output/Got Everything Covered/Weird History/Longform/NN - <Title>/`.
- `output/Got Everything Covered/Fern/Season 1/EpNN - <Title>/`. This is an older series with its own top-level folder, Ep01–05.
- `output/Got Everything Covered/Channel Art/` is not a series. Ignore it.

**Inside a Shorts episode folder:**
- `EpNN - <Title>.mp4` (some folders may name the MP4 differently, so take any `.mp4`);
- `Script.md`;
- `Post copy.txt`.

**Inside a longform folder:**
- `<Title>.mp4`;
- `Script.md`;
- `Thumbnail.png`;
- `YouTube copy.txt`.

**Post copy format**, observed in Still Unsolved Ep07. The builder must check every series and tolerate variations, showing raw text if parsing fails.

```
EP07 - AMELIA EARHART

=== YOUTUBE SHORTS ===

Title:
<one line>

Description:
<paragraph>

<hashtags line>

=== FACEBOOK REELS ===

Post text:
<paragraph>

<hashtags line>
```

**Production ledgers**, which are the in-production source:
- Location: `<project>/docs/superpowers/sdd-epNN/progress.md` and `sdd-lfNN/progress.md`.
- Projects and the series they belong to:
  - `got-everything-covered/still-unsolved` is Still Unsolved;
  - `got-everything-covered/weird-history` is Weird History;
  - `got-everything-covered/fern` is Fern.
- Ledgers are free-text, append-only logs. A delivered episode contains "EPISODE DELIVERED".
- Weird History's Ep01 ledger is `sdd/`, not `sdd-ep01/`.

## Approaches considered

1. **Next.js app in `dashboard/` (chosen by the user).**
   - One process.
   - Server code reads the filesystem, streams video, writes `status.json` and moves files to the Trash.
   - Uses the React the video projects already use.
2. **Vite + React with a separate small Node server.** Lighter, but it means two processes to wire up and run, for no gain here.
3. **A single Node script that serves plain HTML.** The smallest option, but it becomes unwieldy once playback, filtering and toggles are added.

## Decided parts of the how

- **App:** Next.js (App Router, TypeScript) in `dashboard/`, as part of the repo's shared npm workspace.
  - Dev server on a fixed port: 3333, my call, chosen to avoid Remotion's 3000 range.
  - Bound to localhost only.
- **Config:** `dashboard/creator.config.ts` lists niches. Each entry has:
  - a display name;
  - its content folder, such as `output/Got Everything Covered/Still Unsolved`;
  - an optional production project folder, such as `got-everything-covered/still-unsolved`.

  A new niche is one config entry.
- **Episode identity:** a stable id of `<niche>/<season or "longform">/<episode number>`.
  - Example: `still-unsolved/s1/07`.
  - `status.json` keys on this id, so renaming a title doesn't lose upload flags.
- **Status per episode**, derived in this order:
  - **In production:** a ledger exists for that number without "EPISODE DELIVERED", and no delivered MP4 exists.
  - **Delivered:** the MP4 exists in the delivered folder.
  - **Uploaded YT / Uploaded FB:** set by the user's toggles.
- **`status.json`** sits at the repo root and is committed. It holds only upload booleans and a timestamp per id. The repo is public, which the user accepted.
- **Delete:**
  - Uses the `trash` npm package, which is cross-platform. My call.
  - Behind a confirm dialog that names exactly what goes.
  - Allowed only for paths inside the configured content folders.
  - Deleting an episode also removes its entry from `status.json`.
- **Video:** an API route streams the MP4 with HTTP Range support, so the in-page player can seek.
- **Open folder:** uses `open` on macOS and `explorer` on Windows, called with argument arrays and no shell string.

## Left to the builder

- Visual design: a clean, compact layout that is readable at a glance. A dark theme suits video work. Use the frontend-design skill.
- The parsing details for post copy variants across the three series, with a raw-text fallback.
- How much of the ledger to show, such as the last meaningful line, and how to spot "the latest task".
- Sorting and filtering, for example by "not yet uploaded".
- Test approach: unit tests for parsing and status derivation against fixture folders. Never point tests at the real content folders.

## Builder-check calls

The dashboard-only packaging in the "Decided parts of the how" section above was settled before the repo move and its shared npm workspace. If the move hasn't happened when building starts, build `dashboard/` against the current folder layout. It finds content through config, relative to the repo root.

## Calls made after the builder check

These are Claude's calls. The user can override any of them.

1. **Episode manifest per project.** This resolves season mapping, render ids and in-production titles.
   - Each production project gets a `episodes.manifest.json`, which Claude updates whenever it prepares an episode.
   - One entry per episode:
     - `id` (`<niche>/<s1|longform>/<NN>`);
     - `niche`;
     - `season` (a number, or `"longform"`);
     - `number`;
     - `title`;
     - `composition` (the Remotion composition id);
     - `rawOutput`;
     - `deliveredFolder` (relative to the repo root);
     - `ledger` (path to `progress.md`, optional);
     - mastering overrides (an optional starting limiter value).
   - **The manifest is the source of truth for production and render.** An episode is "ready to render" when it has a manifest entry and its composition exists.
   - **Delivered-folder scanning still finds episodes that have no manifest entry.** Those episodes show as delivered, without a Render button.
   - **The pipeline script takes the manifest id.** For example: `npm run deliver -- still-unsolved/s1/07`. The id is also the `.render-status` file name, so niches never collide.
   - **The first build backfills manifests** for every existing episode across the three projects (Still Unsolved S1, plus LF01 in `got-everything-covered/still-unsolved` if it maps to a niche; Weird History S1, LF01 and LF02; Fern S1). The builder works out each entry from `Root.tsx`, the render scripts and the delivered folders.
   - **Ledger naming from now on:** `sdd-sN-epNN` for season 2 and later. The old `sdd-epNN` means season 1. The manifest's `ledger` field makes this explicit anyway.
2. **Niches.**
   - The config lists exactly three: Still Unsolved, Weird History and Fern.
   - Each content folder is the series root. Inside it, seasons (`Season N`) and `Longform` are found by scanning, and every other folder (`Channel Art`, `Cast and Voices`) is ignored.
   - Fern's post copy is parsed using the same rules, falling back to raw text.
3. **Longform.**
   - Post copy comes from `YouTube copy.txt`, shown raw if parsing fails.
   - Both the YouTube and the Facebook toggles are shown for longform too.
4. **Several MP4s in one folder:** use the newest one by modified time, and show a small warning listing the others.
5. **Order of work.** The move to `~/Code/creator` and the shared npm workspace are done first. All projects already use Remotion 4.0.548, so `@remotion/renderer` pins to that version. The dashboard is built in the new location.
6. **Mastering recipe.**
   - The spec's rules apply to every Shorts series: two-pass loudnorm at I=−14, a retarget to I=−13.0 if pass 2 goes dynamic, then alimiter starting at 0.8 and stepping down until true peak is ≤ −1.0 dBTP, accepting −14.6 to −13.5 LUFS.
   - The `-t` trim equals the composition duration (frames ÷ fps).
   - For longform, the builder reads how LF01 and LF02 were mastered (`got-everything-covered/weird-history/docs/superpowers/sdd-lf01` and `sdd-lf02`) and records it as a manifest override if it differs.
   - If an episode misses acceptance after the limiter steps run out, the pipeline stops before delivery and reports failure. It never delivers an out-of-spec file.
7. **Who writes what.**
   - When preparing an episode, Claude creates the delivered folder `EpNN - <Title>` with `Script.md` and `Post copy.txt`.
   - The pipeline writes only:
     - the mastered MP4 into that folder;
     - the phone preview into the project's `out/`;
     - its `.render-status` files;
     - one appended ledger line, `EPISODE DELIVERED (dashboard) — <LUFS> LUFS, <dBTP> dBTP`, when a ledger exists.
8. **Statuses.**
   - The statuses are: In production, Ready to render, Rendering or Queued, Delivered, Uploaded YT, and Uploaded FB.
   - An episode is "Ready to render" when it has a manifest entry with an existing composition and no delivered MP4.
   - Ledgers without a manifest entry don't affect status.
9. **Queue.**
   - The queue is file-backed (`.render-status/queue.json`).
   - A detached worker process runs the jobs one at a time, so a dev-server reload doesn't kill a render.
   - `npm run deliver` from the terminal goes through the same queue and lock.
   - Cancel kills the whole process tree, using `taskkill /T /F` on Windows.
   - After a restart, unfinished queue items show as paused until the user resumes them. Nothing starts automatically.
10. **Overwrite.** When a delivered MP4 is replaced, the old one goes to the Trash first.

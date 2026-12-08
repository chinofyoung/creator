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

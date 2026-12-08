diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/lib/library.ts dashboard/lib/library.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/lib/library.ts	2026-12-08 18:34:49
+++ dashboard/lib/library.ts	2026-12-08 18:37:55
@@ -54,20 +54,35 @@
   status: StatusFile,
   overlay: RenderOverlay,
   probe: (abs: string) => Promise<number | null>,
+  warnings: string[],
 ): Promise<Episode> {
   const id = episodeId(niche.slug, season, number);
-  const renderable = entry ? await isRenderable(ctx, niche, entry) : false;
+  let renderable = false;
+  if (entry) {
+    try {
+      renderable = await isRenderable(ctx, niche, entry);
+    } catch (err) {
+      warnings.push(`${id}: could not check renderability (${(err as Error).message})`);
+    }
+  }
   let video: Episode['video'] = null;
   if (scanned?.video) {
-    video = {
-      ...scanned.video,
-      durationSec: await probe(path.join(scanned.folderAbs, scanned.video.name)),
-    };
+    let durationSec: number | null = null;
+    try {
+      durationSec = await probe(path.join(scanned.folderAbs, scanned.video.name));
+    } catch (err) {
+      warnings.push(`${id}: could not read video duration (${(err as Error).message})`);
+    }
+    video = { ...scanned.video, durationSec };
   }
   let copy: Episode['copy'] = null;
   if (scanned?.copyFile) {
-    const t = await readText(path.join(scanned.folderAbs, scanned.copyFile));
-    if (t !== null) copy = parsePostCopy(t);
+    try {
+      const t = await readText(path.join(scanned.folderAbs, scanned.copyFile));
+      if (t !== null) copy = parsePostCopy(t);
+    } catch (err) {
+      warnings.push(`${id}: could not parse copy (${(err as Error).message})`);
+    }
   }
   let ledgerNote: string | null = null;
   if (entry?.ledger && niche.project) {
@@ -100,6 +115,52 @@
   };
 }
 
+function fallbackEpisode(
+  niche: NicheConfig,
+  season: number | 'longform',
+  number: number,
+  scanned: ScannedEpisode | undefined,
+  entry: ManifestEntry | undefined,
+): Episode {
+  return {
+    id: episodeId(niche.slug, season, number),
+    niche: niche.slug,
+    season: seasonKey(season),
+    number,
+    title: entry?.title ?? scanned?.title ?? '',
+    folder: scanned?.folder ?? null,
+    files: scanned?.files ?? [],
+    video: null,
+    otherVideos: [],
+    copy: null,
+    copyFile: null,
+    scriptFile: null,
+    thumbnail: null,
+    status: 'in-production',
+    uploaded: { youtube: false, facebook: false },
+    manifest: entry ?? null,
+    renderable: false,
+    ledgerNote: null,
+    loudness: null,
+  };
+}
+
+/** Runs at most `n` tasks at once. */
+function limiter(n: number) {
+  let active = 0;
+  const waiting: (() => void)[] = [];
+  return async <T>(fn: () => Promise<T>): Promise<T> => {
+    if (active >= n) await new Promise<void>((r) => waiting.push(r));
+    active++;
+    try {
+      return await fn();
+    } finally {
+      active--;
+      waiting.shift()?.();
+    }
+  };
+}
+
 async function buildNiche(
   ctx: Ctx,
   niche: NicheConfig,
@@ -129,11 +190,21 @@
     const nums = new Set<number>();
     for (const e of scan.episodes) if (e.season === season) nums.add(e.number);
     for (const e of man.entries) if (e.season === season) nums.add(e.number);
-    const episodes: Episode[] = [];
-    for (const n of [...nums].sort((a, b) => a - b)) {
-      const id = episodeId(niche.slug, season, n);
-      episodes.push(await buildEpisode(ctx, niche, season, n, folderById.get(id), entryById.get(id), status, overlay, probe));
-    }
+    const episodes: Episode[] = await Promise.all(
+      [...nums]
+        .sort((a, b) => a - b)
+        .map(async (n) => {
+          const id = episodeId(niche.slug, season, n);
+          const scanned = folderById.get(id);
+          const entry = entryById.get(id);
+          try {
+            return await buildEpisode(ctx, niche, season, n, scanned, entry, status, overlay, probe, warnings);
+          } catch (err) {
+            warnings.push(`${id}: episode could not be fully loaded (${(err as Error).message})`);
+            return fallbackEpisode(niche, season, n, scanned, entry);
+          }
+        }),
+    );
     views.push({ key: seasonKey(season), label: season === 'longform' ? 'Longform' : `Season ${season}`, episodes });
   }
 
@@ -154,9 +225,18 @@
 
 export async function buildLibrary(
   ctx: Ctx,
-  deps: { probe?: (abs: string) => Promise<number | null>; renders?: RenderOverlay } = {},
+  deps: { probe?: (abs: string) => Promise<number | null>; renders?: RenderOverlay; probeTimeoutMs?: number } = {},
 ): Promise<Library> {
-  const probe = deps.probe ?? probeDuration;
+  const rawProbe = deps.probe ?? probeDuration;
+  const limit = limiter(4);
+  const timeoutMs = deps.probeTimeoutMs ?? 8000;
+  // Bounded concurrency plus an overall per-file cap, so one hung probe cannot stall the page.
+  const probe = (abs: string) =>
+    limit(() => {
+      let timer: ReturnType<typeof setTimeout>;
+      const timeout = new Promise<null>((r) => (timer = setTimeout(() => r(null), timeoutMs)));
+      return Promise.race([rawProbe(abs), timeout]).finally(() => clearTimeout(timer));
+    });
   const overlay = deps.renders ?? {};
   const warnings: string[] = [];
   let status: StatusFile = {};
@@ -167,7 +247,12 @@
   }
   const niches: NicheView[] = [];
   for (const niche of ctx.config.niches) {
-    niches.push(await buildNiche(ctx, niche, status, overlay, probe, warnings));
+    try {
+      niches.push(await buildNiche(ctx, niche, status, overlay, probe, warnings));
+    } catch (err) {
+      warnings.push(`${niche.slug}: niche could not be loaded (${(err as Error).message})`);
+      niches.push({ slug: niche.slug, name: niche.name, channel: niche.channel, tagline: niche.tagline, glyph: niche.glyph, seasons: [], defaultSeason: null });
+    }
   }
   return { niches, warnings, generatedAt: new Date().toISOString() };
 }
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/lib/probe.ts dashboard/lib/probe.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/lib/probe.ts	2026-12-08 18:34:49
+++ dashboard/lib/probe.ts	2026-12-08 18:37:26
@@ -1,24 +1,15 @@
 import { execFile } from 'node:child_process';
 import fs from 'node:fs/promises';
 
-const cache = new Map<string, number | null>();
+export type FfprobeRunner = (abs: string, timeoutMs: number) => Promise<number | null>;
 
-/** Video duration in seconds via ffprobe; null on any error (including ffprobe missing). */
-export async function probeDuration(abs: string): Promise<number | null> {
-  let key: string;
-  try {
-    const st = await fs.stat(abs);
-    key = `${abs}:${st.mtimeMs}:${st.size}`;
-  } catch {
-    return null;
-  }
-  if (cache.has(key)) return cache.get(key)!;
-  const result = await new Promise<number | null>((resolve) => {
+const defaultRunner: FfprobeRunner = (abs, timeoutMs) =>
+  new Promise((resolve) => {
     try {
       execFile(
         'ffprobe',
         ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', abs],
-        { timeout: 15000 },
+        { timeout: timeoutMs },
         (err, stdout) => {
           if (err) return resolve(null);
           const n = parseFloat(String(stdout).trim());
@@ -29,6 +20,38 @@
       resolve(null);
     }
   });
-  cache.set(key, result);
-  return result;
+
+/**
+ * Builds a prober: results cached by path:mtimeMs:size, in-flight probes of the same file shared,
+ * failures and timeouts (null) are never cached so a later call retries.
+ */
+export function makeProbe(run: FfprobeRunner = defaultRunner, timeoutMs = 5000) {
+  const cache = new Map<string, number>();
+  const inflight = new Map<string, Promise<number | null>>();
+  return async function probe(abs: string): Promise<number | null> {
+    let key: string;
+    try {
+      const st = await fs.stat(abs);
+      key = `${abs}:${st.mtimeMs}:${st.size}`;
+    } catch {
+      return null;
+    }
+    const hit = cache.get(key);
+    if (hit !== undefined) return hit;
+    let p = inflight.get(key);
+    if (!p) {
+      p = run(abs, timeoutMs)
+        .catch(() => null)
+        .then((r) => {
+          if (r !== null) cache.set(key, r);
+          return r;
+        })
+        .finally(() => inflight.delete(key));
+      inflight.set(key, p);
+    }
+    return p;
+  };
 }
+
+/** Video duration in seconds via ffprobe; null on any error (including ffprobe missing). */
+export const probeDuration = makeProbe();
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/lib/scan.ts dashboard/lib/scan.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/lib/scan.ts	2026-12-08 18:34:49
+++ dashboard/lib/scan.ts	2026-12-08 18:37:26
@@ -25,7 +25,8 @@
 }
 
 export function isJunk(name: string): boolean {
-  return name.startsWith('.') || name.toLowerCase() === 'thumbs.db';
+  const l = name.toLowerCase();
+  return name.startsWith('.') || l === 'thumbs.db' || l === 'desktop.ini';
 }
 
 async function listDirs(abs: string): Promise<string[]> {
@@ -70,7 +71,7 @@
     }
     if (!st.isFile()) continue;
     files.push(name);
-    if (/\.mp4$/i.test(name)) videos.push({ name, sizeBytes: st.size, mtimeMs: st.mtimeMs });
+    if (/\.mp4$/i.test(name) && st.size > 0) videos.push({ name, sizeBytes: st.size, mtimeMs: st.mtimeMs });
   }
   videos.sort((a, b) => b.mtimeMs - a.mtimeMs || a.name.localeCompare(b.name));
   const txt = files.filter((f) => /\.txt$/i.test(f));
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/lib/statusStore.ts dashboard/lib/statusStore.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/lib/statusStore.ts	2026-12-08 18:34:49
+++ dashboard/lib/statusStore.ts	2026-12-08 18:37:26
@@ -28,7 +28,10 @@
     throw new StatusFileCorruptError();
   }
   if (!json || typeof json !== 'object' || Array.isArray(json)) throw new StatusFileCorruptError();
-  return json as StatusFile;
+  // Null-prototype copy: a "__proto__" key in the file must stay a plain own key.
+  const out: StatusFile = Object.create(null);
+  for (const k of Object.keys(json)) Object.defineProperty(out, k, { value: (json as StatusFile)[k], enumerable: true, writable: true, configurable: true });
+  return out;
 }
 
 function sortKeys<T extends Record<string, unknown>>(o: T): T {
@@ -36,25 +39,37 @@
 }
 
 async function writeStatus(root: string, data: StatusFile): Promise<void> {
-  const sorted: Record<string, unknown> = {};
+  const sorted: Record<string, unknown> = Object.create(null);
   for (const k of Object.keys(data).sort()) {
     const v = data[k] as unknown;
-    sorted[k] = v && typeof v === 'object' && !Array.isArray(v) ? sortKeys(v as Record<string, unknown>) : v;
+    Object.defineProperty(sorted, k, { enumerable: true, writable: true, configurable: true, value: v && typeof v === 'object' && !Array.isArray(v) ? sortKeys(v as Record<string, unknown>) : v });
   }
   const tmp = `${file(root)}.tmp-${process.pid}`;
   await fs.writeFile(tmp, JSON.stringify(sorted, null, 2) + '\n', 'utf8');
-  try {
-    await fs.rename(tmp, file(root));
-  } catch (err) {
-    await fs.rm(tmp, { force: true });
-    throw err;
+  for (let attempt = 0; ; attempt++) {
+    try {
+      await fs.rename(tmp, file(root));
+      return;
+    } catch (err) {
+      const code = (err as NodeJS.ErrnoException).code;
+      if (attempt < 3 && (code === 'EPERM' || code === 'EBUSY' || code === 'EACCES')) {
+        await new Promise((r) => setTimeout(r, 25 * (attempt + 1)));
+        continue;
+      }
+      await fs.rm(tmp, { force: true });
+      throw err;
+    }
   }
 }
 
-let chain: Promise<unknown> = Promise.resolve();
+// Next may load this module once per route bundle, so the chain lives on globalThis.
+const CHAIN_KEY = Symbol.for('creator-dashboard.statusStore.chain');
+type G = { [CHAIN_KEY]?: Promise<unknown> };
 function serialize<T>(fn: () => Promise<T>): Promise<T> {
+  const g = globalThis as unknown as G;
+  const chain = g[CHAIN_KEY] ?? Promise.resolve();
   const run = chain.then(fn, fn);
-  chain = run.catch(() => undefined);
+  g[CHAIN_KEY] = run.catch(() => undefined);
   return run;
 }
 
@@ -66,7 +81,7 @@
 ): Promise<StatusEntry> {
   return serialize(async () => {
     const data = await readStatus(root);
-    const prev = (data[id] ?? {}) as Partial<StatusEntry>;
+    const prev = (Object.prototype.hasOwnProperty.call(data, id) ? data[id] : {}) as Partial<StatusEntry>;
     const entry: StatusEntry = {
       ...prev,
       youtube: prev.youtube === true,
@@ -74,7 +89,7 @@
       [platform]: value,
       updatedAt: new Date().toISOString(),
     };
-    data[id] = entry;
+    Object.defineProperty(data, id, { value: entry, enumerable: true, writable: true, configurable: true });
     await writeStatus(root, data);
     return entry;
   });
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/test/library.test.ts dashboard/test/library.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/test/library.test.ts	2026-12-08 18:35:24
+++ dashboard/test/library.test.ts	2026-12-08 18:37:55
@@ -157,6 +157,71 @@
     expect(ep(lib, 'still-unsolved/s1/01').uploaded).toEqual({ youtube: false, facebook: false });
   });
 
+  test('probing runs at most 4 at a time', async () => {
+    let active = 0;
+    let peak = 0;
+    const slow = async () => {
+      active++;
+      peak = Math.max(peak, active);
+      await new Promise((r) => setTimeout(r, 15));
+      active--;
+      return 1;
+    };
+    await buildLibrary(ctx, { probe: slow });
+    expect(peak).toBeGreaterThan(1);
+    expect(peak).toBeLessThanOrEqual(4);
+  });
+
+  test('a hung probe does not stall the library (timeout gives null duration)', async () => {
+    const hang = () => new Promise<number | null>(() => {});
+    const t0 = Date.now();
+    const lib = await buildLibrary(ctx, { probe: hang, probeTimeoutMs: 30 });
+    expect(Date.now() - t0).toBeLessThan(3000);
+    expect(ep(lib, 'still-unsolved/s1/01').video?.durationSec).toBeNull();
+    expect(ep(lib, 'still-unsolved/s1/01').status).toBe('delivered');
+  });
+
+  test('a throwing probe or overlay for one episode warns and the library still loads', async () => {
+    const lib = await buildLibrary(ctx, {
+      probe: async (abs) => {
+        if (abs.includes('Ep01')) throw new Error('probe boom');
+        return 59;
+      },
+    });
+    expect(lib.warnings.join('\n')).toMatch(/still-unsolved\/s1\/01.*probe boom/);
+    expect(ep(lib, 'still-unsolved/s1/01').status).toBe('delivered');
+    expect(ep(lib, 'still-unsolved/s1/02').video?.durationSec).toBe(59);
+
+    const renders = new Proxy({} as Record<string, never>, {
+      get(_t, k) {
+        if (k === 'still-unsolved/s1/02') throw new Error('overlay boom');
+        return undefined;
+      },
+    });
+    const lib2 = await buildLibrary(ctx, { probe, renders });
+    expect(lib2.warnings.join('\n')).toMatch(/s1\/02.*overlay boom/);
+    expect(ep(lib2, 'still-unsolved/s1/02').status).toBe('in-production');
+    expect(ep(lib2, 'still-unsolved/s1/01').status).toBe('delivered');
+    expect(lib2.niches).toHaveLength(3);
+  });
+
+  test('a 0-byte MP4 is not playable, so the episode is not delivered', async () => {
+    const dir = path.join(tmp, SU, 'Ep01 - The Mary Celeste');
+    await fs.writeFile(path.join(dir, 'Ep01 - The Mary Celeste.mp4'), '');
+    const lib = await buildLibrary(ctx, { probe });
+    const e = ep(lib, 'still-unsolved/s1/01');
+    expect(e.video).toBeNull();
+    expect(e.status).toBe('ready');
+  });
+
+  test('desktop.ini and Thumbs.db are ignored', async () => {
+    const dir = path.join(tmp, SU, 'Ep03 - Folder Only');
+    await fs.writeFile(path.join(dir, 'desktop.ini'), 'x');
+    await fs.writeFile(path.join(dir, 'Thumbs.db'), 'x');
+    const lib = await buildLibrary(ctx, { probe });
+    expect(ep(lib, 'still-unsolved/s1/03').files).toEqual(['Script.md']);
+  });
+
   test('deriveStatus table', () => {
     expect(deriveStatus({ hasVideo: true, manifest: true, renderable: true })).toBe('delivered');
     expect(deriveStatus({ hasVideo: false, manifest: true, renderable: true })).toBe('ready');
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/test/probe.test.ts dashboard/test/probe.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/test/probe.test.ts	1970-01-01 08:00:00
+++ dashboard/test/probe.test.ts	2026-12-08 18:37:55
@@ -0,0 +1,54 @@
+import { describe, expect, test } from 'vitest';
+import fs from 'node:fs/promises';
+import os from 'node:os';
+import path from 'node:path';
+import { makeProbe } from '../lib/probe';
+
+async function tmpFile() {
+  const d = await fs.mkdtemp(path.join(os.tmpdir(), 'probe-'));
+  const f = path.join(d, 'a.mp4');
+  await fs.writeFile(f, 'x');
+  return f;
+}
+
+describe('makeProbe', () => {
+  test('does not cache failures or timeouts; retries next call', async () => {
+    const f = await tmpFile();
+    let calls = 0;
+    const probe = makeProbe(async () => (++calls === 1 ? null : 42), 5);
+    expect(await probe(f)).toBeNull();
+    expect(await probe(f)).toBe(42);
+    expect(await probe(f)).toBe(42); // success is cached
+    expect(calls).toBe(2);
+  });
+
+  test('a throwing runner yields null and is not cached', async () => {
+    const f = await tmpFile();
+    let calls = 0;
+    const probe = makeProbe(async () => {
+      if (++calls === 1) throw new Error('boom');
+      return 7;
+    });
+    expect(await probe(f)).toBeNull();
+    expect(await probe(f)).toBe(7);
+  });
+
+  test('de-duplicates concurrent probes of the same file', async () => {
+    const f = await tmpFile();
+    let calls = 0;
+    const probe = makeProbe(async () => {
+      calls++;
+      await new Promise((r) => setTimeout(r, 20));
+      return 5;
+    });
+    expect(await Promise.all([probe(f), probe(f), probe(f)])).toEqual([5, 5, 5]);
+    expect(calls).toBe(1);
+  });
+
+  test('missing file gives null without running ffprobe', async () => {
+    let calls = 0;
+    const probe = makeProbe(async () => (calls++, 1));
+    expect(await probe('/nonexistent/x.mp4')).toBeNull();
+    expect(calls).toBe(0);
+  });
+});
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/test/statusStore.test.ts dashboard/test/statusStore.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix3/dashboard/test/statusStore.test.ts	2026-12-08 18:35:17
+++ dashboard/test/statusStore.test.ts	2026-12-08 18:38:09
@@ -78,4 +78,29 @@
     await removeStatus(tmp, 'zzz/s1/01');
     expect((await fs.stat(p)).mtimeMs).toBe(before.mtimeMs);
   });
+
+  test('the write chain is shared across module instances (globalThis)', async () => {
+    const mod2 = (await import(/* @vite-ignore */ '../lib/statusStore' + '?second')) as typeof import('../lib/statusStore');
+    expect(mod2.setUploaded).not.toBe(setUploaded); // really a second module instance
+    await Promise.all([
+      setUploaded(tmp, 'a/s1/01', 'youtube', true),
+      mod2.setUploaded(tmp, 'b/s1/01', 'youtube', true),
+      setUploaded(tmp, 'c/s1/01', 'youtube', true),
+      mod2.setUploaded(tmp, 'd/s1/01', 'facebook', true),
+    ]);
+    expect(Object.keys(await readStatus(tmp))).toEqual(['a/s1/01', 'b/s1/01', 'c/s1/01', 'd/s1/01']);
+  });
+
+  test('a __proto__ id stays a plain key and does not pollute', async () => {
+    await fs.writeFile(p, '{"__proto__":{"youtube":true,"facebook":true,"updatedAt":"x","polluted":1}}');
+    const s = await readStatus(tmp);
+    expect(Object.keys(s)).toEqual(['__proto__']);
+    expect(Object.getPrototypeOf(s)).toBeNull();
+    await setUploaded(tmp, '__proto__', 'facebook', false);
+    await setUploaded(tmp, 'a/s1/01', 'youtube', true);
+    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
+    expect(({} as Record<string, unknown>).youtube).toBeUndefined();
+    const out = JSON.parse(await fs.readFile(p, 'utf8'));
+    expect(Object.keys(out).sort()).toEqual(['__proto__', 'a/s1/01']);
+  });
 });

diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/AGENTS.md dashboard/AGENTS.md
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/AGENTS.md	2026-12-08 18:27:56
+++ dashboard/AGENTS.md	1970-01-01 08:00:00
@@ -1,17 +0,0 @@
-<!-- BEGIN:nextjs-agent-rules -->
-
-## This is NOT the Next.js you know
-
-This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.
-
-This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.
-
-<!-- END:nextjs-agent-rules -->
-
-<!-- BEGIN:nextjs-agent-upgrade -->
-
-## Next.js upgrade reminders
-
-Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.
-
-<!-- END:nextjs-agent-upgrade -->
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/lib/config.ts dashboard/lib/config.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/lib/config.ts	2026-12-08 18:27:24
+++ dashboard/lib/config.ts	2026-12-08 18:29:54
@@ -17,7 +17,9 @@
 
 function isBadRelPath(p: string): boolean {
   if (p.startsWith('/') || p.startsWith('\\') || /^[A-Za-z]:/.test(p)) return true;
-  return p.split(/[\\/]+/).includes('..');
+  const parts = p.split(/[\\/]+/);
+  if (parts.includes('..')) return true;
+  return parts.every((x) => x === '' || x === '.'); // empty or normalizes to '.'
 }
 
 export function validateConfig(c: unknown): CreatorConfig {
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/lib/paths.ts dashboard/lib/paths.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/lib/paths.ts	2026-12-08 18:27:24
+++ dashboard/lib/paths.ts	2026-12-08 18:29:54
@@ -10,18 +10,27 @@
   return path.relative(ctx.root, abs).split(path.sep).join('/');
 }
 
+/** realpath of the nearest existing ancestor, with the missing tail re-appended. */
 function real(p: string): string {
-  try {
-    return fs.realpathSync(p);
-  } catch {
-    return path.resolve(p);
+  let cur = path.resolve(p);
+  const tail: string[] = [];
+  for (;;) {
+    try {
+      return path.join(fs.realpathSync(cur), ...tail.reverse());
+    } catch {
+      const parent = path.dirname(cur);
+      if (parent === cur) return path.resolve(p);
+      tail.push(path.basename(cur));
+      cur = parent;
+    }
   }
 }
 
-/** True when child is strictly inside parent (realpath-resolved when the paths exist). */
+/** True when child is strictly inside parent (symlinks resolved, even for not-yet-existing children). */
 export function isInside(parent: string, child: string): boolean {
   const rel = path.relative(real(parent), real(child));
-  return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel);
+  if (rel === '' || rel === '..' || rel.startsWith('..' + path.sep) || path.isAbsolute(rel)) return false;
+  return true;
 }
 
 export function contentRoots(ctx: Ctx): string[] {
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/next.config.ts dashboard/next.config.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/next.config.ts	2026-12-08 18:27:24
+++ dashboard/next.config.ts	2026-12-08 18:29:54
@@ -2,6 +2,7 @@
 
 const nextConfig: NextConfig = {
   serverExternalPackages: ['trash'],
+  experimental: { agentUpgrade: false },
 };
 
 export default nextConfig;
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/test/config.test.ts dashboard/test/config.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/test/config.test.ts	2026-12-08 18:27:24
+++ dashboard/test/config.test.ts	2026-12-08 18:30:15
@@ -25,6 +25,13 @@
     expect(() => validateConfig({ niches: [{ ...good, contentFolder: bad }] })).toThrow(ConfigError);
 });
 
+test('rejects contentFolder or project that is empty or normalizes to .', () => {
+  for (const bad of ['', '.', './', './.', '.\\'])
+    expect(() => validateConfig({ niches: [{ ...good, contentFolder: bad }] })).toThrow(ConfigError);
+  for (const bad of ['', '.', './'])
+    expect(() => validateConfig({ niches: [{ ...good, project: bad }] })).toThrow(ConfigError);
+});
+
 test('rejects absolute or escaping project', () => {
   for (const bad of ['/abs', '../x'])
     expect(() => validateConfig({ niches: [{ ...good, project: bad }] })).toThrow(ConfigError);
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/test/paths.test.ts dashboard/test/paths.test.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/test/paths.test.ts	2026-12-08 18:27:24
+++ dashboard/test/paths.test.ts	2026-12-08 18:30:15
@@ -1,15 +1,80 @@
+import fs from 'node:fs';
+import os from 'node:os';
 import path from 'node:path';
-import { expect, test } from 'vitest';
-import { isInside, toRel } from '@/lib/paths';
+import { afterAll, beforeAll, expect, test } from 'vitest';
+import { getCtx } from '@/lib/ctx';
+import { contentRoots, isInside, toAbs, toRel } from '@/lib/paths';
 
 const ctx = { root: path.resolve('/tmp/creator-root'), config: { niches: [] } };
 
+let tmp: string;
+let realDir: string;
+let linkDir: string;
+
+beforeAll(() => {
+  tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'paths-')));
+  realDir = path.join(tmp, 'real');
+  linkDir = path.join(tmp, 'link');
+  fs.mkdirSync(path.join(realDir, 'child'), { recursive: true });
+  fs.symlinkSync(realDir, linkDir);
+});
+afterAll(() => fs.rmSync(tmp, { recursive: true, force: true }));
+
 test('isInside is true for nested, false for sibling-prefix and for the parent itself', () => {
   expect(isInside('/a/b', '/a/b/c')).toBe(true);
   expect(isInside('/a/b', '/a/bc')).toBe(false);
   expect(isInside('/a/b', '/a/b')).toBe(false);
 });
 
+test('isInside rejects .. escapes', () => {
+  expect(isInside('/a/b', '/a/b/../c')).toBe(false);
+  expect(isInside('/a/b', '/a/b/c/../../x')).toBe(false);
+  expect(isInside('/a/b', '/a')).toBe(false);
+});
+
+test('a child named ..hid is inside', () => {
+  expect(isInside('/a/b', '/a/b/..hid')).toBe(true);
+  expect(isInside('/a/b', '/a/b/..hid/x')).toBe(true);
+});
+
+test('symlinked parent: existing and not-yet-existing children are inside', () => {
+  expect(isInside(linkDir, path.join(linkDir, 'child'))).toBe(true);
+  expect(isInside(linkDir, path.join(linkDir, 'new', 'deeper.mp4'))).toBe(true);
+  expect(isInside(realDir, path.join(linkDir, 'new.mp4'))).toBe(true);
+});
+
+test('symlink inside the parent pointing outside is not inside', () => {
+  const outside = path.join(tmp, 'outside');
+  fs.mkdirSync(outside);
+  fs.symlinkSync(outside, path.join(realDir, 'escape'));
+  expect(isInside(realDir, path.join(realDir, 'escape'))).toBe(false);
+  expect(isInside(realDir, path.join(realDir, 'escape', 'x.mp4'))).toBe(false);
+});
+
 test('toRel uses forward slashes', () => {
   expect(toRel(ctx, path.join(ctx.root, 'x', 'y'))).toBe('x/y');
 });
+
+test('toAbs resolves against the root and round-trips with toRel', () => {
+  expect(toAbs(ctx, 'x/y')).toBe(path.join(ctx.root, 'x', 'y'));
+  expect(toRel(ctx, toAbs(ctx, 'x/y'))).toBe('x/y');
+});
+
+test('contentRoots maps each niche contentFolder to an absolute path', () => {
+  const c = {
+    root: ctx.root,
+    config: { niches: [{ slug: 'a', name: 'A', channel: 'C', tagline: '', glyph: '', contentFolder: 'o/a' }] },
+  };
+  expect(contentRoots(c)).toEqual([path.join(ctx.root, 'o', 'a')]);
+});
+
+test('getCtx is memoized and carries the default config', () => {
+  const a = getCtx();
+  expect(getCtx()).toBe(a);
+  expect(a.config.niches.map((n) => n.slug)).toEqual(['still-unsolved', 'weird-history', 'fern']);
+  expect(path.isAbsolute(a.root)).toBe(true);
+});
+
+// Windows-style inputs: paths.ts uses the host `path` module, so drive-letter and
+// backslash separators are not exercisable on POSIX. Config-level rejection of
+// drive-letter/backslash folders is pinned in config.test.ts instead.
diff --color -ruN --exclude node_modules --exclude .next --exclude next-env.d.ts --exclude tsconfig.tsbuildinfo /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/vitest.config.ts dashboard/vitest.config.ts
--- /private/tmp/claude-501/s/041328240169/scratchpad/sdd-snap/fix1/dashboard/vitest.config.ts	2026-12-08 18:27:24
+++ dashboard/vitest.config.ts	2026-12-08 18:29:54
@@ -1,7 +1,8 @@
 import { defineConfig } from 'vitest/config';
 import path from 'node:path';
+import { fileURLToPath } from 'node:url';
 
 export default defineConfig({
-  resolve: { alias: { '@': path.resolve(__dirname) } },
+  resolve: { alias: { '@': path.resolve(fileURLToPath(new URL('.', import.meta.url))) } },
   test: { environment: 'node', include: ['test/**/*.test.ts'] },
 });

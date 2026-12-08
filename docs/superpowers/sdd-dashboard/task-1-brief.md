### Task 1: Scaffold, config, root and path safety

**Files:**
- Create: `dashboard/package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `.gitignore`, `creator.config.ts`, `app/layout.tsx`, `app/page.tsx` (placeholder), `lib/types.ts`, `lib/root.ts`, `lib/config.ts`, `lib/ctx.ts`, `lib/paths.ts`
- Modify or create: `/Users/chinoyoung/Code/creator/.gitignore`. Add the line `.render-status/`.
- Test: `dashboard/test/config.test.ts`, `dashboard/test/paths.test.ts`

**Interfaces:**
- Produces:
  - `resolveRoot(): string`. Returns `process.env.CREATOR_ROOT ?? path.resolve(dashboardDir(), '..')`.
  - `dashboardDir(): string`. Returns the folder that holds `dashboard/package.json`, found by walking up from `process.cwd()`.
  - `interface NicheConfig { slug: string; name: string; tagline: string; glyph: string; contentFolder: string; project?: string }`
  - `interface CreatorConfig { niches: NicheConfig[] }`
  - `loadConfig(): CreatorConfig`. If set, it reads the JSON file named by `CREATOR_CONFIG` (resolved against the root); otherwise it uses the default export of `creator.config.ts`. It always validates.
  - `validateConfig(c: unknown): CreatorConfig`. Throws `ConfigError`.
  - `interface Ctx { root: string; config: CreatorConfig }`
  - `getCtx(): Ctx`. Memoized per process.
  - `toAbs(ctx: Ctx, rel: string): string`
  - `toRel(ctx: Ctx, abs: string): string`. Uses forward slashes.
  - `isInside(parent: string, child: string): boolean`. Works on `fs.realpath` results when the paths exist; `child === parent` returns false.
  - `contentRoots(ctx: Ctx): string[]`

**Package details:**
- Scripts:
  - `"dev": "next dev --port 3333 --hostname 127.0.0.1"`
  - `"build": "next build"`
  - `"test": "vitest run"`
  - `"deliver": "tsx scripts/deliver.ts"`
  - `"worker": "tsx scripts/worker.ts"`
  - `"check:manifests": "tsx scripts/check-manifests.ts"`
  - `"e2e:reset": "tsx scripts/e2e-reset.ts"`
- deps: `next@16`, `react@19.2.0`, `react-dom@19.2.0`, `trash`. If npm can't satisfy `next@16` with React 19.2.0, use the newest Next major that declares support for it, and say so in the task report.
- devDeps: `typescript`, `@types/node`, `@types/react`, `vitest`, `tsx`, `@remotion/cli@4.0.548`, `remotion@4.0.548`. The two Remotion packages are only for Task 9's fixture project, which resolves them from `dashboard/node_modules`.
- `next.config.ts`: `serverExternalPackages: ['trash']`.
- `dashboard/.gitignore`: `node_modules/`, `.next/`, `fixtures/e2e/Content/`, `next-env.d.ts`.
- Path alias `@/*` points to `dashboard/*`.

**`creator.config.ts` values:**

| slug | name | tagline | glyph | contentFolder | project |
|---|---|---|---|---|---|
| `still-unsolved` | Still Unsolved | Got Everything Covered · noir case-file Shorts | 🗂 | `output/Got Everything Covered/Still Unsolved` | `got-everything-covered/still-unsolved` |
| `got-everything-covered/weird-history` | Weird History | Got Everything Covered · vintage poster Shorts | 📜 | `output/Got Everything Covered/Weird History` | `got-everything-covered/weird-history` |
| `got-everything-covered/fern` | Fern | Everyday science explainers | 🧪 | `Fern` | `got-everything-covered/fern` |

- [ ] **Step 1: Install.** Run `cd dashboard && npm install` (needs network). Expected: `dashboard/node_modules` exists, and `ls -la ../case-files/node_modules` still shows the same symlink.
- [ ] **Step 2: Write the failing tests**

```ts
// test/config.test.ts
test('default config has exactly the three niches in order', () => {
  expect(loadConfig().niches.map(n => n.slug)).toEqual(['still-unsolved','weird-history','why-does-that-happen']);
});
test('rejects absolute, drive-letter and parent-escaping contentFolder', () => {
  for (const bad of ['/Users/x', 'C:\\x', '../x', 'a/../../x'])
    expect(() => validateConfig({ niches: [{ slug:'a', name:'A', tagline:'', glyph:'', contentFolder: bad }] })).toThrow(ConfigError);
});
test('rejects duplicate or non-kebab slugs', () => { /* 'A B', duplicate 'a' → ConfigError */ });
test('CREATOR_CONFIG overrides the default', () => { /* point at fixtures/e2e/e2e.config.json (Task 9 creates; here use a temp json) → niches from file */ });
test('resolveRoot honours CREATOR_ROOT, else parent of dashboard', () => {
  delete process.env.CREATOR_ROOT; expect(resolveRoot()).toBe(path.resolve(dashboardDir(), '..'));
  process.env.CREATOR_ROOT = '/tmp/x'; expect(resolveRoot()).toBe('/tmp/x'); delete process.env.CREATOR_ROOT;
});
// test/paths.test.ts
test('isInside is true for nested, false for sibling-prefix and for the parent itself', () => {
  expect(isInside('/a/b', '/a/b/c')).toBe(true);
  expect(isInside('/a/b', '/a/bc')).toBe(false);
  expect(isInside('/a/b', '/a/b')).toBe(false);
});
test('toRel uses forward slashes', () => { expect(toRel(ctx, path.join(ctx.root,'x','y'))).toBe('x/y'); });
```

- [ ] **Step 3:** Run `npx vitest run test/config.test.ts test/paths.test.ts`. Expected: FAIL (modules missing).
- [ ] **Step 4:** Implement the files above. `app/page.tsx` renders "Creator Dashboard" only.
- [ ] **Step 5:** Run `npm test`. Expected: PASS. Then run `npm run dev`; `curl -s http://127.0.0.1:3333 | grep -c "Creator Dashboard"` gives `1`, and `curl -s http://localhost:3333` also works. Stop the server.
- [ ] **Step 6: Run the full suite.** `npm test`, all green.

---

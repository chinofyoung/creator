# Task 1 report: scaffold, config, root and path safety

Status: DONE (with the notes below).

## Built
- Real `dashboard/package.json` (name `dashboard`) with the brief's scripts, deps and devDeps.
- tsconfig (alias `@/*`), `next.config.ts` (`serverExternalPackages: ['trash']`), `vitest.config.ts`, `dashboard/.gitignore`.
- `creator.config.ts` with the three niches. Each has `channel: "Got Everything Covered"`.
- `lib/types.ts`, `lib/root.ts`, `lib/config.ts`, `lib/ctx.ts`, `lib/paths.ts`, a placeholder `app/layout.tsx` and `app/page.tsx` ("Creator Dashboard").
- `NicheConfig` has the new required `channel: string`. `validateConfig` rejects missing, empty, whitespace-only or non-string `channel`. It also validates `project` as a safe relative path.
- Tests: `test/config.test.ts` and `test/paths.test.ts`.

## Files
Created in `dashboard/`: `.gitignore`, `creator.config.ts`, `next.config.ts`, `tsconfig.json`, `vitest.config.ts`, `app/layout.tsx`, `app/page.tsx`, `lib/{types,root,config,ctx,paths}.ts`, `test/{config,paths}.test.ts`.
Changed: `dashboard/package.json`, root `package-lock.json` (by npm).
Generated, not hand-written: `dashboard/AGENTS.md` (Next's dev server wrote it; delete it or set `experimental.agentUpgrade: false` if unwanted), `dashboard/next-env.d.ts` and `.next/` (ignored).
The root `.gitignore` was untouched, since it already has `.render-status/`.

## Install and versions
- `npm install` at the repo root, sandbox off. Resolved versions: next 16.5.1, react and react-dom 19.2.0, remotion and @remotion/cli 4.0.548, vitest 5.1.2, typescript 5.9.3, trash 10.1.1, tsx 4.23.15.
- Next 16 accepts React 19.2.0, so no fallback to another major was needed.
- There is a single hoisted React at the root `node_modules`, with no duplicate copy.
- Added `vite` (^8.4.2) as a devDependency. Vitest 5 lists vite as a required peer, and npm did not install it. Without it vitest fails at startup.

## Tests
- `npm test` in `dashboard/`: 2 files, 10 tests, all pass.
- `npx tsc --noEmit` in `dashboard/` is clean.
- `cd got-everything-covered/still-unsolved && npx tsc --noEmit` still passes.
- Dev server on 127.0.0.1:3333 serves "Creator Dashboard" at both `http://127.0.0.1:3333` and `http://localhost:3333` (grep count 1 each). I stopped it afterwards by PID.

## Deviations
- The brief's Step 1 expectation about `../case-files/node_modules` was ignored, as instructed.
- The brief's "Commit" step was replaced by running the full suite. No state-changing git commands were run.
- The pinned remotion packages sit in `dashboard/package.json`, but npm hoisted them to the root `node_modules`, so there is no `dashboard/node_modules` copy of them.
- Version ranges are caret ranges on the resolved versions, except React and Remotion, which are exact.

## Self-review notes
- `isInside` uses realpath when the path exists and falls back to `path.resolve` otherwise. It returns false for the parent itself and for sibling prefixes (`/a/bc`).
- `dashboardDir()` walks up from cwd and accepts either a `package.json` named `dashboard` or a `dashboard/package.json` below the current folder. That is why tests run from the repo root or from `dashboard/`.
- `CREATOR_ROOT` is not validated beyond being used as given, matching the brief.
- Vitest prints a harmless Vite warning about `vitest.config.ts` being loaded as CommonJS. It uses `__dirname`, so I left it as is.
- `npm audit` reports 6 high severity vulnerabilities in the workspace tree. I did not touch them.

## Fix round 1
Changes:
1. `lib/paths.ts`: `real()` now realpaths the nearest existing ancestor and re-appends the missing tail, so a new child under a symlinked parent (`/tmp` -> `/private/tmp`) is correctly inside.
2. `test/paths.test.ts` rewritten (temp dir with real symlinks). It covers:
   - `..` escapes;
   - a sibling prefix;
   - a child named `..hid`;
   - a symlinked parent with an existing child and with a non-existent child;
   - a symlink inside the parent that escapes outside;
   - `toAbs` (including the round trip with `toRel`), `contentRoots`, and `getCtx` (memoized, default config).
   Windows-style inputs are not testable because `paths.ts` uses the host `path` module. That is documented in a comment in the test, and drive-letter/backslash rejection stays pinned in `config.test.ts`.
3. `isInside` now rejects only `rel === ''`, `'..'`, `'..' + sep` prefixes and absolute results, so `..hid` is accepted.
4. `lib/config.ts`: a `contentFolder` or `project` that is empty or normalizes to `.` (`.`, `./`, `./.`) is rejected. Test added in `config.test.ts`.
5. Deleted `dashboard/AGENTS.md`. Set `experimental.agentUpgrade: false` in `next.config.ts`; the option exists in 16.5.1.
6. `vitest.config.ts` uses `fileURLToPath(new URL('.', import.meta.url))` instead of `__dirname`. The Vite CJS-config warning still prints; it is harmless.

Command: `npx vitest run test/paths.test.ts test/config.test.ts`
Output: Test Files 2 passed (2), Tests 18 passed (18).
Full `npm test`: 2 files, 18 tests, all pass. `npx tsc --noEmit` is clean.

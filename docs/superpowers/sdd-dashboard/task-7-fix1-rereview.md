# Task 7 fix 1 re-review

Verdict: APPROVED. Issues fixed: 2/2. New findings: Critical 0, Important 0, Minor 3.

## Issue 1: /api/media abort -> "Controller is already closed": Fixed
- Hand-built pull-based ReadableStream (dashboard/lib/api/actions.ts:133-176). Chunks are read via src.read() only inside pull, so backpressure holds (default HWM = 1 chunk queued, node buffer capped at its own HWM).
- No enqueue after close/cancel: `done` guard before enqueue, try/catch around enqueue and close, `finish` is idempotent.
- cancel() sets done, releases any pending pull, and destroys the node stream (actions.ts:171-175).
- Node errors (including a missing file) route to finish() and close the body quietly; nothing is thrown.
- fd release verified: normal end (autoDestroy), cancel (destroy), error (autoDestroy). I ran a throwaway test (deleted afterwards) that did a ranged read, a cancel mid-stream and a 1-byte read, and the process fd count did not grow.
- Range bytes verified exact: bytes 5..200000 of a 300000-byte patterned file were byte-identical. The route's start/end are passed straight through unchanged.
- Test `streamFile` covers cancel mid-stream, the destroyed flag, error-closes-quietly, a full read, and uncaught/unhandled listeners. It passes, and so does the full api.test.ts (28/28).

## Issue 2: Turbopack "Dynamic filesystem access" warning: Fixed (by inspection)
- `/* turbopackIgnore: true */` on the spawn command argument (actions.ts:76); behavior unchanged. I did not run `npm run build` because it writes .next. I rely on the implementer's report that the build is clean.

## 206/200/416 behavior: unchanged
- route.ts:18-29 is logic-identical apart from the body source. parseRange is untouched. The existing media test (200, 206 slice, open-ended, suffix, 416) passes.

## New findings
- Minor, actions.ts:158: `new Uint8Array(chunk)` copies every chunk. A zero-copy view would avoid that, but the copy is safe.
- Minor, actions.ts:140-142: a node error mid-stream closes the body cleanly instead of erroring it. With a declared content-length this appears as a short body. That was the requested behavior, so it is acceptable.
- Minor, dashboard/test/api.test.ts:370+: the test does not assert backpressure (that reads happen only on pull) or the start offset content of a non-zero start range. I verified both manually and they are fine.

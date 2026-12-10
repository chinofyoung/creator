import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { getCtx } from '@/lib/ctx';
import { contentRoots, isInside, toAbs, toRel } from '@/lib/paths';

const ctx = { root: path.resolve('/tmp/creator-root'), config: { niches: [] } };

let tmp: string;
let realDir: string;
let linkDir: string;

beforeAll(() => {
  tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'paths-')));
  realDir = path.join(tmp, 'real');
  linkDir = path.join(tmp, 'link');
  fs.mkdirSync(path.join(realDir, 'child'), { recursive: true });
  fs.symlinkSync(realDir, linkDir);
});
afterAll(() => fs.rmSync(tmp, { recursive: true, force: true }));

test('isInside is true for nested, false for sibling-prefix and for the parent itself', () => {
  expect(isInside('/a/b', '/a/b/c')).toBe(true);
  expect(isInside('/a/b', '/a/bc')).toBe(false);
  expect(isInside('/a/b', '/a/b')).toBe(false);
});

test('isInside rejects .. escapes', () => {
  expect(isInside('/a/b', '/a/b/../c')).toBe(false);
  expect(isInside('/a/b', '/a/b/c/../../x')).toBe(false);
  expect(isInside('/a/b', '/a')).toBe(false);
});

test('a child named ..hid is inside', () => {
  expect(isInside('/a/b', '/a/b/..hid')).toBe(true);
  expect(isInside('/a/b', '/a/b/..hid/x')).toBe(true);
});

test('symlinked parent: existing and not-yet-existing children are inside', () => {
  expect(isInside(linkDir, path.join(linkDir, 'child'))).toBe(true);
  expect(isInside(linkDir, path.join(linkDir, 'new', 'deeper.mp4'))).toBe(true);
  expect(isInside(realDir, path.join(linkDir, 'new.mp4'))).toBe(true);
});

test('symlink inside the parent pointing outside is not inside', () => {
  const outside = path.join(tmp, 'outside');
  fs.mkdirSync(outside);
  fs.symlinkSync(outside, path.join(realDir, 'escape'));
  expect(isInside(realDir, path.join(realDir, 'escape'))).toBe(false);
  expect(isInside(realDir, path.join(realDir, 'escape', 'x.mp4'))).toBe(false);
});

test('toRel uses forward slashes', () => {
  expect(toRel(ctx, path.join(ctx.root, 'x', 'y'))).toBe('x/y');
});

test('toAbs resolves against the root and round-trips with toRel', () => {
  expect(toAbs(ctx, 'x/y')).toBe(path.join(ctx.root, 'x', 'y'));
  expect(toRel(ctx, toAbs(ctx, 'x/y'))).toBe('x/y');
});

test('contentRoots maps each niche contentFolder to an absolute path', () => {
  const c = {
    root: ctx.root,
    config: { niches: [{ slug: 'a', name: 'A', channel: 'C', tagline: '', glyph: '', contentFolder: 'o/a' }] },
  };
  expect(contentRoots(c)).toEqual([path.join(ctx.root, 'o', 'a')]);
});

test('getCtx is memoized and carries the default config', () => {
  const a = getCtx();
  expect(getCtx()).toBe(a);
  expect(a.config.niches.map((n) => n.slug)).toEqual(['still-unsolved', 'weird-history', 'fern', 'bible-stories']);
  expect(path.isAbsolute(a.root)).toBe(true);
});

// Windows-style inputs: paths.ts uses the host `path` module, so drive-letter and
// backslash separators are not exercisable on POSIX. Config-level rejection of
// drive-letter/backslash folders is pinned in config.test.ts instead.

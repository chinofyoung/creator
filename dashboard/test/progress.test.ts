import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'vitest';
import { parseRemotionProgress } from '@/lib/render/progress';

describe('parseRemotionProgress', () => {
  test('rendering frames', () => {
    expect(parseRemotionProgress('Rendering frames     ━━━━━━━━━━━──────── 1262/2004 1m 48s remaining')).toEqual({ phase: 'rendering', done: 1262, total: 2004 });
  });
  test('encoding video with ANSI', () => {
    expect(parseRemotionProgress('\u001b[90mEncoding video       ━━━━━ 500/2004\u001b[39m')).toEqual({ phase: 'encoding', done: 500, total: 2004 });
  });
  test('done labels', () => {
    expect(parseRemotionProgress('Rendered frames      ━━━━━━━━━━━━━━━━━━━ 81234ms')).toEqual({ phase: 'rendered' });
    expect(parseRemotionProgress('Encoded video        ━━━━━━━━━━━━━━━━━━━ 4210ms')).toEqual({ phase: 'encoded' });
  });
  test('unrelated lines', () => {
    expect(parseRemotionProgress('Bundling 45%')).toBeNull();
    expect(parseRemotionProgress('')).toBeNull();
  });
  test('real 4.0.548 non-TTY output', () => {
    const lines = fs.readFileSync(path.join(__dirname, '../fixtures/remotion/real-progress.txt'), 'utf8').split('\n');
    const ev = lines.map((l) => parseRemotionProgress(l)).filter((e) => e !== null);
    expect(parseRemotionProgress('Rendered 1/31, time remaining: 1m 35s')).toEqual({ phase: 'rendering', done: 1, total: 31 });
    expect(parseRemotionProgress('Encoded 25/31')).toEqual({ phase: 'encoding', done: 25, total: 31 });
    expect(ev.filter((e) => e.phase === 'rendering')).toHaveLength(32);
    expect(ev.filter((e) => e.phase === 'encoding')).toEqual([
      { phase: 'encoding', done: 25, total: 31 }, { phase: 'encoding', done: 31, total: 31 },
    ]);
    // nothing else in the real output (bundling, composition info, output line) is misread
    expect(ev).toHaveLength(34);
  });
});

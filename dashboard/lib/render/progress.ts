export type ProgressEvent =
  | { phase: 'rendering' | 'encoding'; done: number; total: number }
  | { phase: 'rendered' }
  | { phase: 'encoded' };

// eslint-disable-next-line no-control-regex
const ANSI = /\u001b\[[0-9;?]*[ -/]*[@-~]/g;

/**
 * Remotion 4.0.548 non-TTY output (captured, see fixtures/remotion/real-progress.txt):
 *   "Rendered 17/31, time remaining: 7s"   -> rendering progress (label is past tense)
 *   "Encoded 25/31"                        -> encoding progress
 * Older/TTY style is also accepted: "Rendering frames ━━ 1262/2004", "Encoding video ━━ 500/2004",
 * and fraction-less "Rendered frames ━━ 81234ms" -> rendered.
 */
export function parseRemotionProgress(line: string): ProgressEvent | null {
  const s = line.replace(ANSI, '').trim();
  const m = s.match(/^(Rendering|Rendered|Encoding|Encoded|Muxing|Muxed)\b(?:\s+(?:frames|video|audio)\b)?/);
  if (!m) return null;
  const isRender = m[1].startsWith('Render');
  const frac = s.slice(m[0].length).match(/(\d+)\/(\d+)/);
  if (frac) return { phase: isRender ? 'rendering' : 'encoding', done: Number(frac[1]), total: Number(frac[2]) };
  if (m[1] === 'Rendered') return { phase: 'rendered' };
  if (m[1] === 'Encoded' || m[1] === 'Muxed') return { phase: 'encoded' };
  return null;
}

import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';

export type FfprobeRunner = (abs: string, timeoutMs: number) => Promise<number | null>;

const defaultRunner: FfprobeRunner = (abs, timeoutMs) =>
  new Promise((resolve) => {
    try {
      execFile(
        'ffprobe',
        ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', abs],
        { timeout: timeoutMs },
        (err, stdout) => {
          if (err) return resolve(null);
          const n = parseFloat(String(stdout).trim());
          resolve(Number.isFinite(n) ? n : null);
        },
      );
    } catch {
      resolve(null);
    }
  });

/**
 * Builds a prober: results cached by path:mtimeMs:size, in-flight probes of the same file shared,
 * failures and timeouts (null) are never cached so a later call retries.
 */
export function makeProbe(run: FfprobeRunner = defaultRunner, timeoutMs = 5000) {
  const cache = new Map<string, number>();
  const inflight = new Map<string, Promise<number | null>>();
  return async function probe(abs: string): Promise<number | null> {
    let key: string;
    try {
      const st = await fs.stat(abs);
      key = `${abs}:${st.mtimeMs}:${st.size}`;
    } catch {
      return null;
    }
    const hit = cache.get(key);
    if (hit !== undefined) return hit;
    let p = inflight.get(key);
    if (!p) {
      p = run(abs, timeoutMs)
        .catch(() => null)
        .then((r) => {
          if (r !== null) cache.set(key, r);
          return r;
        })
        .finally(() => inflight.delete(key));
      inflight.set(key, p);
    }
    return p;
  };
}

/** Video duration in seconds via ffprobe; null on any error (including ffprobe missing). */
export const probeDuration = makeProbe();

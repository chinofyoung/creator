import fs from 'node:fs';
import path from 'node:path';

/** Folder holding dashboard/package.json, found by walking up from cwd. */
export function dashboardDir(): string {
  let dir = process.cwd();
  for (;;) {
    const pkg = path.join(dir, 'package.json');
    if (fs.existsSync(pkg)) {
      try {
        if (JSON.parse(fs.readFileSync(pkg, 'utf8')).name === 'dashboard') return dir;
      } catch {
        /* keep walking */
      }
    }
    const sub = path.join(dir, 'dashboard', 'package.json');
    if (fs.existsSync(sub)) return path.join(dir, 'dashboard');
    const parent = path.dirname(dir);
    if (parent === dir) throw new Error('Could not locate the dashboard folder');
    dir = parent;
  }
}

export function resolveRoot(): string {
  return process.env.CREATOR_ROOT ?? path.resolve(dashboardDir(), '..');
}

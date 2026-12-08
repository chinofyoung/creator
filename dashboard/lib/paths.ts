import fs from 'node:fs';
import path from 'node:path';
import type { Ctx } from './types';

export function toAbs(ctx: Ctx, rel: string): string {
  return path.resolve(ctx.root, rel);
}

export function toRel(ctx: Ctx, abs: string): string {
  return path.relative(ctx.root, abs).split(path.sep).join('/');
}

/** realpath of the nearest existing ancestor, with the missing tail re-appended. */
function real(p: string): string {
  let cur = path.resolve(p);
  const tail: string[] = [];
  for (;;) {
    try {
      return path.join(fs.realpathSync(cur), ...tail.reverse());
    } catch {
      const parent = path.dirname(cur);
      if (parent === cur) return path.resolve(p);
      tail.push(path.basename(cur));
      cur = parent;
    }
  }
}

/** True when child is strictly inside parent (symlinks resolved, even for not-yet-existing children). */
export function isInside(parent: string, child: string): boolean {
  const rel = path.relative(real(parent), real(child));
  if (rel === '' || rel === '..' || rel.startsWith('..' + path.sep) || path.isAbsolute(rel)) return false;
  return true;
}

export function contentRoots(ctx: Ctx): string[] {
  return ctx.config.niches.map((n) => toAbs(ctx, n.contentFolder));
}

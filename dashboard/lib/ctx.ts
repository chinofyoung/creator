import { loadConfig } from './config';
import { resolveRoot } from './root';
import type { Ctx } from './types';

export type { Ctx } from './types';

let memo: Ctx | undefined;

export function getCtx(): Ctx {
  return (memo ??= { root: resolveRoot(), config: loadConfig() });
}

import fs from 'node:fs/promises';
import path from 'node:path';
import { isInside } from '../lib/paths';
import { dashboardDir, resolveRoot } from '../lib/root';
import { readStatus, removeStatus } from '../lib/statusStore';

// Resets the Task 9 end-to-end fixture: recreates fixtures/e2e/Content/Fixture Niche from template/,
// clears .render-status/fixture-niche/ and drops fixture-niche/* keys from status.json.
// fs.rm is only ever called on paths inside fixtures/e2e/Content (or .render-status/fixture-niche).

const NICHE = 'fixture-niche';

async function main(): Promise<void> {
  const dash = dashboardDir();
  const root = resolveRoot();
  const e2e = path.join(dash, 'fixtures', 'e2e');
  const contentRoot = path.join(e2e, 'Content');
  const target = path.join(contentRoot, 'Fixture Niche');
  const template = path.join(e2e, 'template');

  if (!isInside(contentRoot, target)) throw new Error(`Refusing to touch ${target}: not inside ${contentRoot}`);
  await fs.rm(target, { recursive: true, force: true });
  await fs.mkdir(contentRoot, { recursive: true });
  await fs.cp(template, target, { recursive: true });
  console.log(`[e2e-reset] recreated ${path.relative(root, target)} from template/`);

  const statusDir = path.join(root, '.render-status');
  const fixtureStatus = path.join(statusDir, NICHE);
  if (!isInside(statusDir, fixtureStatus)) throw new Error(`Refusing to touch ${fixtureStatus}`);
  await fs.rm(fixtureStatus, { recursive: true, force: true });
  console.log(`[e2e-reset] removed .render-status/${NICHE}/`);

  let keys: string[] = [];
  try {
    keys = Object.keys(await readStatus(root)).filter((k) => k.startsWith(`${NICHE}/`));
  } catch (e) {
    console.warn(`[e2e-reset] status.json not touched: ${(e as Error).message}`);
  }
  for (const k of keys) await removeStatus(root, k);
  console.log(`[e2e-reset] removed ${keys.length} ${NICHE} key(s) from status.json`);
}

main().catch((err: unknown) => {
  console.error(`[e2e-reset] failed: ${(err as Error).stack ?? String(err)}`);
  process.exit(1);
});

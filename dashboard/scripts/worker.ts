import { getCtx } from '../lib/ctx';
import { runWorker } from '../lib/render/worker';

// Detached queue worker started by ensureWorker (or `npm run worker`). Logs go to .render-status/worker.log.
const stamp = () => new Date().toISOString();
runWorker(getCtx(), { log: (s) => console.log(`${stamp()} ${s}`) })
  .then(() => process.exit(0))
  .catch((err: unknown) => {
    console.error(`${stamp()} [worker] crashed: ${(err as Error).stack ?? String(err)}`);
    process.exit(1);
  });

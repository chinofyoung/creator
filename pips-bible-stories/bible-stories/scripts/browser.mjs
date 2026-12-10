// The headless browser Remotion should use, shared by remotion.config.ts and the still scripts.
//
// Remotion's bundled chrome-headless-shell 158 crashes on the Mac (GPU subprocess: "icudtl.dat not found"), so:
//   1. $REMOTION_BROWSER_EXECUTABLE, if set (any machine, e.g. the Windows PC);
//   2. else the Puppeteer-cached headless shell below, when present (the Mac);
//   3. else null: Remotion's own bundled browser.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const PUPPETEER_HEADLESS_SHELL = path.join(
  os.homedir(),
  ".cache/puppeteer/chrome-headless-shell/mac_arm-136.0.7103.92/chrome-headless-shell-mac-arm64/chrome-headless-shell",
);

/** @returns {string | null} */
export function browserExecutable() {
  const fromEnv = process.env.REMOTION_BROWSER_EXECUTABLE;
  if (fromEnv) return fromEnv;
  return fs.existsSync(PUPPETEER_HEADLESS_SHELL) ? PUPPETEER_HEADLESS_SHELL : null;
}
